# 50 CRADiPa im PPCShop: Anbindung über Schnittstellen statt Doppelentwicklung

Fassung 1.0.27 · neu am 10.12.2026 (1.0.25), abgestimmt mit dem Memo von Antigravity (1.0.26), Umsetzungsstand (1.0.27), nach Auftrag von Wolfgang Preier (10.12.2026, 01:34 Uhr): „Prüfe, wie CRADiPa per Schnittstelle in den PPCShop eingebaut werden kann, damit keine Doppelentwicklung stattfinden muss. Im PPCShop API-, MCP- und Web-Schnittstellen für alle Aufgaben, die CRADiPa erfüllen muss, inklusive Siegel und Siegel-Repository.“

Geprüfter Stand: CRADiPa `main` (Workspace 0.9.0, README v0.10.0, 16 Crates), Handbuch Kap. 03 „Software-, Modul- und API-Referenz“, Schema `schemas/cce-v0.1.schema.json`. CRADiPa wird von Wolfgang Preier mit Antigravity entwickelt; PPCShop, PPC-Seals und ShopTest mit Claude. Dieses Kapitel ist der **Vorschlag von Claude**; die mit „Antigravity“ markierten Punkte sind Bitten an die CRADiPa-Seite und müssen dort bestätigt werden.

## 1 Grundsatz: wer ist wofür zuständig

| System | ist zuständig für | ist **nicht** zuständig für |
|---|---|---|
| **PPCShop** | Stammdaten (Artikel, Lieferanten, Teile, Geräte mit Seriennummer), Bestellungen, Sendungen und Packplatz, Kunden, Journal, Admin-Freigaben (Stufen, IT-Ticket), Herstellerakte als Ablage (Erklärungen, Prüfberichte als PDF/A), Melde-Uhren und Absenden durch Wolfgang | Auswertung der EU-Regeln, Produktpass, PPWR-Berechnung, EPR-Summen, Feed-Abgleich, ENISA-Entwurf |
| **CRADiPa** | Rechtsregeln (Rego, `eu-core`), Produktpass (DPP, QR, GS1 Digital Link), PPWR Art. 24 Leerraum und Kartonwahl, EPR-Summen je Land und Material, Monitoring gegen CSAF, KEV und Safety Gate, ENISA-Meldeentwurf, SD-JWT-Nachweise, ZK-Beweise, Föderation (GTIN Commons) | Bestellungen, Zahlungen, Kunden, Journal |
| **PPC-Seals** (`ppc-sealservice`, Kap. 49) | Zeitnachweis und Unveränderlichkeit für Hashes aller Nachweise beider Systeme | Inhalte |
| **ppcshop-siegel** (Repository) | öffentliche Ablage der Tagessiegel und Nachweis-Listen (Spiegel auf GitHub) | – |

Regel: **Was CRADiPa schon kann, baut PPCShop nicht nach.** PPCShop liefert die Daten und zeigt die Ergebnisse. Fehlt CRADiPa etwas, wird es dort ergänzt (Bitte an Antigravity), nicht im Shop.

## 2 Was im Plan entfällt oder sich ändert

