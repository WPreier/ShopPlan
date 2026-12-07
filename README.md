# ShopPlan

Planung, Spezifikation und Dokumentation von **PPCShop**, dem selbst gebauten Webshop von PPC (Pilgersdorf) für IT-Komplettsysteme, Peripherie, Hosting und eigene Software-Abos.

**Aktuelle Fassung: 1.0.4 vom 7. Dezember 2026** (in Prüfung; jede Änderung bekommt eine neue Versionsnummer und einen Eintrag im [CHANGELOG](CHANGELOG.md))

## Kurz gesagt

- **Seiten:** statische Seiten aus Markdown und Katalogdaten über **seda 0.2.4, unverändert** (zwei Instanzen: Seiten und Medien) hinter **sedat** (TLS 1.3 mit X25519MLKEM768).
- **Dynamik:** eigene Dienste mit eigenem TLS-Eingang, gebaut auf einem aus sedat abgeleiteten Unterbau (`sedat-kern`): **ppc-edge** (Konto, Kasse, Formulare), **ppc-payhook**, **ppc-mcp**. MCP und APIs laufen **nicht** über sedat. Kontaktformular über **tannbru**, Mails über **M-Con**.
- **Daten:** **PostgreSQL** als einzige Quelle der Wahrheit, **Redis** als Cache.
- **Journal:** unveränderlich, über einen Postausgang mit synchroner Quittung durch ppc-ledger; Siegel vom getrennten **Signierdienst** (Ed25519 + ML-DSA-65), öffentlich prüfbar.
- **Sicherheit:** **keine eigene PKI**: Let's-Encrypt-Zertifikate, Passkeys bei Personen, private Geheimnisse zwischen Diensten. Kein VPN.
- **Zahlung:** **Direktüberweisung** mit EPC-QR und Rabatt, **SEPA-Lastschrift direkt über EBICS** (Sparkasse), **Stripe** (Karte, eps, Apple/Google Pay) über die Zahlungs-API `ppc-pay` mit Plugins, mPAY24 später nur bei Bedarf; Kundenguthaben, normalerweise per Überweisung zurück, nie Erstattung über die Anbieter; Bestellgrenze 1.000 € mit Freigabe; Rabatte je Zahlart, Mahnwesen und Kundensperre.
- **Verträge:** Software-Abos, Hosting als Dienstleistung, Colocation und Managed Service (keine Miete, kein Leasing), selbst abgerechnet; EU-OSS.
- **Belege:** PDF/A-3b mit Typst-Vorlagen und **eingebetteter E-Rechnung** (Factur-X, ebInterface 6.1) ab Start, Peppol über ecosio; monatliches **BuErf-Paket** an die Steuerberatung (BMD NTCS).
- **Kunden-App:** Handy-Apps für iPhone und Android **auf später verschoben** (Planung in [25](docs/25-kunden-app.md) bleibt); für Windows und Mac eine installierbare Web-App (entschieden).
- **Werkzeuge:** **Admin-App** (WPF, .NET 10, nur über Admin-API und Admin-MCP, jede Änderung per Passkey bestätigt), **Zustellseite im Browser** (QR-Etikett am Paket, Live-Verfolgung, Zeiterfassung, Passwortsafe), **öffentlicher MCP** (anonym), **Testclient** und **KI-Prüfprompt**.
- **Gesamttest:** vollautomatisch mit virtuellem Kunden, Admin, Produkt, Paket und Zahlung ([26](docs/26-gesamttest.md)); Pflicht beim Monats-Release und bei Umbauten, bei Fehlerbehebungen nur bei Hinweis auf andere Teile.
- **Release-Zyklus:** Betriebsfehler sofort, Kleinigkeiten und Erweiterungen höchstens monatlich, Wünsche nach Bedarf; jedes Update mit Rückfall auf die Vorversion ([36](docs/36-release-zyklus-rueckfall.md)).
- **Servicedienste:** Digitaler Zwilling, Zero-Touch-Nachbestellung per QR, KI-Angebots-Konfigurator ([37](docs/37-servicedienste-ideen.md)); Aufwand mehrerer Läger ([38](docs/38-mehrere-laeger-aufwand.md)).
- **Zustellung:** für Laufkundschaft Staffel nach Fahrzeit ab Kunden-PLZ (ab 100 € bis 30 min, ab 200 € bis 60 min, ab 500 € bis 2,5 h frei, sonst 50 €/h), Kunden mit Abnahmevertrag ohne Zustellkosten; Regel im Kundenkonto sichtbar ([09](docs/09-lieferung.md)).
- **Skalierung:** 1 bis m Eingänge mit 1 bis n Datenspeichern, zustandslose Dienste, Leiterwahl über PostgreSQL ([27](docs/27-skalierung-nm.md)).
- **Offen:** der ganze Shop samt Doku wird Open Source; verkauft wird die Dienstleistung. Öffentliche **Transparenz- und CRA-Seite** ohne Anmeldung ([29](docs/29-transparenz-cra.md)), öffentliche **Statusseite** Grün/Orange/Rot ([33](docs/33-ueberwachung-statusseite.md)).
- **Sicherheit im Ernstfall:** Selbstangriff je Angreifer, Notbetrieb binnen 1 Stunde, Wiederanlauf binnen 24 Stunden, kein Datenverlust ([32](docs/32-selbstangriff-sicherheit.md)); Rauchtest aller Funktionen nach jeder Änderung ([31](docs/31-schnittstellentests-risiko.md)); vollständiger Spiegel unabhängig von GitHub ([30](docs/30-lokale-sicherung.md)).
- **Eingang:** sedat wird zentraler Eingang; Wolfgang baut sedat zum sicheren n:m-IP-Frontend-Proxy aus ([28](docs/28-eingang-sedat-cluster.md)).
- **KI:** lokales Modell über ollama mit täglicher RAG für Suche, Angebote, Freigabe-Mails, Mail-Bestellungen und Mailvorlagen; keine Kundendaten an Dritte ([34](docs/34-ki-lokal.md)).
- **Verkauf und Firmen:** Kauf nur mit bestätigtem Konto, Angebotsanfrage ohne Anmeldung, Listen, Budgets mit Freigabe, Gutscheine und Aktionscodes, Staffeln ab 11 Stück, Bewertungen mit 1 bis 5 Pinguinen, mehrere Läger, Zusatzleistungen ([35](docs/35-verkauf-firmenfunktionen.md)).
- **Lizenz:** Apache-2.0 für Code (PPCShop), CC0 1.0 für Dokumentation, CRA-Seite und Rechtshinweise (dieses Repository).
- **Sprachen:** Rust, Go (bestehend), C# (Admin-App, ggf. Zahlungs-Plugins), später Swift und Kotlin (nur Oberflächen der Kunden-App), JavaScript im Browser, Shell/PowerShell für den Betrieb. Kein Python, kein PHP.

