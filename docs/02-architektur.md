# 02 Architektur

![Systemarchitektur](../diagramme/01_systemarchitektur.png)

## Komponenten

| Komponente | Aufgabe | Technik | Status |
|---|---|---|---|
| sedat | TLS 1.3 mit X25519MLKEM768, HTTP/1.1, h2, h3, Limits, IP-Sperren, Routing, ACME | Rust | vorhanden; PQC-Anpassung durch PPC |
| seda | statische Seiten, Laden bei Bedarf, Speicherbudget, TTL | Rust | vorhanden; Version 0.3 nötig ([03](03-webseiten-seda.md)) |
| ppc-pubd | nimmt signierte Seiten-Generationen an, schaltet um, löst seda-Reload aus | Rust | neu |
| ppc-account | Registrierung, Anmeldung, MFA, Passkeys, Konto, Widerrufsbutton, DSGVO | Rust-Bridge | neu |
| ppc-shop | Preise und Lager abfragen, Warenkorb, Kasse, Bestellung, Angebot, Rückgabe | Rust-Bridge | neu |
| ppc-payhook | Webhooks von Stripe und Mollie annehmen | Rust-Bridge | neu |
| ppc-support | Tickets aus Formular, Konto und Mail | Rust-Bridge + Modul in ppc-core | neu |
| ppc-mcp | MCP-Server: Suche, Produkt, Verfügbarkeit, angemeldet Bestellstatus und Rückgabe | Rust | neu |
| ppc-contact | Kontaktformular mit ALTCHA | Go | vorhanden |
| M-Con | Mail-Queue, Versand, .eml-Archiv | Go | vorhanden; Vorlagen und PDF-Anhänge ergänzen |
| ppc-core | Katalog, Preis, Kunde, Auftrag, Beleg, Zahlung, Lieferung, Rückgabe, Support; Zustell-API, Admin-API | Rust | neu |
| ppc-ledger | einziger Schreiber des Journals, Hash-Kette, Siegel | Rust | neu |
| ppc-verify | unabhängige Prüfung von Journal, Siegeln, Belegen, Sichten | Rust, getrennter Code | neu |
| ppc-feed-* | Importmodule je Händler bzw. Format | Rust, systemd-Timer | neu |
| ppc-sitegen | Katalogseiten und signiertes Manifest | Rust | neu |
| ppc-buerf | BuErf-Paket je Monat | Rust | neu |
| BuErf-Brücke | Annahme und Prüfung der Pakete neben dem BMD-Server | Rust, eigenes Projekt | optional ([bmd/bruecke](../bmd/bruecke/README.md)) |
| PostgreSQL | System of Record | Linux | neu |
| Redis | Sitzungen, Warenkörbe, Preis-Cache, Zähler | Linux | neu |
| PPC Admin | Verwaltung | Windows, WPF, .NET 10 | neu |
| Zustell-App | Touren, Scan, Unterschrift, Rücknahme | PWA (Browser) | neu |
| CurdCMS | Templates und Inhaltsseiten | Windows, WPF | in Planung |
| ppc-testclient, ppc-test-mcp | automatische und KI-gestützte Tests | Rust | neu ([tests/](../tests/)) |

## Netzzonen

| Zone | Rechner | Dienste | Erreichbar von |
|---|---|---|---|
| DMZ | Edge-VM | sedat (443/TCP, 443/UDP), seda, Bridges, ppc-pubd, ppc-mcp | Internet nur auf 443 |
| App | App-VM | ppc-core, ppc-ledger, ppc-verify, Importmodule, ppc-sitegen, ppc-buerf, M-Con | Edge-VM (mTLS), Büro über WireGuard |
| Daten | Daten-VM | PostgreSQL, Redis | nur App-VM über WireGuard mit Rosenpass |
| Archiv | extern | WORM-Objektspeicher | App-VM |
| Büro | Pilgersdorf | Admin-PCs, KI-Laufzeit, Zustellgeräte (unterwegs über sedat) | WireGuard mit Rosenpass |

Die Edge-VM hat weder Datenbankzugang noch fremde Geheimnisse. Ein Angreifer, der sie übernimmt, sieht statische Seiten und dieselben Schnittstellen, die ohnehin öffentlich sind.

## Entscheidungen

