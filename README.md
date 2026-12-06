# ShopPlan

Planung, Spezifikation und Dokumentation von **PPCShop**, dem selbst gebauten Webshop von PPC (Pilgersdorf) für IT-Komplettsysteme, Peripherie, Hosting und eigene Software-Abos.

**Aktuelle Fassung: 0.5.3 vom 6. Dezember 2026** (zur gemeinsamen Durchsicht)

## Kurz gesagt

- **Seiten:** statische Seiten aus Markdown und Katalogdaten über **seda 0.2.4, unverändert** (zwei Instanzen: Seiten und Medien) hinter **sedat** (TLS 1.3 mit X25519MLKEM768).
- **Dynamik:** eigene Dienste mit eigenem TLS-Eingang, gebaut auf einem aus sedat abgeleiteten Unterbau (`sedat-kern`): **ppc-edge** (Konto, Kasse, Formulare), **ppc-payhook**, **ppc-mcp**. MCP und APIs laufen **nicht** über sedat. Kontaktformular über **tannbru**, Mails über **M-Con**.
- **Daten:** **PostgreSQL** als einzige Quelle der Wahrheit, **Redis** als Cache.
- **Journal:** unveränderlich, über einen Postausgang mit synchroner Quittung durch ppc-ledger; Siegel vom getrennten **Signierdienst** (Ed25519 + ML-DSA-65), öffentlich prüfbar.
- **Sicherheit:** **keine eigene PKI**: Let's-Encrypt-Zertifikate, Passkeys bei Personen, private Geheimnisse zwischen Diensten. Kein VPN.
- **Zahlung:** **Direktüberweisung** mit EPC-QR und Rabatt, **SEPA-Lastschrift direkt über EBICS** (Sparkasse), **mPAY24** (Karte, eps) und **Stripe** (Apple/Google Pay); Kundenguthaben, normalerweise per Überweisung zurück, nie Erstattung über die Anbieter; Bestellgrenze 1.000 € mit Freigabe; Rabatte je Zahlart, Mahnwesen und Kundensperre.
- **Verträge:** Software-Abos, Hosting als Miete, Leasing, Colocation und Managed Service, selbst abgerechnet; EU-OSS.
- **Belege:** PDF/A mit Typst-Vorlagen, **E-Rechnung** (ebInterface, Peppol) ab Start; monatliches **BuErf-Paket** an die Steuerberatung (BMD NTCS).
- **Kunden-App:** native App für **iPhone und Android** ([25](docs/25-kunden-app.md)); für Windows und Mac wird eine installierbare Web-App empfohlen.
- **Werkzeuge:** **Admin-App** (WPF, .NET 10, nur über Admin-API und Admin-MCP, jede Änderung per Passkey bestätigt), **PPC-App mit Rolle Zusteller** (QR-Etikett am Paket, Live-Verfolgung, Zeiterfassung; Zustell-PWA als Notweg), **öffentlicher MCP** (anonym), **Testclient** und **KI-Prüfprompt**.
- **Gesamttest:** vollautomatisch mit virtuellem Kunden, Admin, Produkt, Paket und Zahlung, auch für Android- und iPhone-App; vor jedem Rollout ([26](docs/26-gesamttest.md)).
- **Skalierung:** 1 bis m Eingänge mit 1 bis n Datenspeichern, zustandslose Dienste, Leiterwahl über PostgreSQL ([27](docs/27-skalierung-nm.md)).
- **Offen:** der ganze Shop samt Doku wird Open Source; verkauft wird die Dienstleistung.
- **Sprachen:** Rust, Go (bestehend), C#, Swift und Kotlin (nur Oberflächen der Kunden-App), JavaScript im Browser, Shell/PowerShell für den Betrieb. Kein Python, kein PHP.

![Systemarchitektur](diagramme/01_systemarchitektur.png)

## Aufbau des Repositorys

| Ordner | Inhalt |
|---|---|
| [`docs/`](docs/00-uebersicht.md) | Architektur und Umsetzungsplan in 28 Kapiteln, Einstieg: [00 Übersicht](docs/00-uebersicht.md) |
| [`recht/`](recht/README.md) | Rechtsregister mit allen Pflichten, Quellenliste, Download-Skripte für die Originaltexte (EUR-Lex, RIS) |
| [`bmd/`](bmd/buerf-spezifikation.md) | BuErf-Spezifikation für die Steuerberatung und Entwurf der [BuErf-Brücke](bmd/bruecke/README.md) |
| [`tests/`](tests/README.md) | Testkonzept, [Szenarienkatalog](tests/szenarien.md), [Testclient und Test-MCP](tests/testclient.md), [KI-Prüfprompt](tests/ki-pruefprompt.md) |
| [`diagramme/`](diagramme/) | alle Diagramme als PNG mit Graphviz-Quellen (`.dot`) |
| [`archiv/`](archiv/) | frühere Fassungen zur Nachvollziehbarkeit |

## Lesereihenfolge

1. [00 Übersicht](docs/00-uebersicht.md): was sich geändert hat, Kapitelverzeichnis
2. [17 Umsetzungsplan](docs/17-umsetzungsplan.md): Modulwochen, drei Startstufen und Vorlaufpunkte bei Partnern
3. [18 Offene Punkte](docs/18-offene-punkte.md): was mit der Steuerberatung, WKO, Bank und Anbietern zu klären ist
4. [24 Rechtstexte](docs/24-rechtstexte.md) und [Rechtsregister](recht/README.md): Pflichten, Fristen und die zu schreibenden Texte
5. [Review](review/shopplan-review.md): Prüfung der Fassung 0.4.1 und die daraus getroffenen Entscheidungen

## Rechtstexte herunterladen

```bash
./recht/herunterladen.sh                                          # Linux
powershell -ExecutionPolicy Bypass -File .\recht\herunterladen.ps1   # Windows (5.1 oder pwsh 7)
```

Die Texte sind bereits heruntergeladen und liegen im Drive-Ordner ShopPlan unter `recht/texte` (nicht im Git). Ein neuer Lauf legt sie in `recht/texte/` ab. Hash und Abrufdatum stehen in `MANIFEST.tsv`. Ein zweiter Lauf überspringt vorhandene Dateien; `--erneut` bzw. `-Erneut` lädt alles neu.

## Verwandte Projekte

| Repository | Rolle im Shop |
|---|---|
| [sedat](https://github.com/WPreier/sedat) | Reverse-Proxy vor seda; Vorlage für `sedat-kern` der eigenen Dienste |
| [seda](https://github.com/WPreier/seda) | statisches Backend, unverändert im Stand 0.2.4 ([03](docs/03-webseiten-seda.md)) |
| [M-Con](https://github.com/WPreier/M-Con) | Mail-Versand mit Anhängen, unverändert |
| [tannbru](https://github.com/WPreier/tannbru) | Kontaktformular mit ALTCHA |
| Ticketsystem | Tickets; im Shop nur Verknüpfung und Stub-Schnittstelle |

## Hinweis

Die rechtlichen Abschnitte ordnen Pflichten der technischen Umsetzung zu und ersetzen keine Rechtsberatung.
