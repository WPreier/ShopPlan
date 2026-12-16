# 54 Tiefenprüfung: Schwachstellen, weltweiter Benchmark und KI-Terminplan

Co-Autor: Google Antigravity (Gemini) · 16.12.2026 · Gesamtanalyse zu ShopPlan 1.0.34 (`19edcfb`) und PPCShop 0.8.4 (`7280d42`)

Dieses Kapitel fasst eine vollständige, kapitelübergreifende Prüfung aller 54 Kapitel von ShopPlan sowie des Umsetzungsstands in PPCShop zusammen. Es ergänzt [51 Abnahme](51-abnahme.md) und [52 Rollenproben, automatischer Gesamttest und Termine](52-beratung-terminplan.md) um vier Schwerpunkte:

1. **Architektur-, Sicherheits- und Compliance-Schwachstellen** (inkl. Kapitel-Widersprüche, die bei KI-Codegenerierung zu Fehlimplementierungen führen).
2. **Verbesserungen für Bedienbarkeit (UX), IT-Fachprozesse und 1-Personen-Betrieb**.
3. **Weltweiter Benchmark führender und entstehender Shopsysteme** (EU und global) mit konkreten Ableitungen für PPCShop.
4. **Kontrolle und Neujustierung des Ablauf- und Terminplans** unter der Voraussetzung **100 % KI-Coding + 1 Solo-Entwickler für Prüfung und Freigabe**.

> **Hinweis zu bestehenden Entscheidungen:** Bereits getroffene Vorgaben von Wolfgang Preier (z. B. Vertriebsphasen in [53](53-vertriebsphasen.md), O-108 Stripe für alle Karten, O-80 kein Redis, Verschiebung P-01 bis 11.12.2027) bleiben unangetastet. Änderungen daran sind ausdrücklich als **Entscheidungsvorschlag** gekennzeichnet.

---

## 1. Kritische Schwachstellen für Betriebssicherheit, Sicherheit und CRA

### 1.1 Architektur und Datenbankbetrieb ([05](05-daten-postgresql.md), [06](06-journal.md), [27](27-skalierung-nm.md), [28](28-eingang-sedat-cluster.md), [40](40-ausfallmodell-integritaet.md))