| Nr. | Entscheidung | Begründung |
|---|---|---|
| ADR-01 | Eigenbau statt Shop-Software | keine Abhängigkeit; Aufwand vergleichbar mit dem Erlernen von Shopware |
| ADR-02 | Statische Seiten über seda, Dynamisches nur unter `/api/` | kleinste Angriffsfläche, schnell, billig |
| ADR-03 | sedat einziger öffentlicher Eingang | TLS, Limits, Härtung an einer Stelle |
| ADR-04 | Bridges nach dem Muster von ppc-contact | Prüfung am Rand, Kerndienste nie öffentlich |
| ADR-05 | ppc-core als modularer Monolith; ppc-ledger und ppc-verify getrennt | einfacher Betrieb, getrennte Rechte am Journal |
| ADR-06 | **PostgreSQL** als einzige Datenbank | Open Source, keine Edition-Grenzen, beste Rust-Unterstützung, PITR eingebaut ([05](05-daten-postgresql-redis.md)) |
| ADR-07 | Journal mit Rechte-Trennung, Triggern, Hash-Kette, hybriden Siegeln, WORM-Kopie | Unveränderbarkeit unabhängig von einem Datenbankprodukt prüfbar ([06](06-journal.md)) |
| ADR-08 | **Redis** als Cache, nie Quelle der Wahrheit | Vorgabe; Valkey als gleichwertige Alternative |
| ADR-09 | Importmodule als Rust-Binaries mit systemd-Timern | kein Python/PHP, robust, einzeln austauschbar |
| ADR-10 | Admin als WPF-App, .NET 10, nur über Admin-API | gleicher Stack wie CurdCMS, ML-DSA in .NET 10 |
| ADR-11 | Zustell-App als **PWA** | JavaScript erlaubt; kein App-Store; Kamera, Offline-Speicher und Unterschrift im Browser |
| ADR-12 | Alle Mails über M-Con | Queue, Wiederholung, .eml-Archiv als Nachweis |
| ADR-13 | **Zahlungsadapter** mit Stripe und Mollie, EPC-QR-Überweisung | Kosten, Ausfallsicherheit, kein Anbieter-Lock-in ([08](08-zahlung.md)) |
| ADR-14 | Hybride Kryptografie (klassisch + PQC) | Siegel und Belege müssen über 7 Jahre prüfbar bleiben ([14](14-sicherheit-pqc.md)) |
| ADR-15 | MCP-Server getrennt in öffentlich (`ppc-mcp`) und Test (`ppc-test-mcp`) | KI-Assistenten der Kunden ja, Testwerkzeuge nie in Produktion |
| ADR-16 | Testuhr und Testdoppel als Bestandteil der Architektur | Fristen und Partner sind sonst nicht automatisch prüfbar ([15](15-tests.md)) |
| ADR-17 | BuErf-Paket nach BMD-Standard; Brücke als eigenes, wiederverwendbares Projekt | BMD kann den Import mit Belegen selbst; die Brücke sichert Annahme und Prüfung |
| ADR-18 | Verworfen: Shopware, Odoo, WooCommerce/WordPress, Shopify, nopCommerce, sevDesk, MS SQL Server | siehe Versionen 0.2 und 0.3 sowie [05](05-daten-postgresql-redis.md) |

## Programmiersprachen

| Bereich | Sprache | Begründung |
|---|---|---|
| alle Server-Dienste, Importe, Prüfprogramme, Testclient | Rust | Vorgabe, Speichersicherheit, ein Binary je Dienst |
| M-Con, ppc-contact (bestehend) | Go | bleiben unverändert |
| Admin-App | C# (.NET 10) | Windows, gleicher Stack wie CurdCMS |
| Shop-Seiten, Zustell-PWA, Browser-Tests | HTML, CSS, JavaScript ohne Framework | Browser |
| Betrieb, Auslieferung, PKI | Shell, PowerShell | nur Abläufe, keine Geschäftslogik |
| Templates | askama (Rust, zur Bauzeit geprüft), Scriban in CurdCMS | keine Laufzeit-Skriptsprache |

Nicht verwendet: Python, PHP.

## Schnittstellen nach außen

| Partner | Weg | Umsetzung |
|---|---|---|
| Distributoren | HTTPS, SFTP, REST, EDIFACT | ppc-feed-* (Distributoren betreut PPC selbst) |
| Stripe | REST-API, Webhook | Zahlungsadapter, ppc-payhook |
| Mollie | REST-API, Webhook | Zahlungsadapter, ppc-payhook |
| Bank | camt.053/054 (Weg offen, O-14) | ppc-core |
| FinanzOnline / VIES | Webservice / REST | UID Stufe 2 |
| Paketdienst AT | REST | Etikett, Sendungsverfolgung (O-15) |
| KMB / BMD | BuErf-Paket, Brücke oder vereinbarter Kanal | ppc-buerf |
| Mailserver | SMTP | M-Con |
| WORM-Speicher | S3-API mit Object Lock | ppc-core, ppc-ledger |
| Let's Encrypt | ACME | sedat |
| Zeit | NTS | chrony |