| Plan bisher | Neu | Folge |
|---|---|---|
| Kap. 44 §3 Register aller Regelungen, „Assistent ordnet Rechtsakte zu“ (H-01), Regelungsradar (H-08) | Regelprüfung durch CRADiPa `PolicyEvaluator` (`eu-core.rego`); PPC-eigene Regeln (z. B. Eigenbau-Geräte, KI-VO §8) als **zusätzliches Rego-Paket** `ppc.rego`, das CRADiPa lädt | keine eigene Regel-Engine im Shop |
| Kap. 44 §5 Tabelle `produktpass` | DPP-Daten im CCE-Umschlag bei CRADiPa; Shop hält nur Verweis (GTIN, `gs1_digital_link`, Stand) | Tabelle entfällt |
| Kap. 45 §4 P-02 Kartonwahl und Leerraum, §5 Berechnungen | `POST /api/v1/ppwr/assess` von CRADiPa am Packplatz | eigene 3D-Regel entfällt |
| Kap. 45 P-06 Mengenmeldung | `POST /api/v1/epr/record` je Sendung, `GET /api/v1/epr/summary` je Zeitraum; Shop erzeugt daraus nur noch den Beleg mit Siegel | eigene Summenbildung entfällt |
| Kap. 46 §6 `ppc-vuln` (Feeds, Treffer) für **verkaufte Produkte** | `GET /api/v1/monitoring/scan` von CRADiPa | `ppc-vuln` bleibt nur für die **eigene Software** (SBOM des Shops); dafür ist SOVECA der passende Kandidat (gleiche Logik wie hier, eigener Vorschlag) |
| Kap. 46 §7 SW-04, §8 VF-06 Meldeformulare | `POST /api/v1/monitoring/enisa-draft` liefert den Entwurf mit 24 h/72 h/14 d; Shop setzt die Uhren, zeigt den Entwurf, Wolfgang sendet ab (Stufe 3) | `ppc-nachweis` erzeugt keine eigenen ENISA-Formulare |
| Kap. 03 Produktseite Pflichtblöcke GPSR, Pass | Web Component `<cradipa-passport>` und `/01/{gtin14}` | eigene Darstellung entfällt, Shop bindet ein |
| Kap. 44 §5 `modell`, `konformitaet`, `teil`, `geraet`, `registrierung`, `pflicht`, `vorfall` | **bleiben im Shop** (CRADiPa hat dafür kein Datenmodell); der Shop übergibt die daraus abgeleiteten Felder an CRADiPa (Abschnitt 4) | unverändert |

Geschätzte Einsparung im Zeitplan (Kap. 17): Modulwoche H1 halbiert, PPWR-Teil von Stufe 2 rund 1 Modulwoche, `ppc-vuln` für Produkte 1 Modulwoche; dafür neu 1 Modulwoche „CRADiPa-Anbindung“ (Abschnitt 7). Netto etwa 1,5 Modulwochen weniger.

## 3 Aufbau

```
                 Internet (sedat)
                      │
   ppcshop.online ────┼── statische Seiten von ppc-sitegen: Pflichtblöcke, /pass/{gtin}.json, /01/{gtin14}
                      │      (zur Build-Zeit aus CRADiPa erzeugt, kein öffentlicher Weg zu CRADiPa)
   PPCShop (Rust) ────┼── ppc-cradipa (Client, HMAC v1) ──► CRADiPa-Edge (private API, nur intern)
      │   ▲           │
      │   └── Rückruf: GET /api/v1/compliance/katalog  ◄── CRADiPa CatalogSource „ppcshop“
      │
      ├── Journal-Ereignisse COMPLIANCE_*  ─► Tagessiegel ─► PPC-Seals ─► ppcshop-siegel
      └── MCP-Server des Shops: Werkzeuge cradipa_* (weitergereicht, mit Admin-Stufen)
```

* CRADiPa läuft als **eigener Dienst** (`cradipa-edge`, Container oder systemd-Einheit) auf der Shop-VM, gebunden an `127.0.0.1` bzw. das interne Netz. Kein Einbau als Bibliothek: getrennte Verantwortung (Antigravity/Claude), getrennte Releases und CRA-Nachweise, austauschbar.
* **Kein öffentlicher Weg zu CRADiPa** (geändert in 1.0.26 nach dem Memo von Antigravity): `cradipa-edge` läuft in der Netzzone Kern (App-VM) neben `ppc-core`, ohne Zugriff auf die Schemas des Shops. Eigene Daten liegen im Schema `cradipa` mit der Rolle `cradipa_app` oder in einer eigenen SQLite-Datei. Alles Öffentliche erzeugt `ppc-sitegen` zur Build-Zeit statisch.
* Ausfall von CRADiPa: Bestellungen laufen weiter (Kap. 40 Rückfall). Produktseiten zeigen den zuletzt gespeicherten Pass aus dem Shop-Zwischenspeicher mit Datum; Packplatz fällt auf „Karton manuell wählen und Leerraum nachmessen“ zurück und markiert die Sendung zur Nachbuchung; Monitoring holt verpasste Läufe nach.

## 4 Verträge (Fortsetzung der Nummern aus Kap. 49)

### SD-04 Produktdaten: PPCShop → CRADiPa

* **Richtung Push:** Bei jeder Freigabe oder Änderung eines Artikels (Kap. 07, Kap. 44 H-01) sendet PPCShop den CCE-Umschlag `POST /api/v1/products`. **Richtung Pull zum Abgleich:** CRADiPa holt nachts `GET /api/v1/compliance/katalog` vom Shop (neue Shop-API, liefert alle Umschläge mit `etag`), damit nichts verloren geht. Bitte an Antigravity: `CatalogSource`-Adapter `PpcShopCatalogSource` (wie `JsonCatalogAdapter`, mit HMAC v1).
* **Abbildung Shop → CCE v0.1:**