![Systemarchitektur](diagramme/01_systemarchitektur.png)

## Aufbau des Repositorys

| Ordner | Inhalt |
|---|---|
| [`docs/`](docs/00-uebersicht.md) | Architektur und Umsetzungsplan in 39 Kapiteln, Einstieg: [00 Übersicht](docs/00-uebersicht.md) |
| [`recht/`](recht/README.md) | Rechtsregister mit allen Pflichten, Quellenliste, Download-Skripte für die Originaltexte (EUR-Lex, RIS) |
| [`bmd/`](bmd/buerf-spezifikation.md) | BuErf-Spezifikation für die Steuerberatung und Entwurf der [BuErf-Brücke](bmd/bruecke/README.md) |
| [`tests/`](tests/README.md) | Testkonzept, [Szenarienkatalog](tests/szenarien.md), [Testclient und Test-MCP](tests/testclient.md), [KI-Prüfprompt](tests/ki-pruefprompt.md) |
| [`gesamt/`](gesamt/shopplan-gesamt.md) | **Gesamtdokument**: alle Teile in einer Datei, erzeugt mit `gesamt/erzeugen.sh` (nach jeder Änderung neu erzeugen) |
| [`diagramme/`](diagramme/) | alle Diagramme als PNG mit Graphviz-Quellen (`.dot`) |
| [`archiv/`](archiv/) | frühere Fassungen zur Nachvollziehbarkeit |

## Lesereihenfolge

1. [00 Übersicht](docs/00-uebersicht.md): was sich geändert hat, Kapitelverzeichnis
2. [17 Umsetzungsplan](docs/17-umsetzungsplan.md): Modulwochen, sechs Startstufen (0 bis 5) und Vorlaufpunkte bei Partnern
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
