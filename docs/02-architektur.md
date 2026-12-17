# 02 Architektur

![Systemarchitektur](../diagramme/01_systemarchitektur.png)

## Grundsätze

1. **Statisch, was statisch sein kann.** Katalog-, Inhalts- und Rechtsseiten sowie Medien liefert seda hinter sedat.
2. **sedat ist der einzige öffentliche Eingang** (O-60). Alle Namen laufen über sedat, das nach Name und Pfad auf Upstream-Pools verteilt; die Dienste haben keine aus dem Internet erreichbaren Ports. `sedat-kern` ist ein versioniertes gemeinsames Crate aus dem sedat-Repository für interne TLS-Verbindungen ([28](28-eingang-sedat-cluster.md), [41](41-architektur-sicherheit-pruefung.md)).
3. **Kerndienste sind nie öffentlich.** Sie sind nur aus dem internen Netz erreichbar.
4. **Keine eigene PKI.** Server weisen sich mit Let's-Encrypt-Zertifikaten aus, Personen mit Passkeys, Dienste untereinander mit privaten Geheimnissen (HMAC-signierte Anfragen).
5. **Alles ist Open Source.** Sicherheit beruht auf Geheimnissen und Schlüsseln, nicht auf verborgenem Code.

## Komponenten

| Komponente | Aufgabe | Technik | Status |
|---|---|---|---|
| sedat | **einziger öffentlicher Eingang** für alle Namen: TLS 1.3 mit X25519MLKEM768, h2/h3, ACME DNS-01 mit ARI, Limits und Netzfilter je Route, Upstream-Pools mit Gesundheitsprüfung und Wiederholung, Angriffssperren | Rust | vorhanden **0.2.10** (geprüft 8.12.2026, [28](28-eingang-sedat-cluster.md)) |
| seda | statische Seiten und Medien aus dem Speicher | Rust | vorhanden 0.2.4, **unverändert** ([03](03-webseiten-seda.md)) |
| `sedat-kern` | **versioniertes gemeinsames Crate aus dem sedat-Repository** (kein lokaler Klon, Korrektur 1.0.5): TLS mit aws-lc-rs, ACME DNS-01, Limits, Sperren, Audit-Log, Prometheus | Rust-Crate im PPCShop-Workspace | neu (aus sedat übernommen) |
| `ppc-edge` | ein Programm mit Modulen: Konto, Warenkorb, Kasse, Suche, Preise/Lager, Widerruf, Rückgabe, Alarme, Newsletter, Zustellung, Signierseite für Empfänger | Rust, je Modul eigener Listener möglich | neu |
| `ppc-payhook` | Webhooks bzw. Benachrichtigungen der Zahlungsdienstleister; eigener Prozess, reicht an `ppc-pay` weiter | Rust | neu |
| `ppc-pay` | **Zahlungs-API**: einzige Schnittstelle von ppc-core zu Online-Zahlungen; spricht über Unix-Socket und JSON mit je einem Plugin pro Zahlungsdienstleister ([08](08-zahlung.md)) | Rust | neu, Vorgabe 7.12.2026 |
| Zahlungs-Plugins | `pay-stripe` für Firmen-Kreditkarten (Phase 2) sowie Karte, Klarna und PayPal (Phase 3); kein mPAY24 (O-108), `pay-sim` für Tests. Je Prozess eigene Berechtigungen. |
| `ppc-mcp` | öffentlicher MCP-Server, anonym; eigener Prozess | Rust | neu |
| `ppc-pubd` | nimmt signierte Seiten-Generationen an, schaltet um, löst seda-Reload aus | Rust | neu |
| tannbru | Kontaktformular mit ALTCHA, Übergabe an M-Con | Go | vorhanden (Nachfolger von ppc-contact) |
| M-Con | Mail-Queue, Versand, .eml-Archiv | Go | vorhanden 0.1.5; keine Änderung nötig |
| `ppc-core` | Katalog, Preis, Pakete, Kunde, Auftrag, Vertrag/Abo, Beleg, Zahlung, Mahnwesen, Lieferung, Rückgabe, Steuer/OSS; Admin-API, Zustell-API | Rust | neu |
| `ppc-admin-mcp` | MCP-Zugang zur Verwaltung (für die Admin-App und KI-Werkzeuge im Büro) | Rust, Teil von ppc-core oder eigener Prozess | neu |
| `ppc-ledger` | Eigentümer des Journals (Rolle `ppc_ledger`, Funktion `journal.buchen()`); Siegel, WORM-Ablage, Merkle-Bäume (O-79) | Rust | neu |
| `ppc-signer` | Signierdienst: Ed25519 und ML-DSA-65 für Siegel, Manifeste, BuErf-Pakete, Releases | Rust, eigene VM | neu |
| `ppc-verify` | unabhängige Prüfung von Journal, Siegeln, Belegen, Sichten; öffentlich nutzbar | Rust, getrennter Code | neu |
| `ppc-feed-*` | Importmodule je Distributor bzw. Format | Rust, systemd-Timer | neu |
| `ppc-crawl` | Marktpreise von Lieferanten, Portalen, Mitbewerbern | Rust, systemd-Timer | neu |
| Kunden-App iOS / Android | native Oberflächen (SwiftUI, Jetpack Compose) über `ppc-app-kern` (Rust, UniFFI); nur über `konto.ppcshop.online` (API bzw. MCP), dadurch austauschbar ([25](25-kunden-app.md)) | Swift, Kotlin, Rust | **später** (Vorgabe 7.12.2026); Technik entschieden 6.12.2026 (O-50) |
| `ppc-sitegen` | Katalogseiten, Feeds für Preisvergleich, Sitemap, signiertes Manifest | Rust | neu |
| `ppc-docgen` | PDF/A-3b aus Vorlagen (Rechnung, Gutschrift, Lieferschein, Bestätigung) mit **eingebetteter E-Rechnung** (Factur-X/CII und ebInterface 6.1), dazu Peppol UBL | Rust, Typst als Bibliothek | neu |
| `ppc-peppol` | Adapter zu ecosio: E-Rechnungen senden, Status und Eingangsrechnungen abholen ([12](12-buchfuehrung-bmd.md)) | Rust, Teil von ppc-core | neu |
| `ppc-route` | Routendienst mit Valhalla und OSM-Daten Mitteleuropa, nur intern, über die Schnittstelle `RoutePlanner` austauschbar ([28](28-eingang-sedat-cluster.md)) | Valhalla (C++), Adapter in Rust | neu |
| `ppc-probe` | aktive Proben, öffentliche Statusseite `status.ppcshop.online` mit Grün/Orange/Rot ([33](33-ueberwachung-statusseite.md)) | Rust | neu |
| `ppc-ki` | einzige Stelle zur lokalen KI (ollama): Suche mit RAG, Begleittexte für Angebote und Freigaben, Mail-Bestellungen lesen, Mailvorlagen, Zubehör-Vorschläge ([34](34-ki-lokal.md)) | Rust; ollama auf eigener KI-VM mit GPU | neu |
| `ppc-spiegel` | lokale Sicherung aller Bestände auf dem PC von Wolfgang, unabhängig von GitHub ([30](30-lokale-sicherung.md)) | PowerShell | neu |
| `ppc-bank` | Bankdateien: camt.053/054 einlesen, pain.008 und pain.001 erzeugen; bis 2027 Dateiaustausch über George, danach EBICS (O-14, O-87): camt.053/054 abholen, pain.008 (Lastschrift) und pain.001 (Erstattungen) einreichen | Rust | neu |
| `ppc-buerf` | BuErf-Paket je Monat | Rust | neu |
| `ppc-stats` | Statistik aus Logs, ohne Cookies | Rust | neu |
| BuErf-Brücke | Annahme und Prüfung der Pakete neben dem BMD-Server | Rust, eigenes Repository **`PPCBuErf`** (angelegt 6.12.2026, O-26) | optional |
| PostgreSQL | System of Record | Linux | neu |
| Redis | **zum Start entfallen (entschieden O-80)**; Sitzungen, Warenkörbe, Tokens in PostgreSQL | Linux | später bei Bedarf |
| PPC Admin | Verwaltung | Windows, WPF, .NET 10 | neu |
| Zustellseite | Zusteller-ID mit Passkey, Touren, Scan, Übergabe, Passwortsafe (Passkey-PRF), Zeiterfassung mit GPS, Standort alle 5 Minuten bei geöffneter Seite ([09](09-lieferung.md)) | Browser, Teil von ppc-edge | neu, Vorgabe 7.12.2026 |
| Ticketsystem | Tickets | bestehendes externes Produkt | allgemeine Ticketschnittstelle in beide Richtungen mit HMAC ([11](11-support-nachverfolgung.md)) |
| `ppc-testclient`, `ppc-test-mcp` | automatische und KI-gestützte Tests | Rust | neu |