| CCE-Feld | aus dem Shop |
|---|---|
| `product_identity.gtin`, `name`, `mpn`, `shop_role` | Artikel; `shop_role` aus `hersteller.modell.rolle` (Hersteller, Händler, Einführer) |
| `economic_operators.manufacturer`, `eu_responsible_person` | Lieferanten- bzw. Herstellerstamm (Kap. 44 §7 Katalogfelder) |
| `cra_digital_security.*` | `modell.rechtsakte`, CE, `konformitaet` (Verweis auf die Erklärung), Support-Ende; `sbom_commitment` = SHA-256 der SBOM (Eigenbau: aus dem Build, Kap. 46; Fremdgerät: vom Hersteller, sonst leer); `vex_status` aus der letzten Bewertung |
| `dpp_physical_circularity.*` | Batterie, EPREL, Ersatzteiljahre, WEEE und Länder aus `hersteller.registrierung` |
| `ppwr_packaging.*` | `verpackung.artikel_verpackung` mit Komponenten, Maße, Erklärung, Sortierhinweise |
| `gpsr_safety.warnings` | Warnhinweise je Artikel |
| `trust_and_proofs.trust_tier` | `1` bei geprüften Herstellerangaben (Admin-Stufe 2), sonst `0` (Entwurf; Regel `TRUST-001` hält ihn auf Gelb) |

* Antwort: `POST` speichert nur (201); die CRADiPa-Ampel (Grün, Gelb, Rot) mit Regel-IDs holt der Shop je Zielland mit `GET /api/v1/products/{gtin}?country=..&date=..` und prüft dabei, dass der gespeicherte Umschlag dem gesendeten gleicht (1.0.27, nach Test gegen das echte CRADiPa). Der Shop speichert sie je Artikel. **Rot sperrt den Verkauf** in die betroffenen Länder (Kap. 44 §1). Gelb erzeugt eine Admin-Aufgabe (Kap. 48).
* Journal: `COMPLIANCE_GEPRUEFT` mit Artikel, CCE-Hash, Regelstand (`eu-core-JJJJ.MM`), Ampel.

### SD-05 Packplatz und EPR: PPCShop → CRADiPa

* P-02: `POST /api/v1/ppwr/assess` mit Kartonkandidaten und Verkaufsverpackungen; Ergebnis Leerraum in %, `compliant_art24`, empfohlener Karton. Abweichung nur mit Begründung (Admin-Stufe 1), Journal `VERPACKUNG_BEWERTET`.
* Nach dem Versand: `POST /api/v1/epr/record` je Sendung (Land, Materialcode, Masse, Kundenart). P-06: `GET /api/v1/epr/summary?period=JJJJ-MM`; der Shop macht daraus den Beleg (PDF/A, Kap. 23) und siegelt ihn.
* Bitte an Antigravity: Kundenart (Haushalt/gewerblich) und Rücknahme-Abzug (P-04) in `EprLedger` ergänzen, falls noch nicht vorhanden; Idempotenz über eine Sendungskennung.

### SD-06 Überwachung und Meldungen: PPCShop ↔ CRADiPa

* Täglich und bei neuem Feed-Eintrag: PPCShop ruft `GET /api/v1/monitoring/scan`. Treffer werden zu Vorgängen (SW-01 für Produkte, H-03 Marktbeobachtung).
* Unfall, aktiv ausgenutzte Schwachstelle und schwerwiegenden Sicherheitsvorfall getrennt einstufen ([P-01](51-abnahme.md)). Bei schwerwiegendem Vorfall eigenen Abschluss einen Monat nach Vorfallmeldung verfolgen, bis zur Vertragserweiterung manuell. Für die aktiv ausgenutzte Schwachstelle: `POST /api/v1/monitoring/enisa-draft`; der Shop setzt die Melde-Uhren (VF-02), zeigt den Entwurf in der Admin-App, Wolfgang sendet ab (Stufe 3). Journal `MELDUNG_ENTWURF`, `MELDUNG_ABGESCHICKT`.
* Kunden betroffener Seriennummern ermittelt der Shop selbst (Geräte, Anlagenverzeichnis).

