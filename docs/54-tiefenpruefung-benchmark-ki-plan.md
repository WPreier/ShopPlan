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
| **A-01** | **Gemeinsame Schreibsperre** | Migration 0001 serialisiert die Vergabe über eine Transaktionssperre. Eine Störung der Kasse unter Last ist zu messen. | AP-10 prüft Kasse während Feedimport, Reservierung und D2-Ausfall. Sperrzeiten, Durchsatz, p95/p99 und Abbrüche berichten. Keine Trennung der Kette ohne O-109. |
| **A-02** | **D2-Ausfall und unklare Commits** | Im geprüften synchronen Client fehlen erzwungene DB-Zeitgrenzen. Ein begrenzter Pool ist nicht nachgewiesen. | AP-10 aus [55](55-technik-phase-1.md) vor AP-5 und AP-6 prüfen. Bei unklarem Ergebnis abgleichen, keine automatische Wiederholung oder Lockerung der Replikation. |
| **A-03** | **Webhook im Schreibstopp** | Ohne dauerhaften Eingang ist eine positive Quittung falsch. | HTTP 503, Wiederanlauf und Anbieterabgleich nach Kapitel 40. Wiederholungen allein garantieren keine Vollständigkeit. |
| **A-04** | **Hash-Vertrag v1 beibehalten** | Kapitel 06 war falsch. Kapitel 40, Katalog und Vektoren verwenden Cent-Text. Der Belegschreiber setzt vier Cent-Felder als JSON-Zahlen. Tabellenspalten außerhalb der Hash-Eingabe sind nur bei zusätzlicher Bindung überprüfbar. | Keine Umstellung auf Ganzzahlen. Bestehende Bytes und Vektoren erhalten. Belegschema und Bindung der Metadaten je Typ prüfen, siehe [55](55-technik-phase-1.md). |
| **A-05** | **Stand und Lastmessung am Eingang** | [sedat 0.2.11](https://github.com/WPreier/sedat/blob/d1f7d41/CHANGELOG.md) führte Ratenbegrenzung je Route ein. Stand 0.3.1 enthält sie. Der aktive Stand ist zu prüfen. Die Mediengröße allein belegt keinen Speicherausfall. | Version und Konfiguration erfassen, getrennte Limits unter Last prüfen. Beim Reload Spitzenspeicher und Latenz messen, Komprimierung und Verbindungswiederverwendung je Strecke testen. Erst bei verfehlten Zielen umbauen. |
| **A-06** | **Job-Queue ohne Backoff & Dead-Letter-Queue (DLQ)** | `SELECT ... FOR UPDATE SKIP LOCKED` ([27](27-skalierung-nm.md)) deckt keine hängenden Worker oder dauerhaft scheiternde Poison-Pill-Jobs ab. | Pflichtspalten `attempts`, `max_attempts`, `next_run_at` (Exponential Backoff), `locked_until` (Stuck-Job-Recovery) und DLQ mit Sichtbarkeit auf „Offene Punkte“ ([48](48-admin-aufgaben-lager-lieferanten.md)). |
| **A-07** | **Unterschätzte Kritikalität von `ppc-signer` & Cold-Standby-Zustand** | [49](49-siegeldienste-vertraege.md) SD-01 stuft `ppc-signer` als „einmal täglich nötig“ ein, doch [03](03-webseiten-seda.md) signiert damit auch jedes Seiten-Manifest (alle 5 min bei Preisänderung). Zudem fehlt das Verfahren zur Übernahme des letzten Siegel-Zählers auf die kalte Reserve-VM. | Manifest-Signatur vom täglichen Finanz-Siegel entkoppeln (getrennter Schlüssel/Dienst oder Caching). Synchronisations- und Übergabeprotokoll für die kalte Reserve-VM in [49](49-siegeldienste-vertraege.md) ergänzen. |
| **A-08** | **Rückfall und Nachverfolgung getrennt prüfen** | [36](36-release-zyklus-rueckfall.md) und [40](40-ausfallmodell-integritaet.md) schützen bereits vor inkompatiblen Ereignissen. Der Startabbruch ist beabsichtigt. | Unbekannte Typen ausschließlich mit Kennzeichnung `nur_information` überspringen, sonst Start sperren. Kompatible Ausgleichsversion und Vorwärtskorrektur testen. Durchgängige Vorgangsreferenz über Partnergrenzen gesondert nachweisen. |

### 1.2 Sicherheit, CRA und EU-Compliance ([10](10-rueckgaben-guthaben.md), [24](24-rechtstexte.md), [39](39-datenklassen-loeschung.md), [44](44-herstellerpflichten-konformitaet.md), [46](46-lieferkette-sicherheitsnachweise.md), [50](50-cradipa-anbindung.md))

| Nr. | Priorität | Befund | Konkrete Maßnahme |
|---|---|---|---|
| **C-01** | **Klarstellung** | Der öffentliche Rücktritt in [10](10-rueckgaben-guthaben.md) und [47](47-ablaeufe-rueckfaelle.md) A-18 enthält keine IBAN. Kapitel 08 war missverständlich. Eine bestehende Umleitung ist nicht nachgewiesen. | Rücktritt ohne Anmeldung sofort erfassen. Abweichenden Erstattungsweg ausschließlich im getrennten authentifizierten Vorgang vereinbaren. Test RUE-09 um unveränderte Bankverbindung ergänzen. |
| **C-02** | **KRITISCH** | **CRA Art. 14 Meldepflicht (seit 11.09.2026 aktiv) & Vertragslücke SD-06:** Die bewusste Entscheidung, P-01 erst bis 11.12.2027 aufzubauen, trägt für bereits auf dem Markt befindliche Produkte mit digitalen Elementen (PDE) ein unmittelbares Rechtsrisiko. Zudem fehlt in SD-06 ([50](50-cradipa-anbindung.md)) der 1-Monats-Abschlussbericht für schwerwiegende Vorfälle (Art. 14 Abs. 3 CRA), und die 24h-Frühwarnfrist läuft auch am Wochenende ohne Vertretung. | Bestehendes Produktportfolio sofort inventarisieren (O-43: klare Trennung PDE vs. reines Webshop-Backend/SaaS). Manuellen Notfall-Meldeweg und benannte Vertretung sofort auch für Bestandsprodukte klären; SD-06 vor 11.12.2027 um `final_incident_1m` erweitern. |
| **C-03** | **HOCH** | Die [Ausnahme für Kleinstunternehmen](https://sozialministeriumservice.gv.at/Marktueberwachung_digitale_Barrierefreiheit/Informationen_fuer_Unternehmen/Ausnahme_Kleinstunternehmen/Ausnahmen-fuer-Kleinstunternehmen.de.html) betrifft Dienstleistungen. Erfasste Verbraucherprodukte sind getrennt zu prüfen. | O-27 offen, V-09/V-28 und H-01 vor dem ersten betroffenen Angebot, auch in Phase 1. |
| **C-04** | **HOCH** | [Batterieverordnung Art. 11, 77 und 96](https://eur-lex.europa.eu/eli/reg/2023/1542/oj/deu) je Kategorie und Rolle prüfen. Batteriepass betrifft ab 18.02.2027 LV-Batterien, Industriebatterien über 2 kWh und Elektrofahrzeugbatterien. | Entnehmbarkeit und Austauschbarkeit samt Ausnahmen getrennt vom Batteriepass vor dem Stichtag klären. O-74 und O-76 bleiben offen. |
| **C-05** | **HOCH** | Unterstützungsdauer der Komponenten gegen die eigene Verpflichtung prüfen. Nach [CRA Anhang III und Art. 32](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/deu) sind Router und Firewalls bei entsprechender Kernfunktion unterschiedlich eingestuft. | Router Klasse I, Firewalls Klasse II. Je Variante Verfahren und externe Bewertung prüfen. Keine pauschale Modul-A-Freigabe oder feste Fünfjahresannahme. |
| **C-06** | **MITTEL** | Fristen und Rechtstexte sind je Produkt und Leistung zu prüfen. | Nachträge in Kapitel 24, 39 und 46. Offene Fristentscheidungen und Rechtsprüfung vor Freigabe. |

### 1.3 Bereinigung von Kapitel-Widersprüchen (verhindert KI-Fehlimplementierungen)

Wenn KI-Agenten einzelne Kapitel als Spezifikation lesen, erzeugen Altlasten widersprüchlichen Code. Folgende Konflikte sollten vor dem jeweiligen Arbeitspaket bereinigt werden:

1. **Journal-Schreibweg:** O-79 gilt. Der alte Journal-Postausgang ist historisch. Die Versandwarteschlange AP-11 betrifft externe Wirkungen. Funktions- und Tabelleneigentümer sind in Kapitel 06 bewusst getrennt.
2. **Anlagenverzeichnis:** Kapitel 37 und 42 verwenden vier Zustände und das getrennte signierte Manifest.
3. **Feed-Alterung:** Veraltet nach zwei Intervallen ist keine beschlossene Komplettsperre. Der Vorschlag in Kapitel 56 wartet auf O-111.
4. **Lokale KI und Datenschutz:** Verarbeitung von Anfragen und GPS-Folgenabschätzung in Kapitel 22 nachgezogen. Betriebsnachweis vor Einsatz erforderlich.
5. **Steuer:** Die Formel in Kapitel 07 berücksichtigt den anwendbaren Satz. Belegabgleich pro Markt bleibt Freigabetest.
6. **Konsistenz:** O-98 regelt die Sitzung. Der Übergabecode gilt einmal für zehn Minuten. Den Preis-Cache steuert ppc-core gemäß Kapitel 41.
7. **Zahlungs- und App-Altlasten:** O-108 gilt, IF-02 ist stillgelegt. Die Browser-Zustellung und spätere Apps getrennt prüfen.
8. **Monitoring-Takt ([31](31-schnittstellentests-risiko.md) vs. [33](33-ueberwachung-statusseite.md)):** 5-Minuten-Takt gegen < 10 min Laufzeit entkoppeln (leichte Health-Proben alle 2–5 min; tiefer Rauchtest stündlich; externe Partner-APIs nur passiv über echte Fehlerquoten statt 288 Testcalls/Tag überwachen; `cradipa-edge` und `ppc-ki` ins Monitoring aufnehmen).

---

## 2. Verbesserungen für Bedienbarkeit (UX), IT-Workflows und 1-Personen-Betrieb

### 2.1 Conversion- und Bedienbarkeits-Hebel (Entscheidungsvorschläge)

1. **Nicht freigegebene Alternative zu O-98: persistenter Warenkorb für angemeldete Kunden ([47](47-ablaeufe-rueckfaelle.md) A-04, [05](05-daten-postgresql.md)):** Das Löschen des Warenkorbs 2 Minuten nach Tab-Schließen (oder nach Failover durch `UNLOGGED`-Sitzungen) widerspricht dem B2B-Einkaufsalltag (morgens zusammenstellen, nachmittags nach Rücksprache bestellen). *Vorschlag:* Warenkorb an `kunde_id` in einer normalen Tabelle 30 Tage speichern; Preise und Verfügbarkeit werden beim Öffnen der Kasse ohnehin neu berechnet (K-03), Reservierungen entstehen erst beim Bestellbutton.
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
3. **Vorschlag O-113, noch nicht freigegeben: Stufe 3 statt Stufe 4 bei Rückzahlung auf die Original-Zahlungsquelle ([13](13-administration.md), [42](42-geschaeftsregeln-ablaeufe.md)):** Erstattungen > 1.000 € zurück auf dieselbe Stripe-Zahlung oder dieselbe ursprüngliche Kunden-IBAN über **Stufe 3** (sofort mit Hardware-Key) erlauben; **Stufe 4** (24 h + Zweitgerät) auf abweichende/neue IBANs und eigene Bankdaten beschränken.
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

### 4.2 Vorschlag zur KI-Prüfung · O-112 offen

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
| **M0 · Vorlauf & Rechts-Scope** | O-01 (BMD), O-09 (WORM-Zwischenlösung), O-43 (CRA-Scope), V-02 (Stripe), V-14 (ecosio), **BattVO-Prüfung (Stichtag 18.02.2027)** | **O-43 sofort, Batterien vor 18.02.2027**, Rest bis 28.02. | **gleiche Fachfristen** |
| **M1 · Stufe 0 (Intern)** | AP-10 vor AP-5 und AP-6, AP-4 bis AP-9, AP-11 und Probeläufe AP-12 bis AP-14 gemäß [55](55-technik-phase-1.md), Staging, D2-Failover, D3-Restore + DSG-05, BMD-Testimport fehlerfrei, Warteschlange, OpenAPI→C# nur nach O-112 | **Ende April 2027** *(statt 09.04. – +3 W. realistischer Infrastruktur-Puffer)* | **Ende Juni 2027** |
| **M2 · Phase 1 (Direktkunden AT)** | AP-12 bis AP-18 und H1/H2 abgenommen, geschlossener Webshop, Einladung, Rechnung, E-Rechnung/ecosio, Bankabgleich, Rückabwicklung, CRADiPa-Blocker CR-01/02/08 behoben | **Juli 2027** *(statt 18.06.)* | **Oktober 2027** |
| **M3 · CRA-Vollkonformität & Phase 2 (Firmen)** | Firmenanmeldung, Rechnung/Überweisung/SEPA/Stripe-Karte, **CRA-Akten + Meldeweg P-01 mit Vertretung + SD-06 komplett VOR 11.12.2027** | **November 2027** *(CRA-Stichtag 11.12.2027 sicher eingehalten)* | **CRA-Gate bis 30.11.2027 fix**; Phase 2 ggf. **Q1 2028** |
| **M4 · Phase 3 (Öffentlicher Shop)** | Privatkunden, Stripe (Karte/Klarna/PayPal ≤ 1.000 €), Überweisung/SEPA, Widerrufsbutton (sichere IBAN!), BaFG-Check, Selbstangriff Kap. 32 | **März 2028** | **Q3 2028** |
| **M5 · Stufe 3–5 (Logistik, lokale KI, Services)** | Zustellseite (mit Tour-Offline-Puffer), lokale KI-RAG, Firmenbudgets/Abos, Anlagenverzeichnis (`endoflife.date`), Zero-Touch, Erweiterungskatalog | **Q2–Q3 2028** | **Q4 2028 – Q1 2029** |

**Steuerungsregel (Freitags-Check):** Jeden Freitag werden genau drei Kennzahlen gemessen: (1) erfolgreich ausgeführte A-Fälle laut CI je Build, Testquellenverweise separat, (2) durchschnittliche menschliche Review-Zeit je PR (Ziel: < 45 min bei Stufe B, < 3 h bei Stufe C) und (3) Nacharbeitsquote durch KI-Fehler. Überschreitet die Nacharbeitsquote 25 % oder bleiben mehr als 2 PRs in der Abnahme liegen, wird die KI-Generierung pausiert, bis der Rückstau abgebaut und die Ursache als automatischer Vertragstest verankert ist.

---

## 5. Priorisierte Entscheidungsliste für Wolfgang Preier

1. **Sofort (Sicherheit & Recht):** C-01 (Trennung von Rücktritt und Kontodaten prüfen), C-02 (O-43 CRA-Portfolio einstufen + SD-06 planen), C-03 (BaFG-Trennung Eigenbau-PC vs. Shop), C-04 (BattVO 18.02.2027 prüfen).
2. **Vor Stufe 0:** AP-10 und AP-8, Wiederanlauf, HTTP 503, Hash-Vertrag v1 und AP-11 prüfen. Journaltrennung und zusätzliche Reviewregeln nur nach O-109 bzw. O-112.
3. **Vor Phase 1/2 (Umfang & UX):** Valhalla-VM streichen (Batch-Tabelle), `ppc-sealservice` bis nach Phase 2 einfrieren, persistenten Warenkorb, Sammel-Freigaben/Cut-off-Batching und Stufe-3-Original-Erstattungen freigeben.
4. **Differenzierung (Phase 2/3 & Stufe 4):** Parametrische IT-Filter + „Passt zu meinen Geräten“, gestaffelte Kleinpaket-Pauschale (X-04 vorziehen), automatische Listenpreis-Angebote > 1.000 €, `endoflife.date`-Anbindung.

Co-Autor: Google Antigravity (Gemini)

Co-Autor: OpenAI Codex