## Adressen

Die Domain des Shops ist **`ppcshop.online`** (entschieden 8.12.2026, O-29):

| Adresse | Dienst | Inhalt |
|---|---|---|
| `www.ppcshop.online` | sedat → seda-seiten | Katalog, Inhalts- und Rechtsseiten, Dateien der Zustellseite |
| `medien.ppcshop.online` | sedat → seda-medien | Bilder, 3D-Modelle, Datenblätter |
| `konto.ppcshop.online` | sedat → ppc-edge | alle dynamischen Seiten und APIs (Konto, Warenkorb, Kasse, Suche, Widerruf, Rückgabe, Alarme, Zustell-API, Signierseite) |
| `pay.ppcshop.online` | sedat → ppc-payhook | Webhooks der Zahlungsanbieter |
| `mcp.ppcshop.online` | sedat → ppc-mcp | MCP (Streamable HTTP) |
| `kontakt.ppcshop.online` | sedat → tannbru | Kontaktformular, ALTCHA |
| `admin.ppcshop.online` | sedat (Netzfilter: nur Büronetz) → ppc-core Admin-API und Admin-MCP | nur aus dem lokalen Büronetz; Fernzugriff nur über das VPN des Büros ins Büronetz (O-30) |
| `status.ppcshop.online` | sedat → seda auf der externen Status-VM | öffentliche Statusseite ([33](33-ueberwachung-statusseite.md)) |

