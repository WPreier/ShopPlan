# 00 Übersicht

Version 0.4 · Stand 5. Dezember 2026 · ersetzt 0.3 (SQL Server) und 0.2 (Shopware)

## Worum es geht

PPCShop ist der Webshop von PPC in Pilgersdorf. Kunden sind Privatpersonen und Firmen in Ostösterreich, der Shop läuft nur auf Deutsch und nur nach österreichischem Recht. Angeboten werden:
- ausgewählte Komplettsysteme (Mini-PCs, Laptops, Convertibles, Macs, NAS, Server)
- Peripherie und Drucker
- Hosting bei Malama GmbH
- eigene Software-Abos

PPC baut den Shop **vollständig selbst**. Damit gibt es keine Abhängigkeit von fremder Shop-Software, von Plugins oder von Lizenzgrenzen.

## Der Aufbau in einem Absatz

**sedat** ist der einzige öffentliche Eingang. Dahinter liefert **seda** die statischen Seiten aus: Dateien werden bei Bedarf geladen, unter einem festen Speicherbudget gehalten und nach einer einstellbaren Zeit wieder entladen.

Alles Dynamische läuft über **Bridges** nach dem Muster von ppc-contact: Konto, Warenkorb, Kasse, Zahlungs-Webhooks, Rückgabe und Support. Die Bridges sprechen mit den **Kerndiensten in Rust** auf Linux. Diese nutzen **PostgreSQL** als einzige Quelle der Wahrheit und **Redis** als Schlüssel-Wert-Cache.

Weitere Bestandteile:
- **ppc-ledger** schreibt als einziger Dienst in das **unveränderliche Journal**: Charge, alle Kosten, Erlös, Spesen und Rabatte je Einheit.
- **M-Con** verschickt alle Mails.
- **Stripe** und **Mollie** wickeln die Online-Zahlung ab, Überweisung per **EPC-QR** ist die günstigste Zahlart.
- Monatlich geht ein **BuErf-Paket** mit allen PDFs an **KMB (BMD)**, wahlweise über eine eigene **BuErf-Brücke**.
- Die **Administration** ist eine Windows-App (WPF, .NET 10), die **Zustell-App** eine PWA.
- Ein **MCP-Server** macht Suche und Bestellstatus für KI-Assistenten zugänglich.
- Ein **Testclient** und ein **KI-Prüfprompt** prüfen jede Funktion automatisch.

![Systemarchitektur](../diagramme/01_systemarchitektur.png)

## Was sich gegenüber Version 0.3 geändert hat

| Thema | 0.3 | 0.4 | Grund |
|---|---|---|---|
| Datenbank | Microsoft SQL Server 2025 | **PostgreSQL** | Open Source ohne Größen- und Speichergrenzen, ausgereifte Rust-Treiber, eingebaute Point-in-Time-Recovery, Journal-Schutz bewährt (siehe [05](05-daten-postgresql-redis.md)) |
| KV-Cache | Valkey | **Redis** (Valkey bleibt gleichwertige Alternative) | Vorgabe; unverändert intern genutzt |
| Skriptsprachen | „keine“ | **kein Python und kein PHP**; JavaScript im Browser, Shell und PowerShell für Betrieb erlaubt | Klarstellung |
| Zustell-App | .NET MAUI | **PWA** | JavaScript ist erlaubt; kein App-Store, ein Web-Stack |
| Zahlung | Mollie | **Stripe + Mollie** über einen gemeinsamen Adapter, dazu **EPC-QR-Überweisung**; österreichische Anbieter geprüft | Vorgabe, Kosten (siehe [08](08-zahlung.md)) |
| TLS | sedat wird auf PQC umgestellt | **sedat wird von PPC selbst angepasst**; Plan setzt darauf auf | Klarstellung |
| Zertifikate | ECDSA, PQC offen | ECDSA bis zur Umstellung von Let's Encrypt auf **Merkle Tree Certificates (2027)** | Ankündigung Let's Encrypt |
| BMD | BuErf-Export | **BuErf-Paket mit PDFs nach Spezifikation**, optionale **BuErf-Brücke** als eigenes Projekt | Vorgabe |
| Support | nicht geplant | **Tickets, Nachverfolgung, KI-Assistent mit Kennzeichnung** | Vorgabe (Tests „Support, Ticket“) |
| MCP | nicht geplant | **ppc-mcp** (öffentlich, lesend) und **ppc-test-mcp** (Staging) | Vorgabe |
| Tests | Abnahmekriterien je Phase | **vollständiges Testkonzept**, Szenarienkatalog, Testclient, KI-Prüfprompt | Vorgabe |
| Sicherheitsprüfung | extern beauftragt | **durch PPC selbst** | Vorgabe |
| Zeitplan | 38 Wochen | **etwa eine Woche je Modul, 12 Modulwochen**; Vorlaufpunkte bei Partnern starten sofort | Arbeitsweise mit Cursor, Claude, ChatGPT |
| Recht | Matrix | **Rechtsregister mit Download der Originaltexte**, neue Pflichten (GPSR, Ladegerät, EmpCo, Widerrufsbutton, CRA, PHG 2026) | Vorgabe |