### SD-07 Öffentliche Seiten: Web (statisch, geändert in 1.0.26)

* `ppc-sitegen` fragt beim Erzeugen jeder Produktseite `GET /api/v1/public/passport/{gtin}` intern ab und rendert die Pflichtblöcke (GPSR, Batterie, Support-Zeitraum, Verpackung) und das DPP-QR-SVG **statisch mit askama**. Das funktioniert ohne JavaScript und entspricht der CSP. **Fehlt ein Pflichtfeld oder ist die Ampel Rot, wird die Seite nicht veröffentlicht** (Kap. 03).
* `ppc-sitegen` schreibt zusätzlich `/pass/{gtin}.json` (öffentliche Projektion) und `/01/{gtin14}` (GS1 Digital Link als statische Seite bzw. JSON) auf dieselbe Herkunft.
* Optional `<cradipa-passport>` mit `cradipa-wasm` unter `/assets/` als Verbesserung (Länder umschalten, Prüfung offline). Voraussetzung sind die Befunde CR-06 und CR-07 in CRADiPa. sedat setzt `'wasm-unsafe-eval'` nur auf den Produktseiten.
* Nachweise für Firmenkunden (SD-JWT) holt `ppc-edge` im Kundenkonto intern bei CRADiPa und gibt sie als Download aus.

### SD-08 Siegel: CRADiPa-Nachweise → PPC-Seals → ppcshop-siegel

* Jeder Nachweis beider Systeme bekommt einen **Hash im PPC-Siegellog**: CCE-Hash (SD-04), SBOM-Commitment, SD-JWT-Digest, ZK-Beweis-Umschlag, EPR-Monatsbeleg, ENISA-Entwurf und Meldung.
* Weg 1 (sofort, ohne Änderung an CRADiPa): Der Shop bucht die Hashes als Journal-Ereignisse; das Tagessiegel des Journals (Kap. 06, 49) deckt sie mit ab und wird in **ppcshop-siegel** veröffentlicht.
* Weg 2 (von Antigravity im Memo vorgeschlagen): neuer Port `TransparencySealPort` (`submit_hashes`, `fetch_proof`, `verify_proof`) mit Adapter `PpcSealServiceProxy` (`POST https://seals.ppc.at/v1/hashes`, Antwort Einschlussbeweis und Checkpoint, Kap. 49 API v1). Dann trägt CRADiPa jeden Nachweis selbst ein, auch für andere Shops, die CRADiPa ohne PPCShop nutzen.
* Prüfen: `cradipa-verify` und `ppc-verify` erkennen beide den Einschlussbeweis (gemeinsames Format C2SP tlog-tiles / signed-note).

### SD-09 MCP: KI-Werkzeuge

* Der MCP-Server des Shops (O-50) reicht die CRADiPa-Werkzeuge `cradipa_validate_gtin`, `cradipa_evaluate_product`, `cradipa_assess_ppwr_carton`, `cradipa_generate_dpp_qr` weiter, **nur lesend** und mit der Admin-Stufe des Aufrufers. Schreibende Aufrufe (Produkt speichern, EPR buchen) gibt es über MCP nicht; die laufen nur über SD-04/SD-05.
* Zusätzlich Shop-Werkzeuge `ppc_artikel_compliance` (Ampel und Regeln eines Artikels) und `ppc_meldung_status`.

### Gemeinsame Regeln für SD-04 bis SD-09

* Authentisierung intern: **HMAC v1 wie SD-01** (Kopfzeilen Client-Kennung, Zeitstempel, Nonce, Signatur über Methode, Pfad, Körper-Hash), getrennte Schlüssel je Richtung; zusätzlich Bindung an `127.0.0.1` bzw. internes Netz. Bitte an Antigravity: Prüfung in `cradipa-edge` für alle nicht öffentlichen Pfade.
* Idempotenz über `Idempotency-Key`; Zeitlimit 5 s (Packplatz 2 s), 3 Wiederholungen mit Wartezeit.
* Versionierung: Pfad `/api/v1`, Schema-Version im Umschlag (`envelope_version`); der Shop prüft beim Start `GET /health` auf Mindestversion.
* Tests: CI von PPCShop baut **das echte CRADiPa** aus dem öffentlichen Repository (fester Commit, Prüfsumme) und spielt SD-04 bis SD-08 durch, inklusive Störungen (Dienst weg, Zeitüberschreitung, falsche Signatur). Ein Simulator in ShopTest ist nicht nötig, weil CRADiPa offen und lokal lauffähig ist.