Alle Adressen gehören zur selben Domain und sind damit „same-site“: Das Sitzungscookie mit `SameSite=Strict` funktioniert, Formulare auf `www` senden an `konto`. Jede Adresse hat ein eigenes Let's-Encrypt-Zertifikat über DNS-01.

## Netzzonen

| Zone | Rechner | Dienste | Erreichbar von |
|---|---|---|---|
| Rand | Edge-VM | sedat, seda, ppc-pubd, ppc-edge, ppc-payhook, ppc-mcp, tannbru | Internet nur auf 443 (TCP und UDP für HTTP/3), und nur zu sedat |
| Kern | App-VM | ppc-core, ppc-admin-mcp, ppc-ledger, ppc-verify, Importe, Crawler, ppc-sitegen, ppc-docgen, ppc-bank, ppc-buerf, ppc-stats, M-Con | Edge-VM und Büro über TLS |
| Signatur | Signier-VM | ppc-signer | nur App-VM |
| Routing | Routing-VM | Valhalla (`ppc-route`) | nur App-VM |
| KI | KI-VM mit GPU | ollama, Modell, Einbettungen | nur `ppc-ki` auf der App-VM |
| Extern | kleine VM bei einem anderen Anbieter in der EU | ppc-probe, Statusseite | Internet auf 443 |
| Daten | Daten-VM D1 und Bereitschafts-VM D2 (anderer Raum, O-81) | PostgreSQL | nur App-VM |
| Archiv | WORM-Objektspeicher | Belege, Siegel, Manifeste | App-VM |
| Büro | Pilgersdorf | Admin-PCs, KI-Laufzeit, Zustellgeräte (unterwegs über das Internet) | – |

