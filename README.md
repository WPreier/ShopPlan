# ShopPlan

Planung, Spezifikation und Dokumentation von **PPCShop**, dem selbst gebauten Webshop von PPC (Pilgersdorf) für IT-Komplettsysteme, Peripherie, Hosting und eigene Software-Abos.

**Aktuelle Fassung: 0.4 vom 5. Dezember 2026** (Entwurf zur Abstimmung)

## Kurz gesagt

- **Eingang und Seiten:** statische Seiten über **seda 0.3** (Laden bei Bedarf, Speicherbudget, TTL) hinter **sedat** (TLS 1.3 mit X25519MLKEM768).
- **Dynamik:** Formulare und alles Dynamische über **Bridges in Rust** nach dem Muster von ppc-contact; Mails über **M-Con**.
- **Daten:** **PostgreSQL** als einzige Quelle der Wahrheit, **Redis** als Cache.
- **Journal:** unveränderliches Journal mit Charge, Kosten, Erlös, Spesen und Rabatten je Einheit, hybrid signiert (Ed25519 + ML-DSA-65).
- **Zahlung:** **Stripe + Mollie** über einen Adapter, **EPC-QR-Überweisung** als günstigste Zahlart; österreichische Anbieter geprüft.
- **Buchhaltung:** monatliches **BuErf-Paket mit allen PDFs** an KMB (BMD NTCS), optional über eine eigene **BuErf-Brücke**.
- **Werkzeuge:** **Admin-App** (WPF, .NET 10), **Zustell-PWA**, **MCP-Server**, **Testclient** und **KI-Prüfprompt**.
- **Sprachen:** Rust, Go (bestehend), C#, JavaScript im Browser, Shell/PowerShell für den Betrieb. Kein Python, kein PHP.

![Systemarchitektur](diagramme/01_systemarchitektur.png)

## Aufbau des Repositorys

| Ordner | Inhalt |
|---|---|
| [`docs/`](docs/00-uebersicht.md) | Architektur und Umsetzungsplan in 19 Kapiteln, Einstieg: [00 Übersicht](docs/00-uebersicht.md) |
| [`recht/`](recht/README.md) | Rechtsregister mit allen Pflichten, Quellenliste, Download-Skripte für die Originaltexte (EUR-Lex, RIS) |
| [`bmd/`](bmd/buerf-spezifikation.md) | BuErf-Spezifikation für KMB und Entwurf der [BuErf-Brücke](bmd/bruecke/README.md) |
| [`tests/`](tests/README.md) | Testkonzept, [Szenarienkatalog](tests/szenarien.md), [Testclient und Test-MCP](tests/testclient.md), [KI-Prüfprompt](tests/ki-pruefprompt.md) |
| [`diagramme/`](diagramme/) | alle Diagramme als PNG mit Graphviz-Quellen (`.dot`) |
| [`archiv/`](archiv/) | frühere Fassungen zur Nachvollziehbarkeit |

## Lesereihenfolge

1. [00 Übersicht](docs/00-uebersicht.md): was sich geändert hat, Kapitelverzeichnis
2. [17 Umsetzungsplan](docs/17-umsetzungsplan.md): 12 Modulwochen und Vorlaufpunkte bei Partnern
3. [18 Offene Punkte](docs/18-offene-punkte.md): was mit KMB, WKO, Bank und Anbietern zu klären ist
4. [Rechtsregister](recht/README.md): Pflichten und Fristen 2024 bis 2030

## Rechtstexte herunterladen

```bash
./recht/herunterladen.sh                                          # Linux
powershell -ExecutionPolicy Bypass -File .\recht\herunterladen.ps1   # Windows (5.1 oder pwsh 7)
```

Die Texte landen in `recht/texte/`. Hash und Abrufdatum stehen in `MANIFEST.tsv`. Ein zweiter Lauf überspringt vorhandene Dateien; `--erneut` bzw. `-Erneut` lädt alles neu.

## Verwandte Projekte

| Repository | Rolle im Shop |
|---|---|
| [sedat](https://github.com/WPreier/sedat) | Reverse-Proxy, öffentlicher Eingang |
| [seda](https://github.com/WPreier/seda) | statisches Backend; Version 0.3 mit Lazy-Load nötig |
| [M-Con](https://github.com/WPreier/M-Con) | Mail-Queue; Vorlagen und PDF-Anhänge ergänzen |
| [PPCWeb](https://github.com/WPreier/PPCWeb) | Muster für ppc-contact, ALTCHA, Sicherheits-Header |
| CurdCMS | Templates und Inhaltsseiten, gleicher Stack wie die Admin-App |

## Hinweis

Die rechtlichen Abschnitte ordnen Pflichten der technischen Umsetzung zu und ersetzen keine Rechtsberatung.