## 5 Sicherheits- und Fehlerpunkte in CRADiPa (Meldung nach stehender Vorgabe vom 9.12.2026)

| Nr. | Befund (geprüft am 10.12.2026) | Gewicht | Vorschlag |
|---|---|---|---|
| CR-01 | Private Pfade von `cradipa-edge` (Produkte schreiben, CSV-Import, EPR buchen, ZK-Beweis erzeugen, Monitoring, MCP-Proxy) haben **keine Authentisierung**; Schutz nur durch Bindung an `127.0.0.1` | hoch, sobald nicht nur lokal | HMAC v1 oder mTLS für alle nicht öffentlichen Pfade; Start verweigern, wenn `CRADIPA_BIND` nicht lokal ist und kein Schlüssel gesetzt |
| CR-02 | Ohne `CRADIPA_ISSUER_SEED_HEX` nutzt `cradipa-edge` einen **festen Entwicklungs-Schlüssel** für SD-JWT | hoch in Produktion | Schalter „Produktion“: ohne Schlüssel kein Start; Schlüssel aus Signier-VM/KMS |
| CR-03 | Nachweise nur mit **Ed25519**, keine Post-Quanten-Signatur | mittel (PPC-Vorgabe O-13: PQC zuerst) | hybrid Ed25519 + ML-DSA-65 wie `ppc-siegel` (AWS-LC), oder Signatur über den Signierdienst SD-01 |
| CR-04 | Version uneinheitlich: Workspace `0.9.0`, README `v0.10.0` | niedrig | Version an einer Stelle pflegen, Prüfung in `cargo xtask check` |
| CR-05 | Speicher SQLite/JSON neben PostgreSQL 18 des Shops | niedrig | eigenes Schema `cradipa` mit Rolle `cradipa_app` (Vorschlag des Memos) oder eigene SQLite-Datei mit täglicher Sicherung in WORM; kein Zugriff auf andere Schemas |
| CR-06 | `<cradipa-passport>` setzt Stile inline (`<style>` im Shadow Root), das blockiert die CSP `style-src 'self'` | mittel | Stile aus `/assets/cradipa-passport.css` laden oder `adoptedStyleSheets` |
| CR-07 | Widget ruft `api-base` zur Laufzeit ab (Pass und Prüfung per POST), CRADiPa ist aber nicht öffentlich | mittel | Daten aus `/pass/{gtin}.json` derselben Herkunft, Prüfung nur über `cradipa-wasm` |
| CR-08 | `POST /api/v1/epr/record` wertet `Idempotency-Key` nicht aus: zweimal gesendet ergibt doppelte Masse (nachgestellt am 10.12.2026) | mittel (falsche EPR-Meldung) | Idempotenz über Sendungskennung im `EprLedger`; bis dahin wiederholt der Shop EPR-Buchungen nie und bucht bei Ausfall nach |
| CR-09 | Antwort von `/api/v1/ppwr/assess` nur mit `empty_space_pct` und `compliant_art24`, ohne Volumina | niedrig | Karton- und Produktvolumen mitliefern, damit der Nachweis nachrechenbar ist |

Antwort an Antigravity mit allen Punkten: `CRADiPa-Plan/docs/integration/02-antwort-claude-zur-abstimmung.md` (Drive), Kopie in den Projektdateien. Aufbewahrung der Siegel mindestens 10 Jahre (CRA), nicht 7. Der Shop nutzt CRADiPa produktiv erst, wenn CR-01 und CR-02 behoben sind.

## 5a Stand der Umsetzung (1.0.27)