Rechenzentrum, Cluster, Netz und Sicherung verantwortet PPC selbst (Proxmox-Cluster mit Ceph, mehrfache Absicherung, Starlink als Management-Rückfall, dreifache Sicherung lokal und entfernt). Für den Shop gilt trotzdem das Ausfallmodell aus [40](40-ausfallmodell-integritaet.md): Ausfälle einzelner Knoten, eines Raums (D1) oder des ganzen Rechenzentrums sind beschrieben und geübt.

Die Edge-VM hat weder Datenbankzugang noch Geheimnisse der Kerndienste außer den eigenen HMAC-Schlüsseln zu ppc-core.

## Entscheidungen

| Nr. | Entscheidung | Begründung |
|---|---|---|
| ADR-01 | Eigenbau statt Shop-Software, Open Source | keine Abhängigkeit; verkauft wird die Dienstleistung |
| ADR-02 | Statische Seiten über sedat und seda | kleinste Angriffsfläche, schnell, billig |
| ADR-03 | APIs und MCP als eigene Dienste **hinter sedat** als einzigem Eingang (O-60, ersetzt den früheren eigenen TLS-Eingang je Dienst) | Vorgabe; ein Eingang mit Limits, Netzfilter und Sperren je Route; Dienste ohne öffentliche Ports |
| ADR-04 | `ppc-edge` als ein Programm mit Modulen; `ppc-payhook` und `ppc-mcp` getrennt | weniger Betriebsaufwand für eine Person; Webhooks und MCP haben andere Angriffsflächen |
| ADR-05 | ppc-core als modularer Monolith; ppc-ledger, ppc-signer und ppc-verify getrennt | einfacher Betrieb, getrennte Rechte am Journal und an den Schlüsseln |
| ADR-06 | PostgreSQL als einzige Datenbank | Open Source, beste Rust-Unterstützung, PITR |
| ADR-07 | Journal über geschützte Datenbankfunktion in derselben Transaktion (O-79, ersetzt Postausgang), Rechte-Trennung, Hash-Kette, hybriden Siegeln, WORM-Kopie und öffentlichen Siegeln | Unveränderbarkeit unabhängig prüfbar ([06](06-journal.md)) |
| ADR-08 | Kein Redis zum Start; falls später nötig, nur als Cache, nie Quelle der Wahrheit (O-80) | Vorgabe; Valkey gleichwertig |
| ADR-09 | Importmodule und Crawler als Rust-Binaries mit systemd-Timern | kein Python/PHP, einzeln austauschbar |
| ADR-10 | Admin als WPF-App (.NET 10), strikt getrennt über Admin-API und Admin-MCP | Windows Hello und Passkeys; spätere Zusammenführung mit CurdCMS bleibt möglich |
| ADR-11 | Zustellung als **einfache Webseite im Browser** (Vorgabe 7.12.2026; die native Zusteller-Rolle aus O-53 ist aufgehoben) | Handy-Apps später; Standort nur bei geöffneter Seite, Passwortsafe über Passkey-PRF |
| ADR-12 | Alle Mails über M-Con; Texte erzeugt ppc-core | M-Con bleibt unverändert und wiederverwendbar |
| ADR-13 | Anbieter nach [53](53-vertriebsphasen.md), SEPA über die Bank, EPC-QR | getrennte Vertriebsphasen |
| ADR-14 | Hybride Kryptografie im Schlüsselaustausch und in den Siegeln | Belege und Siegel 7 Jahre prüfbar, Schutz vor späterer Entschlüsselung |
| ADR-15 | Keine eigene PKI | Vorgabe; weniger Betrieb, Let's Encrypt und Passkeys decken alles ab |
| ADR-16 | Testuhr und Testdoppel als Teil der Architektur | Fristen und Partner sind sonst nicht prüfbar |
| ADR-17 | Layout-Vertrag statt gemeinsamer Template-Dateien; askama im Shop; Liquid als spätere gemeinsame Template-Sprache für Rust und .NET | Prüfung beim Bauen; Weg zur Zusammenführung mit CurdCMS offen |
| ADR-18 | Rechnungen über Typst-Vorlagen, E-Rechnung ebInterface 6.1 | grafisch gestaltbar, PDF/A, österreichischer Standard |
| ADR-19 | Tickets im externen Ticketsystem | vorhandenes Produkt; keine zweite Ticketverwaltung |
| ADR-21 | Native Kunden-App für iPhone und Android ohne eigene Geschäftslogik und ohne lokale Geschäftsdaten, **auf später verschoben** (7.12.2026) | Vorgabe; Server bleibt einzige Wahrheit |
| ADR-22 | seda bleibt unverändert (0.2.4); fehlende Funktionen werden außerhalb von seda gelöst oder hingenommen | Vorgabe |
| ADR-23 | Alle Prozesse zustandslos, Arbeit über Warteschlangen in PostgreSQL, Einzeldienste mit Leiterwahl über Advisory Locks; 1 bis m Eingänge, 1 bis n Datenspeicher ([27](27-skalierung-nm.md)) | Vorgabe; waagrecht erweiterbar ohne Zusatzsysteme |
| ADR-24 | Gesamttest in eigenem Repository, nur über öffentliche Wege, vor jedem Rollout ([26](26-gesamttest.md)) | Vorgabe |
| ADR-25 | Öffentliche Transparenz- und CRA-Seite ohne Anmeldung, Inhalte gemeinfrei; Rechtstexte nur als Verweis ([29](29-transparenz-cra.md)) | Vorgabe |
| ADR-26 | Kein Teil des Systems hängt allein an GitHub; vollständiger Spiegel auf dem PC von Wolfgang ([30](30-lokale-sicherung.md)) | Vorgabe |
| ADR-27 | Jede externe Schnittstelle hat einen Simulator; Rauchtest aller Funktionen nach jeder Änderung ([31](31-schnittstellentests-risiko.md)) | Vorgabe |
| ADR-28 | Routendienst als eigener interner Dienst, nicht in sedat ([28](28-eingang-sedat-cluster.md)) | kleinste Angriffsfläche am Eingang, austauschbar |
| ADR-29 | Öffentliche Statusseite außerhalb des eigenen Rechenzentrums ([33](33-ueberwachung-statusseite.md)) | muss gerade dann gehen, wenn der Shop ausfällt |
| ADR-30 | Kryptografie: zuerst immer das Stärkste (hybrid PQC), klassischer Rückfall nur wo eine Gegenstelle es noch nicht kann, jeder Rückfall wird gezählt ([14](14-sicherheit-pqc.md)) | Vorgabe O-13 |
| ADR-31 | Lokale KI (ollama) ohne Kundendaten an Dritte; KI rechnet keine Preise und handelt nicht selbst ([34](34-ki-lokal.md)) | Vorgabe; Datenschutz, Nachvollziehbarkeit |
| ADR-32 | Abläufe als Zustandsmodelle im Code, daraus Ablaufansicht, Dokumentation und Tests ([35](35-verkauf-firmenfunktionen.md)) | Vorgabe SV-19 |
| ADR-33 | Zahlung zweigeteilt: Zahlungs-API in Rust, Plugins je Anbieter in beliebiger Sprache über ein versioniertes lokales Protokoll ([08](08-zahlung.md)) | Stripe gemäß O-108, Anbieterwechsel ohne Änderung am Kern |
| ADR-34 | Release-Zyklus nach Fehlerklassen; jedes Update mit Rückfall auf die Vorversion (expand/contract, vorwärtsverträgliches Journal) ([36](36-release-zyklus-rueckfall.md)) | Vorgabe 7.12.2026 |
| ADR-35 | Zustellung und QR-Seiten nur im Browser, keine Handy-App zum Start ([09](09-lieferung.md)) | Vorgabe 7.12.2026 |
| ADR-36 | **Entschieden 17.12.2026, Wolfgang Preier.** Asynchrone Frontpages und Besucherzugriffe, synchroner Kern für Buchung, Journal und Belege. Fester Pool, begrenzte Warteschlange und harte Zeitgrenzen für Datenbank und Dienste. Migration ausschließlich über ppc-db. | AP-10, Messkriterien in [56](56-konsistenz.md) |
| ADR-20 | Verworfen: Shopware, Odoo, WooCommerce, Shopify, nopCommerce, MS SQL Server, jede Art von VPN im Shop (das Büro-VPN für den Admin-Fernzugang gehört nicht zum Shop, O-30), eigene PKI, Offline-Zustellseite, CurdCMS-Einbindung, Gastbestellung, CSV-Bestellung per Mail (CSV-Upload in den eigenen Warenkorb ist erlaubt, O-84), Streckengeschäft, Marktplätze, Miete und Leasing | siehe Fassungen 0.2 bis 0.4.1 und Review |