| Nr. | Risiko | Konkreter Befund | Empfohlene Lösung |
|---|---|---|---|
| **A-01** | **Globaler Schreib-Flaschenhals & Deadlocks in `journal.buchen()`** | `pg_advisory_xact_lock` bleibt bis zum Transaktionsende (`COMMIT`) aktiv. Da fast 100 Ereignistypen – inkl. hochfrequenter Preislisten- und Reservierungsereignisse – über dieselbe Hash-Kette laufen, serialisieren Batch-Imports die Kasse; unterschiedliche Sperr-Reihenfolgen erzeugen Deadlocks. | **Finanz-Journal von Audit-Log trennen:** Nur BAO-/Compliance-relevante Ereignisse (Auftrag, Beleg, Zahlung, Lagerbewegung, Siegel, Admin-Aktion) gehen durch `journal.buchen()`. Hochfrequente Info-Ereignisse wandern in `audit.ereignis` ohne globalen Lock. **Late Locking:** `journal.buchen()` stets als letztes Statement unmittelbar vor `COMMIT`. |
| **A-02** | **D2-Ausfall und unklare Commits** | Im geprüften synchronen Client fehlen erzwungene DB-Zeitgrenzen. Ein begrenzter Pool ist nicht nachgewiesen. | AP-10 aus [55](55-technik-phase-1.md) vor AP-5 und AP-6 prüfen. Bei unklarem Ergebnis abgleichen, keine automatische Wiederholung oder Lockerung der Replikation. |
| **A-03** | **Webhooks während Schreibstopp** | [40](40-ausfallmodell-integritaet.md) will Zahlungs-Webhooks im Schreibstopp „annehmen und speichern“, obwohl `ppc-payhook` zustandslos ist und PostgreSQL im Schreibstopp steht. | Im Schreibstopp sauber **HTTP 503 Service Unavailable** zurückgeben. Stripe und moderne Partner wiederholen Webhooks nativ mit exponentiellem Backoff – kein lokaler Puffer, kein Datenverlustrisiko. |
| **A-04** | **Hash-Vertrag v1 beibehalten** | Kapitel 06 war falsch. Kapitel 40, Katalog und Vektoren verwenden Cent-Text. Der Belegschreiber setzt vier Cent-Felder als JSON-Zahlen. Tabellenspalten außerhalb der Hash-Eingabe sind nur bei zusätzlicher Bindung überprüfbar. | Keine Umstellung auf Ganzzahlen. Bestehende Bytes und Vektoren erhalten. Belegschema und Bindung der Metadaten je Typ prüfen, siehe [55](55-technik-phase-1.md). |
| **A-05** | **Stand und Lastmessung am Eingang** | [sedat 0.2.11](https://github.com/WPreier/sedat/blob/d1f7d41/CHANGELOG.md) führte Ratenbegrenzung je Route ein. Stand 0.3.1 enthält sie. Der aktive Stand ist zu prüfen. Die Mediengröße allein belegt keinen Speicherausfall. | Version und Konfiguration erfassen, getrennte Limits unter Last prüfen. Beim Reload Spitzenspeicher und Latenz messen, Komprimierung und Verbindungswiederverwendung je Strecke testen. Erst bei verfehlten Zielen umbauen. |
| **A-06** | **Job-Queue ohne Backoff & Dead-Letter-Queue (DLQ)** | `SELECT ... FOR UPDATE SKIP LOCKED` ([27](27-skalierung-nm.md)) deckt keine hängenden Worker oder dauerhaft scheiternde Poison-Pill-Jobs ab. | Pflichtspalten `attempts`, `max_attempts`, `next_run_at` (Exponential Backoff), `locked_until` (Stuck-Job-Recovery) und DLQ mit Sichtbarkeit auf „Offene Punkte“ ([48](48-admin-aufgaben-lager-lieferanten.md)). |
| **A-07** | **Unterschätzte Kritikalität von `ppc-signer` & Cold-Standby-Zustand** | [49](49-siegeldienste-vertraege.md) SD-01 stuft `ppc-signer` als „einmal täglich nötig“ ein, doch [03](03-webseiten-seda.md) signiert damit auch jedes Seiten-Manifest (alle 5 min bei Preisänderung). Zudem fehlt das Verfahren zur Übernahme des letzten Siegel-Zählers auf die kalte Reserve-VM. | Manifest-Signatur vom täglichen Finanz-Siegel entkoppeln (getrennter Schlüssel/Dienst oder Caching). Synchronisations- und Übergabeprotokoll für die kalte Reserve-VM in [49](49-siegeldienste-vertraege.md) ergänzen. |
| **A-08** | **Rückfall und Nachverfolgung getrennt prüfen** | [36](36-release-zyklus-rueckfall.md) und [40](40-ausfallmodell-integritaet.md) schützen bereits vor inkompatiblen Ereignissen. Der Startabbruch ist beabsichtigt. | Unbekannte Typen ausschließlich mit Kennzeichnung `nur_information` überspringen, sonst Start sperren. Kompatible Ausgleichsversion und Vorwärtskorrektur testen. Durchgängige Vorgangsreferenz über Partnergrenzen gesondert nachweisen. |

### 1.2 Sicherheit, CRA und EU-Compliance ([10](10-rueckgaben-guthaben.md), [24](24-rechtstexte.md), [39](39-datenklassen-loeschung.md), [44](44-herstellerpflichten-konformitaet.md), [46](46-lieferkette-sicherheitsnachweise.md), [50](50-cradipa-anbindung.md))

| Nr. | Priorität | Befund | Konkrete Maßnahme |
|---|---|---|---|
| **C-01** | **Klarstellung** | Der öffentliche Rücktritt in [10](10-rueckgaben-guthaben.md) und [47](47-ablaeufe-rueckfaelle.md) A-18 enthält keine IBAN. Kapitel 08 war missverständlich. Eine bestehende Umleitung ist nicht nachgewiesen. | Rücktritt ohne Anmeldung sofort erfassen. Abweichenden Erstattungsweg ausschließlich im getrennten authentifizierten Vorgang vereinbaren. Test RUE-09 um unveränderte Bankverbindung ergänzen. |
| **C-02** | **KRITISCH** | **CRA Art. 14 Meldepflicht (seit 11.09.2026 aktiv) & Vertragslücke SD-06:** Die bewusste Entscheidung, P-01 erst bis 11.12.2027 aufzubauen, trägt für bereits auf dem Markt befindliche Produkte mit digitalen Elementen (PDE) ein unmittelbares Rechtsrisiko. Zudem fehlt in SD-06 ([50](50-cradipa-anbindung.md)) der 1-Monats-Abschlussbericht für schwerwiegende Vorfälle (Art. 14 Abs. 3 CRA), und die 24h-Frühwarnfrist läuft auch am Wochenende ohne Vertretung. | Bestehendes Produktportfolio sofort inventarisieren (O-43: klare Trennung PDE vs. reines Webshop-Backend/SaaS). Minimaler manueller Notfall-Meldeweg + benannte Vertretung vor dem ersten PDE-Verkauf dokumentieren; SD-06 vor 11.12.2027 um `final_incident_1m` erweitern. |
| **C-03** | **HOCH** | **BaFG / EAA Kleinstunternehmen-Ausnahme gilt NICHT für Eigenbau-PCs:** [18](18-offene-punkte.md) O-27 und [24](24-rechtstexte.md) R-12 stufen Barrierefreiheit pauschal als freiwillig ein. Nach § 3 Abs. 4 BaFG / Art. 4 Abs. 5 EAA gilt die Ausnahme nur für Dienstleistungen (Online-Shop), **nicht für Produkte** (Eigenbau-PCs mit Betriebssystem). | R-12 und Modellfreigabe H-01 ([44](44-herstellerpflichten-konformitaet.md)) klar trennen: Shop-Dienstleistung freiwillig (trotzdem WCAG 2.1 AA getestet), Eigenbau-PCs mit OS zwingend BaFG-konform inkl. CE-Erklärung. |
| **C-04** | **HOCH** | **BattVO-Stichtag 18.02.2027 & WEEE/AWG-Offenpunkte:** In wenigen Wochen greifen Entnehmbarkeit von Gerätebatterien (Art. 11 BattVO) und Batteriepass (> 2 kWh, z. B. größere USVs). Zudem sind O-74 (Auslandsbezug / austro mechana) und O-76 (§ 24a AWG Sammler-Erlaubnis für entgeltliche Entsorgung) offen. | BattVO-Prüfung als festen Meilenstein vor dem 18.02.2027 in den Terminplan aufnehmen; EPR-Ländersperre analog zu PPWR P-05 auch für WEEE und Batterien absichern. |
| **C-05** | **HOCH** | **5 Jahre CRA-Support / 10 Jahre Updates für Drittkomponenten & Notified-Body-Risiko (Klasse I):** Bei Eigenbau-Geräten liefern Mainboard-/BMC-/SSD-Hersteller oft nur 2–3 Jahre Firmware-Updates und selten CSAF/VEX-Feeds. Für Eigenbau-Firewalls/Router (CRA Klasse I) droht ohne harmonisierte Normen bis 11.12.2027 eine teure Baumusterprüfung durch eine benannte Stelle. | Nur Business-Komponenten mit verbindlicher 5-Jahres-Firmware-Zusage (oder Open-Source-Firmware) für Eigenbau-Serien freigeben. Eigenbau-Firewalls/Router kritisch auf Klasse-I-Kosten prüfen (ggf. als zertifizierte Hersteller-Appliance zukaufen statt Eigenbau-Herstellerrolle zu übernehmen). |
| **C-06** | **MITTEL** | **Unvollständige Fristen in [39](39-datenklassen-loeschung.md), fehlende R2R/DSA/Omnibus-Texte in [24](24-rechtstexte.md) & Tooling-Fragmentierung:** Kap. 39 fehlen GPSR-Beschwerdeverzeichnis (max. 5 Jahre!), CRA-/CE-Akte (10 Jahre), PPWR (5/10 Jahre), KI-Protokolle (6 Monate) und 30-Tage-Audit-Logs. In Kap. 24 fehlen Right-to-Repair (+12 Monate Gewährleistung bei Reparatur, R-09), DSA-Pflichten (R-01, R-16, R-21/23) und die 30-Tage-Preishistorie (§ 9a PrAG) außerhalb von Gutscheinen. Zudem konkurrieren `sicherheitsbericht.sh`, `ppc-vuln` und SOVECA, und `security.txt` `Expires:` fehlt im Pflichtenkalender. | Fristentabelle in Kap. 39 vervollständigen; Kap. 24 vor V-09 um R2R, DSA und § 9a PrAG ergänzen; ein einziges Schwachstellen-Werkzeug (Empfehlung: `ci/sicherheitsbericht.sh` + CRADiPa/SOVECA-Export, kein separates `ppc-vuln`) festlegen; `security.txt`-Verlängerung in den Pflichtenkalender ([46](46-lieferkette-sicherheitsnachweise.md)) aufnehmen; KI-Code-Lizenzprüfung in Kap. 46 definieren. |

### 1.3 Bereinigung von Kapitel-Widersprüchen (verhindert KI-Fehlimplementierungen)

Wenn KI-Agenten einzelne Kapitel als Spezifikation lesen, erzeugen Altlasten widersprüchlichen Code. Folgende Konflikte sollten vor dem jeweiligen Arbeitspaket bereinigt werden:

1. **Journal-Schreibweg:** Altlasten „Postausgang“ / „Journal-Quittung durch `ppc-ledger`“ in [04](04-dienste-api-mcp.md), [06](06-journal.md), [27](27-skalierung-nm.md), [36](36-release-zyklus-rueckfall.md) und [41](41-architektur-sicherheit-pruefung.md) zugunsten von `journal.buchen()` (O-79) entfernen; Eigentümer `ppc_ledger` vs. `ppc_migrate` (`ppc_migration`) vereinheitlichen.
2. **Anlagenverzeichnis ([37](37-servicedienste-ideen.md) vs. [42](42-geschaeftsregeln-ablaeufe.md) §10):** Kap. 37 im Haupttext auf 4 Status (Grün/Orange/Rot/Grau) umstellen, Hash aus dem PDF entfernen (getrenntes signiertes Manifest) und überholten Verweis „keine CSV-Bestellung“ (O-84) korrigieren.
3. **Feed-Alterung ([07](07-import-preis.md) vs. [47](47-ablaeufe-rueckfaelle.md) A-25 vs. [48](48-admin-aufgaben-lager-lieferanten.md)):** `2× Intervall` bei stündlichem Feed sperrt das gesamte externe Sortiment nach nur 2 h Ausfall. Einheitliche Regel empfohlen: *Warnung nach 2× Intervall (mind. 6 h), Bestellsperre erst nach 24 h (bzw. 48 h am Wochenende)*.
4. **Lokale KI & Datenschutz ([07](07-import-preis.md), [22](22-datenschutz.md) vs. [34](34-ki-lokal.md)):** Widerspruch „KI bekommt keine Personendaten“ auflösen (tatsächlich verarbeitet sie Kundenmails/Anfragen lokal); veralteten Satz „keine DSFA nötig“ in [22](22-datenschutz.md) zugunsten von V-30 (5-Minuten-GPS) streichen.
5. **USt-Rundung ([07](07-import-preis.md) vs. [12](12-buchfuehrung-bmd.md)):** Starre Formel `Netto = Brutto ÷ 1,20` für EU-OSS und Reverse Charge parametrisieren (klar definieren, ob Netto- oder Bruttopreis führend ist).
6. **Sitzungs-/Code-Timeouts & Preis-Cache ([04](04-dienste-api-mcp.md), [05](05-daten-postgresql.md), [41](41-architektur-sicherheit-pruefung.md)):** Sitzungs-Leerlauf (30 min vs. 1 h/2 min), Übergabecode-TTL (15 min vs. 10 min) und Preis-Cache (`UNLOGGED` vs. In-Memory + `LISTEN/NOTIFY`) eindeutig festziehen.
7. **mPAY24- & App-Altlasten:** Verbliebene mPAY24-Nennungen in [02](02-architektur.md) (ADR-33), [15](15-tests.md) (in 1.0.35 bereinigt), [32](32-selbstangriff-sicherheit.md) und `PPCShop/docs/abnahme.md` (in 1.0.35 bereinigt) sowie veraltete Zustell-App-Geräteschlüssel in [31](31-schnittstellentests-risiko.md)/[32](32-selbstangriff-sicherheit.md) und Erstattungs-Altlast in [24](24-rechtstexte.md) (O-49) bereinigen.
8. **Monitoring-Takt ([31](31-schnittstellentests-risiko.md) vs. [33](33-ueberwachung-statusseite.md)):** 5-Minuten-Takt gegen < 10 min Laufzeit entkoppeln (leichte Health-Proben alle 2–5 min; tiefer Rauchtest stündlich; externe Partner-APIs nur passiv über echte Fehlerquoten statt 288 Testcalls/Tag überwachen; `cradipa-edge` und `ppc-ki` ins Monitoring aufnehmen).

---

## 2. Verbesserungen für Bedienbarkeit (UX), IT-Workflows und 1-Personen-Betrieb

### 2.1 Conversion- und Bedienbarkeits-Hebel (Entscheidungsvorschläge)

1. **Persistenter Warenkorb für angemeldete Kunden ([47](47-ablaeufe-rueckfaelle.md) A-04, [05](05-daten-postgresql.md)):** Das Löschen des Warenkorbs 2 Minuten nach Tab-Schließen (oder nach Failover durch `UNLOGGED`-Sitzungen) widerspricht dem B2B-Einkaufsalltag (morgens zusammenstellen, nachmittags nach Rücksprache bestellen). *Vorschlag:* Warenkorb an `kunde_id` in einer normalen Tabelle 30 Tage speichern; Preise und Verfügbarkeit werden beim Öffnen der Kasse ohnehin neu berechnet (K-03), Reservierungen entstehen erst beim Bestellbutton.
2. **Marktnahe Kleinpaket-Staffel & Vorziehen von X-04 ([09](09-lieferung.md), [37](37-servicedienste-ideen.md), [43](43-erweiterungskatalog.md)):** 25 € + 10 €/kg unter 100 € netto macht Zubehör und Zero-Touch-Toner-Nachbestellungen ohne Abnahmevertrag unwirtschaftlich. *Vorschlag:* Gestaffelte Kleinpaket-Pauschale (z. B. bis 2 kg / 5 kg) oder Sammelzustellung am regionalen Zustelltag (X-04).
3. **B2B-Opt-out für Vor-Ort-Einrichtung ([35](35-verkauf-firmenfunktionen.md) SV-17):** Firmen mit eigener IT-Abteilung (Intune/Autopilot/MDM) kaufen Standard-Hardware oft ohne Vor-Ort-Setup. *Vorschlag:* Option „Nur Hardware (eigene IT)“ für freigeschaltete Firmenkonten.
4. **Sofort-PDF für unverbindliche Listenpreis-Angebote > 1.000 € ([35](35-verkauf-firmenfunktionen.md) SV-02, [37](37-servicedienste-ideen.md)):** Da fast jeder Business-PC/Server > 1.000 € kostet, bremst die manuelle Freigabepflicht den Angebots-Konfigurator aus. *Vorschlag:* Freibleibende Richtangebote zum regulären Listenpreis (Mindestmarge erfüllt, keine Sonderwünsche) automatisch sofort senden; Admin-Freigabe erst bei Rabattwunsch, Sondertext oder > 5.000 €.
5. **Onboarding-Reibung reduzieren ([35](35-verkauf-firmenfunktionen.md) SV-01):** Bei VIES-Stufe-2-Abweichungen (Schreibweise „GmbH“ vs. „Ges.m.b.H.“) Bestellung „unter Vorbehalt“ annehmen statt den Bestellbutton zu sperren. In Phase 3 (Private) bei 3DS2-Stripe-Zahlung Kontobestätigung über den Zahlungsnachweis ermöglichen. Einmal-Wiederherstellungscodes beim Passkey-Onboarding ausgeben.
6. **Fehlende Fach-Edge-Cases schließen:**
   - **Split-Zahlung (Kundenguthaben + Stripe/Überweisung)** explizit in [47](47-ablaeufe-rueckfaelle.md) A-05/A-09/A-20 modellieren (Reservierung, Freigabe nach 30 min, Rückerstattungs-Reihenfolge).
   - **„Nahbereich auf Anfrage“** ([09](09-lieferung.md)) in Prüfkette K-12–K-15 und Aufgabenkatalog ([48](48-admin-aufgaben-lager-lieferanten.md)) ergänzen.
   - **Zustellseite im Browser ([09](09-lieferung.md)):** Verschlüsselter Kurzzeit-Offline-Puffer (nur für die laufende Tour) für Funklöcher/Serverräume.
   - **EU-B2B-Abos ([19](19-abos-hosting.md)):** Automatische quartalsweise UID-Wiederholungsprüfung für Reverse Charge; Dunning-Retry + Self-Service-Zahlungsmittelwechsel bei fehlgeschlagenem Einzug.
   - **Geräteakte ([20](20-kundenkonto.md)):** Automatische +12-Monate-Gewährleistungsverlängerung nach RMA-Verbesserung (§ 10 Abs. 2a VGG); eigenes Feld `rechnungs_email` für abweichende Buchhaltungsadressen.

### 2.2 Entlastung im 1-Personen-Betrieb (Admin-Effizienz)

1. **Sammel-Freigaben & Sammel-Tickets ([48](48-admin-aufgaben-lager-lieferanten.md)):** Statt für jede Preisfreigabe und jeden automatischen Lieferantenwechsel ein einzelnes IT-Ticket zu erzeugen: Bulk-Freigabe in der Admin-App, tägliche Sammel-Tickets (z. B. „Preisfreigaben 16.12.2026“) und reine Info-Protokollierung bei erfolgreichem Lieferantenwechsel innerhalb Kategorie 1 (ohne Terminverlust, Marge ≥ 5 %).
2. **Distributor-Bestellbündelung (Cut-off-Batching):** Einzelbestellungen bis z. B. 15:00 Uhr je Distributor bündeln (spart Mindermengenzuschläge und Wareneingangs-Aufwand; Eilaufträge sofort).
3. **Stufe 3 statt Stufe 4 bei Rückzahlung auf die Original-Zahlungsquelle ([13](13-administration.md), [42](42-geschaeftsregeln-ablaeufe.md)):** Erstattungen > 1.000 € zurück auf dieselbe Stripe-Zahlung oder dieselbe ursprüngliche Kunden-IBAN über **Stufe 3** (sofort mit Hardware-Key) erlauben; **Stufe 4** (24 h + Zweitgerät) auf abweichende/neue IBANs und eigene Bankdaten beschränken.
4. **Architektur-Verschlankung (spart massiv Betriebs- und Wartungszeit):**
   - **Valhalla-Routing-VM streichen:** PLZ-Fahrzeitmatrix vierteljährlich als Batch-Job rechnen und als statische Tabelle in PostgreSQL laden (spart 1 dauerhafte VM mit 32 GB Build-RAM).
   - **`ppc-sealservice` ([49](49-siegeldienste-vertraege.md)) bis nach Phase 2 einfrieren**, um das Einzelentwickler-Budget auf den produktiven Shop zu konzentrieren.
   - **Prozess-Konsolidierung:** Interne Dienste als Crates im modularen Monolithen `ppc-core` (mit Worker-Subkommandos) betreiben; harte Prozessgrenzen auf echte Sicherheitszonen (`sedat`, `ppc-payhook`, `ppc-mcp`, `ppc-signer`) begrenzen.

---

## 3. Weltweiter Benchmark führender und entstehender Shopsysteme

Über die sechs Fallbeispiele aus Idee X-11 ([43](43-erweiterungskatalog.md)) hinaus zeigt der Vergleich mit den weltweit führenden und modernsten Commerce-Plattformen (Stand Ende 2026), wo PPCShop bereits überlegen ist (CRA-Transparenz, PQC-TLS, kryptografisches Journal, lokale DSGVO-KI, E-Rechnung ab Start) und welche bewährten Muster gezielt übernommen werden sollten:

| Plattform / Vorbild | Weltweite Stärke (2025/2026) | Konkreter Nutzen für PPCShop | Einordnung |
|---|---|---|---|
| **Shopify Plus** (Global SaaS-Marktführer) | **Checkout Extensibility**, **Shopify Flow** (ereignisgesteuerte Regeln), native **B2B Company Profiles** und **Storefront MCP / Agentic Commerce** | Einheitliches B2B/B2C-Konto mit klarem Kontextwechsel (bereits in [53](53-vertriebsphasen.md)), konfigurierbare Freigabe-/Alarm-Regeln ohne Code-Deployment, Vorbereitung auf **Agentic Commerce**. | Teilweise vorhanden; Regel-Konfiguration & Agentic-Bridge ergänzen |
| **Shopware 6** (DACH/EU-Standard) | **Rule Builder & Flow Builder**, starke DACH-Rechtssicherheit, **B2B Suite** (Angebots-Workflows, Kostenstellen, Schnellbestellung), Datensouveränität | Parametrische Preis-/Versand-/Freigaberegeln sauber datengetrieben statt hartcodiert; schneller B2B-Warenkorb-Upload (O-84) und teilbare Firmen-Warenkörbe. | Hoher Nutzen für Phase 2 & Stufe 4 |
| **Medusa.js 2.0** (Führendes modernes OSS-Framework) | **Durable Execution / Saga-Workflow-Engine**: Mehrstufige Commerce-Abläufe (Reservieren → Zahlung → ERP/Beleg → Versand) mit automatischer Kompensation bei Fehler | Macht die 36 Rückfall-Abläufe aus [47](47-ablaeufe-rueckfaelle.md) in Rust strukturell wartbar: statt verteilter `if/else`-Fehlerpfade definierte, idempotente Workflow-Schritte mit expliziter Kompensationsfunktion und Zustands-Persistenz in PostgreSQL. | **Sehr hoher Architektur-Hebel** (Phase 1/2) |
| **Saleor & commercetools** (Global API-first / MACH) | Strikt typisierte **Contract-First-APIs**, entkoppelte Event-Webhooks, Multi-Warehouse-Allokation | **OpenAPI-Codegenerierung** (`utoipa` in Rust → generierter C#-Client für die WPF-Admin-App), um Schema-Drift zwischen KI-generiertem Backend und Frontend auszuschließen. | **Sofort vor AP-6 einführen** |
| **Adobe Commerce / OroCommerce** (Enterprise B2B) | Granulare **Firmenhierarchien**, Requisition Lists, **Quote-to-Order** mit Versions-Diff, abweichende Buchhaltungs-Kontakte | Abweichende `rechnungs_email` je Firma/Kostenstelle, geteilter Firmen-Warenkorb vor Freigabe, klare Diff-Ansicht bei Angebots-/Preisänderungen. | Geringer Aufwand, hoher B2B-Nutzen |
| **Digitec Galaxus, Thomann & Amazon Business** (IT-/Technik-UX-Benchmarks) | **Parametrische Facettenfilter** (RAM, CPU, Anschlüsse, sofort ab Lager), **Content-/Community-Trust** (transparente Garantie-/Rücksendequoten), **Self-Service-RMA-Tracking**, **Quick-Order-Pads** | PPCShop hat die technischen Merkmale bereits als `jsonb` (`ppc-kompat`) und die Kunden-Geräte in der Geräteakte ([20](20-kundenkonto.md)) → **„Passt zu meinen Geräten“-Badge** + parametrische Filter + frühes RMA-Status-Tracking im Konto + **`endoflife.date`-API** für das Anlagenverzeichnis. | **Stärkstes IT-Alleinstellungsmerkmal** |
| **Agentic Commerce 2026+ (Stripe ACP & MCP)** | Offener **Agentic Commerce Protocol (ACP)**-Standard (Stripe + OpenAI, Apache 2.0) mit **Shared Payment Tokens (SPT)** für KI-gestützte Einkaufsagenten | PPCShop setzt bereits auf **Stripe** (O-108) und **`ppc-mcp`** ([04](04-dienste-api-mcp.md)). Eine spätere ACP-Brücke auf `ppc-mcp` + `pay-stripe` macht PPCShop ohne Lock-in zukunftssicher für externe Einkaufsagenten (aufgenommen als **X-12** in [43](43-erweiterungskatalog.md)). | Zukunftsoption nach Phase 3 (X-12) |

**Was PPCShop bewusst NICHT von Großsystemen übernimmt:** Kein Microservice-Zoo (Kubernetes, Kafka, Elasticsearch, Redis), keine unkontrollierte Drittanbieter-Plugin-Hölle (CRA-Lieferkettenrisiko!), kein Cloud-Lock-in und keine Weitergabe von Kundendaten an externe KI-Dienste.

---

## 4. Kontrolle des Ablauf- und Terminplans (100 % KI-Coding, 1 Solo-Reviewer)

### 4.1 Das Kernrisiko bei 100 % KI-Coding mit einem Prüfer

Der bestehende Plan ([17](17-umsetzungsplan.md), [52](52-beratung-terminplan.md)) erkennt richtig, dass **nicht das Schreiben von Code, sondern Integration, Partnerabnahmen und Prüfung der Engpass sind**. Bei 100 % KI-Codegenerierung entstehen jedoch drei spezifische Risiken, die in [52](52-beratung-terminplan.md) noch nicht abgesichert sind:

1. **Selbstprüfungs-Bias („KI prüft eigene KI“):** Wenn derselbe KI-Agent Code *und* Tests schreibt und Wolfgang nur bei roten Tests einen Bericht erhält (`abnahme.md`), bleiben geteilte Fehlannahmen (z. B. fehlende Autorisierungsprüfung, falsche Steuerregel, Race Condition) bei grüner CI unsichtbar.
2. **Review-Ermüdung & Flaschenhals:** KI erzeugt in wenigen Stunden tausende Zeilen Rust/SQL/C#. Ein einzelner Entwickler mit 20 h/Woche kann diese Menge nicht gleichmäßig tief prüfen – ohne Risikoklassifizierung rutschen kritische Fehler durch oder der Rückstau stoppt den Fortschritt.
3. **Multi-Agent- & Cross-Language-Drift:** Bei paralleler Arbeit mehrerer KI-Systeme (PPCShop in Rust/C#, CRADiPa, ShopTest) und fehlender Code-Generierung für Verträge (Rust ↔ C#, PPCShop ↔ CRADiPa) entstehen Integrationsfehler erst spät (wie CR-01, CR-02, CR-08 in [50](50-cradipa-anbindung.md) gezeigt haben).

### 4.2 Verbindliches Solo-AI-Governance-Modell (4 Regeln für jeden PR)

1. **Dreistufiges Risiko-Review-Gate:**
   - **Stufe A (CI-Gate, Stichprobe):** Dokumentation, Texte, Formatierung, reine Testerweiterungen ohne Produktivcode.
   - **Stufe B (Cross-Model-Review + Abweichungsbericht):** Standard-CRUD, Templates, Feed-Parser, Katalog-Ansichten. **Zweites, unabhängiges KI-Modell** prüft den PR gegen Spezifikation, Sicherheit und Edge Cases; Wolfgang prüft nur die offenen Befunde und das Testergebnis.
   - **Stufe C (Pflicht-Tiefenreview Wolfgang + Cross-Model + Vertragstest):** `SECURITY DEFINER`-SQL, Migrationen, Krypto/Signierdienst/Journal, Zahlung/Erstattung/BMD, Auth/Passkeys/Admin-Stufen, `sedat`-Regeln, CRA-Meldeweg. Maximal **ein** Stufe-C-PR gleichzeitig in Abnahme.
2. **Contract-First gegen KI-Drift:** OpenAPI-Schema aus `ppc-core` (`utoipa`) generiert automatisch den C#-Admin-Client; SQL-Queries laufen verpflichtend in der CI gegen echtes PostgreSQL 18 mit der in AP-10 bestätigten Technik; bidirektionale Contract-Tests mit CRADiPa laufen bei jedem PR.
3. **Pre-Deploy-Smoke-Test auch für K1/K2-Hotfixes:** Kein KI-generierter Hotfix darf nur mit isolierten Crate-Unit-Tests in Produktion ([36](36-release-zyklus-rueckfall.md) nachschärfen). Ein automatischer Smoke-Test (< 2 min mit PostgreSQL + Simulatoren) läuft zwingend *vor* dem Rollout, weil Fehlbuchungen im append-only-Journal nicht rückgängig zu machen sind.
4. **Harte PR-Größenbegrenzung:** KI-PRs auf max. ~400–600 geänderte Produktivzeilen (ohne generierten Code/Tests) begrenzen, jeweils exakt an ein Arbeitspaket und konkrete Szenario-IDs gebunden.

### 4.3 Kritische Prüfung des Terminplans aus [52](52-beratung-terminplan.md)

Die 78 Kalenderwochen in [52](52-beratung-terminplan.md) (Januar 2027 – Juni 2028) sind methodisch solide, weisen aber **vier konkrete Schwachstellen** auf:

1. **Verdeckter Rückstand in Stufe 0 (`PPCShop/docs/stufe-0.md`):** In Woche 1–2 sind zentrale Betriebsgrundlagen noch offen (Staging, D2-Bereitschaftsknoten, `sedat-kern`, `ppc-probe`, SLSA/signierte Releases, echter WORM O-09, echter TSA V-39, Migrationen als `ADMIN_AKTION`). Gleichzeitig sollen in nur **8 Wochen (04.01.–26.02.2027)** AP-4, AP-5, AP-6, AP-7 *plus* Infrastruktur erledigt werden. **Bewertung:** Bei 20 h/Woche nur haltbar, wenn WORM (O-09), Steuerberatung (O-01) und Infrastruktur sofort entkoppelt werden – sonst rutscht Stufe 0 um 4–6 Wochen.
2. **Fehlende gesetzliche Fixtermine im Zeitstrahl:** Der **BattVO-Stichtag 18.02.2027** (Entnehmbarkeit / Batteriepass) fehlt komplett; die bereits aktive **CRA-Meldepflicht (seit 11.09.2026)** muss als explizite Scope-Prüfung (O-43) schon im Januar 2027 geklärt sein.
3. **Kapazitäts-Realismus (20 h vs. 10–12 h/Woche):** Im laufenden Tagesgeschäft eines IT-Einzelunternehmens sind dauerhaft 20 h/Woche über 18 Monate ohne Einbrüche (Kundennotfälle, Jahresabschluss, Urlaub) sehr ambitioniert. Bereits ab Phase 1 (Juni 2027) frisst der laufende Shop-Betrieb 3–5 h/Woche der Prüfzeit auf.
4. **Einsparpotenzial durch Fokus (10–14 Wochen Gewinn):** Durch (a) Einfrieren von `ppc-sealservice` bis nach Phase 2, (b) Streichen der Valhalla-Dauer-VM, (c) Cross-Model-Review (halbiert Routine-Reviewzeit bei Stufe-B-PRs) und (d) automatischen Gesamttest (spart ~150 h Handprotokolle) lässt sich der kritische Pfad stabilisieren.

### 4.4 Empfohlener nachjustierter Ziel-Korridor (2 Szenarien)

| Meilenstein | Inhalt & harte Voraussetzungen | Szenario A: **20 h/Woche** (optimiert mit Cross-Model-Review & Fokus) | Szenario B: **10–12 h/Woche** (realistischer IT-Alltag) |
|---|---|---|---|
| **M0 · Vorlauf & Rechts-Scope** | O-01 (BMD), O-09 (WORM-Zwischenlösung), O-43 (CRA-Scope), V-02 (Stripe), V-14 (ecosio), **BattVO-Prüfung (Stichtag 18.02.2027)** | **bis 28.02.2027** | **bis 28.02.2027** (gesetzl. Termin fix) |
| **M1 · Stufe 0 (Intern)** | AP-10 vor AP-5 und AP-6, AP-4 bis AP-9, AP-11 und Probeläufe AP-12 bis AP-14 gemäß [55](55-technik-phase-1.md), Staging, D2-Failover, D3-Restore + DSG-05, BMD-Testimport fehlerfrei, Saga-/Job-Queue-Basis, OpenAPI→C# | **Ende April 2027** *(statt 09.04. – +3 W. realistischer Infrastruktur-Puffer)* | **Ende Juni 2027** |
| **M2 · Phase 1 (Direktkunden AT)** | AP-12 bis AP-14 abgenommen, geschlossener Webshop, Einladung, Rechnung, E-Rechnung/ecosio, Bankabgleich, Rückabwicklung, CRADiPa-Blocker CR-01/02/08 behoben | **Juli 2027** *(statt 18.06.)* | **Oktober 2027** |
| **M3 · CRA-Vollkonformität & Phase 2 (Firmen)** | Firmenanmeldung, Rechnung/Überweisung/SEPA/Stripe-Karte, **CRA-Akten + Meldeweg P-01 mit Vertretung + SD-06 komplett VOR 11.12.2027** | **November 2027** *(CRA-Stichtag 11.12.2027 sicher eingehalten)* | **CRA-Gate bis 30.11.2027 fix**; Phase 2 ggf. **Q1 2028** |
| **M4 · Phase 3 (Öffentlicher Shop)** | Privatkunden, Stripe (Karte/Klarna/PayPal ≤ 1.000 €), Überweisung/SEPA, Widerrufsbutton (sichere IBAN!), BaFG-Check, Selbstangriff Kap. 32 | **März 2028** | **Q3 2028** |
| **M5 · Stufe 3–5 (Logistik, lokale KI, Services)** | Zustellseite (mit Tour-Offline-Puffer), lokale KI-RAG, Firmenbudgets/Abos, Anlagenverzeichnis (`endoflife.date`), Zero-Touch, Erweiterungskatalog | **Q2–Q3 2028** | **Q4 2028 – Q1 2029** |

**Steuerungsregel (Freitags-Check):** Jeden Freitag werden genau drei Kennzahlen gemessen: (1) erfolgreich ausgeführte A-Fälle laut CI je Build, Testquellenverweise separat, (2) durchschnittliche menschliche Review-Zeit je PR (Ziel: < 45 min bei Stufe B, < 3 h bei Stufe C) und (3) Nacharbeitsquote durch KI-Fehler. Überschreitet die Nacharbeitsquote 25 % oder bleiben mehr als 2 PRs in der Abnahme liegen, wird die KI-Generierung pausiert, bis der Rückstau abgebaut und die Ursache als automatischer Vertragstest verankert ist.

---

## 5. Priorisierte Entscheidungsliste für Wolfgang Preier

1. **Sofort (Sicherheit & Recht):** C-01 (Trennung von Rücktritt und Kontodaten prüfen), C-02 (O-43 CRA-Portfolio einstufen + SD-06 planen), C-03 (BaFG-Trennung Eigenbau-PC vs. Shop), C-04 (BattVO 18.02.2027 prüfen).
2. **Vor Stufe 0 (Betriebssicherheit):** A-01 bis A-06 (Journal/Audit-Trennung, DB-Timeouts, D2-Notfallskript, HTTP 503 bei Webhooks, Hash-Vertrag v1 erhalten, DLQ) sowie OpenAPI→C# und Cross-Model-Review-Gate aktivieren.
3. **Vor Phase 1/2 (Umfang & UX):** Valhalla-VM streichen (Batch-Tabelle), `ppc-sealservice` bis nach Phase 2 einfrieren, persistenten Warenkorb, Sammel-Freigaben/Cut-off-Batching und Stufe-3-Original-Erstattungen freigeben.
4. **Differenzierung (Phase 2/3 & Stufe 4):** Parametrische IT-Filter + „Passt zu meinen Geräten“, gestaffelte Kleinpaket-Pauschale (X-04 vorziehen), automatische Listenpreis-Angebote > 1.000 €, `endoflife.date`-Anbindung.

Co-Autor: Google Antigravity (Gemini)

Co-Autor: OpenAI Codex