## Dokumente

| Kapitel | Inhalt |
|---|---|
| [01 Anforderungen](01-anforderungen.md) | Geschäftsmodell, Kunden-, Steuer- und Lieferregeln, funktionale und nicht-funktionale Anforderungen |
| [02 Architektur](02-architektur.md) | Komponenten, Netzzonen, Entscheidungen |
| [03 Webseiten und seda](03-webseiten-seda.md) | Seitengenerator, Manifest, seda 0.3, Pflichtangaben auf Seiten |
| [04 Formulare, Bridges, MCP](04-formulare-bridges.md) | Endpunkte, Sitzungen, Schutz, ppc-mcp |
| [05 PostgreSQL und Redis](05-daten-postgresql-redis.md) | Datenbankwahl, Schemas, Rollen, Cache |
| [06 Journal](06-journal.md) | unveränderliches Transaktionsjournal |
| [07 Import und Preis](07-import-preis.md) | Importmodule, Kalkulation, Schutzregeln, Produktdaten |
| [08 Zahlung](08-zahlung.md) | Stripe, Mollie, EPC-QR, österreichische Anbieter, Kosten |
| [09 Lieferung](09-lieferung.md) | Zustellung, Zustell-PWA, Paket Österreich |
| [10 Rückgaben und Guthaben](10-rueckgaben-guthaben.md) | Rücktritt, Gutschrift, Entsorgung, Guthaben |
| [11 Support und Nachverfolgung](11-support-nachverfolgung.md) | Tickets, Mails, Sendungsstatus, KI-Assistent |
| [12 Buchführung und BMD](12-buchfuehrung-bmd.md) | BuErf-Paket, BuErf-Brücke, Abstimmung mit KMB |
| [13 Administration](13-administration.md) | Windows-App |
| [14 Sicherheit und PQC](14-sicherheit-pqc.md) | Kryptografie, PKI, Härtung, CRA |
| [15 Tests](15-tests.md) | Testkonzept (Details in [`tests/`](../tests/)) |
| [16 Betrieb](16-betrieb.md) | Hosting, Auslieferung, Sicherung, Überwachung |
| [17 Umsetzungsplan](17-umsetzungsplan.md) | Modulwochen, Vorlaufpunkte, Abnahme |
| [18 Offene Punkte](18-offene-punkte.md) | Fragen an KMB, WKO, Partner |
| [Recht](../recht/README.md) | Rechtsregister und Download der Texte |
| [BMD](../bmd/buerf-spezifikation.md) | BuErf-Spezifikation und [Brücke](../bmd/bruecke/README.md) |