| Was | Wo | Stand |
|---|---|---|
| Vertrag SD-04 bis SD-09 | PPCShop `docs/schnittstellen/cradipa.md` (Fassung 2) | gültig (O-105); Kopie für Antigravity im Drive-Ordner CRADiPa-Plan/docs/integration |
| Crate `ppc-cradipa` (CCE v0.1, Abbildung, Client HMAC v1, Rückfall, Katalog-API) | PPCShop 0.4.0 | fertig, 5 CCE-Referenzvektoren verlustfrei |
| Test gegen echtes CRADiPa | `ci/cradipa-test.sh`, CI-Job `cradipa`, Commit 245668c | grün |
| SD-08 Weg 1: Nachweise im Journal | PPCShop 0.4.1, Migration 0006, `ppc_cradipa::journal` | fertig: `COMPLIANCE_GEPRUEFT`, `VERPACKUNG_BEWERTET`, `EPR_GEBUCHT`, `EPR_MONATSBELEG`, `MELDUNG_ENTWURF`, `MELDUNG_ABGESCHICKT`, `NACHWEIS_ERFASST` (alle nur Information; Dateihash bei Belegbezug in kanonischer Nutzlast gebunden, `doc_sha256` zusätzlich als Verweis) |
| Shop-API, Packplatz, Melde-Uhren, MCP | PPCShop | mit den Stufen laut Abschnitt 7 |
| CR-01, CR-02, CR-08 | CRADiPa (Antigravity) | offen; produktiv erst danach |

## 6 Aufgabenteilung

| Wer | Aufgabe | Repository |
|---|---|---|
| Claude | Crate `ppc-cradipa` (Client SD-04 bis SD-07, HMAC v1, Rückfall-Zwischenspeicher), Shop-API `GET /api/v1/compliance/katalog`, CCE-Abbildung mit Tests gegen die 5 CCE-Referenzvektoren, Journal-Ereignisse `COMPLIANCE_*`, MCP-Weiterleitung, Einbindung `<cradipa-passport>`, CI-Lauf gegen echtes CRADiPa | PPCShop |
| Claude | Rego-Paket `ppc.rego` (PPC-eigene Regeln: Eigenbau, KI-VO, Hersteller-Pflichten aus Kap. 44) als Beitrag an CRADiPa | Vorschlag als PR an CRADiPa nach Freigabe |
| Antigravity | CR-01 (SD-01-Middleware), CR-02 (vor Produktion), CR-03, CR-04, CR-06, CR-07; `PpcShopCatalogSource`; `TransparencySealPort`/`PpcSealServiceProxy`; EPR-Ergänzungen (SD-05) | CRADiPa |
| beide | Vertragsdatei `docs/schnittstellen/cradipa.md` in PPCShop, gleiche Fassung im CRADiPa-Handbuch; jede Änderung mit neuer Fassung auf beiden Seiten | PPCShop, CRADiPa |
| Wolfgang | Entscheidungen O-104 bis O-106 | – |

## 7 Reihenfolge

1. Vertrag (dieses Kapitel) mit Antigravity abstimmen; CR-01 und CR-02 in CRADiPa beheben.
2. PPCShop: `ppc-cradipa` mit SD-04 und SD-07 (Stufe 1, nach Katalog Kap. 07), CI gegen CRADiPa.
3. SD-05 mit dem Packplatz (Stufe 2), SD-06 mit dem Vorfall-Ablauf (Stufe 2).
4. SD-08 Weg 1 sofort mit dem Journal; Weg 2, sobald PPC-Seals D1 läuft.
5. SD-09 mit dem MCP-Server des Shops.

## 8 Entscheidungen

| Nr. | Frage | Vorschlag |
|---|---|---|
| O-104 | CRADiPa als eigener Dienst neben dem Shop oder als Bibliothek im Shop | **entschieden 10.12.2026: eigener Dienst** (Abschnitt 3) |
| O-105 | Wo liegt der gültige Vertrag | **entschieden 10.12.2026:** in PPCShop `docs/schnittstellen/cradipa.md`, CRADiPa verweist darauf |
| O-106 | Teile von Kap. 44 bis 46 laut Abschnitt 2 an CRADiPa abgeben | **entschieden 10.12.2026: ja**, wie in der Tabelle |

## 9 Versionen dieses Kapitels

* 1.0.25: neu (Prüfung, Verträge SD-04 bis SD-09, Befunde CR-01 bis CR-05, Aufgabenteilung).
* 1.0.26: abgestimmt mit dem Memo 01 von Antigravity: CRADiPa ganz intern, SD-07 statisch über ppc-sitegen, `TransparencySealPort`, Befunde CR-06 und CR-07, Speicher nach CR-05.
* 1.0.27: Stand der Umsetzung (Abschnitt 5a), SD-04 Ampel über `GET`, Befunde CR-08 und CR-09.

Co-Autor: OpenAI Codex