## Programmiersprachen

| Bereich | Sprache |
|---|---|
| alle Server-Dienste, Importe, Crawler, Prüfprogramme, Testclient | Rust |
| M-Con, tannbru (bestehend) | Go |
| Admin-App | C# (.NET 10) |
| Shop-Seiten, Zustellseite, Browser-Tests | HTML, CSS, JavaScript ohne Framework |
| Betrieb, Auslieferung | Shell, PowerShell |
| Templates | askama (Seiten, Mails), Typst (Belege) |

Nicht verwendet: Python, PHP.

## Schnittstellen nach außen

| Partner | Weg | Umsetzung |
|---|---|---|
| Distributoren | HTTPS, SFTP, REST, EDIFACT | ppc-feed-* |
| Preisportale, Mitbewerber | HTTPS (öffentliche Seiten, offizielle Schnittstellen bevorzugt) | ppc-crawl ([07](07-import-preis.md)) |
| Preisvergleich (Geizhals, idealo, Google Merchant) | Feed-Dateien | ppc-sitegen |
| Stripe | REST-API, Webhook | Plugin `pay-stripe`, ppc-pay, ppc-payhook |
| Stripe mit Karte (ab Phase 2), Klarna und PayPal (Phase 3) | REST, Webhooks, Statusabfrage | Plugin `pay-stripe`, ppc-pay, ppc-payhook |
| Bank (Sparkasse, später weitere) | EBICS 3.0: camt.053/054, pain.001, pain.008 | ppc-bank |
| FinanzOnline / VIES | Webservice / REST | UID Stufe 2, OSS-Meldedaten |
| Paketdienst AT | REST | Etikett, Sendungsverfolgung (O-15) |
| Etikettendrucker | DYMO LabelWriter 5XL am LAN in Pilgersdorf, Windows-Treiber | Admin-App ([09](09-lieferung.md)) |
| Steuerberatung / BMD | BuErf-Paket | ppc-buerf |
| Ticketsystem | REST (Stub) | ppc-core ([11](11-support-nachverfolgung.md)) |
| E-Rechnung | PDF/A-3 mit eingebetteter XML per Mail; Peppol über **ecosio** (API); E-Rechnung.gv.at über Peppol | ppc-docgen, ppc-peppol |
| Routendienst | intern, Valhalla | ppc-route |
| Push | APNs, FCM | ppc-edge |
| WhatsApp | WhatsApp-Business-Plattform (Kontobestätigung, später KI-Agent) | ppc-core (O-69) |
| Mailserver | SMTP | M-Con |
| WORM-Speicher | S3-API mit Object Lock | ppc-core, ppc-ledger |
| Let's Encrypt | ACME DNS-01 | sedat, sedat-kern |
| Zeit | NTS | chrony |

Co-Autor: OpenAI Codex
