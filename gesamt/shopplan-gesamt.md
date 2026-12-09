# ShopPlan 1.0.21 – Gesamtdokument

Automatisch erzeugt mit `gesamt/erzeugen.sh` aus den Einzeldateien dieses Repositorys. Maßgeblich sind die Einzeldateien; bei Abweichung gilt die Einzeldatei. Links zeigen auf die Einzeldateien im Repository.

## ShopPlan

Planung, Spezifikation und Dokumentation von **PPCShop**, dem selbst gebauten Webshop von PPC (Pilgersdorf) für IT-Komplettsysteme, Peripherie, Hosting und eigene Software-Abos.

**Aktuelle Fassung: 1.0.21 vom 9. Dezember 2026** (in Prüfung; jede Änderung bekommt eine neue Versionsnummer und einen Eintrag im [CHANGELOG](../CHANGELOG.md))

### Kurz gesagt

- **Seiten:** statische Seiten aus Markdown und Katalogdaten über **seda 0.2.4, unverändert** (zwei Instanzen: Seiten und Medien) hinter **sedat** (TLS 1.3 mit X25519MLKEM768).
- **Dynamik:** modularer Monolith **ppc-core** mit wenigen isolierten Diensten **ppc-edge** (Konto, Kasse, Formulare), **ppc-payhook**, **ppc-mcp**, alle **hinter sedat als einzigem Eingang** (O-60), ohne öffentliche Ports; gemeinsamer Unterbau `sedat-kern` als versioniertes Crate ([41](../docs/41-architektur-sicherheit-pruefung.md)). Kontaktformular über **tannbru**, Mails über **M-Con**.
- **Daten:** **PostgreSQL** als einzige Quelle der Wahrheit, mit synchronem Bereitschaftsknoten und geprüftem Ausfallmodell ([40](../docs/40-ausfallmodell-integritaet.md)); **kein Redis** zum Start (entschieden O-80). Drei Datenklassen mit eindeutigen Lösch- und Aufbewahrungsregeln ([39](../docs/39-datenklassen-loeschung.md)).
- **Journal:** unveränderlich, mit genauem Hash-Vertrag und täglichem Merkle-Baum; Schreibweg über eine geschützte Datenbankfunktion in derselben Transaktion (entschieden O-79); Siegel vom getrennten **Signierdienst** (Ed25519 + ML-DSA-65), öffentlich prüfbar.
- **Sicherheit:** **keine eigene PKI**: Let's-Encrypt-Zertifikate, Passkeys bei Personen, private Geheimnisse zwischen Diensten. Kein VPN.
- **Zahlung:** **Direktüberweisung** mit EPC-QR und Rabatt, **SEPA-Lastschrift direkt über EBICS** (Sparkasse), **Stripe** (Karte, eps, Apple/Google Pay) über die Zahlungs-API `ppc-pay` mit Plugins, mPAY24 später nur bei Bedarf; Erstattung bevorzugt per Überweisung, sonst über den ursprünglichen Anbieter, Guthaben als Angebot ([42](../docs/42-geschaeftsregeln-ablaeufe.md)); Bestellgrenze 1.000 € kumuliert mit Freigabe; Rabatte je Zahlart, Mahnwesen und Kundensperre.
- **Verträge:** Software-Abos, Hosting als Dienstleistung, Colocation und Managed Service (keine Miete, kein Leasing), selbst abgerechnet; EU-OSS.
- **Belege:** PDF/A-3b mit Typst-Vorlagen und **eingebetteter E-Rechnung** (Factur-X, ebInterface 6.1) ab Start, Peppol über ecosio; monatliches **BuErf-Paket** an die Steuerberatung (BMD NTCS).
- **Kunden-App:** Handy-Apps für iPhone und Android **auf später verschoben** (Planung in [25](../docs/25-kunden-app.md) bleibt); für Windows und Mac eine installierbare Web-App (entschieden).
- **Werkzeuge:** **Admin-App** (WPF, .NET 10, nur über Admin-API und Admin-MCP, vier Sicherheitsstufen (entschieden O-82), kritische Aktionen mit Transaktionsbestätigung über Hardware-Schlüssel), **Zustellseite im Browser** (QR-Etikett am Paket, Live-Verfolgung, Zeiterfassung, Passwortsafe), **öffentlicher MCP** (anonym), **Testclient** und **KI-Prüfprompt**.
- **Gesamttest:** vollautomatisch mit virtuellem Kunden, Admin, Produkt, Paket und Zahlung ([26](../docs/26-gesamttest.md)); Pflicht beim Monats-Release und bei Umbauten, bei Fehlerbehebungen nur bei Hinweis auf andere Teile.
- **Release-Zyklus:** Betriebsfehler sofort, Kleinigkeiten und Erweiterungen höchstens monatlich, Wünsche nach Bedarf; jedes Update mit Rückfall auf die Vorversion ([36](../docs/36-release-zyklus-rueckfall.md)).
- **Servicedienste:** Anlagenverzeichnis (bisher „Digitaler Zwilling“), Zero-Touch-Nachbestellung per QR, KI-Angebots-Konfigurator ([37](../docs/37-servicedienste-ideen.md)); Aufwand mehrerer Läger ([38](../docs/38-mehrere-laeger-aufwand.md)); weitere Ideen im [Erweiterungskatalog](../docs/43-erweiterungskatalog.md).
- **Abläufe mit Rückfällen (seit 1.0.14):** Katalog aller 36 Abläufe mit Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßem Abschluss; Kasse mit Kassenstand und Prüfkette K-01 bis K-20 ([47](../docs/47-ablaeufe-rueckfaelle.md)). Dazu [Neuheiten für Förderanträge](../neuheiten/README.md), die Buchfassung [„einfach erklärt“](../buch/README.md) und ein [Quellenverzeichnis](../quellen/README.md). Seit 1.0.15 [Förderunterlagen für NLnet und FFG](../foerderung/README.md). Seit 1.0.18 [Admin-Aufgaben, Mindestlager und Lieferantenwahl](../docs/48-admin-aufgaben-lager-lieferanten.md). Seit 1.0.21 [Siegeldienste: Verträge und eigenes Angebot](../docs/49-siegeldienste-vertraege.md).
- **PPC als Hersteller (seit 1.0.10):** alle EU-Regelungen mit Abläufen ([44](../docs/44-herstellerpflichten-konformitaet.md)), seit 1.0.11 mit vollständiger KI-Verordnung, Verpackungsverordnung vollständig ([45](../docs/45-ppwr-verpackung.md)), Lieferkette und Sicherheitsnachweise mit SBOM, VEX, SLSA, reproduzierbaren Builds, Schwachstellen- und Vorfallablauf ([46](../docs/46-lieferkette-sicherheitsnachweise.md)).
- **Zustellung:** für Laufkundschaft Staffel nach Fahrzeit ab Kunden-PLZ (ab 100 € bis 30 min, ab 200 € bis 60 min, ab 500 € bis 2,5 h frei, sonst 50 €/h), Kunden mit Abnahmevertrag ohne Zustellkosten; Regel im Kundenkonto sichtbar ([09](../docs/09-lieferung.md)).
- **Skalierung:** 1 bis m Eingänge mit 1 bis n Datenspeichern, zustandslose Dienste, Leiterwahl über PostgreSQL ([27](../docs/27-skalierung-nm.md)).
- **Offen:** der ganze Shop samt Doku wird Open Source; verkauft wird die Dienstleistung. Öffentliche **Transparenz- und CRA-Seite** ohne Anmeldung ([29](../docs/29-transparenz-cra.md)), öffentliche **Statusseite** Grün/Orange/Rot/Grau/Blau ([33](../docs/33-ueberwachung-statusseite.md)).
- **Sicherheit im Ernstfall:** Selbstangriff je Angreifer, Notbetrieb binnen 1 Stunde, Wiederanlauf binnen 24 Stunden, definiertes Ausfallmodell statt „kein Datenverlust“ ([32](../docs/32-selbstangriff-sicherheit.md), [40](../docs/40-ausfallmodell-integritaet.md)); Restrisiken zählen erst getestete Maßnahmen ([41](../docs/41-architektur-sicherheit-pruefung.md)); Rauchtest aller Funktionen nach jeder Änderung ([31](../docs/31-schnittstellentests-risiko.md)); vollständiger Spiegel unabhängig von GitHub ([30](../docs/30-lokale-sicherung.md)).
- **Eingang:** sedat wird zentraler Eingang; Wolfgang baut sedat zum sicheren n:m-IP-Frontend-Proxy aus ([28](../docs/28-eingang-sedat-cluster.md)).
- **KI:** lokales Modell über ollama mit täglicher RAG für Suche, Angebote, Freigabe-Mails, Mail-Bestellungen und Mailvorlagen; keine Kundendaten an Dritte ([34](../docs/34-ki-lokal.md)).
- **Verkauf und Firmen:** Kauf nur mit bestätigtem Konto, Angebotsanfrage ohne Anmeldung, Listen, Budgets mit Freigabe, Gutscheine und Aktionscodes, Staffeln ab 11 Stück, Bewertungen mit 1 bis 5 Pinguinen, mehrere Läger, Zusatzleistungen ([35](../docs/35-verkauf-firmenfunktionen.md)).
- **Lizenz:** Apache-2.0 für Code (PPCShop), CC0 1.0 für Dokumentation, CRA-Seite und Rechtshinweise (dieses Repository).
- **Sprachen:** Rust, Go (bestehend), C# (Admin-App, ggf. Zahlungs-Plugins), später Swift und Kotlin (nur Oberflächen der Kunden-App), JavaScript im Browser, Shell/PowerShell für den Betrieb. Kein Python, kein PHP.

![Systemarchitektur](../diagramme/01_systemarchitektur.png)

### Aufbau des Repositorys

| Ordner | Inhalt |
|---|---|
| [`docs/`](../docs/00-uebersicht.md) | Architektur und Umsetzungsplan in 47 Kapiteln, Einstieg: [00 Übersicht](../docs/00-uebersicht.md) |
| [`recht/`](../recht/README.md) | Rechtsregister mit allen Pflichten, Quellenliste, Download-Skripte für die Originaltexte (EUR-Lex, RIS) |
| [`bmd/`](../bmd/buerf-spezifikation.md) | BuErf-Spezifikation für die Steuerberatung und Entwurf der [BuErf-Brücke](../bmd/bruecke/README.md) |
| [`tests/`](../tests/README.md) | Testkonzept, [Szenarienkatalog](../tests/szenarien.md), [Testclient und Test-MCP](../tests/testclient.md), [KI-Prüfprompt](../tests/ki-pruefprompt.md) |
| [`gesamt/`](../gesamt/shopplan-gesamt.md) | **Gesamtdokument**: alle Teile in einer Datei, erzeugt mit `gesamt/erzeugen.sh` (nach jeder Änderung neu erzeugen) |
| [`diagramme/`](../diagramme/) | alle Diagramme als PNG mit Graphviz-Quellen (`.dot`) |
| [`neuheiten/`](../neuheiten/README.md) | **Förder-Baukasten**: acht eigenständige Dokumente N-01 bis N-08 zu Verfahren, die es nach unserer Recherche so nicht als Open Source gibt; einzeln für Förderanträge vorlegbar |
| [`foerderung/`](../foerderung/README.md) | **Förderunterlagen** (seit 1.0.15): technische Gesamtbeschreibung mit Zusammenhängen, drei NLnet-Anträge (Englisch, Feld für Feld), FFG-Projektbeschreibung Kleinprojekt, Checkliste zur Einreichung |
| [`buch/`](../buch/README.md) | **„PPCShop einfach erklärt“**: Buchfassung in 20 Kapiteln mit Glossar, für Schulklassen, Kunden und Gutachter; als E-Book erzeugbar |
| [`quellen/`](../quellen/README.md) | **Quellenverzeichnis**: Recht (EUR-Lex, RIS), Technik und Normen, Stand der Technik, mit Abrufdatum |
| [`archiv/`](../archiv/) | frühere Fassungen zur Nachvollziehbarkeit |

### Lesereihenfolge

1. [00 Übersicht](../docs/00-uebersicht.md): was sich geändert hat, Kapitelverzeichnis
2. [17 Umsetzungsplan](../docs/17-umsetzungsplan.md): Modulwochen, sechs Startstufen (0 bis 5) und Vorlaufpunkte bei Partnern
3. [18 Offene Punkte](../docs/18-offene-punkte.md): was mit der Steuerberatung, WKO, Bank und Anbietern zu klären ist
4. [24 Rechtstexte](../docs/24-rechtstexte.md) und [Rechtsregister](../recht/README.md): Pflichten, Fristen und die zu schreibenden Texte
5. [Unabhängige Prüfung 1.0.4](../review/shopplan-review-1.0.4-unabhaengig.md) und die neuen verbindlichen Kapitel [39](../docs/39-datenklassen-loeschung.md) bis [43](../docs/43-erweiterungskatalog.md); seit 1.0.10 zusätzlich [44](../docs/44-herstellerpflichten-konformitaet.md) bis [46](../docs/46-lieferkette-sicherheitsnachweise.md), seit 1.0.14 [47 Abläufe und Rückfälle](../docs/47-ablaeufe-rueckfaelle.md)
6. [Review 0.4.1 (historisch)](../review/shopplan-review.md): frühere Prüfung; beschreibt teils verworfene Entscheidungen (VPN, Mollie, seda-Ausbau) und ist **keine aktuelle Anforderung**

### Rechtstexte herunterladen

```bash
./recht/herunterladen.sh                                          # Linux
powershell -ExecutionPolicy Bypass -File .\recht\herunterladen.ps1   # Windows (5.1 oder pwsh 7)
```

Die Texte sind bereits heruntergeladen und liegen im Drive-Ordner ShopPlan unter `recht/texte` (nicht im Git). Ein neuer Lauf legt sie in `recht/texte/` ab. Hash und Abrufdatum stehen in `MANIFEST.tsv`. Ein zweiter Lauf überspringt vorhandene Dateien; `--erneut` bzw. `-Erneut` lädt alles neu.

### Verwandte Projekte

| Repository | Rolle im Shop |
|---|---|
| [sedat](https://github.com/WPreier/sedat) | Reverse-Proxy vor seda; Vorlage für `sedat-kern` der eigenen Dienste |
| [seda](https://github.com/WPreier/seda) | statisches Backend, unverändert im Stand 0.2.4 ([03](../docs/03-webseiten-seda.md)) |
| [M-Con](https://github.com/WPreier/M-Con) | Mail-Versand mit Anhängen, unverändert |
| [tannbru](https://github.com/WPreier/tannbru) | Kontaktformular mit ALTCHA |
| Ticketsystem | Tickets; im Shop nur Verknüpfung und Stub-Schnittstelle |

### Hinweis

Die rechtlichen Abschnitte ordnen Pflichten der technischen Umsetzung zu und ersetzen keine Rechtsberatung.

## 00 Übersicht

Fassung 1.0.21 · Stand 9. Dezember 2026 · in Prüfung durch Wolfgang Preier und weitere Prüfer · ersetzt 1.0.20

> **Fassung 1.0.21 (9.12.2026), Siegeldienste und Zahlungsreferenz:** Neues Kapitel [49](../docs/49-siegeldienste-vertraege.md): Verträge SD-01 Signierdienst, SD-02 qualifizierter Zeitstempel, SD-03 WORM, provisorisch akzeptiert von den ShopTest-Simulatoren; Vorschläge, solche Dienste selbst anzubieten (O-102). Kap. 08: Belegnummern 6-stellig und numerische Zahlungsreferenz mit MOD-97-Prüfziffern. Kap. 28: sedat 0.2.15.
>
> **Fassung 1.0.20 (9.12.2026), Ticketschnittstelle gebaut:** Die Gegenseite im IT-Ticketsystem ist umgesetzt; Kap. 11 beschreibt jetzt die tatsächlichen Aufrufe, Signatur, Statuswerte und Webhooks. Kontaktdaten der Kunden gehen nicht ins Ticketsystem.
>
> **Fassung 1.0.19 (9.12.2026), Admin entscheidet bei Lieferantenproblemen:** O-99 bis O-101 akzeptiert. IT-Ticket-ID bei jeder Admin-Aktion mit Link, Ticket wird nach Erledigung im Shop automatisch geschlossen. Ablehnung durch einen Lieferanten, keine Antwort binnen 24 Stunden und „kein Lieferant mehr“ werden dem Admin vorgelegt; bei „kein Lieferant mehr“ entscheidet der Admin (woanders bestellen, Alternative, Kunden fragen, stornieren, warten).
>
> **Fassung 1.0.18 (9.12.2026), Admin-Aufgaben, Lager, Lieferanten:** O-94 entschieden. Neues Kapitel [48](../docs/48-admin-aufgaben-lager-lieferanten.md): Seite „Offene Punkte“ mit Ticket für jede Admin-Entscheidung (Grundregel G-11), Lagerregel je Artikel und Lager, Lieferantenkategorien mit automatischem Wechsel bei Ablehnung, „kein Lieferant mehr“ mit sofortiger Kundenmitteilung und Wahlmöglichkeiten. Neue offene Punkte O-99 bis O-101. Kap. 05 Sitzung und Warenkorb an 1.0.16/1.0.17 angeglichen.
>
> **Fassung 1.0.17 (9.12.2026), Sitzungsende:** O-98 entschieden: Abschiedssignal beim Verlassen der Seite plus 2 min ohne Folgeanfrage beendet die Sitzung; ohne Signal nach 1 h ohne Lebenszeichen; höchstens 12 h.
>
> **Fassung 1.0.16 (9.12.2026), Sitzung und Warenkorb, Förderentscheidungen:** Der Warenkorb gehört zur Sitzung und wird mit ihr gelöscht (Abmelden, kein Lebenszeichen für 15 min, höchstens 12 h); Bestelllisten bleiben im Konto. ARA-Hinweis = Verpackungsentsorgung bestätigt. O-95 (75 €/h), O-96 (Antragsteller frei wählbar), O-97 (NLnet vor FFG) entschieden; neu O-98 (Lebenszeichen-Grenze).
>
> **Fassung 1.0.15 (9.12.2026), Entscheidungen und Förderunterlagen:** Zeitgrenzen O-91 festgelegt (Sitzung solange aktiv, höchstens 12 h; Kassenstand und Stripe 30 min; Online-Bestellung 24 h; Vorkasse 3 Werktage; PPC-Freigabe 2 Werktage; Rückgabe 30 Werktage, höchstens 7 Wochen; Zustellung 2 Versuche). O-92: Annahme erst nach Zahlung oder Freigabe, dazu Kunden mit **Sofortannahme** auf Rechnung oder SEPA. O-93: Preis ab dem Bestellbutton festgeschrieben. Neuer Ordner [Förderunterlagen](../foerderung/README.md) mit technischer Gesamtbeschreibung, drei NLnet-Anträgen und FFG-Projektbeschreibung; Grafik 23; offene Punkte O-94 bis O-97.
>
> **Fassung 1.0.14 (9.12.2026), Durchsicht, Abläufe, Neuheiten, Buch:** Alle Kapitel und Grafiken durchgesehen (Grafiken auf aktuellen Stand, keine Redis-, Postausgang- oder S-07-Reste mehr; Korrektur-Hinweise als verbindliche Regeln eingearbeitet). Neues Kapitel [47 Abläufe und Rückfälle](../docs/47-ablaeufe-rueckfaelle.md): Katalog aller 36 Abläufe mit Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßem Abschluss, Kasse mit Kassenstand und Prüfkette K-01 bis K-20, Preisänderung in der Kasse mit allen Möglichkeiten des Kunden, Grafiken 12 bis 22, Testszenarien RF-01 bis RF-20, neue offene Punkte O-91 bis O-93. Neue Dokumentkategorien: [Neuheiten (Förder-Baukasten)](../neuheiten/README.md), [Buchfassung „einfach erklärt“](../buch/README.md), [Quellenverzeichnis](../quellen/README.md).

> **Fassung 1.0.13 (8.12.2026), Freigaberecht:** Welche Accounts eines Kunden entscheiden, wird beim Kunden hinterlegt und im Kundenkonto angezeigt; Kunden-Admin und PPC-Admin sind bei Freigaben dem Entscheider gleichgestellt ([35](../docs/35-verkauf-firmenfunktionen.md), [20](../docs/20-kundenkonto.md)).

> **Fassung 1.0.12 (8.12.2026), Verkaufsfunktionen bestätigt:** Wolfgang Preier hat SV-01 bis SV-24 bestätigt ([35](../docs/35-verkauf-firmenfunktionen.md)). Neu: Freigaben im Firmenkonto auch durch den Firmen-Admin; OCI-Punchout und cXML (SV-07) später als X-10; Vergleichslisten (SV-11) in der nächsten Version, Daten ab Start; derzeit ein Lager plus Distributoren (SV-16); Zusatzleistungen im selben Ablauf wie Zubehör (SV-17 = SV-10).

> **Fassung 1.0.11 (8.12.2026), KI-Verordnung vollständig:** O-89 geklärt (gemeint war der AI Act). PPC ist **Anbieter und Betreiber** der eigenen KI; Rollen, Verbote, feste Einsatzregeln (keine KI bei Bonität, Personal, Biometrie, Sicherheitsfunktionen), maschinenlesbare Kennzeichnung, KI-Akte und Abläufe H-11 bis H-14 in [44](../docs/44-herstellerpflichten-konformitaet.md), Abschnitt 8. O-88 entschieden: Simulatoren im Repository ShopTest ([31](../docs/31-schnittstellentests-risiko.md), Umsetzungsstand und Rückgabecodes angeglichen).

> **Fassung 1.0.10 (8.12.2026), PPC als Hersteller:** Entschieden O-85 (PPC ist Hersteller mit allen Pflichten), O-86 (ein aktiver sedat-Knoten plus Failover, S-07 derzeit nicht), O-87 (Stub, virtuelle Bank und virtueller Paketdienst). Neue Kapitel [44 Herstellerpflichten und Produktkonformität](../docs/44-herstellerpflichten-konformitaet.md) (alle EU-Regelungen mit Abläufen), [45 Verpackungsverordnung vollständig](../docs/45-ppwr-verpackung.md) und [46 Lieferkette, Sicherheitsnachweise und Meldewege](../docs/46-lieferkette-sicherheitsnachweise.md) (SBOM, VEX, reproduzierbare Builds, SLSA, signierte Releases, Schwachstellen, Vorfälle, Update-Nachweise). Simulatoren in [31](../docs/31-schnittstellentests-risiko.md). Zwei neue Modulwochen H1, H2 vor Stufe 1.
>
> **Fassung 1.0.9 (8.12.2026), Durchsicht auf Vollständigkeit und Widerspruchsfreiheit:** sedat 0.2.10 geprüft (S-01 bis S-06 umgesetzt, Regeln für die Konfiguration, [28](../docs/28-eingang-sedat-cluster.md)). Alte Texte an die Entscheidungen angeglichen (kein Redis, `journal.buchen()`, sedat als einziger Eingang, Erstattung, Anlagenverzeichnis, Admin-Stufen, Mitarbeiter, Datenlöschung). Neue Rechtslage eingearbeitet: VerbRÄG 2026 (BGBl I 59/2026), Recht auf Reparatur (BGBl I 60/2026), Produkthaftung neu (PHG 2026), KI-VO Art 50, Let's Encrypt 2027/2028, Windows-PQC. Neue offene Punkte O-85 (Eigenbau-Geräte), O-86 (mehrere aktive sedat-Knoten), O-87 (Übergang bis EBICS und Paketschnittstelle).
>
> **Fassung 1.0.8 (8.12.2026):** Entschieden: Entsperren des Signierdienstes über Clevis/Tang (O-32), Mindestdeckungsbeitrag 5 % (O-83). Rechtstexte NISG 2026 und GütbefG geladen (O-64). sedat 0.2.8 geprüft: S-02 und S-06 vorhanden, S-01 bis auf Rate-Limit je Route (O-61, [28](../docs/28-eingang-sedat-cluster.md)).
>
> **Fassung 1.0.7 (8.12.2026):** Domain **`ppcshop.online`** (O-29). Weitere Antworten von Wolfgang Preier zu 31 offenen Punkten eingetragen ([18](../docs/18-offene-punkte.md)): u. a. Bereitschaftsknoten in anderem Raum (O-81), Admin nur aus dem Büronetz (O-30), Monats-Release erster Dienstag 20:00 (O-77), qualifizierter Zeitstempel (O-21), Sätze 75 €/h und 0,35 €/km (O-83), CSV-Upload in den Warenkorb (O-84), Vorschlag Ticketschnittstelle (O-24) und Entsperren des Signierdienstes (O-32), Prüfung von sedat 0.2.6 (O-61).

> **Korrekturfassung 1.0.5:** Eine unabhängige Prüfung von 1.0.4 ([Prüfbericht](../review/shopplan-review-1.0.4-unabhaengig.md)) wurde eingearbeitet. Neue verbindliche Kapitel: [39 Datenklassen und Löschung](../docs/39-datenklassen-loeschung.md), [40 Ausfallmodell und Journal-Vertrag](../docs/40-ausfallmodell-integritaet.md), [41 Architektur, Sicherheit, Prüfung](../docs/41-architektur-sicherheit-pruefung.md), [42 Geschäftsregeln](../docs/42-geschaeftsregeln-ablaeufe.md), [43 Erweiterungskatalog](../docs/43-erweiterungskatalog.md). Wo ältere Kapitel abweichen, gelten diese. Entschieden in 1.0.6: O-78 (Löschregeln), O-79 (Journal über geschützte Datenbankfunktion), O-80 (kein Redis), O-82 (vier Admin-Stufen); O-81, O-83, O-84 am 8.12.2026.

### Worum es geht

PPCShop ist der Webshop von PPC (Einzelunternehmen Ing. Wolfgang Preier, Pilgersdorf). Kunden sind zu etwa 90 % Firmen und zu 10 % Privatpersonen, vor allem in Ostösterreich. Der Shop läuft auf Deutsch und nach österreichischem Recht. Angeboten werden:
- ausgewählte Komplettsysteme und **Pakete** (Laptop-, Arbeitsplatz-, NAS- und Server-Pakete)
- Peripherie und Drucker
- **Hosting** als Dienstleistung und als Colocation (Kunde stellt die Hardware); Miete und Leasing werden nicht angeboten
- eigene **Software-Abos**
- Dienstleistungen: Einrichtung, **Datenlöschung und Entsorgung**

PPC baut den Shop **vollständig selbst** und veröffentlicht ihn **vollständig als Open Source**, mit Beschreibung und Dokumentation. Verkauft wird die Dienstleistung, nicht die Software.

### Der Aufbau in einem Absatz

**sedat** liefert über **seda** die statischen Seiten aus. **sedat ist der einzige öffentliche Eingang** (O-60) und verteilt nach Name und Pfad auf Upstream-Pools mit Gesundheitsprüfung ([28](../docs/28-eingang-sedat-cluster.md)). Alles Dynamische läuft über **eigene Dienste hinter sedat**: `ppc-edge` (Konto, Warenkorb, Kasse, Suche, Widerruf, Zustellung), `ppc-payhook` (Zahlungs-Webhooks) und `ppc-mcp` (MCP für KI-Assistenten). Diese Dienste nutzen die Bibliothek `sedat-kern` für interne TLS-Verbindungen (X25519MLKEM768). Dahinter arbeiten die **Kerndienste in Rust** mit **PostgreSQL** als einziger Quelle der Wahrheit (kein Redis, O-80; synchroner Bereitschaftsknoten, [40](../docs/40-ausfallmodell-integritaet.md)). Ins **unveränderliche Journal** wird nur über die geschützte Funktion `journal.buchen()` in derselben Transaktion geschrieben (O-79), ein getrennter **Signierdienst** siegelt es, die Siegel werden **öffentlich** gemacht. **M-Con** verschickt alle Mails. Bezahlt wird per **Direktüberweisung mit EPC-QR**, **SEPA-Lastschrift** (EBICS ab 2027, O-14; bis dahin Dateiaustausch über das Bankportal), **Stripe** (Karte, eps, Apple Pay, Google Pay; über die Zahlungs-API `ppc-pay` mit Plugins, mPAY24 später nur bei Bedarf), Kundenguthaben oder auf Rechnung; Guthaben wird normalerweise aufs Bankkonto zurücküberwiesen. Rechnungen entstehen als **PDF/A mit einer Vorlagen-Engine** und als **E-Rechnung (ebInterface)**. Monatlich geht ein **BuErf-Paket** an die **Steuerberatung (BMD)**. Verwaltet wird über eine **Windows-App (WPF)**, die nur über API und MCP mit dem Kern spricht. Tickets laufen über ein **externes Ticketsystem** mit allgemeiner Schnittstelle ([11](../docs/11-support-nachverfolgung.md)).

![Systemarchitektur](../diagramme/01_systemarchitektur.png)

### Was sich gegenüber 0.4.1 geändert hat

Grundlage sind das [Review 0.0.1](../review/shopplan-review.md) und die Entscheidungen von Wolfgang Preier vom 5.12.2026.

| Thema | 0.4.1 | 0.5.0 | Grund |
|---|---|---|---|
| Eingang für APIs und MCP | über sedat | **sedat als einziger Eingang** (O-60); Dienste ohne öffentliche Ports, `sedat-kern` als versioniertes Crate (Korrektur 1.0.5) | Vorgabe |
| Bridges | je Bridge ein Programm | **ein Programm `ppc-edge` mit Modulen**, `ppc-payhook` und `ppc-mcp` getrennt | Review E-02 |
| Journal-Schreibweg | „eine Transaktion über ppc-ledger“ | **geschützte Datenbankfunktion `journal.buchen()` in derselben Transaktion** (Postausgang entfällt) | O-79, 7.12.2026 |
| Signaturschlüssel | Signierdienst oder Token | **eigener Signierdienst `ppc-signer`** auf eigener VM | Review E-05 |
| Eigene PKI, mTLS | Root-CA, Zwischen-CA, Dienst- und Gerätezertifikate | **entfällt**: Let's-Encrypt-Zertifikate, Passkeys bei Personen, private Geheimnisse zwischen Diensten | Vorgabe |
| VPN | WireGuard mit Rosenpass | **kein VPN im Shop**; jede Verbindung TLS 1.3 mit X25519MLKEM768. Fernzugang zur Administration nur über das VPN des Büros ins Büronetz (O-30); das gehört zur Büro-Infrastruktur, nicht zum Shop | Vorgabe |
| Templates | „dieselben Templates wie CurdCMS“ | **Layout-Vertrag**, askama im Shop, Liquid als spätere gemeinsame Sprache | Review E-03; CurdCMS wird nicht eingebunden |
| Admin | WPF „wie CurdCMS“ | **WPF, strikt getrennt über Admin-API und Admin-MCP**; vier Admin-Stufen, kritische Aktionen mit Transaktionsbestätigung (entschieden O-82) | O-82, 7.12.2026 |
| Zustellseite | PWA mit Offline-Betrieb und Gerätezertifikat | **Webseite im Browser, nur online, ohne lokale Daten**; Anmeldung per Passkey; Übergabe per **QR-Code** und Unterschrift des Empfängers oder **Abstellen mit Foto** | Vorgabe |
| seda | 0.3 mit Laden bei Bedarf | **seda unverändert (0.2.4)**, ohne Laden bei Bedarf und ohne Erweiterungen; zwei seda-Instanzen (Seiten unter `www.ppcshop.online`, Medien unter `medien.ppcshop.online`), alles im Arbeitsspeicher, Edge-VM rund 32 GB (siehe [03](../docs/03-webseiten-seda.md)) | Review E-13, Mengengerüst |
| Zahlung | Stripe + Mollie | **Stripe**, **mPAY24**, **SEPA-Lastschrift direkt über EBICS**, **Direktüberweisung** mit EPC-QR und Rabatt; (Stand 1.0.2: zuerst nur Stripe für alle Online-Zahlarten, mPAY24 später); **Kundenguthaben**, normalerweise per Überweisung zurück; Erstattung über den ursprünglichen Anbieter, wenn keine Überweisung vereinbart ist (Korrektur 1.0.5, § 14 FAGG); Bestellgrenze 1.000 € je Kunde mit Freigabe darüber; kein Mollie | Vorgabe 6.12.2026 |
| Zahlart-Rabatte | je Zahlart | **je Zahlart, Artikel, Artikelgruppe und Kunde**, überall angezeigt | Vorgabe |
| Mahnwesen, Sperre | nicht geplant | **Mahnstufen, Verzugszinsen, Kundensperre, Leistungssperre** | Vorgabe |
| Abos und Hosting | Stichwort | **eigenes Kapitel [19](../docs/19-abos-hosting.md)**: Hosting als Dienstleistung, Colocation, Abos | Vorgabe |
| Umsatzsteuer | nur AT | **EU-OSS vorgesehen** | Vorgabe |
| Support | eigenes ppc-support | **Tickets im externen Ticketsystem**; im Shop nur Verknüpfung und Stub-Schnittstelle | Review E-11 |
| Rechnung | PDF/A | **PDF/A-3b aus einer grafischen Vorlagen-Engine mit eingebetteter E-Rechnung** (Factur-X und ebInterface 6.1) ab Start, Peppol über **ecosio** für EU und Bund | Vorgabe 6.12.2026 |
| Pakete | nicht geplant | **Pakete aus Produkten, automatisch ausgepreist** | Vorgabe |
| Marktpreise | nicht geplant | **Preisvergleich-Feeds** und **Marktpreis-Crawler** | Vorgabe |
| Gesamttest | Testclient und Szenarien | **vollautomatischer Gesamttest** mit virtuellen Systemen vor jedem Rollout, eigenes Repository ([26](../docs/26-gesamttest.md)) | Vorgabe 6.12.2026 |
| Skalierung | ein Knoten je Schicht | **1 bis m Eingänge, 1 bis n Datenspeicher**, zustandslos, Leiterwahl, Warteschlangen in PostgreSQL ([27](../docs/27-skalierung-nm.md)) | Vorgabe 6.12.2026 |
| Wareneingang | Seriennummer | **Eingangskontrolle** mit Datum, Uhrzeit, Kontrolleur, Anmerkung; Entscheidung bei Schaden | Vorgabe 6.12.2026 |
| Zustellung | Zustellseite | **einfache Webseite im Browser** (1.0.2; zuvor native App): Zusteller-ID mit Passkey, Passwortsafe, Zeiterfassung mit GPS, Standort alle 5 Minuten bei geöffneter Seite, festes QR-Etikett am Paket | Vorgabe 7.12.2026 |
| Kunden-App | nicht geplant | **Handy-Apps auf später verschoben** (1.0.2; Planung in [25](../docs/25-kunden-app.md) bleibt); Windows/Mac: installierbare Web-App (entschieden); Bestellen nur mit Konto | Vorgabe 7.12.2026 |
| Kundenkonto | Bestellungen, Belege | **Kundenakte**: Aktivitäten, Käufe, Belege, Tickets, Geräte mit Seriennummern; lebenslang auf Wahl des Kunden ([39](../docs/39-datenklassen-loeschung.md)) | Vorgabe, Korrektur 1.0.5 |
| Marketing | nicht geplant | **Newsletter und Alarme mit Double-Opt-in** | Vorgabe |
| Lieferzeit | Angabe aus Feed | **Prognose** bei Produktauswahl und im Warenkorb | Vorgabe |
| Kompatibilität | nicht geplant | **Kompatibilitätsprüfung** online, später per KI | Vorgabe |
| MCP | angemeldete Werkzeuge | **anonym**; Warenkorb vorbereiten; Ticket-Stub; Bestellschnittstelle später signiert | Review E-07, Vorgabe |
| Siegel | WORM und Steuerberatung | zusätzlich **öffentlich** | Vorgabe |
| Lizenz | offen | **Apache-2.0 für Code, CC0 für Dokumentation, CRA-Seite und Rechtshinweise** (O-44) | Vorgabe 6.12.2026 |
| Eingang | sedat nur für Webseiten | **sedat zentraler Eingang**, von Wolfgang zum n:m-IP-Frontend-Proxy ausgebaut ([28](../docs/28-eingang-sedat-cluster.md), O-60) | Vorgabe 6.12.2026 |
| KI | – | **lokales Modell über ollama** für Suche, Angebote, Freigabe-Mails, Mail-Bestellungen, Mailvorlagen, Zubehör-Vorschläge ([34](../docs/34-ki-lokal.md)) | Vorgabe 6.12.2026 |
| Verkauf und Firmen | – | Kontobestätigung, Angebotsanfrage ohne Anmeldung, Listen, Budgets, Gutscheine, Staffeln ab 11 Stück, Bewertungen mit Pinguinen, mehrere Läger, Zusatzleistungen ([35](../docs/35-verkauf-firmenfunktionen.md)) | Vorgabe 6.12.2026 |
| Offenheit, CRA | Hinweis im Sicherheitskapitel | **öffentliche Transparenz- und CRA-Seite** ohne Anmeldung, Inhalte gemeinfrei ([29](../docs/29-transparenz-cra.md)) | Vorgabe 6.12.2026 |
| Unabhängigkeit von GitHub | – | **vollständiger lokaler Spiegel** auf dem PC von Wolfgang ([30](../docs/30-lokale-sicherung.md)) | Vorgabe 6.12.2026 |
| Schnittstellentests | Testdoppel | **Simulator je Schnittstelle**, Rauchtest aller Funktionen nach jeder Änderung, Risikobewertung ([31](../docs/31-schnittstellentests-risiko.md)) | Vorgabe 6.12.2026 |
| Sicherheit | Sicherheitsprüfung vor Start | **Selbstangriff** und Bewertung je Angreifer mit Bollwerken; Notbetrieb 1 h, Wiederanlauf 24 h, geprüftes Ausfallmodell ([40](../docs/40-ausfallmodell-integritaet.md)) ([32](../docs/32-selbstangriff-sicherheit.md)) | Auftrag 6.12.2026 |
| Überwachung | Prometheus, Alarme | **aktive Proben** und **öffentliche Statusseite** Grün/Orange/Rot ([33](../docs/33-ueberwachung-statusseite.md)) | Auftrag 6.12.2026 |
| Hosting | Miete, Leasing, Colocation | **keine Miete, kein Leasing** | Vorgabe 6.12.2026 |
| Pakete | für alle | **nur für Firmen** | Vorgabe 6.12.2026 |
| Etikettendrucker | offen | **DYMO LabelWriter 5XL** am LAN | Vorgabe 6.12.2026 |
| Routenplaner | offen | **Valhalla** als eigener interner Dienst | Vorgabe 6.12.2026 |
| Widerrufsbutton | im Kundenkonto | **ohne Anmeldung erreichbar** | § 13a FAGG (WKO-Hinweis) |
| Online-Zahlung | ein Zahlungsadapter | **Zahlungs-API `ppc-pay` (Rust) mit Plugins**; zuerst Stripe, mPAY24 später nur bei Bedarf ([08](../docs/08-zahlung.md)) | Vorgabe 7.12.2026 |
| Auslieferung | Gesamttest vor jedem Rollout | **Fehlerklassen**: Betriebsfehler sofort mit Basistests, Kleinigkeiten und Erweiterungen im Monats-Release, **Rückfall auf die Vorversion** bei jedem Update ([36](../docs/36-release-zyklus-rueckfall.md)) | Vorgabe 7.12.2026 |
| Zustellkosten | ab 100 € frei | Laufkundschaft: **Staffel** nach Fahrzeit ab Kunden-PLZ: 100 € → 30 min, 200 € → 60 min, 500 € → 2,5 h frei, sonst 50 €/h; **Abnahmevertrag: keine Zustellkosten**; Anzeige im Kundenkonto | Vorgabe 7.12.2026 |
| Servicedienste | – | **Anlagenverzeichnis** (bisher „Digitaler Zwilling“), **Zero-Touch-Nachbestellung**, **KI-Angebots-Konfigurator** ([37](../docs/37-servicedienste-ideen.md)) | Vorgabe 7.12.2026 |

### Dokumente

| Kapitel | Inhalt |
|---|---|
| [01 Anforderungen](../docs/01-anforderungen.md) | Eckdaten, Kundenarten, Regeln, funktionale und nicht-funktionale Anforderungen |
| [02 Architektur](../docs/02-architektur.md) | Komponenten, Adressen, Zonen, Entscheidungen |
| [03 Webseiten und seda](../docs/03-webseiten-seda.md) | Seitenerzeugung, Layout-Vertrag, Medien, seda 0.2.4 und was fehlt, Pflichtangaben |
| [04 Dienste, APIs und MCP](../docs/04-dienste-api-mcp.md) | ppc-edge, ppc-payhook, ppc-mcp, Endpunkte, Sitzungen, Kasse |
| [05 PostgreSQL](../docs/05-daten-postgresql.md) | Schemas, Rollen, kurzlebige Daten ohne Redis |
| [06 Journal](../docs/06-journal.md) | Schreibweg über geschützte Funktion, Hash-Kette, Signierdienst, öffentliche Siegel |
| [07 Katalog, Preis, Pakete](../docs/07-import-preis.md) | Import, Kalkulation, Pakete, Kompatibilität, Marktpreise, Lieferprognose |
| [08 Zahlung und Forderungen](../docs/08-zahlung.md) | Zahlarten, Rabatte, SEPA über EBICS, Mahnwesen, Sperre, Rückbuchungen |
| [09 Lieferung](../docs/09-lieferung.md) | Zustellung, Zustellstaffel, Zustellseite im Browser, QR-Etikett am Paket, Live-Verfolgung, Zeiterfassung, Passwortsafe, Paket, Lieferstörungen |
| [10 Rückgaben, Gutschriften, Entsorgung](../docs/10-rueckgaben-guthaben.md) | Rücktritt, Gutschrift, Kundenguthaben mit Rücküberweisung, Reklamation beim Lieferanten, Datenlöschung |
| [11 Support, Mails, Nachverfolgung](../docs/11-support-nachverfolgung.md) | Ticketsystem, Mails, Zeitleiste |
| [12 Buchführung, BMD, E-Rechnung, OSS](../docs/12-buchfuehrung-bmd.md) | BuErf, Rechnungsvorlagen, ebInterface, OSS, Inventur |
| [13 Administration](../docs/13-administration.md) | Windows-App, Admin-API, Admin-MCP |
| [14 Sicherheit und PQC](../docs/14-sicherheit-pqc.md) | Verschlüsselung, Authentisierung ohne PKI, Härtung, CRA |
| [15 Tests](../docs/15-tests.md) | Testkonzept |
| [16 Betrieb](../docs/16-betrieb.md) | Rechenzentrum, Auslieferung, Überwachung, Logs, Kosten |
| [17 Umsetzungsplan](../docs/17-umsetzungsplan.md) | Modulwochen, Vorlaufpunkte |
| [18 Offene Punkte](../docs/18-offene-punkte.md) | Fragen an die Steuerberatung, WKO, Partner und intern |
| [19 Abos und Hosting](../docs/19-abos-hosting.md) | Verträge, Hosting, Colocation, Abrechnung |
| [20 Kundenkonto und Firmen](../docs/20-kundenkonto.md) | Privat und Firma, Firmenbenutzer, Kundenakte |
| [21 Marketing und Auffindbarkeit](../docs/21-marketing.md) | Newsletter, Alarme, Preisvergleich, SEO, Statistik |
| [22 Datenschutz](../docs/22-datenschutz.md) | Verarbeitungsverzeichnis, Löschfristen, Auftragsverarbeitung |
| [23 Gestaltung und Bedienung](../docs/23-gestaltung.md) | Seitenaufbau, Produktseite, 3D, Barrierefreiheit |
| [24 Rechtstexte](../docs/24-rechtstexte.md) | alle Texte, die der Shop braucht |
| [25 PPC-App (später)](../docs/25-kunden-app.md) | native App für iPhone und Android, auf später verschoben; Bewertung Windows/Mac |
| [26 Gesamttest](../docs/26-gesamttest.md) | vollautomatischer Test des ganzen Ablaufs mit virtuellem Kunden, Admin, Produkt, Paket und Zahlung; eigenes Repository |
| [27 Skalierung n:m](../docs/27-skalierung-nm.md) | 1 bis m Eingänge mit 1 bis n Datenspeichern und Diensten; Kommunikation, Leiterwahl, Warteschlangen |
| [28 Eingang und sedat-Cluster](../docs/28-eingang-sedat-cluster.md) | sedat als einziger Eingang, Stand 0.2.10 mit Pools, Gesundheitsprüfung und Limits je Route, Regeln für die Konfiguration, Routendienst Valhalla |
| [29 Transparenz und CRA](../docs/29-transparenz-cra.md) | öffentliche Seite ohne Anmeldung, Update-Aufzeichnung, SBOM, Siegel, Rechtsverweise; Lizenzvergleich |
| [30 Lokale Sicherung](../docs/30-lokale-sicherung.md) | Spiegel aller Bestände auf dem PC, Build ohne Internet, Vorgehen bei Sperre durch GitHub |
| [31 Schnittstellentests und Risiko](../docs/31-schnittstellentests-risiko.md) | Simulator je Schnittstelle, Rauchtest, Risiko- und Sicherheitsbewertung |
| [32 Selbstangriff und Sicherheit](../docs/32-selbstangriff-sicherheit.md) | Bewertung je Angreifer, Bollwerke, Notbetrieb, Wiederanlauf, Angriffsplan |
| [33 Überwachung und Statusseite](../docs/33-ueberwachung-statusseite.md) | aktive Proben, öffentliche Statusseite Grün/Orange/Rot |
| [34 KI im Shop](../docs/34-ki-lokal.md) | lokales Modell, RAG, KI-Suche, Agenten für Angebote, Freigaben, Mail-Bestellungen |
| [35 Verkauf und Firmenfunktionen](../docs/35-verkauf-firmenfunktionen.md) | Entscheidungen SV-01 bis SV-24 und ihre Umsetzung |
| [36 Release-Zyklus und Rückfall](../docs/36-release-zyklus-rueckfall.md) | Fehlerklassen, Monats-Release, Tests je Klasse, Rückfall auf die Vorversion, Rückfalltest |
| [37 Servicedienste](../docs/37-servicedienste-ideen.md) | Anlagenverzeichnis (B2B-Abo mit Quartalsbericht), Zero-Touch-Nachbestellung per QR, KI-Angebots-Konfigurator |
| [38 Mehrere Läger](../docs/38-mehrere-laeger-aufwand.md) | Aufwand für Läger an mehreren Orten: Eingang bis Qualitätskontrolle |
| [39 Datenklassen, Löschung, Aufbewahrung](../docs/39-datenklassen-loeschung.md) | drei Datenklassen, Fristen je Dokumentart, zehn Regeln, Löschregister (neu 1.0.5) |
| [40 Ausfallmodell und Journal-Vertrag](../docs/40-ausfallmodell-integritaet.md) | Fehlerdomänen, RPO/RTO je Fall, Schreibstopp, manueller Wechsel, Idempotenz, Hash-Vertrag, Merkle, Prüfpaket, Rechnungsdatenmodell (neu 1.0.5) |
| [41 Architektur, Sicherheit, Prüfung](../docs/41-architektur-sicherheit-pruefung.md) | modularer Monolith, sedat-Eingang, kein Redis, QR-Referenzen, PQC je Schnittstelle, Admin-Stufen, Restrisiken, Release-Prüfung, Teststufen, Statusfarben, KI, Rechtsprüfungen (neu 1.0.5) |
| [42 Geschäftsregeln und Abläufe](../docs/42-geschaeftsregeln-ablaeufe.md) | Erstattung, Wirtschaftlichkeit, Preise und Rabatte, Beschaffung, Auftragsakte, Aufgabenliste, Mail-Status, Korrekturliste (neu 1.0.5) |
| [43 Erweiterungskatalog](../docs/43-erweiterungskatalog.md) | Ideen nach dem Start: Produktausweis, Rückruf, Investitionsplanung, Zustelltage, Kundenlager, Konfigurationspass, Geschäftssimulator (neu 1.0.5) |
| [44 Herstellerpflichten und Produktkonformität](../docs/44-herstellerpflichten-konformitaet.md) | Rollen je Produktgruppe, Register aller EU-Regelungen mit Umsetzung, Konformitätsweg Eigenbau, Herstellerakte, Abläufe H-01 bis H-10 (neu 1.0.10); KI-Verordnung vollständig mit KI-Akte, H-11 bis H-14 (1.0.11) |
| [45 Verpackungsverordnung (PPWR) vollständig](../docs/45-ppwr-verpackung.md) | Rollen, Zeitplan bis 2040, Stammdaten, Leerraum, Mehrweg, Registrierung, Mengenmeldung, Abläufe P-01 bis P-10 (neu 1.0.10) |
| [46 Lieferkette, Sicherheitsnachweise, Meldewege](../docs/46-lieferkette-sicherheitsnachweise.md) | eingebettete SBOM, CycloneDX, OpenVEX, Feeds, `ppc-vuln`, reproduzierbare Builds, SLSA, signierte Releases, Sicherheitsakte, Update-Nachweise, Schwachstellen- und Vorfallablauf, Pflichtenkalender (neu 1.0.10) |
| [47 Abläufe und Rückfälle](../docs/47-ablaeufe-rueckfaelle.md) | Katalog aller 36 Abläufe A-01 bis A-36 mit Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßem Abschluss; Kasse mit Kassenstand und Prüfkette K-01 bis K-20; Preisänderung in der Kasse; Grafiken 12 bis 22 (neu 1.0.14) |
| [48 Admin-Aufgaben, Mindestlager, Lieferantenwahl](../docs/48-admin-aufgaben-lager-lieferanten.md) | Seite „Offene Punkte“ mit Ticket für jede Admin-Entscheidung; Lagerregel je Artikel und Lager (Mindestlager oder „extern genügt“); Lieferantenkategorien bevorzugt, nur wenn nötig, vermeiden; automatischer Lieferantenwechsel; „kein Lieferant mehr“ mit Kundenmitteilung; Tests RF-22 bis RF-31 (neu 1.0.18) |
| [49 Siegeldienste: Verträge und eigenes Angebot](../docs/49-siegeldienste-vertraege.md) | Verträge SD-01 Signierdienst, SD-02 qualifizierter Zeitstempel (V-39), SD-03 WORM (V-08), provisorisch akzeptiert von den ShopTest-Simulatoren; Vorschläge für eigene Siegeldienste und Repositories (O-102) (neu 1.0.21) |
| [Recht](../recht/README.md) | Rechtsregister |
| [BMD](../bmd/buerf-spezifikation.md) | BuErf-Spezifikation und [Brücke](../bmd/bruecke/README.md) |

## 01 Anforderungen

### Eckdaten (Mengengerüst)

Angaben von Wolfgang Preier vom 5.12.2026 als Obergrenzen für die Auslegung:

| Größe | Wert |
|---|---|
| Artikel | bis 1.000 |
| Medien je Artikel | bis 10 Bilder, 1 3D-Ansicht, ausführliche Beschreibung |
| Preisänderungen | bei manchen Artikeln bis 10 je Tag durch die Distributoren |
| Kunden und Bestellungen | bis 100 Kunden je Tag, je eine vollständige Bestellung mit einem Produkt |
| Umsatz | bis 100.000 € **pro Jahr** (geklärt 6.12.2026, O-27). Damit liegt PPC über der Kleinunternehmergrenze (Umsatzsteuer wie bisher mit UID) und weit unter 2 Mio. €. Kleinstunternehmen im Sinne des BaFG ist PPC nur, solange **weniger als 10 Personen** beschäftigt sind (V-28). Die 100 Bestellungen pro Tag bleiben die Spitzenlast für die Auslegung, nicht der Durchschnitt. |
| Kundenmix | rund 90 % Firmen, 10 % Privatpersonen |
| Personal | Wolfgang Preier (Admin) und **Mitarbeiter** (bestätigt 8.12.2026, O-54); Rollen und Rechte je Person in der Admin-App, Beschäftigtendatenschutz bei der Zustellung (V-30) |

Daraus abgeleitet:
- bis 10.000 Seitenneuerzeugungen je Tag (Preisänderungen), jeweils nur die betroffene Seite
- Medien grob 4 bis 12 GB (Bilder in zwei Größen als WebP/AVIF, 3D-Modelle als GLB)
- Lasttest: 100 Bestellungen in einer Stunde, 50 gleichzeitige Besucher, Spitzen beim Newsletter-Versand

### Unternehmen

| Angabe | Wert |
|---|---|
| Inhaber | Ing. Wolfgang Preier, Einzelunternehmen „Penguin Power Communication“ (PPC) |
| Sitz | Sportplatzgasse 3, 7441 Pilgersdorf |
| UID | ATU44653709 |
| Gewerbebehörde | Bezirkshauptmannschaft Oberpullendorf; Mitglied der WK Burgenland |
| Gewerbe | GISA 10457535 Handelsgewerbe und Handelsagentengewerbe; GISA 10457719 Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik; beide freie Gewerbe, Standort Pilgersdorf (O-28 erledigt, Auszüge im Drive) |
| Bank | Sparkasse (George), EBICS ab 2027 (O-14), bis dahin Dateiaustausch über George (O-87); weitere EBICS-Banken: Raiffeisen Burgenland Mitte, Bank Austria |

### Geschäftsmodell

| Bereich | Beispiele | Art |
|---|---|---|
| Komplettsysteme | Mini-PCs, Laptops, Convertibles, Macs | Ware, Beschaffung auf Bestellung |
| Pakete | Laptop-Paket, Arbeitsplatz-Paket, NAS-Paket, Server-Paket | aus Produkten und Dienstleistungen zusammengesetzt, automatisch ausgepreist ([07](../docs/07-import-preis.md)) |
| Speicher und Server | NAS, Server für Proxmox, Hyper-V, Backup | Ware, oft mit Einrichtung |
| Peripherie | Monitore, Drucker, Tastaturen, Mäuse, Zubehör | Ware |
| Hosting | Dienstleistung, Colocation (keine Miete, kein Leasing) | wiederkehrender Vertrag ([19](../docs/19-abos-hosting.md)) |
| Eigene Software | IT-Helpdesk, Webserver, Windows-CMS, CMS-Templates, KI-Agent-Hosting | Abo ([19](../docs/19-abos-hosting.md)) |
| Dienstleistungen | Einrichtung, Vor-Ort-Service, Datenlöschung, Entsorgung | Stunden- oder Pauschalpreis |

Keine Einzelteile als Marktplatz, kein Bargeld, kein PayPal.

### Privatkunde und Firmenkunde

Im Shop sehen beide fast dasselbe. Rechtlich und steuerlich gibt es aber Unterschiede, die der Shop automatisch anwendet. Ein Konto wird zur Firma, wenn eine UID angegeben und geprüft ist oder PPC es als Firma freigibt ([20](../docs/20-kundenkonto.md)).

| Thema | Privatperson (Verbraucher) | Firma (Unternehmer) |
|---|---|---|
| Rücktritt 14 Tage, Widerrufsbutton | ja (FAGG) | nein |
| Gewährleistung | zwingend 2 Jahre, nicht einschränkbar | in AGB einschränkbar; Rügepflicht § 377 UGB |
| Preisanzeige | brutto Pflicht | netto erlaubt; Shop zeigt beides |
| Steuer im EU-Ausland | AT 20 % bei Ware (Abholung/Lieferung in AT); bei elektronischen Leistungen ggf. Steuer des Wohnsitzlandes (OSS) | mit UID: steuerfreie ig Lieferung bzw. Reverse Charge |
| Verzugszinsen | 4 % (§ 1000 ABGB) | 9,2 %-Punkte über Basiszins, 40 € Pauschale (§§ 456, 458 UGB) |
| Zahlung auf Rechnung | nein | nach Freigabe |
| Leasing, Miete | nicht angeboten (O-38) | nicht angeboten (O-38) |
| AGB | strengere Kontrolle (§ 6 KSchG) | Unternehmer-AGB |

### Kunden-, Steuer- und Lieferregeln

| Fall | Umsatzsteuer | Lieferung | Versandkosten | Zahlung |
|---|---|---|---|---|
| Privat AT, im Zustellgebiet, ab 100 € netto | 20 %, brutto | Zustellung durch PPC oder Abholung | laut Zustellstaffel ([09](../docs/09-lieferung.md)): ab 100 € frei bis 30 min, ab 200 € bis 60 min, ab 500 € bis 2,5 h, darüber 50 €/h | online oder Überweisung vor Lieferung |
| Privat AT, unter 100 € netto oder außerhalb des Zustellgebiets | 20 %, brutto | **ausnahmslos Paket** oder Abholung (Ausnahme Nahbereich, siehe unten) | 25 € + 10 €/kg je Paket | online oder Überweisung vor Lieferung |
| Firma AT | 20 %, netto ausgewiesen | wie Privat AT | wie Privat AT | auf Rechnung mit Skonto nach Freigabe, SEPA-Lastschrift, sonst online |
| Direktkunde (bekannt, ohne Online-Konto) | wie Firma oder Privat | wie oben | wie oben | auf Rechnung, Bestellung legt PPC an |
| Firma EU mit UID Stufe 2, im Zustellgebiet, ab 100 € netto | steuerfreie ig Lieferung | nur Zustellung durch PPC, Einzelfreigabe | laut Zustellstaffel | Rechnung nach Freigabe oder Vorkasse |
| Firma EU, unter 100 € netto | nicht lieferbar (keine Pakete ins EU-Ausland, keine Abholung) | – | – | – |
| Firma EU, Dienstleistung, Abo, Hosting | Reverse Charge | – | – | Rechnung, SEPA-Lastschrift (B2B) |
| Firma EU ohne gültige UID | wie Privatkunde | wie Privatkunde | wie Privatkunde | online vor Lieferung |
| Firma EU, Abholung | keine Belieferung | nicht angeboten | – | – |
| Privat mit Wohnsitz im EU-Ausland, Ware | 20 %, brutto | Abholung oder Lieferadresse in AT | wie AT | online vor Lieferung |
| Privat mit Wohnsitz im EU-Ausland, Abo oder Hosting | Steuer des Wohnsitzlandes über OSS, sobald die Schwelle überschritten ist ([12](../docs/12-buchfuehrung-bmd.md)) | – | – | online, SEPA-Lastschrift |

Begründungen:
1. **EU-Firmen holen nicht ab**, weil sonst der Nachweis fehlt, dass die Ware Österreich verlassen hat.
2. **Keine Pakete ins EU-Ausland** wegen der Verpackungspflichten (PPWR) je Zielland.
3. **Privatpersonen aus dem Ausland werden nicht ausgeschlossen** (Geoblocking-Verordnung).
4. **Zustellgebiet** (Vorgabe 6.12.2026, O-20 geklärt; Berechnung geändert 7.12.2026): Adressen mit höchstens **2,5 Stunden durchschnittlicher Fahrzeit von der Kunden-PLZ nach Pilgersdorf ohne Stau** (rund 200 Straßenkilometer), berechnet mit dem Routendienst ([28](../docs/28-eingang-sedat-cluster.md)); technisch eine daraus erzeugte PLZ-Liste, die bei jeder Datenaktualisierung neu berechnet wird.
5. **Zustellung durch PPC erst ab 100 € netto Warenwert.** Kleinbestellungen darunter (seltene Kunden, Laufkundschaft) gehen **ausnahmslos als Paket** mit Versandkosten. **Zustellstaffel** (Vorgabe 7.12.2026) für Laufkundschaft; **Kunden mit Abnahmevertrag zahlen keine Zustellkosten**, gleich welcher Aufwand. Staffel: ab 100 € kostenlos bis 30 Minuten Fahrzeit, sonst 50 € je Stunde; ab 200 € bis 60 Minuten; ab 500 € frei Haus bis 2,5 Stunden. Jeder Kunde sieht seine Regel im Kundenkonto ([09](../docs/09-lieferung.md)).
6. **Nahbereich** (höchstens 30 km oder 30 Minuten Fahrzeit): Auf **Anfrage des Kunden** und nach **manueller Bestätigung durch den Admin** stellt PPC auch Kleinbestellungen **kostenlos** zu. Das ist eine persönliche, nicht verrechnete Gefälligkeit ohne Leistungsnachweis und ohne Zeiterfassung. Der Verkauf selbst wird wie jeder andere belegt und ins Journal geschrieben (BAO).
7. **Drucker, PCs, Laptops und Server** gibt es nur mit Einrichtung und Lieferung vor Ort, also nur im Zustellgebiet; außerhalb führt der Shop zur Angebotsanfrage (O-68 geklärt). Die Zustellkosten folgen für Laufkundschaft auch hier der Staffel; mit Abnahmevertrag frei (O-72 entschieden).

### Funktionale Anforderungen

| ID | Anforderung |
|---|---|
| F-01 | Jedes Produkt hat mehrere Bezugsquellen mit Einkaufspreis, Lagerstand, Lieferzeit und Konditionen. |
| F-02 | Preise und Lagerstände werden je Produkt bis zu stündlich automatisch aktualisiert. |
| F-03 | Aus den Bezugsquellen entsteht ein Gestehungspreis, daraus mit Aufschlag der Verkaufspreis (Aufschlag ist nicht Marge, [42](../docs/42-geschaeftsregeln-ablaeufe.md)). |
| F-04 | Rabatte und Aufschläge je Produkt, Artikelgruppe und Kunde; je Zahlart nur Rabatte, ebenfalls je Produkt, Artikelgruppe und Kunde. |
| F-05 | Jede Transaktion eines Produkts wird mit Charge (oder Eingangsdatum + Lieferant), allen Kosten, Erlös, Spesen und Rabatten chronologisch und unveränderlich gespeichert. |
| F-06 | Die Anwendung kann Journalwerte weder ändern noch löschen. |
| F-07 | Jeder Papierbeleg hat ein PDF; Papier nur ausnahmsweise, sofort gescannt und zugeordnet. |
| F-08 | Jede Zustellung, Abholung und Rücknahme wird elektronisch bestätigt: Unterschrift des Empfängers über QR-Code oder am Gerät des Zustellers, oder Abstellen mit Foto und Bestätigung des Zustellers. |
| F-09 | Rückgaben werden kostenlos abgeholt; übersteigen die Abholkosten den Einkaufswert, wird ohne Abholung gutgeschrieben und entsorgt. |
| F-10 | Gutschrift ohne Angabe von Gründen zum Verkaufspreis, bei Defekt Verkaufspreis + 10 %. |
| F-11 | Erstattungen bevorzugt per Überweisung aufs Bankkonto, wenn zulässig und vereinbart; sonst über den ursprünglichen Zahlungsanbieter. Jedes Zahlungs-Plugin kann erstatten. Kundenguthaben ist ein Angebot, nie Voraussetzung für gesetzliche Rückzahlungen ([42](../docs/42-geschaeftsregeln-ablaeufe.md)). |
| F-11a | Bestellgrenze je Kunde (Standard 1.000 €), **kumuliert** über offene Bestellungen, offene Forderungen und neuen Warenkorb; darüber Freigabe durch PPC. |
| F-11b | Wareneingangskontrolle mit Datum, Uhrzeit, Kontrolleur und Anmerkung; Entscheidung bei Schaden. |
| F-11c | Löschung des Kundenkontos jederzeit auf Wunsch nach den Regeln von [39](../docs/39-datenklassen-loeschung.md): Klasse B und C sofort löschen, Pflichtbelege (Klasse A) bis zum Fristende sperren. |
| F-12 | Monatliche Übergabe aller Bewegungen mit allen PDFs an die Steuerberatung als BuErf-Paket. |
| F-13 | Alle Kundenkonten mit Zwei-Faktor-Anmeldung oder Passkey. |
| F-14 | Paketversand nur innerhalb Österreichs; jedes Packstück mit Inhalt, Materialien und Gewicht im Journal. |
| F-15 | Webseiten statisch über seda. |
| F-16 | Dynamik nur über eigene Dienste hinter sedat als einzigem öffentlichem Eingang (O-60); keine Geheimnisse und keine Geschäftslogik im Browser. |
| F-17 | Administration als Windows-App, die nur über Admin-API und Admin-MCP arbeitet. |
| F-18 | Importmodule und Crawler als Linux-Binaries in Rust; kein Python, kein PHP. |
| F-19 | Alle Verbindungen mit hybridem, post-quanten-sicherem Schlüsselaustausch; Siegel hybrid signiert. |
| F-20 | Zahlung per Direktüberweisung (EPC-QR), SEPA-Lastschrift (EBICS ab 2027, bis dahin Dateiaustausch, O-87), Stripe (Karte, eps, Wallets) über die Zahlungs-API mit Plugins, später ggf. mPAY24, Kundenguthaben, Rechnung. |
| F-21 | Tickets im externen Ticketsystem, verknüpft mit Kunde, Bestellung und Gerät; Sendungs- und Auftragsverfolgung im Konto. |
| F-22 | MCP-Schnittstelle (anonym) für Suche, Produktinformation, Vergleich, Liefergebiet, Kompatibilität und Vorbereitung eines Warenkorbs. |
| F-23 | Jede Funktion, jede API und jedes MCP-Werkzeug ist automatisch testbar. |
| F-24 | Alle Pflichtangaben je Produkt werden aus Produktdaten erzeugt; ohne Pflichtfelder keine Veröffentlichung. |
| F-25 | Abos und Hosting (Dienstleistung, Colocation; keine Miete, kein Leasing) mit Vertrag, wiederkehrender Rechnung, Verlängerung, Kündigung und Leistungssperre. |
| F-26 | SEPA-Mandate (CORE und B2B), SEPA-Lastschrift, Erstattungen per SEPA-Überweisung. |
| F-27 | Mahnwesen mit Stufen, Verzugszinsen und Kundensperre bei Nichtzahlung. |
| F-28 | EU-OSS: Leistungsort, Steuersatz des Wohnsitzlandes, Schwellenwert, Meldedaten. |
| F-29 | Rechnung, Gutschrift, Lieferschein und Bestätigung als PDF/A aus grafisch gestaltbaren Vorlagen; Rechnung zusätzlich als E-Rechnung (ebInterface 6.1, Peppol). |
| F-30 | Pakete aus vorhandenen Produkten in der Admin-App erstellen, automatisch auspreisen. |
| F-31 | Kompatibilitätsprüfung auf Produktseite und im Warenkorb. |
| F-32 | Lieferzeitprognose bei Produktauswahl und im Warenkorb, nicht in Übersichten. |
| F-33 | Preisvergleich-Feeds ausgeben; Marktpreise von Lieferanten, Portalen und Mitbewerbern erfassen und in der Admin-App zeigen. |
| F-34 | Newsletter, Preis- und Verfügbarkeitsalarme mit Double-Opt-in, im Konto jederzeit ohne Rückfrage sperr- und löschbar. |
| F-35 | Kundenakte: alle Aktivitäten, Käufe, Belege, Tickets, Verträge und Geräte mit Seriennummern, solange das Konto besteht und Belege bis zum Ende ihrer gesetzlichen Frist; **lebenslang nur auf Wahl des Kunden** ([39](../docs/39-datenklassen-loeschung.md)). |
| F-36 | Öffentliche Siegel des Journals. |
| F-37 | Statistik ausschließlich aus Server-Logs, keine Cookies außer technisch nötigen. |
| F-38 | Datenlöschung und Entsorgung als Leistung mit Löschnachweis: Handys, Tablets und Peripherie kostenlos; PCs, Notebooks, Server, NAS 105 € netto je Datenträger; Entsorgung ab 10 kg 50 € netto (O-35, [10](../docs/10-rueckgaben-guthaben.md)). |
| F-39 | Gesamter Code und Dokumentation als Open Source veröffentlicht. |

### Nicht-funktionale Anforderungen

| Bereich | Anforderung |
|---|---|
| Ordnungsmäßigkeit | §§ 131, 132 BAO: vollständig, richtig, zeitfolgerichtig, unveränderbar, aufbewahrt je Dokumentart (7 Jahre, OSS 10 Jahre, [39](../docs/39-datenklassen-loeschung.md)) |
| Prüfbarkeit | unabhängiges, öffentliches Prüfprogramm |
| Datenschutz | Personendaten getrennt vom Journal, Löschkonzept ([22](../docs/22-datenschutz.md)), nur notwendige Cookies |
| Speicher | seda überschreitet nie sein Budget; Validierung lehnt zu große Inhalte ab |
| Verfügbarkeit | Ausfall von Import, Crawler, Preisdienst oder KI stoppt den Verkauf nicht; Datenbank siehe Ausfallmodell [40](../docs/40-ausfallmodell-integritaet.md) |
| Unabhängigkeit | jede Fremdkomponente austauschbar; Zahlungsanbieter über Adapter |
| Testbarkeit | Testuhr, Testdoppel für alle Partner, keine Testfunktionen in Produktions-Builds |
| Wartbarkeit | eine Person kann jede Komponente bauen, testen, ausliefern |
| Offenheit | keine Geheimnisse, Kundendaten oder Zugangsdaten im Repository; alles andere öffentlich |
| Barrierefreiheit | WCAG 2.2 AA als Ziel ([23](../docs/23-gestaltung.md)); nach BaFG keine Pflicht, weil PPC Kleinstunternehmen ist (unter 10 Beschäftigte, unter 2 Mio. € Jahresumsatz); freiwillig trotzdem umgesetzt |

## 02 Architektur

![Systemarchitektur](../diagramme/01_systemarchitektur.png)

### Grundsätze

1. **Statisch, was statisch sein kann.** Katalog-, Inhalts- und Rechtsseiten sowie Medien liefert seda hinter sedat.
2. **sedat ist der einzige öffentliche Eingang** (O-60). Alle Namen laufen über sedat, das nach Name und Pfad auf Upstream-Pools verteilt; die Dienste haben keine aus dem Internet erreichbaren Ports. `sedat-kern` ist ein versioniertes gemeinsames Crate aus dem sedat-Repository für interne TLS-Verbindungen ([28](../docs/28-eingang-sedat-cluster.md), [41](../docs/41-architektur-sicherheit-pruefung.md)).
3. **Kerndienste sind nie öffentlich.** Sie sind nur aus dem internen Netz erreichbar.
4. **Keine eigene PKI.** Server weisen sich mit Let's-Encrypt-Zertifikaten aus, Personen mit Passkeys, Dienste untereinander mit privaten Geheimnissen (HMAC-signierte Anfragen).
5. **Alles ist Open Source.** Sicherheit beruht auf Geheimnissen und Schlüsseln, nicht auf verborgenem Code.

### Komponenten

| Komponente | Aufgabe | Technik | Status |
|---|---|---|---|
| sedat | **einziger öffentlicher Eingang** für alle Namen: TLS 1.3 mit X25519MLKEM768, h2/h3, ACME DNS-01 mit ARI, Limits und Netzfilter je Route, Upstream-Pools mit Gesundheitsprüfung und Wiederholung, Angriffssperren | Rust | vorhanden **0.2.10** (geprüft 8.12.2026, [28](../docs/28-eingang-sedat-cluster.md)) |
| seda | statische Seiten und Medien aus dem Speicher | Rust | vorhanden 0.2.4, **unverändert** ([03](../docs/03-webseiten-seda.md)) |
| `sedat-kern` | **versioniertes gemeinsames Crate aus dem sedat-Repository** (kein lokaler Klon, Korrektur 1.0.5): TLS mit aws-lc-rs, ACME DNS-01, Limits, Sperren, Audit-Log, Prometheus | Rust-Crate im PPCShop-Workspace | neu (aus sedat übernommen) |
| `ppc-edge` | ein Programm mit Modulen: Konto, Warenkorb, Kasse, Suche, Preise/Lager, Widerruf, Rückgabe, Alarme, Newsletter, Zustellung, Signierseite für Empfänger | Rust, je Modul eigener Listener möglich | neu |
| `ppc-payhook` | Webhooks bzw. Benachrichtigungen der Zahlungsdienstleister; eigener Prozess, reicht an `ppc-pay` weiter | Rust | neu |
| `ppc-pay` | **Zahlungs-API**: einzige Schnittstelle von ppc-core zu Online-Zahlungen; spricht über Unix-Socket und JSON mit je einem Plugin pro Zahlungsdienstleister ([08](../docs/08-zahlung.md)) | Rust | neu, Vorgabe 7.12.2026 |
| Zahlungs-Plugins | `pay-stripe` (zuerst), `pay-mpay24` (später, nur bei Bedarf), `pay-sim` (Simulator für Tests); je eigener Prozess und Systembenutzer | Rust bzw. andere Sprache (z. B. C# für SOAP) | neu |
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
| Kunden-App iOS / Android | native Oberflächen (SwiftUI, Jetpack Compose) über `ppc-app-kern` (Rust, UniFFI); nur über `konto.ppcshop.online` (API bzw. MCP), dadurch austauschbar ([25](../docs/25-kunden-app.md)) | Swift, Kotlin, Rust | **später** (Vorgabe 7.12.2026); Technik entschieden 6.12.2026 (O-50) |
| `ppc-sitegen` | Katalogseiten, Feeds für Preisvergleich, Sitemap, signiertes Manifest | Rust | neu |
| `ppc-docgen` | PDF/A-3b aus Vorlagen (Rechnung, Gutschrift, Lieferschein, Bestätigung) mit **eingebetteter E-Rechnung** (Factur-X/CII und ebInterface 6.1), dazu Peppol UBL | Rust, Typst als Bibliothek | neu |
| `ppc-peppol` | Adapter zu ecosio: E-Rechnungen senden, Status und Eingangsrechnungen abholen ([12](../docs/12-buchfuehrung-bmd.md)) | Rust, Teil von ppc-core | neu |
| `ppc-route` | Routendienst mit Valhalla und OSM-Daten Mitteleuropa, nur intern, über die Schnittstelle `RoutePlanner` austauschbar ([28](../docs/28-eingang-sedat-cluster.md)) | Valhalla (C++), Adapter in Rust | neu |
| `ppc-probe` | aktive Proben, öffentliche Statusseite `status.ppcshop.online` mit Grün/Orange/Rot ([33](../docs/33-ueberwachung-statusseite.md)) | Rust | neu |
| `ppc-ki` | einzige Stelle zur lokalen KI (ollama): Suche mit RAG, Begleittexte für Angebote und Freigaben, Mail-Bestellungen lesen, Mailvorlagen, Zubehör-Vorschläge ([34](../docs/34-ki-lokal.md)) | Rust; ollama auf eigener KI-VM mit GPU | neu |
| `ppc-spiegel` | lokale Sicherung aller Bestände auf dem PC von Wolfgang, unabhängig von GitHub ([30](../docs/30-lokale-sicherung.md)) | PowerShell | neu |
| `ppc-bank` | Bankdateien: camt.053/054 einlesen, pain.008 und pain.001 erzeugen; bis 2027 Dateiaustausch über George, danach EBICS (O-14, O-87): camt.053/054 abholen, pain.008 (Lastschrift) und pain.001 (Erstattungen) einreichen | Rust | neu |
| `ppc-buerf` | BuErf-Paket je Monat | Rust | neu |
| `ppc-stats` | Statistik aus Logs, ohne Cookies | Rust | neu |
| BuErf-Brücke | Annahme und Prüfung der Pakete neben dem BMD-Server | Rust, eigenes Repository **`PPCBuErf`** (angelegt 6.12.2026, O-26) | optional |
| PostgreSQL | System of Record | Linux | neu |
| Redis | **zum Start entfallen (entschieden O-80)**; Sitzungen, Warenkörbe, Tokens in PostgreSQL | Linux | später bei Bedarf |
| PPC Admin | Verwaltung | Windows, WPF, .NET 10 | neu |
| Zustellseite | Zusteller-ID mit Passkey, Touren, Scan, Übergabe, Passwortsafe (Passkey-PRF), Zeiterfassung mit GPS, Standort alle 5 Minuten bei geöffneter Seite ([09](../docs/09-lieferung.md)) | Browser, Teil von ppc-edge | neu, Vorgabe 7.12.2026 |
| Ticketsystem | Tickets | bestehendes externes Produkt | allgemeine Ticketschnittstelle in beide Richtungen mit HMAC ([11](../docs/11-support-nachverfolgung.md)) |
| `ppc-testclient`, `ppc-test-mcp` | automatische und KI-gestützte Tests | Rust | neu |

### Adressen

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
| `status.ppcshop.online` | sedat → seda auf der externen Status-VM | öffentliche Statusseite ([33](../docs/33-ueberwachung-statusseite.md)) |

Alle Adressen gehören zur selben Domain und sind damit „same-site“: Das Sitzungscookie mit `SameSite=Strict` funktioniert, Formulare auf `www` senden an `konto`. Jede Adresse hat ein eigenes Let's-Encrypt-Zertifikat über DNS-01.

### Netzzonen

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

Rechenzentrum, Cluster, Netz und Sicherung verantwortet PPC selbst (Proxmox-Cluster mit Ceph, mehrfache Absicherung, Starlink als Management-Rückfall, dreifache Sicherung lokal und entfernt). Für den Shop gilt trotzdem das Ausfallmodell aus [40](../docs/40-ausfallmodell-integritaet.md): Ausfälle einzelner Knoten, eines Raums (D1) oder des ganzen Rechenzentrums sind beschrieben und geübt.

Die Edge-VM hat weder Datenbankzugang noch Geheimnisse der Kerndienste außer den eigenen HMAC-Schlüsseln zu ppc-core.

### Entscheidungen

| Nr. | Entscheidung | Begründung |
|---|---|---|
| ADR-01 | Eigenbau statt Shop-Software, Open Source | keine Abhängigkeit; verkauft wird die Dienstleistung |
| ADR-02 | Statische Seiten über sedat und seda | kleinste Angriffsfläche, schnell, billig |
| ADR-03 | APIs und MCP als eigene Dienste **hinter sedat** als einzigem Eingang (O-60, ersetzt den früheren eigenen TLS-Eingang je Dienst) | Vorgabe; ein Eingang mit Limits, Netzfilter und Sperren je Route; Dienste ohne öffentliche Ports |
| ADR-04 | `ppc-edge` als ein Programm mit Modulen; `ppc-payhook` und `ppc-mcp` getrennt | weniger Betriebsaufwand für eine Person; Webhooks und MCP haben andere Angriffsflächen |
| ADR-05 | ppc-core als modularer Monolith; ppc-ledger, ppc-signer und ppc-verify getrennt | einfacher Betrieb, getrennte Rechte am Journal und an den Schlüsseln |
| ADR-06 | PostgreSQL als einzige Datenbank | Open Source, beste Rust-Unterstützung, PITR |
| ADR-07 | Journal über geschützte Datenbankfunktion in derselben Transaktion (O-79, ersetzt Postausgang), Rechte-Trennung, Hash-Kette, hybriden Siegeln, WORM-Kopie und öffentlichen Siegeln | Unveränderbarkeit unabhängig prüfbar ([06](../docs/06-journal.md)) |
| ADR-08 | Kein Redis zum Start; falls später nötig, nur als Cache, nie Quelle der Wahrheit (O-80) | Vorgabe; Valkey gleichwertig |
| ADR-09 | Importmodule und Crawler als Rust-Binaries mit systemd-Timern | kein Python/PHP, einzeln austauschbar |
| ADR-10 | Admin als WPF-App (.NET 10), strikt getrennt über Admin-API und Admin-MCP | Windows Hello und Passkeys; spätere Zusammenführung mit CurdCMS bleibt möglich |
| ADR-11 | Zustellung als **einfache Webseite im Browser** (Vorgabe 7.12.2026; die native Zusteller-Rolle aus O-53 ist aufgehoben) | Handy-Apps später; Standort nur bei geöffneter Seite, Passwortsafe über Passkey-PRF |
| ADR-12 | Alle Mails über M-Con; Texte erzeugt ppc-core | M-Con bleibt unverändert und wiederverwendbar |
| ADR-13 | Zahlungsadapter; Stripe, SEPA über EBICS, EPC-QR | Kosten, kein Anbieter-Lock-in |
| ADR-14 | Hybride Kryptografie im Schlüsselaustausch und in den Siegeln | Belege und Siegel 7 Jahre prüfbar, Schutz vor späterer Entschlüsselung |
| ADR-15 | Keine eigene PKI | Vorgabe; weniger Betrieb, Let's Encrypt und Passkeys decken alles ab |
| ADR-16 | Testuhr und Testdoppel als Teil der Architektur | Fristen und Partner sind sonst nicht prüfbar |
| ADR-17 | Layout-Vertrag statt gemeinsamer Template-Dateien; askama im Shop; Liquid als spätere gemeinsame Template-Sprache für Rust und .NET | Prüfung beim Bauen; Weg zur Zusammenführung mit CurdCMS offen |
| ADR-18 | Rechnungen über Typst-Vorlagen, E-Rechnung ebInterface 6.1 | grafisch gestaltbar, PDF/A, österreichischer Standard |
| ADR-19 | Tickets im externen Ticketsystem | vorhandenes Produkt; keine zweite Ticketverwaltung |
| ADR-21 | Native Kunden-App für iPhone und Android ohne eigene Geschäftslogik und ohne lokale Geschäftsdaten, **auf später verschoben** (7.12.2026) | Vorgabe; Server bleibt einzige Wahrheit |
| ADR-22 | seda bleibt unverändert (0.2.4); fehlende Funktionen werden außerhalb von seda gelöst oder hingenommen | Vorgabe |
| ADR-23 | Alle Prozesse zustandslos, Arbeit über Warteschlangen in PostgreSQL, Einzeldienste mit Leiterwahl über Advisory Locks; 1 bis m Eingänge, 1 bis n Datenspeicher ([27](../docs/27-skalierung-nm.md)) | Vorgabe; waagrecht erweiterbar ohne Zusatzsysteme |
| ADR-24 | Gesamttest in eigenem Repository, nur über öffentliche Wege, vor jedem Rollout ([26](../docs/26-gesamttest.md)) | Vorgabe |
| ADR-25 | Öffentliche Transparenz- und CRA-Seite ohne Anmeldung, Inhalte gemeinfrei; Rechtstexte nur als Verweis ([29](../docs/29-transparenz-cra.md)) | Vorgabe |
| ADR-26 | Kein Teil des Systems hängt allein an GitHub; vollständiger Spiegel auf dem PC von Wolfgang ([30](../docs/30-lokale-sicherung.md)) | Vorgabe |
| ADR-27 | Jede externe Schnittstelle hat einen Simulator; Rauchtest aller Funktionen nach jeder Änderung ([31](../docs/31-schnittstellentests-risiko.md)) | Vorgabe |
| ADR-28 | Routendienst als eigener interner Dienst, nicht in sedat ([28](../docs/28-eingang-sedat-cluster.md)) | kleinste Angriffsfläche am Eingang, austauschbar |
| ADR-29 | Öffentliche Statusseite außerhalb des eigenen Rechenzentrums ([33](../docs/33-ueberwachung-statusseite.md)) | muss gerade dann gehen, wenn der Shop ausfällt |
| ADR-30 | Kryptografie: zuerst immer das Stärkste (hybrid PQC), klassischer Rückfall nur wo eine Gegenstelle es noch nicht kann, jeder Rückfall wird gezählt ([14](../docs/14-sicherheit-pqc.md)) | Vorgabe O-13 |
| ADR-31 | Lokale KI (ollama) ohne Kundendaten an Dritte; KI rechnet keine Preise und handelt nicht selbst ([34](../docs/34-ki-lokal.md)) | Vorgabe; Datenschutz, Nachvollziehbarkeit |
| ADR-32 | Abläufe als Zustandsmodelle im Code, daraus Ablaufansicht, Dokumentation und Tests ([35](../docs/35-verkauf-firmenfunktionen.md)) | Vorgabe SV-19 |
| ADR-33 | Zahlung zweigeteilt: Zahlungs-API in Rust, Plugins je Anbieter in beliebiger Sprache über ein versioniertes lokales Protokoll ([08](../docs/08-zahlung.md)) | mPAY24 nur SOAP; Anbieter austauschbar, ohne den Kern zu ändern |
| ADR-34 | Release-Zyklus nach Fehlerklassen; jedes Update mit Rückfall auf die Vorversion (expand/contract, vorwärtsverträgliches Journal) ([36](../docs/36-release-zyklus-rueckfall.md)) | Vorgabe 7.12.2026 |
| ADR-35 | Zustellung und QR-Seiten nur im Browser, keine Handy-App zum Start ([09](../docs/09-lieferung.md)) | Vorgabe 7.12.2026 |
| ADR-20 | Verworfen: Shopware, Odoo, WooCommerce, Shopify, nopCommerce, MS SQL Server, jede Art von VPN im Shop (das Büro-VPN für den Admin-Fernzugang gehört nicht zum Shop, O-30), eigene PKI, Offline-Zustellseite, CurdCMS-Einbindung, Gastbestellung, CSV-Bestellung per Mail (CSV-Upload in den eigenen Warenkorb ist erlaubt, O-84), Streckengeschäft, Marktplätze, Miete und Leasing | siehe Fassungen 0.2 bis 0.4.1 und Review |

### Programmiersprachen

| Bereich | Sprache |
|---|---|
| alle Server-Dienste, Importe, Crawler, Prüfprogramme, Testclient | Rust |
| M-Con, tannbru (bestehend) | Go |
| Admin-App | C# (.NET 10) |
| Shop-Seiten, Zustellseite, Browser-Tests | HTML, CSS, JavaScript ohne Framework |
| Betrieb, Auslieferung | Shell, PowerShell |
| Templates | askama (Seiten, Mails), Typst (Belege) |

Nicht verwendet: Python, PHP.

### Schnittstellen nach außen

| Partner | Weg | Umsetzung |
|---|---|---|
| Distributoren | HTTPS, SFTP, REST, EDIFACT | ppc-feed-* |
| Preisportale, Mitbewerber | HTTPS (öffentliche Seiten, offizielle Schnittstellen bevorzugt) | ppc-crawl ([07](../docs/07-import-preis.md)) |
| Preisvergleich (Geizhals, idealo, Google Merchant) | Feed-Dateien | ppc-sitegen |
| Stripe | REST-API, Webhook | Plugin `pay-stripe`, ppc-pay, ppc-payhook |
| mPAY24 (später) | SOAP, Benachrichtigung | Plugin `pay-mpay24`, ppc-pay, ppc-payhook |
| Bank (Sparkasse, später weitere) | EBICS 3.0: camt.053/054, pain.001, pain.008 | ppc-bank |
| FinanzOnline / VIES | Webservice / REST | UID Stufe 2, OSS-Meldedaten |
| Paketdienst AT | REST | Etikett, Sendungsverfolgung (O-15) |
| Etikettendrucker | DYMO LabelWriter 5XL am LAN in Pilgersdorf, Windows-Treiber | Admin-App ([09](../docs/09-lieferung.md)) |
| Steuerberatung / BMD | BuErf-Paket | ppc-buerf |
| Ticketsystem | REST (Stub) | ppc-core ([11](../docs/11-support-nachverfolgung.md)) |
| E-Rechnung | PDF/A-3 mit eingebetteter XML per Mail; Peppol über **ecosio** (API); E-Rechnung.gv.at über Peppol | ppc-docgen, ppc-peppol |
| Routendienst | intern, Valhalla | ppc-route |
| Push | APNs, FCM | ppc-edge |
| WhatsApp | WhatsApp-Business-Plattform (Kontobestätigung, später KI-Agent) | ppc-core (O-69) |
| Mailserver | SMTP | M-Con |
| WORM-Speicher | S3-API mit Object Lock | ppc-core, ppc-ledger |
| Let's Encrypt | ACME DNS-01 | sedat, sedat-kern |
| Zeit | NTS | chrony |

## 03 Webseiten und seda

> **Verbindlich (seit 1.0.5):** Verbindlich ist der Preis, den ppc-core in Warenkorb und Kasse berechnet; jede Seite trägt Preisversion und Zeitpunkt. „Ohne JavaScript“ gilt für Katalog, Suche, Warenkorb, Widerruf und Konto-Lesen (Progressive Enhancement); Passkeys, Zahlungsseiten und Zustellseite brauchen JavaScript ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 3 und 9).

### Erzeugung der Seiten

1. **Inhalts- und Rechtsseiten** (Start, Impressum, AGB, Datenschutz, Rücktrittsbelehrung, Ratgeber) liegen als Markdown im Repository PPCShop (`inhalte/`). Jede Änderung ist damit versioniert. Für Rechtstexte ist das zugleich der Nachweis, welche Fassung wann galt ([24](../docs/24-rechtstexte.md)).
2. **Katalogseiten** (Kategorie, Produkt, Paket, Vergleich) erzeugt `ppc-sitegen` aus PostgreSQL. Auslöser:
   - PREIS_VEROEFFENTLICHT
   - Lagerstand oder Lieferprognose über bzw. unter einer Schwelle
   - Produkt- oder Paketänderung
   - Änderung am Layout oder an Pflichtblöcken

   Neu erzeugt werden nur die betroffenen Seiten. ppc-pubd sammelt Änderungen und veröffentlicht höchstens alle 5 Minuten eine neue Generation. So bleiben auch 10.000 Preisänderungen am Tag bei rund 290 Veröffentlichungen.
3. **Feeds** für Preisvergleichsportale, `sitemap.xml` und strukturierte Daten (schema.org) entstehen im selben Lauf ([21](../docs/21-marketing.md)).
4. Jede Veröffentlichung ist eine **Generation**: ein Verzeichnis mit allen Dateien und einem **Manifest**. Das Manifest enthält je Datei Pfad, Größe, SHA-256, Inhaltstyp und vorkomprimierte Varianten. `ppc-signer` signiert es mit Ed25519 und ML-DSA-65.
5. `ppc-sitegen` überträgt die Generation über TLS mit HMAC-signierter Anfrage an `ppc-pubd` auf der Edge-VM. `ppc-pubd` prüft die Signaturen, legt sie unter `gen/<nr>` ab, setzt `current` atomar um und schickt `reload` an den Admin-Socket von seda. Alte Generationen bleiben zum Zurückschalten erhalten.

### Layout-Vertrag

Seiten entstehen an drei Stellen: ppc-sitegen (statisch), ppc-edge (Konto, Kasse) und ppc-docgen (Belege). Damit alle gleich aussehen, gibt es **ein Rahmenlayout** mit festen Platzhaltern:

| Platzhalter | Inhalt |
|---|---|
| `kopf` | Logo, Navigation, Suche, Warenkorb-Symbol, Anmeldung |
| `brotkrumen` | Pfad |
| `inhalt` | eigentlicher Seiteninhalt |
| `pflicht` | Pflichtblöcke der Seite (siehe unten) |
| `fuss` | Impressum, AGB, Datenschutz, Widerruf („Vertrag widerrufen“), Versand, Zahlung, Barrierefreiheit, Siegel |
| `meta` | Titel, Beschreibung, kanonische URL, strukturierte Daten |

Die Templates sind askama (Rust, beim Bauen geprüft). Der Vertrag (Namen, Pflichtblöcke, CSS-Klassen) ist versioniert. Sollen Admin-App und CurdCMS später zusammenwachsen, wird die Template-Sprache auf **Liquid** umgestellt. Liquid gibt es für Rust und für .NET (Fluid, Scriban im Liquid-Modus). Der Vertrag bleibt dabei gleich.

### Pflichtangaben im Produkt-Template

Fehlt ein Pflichtfeld, veröffentlicht `ppc-sitegen` die Seite nicht und meldet das in der Admin-App.

| Block | Inhalt | Grundlage |
|---|---|---|
| Preis | Bruttopreis und Nettopreis; bei Aktion der niedrigste Preis der letzten 30 Tage; Rabatt je Zahlart | PrAG, § 9a PrAG |
| Lieferung | Lieferprognose, Liefergebiet, Versandkosten-Regel; Hinweis auf umweltfreundliche Lieferoptionen (eigene Zustellung mit Elektrofahrzeugen, Sammellieferung), nur mit belegbaren Angaben | § 4 FAGG idF VerbRÄG 2026 |
| Produktsicherheit | Hersteller (Name, Marke, Post- und E-Mail-Adresse), ggf. verantwortliche Person in der EU, Produktkennung, Abbildung, Warnhinweise auf Deutsch | Art 19 GPSR |
| Energie | Energieetikett und Produktdatenblatt bei Monitoren | VO 2017/1369, VO 2019/2013 |
| Ladegerät | Piktogramm mit oder ohne Netzteil, Ladeetikett; Variante ohne Netzteil | RL 2022/2380 |
| Gewährleistung | harmonisierter Hinweis zur gesetzlichen Gewährleistung | RL 2024/825, DVO 2025/1960 |
| Haltbarkeitsgarantie | harmonisiertes Label, wenn der Hersteller eine Garantie gibt | RL 2024/825, DVO 2025/1960 |
| Software und Updates | Update-Zeitraum laut Hersteller; bei eigener Software die eigene Zusage | § 7 VGG |
| Reparierbarkeit und Ersatzteile | Reparaturwert (falls vorhanden), Verfügbarkeit von Ersatzteilen und Reparaturanleitung laut Hersteller; Feld leer → Hinweis „keine Angabe des Herstellers“ | FAGG idF VerbRÄG 2026 (BGBl I 59/2026), RL 2024/825 |
| Kompatibilität | passende und nicht passende Produkte ([07](../docs/07-import-preis.md)) | Plan |
| Batterie und Altgerät | Hinweis auf Rücknahme, Datenlöschung und Entsorgung | EAG-VO, Batterienverordnung |
| Rücktritt | Hinweis, wenn eine Ausnahme gilt | § 18 FAGG |

Umweltaussagen nur mit Nachweis (UWG idF EmpCo-Umsetzung).

### Medien

| Medium | Format | Größe je Artikel (Schätzung) |
|---|---|---|
| Bilder | WebP und AVIF in zwei Größen (Vorschau 400 px, groß 1600 px), Original nur im Archiv | 2 bis 3 MB |
| 3D-Ansicht | GLB (glTF binär), komprimiert; Anzeige mit einem selbst gehosteten Viewer (`<model-viewer>`, Apache 2.0) | 2 bis 8 MB |
| Datenblätter | PDF | 0,5 MB |

Bei 1.000 Artikeln ergibt das **rund 5 bis 12 GB**. Medien ändern sich selten, Seiten oft. Deshalb laufen **zwei getrennte seda-Instanzen** (gleiches Programm, zwei Konfigurationen):

| Prozess | Inhalt | Speicher | Reload |
|---|---|---|---|
| `seda-seiten` | HTML, CSS, JS, Schriften, Feeds | unter 500 MB | bis alle 5 Minuten |
| `seda-medien` | Bilder, 3D, PDFs | 5 bis 12 GB, beim Reload kurzzeitig doppelt | selten, gebündelt |

Ohne Laden bei Bedarf braucht die Edge-VM damit **etwa 32 GB Arbeitsspeicher** (O-18). Beim Reload der Medien wird der Inhalt kurzzeitig doppelt gehalten; Medien werden deshalb gebündelt und selten veröffentlicht.

### seda: unverändert im aktuellen Stand

**Vorgabe (6.12.2026):** seda bleibt so, wie es auf GitHub steht, ohne Laden bei Bedarf und ohne Erweiterungen für den Shop. Geprüft am Stand **0.2.4** (Konfigurationsschema 2, Commit `0a866e1`). Die frühere Liste S-01 bis S-23 entfällt.

#### Was seda 0.2.4 kann und wie der Shop es nutzt

| Eigenschaft von seda 0.2.4 | Nutzung im Shop |
|---|---|
| lädt alle Dateien beim Start oder Reload in den Speicher; Anfragen lesen nie vom Dateisystem | Seiten und Medien kommen vollständig aus dem RAM |
| mehrere Sites mit eigenen Ports in einem Prozess, ein gemeinsamer Reload | **zwei getrennte seda-Instanzen** (zwei systemd-Units, zwei Konfigurationen), damit ein Seiten-Reload alle 5 Minuten nicht jedes Mal die Medien neu lädt |
| Gesamtlimit `limits.max_content_bytes` (frei einstellbar) | Seiten: 512 MiB; Medien: 14 GiB |
| Reload fail-closed über Admin-Socket oder `SIGHUP` | ppc-pubd löst den Reload aus, nachdem es die neue Generation geprüft hat |
| nur Verbindungen von `trust.allowed_peers`, nur private Adressen | nur sedat darf zugreifen |
| MIME-Typ aus der Dateiendung (`mime_guess`), Textformate mit `charset=utf-8` | `.glb`, `.webp`, `.avif`, `.woff2`, `.webmanifest` werden in Woche 7 geprüft; Formate ohne passenden Typ werden nicht verwendet |
| Prometheus-Kennzahlen auf eigenem Loopback-Listener | Überwachung ([16](../docs/16-betrieb.md)) |
| gehärtete systemd-Unit mit Watchdog | übernommen |

#### Was fehlt und wie der Shop damit umgeht

| Fehlt in seda 0.2.4 | Folge | Umgang ohne Änderung an seda |
|---|---|---|
| Keep-Alive zu sedat (jede Antwort schließt die Verbindung) | etwas mehr Last zwischen sedat und seda | bei bis zu 100 Bestellungen pro Tag unkritisch; Messung im Lasttest (Woche 16) |
| `ETag`, `Last-Modified`, `Cache-Control` | ohne Cache-Header laden Browser Dateien bei jedem Aufruf neu | **`Cache-Control` setzt sedat** über `response_headers` je Route (ab sedat 0.2.2): `/assets/` und `medien.ppcshop.online` mit Hash im Dateinamen `max-age=31536000, immutable`, HTML `max-age=60`. ETag und 304 fehlen weiterhin; unkritisch |
| Komprimierung (gzip, Brotli) | HTML, CSS und Feeds 3- bis 5-mal größer | HTML und CSS minimieren; Feeds für Preisportale bleiben unkomprimiert |
| Teilanfragen (`Range`) | große Dateien nur als Ganzes | keine Videos; 3D-Modelle unter 8 MB halten |
| Prüfung eines signierten Manifests | seda prüft keine Hashes | **ppc-pubd** prüft Signatur und Hashes, bevor es eine Generation freischaltet; seda sieht nur geprüfte Verzeichnisse (schreibgeschützt) |
| eigene Antwort-Header (CSP, HSTS, Referrer-Policy, Permissions-Policy) | – | **gelöst in sedat 0.2.1 bis 0.2.4** (`[security_headers]` und `response_headers` je Route, O-47 erledigt). Die CSP wird für den Shop angepasst: `form-action` auf `konto.ppcshop.online` und `kontakt.ppcshop.online`, `img-src` auf `medien.ppcshop.online`. Die dynamischen Dienste setzen ihre Header selbst. |
| Prozent-Kodierung in Pfaden | Pfade mit Umlauten wären nicht erreichbar | ppc-sitegen erzeugt nur Pfade aus `[a-z0-9/._-]` |

**O-47 erledigt (6.12.2026):** sedat setzt seit 0.2.1 HSTS, CSP, Permissions-Policy und Referrer-Policy am Eingang und seit 0.2.2 feste Antwort-Header je Route.

#### Konfiguration (seda 0.2.4, Schema 2)

```toml
# /etc/seda/seiten.toml  (zweite Datei /etc/seda/medien.toml analog, Port 9082, 14 GiB)
schema_version = 2

[sites.seiten]
listen = "127.0.0.1:9081"

[[sites.seiten.roots]]
path = "/"
root = "/srv/ppcshop/seiten/current"   # von ppc-pubd geprüft und umgeschaltet

[limits]
max_content_bytes = 536870912          # 512 MiB

[metrics]
enabled = true
listen = "127.0.0.1:9181"
```

Die genauen Schlüsselnamen werden in Woche 7 gegen `docs/CONFIG.md` von seda abgeglichen.

### JavaScript

JavaScript ist erlaubt, selbst gehostet und ohne Framework. Formulare funktionieren auch ohne JavaScript (Post-Redirect-Get). Verwendet für:
- ALTCHA
- Passkeys (WebAuthn)
- Kundenpreise, Lagerstand, Lieferprognose
- 3D-Ansicht
- Zustellseite
- Komfort im Warenkorb und in der Suche

Die Content-Security-Policy erlaubt nur eigene Skripte, kein Inline-Skript.

### Preise auf statischen Seiten

1. Jede Preisveröffentlichung erzeugt die betroffenen Seiten neu, ausgeliefert binnen 5 bis 10 Minuten.
2. Warenkorb und Kasse rechnen immer neu aus PostgreSQL.
3. Hat sich ein Preis seit dem Seitenaufruf geändert, zeigt die Kasse den neuen Preis vor dem Bestellbutton.
4. Streichpreise nur mit dem 30-Tage-Tiefstpreis aus dem Journal.
5. Angemeldete Firmen sehen ihre Konditionen über `konto.ppcshop.online/api/preise`; ohne JavaScript den Listenpreis.

## 04 Dienste, APIs und MCP

> **Verbindlich (seit 1.0.5):** Sitzungen liegen in PostgreSQL statt Redis (entschieden O-80). Zustandsändernde Aufrufe nur per POST; Links aus Mails öffnen eine Bestätigungsseite. Der Rücksprung von Zahlungsseiten funktioniert ohne Sitzungscookie über ein signiertes Rücksprung-Token ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 9). Idempotenz dauerhaft in PostgreSQL ([40](../docs/40-ausfallmodell-integritaet.md)).

### Eingang über sedat, Bausteine aus `sedat-kern`

Alle öffentlichen Namen, auch die APIs und der MCP-Server, laufen über **sedat als einzigen öffentlichen Eingang** (O-60, [28](../docs/28-eingang-sedat-cluster.md)). sedat beendet TLS, prüft Grenzen und Zeitlimits je Route und verteilt auf die Dienste im internen Netz. Die Dienste (`ppc-edge`, `ppc-payhook`, `ppc-mcp`, tannbru) haben **keine aus dem Internet erreichbaren Ports**. Für die interne TLS-Verbindung und gemeinsame Sicherheitsbausteine binden sie das versionierte Crate **`sedat-kern`** aus dem sedat-Repository ein (kein lokaler Klon, [41](../docs/41-architektur-sicherheit-pruefung.md)):

| Baustein | wo er wirkt |
|---|---|
| TLS 1.3 mit rustls und aws-lc-rs, X25519MLKEM768 bevorzugt, X25519 als Rückfall | öffentlich in sedat; intern zwischen sedat und Diensten über `sedat-kern` |
| ACME DNS-01 mit ARI | sedat für alle öffentlichen Namen; interne Namen unter der eigenen Domain ebenfalls über DNS-01 |
| Grenzen: Verbindungen, Header, Körpergröße, Zeitlimits | je Route in sedat |
| Rate-Limits und IP-Sperren | je IP in sedat; je Konto in ppc-core (PostgreSQL) |
| Audit-Log als JSONL, Prometheus-Werte | sedat und jeder Dienst |
| Landlock, seccomp, Rechteabgabe | jeder Dienst |
| Selbsttest (`tls_pq_kx` u. a.) | sedat und jeder Dienst beim Start |

Eine Sicherheitskorrektur in sedat oder `sedat-kern` kommt mit einem Versionssprung in alle Dienste (Abgleich in jedem Release, Test SEC-06).

### Muster jedes Dienstes hinter sedat

1. Hört nur im internen Netz, TLS über `sedat-kern`, eigene Limits zusätzlich zu denen von sedat.
2. Strenge Prüfung von Origin und Referer bei Formularen, Rate-Limit je Konto, ALTCHA bei Formularen, die Bots anziehen.
3. Feste Schemata für alle Felder, unbekannte Felder werden abgelehnt.
4. Aufruf von ppc-core über TLS 1.3 (PQC) mit **HMAC-signierter Anfrage** (Schlüssel je Dienst, Zeitstempel, Nonce, Idempotenz-Schlüssel), nach dem Muster der M-Con-API. Die Dienste halten keine Geschäftsdaten.
5. Seiten mit Daten (Konto, Warenkorb, Kasse, Bestätigung) rendert ppc-edge serverseitig mit askama im Rahmenlayout ([03](../docs/03-webseiten-seda.md)).
6. Jeder Ablauf hat einen definierten Abbruch, eine Zeitgrenze und einen Fehlerfall mit ordnungsgemäßem Abschluss ([47](../docs/47-ablaeufe-rueckfaelle.md)).

![Weg einer Bestellung](../diagramme/02_anfragefluss.png)

### ppc-edge: Module und Endpunkte

Alle unter `konto.ppcshop.online`.

| Modul | Pfad | Zweck |
|---|---|---|
| konto | `POST /registrieren` | Konto anlegen, E-Mail bestätigen, Passkey oder zweiten Faktor einrichten (Pflicht) |
| | `POST /anmelden`, `/anmelden/passkey`, `/mfa` | Passkey, oder Passwort + TOTP |
| | `GET /konto` und Unterseiten | Kundenakte ([20](../docs/20-kundenkonto.md)) |
| | `/konto/benutzer` | Firmenbenutzer und Rollen |
| | `/konto/alarme`, `/konto/newsletter` | Alarme und Newsletter verwalten, sperren, löschen |
| | `POST /konto/auskunft`, `/konto/loeschen` | DSGVO |
| widerruf | `GET /widerruf`, `POST /widerruf` | **„Vertrag widerrufen“ ohne Anmeldung**: Name, Bestell- oder Vertragsnummer, E-Mail für die Bestätigung; Absenden mit „Widerruf bestätigen“; sofortige Eingangsbestätigung per Mail (§ 13a FAGG). Angemeldete Kunden sehen das Formular vorausgefüllt. |
| shop | `GET /api/preise`, `/api/lager`, `/api/prognose` | Kundenpreise, Lagerstand, Lieferprognose |
| | `GET /suche` | Volltextsuche und Filter, serverseitig gerendert; dazu die KI-Antwort aus `ppc-ki`, sobald fertig ([34](../docs/34-ki-lokal.md)) |
| | `POST /warenkorb` | hinzufügen, ändern, entfernen; Varianten; Pakete |
| | `GET /warenkorb/{token}` | vom MCP vorbereiteten Warenkorb übernehmen |
| | `GET /kasse`, `POST /kasse/bestellen` | Kasse und „Zahlungspflichtig bestellen“ |
| | `POST /angebot` | Angebotsanfrage |
| | `POST /rueckgabe` | Rückgabe anmelden |
| | `GET /sendung/{id}` | Zeitleiste von Auftrag und Sendung |
| | `POST /kompatibel` | Kompatibilitätsprüfung |
| alarme | `POST /alarm`, `POST /newsletter` | Anmeldung mit Double-Opt-in ([21](../docs/21-marketing.md)) |
| | `GET /bestaetigen/{token}` | Bestätigungslink |
| zustellung | `/zustellung/*` | Zustell-API für die Zustellseite im Browser (Passkey-Sitzung) |
| | `GET /q/{token}`, `POST /q/{token}` | Signierseite für den Empfänger (QR-Code, [09](../docs/09-lieferung.md)) |

### ppc-payhook

Eigener Prozess unter `pay.ppcshop.online`. Nimmt nur Webhooks von Stripe an, prüft die Signatur und fragt den Status bei Stripe nach, bevor ppc-core eine Zahlung verbucht. Rate-Limit, Größenlimit, keine weiteren Pfade.

### Sitzungen und Anmeldung

| Thema | Umsetzung |
|---|---|
| Sitzung | Zufalls-ID 256 Bit, Cookie `__Host-ppc`, Secure, HttpOnly, SameSite=Strict, nur auf `konto.ppcshop.online`; Inhalt in PostgreSQL (`kurz.sitzung`); 30 min Leerlauf, max. 12 h |
| CSRF | SameSite=Strict, Origin-Prüfung, Token in Formularen |
| Anmeldung | **Passkey bevorzugt**; alternativ Passwort (Argon2id, Abgleich mit Liste geleakter Passwörter) plus TOTP; zehn Wiederherstellungscodes |
| Kontosperre | steigende Wartezeit je Konto und je IP; Mail an Kunden |
| Cookies | nur das Sitzungscookie nach Anmeldung. Es ist technisch notwendig und braucht keine Einwilligung (§ 165 Abs 3 TKG 2021). Der Hinweis darauf steht bei jeder Anmeldung. Kein Banner. |
| Direktkunden | ohne Online-Konto; Bestellungen legt PPC in der Admin-App an |

### Kasse im Detail

1. **Kundenart und Adresse** bestimmen Steuer, Lieferarten und Zahlarten nach der Regeltabelle in [01](../docs/01-anforderungen.md).
2. **UID-Prüfung Stufe 2** über FinanzOnline (Rückfall VIES) bei Firmen. Ergebnis mit Zeitpunkt und Abfrage-ID gespeichert.
3. **Wohnsitzland** bei Privatkunden mit Abo oder Hosting (OSS-Nachweis, [12](../docs/12-buchfuehrung-bmd.md)).
4. **Zahlarten mit Rabatt**: Jede Zahlart zeigt ihren Rabatt für genau diesen Warenkorb (je Artikel, Artikelgruppe und Kunde, [08](../docs/08-zahlung.md)).
5. **Lieferprognose** je Position und für den ganzen Warenkorb.
6. **Pflichtinformationen** vollständig vor dem Button: § 4 FAGG, Gewährleistungs-Hinweis, Rücktrittsrecht bzw. Ausnahme, bei Dienstleistungen und Abos der Wunsch auf Beginn vor Ablauf der Rücktrittsfrist ([19](../docs/19-abos-hosting.md)).
7. **Preisprüfung**: Weicht ein Preis vom Seitenpreis ab, bestätigt der Kunde den Unterschied.
8. **Bestellen** erzeugt in **einer Transaktion von ppc-core**:
   - Auftrag (und bei Abo/Hosting den Vertrag)
   - Belegnummer
   - Ereignis VERKAUF über `journal.buchen()` in derselben Transaktion ([06](../docs/06-journal.md))
   - Zahlungsauftrag

   ppc-edge zeigt die Bestätigung erst, wenn ppc-ledger den Antrag quittiert hat (Ziel unter 1 Sekunde). Bleibt die Quittung aus, sieht der Kunde „Bestellung eingegangen, Bestätigung folgt per Mail“. Die Bestellung ist trotzdem sicher gespeichert.
9. **Bestätigung** über M-Con: PDF/A mit Bestelldaten, AGB, Rücktrittsbelehrung und Muster-Formular. Der Hash der .eml geht ins Journal.

### MCP-Server `ppc-mcp`

Eigener Prozess unter `mcp.ppcshop.online`, Streamable HTTP, **ohne Anmeldung**. Jede Antwort trägt Quelle und Zeitpunkt.

| Werkzeug | Inhalt |
|---|---|
| `produkt_suchen` | Treffer mit Brutto- und Nettopreis, Lieferprognose, Link |
| `produkt_details` | technische Daten und alle Pflichtangaben wie auf der Seite |
| `vergleichen` | bis zu vier Produkte nebeneinander |
| `paket_details` | Bestandteile und Preis eines Pakets |
| `kompatibilitaet_pruefen` | passt Produkt A zu Produkt B bzw. zu einer Konfiguration |
| `liefergebiet_pruefen` | PLZ: Zustellung, Paket oder nur Abholung |
| `lieferprognose` | voraussichtlicher Liefertermin für Produkt und Menge |
| `warenkorb_vorbereiten` | legt einen Warenkorb an und liefert einen Link `konto.ppcshop.online/warenkorb/{token}` (gültig 7 Tage). **Gekauft wird nur im Shop** mit allen Pflichtinformationen und dem Bestellbutton. |
| `ticket_uebergeben` | **Stub** für die Übergabe an das Ticketsystem; antwortet vorerst mit dem Kontaktweg ([11](../docs/11-support-nachverfolgung.md)) |

Regeln:
1. Keine Personendaten, keine Bestellungen, kein Bestellstatus über den öffentlichen MCP.
2. Rate-Limits je IP; große Antworten werden seitenweise geliefert.
3. **Später:** Bestellschnittstelle für Firmenkunden über einen **eigenen, signierten MCP-Zugang** (Anfrage mit Firmenschlüssel signiert, Freigabe je Firma). Nicht Teil von Start 1 und 2 (O-31).
4. Testwerkzeuge gibt es nur in `ppc-test-mcp` auf Staging.

## 05 PostgreSQL

### Warum PostgreSQL

Begründung siehe Fassung 0.4 (Archiv). Kurz: Open Source ohne Grenzen, ausgereifte Rust-Treiber (gewählt: **`tokio-postgres`** mit `deadpool-postgres` als Verbindungspool und `refinery` für Migrationen, O-12; Abfragen werden in Tests gegen das echte Schema geprüft), eingebaute Wiederherstellung auf jeden Zeitpunkt, bewährter Journal-Schutz über Rechte und Trigger. Die Integrität des Journals ist zusätzlich **unabhängig vom Datenbankprodukt** prüfbar ([06](../docs/06-journal.md)).

### Version und Betrieb

- Aktuelle Hauptversion aus den offiziellen Paketquellen (PGDG), zum Start **PostgreSQL 18**. Hauptversionswechsel einmal jährlich nach Test auf Staging; die Rechte- und Funktionsblöcke aus [06](../docs/06-journal.md) (bisher auf 16 geprüft) werden dabei jedes Mal neu getestet.
- Verbindung nur aus der App-VM. **TLS 1.3 mit X25519MLKEM768** (OpenSSL 3.5; in PostgreSQL 18 über den Parameter `ssl_groups`, z. B. `X25519MLKEM768:X25519`, Prüfung des ausgehandelten Verfahrens in Modulwoche 1), Serverzertifikat von Let's Encrypt für einen internen Namen unter der eigenen Domain (DNS-01). Anmeldung mit `scram-sha-256`, Passwort je Dienst als systemd-Credential. Kein VPN, keine eigene PKI.
- Sicherung: kontinuierliche WAL-Archivierung (z. B. pgBackRest), tägliche Vollsicherung, vierteljährlicher Wiederherstellungstest mit `ppc-verify`. Ablageorte und Redundanz stellt das Rechenzentrum ([16](../docs/16-betrieb.md)).
- Erweiterungen: aus dem Kern `pgcrypto`, `pg_stat_statements`, `pg_trgm`; dazu `vector` (pgvector, PGDG-Paket) für die KI-Suche.

### Schemas und Rollen

![Schemas und Rollen](../diagramme/05_datenmodell.png)

| Schema | Inhalt | Schreibrecht |
|---|---|---|
| `katalog` | Produkte, Merkmale, Kategorien, Artikelgruppen, Pflichtangaben, Medienverweise, **Pakete und Stücklisten**, **Kompatibilitätsregeln**, Zuordnung zu Händlerartikeln | ppc_core |
| `einkauf` | Lieferanten, Feeds, Läufe, Staging, Angebote, Lieferantenbestellungen, **Lieferzeit-Historie**, **Reklamationen beim Lieferanten** | ppc_core, ppc_feed |
| `markt` | **Marktpreise** (Quelle, Artikel, Preis, Versand, Zeitpunkt, URL), Crawl-Läufe | ppc_crawl |
| `preis` | Regeln, Kundenkonditionen, **Zahlart-Rabatte je Artikel, Artikelgruppe und Kunde**, **Staffelpreise ab 11 Stück**, Vorschläge, aktueller Preis (abgeleitet) | ppc_core |
| `kunde` | Personendaten, Konten, **Firmen und Firmenbenutzer mit Rollen**, Passkeys, MFA, Adressen, UID-Prüfungen, **Wohnsitznachweise (OSS)**, **SEPA-Mandate**, **Sperren**, Einwilligungen | ppc_core |
| `marketing` | **Newsletter- und Alarm-Anmeldungen mit Opt-in-Nachweis**, Versandprotokoll, **Gutscheine und Aktionscodes**, **Bewertungen** ([35](../docs/35-verkauf-firmenfunktionen.md)) | ppc_core |
| `lager` | **Läger, Lagerorte, externe Lagerorte (Distributoren), Bestand je Ort, Reservierungen, Umlagerungen** | ppc_core, ppc_feed |
| `liste` | **Merk- und Bestelllisten** mit virtueller Nummer `<Kundennummer>-L-<n>`, **Budgets** je Mitarbeiter bzw. Firma und Monat | ppc_core |
| `ki` | Einbettungen (**pgvector**), Index-Stände, Prüfsatz-Ergebnisse; keine Kundendaten ([34](../docs/34-ki-lokal.md)) | ppc_ki |
| `auftrag` | Aufträge, Positionen, Angebote, Zahlungen, **Mahnungen**, Rückgaben, Touren, Packstücke, Sendungen, **Übergabenachweise** | ppc_core |
| `vertrag` | **Abo-, Hosting- und Colocation-Verträge**, Positionen, Laufzeiten, Abrechnungsplan, Nutzungswerte, Leistungssperren ([19](../docs/19-abos-hosting.md)) | ppc_core |
| `anlage` | **Hosting-Hardware von PPC und Colocation-Geräte der Kunden** (Seriennummer, Zugang, Standort, Vertrag) | ppc_core |
| `steuer` | **Steuersätze je Land mit Gültigkeit**, Leistungsort-Regeln, OSS-Schwellenwert | ppc_core |
| `ticket` | Verknüpfung Kunde, Bestellung, Gerät ↔ Ticket im Ticketsystem | ppc_core |
| `aufgabe` | **Offene Punkte für Admin-Entscheidungen** mit Typ, Bezug, Frist, Priorität, Ticket, Status (neu 1.0.18, [48](../docs/48-admin-aufgaben-lager-lieferanten.md)) | ppc_core |
| `beleg` | Dokumente mit Hash und Archivschlüssel, Nummernkreise, **Vorlagen-Versionen** | ppc_core |
| ~~`postausgang`~~ | entfällt (O-79): Journal über `journal.buchen()`, ppc_core nur EXECUTE | – |
| `journal` | Ereignisse, Siegel, Exporte, Admin-Aktionen | **nur ppc_ledger** (INSERT) |
| `sicht` | Bestand, offene Posten, Kundenguthaben, Ertrag je Einheit, Gewährleistungsfristen, **Geräteakte je Kunde**, **Umsatz je Land (OSS)** (materialisiert, neu aufbaubar) | ppc_core |

Rollen:
- **`ppc_core`, `ppc_feed`, `ppc_crawl`, `ppc_ledger`:** je Dienst eine eigene Login-Rolle mit den nötigen Rechten.
- **`ppc_verify`:** nur lesen.
- **`ppc_migrate`:** Eigentümer der Schemas, im Alltag gesperrt (`NOLOGIN`). Jede Migration entsperrt die Rolle befristet und wird als ADMIN_AKTION ins Journal geschrieben.

**Belegnummern:** Rechnungsnummern kommen aus einer Zählertabelle mit `SELECT … FOR UPDATE`, in derselben Transaktion wie der Ereignisantrag.

**Volltextsuche und Filter:** `tsvector` mit deutscher Konfiguration über Titel, Hersteller und Merkmale. Filter über Merkmale (`jsonb` mit GIN-Index). Ergebnisse rendert ppc-edge serverseitig. Die Suche wird später stark erweitert, das Schema hält dafür Merkmalsdefinitionen je Kategorie bereit.

### Kurzlebige Daten (ohne Redis)

**Entschieden 7.12.2026 (O-80): zum Start ohne Redis.** Alles, was früher in Redis lag, liegt in PostgreSQL im Schema `kurz` ([41](../docs/41-architektur-sicherheit-pruefung.md)). Idempotenz steht dauerhaft als UNIQUE-Bedingung in PostgreSQL ([40](../docs/40-ausfallmodell-integritaet.md)), nicht in einem Zwischenspeicher. Redis oder Valkey kommen nur dazu, wenn Messungen es verlangen, und dann nur als Cache, nie als Quelle der Wahrheit.

**Erweiterungen (1.0.5):** `pg_trgm` (Volltext, Kap. 34) und `vector` (pgvector, RAG) werden in der ersten Migration im Schema `suche` angelegt; Eigentümer ist die Rolle `ppc_migration`, ppc-core und ppc-ki haben nur Leserechte auf `suche`, ppc-ki zusätzlich Schreibrecht auf die Tabelle der Einbettungen.

| Tabelle in `kurz` | Inhalt | Lebensdauer | Art |
|---|---|---|---|
| `sitzung` | Sitzung (Kunde, Rolle, CSRF-Token) | Ende nach Abschiedssignal + 2 min oder 1 h ohne Lebenszeichen, max. 12 h (O-98, [47](../docs/47-ablaeufe-rueckfaelle.md) A-03) | `UNLOGGED` (geht beim Wechsel auf den Bereitschaftsknoten verloren; Kunden melden sich neu an) |
| `warenkorb` | Warenkorb der Sitzung, auch per CSV hochgeladen; MCP- und Mail-Entwürfe liegen als Bestellliste „Entwurf“ im Schema `liste` | wird mit der Sitzung gelöscht (1.0.16) | normal (repliziert) |
| `preis_cache` | berechneter Preis je Artikel und Kondition | bis zur nächsten Preisveröffentlichung | `UNLOGGED` |
| `altcha` | verbrauchte ALTCHA-Aufgaben (gemeinsam für tannbru und ppc-edge) | bis Ablauf | `UNLOGGED` |
| `uebergabecode` | Einmal-Code der Signierseite für den Empfänger | 15 Minuten, einmalig | normal |
| `sperre` | Sperre gegen parallele Läufe (zusätzlich Advisory Locks) | Laufzeit | normal |

Rate-Limits je IP und je Route macht sedat ([28](../docs/28-eingang-sedat-cluster.md)); Rate-Limits je Konto (Anmeldung, Bestellgrenze) zählt ppc-core in PostgreSQL. Ein Aufräumlauf löscht abgelaufene Zeilen jede Minute.

## 06 Unveränderliches Transaktionsjournal

### Anforderung

Zu jeder Transaktion eines Produkts werden gespeichert:
- die **Chargennummer** oder ersatzweise **Eingangsdatum und Uhrzeit** und **Lieferant**
- das Ergebnis der **Wareneingangskontrolle** mit Datum, Uhrzeit, Kontrolleur und Anmerkung
- alle zugehörigen Kosten, der Verkaufserlös, die Spesen und die Rabatte

Die Speicherung ist chronologisch und exakt. Die Anwendung hat keine Möglichkeit, diese Werte zu ändern (§ 131 BAO, § 190 UGB).

### Inhalt eines Ereignisses

| Feld | Inhalt |
|---|---|
| `seq` | lückenlos fortlaufend, von ppc-ledger unter Sperre vergeben |
| `event_id` | UUID |
| `recorded_at` | Serverzeit UTC (NTS-synchronisiert) |
| `business_date` | fachliches Datum |
| `device_time` | Uhrzeit des erfassenden Geräts (z. B. Zustellseite), nur zur Plausibilität; maßgeblich ist die Serverzeit |
| `event_type` | Art (siehe unten) |
| `actor`, `device_id` | Person oder System, Gerät |
| `vorgang_id` | Klammer über einen Geschäftsfall |
| `lot_id`, `unit_id` | Chargennummer des Herstellers bzw. Lieferanten; fehlt sie, eine Ersatzcharge aus **Lieferant + Eingangszeitpunkt (Datum und Uhrzeit, sekundengenau) + Lieferschein**; dazu die Seriennummer |
| `payload` | kanonisches JSON (RFC 8785), Beträge in Cent als Ganzzahl, jeder Kosten- und Rabattbestandteil einzeln |
| `refs_event_id` | Original bei Storno und Korrektur |
| `doc_sha256` | Hashes der zugehörigen Belege |
| `prev_hash`, `hash` | Verkettung |

### Ereignistypen

| Bereich | Ereignisse |
|---|---|
| Ware | WARENEINGANG, EINGANGSKONTROLLE, SCHADEN_ENTSCHEIDUNG, KOSTEN_ZUGEORDNET, PREIS_VEROEFFENTLICHT, ANGEBOT_ERSTELLT, VERKAUF, UEBERGABE, ABGESTELLT, PAKET_VERSANDT |
| Kunde | KUNDE_ANGELEGT, BESTELLFREIGABE_ANGEFORDERT, BESTELLFREIGABE_ERTEILT, BESTELLFREIGABE_ABGELEHNT, KUNDE_GELOESCHT (ohne Personendaten) |
| Zustellung | ZUSTELLUNG_STORNIERT, PAKET_ZURUECKGEGEBEN, ABHOLUNG_DURCH_KUNDE |
| Belege und Zahlung | RECHNUNG_ERSTELLT, ERECHNUNG_UEBERMITTELT, ERECHNUNG_ZUGESTELLT, ERECHNUNG_ABGELEHNT, EINGANGSRECHNUNG_EMPFANGEN, ZAHLUNG_EINGEGANGEN, ZAHLUNGSGEBUEHR, LASTSCHRIFT_EINGEREICHT, RUECKLASTSCHRIFT, RUECKBUCHUNG_KARTE, MAHNUNG_ERSTELLT, KUNDE_GESPERRT, KUNDE_ENTSPERRT |
| Verträge | VERTRAG_BEGONNEN, VERTRAG_GEAENDERT, VERTRAG_VERLAENGERT, VERTRAG_GEKUENDIGT, VERTRAG_BEENDET, LEISTUNG_GESPERRT, LEISTUNG_ENTSPERRT, ANLAGE_ZUGANG, ANLAGE_ABGANG, MANDAT_ERTEILT, MANDAT_WIDERRUFEN |
| Rückgabe | RUECKTRITT_ERKLAERT, RUECKNAHME, ENTSORGUNG, DATENLOESCHUNG, GUTSCHRIFT_ERSTELLT, GUTHABEN_ZUGANG, GUTHABEN_VERWENDUNG, GUTHABEN_AUSZAHLUNG, ERSTATTUNGSWEG_VEREINBART, RUECKSENDUNG_LIEFERANT, LIEFERANTENGUTSCHRIFT |
| Steuer | OSS_SCHWELLE_ERREICHT, OSS_MELDEDATEN_ERSTELLT |
| Verkauf (0.5.5) | KONTO_BESTAETIGT (Weg ADMIN, WHATSAPP, KI_ANRUF, UID), ANGEBOT_ANGEFRAGT, ANGEBOT_ANGENOMMEN, ANGEBOT_ABGELAUFEN, FIRMENFREIGABE_ANGEFORDERT, FIRMENFREIGABE_ERTEILT, FIRMENFREIGABE_ABGELEHNT, GUTSCHEIN_AUSGEGEBEN, GUTSCHEIN_EINGELOEST, AKTIONSCODE_ANGELEGT, BEWERTUNG_ABGEGEBEN, BEWERTUNG_ENTFERNT, UMLAGERUNG |
| Neu in 1.0.2 | ZUSTELLREGEL_GEAENDERT, ZUSTELLAUFPREIS (Fahrzeit, Freigrenze, Betrag), BERICHT_ERSTELLT (Anlagenverzeichnis; Prüfung über getrenntes signiertes Manifest, [42](../docs/42-geschaeftsregeln-ablaeufe.md)), GERAET_ERFASST_DURCH_KUNDE, GERAET_GEAENDERT, GERAET_AUSGEMUSTERT, WARTUNGSVERTRAG_ERFASST, NACHBESTELL_CODE_ERSTELLT, NACHBESTELL_CODE_GESPERRT, UMLAGERUNG_START, UMLAGERUNG_EINGANG, INVENTUR_DIFFERENZ, ABWERTUNG, RELEASE_INSTALLIERT, RELEASE_ZURUECKGENOMMEN (Version, Grund) |
| Neu in 1.0.14 (Abläufe, [47](../docs/47-ablaeufe-rueckfaelle.md)) | BESTELLUNG_EINGEGANGEN, AUFTRAG_ANGENOMMEN, BESTELLUNG_ZURUECKGEZOGEN, BESTELLUNG_ERLOSCHEN (Grund), BESTELLUNG_ABGELEHNT, STORNO_ANGEFRAGT, BESTELLUNG_STORNIERT, ZAHLUNG_ABGELAUFEN, ZAHLUNG_ABGELEHNT, ZAHLUNG_ABWEICHUNG, ERSTATTUNG_AUSGEFUEHRT, PAKET_ZUGESTELLT, KONTO_BESTAETIGUNG_ENTZOGEN, KUENDIGUNG_ZURUECKGENOMMEN, FORDERUNG_ABGESCHRIEBEN, BESTAND_KORRIGIERT, FREIGABERECHT_GEAENDERT |
| Neu in 1.0.15 (Sofortannahme, O-92) | KUNDENREGEL_GEAENDERT (Merkmal Sofortannahme gesetzt oder entfernt, Admin-Stufe 3) |
| Neu in 1.0.18 ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)) | AUFGABE_ANGELEGT, AUFGABE_ABGESCHLOSSEN, LIEFERANTENKATEGORIE_GEAENDERT, LAGERREGEL_GEAENDERT, LIEFERANTENBESTELLUNG_ABGELEHNT, LIEFERANT_GEWECHSELT, AUFTRAGSZEILE_NICHT_LIEFERBAR |
| Einwilligungen | EINWILLIGUNG_ERTEILT, EINWILLIGUNG_WIDERRUFEN (Newsletter, Alarme, Abstellgenehmigung) |
| Allgemein | STORNO, KORREKTUR, BELEG_ERFASST, MAIL_ZUGESTELLT (Hash der .eml), ADMIN_AKTION (mit Passkey-Bestätigung), EXPORT_BUERF, BUERF_QUITTUNG, INVENTUR, SIEGEL, SIEGEL_VEROEFFENTLICHT |

**Vorwärtsverträglichkeit (1.0.2):** Jedes Ereignis trägt eine Schema-Version. Jede Programmversion liest unbekannte, neuere Ereignistypen und Felder, prüft sie in der Hash-Kette mit und lässt sie unverändert; nur so ist der Rückfall auf die Vorversion ohne Bruch möglich ([36](../docs/36-release-zyklus-rueckfall.md)).

Jede Einheit mit Seriennummer hat ihre eigene `unit_id`. Kosten werden nicht gemittelt, sondern der konkreten Einheit zugeordnet. Damit ist für jede Einheit nachvollziehbar:
- was sie gekostet hat und wofür sie verkauft wurde
- welche Spesen und Rabatte angefallen sind
- was am Ende verdient wurde
- von welchem Lieferanten sie stammt

Das Letzte ist auch für die Produkthaftung wichtig: Der Händler haftet, wenn er den Lieferanten nicht nennen kann.

### Schreibweg: geschützte Datenbankfunktion

**Entschieden 7.12.2026 (O-79, Wolfgang Preier; ersetzt E-01 A):** ppc-core schreibt das Journal-Ereignis **in derselben Transaktion** wie den Geschäftsvorgang, über die geschützte Funktion `journal.buchen(antrag)`:

1. Eigentümer der Funktion und der Journaltabellen ist die Rolle `ppc_ledger` (`SECURITY DEFINER`, fester `search_path`). `ppc_core` hat nur `EXECUTE`, kein `INSERT`, `UPDATE` oder `DELETE`. Die Rechtetrennung bleibt erhalten.
2. Die Funktion prüft Typ und Schema-Version, vergibt `seq` unter Sperre (`pg_advisory_xact_lock`), rechnet den Hash nach dem Hash-Vertrag ([40](../docs/40-ausfallmodell-integritaet.md)) und schreibt das Ereignis.
3. Scheitert das Journal, scheitert der ganze Vorgang. Einen Zustand „Vorgang gespeichert, Journal fehlt“ gibt es nicht; der frühere Postausgang (`postausgang.antrag`) und die synchrone Quittung entfallen.
4. Eindeutigkeit über die Antrags-UUID; eine Wiederholung derselben Anfrage erzeugt kein zweites Ereignis.
5. Der Dienst `ppc-ledger` schreibt keine Ereignisse mehr. Er siegelt, legt im WORM-Speicher ab und bildet die Merkle-Bäume. `ppc-verify` prüft weiter Kette, Siegel und Sichten.

### Technische Absicherung

![Schutz des Journals](../diagramme/06_journal_integritaet.png)

**Ebene 1: Rechte und Trigger in PostgreSQL.**

```sql
-- Einrichtung läuft selbst als protokollierte Migration
SET ppc.migration = 'aktiv';

CREATE ROLE ppc_migrate NOLOGIN;            -- Eigentümer, im Alltag gesperrt
CREATE ROLE ppc_ledger  LOGIN;              -- einziger Schreiber
CREATE ROLE ppc_core    LOGIN;
CREATE ROLE ppc_verify  LOGIN;

CREATE SCHEMA journal AUTHORIZATION ppc_migrate;
CREATE SCHEMA schutz  AUTHORIZATION ppc_migrate;   -- Schutzfunktionen getrennt vom Journal

CREATE TABLE journal.ereignis (
    seq            bigint      PRIMARY KEY,
    event_id       uuid        NOT NULL UNIQUE,
    recorded_at    timestamptz NOT NULL,
    business_date  date        NOT NULL,
    device_time    timestamptz,
    event_type     text        NOT NULL,
    actor          text        NOT NULL,
    device_id      text,
    vorgang_id     uuid,
    lot_id         text,
    unit_id        text,
    payload        jsonb       NOT NULL,
    payload_kanon  bytea       NOT NULL,     -- exakt die gehashten Bytes (RFC 8785)
    refs_event_id  uuid,
    doc_sha256     bytea[],
    prev_hash      bytea       NOT NULL,
    hash           bytea       NOT NULL
);
ALTER TABLE journal.ereignis OWNER TO ppc_migrate;
REVOKE ALL ON SCHEMA journal, schutz FROM PUBLIC;
REVOKE ALL ON journal.ereignis FROM PUBLIC;
GRANT USAGE ON SCHEMA journal TO ppc_ledger, ppc_core, ppc_verify;
GRANT INSERT, SELECT ON journal.ereignis TO ppc_ledger;
GRANT SELECT ON journal.ereignis TO ppc_core, ppc_verify;

-- Zeilen: kein UPDATE, DELETE, TRUNCATE – auch nicht als Superuser, solange der Trigger aktiv ist
CREATE FUNCTION schutz.unveraenderlich() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'Journal ist unveränderlich (% auf %)', TG_OP, TG_TABLE_NAME;
END $$;
CREATE TRIGGER kein_update BEFORE UPDATE OR DELETE ON journal.ereignis
  FOR EACH ROW EXECUTE FUNCTION schutz.unveraenderlich();
CREATE TRIGGER kein_truncate BEFORE TRUNCATE ON journal.ereignis
  FOR EACH STATEMENT EXECUTE FUNCTION schutz.unveraenderlich();

-- Struktur: ALTER/CREATE in journal und schutz nur während einer protokollierten Migration
CREATE FUNCTION schutz.ddl_sperre() RETURNS event_trigger
LANGUAGE plpgsql AS $$
DECLARE r record;
BEGIN
  FOR r IN SELECT * FROM pg_event_trigger_ddl_commands() LOOP
    IF r.schema_name IN ('journal', 'schutz')
       AND current_setting('ppc.migration', true) IS DISTINCT FROM 'aktiv' THEN
      RAISE EXCEPTION 'DDL auf % nur in protokollierter Migration', r.schema_name;
    END IF;
  END LOOP;
END $$;

-- Löschen: DROP von Tabellen, Funktionen oder ganzen Schemas journal/schutz blockieren
CREATE FUNCTION schutz.drop_sperre() RETURNS event_trigger
LANGUAGE plpgsql AS $$
DECLARE r record;
BEGIN
  FOR r IN SELECT * FROM pg_event_trigger_dropped_objects() LOOP
    IF (r.schema_name IN ('journal', 'schutz')
        OR (r.object_type = 'schema' AND r.object_identity IN ('journal', 'schutz')))
       AND current_setting('ppc.migration', true) IS DISTINCT FROM 'aktiv' THEN
      RAISE EXCEPTION 'DROP auf % nur in protokollierter Migration', r.object_identity;
    END IF;
  END LOOP;
END $$;

CREATE EVENT TRIGGER journal_ddl  ON ddl_command_end EXECUTE FUNCTION schutz.ddl_sperre();
CREATE EVENT TRIGGER journal_drop ON sql_drop        EXECUTE FUNCTION schutz.drop_sperre();

RESET ppc.migration;
```

Dasselbe gilt für `journal.siegel`, `journal.export` und `journal.admin_aktion`. Der Block wurde auf PostgreSQL 16 geprüft:
- INSERT durch `ppc_ledger` gelingt.
- UPDATE und DELETE durch `ppc_ledger` sowie INSERT durch `ppc_core` scheitern am fehlenden Recht.
- UPDATE, DELETE und TRUNCATE scheitern auch als Superuser am Trigger.
- ALTER, DROP TABLE, DROP SCHEMA journal und DROP der Schutzfunktionen ohne Migrationskennzeichen scheitern an den Event-Triggern.

Nicht verhindern lässt sich, dass ein Superuser die Trigger abschaltet oder das Schema `schutz` samt Event-Triggern entfernt. Im Test gelang `DROP SCHEMA schutz CASCADE` als Superuser. Solche Eingriffe erkennt Ebene 3 (siehe „Grenzen“). Deshalb wird der Superuser-Zugang im Alltag nicht verwendet.

**Ebene 2: Hash-Kette.** Jedes Ereignis speichert den Hash seines Vorgängers. Der eigene Hash ist SHA-256 über den Vorgänger-Hash und die kanonischen Bytes des Inhalts. ppc-ledger vergibt `seq` unter Sperre in einer Transaktion: keine Lücken, keine Verzweigungen.

**Ebene 3: Siegel und externe Ablage.** Täglich und bei jedem Monatsexport entsteht ein Siegel. Es enthält:
- den Ereignisbereich und den letzten Hash
- den Zeitpunkt
- zwei Signaturen: Ed25519 und ML-DSA-65; beide müssen gültig sein

Die Schlüssel liegen im **Signierdienst `ppc-signer`** auf einer eigenen VM, nie auf dem Datenbankserver (siehe unten). Das Siegel wird an drei Orten abgelegt:
- im WORM-Speicher (Object Lock im Compliance-Modus bis Ende des siebenten Folgejahres)
- im BuErf-Paket an die Steuerberatung
- **öffentlich** (siehe „Öffentliche Siegel“)

**Entschieden 8.12.2026 (O-21):** Das Tagessiegel bekommt zusätzlich einen **qualifizierten Zeitstempel nach eIDAS** eines Vertrauensdiensteanbieters, so wie eine Registrierkasse ihre Belege signieren lässt (Vertrag V-39).

**Ebene 4: Prüfprogramm.** `ppc-verify` ist getrennt entwickelt und prüft nächtlich, vor jedem Export und nach jedem Testlauf:
- Kette und `seq` lückenlos
- Siegel gültig
- Beleg-Hashes im Archiv vorhanden und gleich
- Sichten stimmen mit einer Neuberechnung überein

`ppc-verify` ist Open Source. die Steuerberatung, eine Betriebsprüfung oder jeder andere kann es mit den öffentlichen Schlüsseln selbst ausführen.

**Ebene 5: Korrekturen.** Es gibt keine Bearbeiten- oder Löschfunktion. Fehler werden durch STORNO mit Verweis und gegebenenfalls ein neues Ereignis behoben. Beide bleiben sichtbar.

### Signierdienst `ppc-signer`

**Wozu:** Wer das Journal und den Signaturschlüssel zugleich in der Hand hat, kann das Journal ändern und neu siegeln. Die Siegel würden dann nichts beweisen. Deshalb liegen die Schlüssel getrennt.

| Eigenschaft | Umsetzung |
|---|---|
| Ort | eigene VM, nur aus der App-VM erreichbar |
| Schlüssel | Ed25519 und ML-DSA-65 je Zweck: Journal-Siegel, Seiten-Manifeste, BuErf-Pakete, Releases |
| Ablage | verschlüsselt auf der VM; Entschlüsselung beim Start mit einem Geheimnis, das nicht auf der VM liegt (entschieden O-32, siehe unten); Sicherungskopie offline |
| Zugriff | HMAC-signierte Anfrage je Client; jeder Client darf nur seine Zwecke |
| Prüfung | signiert nur Inhalte in erwarteter Form (z. B. Siegel mit lückenlosem Bereich, der an das letzte Siegel anschließt) |
| Protokoll | jede Signatur mit Zweck, Hash und Zeitpunkt; das Protokoll wird selbst gesiegelt |
| Öffentliche Schlüssel | im Repository, auf der Siegel-Seite und in jedem BuErf-Paket |

#### Entsperren beim Start (entschieden O-32, 8.12.2026)

**Frage von Wolfgang:** Was ist praktikabel, was ist ein virtuelles TPM, der Host hat doch ein TPM?

- Ein **virtuelles TPM** (vTPM) ist ein in Software nachgebildetes TPM (unter Proxmox `swtpm`). Sein Zustand liegt als Datei auf dem Speicher des Clusters, neben der Platte der VM. Wer Zugriff auf den Speicher oder eine Sicherung der VM hat, hat damit auch das vTPM. Es schützt also kaum mehr als ein Schlüssel auf der Platte.
- Das **TPM des Hosts** gehört dem Host. Proxmox reicht es nicht an eine VM durch, und eine VM, die mit einem bestimmten Host-TPM verheiratet ist, startet auf keinem anderen Knoten des Clusters mehr. Das verträgt sich nicht mit Umzug und Wiederanlauf (Kap. 40).

**Entschieden (Wolfgang Preier, 8.12.2026, 02:45): Clevis/Tang.** Die Schlüsseldatei des Signierdienstes ist verschlüsselt. Beim Start entsperrt sie **Clevis** automatisch über einen **Tang-Server**, der im Admin-Netz läuft (getrennte kleine VM bzw. Gerät im anderen Raum). Tang gibt den Schlüssel nur her, wenn die VM ihn im richtigen Netz erreicht; eine gestohlene Platte oder Sicherung ist ohne Tang wertlos. Fällt Tang aus oder startet die VM woanders, entsperrt Wolfgang einmal **von Hand mit einer Passphrase** (Rückfall). Zwei Tang-Server (beide Räume) verhindern, dass ein Ausfall den Start blockiert. Kosten: keine Lizenz, wenige Stunden Einrichtung.

### Öffentliche Siegel

Jedes Tagessiegel wird veröffentlicht:
- auf der Seite `www.ppcshop.online/siegel/` (Liste mit Datum, Ereignisbereich, letztem Hash und beiden Signaturen)
- in einem öffentlichen Git-Repository `ppcshop-siegel` (ein Commit je Tag)

Das Siegel enthält nur Hashes, keine Geschäftsdaten. Wer ein BuErf-Paket, eine Rechnung oder eine Journal-Kopie hat, kann damit jederzeit nachweisen, dass sie seit dem Siegel nicht verändert wurde. SIEGEL_VEROEFFENTLICHT hält den Commit fest.

### Grenzen

Wer volle Rechte über Server und Datenbank hat, kann technisch Daten verändern, etwa durch eine Wiederherstellung aus einer alten Sicherung oder durch Bearbeiten der Dateien. Das System verhindert das nicht absolut, macht es aber sicher erkennbar: Jede Änderung widerspricht den Siegeln im WORM-Speicher und den an die Steuerberatung übergebenen Prüfwerten. Das ist der Ansatz der Registrierkassensicherheitsverordnung. Damit der Nachweis trägt:

1. Superuser-Zugang nur lokal auf der Daten-VM, im Alltag nicht verwendet, jede Nutzung protokolliert.
2. Signaturschlüssel im Signierdienst, getrennt vom Datenbankserver.
3. Siegel an drei Orten außerhalb der Anwendung, einer davon öffentlich.

### Datenschutz und Auswertungen

Das Journal enthält nur ein Pseudonym (`customer_ref`). Personendaten und die Zuordnung `customer_ref` → Kunde liegen im Schema `kunde`. Solange ein Kundenkonto besteht, bleibt die Kundenakte vollständig sichtbar ([20](../docs/20-kundenkonto.md)).

**Löschung auf Wunsch (entschieden 7.12.2026, O-78):** Es gelten die Regeln aus [39](../docs/39-datenklassen-loeschung.md). Kurz: Konto und Beziehungsdaten werden sofort gelöscht; Journal und Belege sind Pflichtaufzeichnungen und werden **gesperrt**; die Zuordnung `customer_ref` → Kunde bleibt gesperrt bis zum Ende der längsten Frist. Das Journal gilt als personenbezogen, solange irgendwo eine Zuordnung besteht; es enthält keine Klartext-Personendaten.

Folgende Werte sind Sichten, die jederzeit neu aufbaubar sind:
- Bestände, offene Posten, Kundenguthaben
- Ertrag je Einheit
- Gewährleistungsfristen je Einheit

## 07 Katalog, Import, Preis, Pakete und Marktpreise

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-13, A-14, A-25, A-26).

![Import und Preisfindung](../diagramme/06_import_preis.png)

Die Distributoren und ihre Zugänge betreut PPC selbst. Der Plan beschreibt die technische Seite.

### Importmodule

Jede Quelle bekommt ein eigenes Rust-Binary `ppc-feed-<name>` oder ein Format-Modul mit Konfiguration. Ein gemeinsames Crate stellt bereit:
- Abruf über HTTPS, SFTP und REST
- Einlesen von CSV, XML, JSON und EDIFACT (PRICAT, ORDERS, DESADV, INVOIC)
- Staging, Laufprotokoll, Sperre

| Eigenschaft | Umsetzung |
|---|---|
| Zeitplan | systemd-Timer je Feed, bis stündlich; `RandomizedDelaySec`, `Persistent=true` |
| Ablauf | Abruf → Rohdatei mit Hash archivieren → Staging → Plausibilität → Übernahme |
| Plausibilität | Preissprung über Schwelle, fehlende Pflichtfelder, negativer Lagerstand, Datei deutlich kleiner als üblich: Lauf wird angehalten, Meldung in der Admin-App |
| Zuordnung | EAN, Herstellernummer, Händlernummer; KI-Vorschläge nur zur Bestätigung |
| Sicherheit | eigener Systembenutzer, Zugangsdaten als systemd-Credentials, Netzwerk nur zu den Händleradressen |
| Fehler | Alarm über M-Con; der alte Stand gilt bis zum Doppelten des Intervalls, danach ist das Angebot veraltet |
| Bestellung beim Händler | Lieferantenbestellungen aus ppc-core über dieselbe Anbindung (REST, EDIFACT ORDERS oder Mail-Vorlage) |

### Produktdaten für Pflichtangaben

| Feld | Quelle | Pflicht für |
|---|---|---|
| Hersteller: Name, Marke, Post- und E-Mail-Adresse; verantwortliche Person in der EU | Hersteller, Händler | GPSR Art 19 |
| Produktkennung, Abbildung, Warnhinweise Deutsch | Hersteller | GPSR Art 19 |
| Energieetikett, Produktdatenblatt (Monitore) | EPREL, Lieferant | VO 2019/2013 |
| Netzteil ja/nein, Ladeleistung, USB PD | Hersteller | RL 2022/2380 |
| gewerbliche Haltbarkeitsgarantie | Hersteller | RL 2024/825 |
| Update-Zeitraum der Software | Hersteller | § 7 VGG |
| Batterie enthalten, Art | Hersteller | Batterienverordnung |
| Gewicht inkl. Verpackung, Verpackungsmaterialien | Händler, Messung | Paketpreis, PPWR |
| Kompatibilitätsmerkmale (siehe unten) | Hersteller, Admin | Kompatibilitätsprüfung |
| Bilder, 3D-Modell, Beschreibung | Hersteller, eigene Aufnahmen | Produktseite |

### Quellenauswahl und Kalkulation

Nur bestätigt zugeordnete, aktuelle und lieferbare Angebote zählen. **Seit 1.0.18** zuerst nach **Lieferantenkategorie** (bevorzugt, nur wenn nötig, vermeiden), erst innerhalb der Kategorie nach Termin und Preis; die Kalkulation rechnet mit dem Lieferanten, den diese Regel wählen würde (Vorschlag O-99, [48](../docs/48-admin-aufgaben-lager-lieferanten.md)). **Korrektur 1.0.5:** Unter den Quellen, die den zugesagten Liefertermin einhalten, gewinnt der niedrigste effektive Einkaufspreis; hält keine den Termin, die schnellste ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 4). Ohne gültige Quelle ist das Produkt „derzeit nicht bestellbar“.

```
Effektiver EK   = EK netto + Zuschläge des Distributors − Rabatte und Boni des Lieferanten
Gestehungspreis = Effektiver EK + Zoll + Transportkosten (Anteil je Einheit) + Paketsteuer bzw. Paketabgabe (falls anfällt)
Listenpreis netto (roh) = Gestehungspreis × (1 + Aufschlag %) ± Produkt-/Gruppenrabatt
Mindestaufschlag: Listenpreis netto ≥ Gestehungspreis × (1 + Mindestaufschlag %)   (Aufschlag ≠ Marge; Marge: VK = Gestehung ÷ (1 − Marge), Kap. 42)
Rundung:        Bruttopreis auf „…9,90“ aufrunden, Netto = Brutto ÷ 1,20
```

**Vorgabe (6.12.2026):** Lagerkosten und interne Kosten (Handling, Einrichtung, Verwaltung) werden **weder verrechnet noch berücksichtigt**. Der Gestehungspreis enthält nur die vier Bestandteile oben; jeder steht einzeln im Journal (KOSTEN_ZUGEORDNET). Dienstleistungen wie Einrichtung sind eigene Artikel mit eigenem Preis.

### Wareneingang und Eingangskontrolle

Jede eingehende Einheit durchläuft eine **Wareneingangskontrolle** in der Admin-App (bzw. App mit Rolle Lager):

| Schritt | Inhalt | Journal |
|---|---|---|
| Wareneingang | Lieferant, Lieferschein, Chargennummer; fehlt sie, **Eingangsdatum und Uhrzeit** als Ersatzcharge; Seriennummer scannen; QR-Etikett anbringen | WARENEINGANG |
| Kontrolle | **Datum, Uhrzeit, Kontrolleur** (angemeldete Person, Passkey), Ergebnis „in Ordnung“ oder „nicht in Ordnung“; bei Mangel **Anmerkung** und Fotos (Schaden, fehlendes Zubehör, falscher Artikel) | EINGANGSKONTROLLE |
| Entscheidung bei Schaden | eine der fünf Möglichkeiten unten, mit Begründung | SCHADEN_ENTSCHEIDUNG |

| Entscheidung | Ablauf |
|---|---|
| Rücksendung an den Lieferanten mit RMA | RMA-Nummer beim Lieferanten anfordern, Rücksendung, Gutschrift des Lieferanten abwarten (RUECKSENDUNG_LIEFERANT, LIEFERANTENGUTSCHRIFT); Prognose der betroffenen Bestellung neu |
| Entsorgung | Entsorgungsablauf mit Nachweis ([10](../docs/10-rueckgaben-guthaben.md)); Datenlöschung, falls ein Datenträger enthalten ist |
| Weiterverkauf abgepreist | eigener Artikel „B-Ware“ mit neuem Preis; der Schaden wird auf der Produktseite, im Warenkorb und auf der Rechnung genau beschrieben |
| Weiterverkauf unverändert mit Schaden | gleicher Preis, Schaden wird wie oben genau beschrieben |
| (kein Schaden) | normal einlagern |

**Recht:** Wird beschädigte Ware an Verbraucher verkauft, muss der Kunde dem Mangel vor dem Kauf **ausdrücklich und gesondert zustimmen** (§ 6 Abs 2 VGG); sonst bestehen Gewährleistungsansprüche. Die Kasse verlangt dafür ein eigenes Häkchen je B-Ware-Position. Der Preis darf nicht als Streichpreis gegen den Neupreis beworben werden, ohne die Regeln des § 9a PrAG einzuhalten.

### Rabatte und Aufschläge

| Ebene | Rabatt | Aufschlag | Umsetzung |
|---|---|---|---|
| Produkt | ja | ja | Kalkulationsregel |
| Artikelgruppe | ja | ja | Kalkulationsregel |
| Kunde (auch je Artikel oder Gruppe) | ja | ja | Kundenkondition |
| Zahlart, je Produkt, Artikelgruppe oder Kunde | ja | **nein** (§ 56 Abs 3 ZaDiG 2018) | [08](../docs/08-zahlung.md) |
| Aktion | ja | – | Streichpreis nur mit 30-Tage-Tiefstpreis (§ 9a PrAG) |

Reihenfolge bei mehreren Rabatten: Produkt → Gruppe → Kunde → Aktion → Zahlart. Der höchste Kundenrabatt gewinnt, Rabatte derselben Ebene addieren sich nicht. Die Mindestaufschlag gilt vor dem Zahlart-Rabatt. Gewährleistungsrisiko und Zahlungskosten werden nicht als Kosten gerechnet, sondern sind im Aufschlag enthalten.

### Schutzregeln

Ein neuer Preis wird automatisch veröffentlicht, wenn er innerhalb von ±5 % **gegenüber dem zuletzt manuell freigegebenen Referenzpreis** liegt (Korrektur 1.0.5), die Mindestaufschlag erfüllt und keine Anomalie vorliegt. Sonst entsteht ein Vorschlag zur Freigabe in der Admin-App. Jede Veröffentlichung erzeugt PREIS_VEROEFFENTLICHT, leert den Preis-Cache und erzeugt die betroffenen Seiten neu. Bei bis zu 10 Änderungen je Tag und Artikel bündelt ppc-pubd die Veröffentlichung ([03](../docs/03-webseiten-seda.md)).

### Pakete

Ein Paket ist ein eigener Artikel aus einer **Stückliste** vorhandener Produkte und Dienstleistungen. Typen: **Laptop-Paket, Arbeitsplatz-Paket, NAS-Paket, Server-Paket**. Erstellt werden sie in der Admin-App.

| Eigenschaft | Regel |
|---|---|
| Stückliste | Produkte, Mengen, Dienstleistungen (z. B. Einrichtung 2 h), Wahlpositionen (z. B. Monitor A oder B) |
| Preis | automatisch: Summe der Verkaufspreise der Bestandteile ± Paketrabatt bzw. -aufschlag; Mindestaufschlag über das ganze Paket; Neuberechnung bei jeder Preisänderung eines Bestandteils |
| Verfügbarkeit | das Paket ist bestellbar, wenn alle Pflichtbestandteile bestellbar sind |
| Lieferprognose | spätester Bestandteil plus Einrichtungszeit |
| Pflichtangaben | aus den Bestandteilen übernommen, auf der Paketseite je Bestandteil |
| Journal | jede Einheit bleibt mit eigener Seriennummer, eigenen Kosten und eigenem Lieferanten erfasst; der Paketpreis wird nach Verkaufswert auf die Bestandteile aufgeteilt |
| Kundenkreis und Rücktritt | **Pakete nur für Firmen** (O-19, 6.12.2026); für Firmen kein gesetzliches Rücktrittsrecht, Rückgabe nur laut AGB für Unternehmer |

### Kompatibilitätsprüfung

| Stufe | Inhalt |
|---|---|
| Start | Regeln aus Merkmalen: Sockel, Speichertyp und -takt, Formfaktor, Anschlüsse (USB-C, Thunderbolt, DisplayPort), Netzteilleistung, Laufwerksschächte, Betriebssystem. Ergebnis „passt“, „passt nicht“ oder „unbekannt“ mit Begründung. |
| Anzeige | Produktseite (passende Produkte), Warenkorb (Warnung bei Konflikt), Paket-Editor, MCP-Werkzeug `kompatibilitaet_pruefen` |
| Später | KI-Abfrage in natürlicher Sprache. Die KI schlägt vor, die Regel-Engine entscheidet. Antworten werden als „KI-Vorschlag“ gekennzeichnet. |

### Lieferprognose

Aus Lagerstand und Lieferzeit je Quelle, der gemessenen Lieferzeit-Historie je Distributor (Bestellung bis Wareneingang), Feiertagen, Tourenplan bzw. Paketlaufzeit und Einrichtungszeit entsteht ein **voraussichtliches Lieferdatum** mit Spanne. Angezeigt wird es auf der Produktseite (bei Auswahl), im Warenkorb und in der Kasse, nicht in Übersichten und Suchlisten. Abweichungen zwischen Prognose und echter Lieferung fließen in die Historie zurück.

### Marktpreise (Crawler)

`ppc-crawl` sammelt Vergleichspreise und zeigt sie in der Admin-App, z. B. „Geizhals, 21.08.2027 16:00, mylemon, 28,90 €“.

| Eigenschaft | Umsetzung |
|---|---|
| Quellen | Lieferanten, Preisvergleichsportale, ausgewählte Mitbewerber; je Quelle ein Konfigurationseintrag |
| Zuordnung | über EAN und Herstellernummer, sonst manuell |
| Gespeichert | Quelle, Anbieter, Preis brutto, Versandkosten, Lieferbarkeit, Zeitpunkt, URL |
| Takt | einstellbar je Quelle, Standard täglich; zufällige Verzögerung |
| Anzeige | Admin-App: Marktpreis-Spalte, Verlauf, Abstand zum eigenen Preis; Hinweis bei Unterbietung über Schwelle |
| Wirkung auf Preise | keine automatische Preisänderung; nur Vorschläge (Schutzregeln gelten) |
| Regeln | nur öffentlich zugängliche Seiten, keine Anmeldung; `robots.txt` und Nutzungsbedingungen je Quelle prüfen (O-33); offizielle Schnittstellen oder Feeds bevorzugen; niedrige Abfragerate, eindeutige Kennung im User-Agent; keine Personendaten |

### Angebote

| Schritt | Umsetzung |
|---|---|
| Anfrage | Formular im Shop, Mail, Telefon oder aus einem Paket heraus |
| Erstellung | Admin-App: Positionen, Pakete, Dienstleistungen, Gültigkeit, Zahlungsbedingungen, Anzahlung; ANGEBOT_ERSTELLT |
| Versand | PDF/A über M-Con mit Link zur Annahme |
| Annahme | online im Kundenkonto (Bestellbutton mit allen Pflichtinformationen) oder schriftlich, dann erfasst PPC |
| Umwandlung | Angebot → Auftrag; bei Serverprojekten Anzahlungsrechnung und Schlussrechnung ([12](../docs/12-buchfuehrung-bmd.md)) |

### KI-Hilfsfunktionen

Die KI läuft lokal im Büro und übernimmt Zuordnung von Händlerartikeln, Erkennung von Anomalien, Kandidatenlisten für Pakete, Konfigurationsvorschläge, Kompatibilitätsvorschläge und Textentwürfe ohne Umweltaussagen ohne Nachweis. Sie entscheidet nie über Preise, Belege oder Rechtstexte, bekommt keine Personendaten und hat keinen Schreibzugriff.

## 08 Zahlung und Forderungen

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-09 bis A-12, A-21).

### Grundsätze

1. Firmen und Direktkunden zahlen nach Freigabe auf Rechnung, per SEPA-Lastschrift oder online. Privatkunden zahlen vor der Lieferung.
2. Kein Bargeld, kein PayPal.
3. Je Zahlart sind nur **Rabatte** erlaubt, keine Aufschläge (§ 56 Abs 3 ZaDiG 2018).
4. Kartendaten berühren PPC nie: die Zahlungsdienstleister zeigen ihre gehosteten Zahlungsseiten.
5. Online-Zahlungen laufen über die **Zahlungs-API `ppc-pay`** (Rust) mit einem **Plugin je Zahlungsdienstleister** (Vorgabe 7.12.2026, siehe unten). Anbieter lassen sich je Zahlart umschalten.

### Zahlarten (Vorgabe 6.12.2026)

| Zahlart | Weg | Für | Kosten (Listenpreise, vor Vertrag prüfen) |
|---|---|---|---|
| **Direktüberweisung** mit EPC-QR-Code (auch Echtzeitüberweisung) | direkt auf das eigene Konto, Abgleich über EBICS | Vorkasse, Rechnung | nur Kontoführung |
| **SEPA-Lastschrift** mit Mandat (CORE für Privat, B2B für Firmen) | direkt über EBICS (pain.008), ohne Zahlungsdienstleister | Abos, Hosting, freigegebene Firmen, auf Wunsch Einzelkäufe | Bankspesen je Einzug laut Sparkasse (O-14) |
| auf Rechnung | Direktüberweisung oder Lastschrift | freigegebene Firmen und Direktkunden | – |
| **Karte, eps, Apple Pay, Google Pay** | **Stripe** (Plugin `pay-stripe`), zum Start einziger Online-Anbieter | Privat und Firma | Standard-EWR-Karten 1,5 % + 0,25 €; eps laut Stripe-Preisliste |
| Karte und eps (später Wero) | **mPAY24** (Plugin `pay-mpay24`), **erst später und nur bei Bedarf** | Privat und Firma | laut Angebot (O-22) |
| Kundenguthaben | intern, auch kombiniert mit einer zweiten Zahlart | alle | keine |

Welche Zahlart über welchen Anbieter läuft, ist eine Einstellung in `ppc-pay`. **Geändert 7.12.2026:** Zuerst wird nur **Stripe** angebunden und übernimmt alle Online-Zahlarten. mPAY24 folgt erst, wenn Stripe funktioniert und noch Bedarf besteht (O-48 wieder offen). Mollie, PayPal und Kauf auf Raten gibt es nicht.

### Bestellgrenze je Kunde

Jeder Kunde hat eine **Bestellgrenze** (Standard **1.000 € brutto, kumuliert über offene Bestellungen, offene Forderungen und neuen Warenkorb**, [42](../docs/42-geschaeftsregeln-ablaeufe.md); je Kunde in der Admin-App änderbar). Bis zur Grenze bestellt der Kunde frei. Darüber wird die Bestellung angenommen, aber erst nach **Freigabe durch PPC** bestätigt und bezahlt bzw. geliefert (BESTELLFREIGABE_ANGEFORDERT, _ERTEILT, _ABGELEHNT). Der Kunde sieht das schon im Warenkorb („über 1.000 €: Freigabe nötig, Antwort in der Regel binnen eines Werktags“). Die Freigabe gibt PPC mit Passkey in der Admin-App; abgelehnte Bestellungen werden kostenlos storniert. Zusätzlich gilt eine **Höchstmenge je Artikel** und Kunde, wo es nötig ist (z. B. knappe Ware).


### Zahlungs-API und Plugins (Vorgabe 7.12.2026)

**Anlass:** mPAY24 bietet seine Schnittstelle als SOAP an. Für Rust gibt es keine gepflegte SOAP-Bibliothek; man müsste den Client von Hand schreiben. Deshalb wird die Bezahlschnittstelle **zweigeteilt**:

| Teil | Aufgabe | Sprache |
|---|---|---|
| **Zahlungs-API `ppc-pay`** | einzige Stelle, die ppc-core für Online-Zahlungen kennt: Zahlung anlegen, Status abfragen, Benachrichtigung entgegennehmen (über ppc-payhook), Auszahlungen und Gebühren lesen, Idempotenz, Journal-Ereignisse, Zahlart-Rabatte, Umschalten je Zahlart | **Rust** |
| **Plugins**, eines je Zahlungsdienstleister | übersetzen die Zahlungs-API in die Schnittstelle des Anbieters (REST, SOAP, …) | **beliebige Sprache**, z. B. Rust für Stripe, C# (.NET hat einen eingebauten SOAP-Client) für mPAY24; kein Python, kein PHP |

**Plugin-Protokoll:**
1. Jedes Plugin ist ein **eigener Prozess** mit eigenem Systembenutzer auf der App-VM. Es spricht mit `ppc-pay` über einen **Unix-Socket** mit **JSON** (Anfrage/Antwort, versioniert, z. B. `pay-plugin/1`). Kein Netzwerk-Port nach außen, kein Zugriff auf die Datenbank.
2. Befehle: `faehigkeiten` (welche Zahlarten), `zahlung_anlegen` (Betrag, Währung, Referenz, Rücksprung-Adressen → Adresse der Zahlungsseite des Anbieters), `status` (Referenz → bezahlt/offen/abgebrochen/zurückgebucht), `benachrichtigung_pruefen` (rohe Webhook-Daten → geprüftes Ergebnis), `auszahlungen` (Zeitraum → Auszahlungen und Gebühren).
3. **Erstattungen:** `erstattung_anlegen` (Zahlungsreferenz, Betrag, Währung, `erstattung_id`, Grund) und `erstattung_status`; jedes Plugin muss sie können (Korrektur 1.0.5, [42](../docs/42-geschaeftsregeln-ablaeufe.md)).
4. Zugangsdaten des Anbieters bekommt nur das jeweilige Plugin (systemd-Credentials); `ppc-pay` sieht sie nie.
5. `ppc-pay` prüft jede Plugin-Antwort gegen die eigene Statusabfrage, bevor ZAHLUNG_EINGEGANGEN entsteht. Ein fehlerhaftes oder abgestürztes Plugin sperrt nur seine Zahlarten; die Kasse zeigt dann die übrigen.
6. Für Tests gibt es ein **Simulator-Plugin** ([31](../docs/31-schnittstellentests-risiko.md)), das jedes Verhalten nachstellen kann.
7. Das Protokoll ist versioniert; `ppc-pay` spricht immer die aktuelle und die vorige Version (Rückfall, [36](../docs/36-release-zyklus-rueckfall.md)).

**Reihenfolge:**
1. **Zuerst Stripe** (Plugin `pay-stripe` in Rust, REST). Stripe übernimmt zum Start **alle Online-Zahlarten**: Karten, eps, Apple Pay, Google Pay (welche Stripe in Österreich aktuell anbietet, wird mit V-02 geprüft).
2. **mPAY24 erst, wenn Stripe läuft und noch Bedarf besteht** (Plugin `pay-mpay24`, voraussichtlich C#). Falls Unzer bis dahin eine REST-Schnittstelle anbietet oder Stripe den Bedarf deckt, entfällt das Plugin (O-48 neu offen).

Ablauf und Webhooks bleiben wie unten beschrieben; „Stripe“ steht dort für jedes Plugin.

#### mPAY24 (später, nur bei Bedarf)

- Anbieter: mPAY24 GmbH, heute Teil von Unzer (Dokumentation „Unzer Austria (mPAY24)“). Unterstützt laut Dokumentation Visa, Mastercard, Maestro, eps, Lastschrift, Wero und weitere Verfahren.
- Anbindung: Weiterleitung auf die mPAY24-Zahlungsseite (PayPage) als ganze Seite, kein iframe. Die Schnittstelle ist SOAP-basiert; sie wird **nicht** in Rust gebaut, sondern als Plugin `pay-mpay24` (voraussichtlich C#).
- Bestätigung: Benachrichtigung an `ppc-payhook`, weiter an `ppc-pay` und das Plugin, danach eigene Statusabfrage.
- Kartendaten berühren PPC auch hier nie.

### Rabatte je Zahlart

| Eigenschaft | Regel |
|---|---|
| Ebenen | Standard je Zahlart, abweichend je Artikelgruppe, je Artikel und je Kunde; spezifischere Ebene gewinnt |
| Form | Prozent oder Betrag, mit Höchstbetrag |
| Anzeige | **überall**: Produktseite („mit Überweisung 8,30 € günstiger“), Paketseite, Warenkorb, Kasse, Angebot, Rechnung (Skonto) |
| Rechnung | Skonto bei Zahlung binnen Frist ist ein Rabatt der Zahlart Überweisung |
| Journal | jeder Rabatt einzeln im Ereignis VERKAUF |
| Kalkulation | Mindestaufschlag gilt vor dem Zahlart-Rabatt, Mindestdeckungsbeitrag nach allen Vergünstigungen ([42](../docs/42-geschaeftsregeln-ablaeufe.md)); Zahlungskosten stecken im Aufschlag, nicht im Gestehungspreis |

### Ablauf Stripe

1. Die Kasse legt über `ppc-pay` und das Plugin `pay-stripe` eine Checkout Session an, der Kunde zahlt auf der Seite von Stripe.
2. Stripe meldet per Webhook an `ppc-payhook`; die Signatur prüft das Plugin.
3. `ppc-pay` fragt den Status über das Plugin bei Stripe nach, bevor ZAHLUNG_EINGEGANGEN entsteht. Doppelte Webhooks verhindert die dauerhafte Eindeutigkeit (`anbieter`, `ereignis_id`) in PostgreSQL ([40](../docs/40-ausfallmodell-integritaet.md)).
4. Erstattungen bevorzugt als Überweisung, wenn vereinbart; sonst über Stripe auf das ursprüngliche Zahlungsmittel (siehe unten und [42](../docs/42-geschaeftsregeln-ablaeufe.md)).
5. Auszahlungen und Gebühren liest ppc-core täglich. Stripe ist ein eigenes Verrechnungskonto in der Buchhaltung.

### SEPA über EBICS

**Übergang bis EBICS (O-14 erst 2027, Vorschlag O-87):** `ppc-bank` liest und schreibt dieselben Dateien auch ohne EBICS. Der Kontoauszug wird täglich als camt.053 aus George heruntergeladen und in der Admin-App hochgeladen (Stufe 2 der Admin-Sicherheit); der Abgleich läuft wie mit EBICS. Lastschriften und Rücküberweisungen erzeugt `ppc-bank` als pain.008 bzw. pain.001; Wolfgang lädt sie in George hoch und gibt sie dort frei. Ein Hochladen derselben Datei zweimal wird über die Nachrichten-ID erkannt und abgelehnt.

`ppc-bank` spricht EBICS 3.0 mit der Sparkasse (weitere Banken später). Die EBICS-Schlüssel sind Bankschlüssel und keine eigene PKI. Sie liegen auf der App-VM als verschlüsselte Datei, die Freischaltung erfolgt einmalig über den INI-Brief der Bank (V-04).

| Aufgabe | Nachricht | Takt |
|---|---|---|
| Kontoauszug, Zahlungseingänge | camt.053 (Tag), camt.054 (Einzelavis) | mehrmals täglich |
| Lastschriften einreichen | pain.008 | täglich, mit Vorlauf laut Fälligkeit |
| Rücküberweisung von Guthaben, Lieferantenzahlungen (optional) | pain.001 | täglich; Freigabe in der Admin-App mit Passkey |
| Rücklastschriften | camt.054 bzw. pain.002 | mehrmals täglich |

**Mandate:**
- Gläubiger-Identifikationsnummer von PPC (bei der OeNB beantragen, V-13).
- Mandat online im Konto (CORE) mit Mandatsreferenz, Datum, IBAN, Name; MANDAT_ERTEILT. B2B-Mandate muss der Kunde zusätzlich seiner Bank bestätigen.
- Vorabinformation (Pre-Notification) mit Betrag und Datum per Mail, Frist laut AGB (z. B. 2 Tage statt 14).
- Widerruf jederzeit im Konto; MANDAT_WIDERRUFEN.

### Ablauf Überweisung

1. Rechnung und Kasse zeigen einen EPC-QR-Code mit IBAN, Betrag und Verwendungszweck (Rechnungsnummer mit Prüfziffer). **Festgelegt 9.12.2026 (Wolfgang Preier):** Belegnummern haben 6 Stellen (`RE-2027-000001`). Die **Zahlungsreferenz** besteht nur aus Ziffern: Kreisbuchstaben als dezimale ASCII-Codes (R = 82, E = 69), Jahr, 6-stellige Nummer, davor 2 Prüfziffern nach ISO 7064 MOD 97-10 wie bei der IBAN (Prüfziffer = 98 − (Zahl · 100 mod 97)). Beispiel `RE-2027-000001` → `9382692027000001`; Prüfung: die ersten zwei Ziffern ans Ende, Rest mod 97 muss 1 sein. Sie gilt gleich für Überweisung, Kartenzahlung (Beschreibung) und SEPA-Lastschrift (Verwendungszweck) und ist in den Shop-FAQ erklärt (PPCShop `docs/zahlungsreferenz.md`, `oeffentlich/faq/zahlung-referenz.md`).
2. ppc-core gleicht camt-Eingänge über die Referenz ab, sonst über Betrag und Name als Vorschlag.
3. Skonto wird akzeptiert, wenn die Frist eingehalten ist, sonst bleibt eine Restforderung.
4. Bei Vorkasse gibt der Zahlungseingang die Lieferung frei.

### Mahnwesen

| Stufe | Zeitpunkt (Vorschlag) | Inhalt | Kosten |
|---|---|---|---|
| Zahlungserinnerung | 3 Tage nach Fälligkeit | freundlich, EPC-QR | keine |
| 1. Mahnung | 14 Tage nach Fälligkeit | Frist 7 Tage | Firmen: 40 € Pauschale (§ 458 UGB) |
| 2. Mahnung mit Sperrankündigung | 28 Tage nach Fälligkeit | Hinweis auf Sperre und Leistungssperre | Verzugszinsen |
| Sperre | 35 Tage nach Fälligkeit | siehe unten | – |
| Übergabe an Inkasso oder Anwalt | Entscheidung in der Admin-App | – | – |

Verzugszinsen: Firmen 9,2 %-Punkte über dem Basiszinssatz (§ 456 UGB), Privat 4 % (§ 1000 ABGB). Alle Fristen sind Einstellungen. Jede Mahnung ist ein Beleg (PDF/A) und erzeugt MAHNUNG_ERSTELLT.

### Kundensperre bei Nichtzahlung

| Sperre | Wirkung |
|---|---|
| Rechnungskauf gesperrt | neue Bestellungen nur gegen Vorkasse oder Karte |
| Bestellsperre | keine neuen Bestellungen; Konto, Belege und Widerruf bleiben erreichbar |
| Leistungssperre (Abo, Hosting) | Dienst wird nach Vorankündigung (Frist laut Vertrag, z. B. 7 Tage) gesperrt; Daten bleiben erhalten; Colocation: Zugang und Netz gesperrt, Strom bleibt ([19](../docs/19-abos-hosting.md)) |

Sperren setzt ppc-core automatisch nach Regel oder PPC manuell; jede Sperre und Entsperrung ist ein Journal-Ereignis mit Grund. Nach Zahlungseingang wird automatisch entsperrt.

### Rückbuchungen

| Fall | Ablauf |
|---|---|
| Rücklastschrift (SEPA) | Rechnung wieder offen, Bankspesen als Forderung (bei Verschulden), Mail an Kunden, Mandat wird nach zwei Rücklastschriften gesperrt; RUECKLASTSCHRIFT |
| Karten-Rückbuchung (Stripe Dispute bzw. Chargeback über mPAY24) | Belege (Bestellung, Übergabenachweis, Mails) aus dem Journal automatisch zusammenstellen und in der Admin-App einreichen; Frist überwachen; RUECKBUCHUNG_KARTE |

### Erstattungen und Auszahlungen

**Vorgabe (6.12.2026):** Es gibt ein **Kundenguthaben**. Es entsteht z. B. aus einer Rücksendung, einem Rücktritt oder einer Gutschrift (GUTHABEN_ZUGANG). **Normalerweise wird es auf das Bankkonto des Kunden zurücküberwiesen** (SEPA über pain.001, Freigabe mit Passkey, GUTHABEN_AUSZAHLUNG). Will der Kunde es stehen lassen, kann er es in der Kasse verwenden (GUTHABEN_VERWENDUNG). **Korrektur 1.0.5:** Die frühere Regel „keine Erstattung über mPAY24 oder Stripe“ entfällt. Rücküberweisung ist der bevorzugte Weg, wenn sie zulässig und vereinbart ist; sonst wird über den ursprünglichen Anbieter erstattet. Das Guthaben ist nie Voraussetzung für eine gesetzliche Rückzahlung ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 1).

| Fall | Umsetzung |
|---|---|
| Kunde hat per Überweisung oder Lastschrift gezahlt | Rücküberweisung auf das Konto, von dem bzw. auf das gezahlt wurde; gleiches Zahlungsmittel, § 14 FAGG erfüllt |
| Firmenkunde, gleich welche Zahlart | Rücküberweisung auf das im Konto hinterlegte Firmenkonto |
| **Privatkunde hat mit Karte, Wallet oder eps gezahlt** | § 14 Abs 1 FAGG verlangt bei einem Rücktritt dasselbe Zahlungsmittel, außer es wird **ausdrücklich etwas anderes vereinbart** und dem Kunden entstehen keine Kosten. Deshalb: Bei der Rücktrittserklärung bzw. beim Rückgabeantrag gibt der Kunde seine IBAN an und bestätigt ausdrücklich „Erstattung auf mein Bankkonto“ (ERSTATTUNGSWEG_VEREINBART). Wählt er das nicht, erstattet PPC über Stripe auf das ursprüngliche Zahlungsmittel (`erstattung_anlegen`); O-49 ist damit erledigt. |
| Frist | Rücktritt: spätestens 14 Tage nach Eingang der Erklärung (§ 14 FAGG); sonst laut AGB |
| IBAN-Prüfung | Name und IBAN werden vor der Auszahlung geprüft (Empfängerüberprüfung der Bank, sofern über EBICS verfügbar) |
| Guthaben | verfällt nicht, nie bar, jederzeit kostenlos auszahlbar; im Konto mit allen Bewegungen sichtbar |

### Sicherheit

1. Stripe-Schlüssel (Restricted Keys), mPAY24-Zugangsdaten und EBICS-Schlüssel nur auf der App-VM als systemd-Credentials bzw. verschlüsselte Dateien.
2. Webhook-Eingang nur über `ppc-payhook`; Signatur- und Statusprüfung.
3. Getrennte Testkonten (Stripe-Testmodus, mPAY24-Testsystem, EBICS-Testzugang bzw. Simulator) für Staging.

## 09 Lieferung

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-15, A-16).

### Lieferarten

| Lieferart | Gebiet | Kosten | Nachweis |
|---|---|---|---|
| Zustellung durch PPC | Zustellgebiet (bis **2,5 Stunden** durchschnittliche Fahrzeit von der Kunden-PLZ nach Pilgersdorf), **ab 100 € netto Warenwert**; auch EU-Firmen im Ausland nach Freigabe | Laufkundschaft laut **Zustellstaffel** (unten); **Kunden mit Abnahmevertrag 0 €** ohne Mindestwert | Unterschrift des Empfängers (QR-Code oder Gerät des Zustellers) oder Abstellen mit Foto |
| Nahbereich auf Anfrage | höchstens 30 km oder 30 Minuten Fahrzeit, auch unter 100 €; nur auf Anfrage des Kunden in der Kasse („Persönliche Zustellung anfragen“) und nach Bestätigung durch den Admin | 0 €, nicht verrechnet | wie oben; keine Zeiterfassung, kein Leistungsnachweis |
| Abholung in Pilgersdorf | alle (außer EU-Firmen) | 0 € | Unterschrift des Abholers |
| Paket Österreich | außerhalb des Zustellgebiets **und ausnahmslos jede Bestellung unter 100 € netto** (außer Nahbereich auf Anfrage) | 25 € + 10 € je kg und Paket | Etikett, Sendungsnummer, Zustellnachweis des Paketdienstes |

Keine Pakete ins EU-Ausland. Als Versender betrifft die Paketsteuer PPC nicht (Schwelle 100 Mio. €); fällt sie beim Einkauf an, ist sie Teil des Gestehungspreises ([07](../docs/07-import-preis.md)).

### Zustellstaffel (Vorgabe 7.12.2026)

Gilt für **Laufkundschaft**, also alle Kunden **ohne Abnahmevertrag** (Entscheidung 7.12.2026, O-72).

**Kunden mit Abnahmevertrag** (fixe Kunden, die PPC seit Jahren betreut): **keine Zustellkosten**, gleich welcher Aufwand und welche Fahrzeit, auch unter 100 € und auch für Drucker, PCs, Laptops und Server. In der Admin-App ist das die Zustellregel „Abnahmevertrag: frei“ je Kunde, mit Vertragsnummer und Gültigkeit; sie geht der Staffel immer vor. Der Aufwand wird intern trotzdem erfasst (Fahrzeit, Tour), aber nicht verrechnet. Weitere eigene Regeln (z. B. Pauschale) bleiben möglich.

| Warenwert netto je Lieferung | kostenlose Zustellung bis Fahrzeit | darüber |
|---|---|---|
| unter 100 € | – | **Paket** (25 € + 10 €/kg), Ausnahme Nahbereich auf Anfrage |
| ab 100 € | **30 Minuten** | 50 € je Stunde Fahrzeit über der Grenze |
| ab 200 € | **60 Minuten** | 50 € je Stunde Fahrzeit über der Grenze |
| ab 500 € | **2,5 Stunden** (frei Haus im ganzen Zustellgebiet) | – |
| über 2,5 Stunden Fahrzeit | – | Paket bzw. Angebot (Geräte mit Einrichtung, O-68) |

**Fahrzeit:** durchschnittliche Fahrzeit **von der PLZ des Kunden nach Pilgersdorf**, einfache Strecke, **ohne Stau und Tageszeit**. Sie wird je PLZ einmal mit dem Routendienst Valhalla (OSM-Daten, ohne Verkehrsdaten) vom Mittelpunkt des PLZ-Gebiets berechnet und als **feste PLZ-Tabelle** gespeichert; neu berechnet nur bei einer OSM-Aktualisierung, Änderungen werden betroffenen Kunden mitgeteilt. Die Fahrzeit wird auf volle 5 Minuten gerundet.

**Aufpreis über der Grenze** (bestätigt 7.12.2026, O-72): 50 € netto je Stunde für die einfache Fahrzeit über der Freigrenze, abgerechnet je angefangene Viertelstunde (12,50 €). Für Laufkundschaft gilt das auch für Drucker, PCs, Laptops und Server. Beispiel: 250 € Warenwert, PLZ mit 90 Minuten Fahrzeit → 30 Minuten über der Grenze → 25 € netto.

**Information des Kunden:**
1. **Kundenkonto → „Meine Zustellregel“**: je Lieferadresse PLZ, Fahrzeit, die geltende Staffel bzw. „Abnahmevertrag: keine Zustellkosten“, und was eine Bestellung ab 100, 200 und 500 € kostet. Die Seite ist immer aktuell und wird bei jeder Änderung neu erzeugt (ZUSTELLREGEL_GEAENDERT, Mail an den Kunden).
2. **Warenkorb und Kasse**: konkrete Zustellkosten für die gewählte Adresse und der Hinweis „noch 37 € bis zur kostenlosen Zustellung“.
3. **Produktseite**: kurzer Hinweis mit Verweis auf die Staffel; angemeldet mit dem Wert für die eigene Adresse.
4. **Rechtstext R-07** (Versand und Lieferung) enthält die Staffel und die Berechnung der Fahrzeit.

### Zustellseite im Browser

**Vorgabe (7.12.2026):** Alle Handy-Apps werden auf später verschoben ([25](../docs/25-kunden-app.md)). Die Zustellung bekommt **keine App**, sondern eine **einfache Webseite im Browser** (`konto.ppcshop.online/zustellung`), ebenso die Seiten hinter dem QR-Code. Die Entscheidung O-53 (native App mit Rolle Zusteller) ist damit aufgehoben.

Was ein Browser kann und was nicht, bestimmt den Umfang:

| Funktion | Umsetzung im Browser | Unterschied zur früher geplanten App |
|---|---|---|
| Anmeldung | **Passkey** am Handy (Face ID, Fingerabdruck); Passkey identifiziert den Zusteller, **nicht das Gerät** (Gerät wird getrennt registriert, Korrektur 1.0.5); nur freigegebene Zusteller; jedes Handy in der Admin-App einzeln sperrbar | gleich |
| **Zusteller-ID** | jede Person hat eine Zusteller-ID; jede Zustellaktion wird mit der Passkey-Bestätigung (WebAuthn-Signatur über die Daten der Aktion) verbunden | statt eigenem Geräteschlüssel dient der **Passkey** als Gerätebindung; keine eigene PKI |
| **Passwortsafe für Zutritt** | Zugangsdaten liegen verschlüsselt auf dem Server. Entschlüsselt wird im Browser mit einem Schlüssel, der aus dem **Passkey abgeleitet** wird (WebAuthn-Erweiterung PRF; Safari ab iOS 18, Chrome ab Android 14 mit Google-Passwortmanager, zu prüfen in Woche 17). Angezeigt wird nur, was zum aktuellen Auftrag gehört; jeder Abruf protokolliert; nach dem Schließen nichts gespeichert. Ohne PRF-Unterstützung: Freigabe über den Server nach Passkey-Bestätigung, nur für den laufenden Auftrag. | gleich sicher mit PRF, sonst etwas schwächer (Server sieht den Klartext kurz) |
| **Zeiterfassung mit GPS** | Start und Stopp auf der Seite; Standort bei jedem Schritt (Start, Ankunft, Übergabe, Stopp) und, **solange die Seite offen ist**, laufend | kein Standort bei gesperrtem Handy |
| **Standort während der Fahrt** | alle 5 Minuten, **solange die Zustellseite geöffnet ist** (Bildschirm bleibt mit der Wake-Lock-Funktion an, Handy in der Halterung). Ist die Seite zu, zeigt die Live-Verfolgung den letzten bekannten Punkt und die Schätzung aus der Tourenreihenfolge. | Hintergrund-Standort entfällt |
| Tourenliste | aus der Zustell-API; Navigation per Link zur Karten-App | gleich |
| Scannen | QR-Etiketten und Seriennummern mit der Kamera im Browser (Barcode-Erkennung als WebAssembly aus Rust) | gleich |
| Foto | Kamera, verkleinert, sofort hochgeladen, nicht gespeichert | gleich |
| Rücknahme, Altgeräte, Altbatterien, Datenlöschung | eigene Abläufe mit Zustandsfotos und Entscheidung | gleich |
| Lieferschein-PDF | ppc-docgen nach Bestätigung, Versand per M-Con | gleich |
| ohne Netz | Hinweis „keine Verbindung“; keine Geschäftsdaten im Gerät | gleich |

Abweichende Seriennummern blockieren die Übergabe.

**Arbeitsrecht und Datenschutz (8.12.2026: PPC hat bereits Mitarbeiter, O-54):** Bevor Mitarbeiter die Zustellseite mit Standort nutzen, brauchen GPS-Erfassung und Zeiterfassung eine Betriebsvereinbarung bzw. ohne Betriebsrat die Zustimmung jedes Mitarbeiters (§ 96 und § 96a ArbVG, § 10 AVRAG) und eine Information nach Art 13 DSGVO ([22](../docs/22-datenschutz.md), O-54).

### Übergabe und Unterschrift

#### Das Paket-Etikett

Jedes Paket bekommt beim Packen **ein festes QR-Etikett** (siehe „Etiketten“ unten). Der QR-Code enthält nur die Adresse der Paketseite mit einer nicht erratbaren Paket-ID, z. B. `konto.ppcshop.online/p/7Q4M-K2XD-9RTA`.

| Wer scannt | Was er sieht und tun kann |
|---|---|
| jemand ohne Berechtigung (normale Kamera) | **Korrektur 1.0.5:** nur PPC-Kontakt und Hinweis „anmelden für mehr“, **keine Kundendaten** (kein Name, keine Adresse, kein Gewicht, kein Inhalt). Name, Adresse und Pflichthinweise stehen gedruckt auf dem Versandetikett. Die Paket-ID ist zufällig, widerrufbar, und für die Übergabe gibt es zusätzlich einen einmaligen Übergabecode ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 2). |
| **Zusteller**, im Browser mit Passkey angemeldet (Zusteller-ID) | die Zustellung dieses Pakets: Übergabe, Abstellen, Rücknahme |
| **Empfänger**, im Browser angemeldet (Paket gehört zu seinem Konto) | Empfang bestätigen, später zurückgeben |

Der Code hat also nur zusammen mit dem Passkey des Zustellers bzw. mit dem Konto des Empfängers eine Bedeutung. Gescannt wird mit der normalen Handy-Kamera; es öffnet sich immer eine Webseite, keine App.

#### Variante A: Übergabe mit dem QR-Code (Standard)

1. Der Zusteller scannt den QR-Code am Paket (Kamera oder Scan auf der Zustellseite).
2. Auf seinem Handy öffnet sich die **Signierseite** mit Lieferadresse, Positionen und Seriennummern. Der Empfänger unterschreibt dort mit Name in Druckbuchstaben und Unterschrift.
3. **Oder:** Der Empfänger scannt **selbst** denselben QR-Code mit seinem Handy, meldet sich im Browser an und bestätigt den Empfang mit seinem Passkey. Ein Zusteller-Handy ist dafür nicht nötig.
4. ppc-core speichert Unterschrift bzw. Passkey-Bestätigung, Name, Zeitpunkt, Standort, Zusteller-ID und den Hash der angezeigten Daten; UEBERGABE. Der Lieferschein (PDF) geht an Kunde und Zusteller.

Derselbe Ablauf gilt für **Pakete über einen Paketdienst** (der Empfänger bestätigt beim Auspacken im Browser), für die **Abholung durch den Kunden** in Pilgersdorf (ABHOLUNG_DURCH_KUNDE) und für **Rückgaben** (der Kunde scannt das Etikett am zurückgehenden Paket).

**Erneuter Scan nach der Zustellung:** Die Seite meldet „Dieses Paket wurde bereits zugestellt.“ und bietet an:
- **Zustellung stornieren** (nur Zusteller bzw. PPC, z. B. bei Verwechslung; mit Begründung; ZUSTELLUNG_STORNIERT, Original bleibt im Journal sichtbar)
- **Zurückgeben** (Empfänger; startet Rückgabe bzw. Rücktritt, [10](../docs/10-rueckgaben-guthaben.md); PAKET_ZURUECKGEGEBEN)

#### Varianten B und C (unverändert)

**Variante B: Unterschrift am Gerät des Zustellers** ohne QR-Scan, z. B. wenn das Etikett fehlt; gleiche Signierseite, gleicher Nachweis.

**Variante C: Abstellen.** Nur mit **Abstellgenehmigung** des Kunden (EINWILLIGUNG_ERTEILT). Foto der abgestellten Ware, Bestätigung mit dem Passkey des Zustellers; ABGESTELLT. Der Kunde bekommt sofort eine Mail mit Foto.

#### Ohne lesbaren Code

Ist kein Etikett am Paket, ist es nicht verfügbar oder nicht lesbar, kann das Paket im **Kundenkonto im Browser** zugestellt (Empfang bestätigt), storniert oder zurückgegeben werden. Dort erscheint auch **derselbe QR-Code** zum Herunterladen, Speichern oder Drucken.

**Nachweis innergemeinschaftliche Lieferung:** Bei EU-Firmen nur mit Unterschrift oder Passkey-Bestätigung des Empfängers (A oder B), nicht mit Abstellen. Der Lieferschein enthält Lieferadresse im anderen Mitgliedstaat, UID des Empfängers und Unterschrift.

### Live-Verfolgung und Alarme

| Punkt | Umsetzung |
|---|---|
| Standort | während der Zustellfahrt alle 5 Minuten von der geöffneten Zustellseite; gilt als Standort aller Pakete der Tour; ist die Seite zu, letzter Punkt und Schätzung |
| Anzeige | Karte im Konto im Browser, nur für den Empfänger des jeweiligen Pakets und nur während der Fahrt |
| geschätzte Ankunft | aus Standort, Reihenfolge der Tour und Fahrzeit; Fahrzeiten aus dem eigenen Routendienst **Valhalla** mit lokal gehosteten OSM-Daten für Mitteleuropa, angebunden über die austauschbare Schnittstelle `RoutePlanner` (O-55 entschieden, [28](../docs/28-eingang-sedat-cluster.md)) |
| **Alarme** | der Kunde setzt sie im Konto, z. B. „**15 Minuten bevor das Paket bei mir zu Hause ist**“ oder „**30 Minuten bevor es bei xyz ist**“ (eigener Ort, z. B. Büro); Benachrichtigung per Mail oder Web-Push (mit Einwilligung) |
| Schutz des Zustellers | kein Standort vor Fahrtbeginn und nach der letzten Zustellung; Kunden sehen den Standort erst, wenn ihr Paket auf der Tour ist |
| Aufbewahrung | Standortpunkte 30 Tage, danach nur Zeitpunkt der Übergabe |

### Tourenplanung

ppc-core bildet aus offenen Lieferungen Touren je Tag, nach PLZ-Gebiet und Zeitfenster. Die Admin-App zeigt sie zur Freigabe. Am Morgen erhält jeder Kunde eine Mail mit dem Zeitfenster.

### Paket Österreich

1. **Gewicht** inklusive Verpackung je Packstück, **exakt** mit der eigenen Waage gewogen (O-02 entschieden).
2. **Etikett und Sendungsnummer** über die Schnittstelle des Paketdienstes (O-15, ab 2027). **Bis dahin (Vorschlag O-87):** Etikett im Geschäftskundenportal des Paketdienstes erstellen, Sendungsnummer in der Admin-App erfassen (Prüfung des Formats je Paketdienst); der Sendungsstatus wird bis zur Schnittstelle über den Link des Paketdienstes angezeigt.
3. **PAKET_VERSANDT** ins Journal mit Packstück-ID, Inhalt mit Seriennummern, Verpackungsmaterialien und Gewicht, Paketdienst und Sendungsnummer.
4. **Versandverpackungen** werden lizenziert (O-04).
5. **Sendungsstatus** wird regelmäßig abgefragt und im Konto angezeigt.

### Lieferstörungen

| Fall | Ablauf |
|---|---|
| Distributor liefert später | neue Prognose, Mail an Kunden mit neuem Termin; bei mehr als 14 Tagen Verzug Angebot zum kostenlosen Storno |
| Distributor kann nicht liefern | andere Quelle suchen (Preis gleich, Marge sinkt); sonst Storno durch PPC mit sofortiger Erstattung, Mail an Kunden |
| Teillieferung | nur mit Zustimmung des Kunden bzw. laut AGB bei Firmen; Teilrechnung nur bei Firmen |
| Rückstand | Position bleibt offen, Zeitleiste im Konto zeigt den Stand |
| Ware beschädigt angekommen | Wareneingang lehnt ab, Reklamation beim Lieferanten ([10](../docs/10-rueckgaben-guthaben.md)), neue Prognose |

### Etiketten

**Vorgabe (6.12.2026):** Es gibt **nur eine Art von Etikett**: einen **QR-Code** mit dem **Pinguin-Logo in der Mitte**, wieder ablösbar und gut haftend.

| Verwendung | Der QR-Code führt zu |
|---|---|
| Einheit (beim Wareneingang auf Gerät oder Verpackung) | der **Artikelseite** dieser Einheit (`www.ppcshop.online/a/…` mit Einheiten-ID); der Besitzer sieht angemeldet zusätzlich Seriennummer, Gewährleistung, Tickets |
| Paket (beim Packen) | der **Paketseite** (siehe oben) |

| Eigenschaft | Festlegung |
|---|---|
| Drucker | **DYMO® LabelWriter™ 5XL** (Entscheidung 6.12.2026, O-34), 300 dpi, Etiketten bis 104 mm Breite, **direkt am LAN** (Ethernet) beim **Lagereingang**, derzeit an der Geschäftsadresse in Pilgersdorf |
| Etiketten | nur **Original-DYMO-LabelWriter-Etiketten** (der 5XL erkennt Größe und Typ über die automatische Etikettenerkennung und druckt nur damit) |
| Einheiten-Etikett | **DYMO 11354** (57 × 32 mm, **wiederablösbar**): QR-Code 28 × 28 mm mit Pinguin-Logo links, rechts ID in Klarschrift und Kurzname des Artikels |
| Paket-Etikett | gleiches Etikett 11354 (ein Etikettentyp im Drucker, kein Rollenwechsel); größere ablösbare Originaletiketten werden mit den Mustern geprüft |
| Versandetikett des Paketdienstes | auf demselben Drucker: DYMO-Versandetikett 104 × 159 mm (4 × 6 Zoll), PDF aus der Schnittstelle des Paketdienstes; dafür Rolle wechseln oder einen zweiten 5XL vorsehen (Entscheidung nach Paketmenge) |
| Code | QR-Code mit Fehlerkorrektur H (30 %), damit das Logo in der Mitte (höchstens 20 % der Fläche) die Lesbarkeit nicht stört |
| Treiber und Software | **Windows-Treiber von DYMO** auf den Admin-PCs, Drucker als Netzwerkdrucker (TCP/IP) mit fester Adresse eingerichtet; die **Admin-App** (WPF) zeichnet das Etikett selbst in 300 dpi (QR, Logo, Text) und druckt über die normale Windows-Druckschnittstelle (`System.Printing`) mit dem Papierformat des eingelegten Etiketts; **DYMO Connect** wird nur für Firmware-Updates und Wartung gebraucht. Kein Linux-Treiber nötig, weil nur die Admin-App druckt. |
| Prüfung | nach dem Druck liest die Admin-App den Inhalt des Etiketts aus dem eigenen Druckbild zurück (gleicher QR-Inhalt); Druckerstatus (offline, Etiketten leer) erscheint in der Admin-App |
| Netz | Drucker im eigenen Netzsegment der Geräte, nur von den Admin-PCs erreichbar, ohne Internetzugang ([32](../docs/32-selbstangriff-sicherheit.md)); Firmware-Stand im Betriebshandbuch |
| Material testen | Haftung und Ablösbarkeit von 11354 auf Kartonage, Folie und Gerätegehäusen in Woche 10 prüfen |

**Grenze:** Paketdienste verlangen ihr **eigenes Versandetikett** mit ihrem Barcode. Bei Paketversand klebt deshalb zusätzlich das Etikett des Paketdienstes am Paket. Das PPC-Etikett bleibt daneben. Vorgeschriebene Gefahrgut-Kennzeichen (z. B. Lithium-Batterie-Zeichen) müssen beim Paketversand ebenfalls als eigenes Zeichen sichtbar sein; sie lassen sich nicht nur über den QR-Code abbilden (O-56).

### Rechtlich offen

| Punkt | Klärung |
|---|---|
| Werkverkehr bei eigener Zustellung ins Ausland (GütbefG) | WKO (O-08) |
| PPWR-Pflichten bei eigener Zustellung an EU-Firmen | WKO (O-03) |

## 10 Rückgaben, Gutschriften, Guthaben und Entsorgung

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-18 bis A-20, A-31).

> **Verbindlich (seit 1.0.5):** Erstattung bevorzugt per Überweisung, wenn vereinbart; sonst über den ursprünglichen Zahlungsanbieter. Guthaben nie Voraussetzung. Teilrückgaben rechnen Rabatte anteilig zurück ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 1 und 3).

### Regeln

| Fall | Ablauf | Gutschrift |
|---|---|---|
| Rückgabe ohne Angabe von Gründen | kostenlose Abholung | Verkaufspreis |
| Rückgabe wegen Defekt | kostenlose Abholung | Verkaufspreis + 10 % vom Bruttopreis (inkl. USt, die USt trägt PPC; O-07) |
| Abholkosten höher als Einkaufswert | keine Abholung, Entsorgung (siehe unten) | wie oben |
| Rücktritt eines Privatkunden nach FAGG | wie oben, gesetzliche Fristen | Verkaufspreis inkl. ursprünglicher Lieferkosten |
| Rücktritt bei Abo oder Hosting (Privat) | siehe [19](../docs/19-abos-hosting.md) | anteilig |

### Rechtliche Leitplanken

1. **Widerrufsbutton:** Ab 1.10.2026 (Verträge ab diesem Tag) gibt es auf jeder Seite im Fuß die Schaltfläche **„Vertrag widerrufen“**. Sie ist **ohne Anmeldung** erreichbar. Das Formular fragt Name, Bestell- oder Vertragsnummer und E-Mail ab und wird mit **„Widerruf bestätigen“** abgeschickt. Die Eingangsbestätigung geht sofort per Mail mit PDF hinaus (§ 13a FAGG). RUECKTRITT_ERKLAERT. Rücktritte per Mail, Telefon oder Brief werden genauso erfasst.
2. **Erstattung:** Spätestens 14 Tage nach Eingang, mit demselben Zahlungsmittel, einschließlich der ursprünglichen Lieferkosten (§ 14 FAGG). Der Betrag wird dem **Kundenguthaben** gutgeschrieben und normalerweise sofort aufs Bankkonto zurücküberwiesen; nie über mPAY24 oder Stripe. Wer mit Karte, Wallet oder eps gezahlt hat, stimmt dem ausdrücklich zu (Ablauf in [08](../docs/08-zahlung.md)).
3. **Gewährleistung:** Die Defekt-Gutschrift mit 10 % ist freiwillig. Die gesetzlichen Rechte bleiben unberührt; ab 1.10.2026 verlängert eine Verbesserung die Gewährleistung einmal um ein Jahr (§ 10 Abs 2a VGG).
4. **Pakete** (Laptop-, Arbeitsplatz-, NAS-, Server-Pakete) gibt es **nur für Firmen** (O-19, 6.12.2026); für Firmen gilt kein gesetzliches Rücktrittsrecht. Privatkunden sehen Pakete nicht als bestellbar.
5. **Guthaben:** verfällt nicht, nie bar, jederzeit kostenlos auszahlbar.

### Ablauf Rückgabe

1. Kunde meldet im Konto oder über den Support an. Erfasst werden Grund, Zustand und Fotos (optional).
2. ppc-core berechnet die Abholkosten und vergleicht sie mit dem Einkaufswert der Einheit aus dem Journal:
   - **Abholung:** Termin in einer Tour oder Paketabholung; RUECKNAHME in der Zustellseite mit Zustandsfotos.
   - **Keine Abholung:** Entsorgungsablauf.
3. Gutschrift über GUTSCHRIFT_ERSTELLT mit eigener Nummer; Verkaufspreis und Defekt-Zuschlag getrennt ausgewiesen.
4. Gutschrift ins Kundenguthaben (GUTHABEN_ZUGANG), danach normalerweise Rücküberweisung aufs Bankkonto (GUTHABEN_AUSZAHLUNG); auf Wunsch bleibt es für den nächsten Kauf stehen.
5. Die zurückgenommene Einheit wird geprüft: wieder verkaufbar (als „geprüfte Rückläufer“ mit Hinweis), Reklamation beim Lieferanten oder Entsorgung.

### Reklamation beim Lieferanten (RMA)

| Schritt | Umsetzung |
|---|---|
| Anlass | Defekt beim Kunden, beim Wareneingang oder bei der Prüfung einer Rücknahme |
| Anmeldung | RMA-Nummer beim Distributor (Portal, Mail oder Schnittstelle), in der Admin-App erfasst |
| Versand | Packstück mit Seriennummer; RUECKSENDUNG_LIEFERANT |
| Ergebnis | Gutschrift (LIEFERANTENGUTSCHRIFT), Tausch (neue Seriennummer, alte bleibt im Journal verknüpft) oder Ablehnung |
| Fristen | Erinnerung in der Admin-App, wenn der Lieferant nicht reagiert |
| Ertrag | Kosten und Gutschriften der Reklamation fließen in den Ertrag je Einheit |

### Datenlöschung und Entsorgung als Leistung

| Leistung | Preis | Nachweis |
|---|---|---|
| Rücknahme und Entsorgung von Elektroaltgeräten und Batterien | kostenlos | Rücknahmeschein; ENTSORGUNG |
| Datenlöschung bei Geräten (Smartphones, Tablets, Datenträger, Peripherie mit Speicher) | kostenlos | Löschprotokoll je Seriennummer (Verfahren, Datum, Person) als PDF/A; DATENLOESCHUNG |
| Datenlöschung bei PCs, Notebooks, Servern, NAS und einzelnen Datenträgern | **105 € netto je Datenträger** (Datenlöschungspauschale) | wie oben |
| Physische Vernichtung von Datenträgern auf Wunsch | nach Aufwand (105 € netto je Stunde) | Foto und Protokoll |
| Entsorgung tragbarer Großgeräte ab 10 kg | **50 € netto** (Entsorgungspauschale); leichtere Geräte und Batterien kostenlos | Rücknahmeschein |
| PC-Support | **105 € netto je Stunde**; weitere Leistungen nach Vereinbarung | Leistungsnachweis aus der Zeiterfassung |

Alle Sätze sind **netto zuzüglich USt** (Vorgabe 6.12.2026). Privatkunden sehen im Shop den Bruttopreis (126 € bzw. 60 €).

Die Rücknahme erfolgt bei Zustellung, bei Abholung in Pilgersdorf oder in einer eigenen Tour. Verfahren der Löschung: Herstellerfunktionen (Secure Erase, Crypto Erase) bzw. Überschreiben nach anerkanntem Standard (O-35).

### Entsorgung ohne Abholung

1. Privatkunden geben Elektrogeräte kostenlos bei einer öffentlichen Sammelstelle ab und bestätigen das im Konto, oder PPC nimmt die Ware bei der nächsten Tour mit.
2. Der Kunde wird aufgefordert, Daten vorher zu löschen; bei Mitnahme durch PPC gilt die Datenlöschung oben.
3. ENTSORGUNG im Journal mit Weg und Nachweis (O-06).

### Rücknahme von Altgeräten und Batterien

Als Versandhändler nimmt PPC Elektroaltgeräte und Altbatterien zurück und informiert darüber im Warenkorb und auf jeder Produktseite (EAG-VO, Batterienverordnung). Ob PPC die ARGE Elektroaltgeräte Versandhandel nutzt, wird mit der WKO geklärt (O-23).

### Kundenguthaben

Das Guthaben ist eine Verbindlichkeit gegenüber dem Kunden. Es ändert sich nur über GUTHABEN_ZUGANG, GUTHABEN_VERWENDUNG und GUTHABEN_AUSZAHLUNG. Im Konto sieht der Kunde Saldo und Bewegungen. Standard ist die Rücküberweisung aufs Bankkonto; in der Kasse kann es als Zahlart verwendet werden, auch kombiniert mit einer zweiten.

### Buchung

Gutschriften haben eigene, fortlaufende Nummern. **Defekt-Zuschlag (O-07, 6.12.2026):** 10 % vom Bruttoverkaufspreis, als Betrag einschließlich USt ausgezahlt; die USt trägt PPC, der Kunde bekommt den vollen Betrag. Auf der Gutschrift steht der Zuschlag getrennt vom Verkaufspreis. Das Erlös- bzw. Aufwandskonto legt die Steuerberatung fest (V-01).

## 11 Support, Mails und Nachverfolgung

### Tickets über das Ticketsystem

Tickets werden im **externen Ticketsystem** bearbeitet. Der Shop führt keine eigene Ticketverwaltung. Er kennt nur die Verknüpfung zwischen Ticket und Kunde, Bestellung, Vertrag oder Gerät (Schema `ticket`).

| Eingang | Weg |
|---|---|
| Kontaktformular | tannbru → M-Con → Postfach, das Ticketsystem verarbeitet |
| Kundenkonto | „Frage zu dieser Bestellung / diesem Gerät“: ppc-core übergibt an das Ticketsystem mit Kundennummer, Bestellung, Seriennummer |
| Mail, Telefon | direkt im Ticketsystem |
| MCP | Werkzeug `ticket_uebergeben` (Stub, siehe unten) |
| Admin-Entscheidungen (seit 1.0.18) | jeder offene Punkt der Admin-Seite erzeugt ein Ticket der Kategorie „Admin-Entscheidung“; die IT-Ticket-ID wird bei jeder zugehörigen Admin-Aktion gespeichert und als Link „IT-Ticket <ID>“ angezeigt; entschieden wird im Shop, danach schließt der Shop das Ticket automatisch als erledigt (über `PATCH /tickets/{ticket_id}` mit Status `erledigt` und Kommentar, umgesetzt in 1.0.20) ([48](../docs/48-admin-aufgaben-lager-lieferanten.md) Abschnitt 2.3) |

#### Ticketschnittstelle (O-24, umgesetzt in 1.0.20)

Die Gegenseite im IT-Ticketsystem ist seit 9.12.2026 gebaut (Fassung 1.0.20 dieses Plans). Der Shop spricht eine kleine, versionierte HTTP-Schnittstelle in **beide Richtungen**. Die Schlüssel trägt Wolfgang Preier auf beiden Servern ein; sie stehen nie im Git.

**Shop → Ticketsystem** (Basis `/api/v1/partner/shop`, nur diese Routen, alle signiert):

| Aufruf | Inhalt | Antwort |
|---|---|---|
| `GET /health` | – | `status: ok` (prüft Erreichbarkeit und Signatur) |
| `POST /tickets` | `shop_ref` (1–64 Zeichen, eindeutig, Idempotenz), `kunde` mit `nummer` und optional `name`, `kategorie` (`admin_entscheidung`, `bestellung`, `kunde`), `prioritaet` (`P1`–`P4`), `betreff`, `text`, optional `bezug` (`art`, `id`, `url`, z. B. Bestellung B-77) und `fristhinweis` (Datum). Unbekannte Felder werden abgelehnt. | 201 mit Ticket; gleiche `shop_ref` noch einmal: 200 mit demselben Ticket und `neu: false` |
| `GET /tickets/{ticket_id}` | – | Ticket (siehe unten) |
| `GET /tickets?kunde={kundennummer}` | – | Liste der Tickets dieses Kunden |
| `POST /tickets/{ticket_id}/kommentare` | `text`, optional `autor` | 201; geschlossenes Ticket: 409 |
| `PATCH /tickets/{ticket_id}` | `status` (`erledigt`, `hinfaellig`, `offen` zum Wiederöffnen), optional `kommentar` (Entscheidung, Admin, Zeitpunkt) | Ticket mit neuem Status; zweiter gleicher Aufruf ändert nichts; geschlossenes Ticket wieder öffnen: 409 („geschlossen bleibt geschlossen“, neues Ticket anlegen) |
| `DELETE /kunden/{kundennummer}` | Löschantrag nach Kap. 39 | Anzahl der Tickets, deren Kundenbezug entfernt wurde |

Ein Ticket kommt immer in derselben Form zurück: `ticket_id` (Form `JJ-NNNN`, z. B. `26-0091`), `nummer`, `shop_ref`, `status` (`offen`, `in_arbeit`, `inaktiv`, `abgelaufen`, `erledigt`, `geschlossen`), `prioritaet`, `kategorie`, `betreff`, `link`, `erstellt`, `geaendert`, `geschlossen`, `neu`. Der Shop speichert `ticket_id` und `link` an der Admin-Aktion und zeigt den Link „IT-Ticket <ticket_id>“ (Kap. 48 Abschnitt 2.3). Der Link führt auf die Ticketseite für Mitarbeiter, nicht für Kunden.

`erledigt` und `hinfaellig` merken den Abschluss vor; das Ticketsystem schließt und archiviert vorgemerkte Tickets am nächsten Werktag um 23:00 Uhr. Für den Shop gilt das Ticket ab der Vormerkung als erledigt.

**Ticketsystem → Shop** (Webhook an `https://konto.ppcshop.online/hooks/tickets`, hinter sedat, signiert mit dem zweiten Schlüssel). Körper `{ id, event, zeit, daten }`; `daten` enthält `ticket_id`, `shop_ref` und je nach Ereignis `status`, `vorher`, `fazit` oder `text`:

| Ereignis | Wann |
|---|---|
| `ticket.status_geaendert` | neuer Status im Ticketsystem (nicht, wenn der Shop ihn selbst gesetzt hat) |
| `ticket.antwort` | Rückfrage eines Mitarbeiters, mit Text → offener Punkt bzw. Aufgabe in der Admin-App |
| `ticket.geschlossen` | Ticket geschlossen, mit Fazit |
| `ticket.frist` | Frist des Tickets abgelaufen → Aufgabe in der Admin-App (Kap. 42) |

Antwortet der Shop nicht mit 2xx, wiederholt das Ticketsystem nach 1, 2, 4 … Minuten, höchstens alle 6 Stunden; die `id` bleibt gleich, der Shop verwirft Doppelte (Kap. 40).

| Regel | Festlegung |
|---|---|
| Signatur | Kopfzeilen `X-PPC-Zeit` (Unix-Sekunden), `X-PPC-Nonce` (16–128 Zeichen `A-Z a-z 0-9 _ -`), `X-PPC-Signatur` = HMAC-SHA-256 (Hex) über `METHODE\nPFAD_MIT_ABFRAGE\nZEIT\nNONCE\nSHA256_HEX(KÖRPER)`; Zeitfenster 300 s; Nonce 24 h gespeichert |
| Schlüssel | je Richtung ein eigener Schlüssel, mindestens 32 Zeichen; ohne Schlüssel ist die Schnittstelle aus |
| Netz | TLS 1.3; nur erlaubte Quell-Adressen (leere Liste sperrt); 120 Anfragen pro Minute |
| Idempotenz | `shop_ref` bzw. Webhook-`id` dauerhaft eindeutig (Kap. 40) |
| Datenschutz | E-Mail und Telefon des Kunden gehen **nicht** ins Ticketsystem, der Kontakt läuft über den Shop; der Text enthält nur, was der Admin zur Entscheidung braucht; Löschung nach Kap. 39 über `DELETE /kunden/…`; AV-Vertrag nötig, wenn das Ticketsystem für PPC von Dritten betrieben wird |
| Anhänge | noch nicht; Belege bleiben im Shop und werden über den Bezug verlinkt |
| Ausfall | ist das Ticketsystem nicht erreichbar, legt der Shop das Ticket in eine Warteschlange und schickt zusätzlich eine Mail an das Support-Postfach; die Statusseite zeigt Orange |
| Version | `/api/v1/…`; Testsimulator `ticket-sim` im Shop (Kap. 31) bildet genau diese Aufrufe nach |

Im öffentlichen MCP gibt es `ticket_uebergeben` als Stub: ohne Anmeldung keine Personendaten; das Werkzeug antwortet mit dem Kontaktweg und einem Link zum Kontaktformular. Die Schnittstelle oben ist dafür der Adapter.

**Rechtliches:** Rücktrittserklärungen und Gewährleistungsfälle, die über das Ticketsystem eingehen, müssen im Shop erfasst werden (Fristen, Journal). Das geschieht zum Start manuell in der Admin-App, später über die Schnittstelle.

### KI-Assistent im Support (optional, später)

Ein lokaler Assistent darf Antworten vorschlagen (Lieferzeit, Rückgabe, Kompatibilität). Er kennzeichnet sich als KI (Art 50 KI-VO), übergibt auf Wunsch an einen Menschen und sagt nichts zu Preisen, Rabatten, Recht oder Kulanz, was nicht aus den Daten stammt.

### Mails

Alle Mails gehen über M-Con. **Texte und Anhänge erzeugt ppc-core** (askama für den Text, ppc-docgen für PDFs) und übergibt sie fertig über die HMAC-API. M-Con bleibt unverändert; Anhänge kann es bereits.

| Mail | Auslöser | Anhang |
|---|---|---|
| Konto bestätigen | Registrierung | – |
| Opt-in bestätigen | Newsletter, Alarm | – |
| Bestellbestätigung | Bestellung | Bestellung (PDF/A), AGB, Rücktrittsbelehrung, Muster-Formular |
| Vertragsbestätigung | Abo, Hosting | Vertrag, Leistungsbeschreibung, AGB, ggf. AV-Vertrag |
| Zahlung eingegangen | ZAHLUNG_EINGEGANGEN | – |
| Rechnung | RECHNUNG_ERSTELLT | Rechnung (PDF/A), E-Rechnung (ebInterface) nach Wahl des Kunden |
| Vorabinformation Lastschrift | Lastschrift geplant | – |
| Zahlungserinnerung, Mahnung | Mahnwesen | Mahnung (PDF/A) |
| Sperrankündigung, Sperre | Mahnwesen | – |
| Zustellung heute, Zeitfenster | Tourenfreigabe | – |
| Übergabe bestätigt, abgestellt | UEBERGABE, ABGESTELLT | Lieferschein (PDF/A), Foto bei Abstellung |
| Paket versandt | PAKET_VERSANDT | Link zur Sendungsverfolgung |
| Lieferverzug | neue Prognose | – |
| Eingang Ihres Widerrufs | RUECKTRITT_ERKLAERT | Bestätigung (PDF/A) |
| Gutschrift, Erstattung | GUTSCHRIFT_ERSTELLT | Gutschrift (PDF/A) |
| Löschprotokoll | DATENLOESCHUNG | Protokoll (PDF/A) |
| Preis- oder Verfügbarkeitsalarm | Alarm ausgelöst | – |
| Newsletter | Versand | – (Abmeldelink) |
| Verlängerung, Preisanpassung, Kündigungsbestätigung | Vertrag | Bestätigung (PDF/A) |

Der Hash jeder rechtlich relevanten Mail kommt als **MAIL_ANGENOMMEN** ins Journal (aus `content_sha256` der M-Con-Antwort und dem Webhook `sent`); `sent` heißt nur „vom eigenen Server angenommen“. Meldet der Empfängerserver die Annahme, folgt MAIL_ZUGESTELLT (Korrektur 1.0.5, [42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 8). SPF, DKIM und DMARC sind gesetzt.

### Auftrags- und Sendungsverfolgung

Das Konto zeigt je Bestellung und je Vertrag eine Zeitleiste aus den Journal-Ereignissen: bestellt, bezahlt, beim Lieferanten bestellt, eingetroffen, Tour geplant, zugestellt oder versandt, Rechnung, Rückgabe, Gutschrift, Tickets.

| Quelle | Aktualisierung |
|---|---|
| eigene Ereignisse | sofort |
| Lieferant | mit Feed bzw. DESADV |
| Paketdienst | alle 2 Stunden bzw. Webhook |
| Ticketsystem | über die Schnittstelle, sobald vorhanden |

## 12 Buchführung, BMD, Belege, E-Rechnung und OSS

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-17, A-27, A-36).

> **Verbindlich (seit 1.0.5):** Aufbewahrung je Dokumentart (OSS-Aufzeichnungen 10 Jahre, [39](../docs/39-datenklassen-loeschung.md)). PDF/A, XML-Schema und Rechnungsprofile werden getrennt geprüft, aus einem einzigen Rechnungsdatenmodell `beleg/1` ([40](../docs/40-ausfallmodell-integritaet.md)).

### Aufgabenteilung

PPC führt die Grundaufzeichnungen (Journal) und erstellt alle Ausgangsbelege. Steuerberatung übernimmt in BMD NTCS Buchhaltung, Umsatzsteuervoranmeldung, Zusammenfassende Meldung, **OSS-Erklärung** und Abschluss. Kontoauszüge gehen als camt.053 von der Bank an die Steuerberatung; PPC liest sie zusätzlich über EBICS.

![Übergabe an die Steuerberatung](../diagramme/08_bmd_uebergabe.png)

### Belege

| Beleg | Kreis | Besonderheit |
|---|---|---|
| Rechnung | AR | Inland, ig Lieferung, Reverse Charge, OSS |
| Anzahlungsrechnung, Schlussrechnung | AR | Serverprojekte, Pakete mit Einrichtung; Schlussrechnung zieht Anzahlungen ab |
| Teilrechnung | AR | nur bei Firmen, bei Teillieferung |
| Abo- und Vertragsrechnung | AR | Leistungszeitraum je Position ([19](../docs/19-abos-hosting.md)) |
| Rechnungskorrektur | GU | Bezug auf Originalrechnung; nie Änderung der Originalrechnung |
| Gutschrift | GU | Rückgabe, Defekt-Zuschlag |
| Mahnung | – | Beleg für Mahnspesen und Zinsen |
| Lieferschein, Übergabenachweis, Löschprotokoll | – | Nachweise |
| Eingangsrechnung | ER | Distributoren, Spesen, Entsorgung, Rechenzentrum |

### Rechnungsvorlagen (PDF/A)

Rechnungen, Gutschriften, Mahnungen, Lieferscheine, Bestätigungen und Angebote erzeugt **`ppc-docgen`** aus **grafisch gestaltbaren Vorlagen**.

| Eigenschaft | Umsetzung |
|---|---|
| Engine | **Typst** als Rust-Bibliothek: Vorlagen als Textdateien mit Layout, Schriften, Logo, Farben, Tabellen, Seitenumbruch, Kopf- und Fußzeilen; Daten als strukturierte Eingabe |
| Ausgabe | **PDF/A-3b** mit eingebetteter E-Rechnung (O-36 entschieden), Schriften eingebettet |
| Gestaltung | Vorlagen liegen im Repository (`vorlagen/belege/`), versioniert; Vorschau in der Admin-App mit Beispieldaten; Freigabe einer neuen Vorlagenversion mit Passkey |
| Pflichtangaben | Prüfung vor dem Erzeugen (§ 11 UStG): fehlt ein Merkmal, entsteht kein Beleg |
| Zusätze | EPC-QR-Code, Zahlart-Rabatt bzw. Skonto, Hinweis Gewährleistung, Leistungszeitraum, Vermerke (ig Lieferung, Reverse Charge, OSS-Land) |
| Nachweis | Hash des PDFs im Journal; Vorlagenversion im Beleg vermerkt |

### E-Rechnung (ab Start, eingebettet)

**Vorgabe (6.12.2026):** E-Rechnung wird **eingebettet**. Der Webshop erfüllt ab dem ersten Tag alle heute bekannten rechtlichen Maßnahmen, Vorschriften und Gesetze, auch solche, die erst später verpflichtend werden.

Stand der Rechtslage (geprüft 6.12.2026): In Österreich gibt es **noch keine inländische B2B-Pflicht** zur strukturierten E-Rechnung; der Gesetzgeber wartet ab. Eine PDF-Rechnung ist eine elektronische Rechnung, wenn der Empfänger zustimmt (§ 11 UStG). Pflicht ist die strukturierte E-Rechnung an den **Bund** (E-Rechnung.gv.at). Mit **ViDA** (RL (EU) 2025/516) gilt ab **1.7.2030** für innergemeinschaftliche B2B-Umsätze: strukturierte Rechnung nach EN 16931, ausgestellt binnen 10 Tagen, **Meldung in nahezu Echtzeit** statt Zusammenfassender Meldung; eine Zustimmung des Empfängers ist dann nicht mehr nötig. Der Plan baut das schon jetzt so, dass 2030 nur noch die Meldung eingeschaltet wird.

| Teil | Festlegung |
|---|---|
| **Jede Rechnung** | **PDF/A-3b** mit **eingebetteten** XML-Dateien (O-36 entschieden): `factur-x.xml` (CII, Profil EN 16931, von Empfängern in der ganzen EU lesbar) und `ebinterface.xml` (ebInterface 6.1, österreichischer Standard), beide als zugeordnete Dateien (`AFRelationship=Alternative`) |
| Prüfung vor dem Versand | veraPDF (PDF/A-3b), Schematron EN 16931 und Factur-X, ebInterface-Schema; fehlt etwas, entsteht kein Beleg |
| Firmen in AT | PDF/A-3 mit eingebetteter XML per Mail und im Konto; auf Wunsch zusätzlich über Peppol |
| Bund, Länder, öffentliche Auftraggeber | **Peppol BIS Billing 3.0 (UBL)** über **ecosio**; E-Rechnung.gv.at nimmt Peppol an. Rückfall: Upload von ebInterface im USP |
| Firmen in der EU | Peppol BIS Billing 3.0 (UBL) über ecosio, wenn der Empfänger im Peppol-Verzeichnis steht; sonst PDF/A-3 mit eingebetteter XML |
| Privatkunden | PDF/A-3 (die eingebettete XML stört nicht) |
| ViDA ab 1.7.2030 | Datenmodell enthält bereits alle Felder der digitalen Meldung; Meldeweg wird eingeplant, sobald Österreich ihn festlegt |
| Eingangsrechnungen | Lieferanten können über Peppol an PPC senden; ecosio liefert sie über die API an ppc-core, von dort ins BuErf-Paket |

#### Peppol über ecosio (O-37)

| Punkt | Festlegung |
|---|---|
| Anbieter | **ecosio** (österreichischer Peppol-Zugangspunkt) |
| Anbindung | **Adapter `ppc-peppol`** in ppc-core über die API von ecosio: Rechnung senden, Zustell- und Fehlerstatus abholen (Message Level Response), Eingangsrechnungen abholen, Teilnehmer im Peppol-Verzeichnis nachschlagen. Genaue API-Beschreibung, Testzugang und Kosten kommen mit dem Angebot (V-14). |
| Austauschbar | Rust-Trait `PeppolZugang`; ein anderer Zugangspunkt braucht nur einen neuen Adapter |
| Journal | ERECHNUNG_UEBERMITTELT, ERECHNUNG_ZUGESTELLT, ERECHNUNG_ABGELEHNT, EINGANGSRECHNUNG_EMPFANGEN mit Hash der XML |
| Test ohne Partner | `peppol-sim` mit derselben Schnittstelle ([31](../docs/31-schnittstellentests-risiko.md), IF-05) |

Das Rechnungsmodell in ppc-core enthält alle Felder von EN 16931. ebInterface, Factur-X (CII) und UBL entstehen aus demselben Modell.

#### Alle bekannten Vorschriften ab Start

Grundlage ist das Rechtsregister in [recht/README.md](../recht/README.md). Jede Pflicht dort hat eine Umsetzung im Plan **und** ein Testszenario; Pflichten mit späterem Stichtag (ViDA 2030, CRA 11.12.2027) werden trotzdem ab Start erfüllt, soweit das technisch möglich ist. In 0.5.4 ergänzt: Daten-Verordnung (Data Act), Recht auf Reparatur, Ökodesign-Verordnung, NIS-2 (Prüfung, ob PPC betroffen ist), Digital Services Act (Prüfung).

### BuErf-Paket

Die Spezifikation steht in [bmd/buerf-spezifikation.md](../bmd/buerf-spezifikation.md). Kurz:

1. Ein Paket je Monat: `personenkonten.csv`, `buchungen.csv`, alle Beleg-PDFs flach im selben Ordner, Kontrollliste, Manifest mit SHA-256, Signatur (über ppc-signer).
2. BMD NTCS importiert über *FIBU → Buchen → Import Buchungen* (Vorerfassung); die Dateinamen-Spalte verknüpft die PDFs.
3. Neue Personenkonten vorher über *Import PK variabel*.
4. Ein exportierter Monat ist festgeschrieben. Korrekturen im nächsten Paket.
5. EXPORT_BUERF mit Paket-Hash, BUERF_QUITTUNG bei Rückmeldung.

Die optionale **BuErf-Brücke** bleibt ein eigenes Projekt ([bmd/bruecke](../bmd/bruecke/README.md)).

### Was exportiert wird

| Vorgang | Belegkreis |
|---|---|
| Ausgangsrechnungen (Inland, ig Lieferung, Reverse Charge, OSS je Land) | AR |
| Gutschriften, Rechnungskorrekturen | GU |
| Guthabenbewegungen (Zugang, Verwendung, Auszahlung) | ST |
| Eingangsrechnungen, Spesen, Entsorgung | ER |
| Stripe: Zahlungen, Gebühren, Auszahlungen (Verrechnungskonto) | ST/ER |
| SEPA-Lastschriften und Rücklastschriften | aus camt.053 der Bank (Steuerberatung) |
| Hosting-Hardware: Zugang, Abgang (Anlagevermögen) | Liste für die Steuerberatung |

### Umsatzsteuer und EU-OSS

| Thema | Umsetzung |
|---|---|
| Leistungsort | Regel je Leistungsart (Ware, Montage, Dienstleistung, elektronische Dienstleistung, Vermietung beweglicher Sachen, Colocation) und Kundenart; als Tabelle in Schema `steuer`, nicht im Code |
| Elektronische Dienstleistungen an Privat im EU-Ausland | bis 10.000 € EU-weit im Vor- und laufenden Jahr: AT 20 %; darüber Steuer des Wohnsitzlandes über OSS |
| Schwellenwert | laufende Summe in `sicht`; Warnung bei 80 %, OSS_SCHWELLE_ERREICHT bei Überschreiten; ab dann automatisch Steuer des Wohnsitzlandes |
| Wohnsitznachweis | zwei sich nicht widersprechende Nachweise (Rechnungsadresse, Bankland des Mandats bzw. Kartenland, IP-Land) gespeichert |
| Steuersätze | Tabelle je Land und Steuersatzart mit Gültigkeit; Pflege in der Admin-App; Quelle: EU-Datenbank TEDB (O-39) |
| Meldedaten | Quartalsweise Aufstellung je Land und Satz für die Steuerberatung; OSS_MELDEDATEN_ERSTELLT |
| Zukunft | OSS wird erweitert (ViDA); die Regeltabelle erlaubt neue Fälle ohne Codeänderung |

### Zusammenfassende Meldung

Für jede steuerfreie ig Lieferung und jede Reverse-Charge-Leistung an EU-Firmen liefert ppc-core je Meldezeitraum UID und Betrag. Die Rechnung trägt die Vermerke und beide UIDs.

### Inventur und Bestandsbewertung

| Thema | Umsetzung |
|---|---|
| Bestand | aus dem Journal je Einheit (Seriennummer, Lagerort, Einstandskosten) |
| Lagerorte | Pilgersdorf, unterwegs (Tour), beim Lieferanten (RMA), beim Kunden (Mietgerät) |
| Stichtagsinventur | zum Bilanzstichtag Zählliste aus der Admin-App, Scan der Seriennummern; Abweichungen als KORREKTUR mit Begründung; INVENTUR (§§ 191 f. UGB) |
| Bewertung | Einstandskosten je Einheit; Abwertung für Rückläufer und veraltete Ware nach Regel mit der Steuerberatung (V-11) |
| Übergabe | Inventurliste mit Bewertung als PDF/A und CSV an die Steuerberatung |

### Abstimmung mit der Steuerberatung (vor dem ersten Export)

| Punkt | Inhalt |
|---|---|
| Importmodell | Spaltennamen, Kodierung, Soll/Haben-Konvention, Textlänge |
| Kontenplan | Erlöse 20 %, ig Lieferung, Reverse Charge, OSS je Land, Wareneinsatz, Hosting, Colocation, Zahlungsanbieter (Stripe, mPAY24), Kundenguthaben, Kulanz, Entsorgung, Mahnspesen, Verzugszinsen |
| Steuercodes | Inland, ig Lieferung, Reverse Charge, OSS, Vorsteuer |
| Buchungssymbole | AR, GU, ER, ST oder die Kürzel von der Steuerberatung |
| Personenkonten | Nummernkreise, Übernahme bestehender Kunden (O-40) |
| Mandantenarchiv | angelegt |
| Übergabeweg | Brücke, BMD Com oder SFTP |
| Defekt-Zuschlag | 10 % vom Bruttopreis, USt trägt PPC (O-07 entschieden); nur noch Konto festlegen |
| Papieroriginale | Vernichtung nach Scan zulässig? (O-05) |
| OSS | Registrierung, Meldeweg (O-39) |

Ein fehlerfreier Testimport eines Probemonats ist Voraussetzung für Start 1.

## 13 Administration (Windows-App)

### Aufbau

Die Admin-App ist eine Windows-Anwendung in WPF, C#, .NET 10 LTS, MVVM. Sie ist **strikt vom Kern getrennt**: Sie spricht **nur** mit der Admin-API und dem Admin-MCP von ppc-core. Auf dem Arbeitsplatz liegen keine Datenbank-Zugangsdaten und keine Geschäftslogik, nur Darstellung und Eingabe.

Diese Trennung hält zwei Wege offen:
- KI-Werkzeuge im Büro können dieselben Funktionen über den Admin-MCP nutzen.
- Admin-App und CurdCMS können später zu einem Produkt zusammenwachsen, ohne den Kern zu ändern. Die Template-Sprache wird dann Liquid ([03](../docs/03-webseiten-seda.md)).

| Bereich | Funktionen |
|---|---|
| **Offene Punkte** (Startseite, seit 1.0.18) | alles, was ein Admin entscheiden muss: offene Bestellungen und Freigaben, Preisfreigaben, Mindestlager unterschritten, Lieferantenprobleme, Zahlungen, Fristen, Pflichten; je Punkt Frist, Priorität, Schaltflächen für die Entscheidung und Link zum Ticket im IT-Ticketsystem ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)) |
| Katalog | Produkte, Merkmale, Kategorien, Artikelgruppen, Bilder, 3D-Modelle, Pflichtangaben, Kompatibilitätsmerkmale, Zuordnung zu Händlerartikeln, Seiten neu erzeugen, Prüfung „veröffentlichbar“ |
| Pakete | Paket-Editor: Stückliste aus Produkten und Dienstleistungen, Wahlpositionen, automatischer Preis, Kompatibilitätsprüfung, Vorschau |
| Beschaffung | **Lieferanten mit Kategorie** (bevorzugt, nur wenn nötig, vermeiden; je Artikel abweichend), **Lagerregel je Artikel und Lager** (Mindestlager oder „extern genügt“), Nachbestellvorschläge, Feeds, Laufprotokolle, Lieferantenbestellungen mit Bestellversuchen, Wareneingang mit Seriennummern und Etikettendruck auf dem DYMO LabelWriter 5XL am LAN ([09](../docs/09-lieferung.md)), Reklamationen beim Lieferanten |
| Preise | Regeln, Vorschläge freigeben, Kundenkonditionen, **Zahlart-Rabatte je Artikel, Gruppe, Kunde**, Aktionen, **Marktpreise mit Verlauf** |
| Kunden | Konten, Firmen und Firmenbenutzer, Freigabe für Rechnungskauf, Kreditlimit, UID-Prüfungen, SEPA-Mandate, Sperren, Direktkunden, DSGVO-Anfragen |
| Aufträge | Bestellungen, Angebote, Rechnungen, offene Posten, Skonto, **Mahnwesen**, Zahlungsabgleich (camt, Stripe), Rückbuchungen |
| Verträge | Abos, Hosting, Colocation: anlegen, ändern, verlängern, kündigen, sperren; Abrechnungslauf; Hosting-Hardware und Colocation-Geräte |
| Lieferung | Touren planen und freigeben, Zustell-Konten und Passkeys sperren, Pakete, Lieferstörungen |
| Rückgaben | Widerrufe, Abholungen, Datenlöschung, Entsorgung, Gutschriften, Guthaben, Rücküberweisungen |
| Support | Liste der verknüpften Tickets im Ticketsystem, Erfassung von Widerrufen und Gewährleistungsfällen aus Tickets |
| Marketing | Newsletter schreiben und versenden (nur an bestätigte Empfänger), Alarme, Feeds |
| Belege | Archiv, Vorlagen mit Vorschau und Freigabe, Papierausnahmen |
| Journal | nur lesen: Ereignisse je Einheit, Charge, Vorgang, Vertrag; Ergebnis von ppc-verify; Siegel; Storno als eigene Aktion |
| Buchführung | Monatsabschluss, BuErf-Paket, OSS-Meldedaten, Inventur, Status der Brücke |
| Statistik | Besuche, Suchbegriffe, Umsatz, Ertrag je Einheit ([21](../docs/21-marketing.md)) |
| Betrieb | Dienststatus, Feed- und Crawler-Alarme, Siegel, Zertifikatsabläufe, seda-Speicher |

### Sicherheit

1. Verbindung zu `admin.ppcshop.online` über TLS 1.3 mit X25519MLKEM768. Erreichbar **nur aus dem lokalen Büronetz** (O-30, 8.12.2026). Von außen nur über das VPN des Büros direkt ins Büronetz; das ist Infrastruktur des Büros, nicht des Shops. Externe Zugriffe laufen über ein Internet-Transportnetz ohne Verbindung zum Admin-Netz. Keine eigenen Zertifikate.
2. Anmeldung mit **Passkey** (Windows Hello oder FIDO2-Schlüssel) über die WebAuthn-Schnittstelle von Windows.
3. **Entschieden 7.12.2026 (O-82, Wolfgang Preier):** Es gelten die **vier Admin-Stufen** aus [41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 4. Stufe 1 (Lesen) und Stufe 2 (gewöhnliche Änderungen, Audit und ADMIN_AKTION im Journal) ohne erneute Bestätigung; Stufe 3 (Preisfreigabe, Storno, Rechnung, Erstattung bis 1.000 €) mit erneuter Passkey-Bestätigung oder Freigabesitzung bis 15 min; Stufe 4 (Bankverbindung, Auszahlungskonten, Erstattung über 1.000 €, Schlüssel, Admin-Zugänge, Massenlöschung) mit servergebundener Transaktionsbestätigung, Kontrolle am zweiten Gerät, nicht synchronisierbarem Hardware-Schlüssel und 24 h Wartezeit. Die frühere Regel „jede ändernde Aktion mit Passkey bestätigt“ entfällt.
4. Kritische Aktionen verlangen eine Begründung und, sobald es mehrere Personen gibt, eine zweite Person:
   - Preisfreigabe außerhalb der Schutzregel
   - Storno
   - Rücküberweisung von Guthaben
   - Bestellfreigabe über der Bestellgrenze
   - Freigabe für Rechnungskauf, Kreditlimit
   - Sperre und Entsperrung
   - Freigabe einer Belegvorlage
5. Rollen für spätere Mitarbeiter: Verwaltung, Zustellung, Buchhaltung (nur lesen), Technik.
6. Verteilung als MSIX-Paket, signiert mit einem **OV-Code-Signing-Zertifikat von DigiCert oder GlobalSign** (Entscheidung 6.12.2026, O-41). Der Schlüssel liegt nach den Regeln des CA/Browser-Forums auf einem Hardware-Token bzw. im Cloud-HSM des Anbieters (DigiCert KeyLocker bzw. GlobalSign-Cloud-Signatur), nie als Datei. Die Laufzeit ist begrenzt (höchstens rund 15 Monate), daher jährlicher Wechsel im Betriebshandbuch. Signiert wird beim Release-Bau auf dem Build-Rechner; zusätzlich signiert ppc-signer das Release-Manifest. Bau per PowerShell. Das ist kein Widerspruch zu „keine eigene PKI“: Das Zertifikat stammt von einer öffentlichen Stelle.

### Admin-MCP

Der Admin-MCP bietet dieselben Funktionen wie die Admin-API als MCP-Werkzeuge, mit derselben Anmeldung und derselben Bestätigung je Admin-Stufe ([41](../docs/41-architektur-sicherheit-pruefung.md), O-82). Lesende Werkzeuge (Berichte, Suche, Status) dürfen KI-Assistenten im Büro ohne Bestätigung nutzen, ändernde nie ohne Passkey.

### Tests

Die Admin-App wird über FlaUI getestet. Dieselben Abläufe stehen in `ppc-test-mcp` als Werkzeug `admin_aktion` zur Verfügung (mit Test-Passkey auf Staging).

## 14 Sicherheit und post-quanten-sichere Kryptografie

> **Verbindlich (seit 1.0.5):** Welche Verfahren je Schnittstelle wirklich für Schlüsselaustausch, Authentifizierung, Daten und Signatur gelten, steht in [41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 3. X25519MLKEM768 schützt den Schlüsselaustausch; die Authentifizierung über Let's-Encrypt-Zertifikate und Passkeys bleibt klassisch. Ein PQC-Zertifikat von Let's Encrypt ist keine Abhängigkeit. Admin-Bestätigungen nach den vier Stufen aus Kapitel 41.

![Verbindungen und Kryptografie](../diagramme/04_netz_krypto.png)

### Grundsatz: keine eigene PKI

Es gibt keine eigene Zertifizierungsstelle. Identitäten entstehen auf drei Wegen:

| Wer | Wie |
|---|---|
| Server und Dienste nach außen und innen | **Zertifikate von Let's Encrypt** über ACME DNS-01, auch für interne Namen unter der eigenen Domain |
| Personen (Kunden, Zusteller, Admin) | **Passkeys** (WebAuthn) |
| Dienst zu Dienst | **private Geheimnisse**: HMAC-signierte Anfragen mit Zeitstempel und Nonce (Muster M-Con), Passwörter für PostgreSQL (scram-sha-256) |

Siegel, Manifeste, Releases und BuErf-Pakete signiert `ppc-signer` mit eigenen Schlüsselpaaren (Ed25519 und ML-DSA-65). Das sind Signaturschlüssel, keine Zertifikate. Die öffentlichen Schlüssel sind veröffentlicht.

### Verfahren je Verbindung

| Verbindung | Schlüsselaustausch | Authentisierung |
|---|---|---|
| Browser → sedat, ppc-edge, ppc-payhook, ppc-mcp, tannbru | TLS 1.3, **X25519MLKEM768** bevorzugt, X25519 als Rückfall | Let's-Encrypt-Zertifikat (ECDSA); Kunden mit Passkey bzw. Sitzung |
| sedat → seda | Loopback, PROXY-Protokoll | Peer-Allowlist |
| ppc-edge, ppc-payhook, ppc-mcp → ppc-core | TLS 1.3, X25519MLKEM768 | Let's-Encrypt-Zertifikat von ppc-core; HMAC-Signatur je Anfrage |
| ppc-core → PostgreSQL | TLS 1.3, X25519MLKEM768 (OpenSSL 3.5) | Let's-Encrypt-Zertifikat; scram-sha-256 |
| ppc-core, ppc-ledger → ppc-signer | TLS 1.3, X25519MLKEM768 | HMAC je Client und Zweck |
| Admin-PC → admin.ppcshop.online | TLS 1.3 über die Windows-TLS-Bibliothek; hybrid bevorzugt, X25519 als Rückfall (O-13 entschieden) | Passkey; Bestätigung je Admin-Stufe ([41](../docs/41-architektur-sicherheit-pruefung.md), O-82); nur aus dem Büronetz (O-30) |
| Zustellseite im Browser → konto.ppcshop.online | TLS 1.3 | Passkey mit Zusteller-ID; Passwortsafe mit aus dem Passkey abgeleitetem Schlüssel (PRF) verschlüsselt |
| ppc-bank → Bank | EBICS 3.0 über TLS | EBICS-Schlüssel der Bank |
| Siegel, Manifeste, Releases, BuErf-Pakete | – | Ed25519 **und** ML-DSA-65, beide Pflicht |
| Sicherungen | Sache des Rechenzentrums; Datenbanksicherungen zusätzlich mit AES-256-GCM, Schlüssel gekapselt mit ML-KEM-768 + X25519 | – |

**Rückfall auf ältere Kryptografie (O-13, entschieden 6.12.2026):** Im ersten Schritt wird **immer die höchstmögliche Sicherheit mit PQC** ausgehandelt. Weil die Umstellung aller Gegenstellen dauert, ist ein **Rückfall** eingebaut:

| Verbindung | Bevorzugt | Rückfall | Regel |
|---|---|---|---|
| Browser, Apps, Partner → Eingang | X25519MLKEM768 | X25519, dann secp256r1 (nur TLS 1.3) | erlaubt; jede Verbindung mit Rückfall wird gezählt (Kennzahl je Name), Anteil öffentlich auf der Transparenzseite |
| Admin-PC (Windows, .NET 10) → `admin` | X25519MLKEM768: Windows 11 24H2/25H2 kann die hybride Gruppe in Schannel seit dem Update vom 26.5.2026 (KB5089573), **standardmäßig aus**; auf allen Admin-PCs per Gruppenrichtlinie „ECC Curve Order“ bzw. `Enable-TlsEccCurve` einschalten (nicht mit dem alten FIPS-Modus vereinbar) | X25519 | Test in Modulwoche 1; sobald alle Admin-PCs hybrid aushandeln, Rückfall für `admin` abschalten |
| Dienst → Dienst (beide Seiten eigen) | X25519MLKEM768 | – | **kein Rückfall**: beide Seiten sind eigener Code |
| PostgreSQL | X25519MLKEM768 (OpenSSL 3.5) | X25519 | nur bis zur Umstellung der Client-Bibliothek; Datum im Betriebshandbuch |
| Bank (EBICS), Stripe, mPAY24, ecosio, Paketdienst | was der Partner anbietet, hybrid bevorzugt | klassisch | erlaubt, der Partner bestimmt; Kennzahl je Partner |
| Siegel, Manifeste, Releases | Ed25519 **und** ML-DSA-65 | – | kein Rückfall, beide Signaturen Pflicht |

Ein Rückfall wird nie still hingenommen: Die Statusseite zeigt intern Orange, wenn eine Verbindung, die schon hybrid lief, plötzlich klassisch aushandelt (möglicher Herabstufungsangriff).

**Kein VPN:** Der Shop verwendet kein VPN. Jede Verbindung ist selbst mit TLS 1.3 und X25519MLKEM768 post-quanten-sicher verschlüsselt.

**Warum hybrid:** ML-KEM und ML-DSA sind standardisiert (FIPS 203, 204). Hybride Verfahren bleiben sicher, solange eines der beiden hält. Verbindungen mit Kundendaten sollen auch später nicht entschlüsselbar sein. Siegel müssen mindestens sieben Jahre prüfbar bleiben.

**Passkeys und Zertifikate** nutzen heute klassische Signaturen. Für die Anmeldung ist das unkritisch, weil ein Angreifer die Signatur in Echtzeit fälschen müsste. Let's Encrypt plant post-quanten-sichere Zertifikate (Merkle Tree Certificates) für 2027; sedat und sedat-kern ziehen nach, sobald sie verfügbar sind.

**Änderungen bei Let's Encrypt (Stand Dezember 2026), die der Plan berücksichtigt:**

| Änderung | Datum | Folge für PPC |
|---|---|---|
| keine Zertifikate mehr für **TLS-Client-Authentifizierung** | seit 11.2.2026 (Profil `tlsclient` entfernt am 8.7.2026) | keine Folge: Dienste weisen sich untereinander mit HMAC aus, nicht mit Client-Zertifikaten; `upstream_mtls` in sedat wird nicht mit Let's-Encrypt-Zertifikaten verwendet |
| kein OCSP mehr, nur noch Sperrlisten (CRL) | seit 7.5.2025 | keine OCSP-Abfrage einplanen |
| Laufzeit **64 Tage**, später **45 Tage**; Wiederverwendung der Domain-Prüfung nur noch 10 Tage bzw. 7 Stunden | 10.2.2027 bzw. 16.2.2028 | Erneuerung nur automatisch mit ARI (sedat kann das); Kennzahl „Restlaufzeit“ alarmiert ab 10 Tagen; DNS-01 muss jederzeit ohne Handgriff funktionieren (API-Schlüssel des DNS-Anbieters nur für `_acme-challenge`) |

### Härtung

1. **Dienste:** eigener Systembenutzer je Dienst, systemd-Sandboxing (`ProtectSystem=strict`, `NoNewPrivileges`, `PrivateTmp`, `SystemCallFilter`), Landlock und seccomp aus sedat-kern.
2. **Netz:** nftables; Edge-VM nur 443 von außen; App-VM, Signier-VM und Daten-VM nur aus den vorgesehenen Zonen.
3. **Geheimnisse:** nur als systemd-Credentials, nie im Repository. Das Repository ist öffentlich; ein Prüfschritt in der CI sucht nach Geheimnissen (`gitleaks` o. Ä.).
4. **Lieferkette:** `cargo-deny` und `cargo-audit` in jedem Build, gesperrte Abhängigkeiten, SBOM (CycloneDX) je Release, signierte Releases (ppc-signer), reproduzierbare Builds; Einzelheiten und Abläufe seit 1.0.10 in [46](../docs/46-lieferkette-sicherheitsnachweise.md).
5. **Header:** sedat (ab 0.2.1) setzt CSP, HSTS, Referrer-Policy und Permissions-Policy für `www` und `medien`, dazu `Cache-Control` je Route; ppc-edge setzt dieselben für dynamische Seiten.
6. **sedat-kern:** Sicherheitskorrekturen in sedat werden in jedem Release abgeglichen (SEC-06).

### Open Source und Sicherheit

Der gesamte Code ist öffentlich. Das ist gewollt: Die Sicherheit hängt an Schlüsseln, Passkeys und Geheimnissen, nicht am verborgenen Code. Dazu gehören:
- eine `SECURITY.md` mit Meldeweg für Schwachstellen (Mail, Antwortzeit, Danksagung)
- keine Testdaten mit echten Personen im Repository
- Konfigurationsbeispiele nur mit Platzhaltern

### Cyber Resilience Act für die eigene Software

PPC ist Hersteller der eigenen Software. Dass der Shop Open Source ist, ändert daran nichts, solange PPC die Software im Rahmen einer Geschäftstätigkeit bereitstellt (O-43).

1. **Seit 11.9.2026 Meldepflicht** für aktiv ausgenutzte Schwachstellen und schwere Vorfälle: Frühwarnung binnen 24 Stunden, Meldung binnen 72 Stunden, Abschlussbericht, über die Meldeplattform der ENISA.
2. **Ab 11.12.2027 volle Pflichten:** Sicherheitsanforderungen, Schwachstellenbehandlung, SBOM, technische Dokumentation, Konformität, Update-Zeitraum.
3. **Händlerpflichten** für verkaufte Hardware ab 11.12.2027 (CE-Kennzeichnung, Unterlagen); die Katalogfelder werden dann ergänzt.

### Sicherheitsprüfung

Die Sicherheitsprüfung führt PPC selbst durch, vor jedem Start und nach großen Änderungen. Grundlage sind die automatischen Tests ([15](../docs/15-tests.md)): Fuzzing, Vertragstests mit ungültigen Eingaben, Sicherheitsszenarien SEC-01 bis SEC-08. Weil der Code öffentlich ist, können auch Dritte prüfen. Der Plan für den **Selbstangriff** und die **Sicherheitsbewertung je Angreifer** steht in [32](../docs/32-selbstangriff-sicherheit.md); die öffentliche CRA-Seite in [29](../docs/29-transparenz-cra.md).

## 15 Tests

Das vollständige Testkonzept liegt im Ordner [`tests/`](../tests/):

| Datei | Inhalt |
|---|---|
| [tests/README.md](../tests/README.md) | Testebenen, Umgebungen, Testdoppel, Testuhr, Abnahmeregeln |
| [tests/szenarien.md](../tests/szenarien.md) | Katalog aller Ende-zu-Ende-Szenarien |
| [tests/testclient.md](../tests/testclient.md) | `ppc-testclient` (CLI für CI) und `ppc-test-mcp` (Werkzeuge für KI-Agenten) |
| [tests/ki-pruefprompt.md](../tests/ki-pruefprompt.md) | Prompt für die KI-gestützte Gesamtprüfung |

![Testaufbau](../diagramme/09_testaufbau.png)

### Kurzfassung

1. **Jede Funktion:** Einheiten- und Eigenschaftstests in jedem Crate, Fuzzing für jeden Parser von Fremddaten (HTTP in seda und sedat-kern, Feeds, Crawler-Seiten, EDIFACT, camt, BuErf, Manifeste, ebInterface).
2. **Jede API:** Vertragstests gegen die OpenAPI-Beschreibung für ppc-edge, ppc-payhook, Admin-API und Zustell-API.
3. **Jedes MCP-Werkzeug:** dieselben Vertragstests über das MCP-Protokoll, für ppc-mcp und Admin-MCP.
4. **Jeder Ablauf:** Ende-zu-Ende-Szenarien über `ppc-testclient` gegen Staging. Stripe im Testmodus, Mails in Mailpit; Bank (EBICS), Feeds, Crawler-Quellen, Paketdienst, FinanzOnline und Ticketsystem als Stubs. Die Testuhr deckt alle Fristen ab (Rücktritt, Mahnstufen, Vertragslaufzeiten, Opt-in-Ablauf, OSS-Quartale).
5. **Wie ein Mensch:** Playwright im Browser für Shop, Konto, Signierseite und Zustellseite (mit virtuellem WebAuthn-Authenticator für Passkeys), FlaUI für die Admin-App, axe-core für Barrierefreiheit.
6. **Wie ein Prüfer:** Ein KI-Agent arbeitet mit `ppc-test-mcp` und einem Browser den Katalog ab und prüft die Rechtsangaben.
7. **Integrität:** Nach jedem Testlauf prüft `ppc-verify` das Journal.
8. **Belege:** Jede Belegvorlage wird mit Beispieldaten erzeugt, auf PDF/A geprüft (veraPDF) und gegen ein Referenzbild verglichen; jede E-Rechnung gegen das ebInterface- bzw. UBL-Schema und die EN-16931-Regeln.

Neu in 1.0.2: **Release-Regeln** mit Tests je Fehlerklasse und **Rückfalltest** (Ebene 13, REL-01 bis REL-06, [36](../docs/36-release-zyklus-rueckfall.md)); Zahlungs-API mit Plugins (ZAH-16 bis ZAH-19); Zustellstaffel (LIE-25 bis LIE-29); Servicedienste (DZ-01 bis DZ-06, ZT-01 bis ZT-05, KI-09, KI-10); Mehrlager (LAG-01 bis LAG-06); Zustellseite im Browser statt App.

Neu in 0.5.5: KI-Prüfsatz und Szenarien KI-01 bis KI-08 ([34](../docs/34-ki-lokal.md)), Verkaufs- und Firmenfunktionen VK-01 bis VK-20 ([35](../docs/35-verkauf-firmenfunktionen.md)).

Neu in 0.5.4: **Rauchtest aller Funktionen nach jeder Änderung** und Simulatoren für jede externe Schnittstelle mit Risikobewertung ([31](../docs/31-schnittstellentests-risiko.md)); **Selbstangriff** `ppc-angriff` in jedem Gesamttest ([32](../docs/32-selbstangriff-sicherheit.md)); aktive Proben in der Produktion ([33](../docs/33-ueberwachung-statusseite.md)); Szenarien EIN, OFF, SPI, RAU, DRU, ANG, MON, BEL-08.

Neu in 0.5.3: **vollautomatischer Gesamttest** mit virtuellen Systemen vor jedem Rollout, siehe [26](../docs/26-gesamttest.md); Skalierung SKA-01 bis SKA-06 ([27](../docs/27-skalierung-nm.md)); Zustellung LIE-11 bis LIE-18; Wareneingang LIE-04a; Bestellgrenze ZAH-14, ZAH-15.

Neu in 0.5.2: Kunden-App (APP-01 bis APP-09), mPAY24 (ZAH-12, ZAH-13), Erstattung aufs Konto (RUE-03, RUE-06, RUE-07).

Neue Szenariogruppen in 0.5.0: Verträge (VER), Mahnwesen (MAH), SEPA (SEP), OSS (OSS), Pakete (PAK), Kompatibilität (KOM), Marktpreise (MKT), Alarme und Newsletter (ALA), Übergabe per QR-Code (LIE-08 bis LIE-10), öffentliche Siegel (JOU-05), E-Rechnung (BEL-06, BEL-07).

## 16 Betrieb

> **Verbindlich (seit 1.0.5):** Datenbank: synchroner Bereitschaftsknoten, WAL-Archiv in eigener Administrationsdomäne, manueller Wechsel nach [40](../docs/40-ausfallmodell-integritaet.md). Redis entfällt zum Start (entschieden O-80). Notfallhandbuch außerhalb des RZ und zweiter Notfallzugang ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 6).

### Rechenzentrum

Rechenzentrum, Netz und Sicherung sind Sache von PPC und gelten für den Plan als gegeben:
- Proxmox-Cluster mit Ceph, mehrfach abgesichert
- Starlink als Rückfallweg für das Management
- dreifache Sicherung, lokal und entfernt

Der Shop braucht darin:

| VM | Dienste | Richtwert |
|---|---|---|
| Edge | sedat, seda-seiten, seda-medien, ppc-pubd, ppc-edge, ppc-payhook, ppc-mcp, tannbru | 4 vCPU, **32 GB RAM** (Medien im Speicher, [03](../docs/03-webseiten-seda.md)), 100 GB |
| App | ppc-core, ppc-ledger, ppc-verify, Importe, Crawler, ppc-sitegen, ppc-docgen, ppc-bank, ppc-buerf, ppc-stats, M-Con | 4 vCPU, 16 GB RAM, 200 GB |
| Signatur | ppc-signer | 1 vCPU, 2 GB RAM |
| Daten (D1) | PostgreSQL Schreibknoten | 4 vCPU, 16 GB RAM, 200 GB |
| Daten (D2) | PostgreSQL synchroner Bereitschaftsknoten, anderer Proxmox-Cluster im anderen Raum (O-81) | wie D1 |
| Staging | Kopie mit anonymisierten Daten | kleiner |
| WORM | Objektspeicher mit Object Lock im Compliance-Modus (O-09) | wächst mit den Belegen |

### Auslieferung

1. **Rust-Dienste** werden reproduzierbar gebaut, über ppc-signer signiert und als Binary mit systemd-Unit ausgeliefert.
2. **Ein Shell-Skript je Dienst**: Signatur prüfen, kopieren, `--validate`, Neustart, Gesundheitsprüfung, bei Fehler Rückschalten.
3. **Admin-App** als signiertes MSIX-Paket.
4. **Shop-Seiten, Inhalte und Zustellseite** über ppc-sitegen und ppc-pubd als signierte Generation.
5. **Datenbankänderungen** nur über versionierte Migrationen (`refinery`, passend zu `tokio-postgres`, O-12) mit `ppc_migrate`, protokolliert als ADMIN_AKTION.
6. **Reihenfolge:** Auslieferung nach Produktion erst, wenn auf Staging die Testebenen 5 bis 7 grün sind; Fehlerbehebungen nach den Regeln in [36](../docs/36-release-zyklus-rueckfall.md).
7. **Rückfall:** die letzten drei Versionen je Dienst bleiben auf der VM (`/opt/ppc/<dienst>/<version>/`, Verweis `current`); Migrationen nur „erweitern, dann aufräumen“ mit Rückwärtsskript; Proxmox-Snapshot vor jeder Migration und jedem Betriebssystem-Update ([36](../docs/36-release-zyklus-rueckfall.md)).
8. **Open Source:** Code, Dokumentation und Releases öffentlich (Apache-2.0 und CC0, O-44); Geheimnisse und Konfiguration der Produktion nie.

### Datensicherung (Anteil des Shops)

| System | Sicherung | Ziel |
|---|---|---|
| PostgreSQL | WAL-Archivierung laufend, Vollsicherung täglich, verschlüsselt | Wiederherstellung auf jeden Zeitpunkt |
| WORM-Archiv | Object Lock + Replikation | kein Verlust |
| ppc-signer | Schlüssel verschlüsselt offline an zwei Orten | Neuaufbau der VM ohne Schlüsselverlust |
| Seiten-Generationen | aus Git und PostgreSQL neu erzeugbar | – |

Zusätzlich holt ein getrennter Sicherungsrechner mit eigenen Zugangsdaten eine Kopie ab (Pull), die vom Hypervisor aus nicht gelöscht werden kann ([32](../docs/32-selbstangriff-sicherheit.md)). Code, Plan und Programme liegen zusätzlich im lokalen Spiegel ([30](../docs/30-lokale-sicherung.md)). Vierteljährlich wird die Wiederherstellung auf Staging getestet; danach muss `ppc-verify` die Kette bis zum letzten Siegel bestätigen.

### Überwachung

Aktive Proben, Rauchtest in der Produktion und die öffentliche Statusseite stehen in [33](../docs/33-ueberwachung-statusseite.md). Prometheus sammelt Messwerte von sedat, seda, ppc-edge, ppc-payhook, ppc-mcp, ppc-core und PostgreSQL. Alarme gehen über M-Con bei:
- Fehler von ppc-verify, fehlendem Tagessiegel, nicht veröffentlichtem Siegel
- gescheiterten Aufrufen von `journal.buchen()` (sofort)
- fehlgeschlagenem Feed- oder Crawler-Lauf, Preisvorschlägen älter als 24 Stunden
- seda-Speicher über 90 %, abgelehnter Datei wegen falschem Hash
- Webhook ohne Zuordnung, offener Erstattung ab Tag 10 nach Widerruf
- fehlgeschlagenem EBICS-Abruf, Rücklastschrift, Karten-Rückbuchung
- OSS-Schwelle bei 80 %
- ablaufenden Zertifikaten, fehlgeschlagener Sicherung
- CRA-Meldefall (manuell ausgelöst)

### Logs und Statistik

| Log | Inhalt | Aufbewahrung |
|---|---|---|
| Zugriffslog (sedat, ppc-edge, ppc-mcp) | Zeit, Pfad, Status, Größe, Referrer, User-Agent, **IP gekürzt** nach 24 Stunden | 7 Tage vollständig, danach nur Kennzahlen |
| Audit-Log (sedat-kern) | Sperren, Ablehnungen | 30 Tage |
| Anwendungslog | Fehler, Abläufe, keine Personendaten im Klartext | 30 Tage |

`ppc-stats` wertet die Zugriffslogs täglich aus: Besuche (geschätzt aus IP-Hash mit täglichem Salz), Seitenaufrufe, Einstiegsseiten, Suchbegriffe, Produktaufrufe, Abbrüche im Warenkorb (aus Ereignissen), Herkunft (Referrer, Preisportale). Ergebnisse nur als Summen in der Admin-App. Keine Cookies, keine Dritten ([21](../docs/21-marketing.md)).

### Kosten (laufend, ohne Rechenzentrum)

| Posten | Grundlage | Höhe |
|---|---|---|
| Stripe | Prozent je Kartenzahlung | 1,5 % + 0,25 € (EWR-Standardkarte) |
| SEPA-Lastschrift, EBICS | Bankkonditionen | laut Sparkasse (O-14) |
| Let's Encrypt | – | 0 € |
| Domain, DNS | – | gering |
| WORM-Objektspeicher | je GB und Monat | O-09 |
| Paketdienst | je Paket | O-15 |
| Verpackungslizenz | je kg | O-04 |
| Peppol-Zugangspunkt ecosio | je Rechnung oder pauschal, Angebot einholen | O-37 entschieden |
| Code-Signing (DigiCert oder GlobalSign, OV) für die Admin-App | je Jahr, Angebot einholen | O-41 entschieden |
| Rechtsprüfung der Texte | einmalig | V-09 |
| Externe VM für Statusseite und Proben | je Monat, gering | O-63 |
| Mac mini für iOS-Build und -Test | einmalig | O-57 |
| DYMO-Originaletiketten | je Rolle | O-34 |

### Betriebshandbuch (entsteht mit den Modulen)

Anlauf und Herunterfahren, Notbetrieb „Shop geschlossen“ und Nur-Lese-Betrieb, Wiederanlauf aus dem Nichts, Schlüsselwechsel (ppc-signer, EBICS, HMAC), Wiederherstellung, Rückschalten einer Seiten-Generation, Journal-Alarm, CRA-Meldung, Datenschutzvorfall (72 Stunden), Monatsabschluss, Übergabe an die Steuerberatung, OSS-Quartal, Inventur, Leistungssperre und Entsperrung.

## 17 Umsetzungsplan

![Umsetzungsplan](../diagramme/07_umsetzungsplan.png)

### Arbeitsweise

Der Code wird mit KI-Werkzeugen (Cursor, Claude, ChatGPT) geschrieben; Programmieren und Gestalten geschieht online, die KI im Betrieb des Shops bleibt lokal ([34](../docs/34-ki-lokal.md)). Ein Modul durchläuft in **einer Woche** Code, Einheiten- und Modultests, Praxistest auf Staging und Prüfung auf Sicherheitsfehler. Gegenüber 0.4.1 ist der Umfang deutlich größer (Verträge, SEPA, OSS, Pakete, Marktpreise, Marketing, Belegvorlagen, seda 0.3). Daraus werden **16 Modulwochen** plus eine Abstimmungswoche, dazu die Wochen 17 bis 21 für Zustellung im Browser, KI, Firmenfunktionen und Servicedienste. **Die Handy-Apps sind auf später verschoben** (Vorgabe 7.12.2026, [25](../docs/25-kunden-app.md)); ihre vier Wochen kommen erst nach Start 5 und nur bei Bedarf. Weil seda unverändert bleibt, entfällt die seda-Arbeit in Woche 7. Erfahrungswert aus dem Review: Mit Puffer ist eher mit dem Anderthalbfachen zu rechnen.

Was keine KI verkürzt, sind Antworten und Freigaben von Partnern. Die Vorlaufpunkte starten deshalb sofort.

### Vorlaufpunkte (ab Woche 0, parallel)

| Nr. | Partner | Was | benötigt für |
|---|---|---|---|
| V-01 | Steuerberatung | Importmodell, Kontenplan, Steuercodes, Übergabeweg, Testmandant (O-01, O-05, O-07) | Woche 6, Start 0 |
| V-02 | Stripe | Konto, Identitätsprüfung, Testzugang; prüfen, welche Zahlarten (Karte, eps, Apple Pay, Google Pay) Stripe für PPC in Österreich freischaltet | Woche 12 |
| V-03 | mPAY24, hobex | Vergleichsangebote (O-22), **erst wenn Stripe läuft und noch Bedarf besteht** | später |
| V-04 | Sparkasse | EBICS-Vertrag (camt.053/054, pain.001, pain.008), INI-Brief, Konditionen Lastschrift (O-14); **erst 2027**, bis dahin Dateiaustausch über George (O-87) | 2027 |
| V-05 | WKO | PPWR, Werkverkehr, ARGE Versandhandel, Verpackungslizenz, § 18 FAGG (O-03, O-04, O-08, O-19, O-23) | Start 1 und 2 |
| V-06 | Paketdienst | Vertrag und Schnittstelle (O-15); **Schnittstelle erst 2027**, bis dahin Geschäftskundenportal (O-87); Vertrag vor Stufe 2 | Vertrag vor Stufe 2, Schnittstelle 2027 |
| V-07 | FinanzOnline | Webservice-Benutzer für UID-Abfrage; OSS-Registrierung vorbereiten | Woche 9 |
| V-08 | Objektspeicher | WORM mit Object Lock (O-09): Zwischenlösung als eigener Objektspeicher mit Objektsperre auf den externen Servern (Kap. 40), endgültiger Anbieter später; Anforderungen als Vertrag SD-03 ([49](../docs/49-siegeldienste-vertraege.md)), provisorisch akzeptiert vom Simulator `worm-sim` | Woche 2 (Zwischenlösung) |
| V-09 | Rechtsprüfung | Entwürfe aus [24](../docs/24-rechtstexte.md) prüfen lassen; Abgleich des Rechtsregisters mit den Originaltexten | Start 1 |
| V-10 | Distributoren | Zugänge und Formate (PPC selbst) | Woche 4 |
| V-11 | Steuerberatung | OSS, Inventurbewertung, Übernahme bestehender Kunden (O-39, O-40) | Woche 6, Woche 11 |
| V-12 | Rechtstexte | Entwürfe erstellen (AGB Privat und Firma, Hosting-Bedingungen, AV-Vertrag u. a.) | V-09 |
| V-13 | OeNB | Gläubiger-Identifikationsnummer für SEPA-Lastschrift | Woche 11 |
| V-14 | E-Rechnung | Registrierung bei E-Rechnung.gv.at (USP); **ecosio**: Vertrag, API-Zugang, Testteilnehmer im Peppol-Testnetz (O-37) | Woche 3 |
| V-15 | Preisportale | Händlerkonten Geizhals, idealo, Google Merchant Center | Woche 14 |
| V-16 | Code-Signing | OV-Zertifikat bei DigiCert oder GlobalSign bestellen (Validierung der Firma dauert Tage bis Wochen) (O-41) | Woche 5 |
| V-17 | Apple, Google | D-U-N-S-Nummer, Apple Developer Program und Google-Play-Konsole als Organisation; Mac mini kaufen (O-57) | **später** (mit der App) |
| V-18 | sedat (Wolfgang) | Ausbau zum n:m-IP-Frontend-Proxy: **erledigt** (sedat 0.2.10, geprüft 8.12.2026, [28](../docs/28-eingang-sedat-cluster.md)); S-07 derzeit nicht umgesetzt, ein aktiver Knoten plus Failover (O-86) | erledigt |
| V-19 | Externer Anbieter | kleine VM in der EU für Statusseite und Proben (O-63) | Woche 7 |
| V-20 | Wolfgang Preier | PC für die lokale Sicherung einrichten, `ppc-spiegel` täglich, zwei verschlüsselte externe Datenträger ([30](../docs/30-lokale-sicherung.md)) | Woche 1 |
| V-21 | Meta | WhatsApp-Business-Konto und Nummer für die Kontobestätigung (O-69) | Woche 8 |
| V-22 | Hardware | GPU für die KI-VM, falls gewünscht (O-65; die KI bleibt lokal, mit oder ohne GPU) | Woche 18 |
| V-23 | Rechtsprüfung | AGB-Vorlagen beschaffen (WKO-Muster bzw. AGB-Generator, [24](../docs/24-rechtstexte.md)); fehlende Rechtsquellen nachladen (O-64, O-73: **erledigt 8.12.2026**) | sofort, für V-12 |
| V-24 | austro mechana, EDM | Speichermedienvergütung und Herstellerpflichten bei Bezug aus dem Ausland klären (O-74) | Start 1 |

### Ab 1.0.5: Stufen nach Abnahmekriterien statt fester Wochen

Die Prüfung von 1.0.4 (RV-011) hält den Zeitplan für zu optimistisch. Das stimmt: Nicht der Code kostet die Zeit, sondern Integration, Fehlerfälle, echte Partnertests, Abnahmen durch Steuerberatung und Bank, Rechtsprüfung und Wartung. KI beschleunigt das Schreiben, ersetzt aber keine dieser Abnahmen.

**Deshalb gilt ab 1.0.5:**
1. Die **Modulwochen** unten bleiben als **Reihenfolge und Mindestaufwand**.
2. **Planwert = Modulwochen × 2** (Integration, Fehlerfälle, Teststufen T2 und T3 aus [41](../docs/41-architektur-sicherheit-pruefung.md)); dazu die Wartezeiten der Partner. Für alle 24 Modulwochen (0 bis 21 und H1, H2, seit 1.0.10) ergibt das rund **48 Wochen** bis Stufe 5, bei einem Entwickler.
3. Eine Stufe beginnt erst nach **betrieblicher Freigabe**: Die zugehörigen Abläufe, Rechtspflichten, Sicherungen und Fehlerfälle sind nachweislich beherrscht (Abnahmekriterien unten, alle Szenarien grün, Wiederherstellung geübt).

| Stufe | Inhalt | Abnahmekriterien (Auszug) |
|---|---|---|
| **0 Fundament und interne Auftragsabwicklung** | Datenmodell, Journal, Preise, Belege, BMD, Sicherung und Wiederherstellung | Hash-Vektoren bestanden (Kap. 40); Testimport bei der Steuerberatung fehlerfrei; Wechsel auf D2 und Wiederherstellung aus D3 je einmal geübt; Löschregister nachgespielt (DSG-05) |
| **1 Geschlossener Firmenkundenshop** | bestehende Kunden, Angebote, Rechnung, Überweisung, Kundenakte, persönliche Lieferung | E-Rechnung über ecosio an die Steuerberatung angenommen (T3); Admin-Stufen 3 und 4 getestet; Rechtstexte Firma geprüft |
| **2 Öffentlicher Webshop** | Stripe, Privatkunden, Pflichtangaben, Rücktritt, **Erstattung**, Sicherheitsabnahme | echte Zahlung und Erstattung über Stripe (T3); Widerrufsbutton; Selbstangriff (Kap. 32) mit Status „getestet“; BaFG-Rolle geklärt |
| **3 Logistik und Automation** | QR-Etiketten (zwei Referenzarten), Zustellseite, Routen, Lieferstatus, Lieferantenimporte | DSFA Standort (V-30); gedrucktes Etikett gescannt (ETI-05); Übergabecode in drei Browsern |
| **4 Firmenfunktionen und lokale KI** | Budgets, Freigaben, Listen, Abos, Konfigurator, Assistenz | KI-Prüfsatz mit strukturierter Prüfung bestanden; Shop läuft mit abgeschalteter KI vollständig |
| **5 Erweiterte Servicedienste** | Anlagenverzeichnis, Nachbestellung, danach Erweiterungskatalog ([43](../docs/43-erweiterungskatalog.md)) | Prüfpaket mit lokalem Prüfprogramm; Bedingungen R-46 veröffentlicht |

Die alten Startnummern 0 bis 5 entsprechen diesen Stufen. Die Wochenangaben „nach Woche …“ unten sind Mindestwerte.

### Rechtliche Nachprüfungen (neu in 1.0.5)

| Nr. | Thema ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 11) | benötigt für |
|---|---|---|
| V-25 | Fristen je Dokumentart und Löschregeln ([39](../docs/39-datenklassen-loeschung.md)) mit Steuerberatung | Stufe 0 |
| V-26 | FAGG: Erstattung, Rücksendekosten, Dienstleistungen ([42](../docs/42-geschaeftsregeln-ablaeufe.md)) | Stufe 2 |
| V-27 | USt: UID-Prüfung, OSS-Leistungsort und Schwelle | Stufe 1 |
| V-28 | BaFG-Ausnahme und Rolle je Produktgruppe | Stufe 2 |
| V-29 | CRA je Produkt: Hersteller, Händler, Einführer, Betreiber | Stufe 2 |
| V-30 | DSFA Standort der Zustellung, Beschäftigtendatenschutz | Stufe 3 |
| V-31 | Data Act und DSA für Hosting | vor Hosting im Shop |
| V-32 | NISG 2026 für RZ- und IT-Dienste | Stufe 1 |
| V-33 | Entsorgung: Rücknahmepflicht gegen entgeltliche Übernahme | Stufe 2 |
| V-34 | Passwortsafe: Vertrag, Haftung | Stufe 3 |
| V-35 | Bewertungsaufforderungen und Werbemails (§ 174 TKG 2021) | Stufe 4 |
| V-36 | freiwillige Gutschriften gegen Gewährleistung | Stufe 2 |
| V-37 | Lizenzen: CC0 nur für eigene Texte | sofort |
| V-38 | Gutscheine und Guthaben umsatzsteuerlich | Stufe 4 |
| V-39 | qualifizierter eIDAS-Zeitstempel für das Tagessiegel: Vertrauensdiensteanbieter wählen, Vertrag (O-21); Anforderungen als Vertrag SD-02 ([49](../docs/49-siegeldienste-vertraege.md)), provisorisch akzeptiert vom Simulator `tsa-sim` | Stufe 0 |
| V-40 | Produkthaftung neu (PHG 2026 nach RL 2024/2853; Begutachtung bis 12.11.2026, geplant ab 9.12.2026; Stand im RIS prüfen): eigene Software und Abos gelten als Produkt, PPC ist dafür Hersteller; Eigenbau-Geräte (O-85); Versicherung prüfen | Stufe 1 |
| V-41 | Recht auf Reparatur (BGBl I 60/2026, ab 1.10.2026): Verlängerung der Gewährleistung um ein Jahr bei Verbesserung (Kap. 10), Pflichten als Händler, wenn der Hersteller außerhalb der EU sitzt und kein Einführer da ist (Reparaturpreise veröffentlichen) | Stufe 2 |
| V-42 | Prüflabor: EMV- und Sicherheitsprüfung je Modellfamilie der Eigenbau-Geräte, Normenliste, Angebot ([44](../docs/44-herstellerpflichten-konformitaet.md)) | vor dem ersten Eigenbau-Verkauf |
| V-43 | Registrierungen: EDM (Elektrogeräte, Batterien, Verpackung), Sammel- und Verwertungssysteme, LUCID (Deutschland), Bevollmächtigte für weitere Länder ([44](../docs/44-herstellerpflichten-konformitaet.md), [45](../docs/45-ppwr-verpackung.md)) | Stufe 1 |
| V-44 | CRA: Einstufung je eigenem Produkt und Eigenbau-Gerät (Standard, wichtig Klasse I/II), Zugang zur ENISA-Meldeplattform, zuständiges CSIRT ([46](../docs/46-lieferkette-sicherheitsnachweise.md)) | Stufe 1, volle Pflichten 11.12.2027 |
| V-45 | Produkthaftpflicht- und Rückrufkostenversicherung als Hersteller (Geräte und Software) | Stufe 1 |
| V-46 | EUDR: betroffene Artikel (Papier, Holz) bestimmen, Angaben der Lieferanten einholen | 30.6.2027 |
| V-47 | Data Act: Informationen der Hersteller vernetzter Produkte (Drucker, IoT) für die Produktseite | Stufe 2 |
| V-48 | KI-VO: Wortlaut nach KI-Omnibus VO 2026/1744 abgleichen (Art 4, 50, Fristen), Verhaltenskodex der Kommission zur Kennzeichnung KI-erzeugter Inhalte einarbeiten, KI-Akte für `ppc-ki` anlegen (H-11), erste Schulung (H-14) ([44](../docs/44-herstellerpflichten-konformitaet.md) Abschnitt 8) | vor dem ersten KI-Einsatz, spätestens Stufe 1 |

**Hinweis (8.12.2026):** EBICS bei der Sparkasse (O-14) und Paketdienst (O-15) organisiert Wolfgang Preier 2027. SEPA-Lastschrift und Paketversand kommen deshalb frühestens 2027; bis dahin Überweisung, Stripe und eigene Zustellung.

### Modulwochen

| Woche | Modul | Inhalt | Abnahme |
|---|---|---|---|
| 0 | Abstimmung | aktuelle Planfassung (Nummer nur in der README) gemeinsam prüfen, offene Punkte O-28 ff. klären, Freigabe | Plan freigegeben |
| 1 | Fundament | Repositories (Workspace, `ShopTest`, `PPCBuErf`), Spiegel auf dem PC (`ppc-spiegel`), Rauchtest-Grundgerüst mit ersten Simulatoren, `ppc-probe` mit inneren Proben, CI-Schritte als Skripte unabhängig von GitHub, Transparenzseite `/offen/` (Grundgerüst, `security.txt`), Regeln für Skalierung (zustandslos, Idempotenz, Warteschlangen, Leiterwahl), Gesamttest-Grundgerüst, **Auslieferung mit Versionsverzeichnissen und Rückfall, Migrationsregel „erweitern, dann aufräumen“, vorwärtsverträgliche Journal-Ereignisse** ([36](../docs/36-release-zyklus-rueckfall.md)), Lizenz, CI (cargo-deny, Geheimnissuche, **reproduzierbarer Build auf zwei Bauumgebungen, eingebettete SBOM mit `cargo auditable`, CycloneDX, SLSA-Herkunft, signiertes Release-Manifest**, [46](../docs/46-lieferkette-sicherheitsnachweise.md)), `sedat-kern` aus sedat übernehmen, Let's Encrypt DNS-01 für alle Namen, PostgreSQL mit TLS (PQC) und Bereitschaftsknoten, Rollen, Staging; Test Windows-TLS (O-13) | Handshake X25519MLKEM768 an allen Eingängen und zur Datenbank; JOU-01 |
| 2 | Journal | geschützte Funktion `journal.buchen()`, ppc-ledger, ppc-signer, ppc-verify, Tagessiegel, WORM, öffentliche Siegel, Nummernkreise | JOU-01 bis JOU-05 |
| 3 | Belege | ppc-docgen mit Typst-Vorlagen (Rechnung, Gutschrift, Lieferschein, Bestätigung, Mahnung, Angebot), PDF/A, ebInterface 6.1, UBL; Mails über M-Con | BEL-01 bis BEL-07 |
| 4 | Katalog, Import, Preis | Schemas, Pflichtangaben, Artikelgruppen, zwei Feeds, Zuordnung, Kalkulation, Rabatte inkl. Zahlart, Schutzregeln, Kompatibilitätsmerkmale, Lieferzeit-Historie; **Läger, Lagerorte, Distributoren als externe Lagerorte** (SV-16), **Zusatzleistungen je Artikelgruppe** (SV-17), Staffelpreise ab 11 Stück (SV-09) Seit 1.0.18: Lieferantenkategorien, Lagerregel je Artikel, Auswahlregel, virtueller Distributor in ShopTest ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)). | IMP-01 bis IMP-03, KOM-01; 20 Produkte kalkuliert |
| 5 | Admin-App Grundgerüst | Admin-API, Admin-MCP, Passkey-Anmeldung und -Bestätigung, Katalog, Preise, Kunden, Aufträge auf Rechnung, Journal lesen; **Ablaufansicht** aus den Zustandsmodellen (SV-19) Seit 1.0.18: Startseite „Offene Punkte“ mit Ticket ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)). | ADM-01 bis ADM-03 |
| 6 | Buchführung, Bank | ppc-buerf, Testimport bei der Steuerberatung, ppc-bank (camt-Abgleich), offene Posten, Skonto, Steuer-Regeltabelle, OSS-Grundlage | BUE-01 bis BUE-03, ZAH-07 bis ZAH-09 → **Start 0: interne Auftragsabwicklung** (Direktkunden, Rechnung, E-Rechnung, Journal, BuErf) |
| 7 | Seiten | seda 0.2.4 einrichten (zwei Instanzen), externe Status-VM und `status.ppcshop.online`, ppc-sitegen, ppc-pubd, Layout-Vertrag, Produkt- und Paket-Template mit Pflichtblöcken, Medien (Bilder, 3D), Inhalte aus Markdown | KAT-01 bis KAT-09, SED-01 bis SED-05 |
| 8 | Konto | ppc-edge mit sedat-kern bzw. hinter sedat-dienste (O-60), Passkeys, Firmen und Firmenbenutzer, Kundenakte, Widerruf ohne Anmeldung, DSGVO, ALTCHA; **Kontobestätigung** (Admin, WhatsApp, UID; KI-Anruf später), mehrere Lieferadressen und Packstationen (SV-01, SV-23) | KON-01 bis KON-12, SEC-02, SEC-03 |
| 9 | Kasse | Warenkorb, Kasse, Pflichtinformationen, Zahlart-Rabatte, Lieferprognose, Kompatibilitätswarnung, UID Stufe 2, Bestellbutton, Bestätigung; Geräte nur komplett mit Einrichtung und Lieferung vor Ort (SV-17), Servicezeiten und Betriebsurlaub (SV-21); **Kassenstand mit Prüfsumme, Prüfkette K-01 bis K-20, Änderungsdialog, Fristenlauf und Reservierungen mit Ablaufzeit** ([47](../docs/47-ablaeufe-rueckfaelle.md)) Seit 1.0.18: Lieferantenwechsel bei Ablehnung, „kein Lieferant mehr“ mit Kundenmitteilung (RF-22 bis RF-31). | KAS-01 bis KAS-16, RUE-01 |
| 10 | Lieferung | Zustell-API, Paketseite und QR-Etikett mit Pinguin, **Zustellseite im Browser** (Grundfunktionen), Signierseite, **Zustellstaffel mit PLZ-Fahrzeittabelle und Anzeige im Konto**, Abstellen mit Foto, Touren, Lieferstörungen, Wareneingangskontrolle | LIE-01 bis LIE-05, LIE-08 bis LIE-10 → **Start 1: Firmen- und Direktkunden auf Rechnung** |
| 11 | Verträge | Abos, Hosting, Colocation, Abrechnungslauf, SEPA-Mandate, pain.008, Rücklastschriften, Mahnwesen, Kunden- und Leistungssperre | VER-01 bis VER-08, SEP-01 bis SEP-04, MAH-01 bis MAH-04 |
| 12 | Online-Zahlung | **Zahlungs-API `ppc-pay` mit Plugin-Protokoll**, Plugin `pay-stripe`, Simulator-Plugin, ppc-payhook, Erstattungen nur per pain.001 mit vereinbartem Erstattungsweg, Rückbuchungen | ZAH-01 bis ZAH-06, ZAH-10, ZAH-11 |
| 13 | Rückgaben, Support | Widerruf-Ablauf, Rückgabe, Entsorgung, Datenlöschung, Gutschrift mit Auszahlung, RMA, Ticketsystem-Stub, Zeitleiste | RUE-01 bis RUE-10, SUP-01 bis SUP-03, LIE-07 → **Start 2: Privatkunden online** |
| 14 | Marketing | Newsletter und Alarme mit Double-Opt-in, Preisvergleich-Feeds, Sitemap, strukturierte Daten, ppc-stats; installierbare Web-App für Windows und Mac (O-51) | ALA-01 bis ALA-06, MKT-01 |
| 15 | Pakete, Marktpreise | Paket-Editor vollständig, automatische Auspreisung, ppc-crawl mit ersten Quellen, Marktpreise in der Admin-App, Kompatibilität in Shop und Paket-Editor | PAK-01 bis PAK-04, MKT-02, MKT-03, KOM-02 |
| H1 | Herstellerpflichten und Nachweise (neu 1.0.10, **vor Woche 10**) | Herstellerakte (Schema `hersteller`), Modellfreigabe H-01, Bau und Serienprüfung H-02, Pflichtfelder und Pflichtblöcke im Katalog, Rückruf-Assistent, Regelungsradar, **Pflichtenkalender**; `ppc-vuln` (Feeds, SBOM-Bestand, VEX), `ppc-nachweis` (Sicherheitsakte, Update-Nachweise, Meldeformulare), Vorfall-Ablauf ([44](../docs/44-herstellerpflichten-konformitaet.md), [46](../docs/46-lieferkette-sicherheitsnachweise.md)) | HER-01 bis HER-12, LKS-01 bis LKS-14 |
| H2 | Verpackung (PPWR) (neu 1.0.10, **vor Woche 10**) | Schema `verpackung`, Packplatz mit Kartonvorschlag und Leerraum, Mehrwegkisten mit QR, Rücknahme, Registrierungen, Mengenmeldung, Jahresbericht ([45](../docs/45-ppwr-verpackung.md)) | PPW-01 bis PPW-12 |
| 16 | Paket, MCP, Gesamtprüfung | erster vollständiger Angriffstag je Angreifer und Wiederanlauf-Übung mit Stoppuhr ([32](../docs/32-selbstangriff-sicherheit.md)); Lasttest mit je zwei Edge- und App-Knoten (SKA-01 bis SKA-06), Paketdienst, ppc-mcp (anonym, Warenkorb vorbereiten, Ticket-Stub), OSS-Meldedaten, Inventur, Lasttest, KI-Gesamtprüfung, eigene Sicherheitsprüfung | LIE-06, MCP-01 bis MCP-03, OSS-01 bis OSS-03, alle A-Szenarien grün |
| 17 | Zustellung im Browser | Zusteller-ID mit Passkey, Standort alle 5 Minuten bei geöffneter Seite (Wake Lock), Live-Verfolgung mit Alarmen, Routendienst Valhalla mit OSM-Daten Mitteleuropa (Routing-VM), Passwortsafe mit Passkey-PRF, Zeiterfassung mit GPS und Übernahme in Rechnungen | LIE-11 bis LIE-18 → **Start 3: Zustellung und Live-Verfolgung** |
| 18 | Lokale KI | KI-VM (mit oder ohne GPU), ollama, Modellauswahl mit Prüfsatz, `ppc-ki`, pgvector, tägliche RAG, **KI-Suche** neben der klassischen Suche, Mailvorlagen per KI (SV-13, SV-20); **KI-VO (1.0.11): KI-Akte und Einstufung H-11, Hinweis und maschinenlesbare Kennzeichnung (Mail-Kopfzeile, XMP), Stichprobe H-12, Abschalten bei Fehler H-13** | KI-01 bis KI-05, HER-13 bis HER-18 |
| 19 | Firmen und Angebote | **Angebotsanfrage aus dem Warenkorb ohne Anmeldung** mit PDF und KI-Mail, **KI-Angebots-Konfigurator** ([37](../docs/37-servicedienste-ideen.md)), **Merk- und Bestelllisten** mit Nummer, **Budgets und Freigaben** (Freigaberecht je Account hinterlegt und im Konto angezeigt; Entscheider, Kunden-Admin und PPC-Admin gleichgestellt), **Mail-Bestellung** per KI als Warenkorb-Entwurf (SV-02 bis SV-05); Vergleichslisten (SV-11) nur Daten, Anzeige in der nächsten Version | VK-01 bis VK-10, KI-06 bis KI-10 |
| 20 | Verkaufshilfen | **Gutscheine und Aktionscodes**, **Bewertungen mit 1 bis 5 Pinguinen**, **Zubehör und Zusatzleistungen im gemeinsamen Block „passt dazu“** (Admin und KI, SV-10 = SV-17), Lagerbericht und Abwertung für das eine Lager; Umlagerung, Lagerwahl und Inventur je Lager erst mit dem zweiten Lager ([38](../docs/38-mehrere-laeger-aufwand.md)) (SV-08, SV-10, SV-12, SV-16, SV-17) | VK-11 bis VK-28, LAG-03 bis LAG-05 (LAG-01, LAG-02, LAG-06 erst mit dem zweiten Lager) → **Start 4: Verkaufs- und Firmenfunktionen** |
| 21 | Servicedienste | **Anlagenverzeichnis** (Geräte-Erfassung durch den Kunden, Unterstützungsende mit Quelle, Quartalsbericht PDF/A mit Siegel und Prüfseite, Angebotsentwürfe), **Zero-Touch-Nachbestellung** (Codes, mobile Bestellseite, Etikett) ([37](../docs/37-servicedienste-ideen.md)) | DZ-01 bis DZ-06, ZT-01 bis ZT-05 → **Start 5: Servicedienste** |
| später | Handy-Apps | iPhone- und Android-App nach [25](../docs/25-kunden-app.md), rund 4 Wochen, nur bei Bedarf; mPAY24-Plugin nur bei Bedarf | APP-01 bis APP-09 |

**Start 0** (nach Woche 6): Direktkunden werden in der Admin-App erfasst, Rechnungen und E-Rechnungen kommen aus dem System, das Journal läuft mit Siegeln, der erste BuErf-Monat geht an die Steuerberatung. Kein öffentlicher Shop.

**Start 1** (nach Woche 10) setzt voraus: Testimport bei der Steuerberatung fehlerfrei, Rechtstexte geprüft, Verpackungslizenz geklärt, **Modulwochen H1 und H2 abgeschlossen, Registrierungen gültig (V-43), Eigenbau-Modelle nach H-01 freigegeben (V-42)**.

**Start 2** (nach Woche 13) setzt zusätzlich voraus: Stripe freigeschaltet, Widerrufsbutton und Erstattung getestet.

**Jeder Start, jeder Monats-Release und jeder Umbau** setzt einen vollständig erfolgreichen Gesamttest voraus ([26](../docs/26-gesamttest.md)). **Fehlerbehebungen** (Betrieb verhindert oder behindert) gehen sofort mit den Einheiten-Basistests hinaus; ein Gesamttest folgt nur bei Hinweis auf andere Teile. Jedes Update lässt den Rückfall auf die Vorversion zu ([36](../docs/36-release-zyklus-rueckfall.md)). Vor Start 0 wird der Rückfall einmal getestet (REL-01 bis REL-06).

**Start 3** (nach Woche 17) setzt voraus: Passkey-PRF auf den Zusteller-Handys geprüft, Information zu Standort und Zeiterfassung (R-44) veröffentlicht.

**Start 4** (nach Woche 20) setzt voraus: KI-VM läuft (mit oder ohne GPU, O-65), Prüfsatz der KI bestanden, Regeln für Bewertungen und Gutscheine veröffentlicht (R-16, R-17), Buchung der Gutscheine mit der Steuerberatung geklärt (O-67).

**Start 5** (nach Woche 21) setzt voraus: Bedingungen Anlagenverzeichnis (R-46) veröffentlicht, Prüfseite für Siegel öffentlich, Preis des Abos festgelegt (O-70).

Die Wochen 18 bis 21 können vor Woche 17 gezogen werden, wenn Verkaufsfunktionen wichtiger sind als die Live-Verfolgung.

Verzögern sich Vorlaufpunkte, verschieben sich nur die Starttermine.

## 18 Offene Punkte

| Nr. | Thema | Klärung mit | Vorlauf |
|---|---|---|---|
| O-01 | BuErf-Importmodell, Kontenplan, Steuercodes, Übergabeweg | Steuerberatung | V-01 |
| O-02 | ~~Paketgewicht~~ **entschieden 8.12.2026:** exakt, inklusive Verpackung, gewogen mit der eigenen Waage | – | erledigt |
| O-03 | PPWR-Pflichten bei eigener Zustellung an EU-Firmen | WKO | V-05 |
| O-04 | Lizenzierung der Versandverpackungen, Erleichterungen | WKO, Sammelsystem | V-05 |
| O-05 | Papieroriginale nach dem Scan vernichten? | Steuerberatung | V-01 |
| O-06 | Ablauf der Entsorgung ohne Abholung | intern, WKO | – |
| O-07 | ~~Buchung und USt des 10-%-Zuschlags~~ **entschieden 6.12.2026:** 10 % vom Bruttopreis inkl. USt, die USt trägt PPC; Steuerberatung legt nur das Konto fest | Steuerberatung (Konto) | V-01 |
| O-08 | Werkverkehr bei eigener Zustellung ins Ausland | WKO | V-05 |
| O-09 | WORM-Speicher: **8.12.2026: derzeit kein Anbieter, kommt später.** Vor der Abnahme von Stufe 0 nötig (D4, Kap. 40); Zwischenlösung bis dahin siehe Kap. 40 | Wolfgang Preier | vor Stufe 0 |
| O-12 | ~~Rust-Treiber~~ **entschieden 6.12.2026: `tokio-postgres`** (mit `deadpool-postgres`, Migrationen mit `refinery`) | – | erledigt |
| O-13 | ~~Windows-TLS hybrid?~~ **entschieden 6.12.2026:** zuerst immer PQC, Rückfall auf klassisch eingebaut und gezählt, bis alle Gegenstellen umgestellt sind ([14](../docs/14-sicherheit-pqc.md)); Test der Windows-Seite in Woche 1. **Stand 1.0.9:** Windows 11 24H2/25H2 kann X25519MLKEM768 seit 26.5.2026, muss aber per Gruppenrichtlinie eingeschaltet werden (Kap. 14) | Test Woche 1 | – |
| O-14 | EBICS bei der Sparkasse: Auftragsarten, Kosten je Lastschrift; **organisiert Wolfgang Preier 2027** | Wolfgang Preier | 2027 |
| O-15 | Paketdienst und Schnittstelle; **organisiert Wolfgang Preier 2027** | Wolfgang Preier | 2027 |
| O-18 | Arbeitsspeicher der Edge-VM nach Messung der echten Mediengröße; **später** (8.12.2026) | Messung | später |
| O-19 | ~~Rücktrittsausnahme für Pakete~~ **entschieden 6.12.2026:** Pakete nur für Firmen, dafür kein Rücktrittsrecht | – | erledigt |
| O-20 | ~~„200 km“: Luftlinie oder Straße~~ **geklärt 6.12.2026:** rund 200 Straßenkilometer oder 2,5 Stunden durchschnittliche Fahrzeit; Zustellung ab 100 € netto; Nahbereich 30 km bzw. 30 Minuten auf Anfrage | – | erledigt |
| O-21 | ~~Qualifizierter Zeitstempel~~ **entschieden 8.12.2026: ja**, wie bei einer Registrierkasse: Tagessiegel zusätzlich mit qualifiziertem eIDAS-Zeitstempel eines Vertrauensdiensteanbieters (V-39) | – | erledigt |
| O-22 | Angebot und Vertrag mPAY24 (eps, Karten, Wero, Gebühren, Testsystem): **erst nötig, wenn Stripe läuft und noch Bedarf besteht** (O-48, Vorgabe 7.12.2026) | mPAY24 | später |
| O-23 | ARGE Elektroaltgeräte Versandhandel | WKO | V-05 |
| O-24 | Schnittstelle zum externen Ticketsystem: **Vorschlag 8.12.2026** in Kap. 11 (Abschnitt „Ticketschnittstelle“); Wolfgang setzt sie im Ticketsystem selbst um | Wolfgang Preier | vor Stufe 1 |
| O-25 | BMD: Import auslösbar? Rückmeldung maschinell? Brücke auf dem BMD-Server? | BMD, Steuerberatung | V-01 |
| O-26 | ~~Eigenes Repository für die BuErf-Brücke~~ **erledigt 6.12.2026:** Repository `PPCBuErf` angelegt | – | erledigt |
| O-27 | ~~Umsatz „bis 100.000 €“ pro Tag oder pro Jahr?~~ **Geklärt 6.12.2026: pro Jahr.** Kleinstunternehmen-Ausnahme im BaFG greift für den Online-Shop (Dienstleistung); WCAG 2.2 AA bleibt freiwilliges Ziel | Wolfgang Preier | erledigt |
| O-28 | ~~GISA-Auszug~~ **entschieden 8.12.2026:** Auszüge liegen im Drive (ShopPlan/recht/texte). Zwei freie Gewerbe am Standort Pilgersdorf: **Handelsgewerbe und Handelsagentengewerbe** (GISA-Zahl 10457535) und **Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik** (GISA-Zahl 10457719). Vermietung ist nicht nötig (keine Miete, O-38). Entsorgung gegen Pauschale bleibt bei O-76 | – | erledigt |
| O-29 | ~~Domain~~ **entschieden 8.12.2026:** `ppcshop.online`; Unteradressen wie im Plan (`www.`, `konto.`, `medien.`, `pay.`, `mcp.`, `admin.`, `offen.` …) | – | erledigt |
| O-30 | ~~Erreichbarkeit admin~~ **entschieden 8.12.2026:** `admin.ppcshop.online` nur aus dem **lokalen Büronetz**. Fernzugriff ausschließlich über das VPN des Büros direkt ins Büronetz (Infrastruktur des Büros, nicht Teil des Shops). Externe Zugriffe laufen über ein **Internet-Transportnetz ohne Verbindung zum Admin-Netz** | – | erledigt |
| O-31 | Signierte MCP-Bestellschnittstelle für Firmen: **8.12.2026: Inhalt des späteren App-Pakets** (Kap. 25) | Wolfgang Preier | später, mit der App |
| O-32 | ~~Entsperren des Signierdienstes~~ **entschieden 8.12.2026:** Clevis mit Tang-Server im Admin-Netz (zwei Tang-Server, beide Räume), Passphrase von Hand als Rückfall; kein virtuelles TPM (Kap. 06) | Wolfgang Preier | erledigt |
| O-33 | Marktpreis-Quellen: Nutzungsbedingungen und `robots.txt` je Quelle; **später** (8.12.2026) | intern, ggf. Anwalt | später |
| O-34 | ~~Etikettendrucker~~ **entschieden 6.12.2026: DYMO LabelWriter 5XL** am LAN beim Lagereingang in Pilgersdorf, Original-DYMO-Etiketten (11354 ablösbar); Haftung der Muster in Woche 10 prüfen | intern | Woche 10 |
| O-35 | ~~Sätze~~ **entschieden 6.12.2026:** PC-Support 105 €/h, Datenlöschung 105 € je Datenträger, Entsorgung ab 10 kg 50 €, alles netto zzgl. USt; offen nur die Löschnorm (Verfahren) | intern | Woche 13 |
| O-36 | ~~PDF/A-Stufe, E-Rechnung eingebettet oder getrennt~~ **entschieden 6.12.2026:** PDF/A-3b mit eingebetteter Factur-X (CII) und ebInterface 6.1 | – | erledigt |
| O-37 | ~~Peppol-Zugangspunkt~~ **entschieden 6.12.2026: ecosio** mit API-Anbindung; offen nur Angebot, API-Beschreibung, Testzugang | ecosio | V-14 |
| O-38 | ~~Mietgeräte und Leasing~~ **entschieden 6.12.2026:** Miete und Leasing werden nicht angeboten | – | erledigt |
| O-39 | OSS: Registrierung, Meldeweg, Quelle der Steuersätze | Steuerberatung | V-11 |
| O-40 | Übernahme bestehender Kunden, Nummernkreise, offene Posten, laufende Verträge. **9.12.2026:** Belegnummern 6-stellig und numerische Zahlungsreferenz festgelegt (Kap. 08); Bestätigung durch die Steuerberatung offen | Steuerberatung, intern | V-11 |
| O-41 | ~~Code-Signing~~ **entschieden 6.12.2026: DigiCert oder GlobalSign** (OV-Zertifikat, Schlüssel auf Token bzw. Cloud-HSM); Anbieter nach Angebot | intern | V-16 |
| O-42 | entfällt (kein VPN, Vorgabe 6.12.2026) | – | – |
| O-43 | CRA: Hersteller trotz Open Source, Pflichten für die eigene Software | intern, WKO | – |
| O-44 | ~~Open-Source-Lizenz~~ **entschieden 6.12.2026: Apache-2.0 für Code, CC0 für Dokumentation, CRA-Seite und Rechtshinweise**; Lizenzdateien angelegt | – | erledigt |
| O-45 | ~~Leasing an Firmen~~ entfällt (kein Leasing, O-38) | – | – |
| O-47 | ~~HSTS und Sicherheits-Header für `www` und `medien`~~ **erledigt 6.12.2026**: sedat 0.2.1 bis 0.2.4 | – | erledigt |
| O-48 | Aufteilung der Zahlarten: zuerst nur Stripe; mPAY24-Plugin **8.12.2026: Inhalt des späteren App-Pakets** bzw. erst bei Bedarf | Wolfgang Preier | später, mit der App |
| O-49 | ~~Rücktritt nach Kartenzahlung ohne Zustimmung zur Überweisung~~ **erledigt 1.0.5:** Erstattung dann über den ursprünglichen Anbieter; jedes Plugin kann erstatten ([42](../docs/42-geschaeftsregeln-ablaeufe.md)); Formulierung der Vereinbarung R-41 bleibt bei der Rechtsprüfung | Rechtsprüfung | V-09 |
| O-50 | ~~Technik der Kunden-App~~ **entschieden 6.12.2026: SwiftUI und Jetpack Compose**, angebunden über API bzw. MCP und damit austauschbar | – | erledigt |
| O-51 | ~~Windows und Mac~~ **entschieden 6.12.2026: installierbare Web-App** | – | erledigt |
| O-52 | ~~Apple-Regeln~~ **entschieden 6.12.2026:** App regulär in beiden Stores; ohne Konto keine Bestellung, sonst alles nutzbar; Abos und Hosting nur im Web abschließen. **8.12.2026: Inhalt des späteren App-Pakets** | Apple (Prüfung mit V-17) | später, mit der App |
| O-53 | ~~Zustellfunktionen nativ oder PWA~~ **neu entschieden 7.12.2026: einfache Webseite im Browser**; Handy-Apps später (die Entscheidung vom 6.12. für die native App ist aufgehoben) | – | erledigt |
| O-54 | GPS- und Zeiterfassung bei Mitarbeitern: **8.12.2026: es gibt bereits Mitarbeiter.** Betriebsvereinbarung bzw. schriftliche Zustimmung jedes Mitarbeiters (§ 96a ArbVG, § 10 AVRAG) und Information nach Art 13 DSGVO **vor** der ersten Nutzung der Zustellseite mit Standort | Wolfgang Preier, Rechtsprüfung | vor Stufe 3 |
| O-55 | ~~Routenplaner~~ **entschieden 6.12.2026: Valhalla** als eigener interner Dienst, OSM-Daten Mitteleuropa lokal, Schnittstelle `RoutePlanner` ([28](../docs/28-eingang-sedat-cluster.md)) | intern | Woche 17 |
| O-56 | Paketversand: eigenes Etikett des Paketdienstes und Gefahrgutzeichen (Lithium-Batterien) neben dem QR-Etikett | Paketdienst, WKO | V-06 |
| O-57 | ~~Mac für den iOS-Simulator~~ **entschieden 6.12.2026: Mac mini**; **8.12.2026: Inhalt des späteren App-Pakets** | Wolfgang Preier | später, mit der App |
| O-58 | ~~PostgreSQL fällt nicht aus~~ **neu 1.0.5:** Annahme entfällt; Ausfallmodell mit synchronem Bereitschaftsknoten, Schreibstopp und manuellem Wechsel ([40](../docs/40-ausfallmodell-integritaet.md)); Standort siehe O-81 | – | ersetzt |
| O-59 | ~~Repository für den Gesamttest~~ **erledigt 6.12.2026:** Repository `ShopTest` angelegt | – | erledigt |
| O-60 | ~~Eingang~~ **entschieden 6.12.2026:** sedat wird zentraler Eingang; Wolfgang baut sedat zum sicheren n:m-IP-Frontend-Proxy aus ([28](../docs/28-eingang-sedat-cluster.md)) | – | erledigt |
| O-61 | ~~sedat-Ausbau zum n:m-Proxy~~ **erledigt 8.12.2026:** sedat 0.2.10 geprüft, 220 Tests grün; S-01 bis S-06 umgesetzt, Abweichungen und Regeln für die PPC-Konfiguration in Kap. 28; Rest siehe O-86 | Wolfgang Preier | erledigt |
| O-62 | ~~Hosting als Dienstleistung~~ **geklärt 6.12.2026:** bleibt im Shop; Kalkulation **später** | Wolfgang Preier | später |
| O-63 | ~~Externe VM~~ **entschieden 8.12.2026:** vorhanden, PPC hat eigene externe Server; Statusseite und Proben laufen dort | – | erledigt |
| O-64 | ~~Neue Rechtsquellen nachladen~~ **erledigt 8.12.2026:** Kennungen korrigiert (NISG 2026: 20013065, GütbefG 1995: 10007643), Texte von Wolfgang heruntergeladen (Drive ShopPlan/recht/texte) | Wolfgang Preier (Skript) | erledigt |
| O-65 | KI-VM: die KI bleibt lokal, mit oder ohne GPU; **später** (8.12.2026) | intern | später |
| O-66 | Vergleichslisten: **nicht in der ersten Fassung, für die nächste Version vorbereitet** (8.12.2026, 22:31); Daten ab Start im Katalog, Gestaltung der Anzeige noch abstimmen | Wolfgang Preier | nächste Version |
| O-67 | Gutscheine: Mehrzweck- oder Einzweckgutschein, Buchung und USt | Steuerberatung | V-01 |
| O-68 | ~~Geräte mit Lieferung vor Ort~~ **geklärt 6.12.2026:** nur im Zustellgebiet, außerhalb per Angebot | – | erledigt |
| O-69 | WhatsApp-Business-Plattform: **kommt später** (8.12.2026); bis dahin Kontobestätigung über Admin, KI-Anruf bzw. UID | intern, Rechtsprüfung | später |
| O-70 | Anlagenverzeichnis: Preis (Vorschlag 19 € netto je Monat und Firma), Laufzeit; **später** (8.12.2026) | Wolfgang Preier | später |
| O-71 | Siegel des Quartalsberichts: eigenes Siegel oder zusätzlich qualifiziertes eIDAS-Siegel; **später** (8.12.2026) | Wolfgang Preier | später |
| O-72 | ~~Zustellstaffel~~ **entschieden 7.12.2026:** Staffel gilt für Laufkundschaft (Aufpreis 50 €/h auf die einfache Fahrzeit über der Grenze, je angefangene Viertelstunde, auch für Geräte); **Kunden mit Abnahmevertrag zahlen keine Zustellkosten**, gleich welcher Aufwand | – | erledigt |
| O-73 | Fehlende Rechtsquellen: NISG 2026 und GütbefG **heruntergeladen 8.12.2026** (siehe O-64); offen bleibt nur die wortgenaue Prüfung V-09 | intern, Rechtsprüfung | V-09 |
| O-74 | Bezug von Distributoren im Ausland: Speichermedienvergütung (austro mechana) und Herstellerpflichten nach EAG-VO, Batterie- und Verpackungsverordnung (EDM) | WKO, Steuerberatung | V-24, Stufe 1 |
| O-75 | Registrierkassenpflicht: bestätigen, dass Online-Zahlungen, Überweisung und Lastschrift keine Barumsätze sind und vor Ort nicht kassiert wird | Steuerberatung | V-01 |
| O-76 | Entsorgung gegen Pauschale: Pflichten nach AWG (Abfallsammler, Aufzeichnungen, Erlaubnis), Abgrenzung zur kostenlosen Händler-Rücknahme nach EAG-VO | WKO | Stufe 1 |
| O-77 | ~~Termin des Monats-Release~~ **entschieden 8.12.2026:** erster Dienstag im Monat, 20:00 Uhr | – | erledigt |
| O-78 | ~~Löschregeln freigeben~~ **entschieden 7.12.2026:** Regeln aus [39](../docs/39-datenklassen-loeschung.md) gelten so | – | erledigt |
| O-79 | ~~Journal-Schreibweg~~ **entschieden 7.12.2026:** geschützte PostgreSQL-Funktion `journal.buchen()` in derselben Transaktion; Outbox entfällt (ersetzt E-01 A) | – | erledigt |
| O-80 | ~~Redis zum Start~~ **entschieden 7.12.2026:** kein Redis; Sitzungen, Warenkörbe, Tokens, Sperren in PostgreSQL | – | erledigt |
| O-81 | ~~Fehlerdomänen~~ **entschieden 8.12.2026:** D2 = Bereitschaftsknoten auf einem **anderen Proxmox-Cluster in einem anderen Raum**, verbunden über eine doppelte, ausfallsichere 100-Gbit/s-LWL-Leitung; D3 = Administrationsdomäne **außerhalb** | – | erledigt |
| O-82 | ~~Admin-Sicherheit~~ **entschieden 7.12.2026:** vier Stufen; **8.12.2026: Hardware-Schlüssel werden beschafft** | Wolfgang Preier | Woche 3 |
| O-83 | ~~Sätze~~ **entschieden 8.12.2026:** interner Stundensatz **75 €** (wird sich noch ändern), km-Satz **0,35 €** (Elektrofahrzeuge); Mindestdeckungsbeitrag je Bestellung **5 %** des Nettoumsatzes nach allen Vergünstigungen | Wolfgang Preier | erledigt |
| O-84 | ~~CSV~~ **entschieden 8.12.2026:** CSV wird nicht geprüft angenommen; der angemeldete Kunde lädt eine CSV-Datei **selbst auf der Webseite in seinen Warenkorb** hoch. Keine CSV per Mail. Was im Warenkorb landet, sieht und prüft der Kunde vor der Bestellung | – | erledigt |
| O-85 | ~~Eigenbau oder fertige Geräte~~ **entschieden 8.12.2026:** PPC ist **Hersteller mit allen Pflichten und Rechten**; alle bekannten und künftigen EU-Regelungen werden eingebaut, auch wo Ausnahmen für kleine Unternehmen gelten (CRA, GPSR, PHG, CE, RED, EAG, Batterien, Ökodesign, REACH, EUDR, DSA, DMA, Data Act u. a.): [44](../docs/44-herstellerpflichten-konformitaet.md); PPWR vollständig mit allen Abläufen: [45](../docs/45-ppwr-verpackung.md); Lieferkette und Sicherheitsnachweise: [46](../docs/46-lieferkette-sicherheitsnachweise.md) | – | erledigt |
| O-86 | ~~sedat mit mehreren aktiven Knoten~~ **entschieden 8.12.2026:** ein aktiver sedat-Knoten plus Failover (Bereitschaft im anderen Raum, VRRP); bei Bedarf später mehr. **S-07 wird derzeit nicht umgesetzt**, weil es einen globalen Load-Balancer voraussetzen würde. Rate-Limits je Konto zählt ppc-core in PostgreSQL | – | erledigt |
| O-87 | ~~Übergang bis EBICS und Paketschnittstelle~~ **entschieden 8.12.2026:** für EBICS und Paketdienst je ein **Stub**, eine **virtuelle Bank** (EBICS-Empfänger) und ein **virtueller Paketdienst**, die wie echte reagieren; getestet wird gegen diese ([31](../docs/31-schnittstellentests-risiko.md)). Der Dateiweg über George und das Paketportal bleibt als Übergang bis 2027 vorgesehen (Vorschlag aus 1.0.9) | – | erledigt |
| O-88 | ~~Ablage der Simulatoren~~ **entschieden 8.12.2026: Repository ShopTest** (Rust-Workspace `sim/`, [31](../docs/31-schnittstellentests-risiko.md)) | – | erledigt |
| O-89 | ~~„DCA“~~ **geklärt 8.12.2026, 19:43: gemeint war der AI Act.** KI-Verordnung vollständig in [44](../docs/44-herstellerpflichten-konformitaet.md), Abschnitt 8 (1.0.11) | – | erledigt |
| O-90 | **Neu 1.0.10: Pfand für Mehrwegkisten** bei Laufkunden (Vorschlag 10 € je Kiste, Firmenkunden mit Vertrag ohne Pfand) ([45](../docs/45-ppwr-verpackung.md), P-03) | Wolfgang Preier | Stufe 3 |
| O-91 | ~~Zeitgrenzen der Abläufe~~ **entschieden 9.12.2026, 01:04:** Sitzung solange aktiv, höchstens 12 h; Kassenstand 30 min; Stripe 30 min; Online-Bestellung 24 h; Vorkasse 3 Werktage; PPC-Freigabe 2 Werktage; Rückgabe 30 Werktage (höchstens 7 Wochen); Zustellung 2 Versuche ([47](../docs/47-ablaeufe-rueckfaelle.md)) | – | erledigt |
| O-92 | ~~Annahme erst nach Zahlung bzw. Freigabe~~ **entschieden 9.12.2026:** ja; dazu Kunden mit **Sofortannahme** (sofortige automatische Annahme auf Rechnung oder SEPA-Einzug nach Bestätigung von AGB, ARA-Hinweis, elektronischer Zustellung) ([47](../docs/47-ablaeufe-rueckfaelle.md), A-06) | – | erledigt |
| O-93 | ~~Preisschutz während Freigaben~~ **entschieden 9.12.2026:** Preis wird mit dem Bestellbutton festgeschrieben und ändert sich bis zur Freigabe nicht mehr ([47](../docs/47-ablaeufe-rueckfaelle.md), A-07) | – | erledigt |
| O-94 | ~~Artikel vorübergehend nicht bestellbar~~ **entschieden 9.12.2026, 13:33:** ja; dazu Seite „Offene Punkte“ mit Ticket für alle Admin-Entscheidungen, Lagerregel je Artikel, Lieferantenkategorien und automatische Ersatzwahl ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)) | – | erledigt |
| O-95 | ~~Stundensatz in den NLnet-Anträgen~~ **entschieden 9.12.2026: 75 €/h** ([foerderung/](../foerderung/README.md)) | – | erledigt |
| O-96 | ~~Antragsteller je Förderprogramm~~ **entschieden 9.12.2026:** frei wählbar, beide Firmen gehören Wolfgang Preier. Vorschlag: NLnet über das Einzelunternehmen (dort entsteht und läuft PPCShop); FFG über die Firma, die laut FFG-Erstgespräch förderfähig ist und Entwicklung und Kosten trägt ([Checkliste](../foerderung/checkliste-einreichung.md)) | – | erledigt |
| O-97 | ~~Reihenfolge der Anträge~~ **entschieden 9.12.2026:** NLnet A, B, C bis 3.1.2027, danach FFG | – | erledigt |
| O-98 | ~~Erkennen des Sitzungsendes~~ **entschieden 9.12.2026, 02:17:** Abschiedssignal beim Verlassen der Seite und keine Folgeanfrage binnen 2 min → Ende; ohne Signal Ende nach **1 h** ohne Lebenszeichen; höchstens 12 h ([47](../docs/47-ablaeufe-rueckfaelle.md), A-03) | – | erledigt |
| O-99 | ~~Kalkulation mit dem Lieferanten, den die Auswahlregel mit Kategorien wählen würde~~ **entschieden 9.12.2026, 14:04: akzeptiert** ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)) | – | erledigt |
| O-100 | ~~Kunde wählt binnen 14 Tagen nicht: Zeile bleibt storniert, Rückzahlung (Firmen auf Wunsch Guthaben)~~ **entschieden 9.12.2026, 14:04: akzeptiert** ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)) | – | erledigt |
| O-101 | ~~keine automatische Nachbestellung beim Mindestlager zum Start, später je Artikel einschaltbar~~ **entschieden 9.12.2026, 14:04: akzeptiert** ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)) | – | erledigt |
| O-102 | Siegeldienste selbst anbieten (Stufe A „PPC-Siegel“, Stufe B WORM-Archiv; qualifizierter Dienst nur prüfen), neue Repositories `ppc-siegeldienst` und `ppc-pruefen` ([49](../docs/49-siegeldienste-vertraege.md) Abschnitt 5). Vorschlag: ja, nach Stufe 2 | Wolfgang Preier | nach Stufe 2 |

Entfallen gegenüber 0.4.1: O-10 (Hosting bei Malama, das Rechenzentrum stellt PPC selbst), O-11, O-16, O-17 (Barcode-Erkennung, jetzt eingebundene Bibliothek).

## 19 Abos und Hosting

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-22).

> **Verbindlich (seit 1.0.5):** Miete und Leasing sind nicht im Angebot (O-38). Für Hosting sind Data Act und DSA getrennt zu prüfen (V-31).

**Vorgabe (6.12.2026, O-38, O-62):** Miete und Leasing von Geräten werden **nicht** angeboten. Es gibt Software-Abos, Hosting als Dienstleistung (bleibt im Shop), Colocation und Managed Service. Die Preise für Hosting werden später auf Basis der Kosten des Rechenzentrums in Wolkersdorf kalkuliert.

### Vertragsarten

| Art | Was der Kunde bekommt | Eigentum an der Hardware | Kundenarten |
|---|---|---|---|
| **Software-Abo** | Nutzung eigener Software (IT-Helpdesk, Webserver, Windows-CMS, CMS-Templates, KI-Agent-Hosting), Updates, ggf. Support | – | Firma, Privat |
| **Hosting als Dienstleistung** | virtueller Server, Speicher oder Webhosting als **Leistung** im Rechenzentrum von PPC; kein bestimmtes Gerät wird überlassen | PPC (bleibt Betriebsmittel von PPC) | Firma, Privat |
| **Hosting – Colocation** | Kunde stellt die Hardware, PPC stellt Platz im Rack, Strom, Netz, Kühlung | Kunde | Firma (Privat auf Anfrage) |
| **Managed Service** (Zusatz) | Betreuung, Updates, Überwachung, Sicherung zu einem der obigen | – | Firma, Privat |

### Datenmodell (Schema `vertrag`)

| Objekt | Inhalt |
|---|---|
| Vertrag | Nummer, Kunde, Art, Beginn, Mindestlaufzeit, Verlängerung (automatisch um x Monate), Kündigungsfrist, Abrechnungsintervall (monatlich, quartalsweise, jährlich), Abrechnung im Voraus oder im Nachhinein, Zahlart, Mandat, Status |
| Position | Leistung (Artikel oder Dienstleistung), Menge, Preis, Rabatt, Steuerregel (Leistungsort, OSS), Zeitraum |
| Wertsicherung | Index (z. B. VPI 2020), Basiswert, Schwelle, Anpassungszeitpunkt, Ankündigungsfrist |
| Nutzungswerte | z. B. Strom (kWh), Datenvolumen, Speicher, Höheneinheiten; Erfassung manuell oder per Schnittstelle |
| Gerät (Schema `anlage`) | eigene Hosting-Hardware von PPC (Betriebsmittel, nicht dem Kunden zugeordnet) und bei Colocation die Geräte des Kunden als Verzeichnis |
| Leistungssperre | Zeitpunkt, Grund, Umfang, Ankündigung, Aufhebung |
| Dokumente | Vertrag, Leistungsbeschreibung, SLA, AV-Vertrag, Übergabeprotokolle |

Ereignisse: VERTRAG_BEGONNEN, VERTRAG_GEAENDERT, VERTRAG_VERLAENGERT, VERTRAG_GEKUENDIGT, VERTRAG_BEENDET, LEISTUNG_GESPERRT, LEISTUNG_ENTSPERRT, ANLAGE_ZUGANG, ANLAGE_ABGANG, MANDAT_ERTEILT, MANDAT_WIDERRUFEN.

### Abschluss

1. **Im Shop**: Software-Abos und Standard-Hosting (Dienstleistung, Colocation in festen Größen) sind Artikel mit Vertragsvorlage. Der Kunde wählt Laufzeit und Zahlart, bestätigt AGB, Leistungsbeschreibung und ggf. AV-Vertrag.
2. **Per Angebot**: größere Hosting- und Colocation-Verträge sowie Managed Service entstehen aus einem Angebot in der Admin-App; der Kunde nimmt im Konto mit Bestellbutton an.
3. **Privatkunden** bekommen vor dem Button: Laufzeit, Kündigungsfrist, Gesamtkosten der Mindestlaufzeit, Hinweis auf das Rücktrittsrecht und die Frage, ob die Leistung **vor Ablauf der Rücktrittsfrist beginnen** soll. Nur bei ausdrücklichem Wunsch beginnt sie sofort; bei Rücktritt zahlt der Kunde dann anteilig (§§ 10, 16 FAGG). Bei rein digitalen Inhalten erlischt das Rücktrittsrecht nur mit Zustimmung und Bestätigung (§ 18 FAGG) (Prüfung V-09).
4. Vertragsbestätigung als PDF/A per Mail; im Konto jederzeit abrufbar.

### Abrechnung

| Schritt | Umsetzung |
|---|---|
| Abrechnungslauf | täglich: alle Verträge mit fälliger Periode; Rechnung je Kunde und Stichtag (mehrere Verträge auf einer Rechnung möglich) |
| Leistungszeitraum | je Position auf der Rechnung |
| Anteilige Beträge | bei Beginn, Änderung oder Ende innerhalb der Periode, tagesgenau |
| Nutzungsabhängiges | im Nachhinein mit den erfassten Werten |
| Zahlung | SEPA-Lastschrift (Standard bei Verträgen), Überweisung mit Rabatt, Karte (Stripe, nur Abo) |
| Vorabinformation | Mail vor dem Einzug ([08](../docs/08-zahlung.md)) |
| Steuer | Leistungsort nach Regeltabelle; OSS bei elektronischen Dienstleistungen an Privat im EU-Ausland ([12](../docs/12-buchfuehrung-bmd.md)) |
| Wertsicherung | Anpassung nach Index zum vereinbarten Zeitpunkt, angekündigt mit Frist; VERTRAG_GEAENDERT |

### Verlängerung, Änderung, Kündigung

| Vorgang | Umsetzung |
|---|---|
| Verlängerung | automatisch laut Vertrag; Erinnerung per Mail vor Ablauf der Kündigungsfrist (für Privatkunden verpflichtend nach § 6 Abs 1 Z 2 KSchG zu prüfen) |
| Änderung | Upgrade sofort anteilig; Downgrade zum Periodenende |
| Kündigung | **im Konto mit einem Klick** („Vertrag kündigen“), Bestätigung sofort per Mail mit Enddatum; auch per Mail oder Brief |
| Ende | Datenrückgabe bzw. Löschung (Frist laut Vertrag), Rückgabe der Hardware bei Colocation; VERTRAG_BEENDET |

### Leistungssperre bei Nichtzahlung

1. Ankündigung mit der 2. Mahnung, Frist laut Vertrag (Vorschlag 7 Tage).
2. Sperre: Software-Abo und Hosting gesperrt (Daten bleiben), Colocation: Zugang und Netz gesperrt, Strom bleibt, Hardware wird nicht entfernt.
3. Aufhebung automatisch nach Zahlungseingang.
4. Kündigung durch PPC nach weiterer Frist laut AGB.

### Betrieb und Pflichten

| Thema | Umsetzung |
|---|---|
| Leistungsbeschreibung und SLA | Verfügbarkeit, Wartungsfenster, Reaktionszeiten, Sicherung, Haftung je Produkt ([24](../docs/24-rechtstexte.md)) |
| Auftragsverarbeitung | Bei Hosting und Managed Service verarbeitet PPC Daten des Kunden: AV-Vertrag nach Art 28 DSGVO wird mit dem Vertrag geschlossen. Bei reiner Colocation ohne Zugriff in der Regel nicht nötig (Prüfung V-09). |
| Rechenzentrum | eigener Proxmox-Cluster von PPC |
| Geräteakte | Colocation-Geräte des Kunden erscheinen in der Kundenakte ([20](../docs/20-kundenkonto.md)) |
| Buchhaltung | Hosting-Hardware ist Anlagevermögen von PPC (normale Anlagenbuchhaltung, keine Miet- oder Leasingverträge) |
| Eigene Software | CRA-Pflichten, Update-Zusage je Produkt ([14](../docs/14-sicherheit-pqc.md)) |

## 20 Kundenkonto, Firmen und Kundenakte

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-01 bis A-03).

### Kontoarten

| Art | Merkmal | Regeln |
|---|---|---|
| Privat | keine UID | Verbraucherregeln ([01](../docs/01-anforderungen.md)) |
| Firma | UID geprüft (Stufe 2) oder von PPC als Firma freigegeben (z. B. ohne UID: Kleinunternehmer, Verein) | Unternehmerregeln; Nettopreise zuerst; Rechnungskauf nach Freigabe |
| Direktkunde | ohne Online-Konto, von PPC angelegt | kann später ein Online-Konto bekommen; die Historie bleibt erhalten |

Der Shop zeigt beiden dieselbe Oberfläche. Unterschiede entstehen nur durch die Regeln im Hintergrund.

**Bestellen nur mit bestätigtem Konto (SV-01, 6.12.2026):** Privat per Admin, WhatsApp oder KI-Anruf; Firma per Admin, WhatsApp oder UID. Die Wege werden genau so angezeigt ([35](../docs/35-verkauf-firmenfunktionen.md)).

### Firmenkonten mit mehreren Benutzern

| Rolle | Darf |
|---|---|
| Inhaber | alles, Benutzer verwalten, Zahlarten, Mandate, Freigaberecht vergeben; hat selbst das Freigaberecht |
| Admin (Kunden-Admin) | Benutzer und Budgets verwalten, Lieferadressen; **darf Bestellungen freigeben, dem Entscheider gleichgestellt** (8.12.2026); keine Zahlarten und Mandate |
| Besteller | Warenkorb, Bestellung bis zu einem Limit; darüber Freigabe nötig |
| Entscheider | keine eigene Rolle, sondern das Merkmal **Freigaberecht** an einem Account (jede Rolle außer Leser); beim Kunden hinterlegt und auf der Seite „Freigaben“ im Konto für alle Benutzer der Firma sichtbar |
| Buchhaltung | Rechnungen, Belege, offene Posten, Mandate ansehen |
| Leser | alles ansehen, nichts ändern |

Weitere Firmenfunktionen:
- mehrere Lieferadressen (Standorte) und Rechnungsadressen
- Bestellnummer des Kunden (PO) und Kostenstelle je Bestellung, auf der Rechnung gedruckt
- Rahmenkonditionen und Zahlart-Rabatte je Firma
- Wiederbestellung früherer Bestellungen und Pakete
- **Merk- und Bestelllisten** mit eigener Nummer `<Kundennummer>-L-<n>` (SV-04)
- **Budgets** (0, je Mitarbeiter und Monat, je Firma und Monat) mit Freigabe durch Entscheider, Kunden-Admin oder PPC-Admin (gleichgestellt, SV-05, [35](../docs/35-verkauf-firmenfunktionen.md))
- Packstationen als Lieferadresse für Paketversand (SV-23)
- später: signierte MCP-Bestellschnittstelle (O-31)

### Anmeldung

Passkey bevorzugt, alternativ Passwort mit TOTP ([04](../docs/04-dienste-api-mcp.md)). Jeder Benutzer hat seine eigenen Anmeldedaten; geteilte Konten gibt es nicht.

### Kundenakte

Jedes Konto kann alles nachvollziehen, solange es besteht; Belege bis zum Ende ihrer gesetzlichen Frist. **Lebenslang** nur, wenn der Kunde die „Lebenslange Kundenakte“ wählt (Korrektur 1.0.5, [39](../docs/39-datenklassen-loeschung.md)):

| Bereich | Inhalt |
|---|---|
| Aktivitäten | Anmeldungen, Änderungen an Konto, Adressen, Benutzern, Mandaten, Einwilligungen (wer, wann, was) |
| Bestellungen | alle Bestellungen mit Zeitleiste, Positionen, Preisen, Rabatten |
| Belege | Rechnungen, E-Rechnungen, Gutschriften, Lieferscheine, Übergabenachweise, Mahnungen, Löschprotokolle als Download |
| Verträge | Abos, Hosting, Colocation mit Laufzeit, Kündigungsfrist, Rechnungen; Kündigen mit einem Klick |
| Geräte | jedes gekaufte Gerät und jedes Colocation-Gerät mit **Seriennummer**, Kaufdatum, Lieferant (intern), **Gewährleistungsende**, Herstellergarantie, **Update-Zeitraum**, zugehörige Tickets und Reklamationen; Erinnerung vor Gewährleistungsende; **Fremdgeräte und bestehende Anlagen** mit Anschaffungsdatum, Quelle (Händler, Beleg) und **Wartungsverträgen** (Anbieter, Leistung, Laufzeit); für das Anlagenverzeichnis zusätzlich Unterstützungsende mit Quelle; Nachbestell-Codes ([37](../docs/37-servicedienste-ideen.md)) |
| **Meine Zustellregel** | je Lieferadresse PLZ, Fahrzeit nach Pilgersdorf, geltende Zustellstaffel bzw. eigene Zustellregel, Kosten bei 100, 200 und 500 € Warenwert; Mail bei jeder Änderung ([09](../docs/09-lieferung.md)) |
| Berichte | Quartalsberichte „IT-Sicherheits- und Update-Bericht“ (Abo Anlagenverzeichnis) mit Siegel und Prüflink |
| Tickets | Liste der Tickets aus dem Ticketsystem mit Status und Link |
| Zahlungen | offene Posten, Kundenguthaben mit Bewegungen, Mandate, hinterlegtes Konto für Rücküberweisungen, Bestellgrenze |
| Alarme und Newsletter | aktive Alarme und Anmeldungen, jederzeit sperren oder löschen ohne Rückfrage ([21](../docs/21-marketing.md)) |
| Datenschutz | Auskunft als Download, Löschantrag |

Die Geräteakte entsteht aus dem Journal (Einheit, Seriennummer, Verkauf, Übergabe, Rückgabe) und ist eine neu aufbaubare Sicht.

### Aufbewahrung

**Entschieden 7.12.2026 (O-78, Wolfgang Preier):** Es gelten ausschließlich die Datenklassen und die zehn Regeln aus [39](../docs/39-datenklassen-loeschung.md). Für das Kundenkonto heißt das:

- Die Akte zeigt alles, solange das Konto besteht; Belege bis zum Ende ihrer gesetzlichen Frist (7 Jahre, OSS 10 Jahre). Lebenslang nur, wenn der Kunde „Lebenslange Kundenakte“ wählt.
- **Löschantrag** (im Konto mit Passkey oder schriftlich): offene Bestellungen, Verträge, offene Posten und Guthaben werden vorher angezeigt und abgeschlossen (Guthaben wird zurücküberwiesen). Konto, Benutzer, Passkeys, Adressen, Listen, Anlagenverzeichnis, Alarme, Zustellregel und Bankverbindung (Klasse B) sowie kurzlebige Daten (Klasse C) werden sofort gelöscht. Belege und Journal (Klasse A) werden **gesperrt**; die Zuordnung `customer_ref` → Kunde bleibt gesperrt bis zum Ende der längsten Frist. Der Kunde bekommt eine Bestätigung mit der Liste, was gelöscht und was bis wann gesperrt ist.
- **Inaktive Konten:** nach 3 Jahren ohne Anmeldung, Bestellung und Vertrag eine Mail, nach weiteren 60 Tagen wie ein Löschantrag; Abnahmevertrag ausgenommen.
- Ein **Löschregister** verhindert, dass eine Wiederherstellung aus einer Sicherung ein gelöschtes Konto zurückbringt.


## 21 Marketing, Auffindbarkeit und Statistik

### Newsletter und Alarme

| Art | Inhalt |
|---|---|
| Newsletter | Neuheiten, Pakete, Aktionen; Versand aus der Admin-App |
| Preisalarm | Mail, wenn der Preis eines Produkts oder Pakets unter einen Wunschpreis fällt |
| Verfügbarkeitsalarm | Mail, wenn ein Produkt wieder bestellbar ist oder die Lieferprognose unter x Tage fällt |

**Double-Opt-in für alle, auch für bestehende Kunden:**
1. Anmeldung auf der Produktseite, im Konto oder im Fuß der Seite.
2. Bestätigungsmail mit Link (gültig 48 Stunden). Angemeldete Kunden können stattdessen direkt auf der Webseite mit Passkey bestätigen, erhalten aber trotzdem die Mail.
3. Erst nach Bestätigung ist die Anmeldung aktiv. Gespeichert werden Zeitpunkt der Anmeldung, der Bestätigung, IP gekürzt, Text der Einwilligung; EINWILLIGUNG_ERTEILT.
4. Jede Mail enthält einen Abmeldelink, der ohne Anmeldung und ohne Rückfrage wirkt.
5. Im Konto lassen sich alle Alarme und Anmeldungen jederzeit **sperren oder löschen, ohne Rückfrage**; EINWILLIGUNG_WIDERRUFEN.

Grundlage: § 174 TKG 2021 und DSGVO (Prüfung V-09). Alarme sind auf 50 je Konto begrenzt. Versand über M-Con mit gedrosselter Rate.

### Preisvergleich-Feeds

`ppc-sitegen` erzeugt bei jeder Generation Feeds für:
- Geizhals (CSV nach Händler-Spezifikation)
- idealo (CSV)
- Google Merchant Center (XML)

Inhalt: Artikel, EAN, Herstellernummer, Bruttopreis, Versandkosten, Lieferprognose, Link, Bild. Die Feeds liegen unter `www.ppcshop.online/feeds/`; die Portale holen sie ab. Händlerkonten: V-15.

### Marktpreise

Siehe [07](../docs/07-import-preis.md): `ppc-crawl` sammelt Vergleichspreise für die Admin-App. Keine automatische Preisänderung.

### Auffindbarkeit (SEO)

| Thema | Umsetzung |
|---|---|
| URLs | sprechend, nur `[a-z0-9-]`, z. B. `/laptops/lenovo-thinkpad-t14-gen-6/` |
| Kanonische URL | je Seite; Varianten zeigen auf die Hauptseite |
| `sitemap.xml` | bei jeder Generation |
| Strukturierte Daten | schema.org `Product`, `Offer` (Preis, Verfügbarkeit, Lieferzeit), `Organization`, `BreadcrumbList` als JSON-LD |
| Ausgelistete Produkte | Seite bleibt mit Hinweis und Nachfolgern oder `410` nach Frist |
| Geschwindigkeit | statische Seiten, vorkomprimiert, Bilder in passender Größe |

### Statistik ohne Cookies

`ppc-stats` wertet nur Server-Logs aus ([16](../docs/16-betrieb.md)). Keine Cookies, kein Fingerprinting, keine Dienste Dritter. Ein Cookie wird nur gesetzt, wenn es technisch nötig ist (Sitzung nach Anmeldung); darauf weist jede Anmeldung hin. Sollte später doch ein nicht notwendiges Cookie nötig werden, wird es **bei jedem Besuch** neu bestätigt, ohne vorausgewählte Zustimmung.

### Bewertungen (später)

Werden Kundenbewertungen eingeführt, muss der Shop angeben, ob und wie geprüft wird, dass Bewertungen von echten Käufern stammen (UWG idF Modernisierungsrichtlinie). Vorschlag: nur Käufer mit Seriennummer im Konto können bewerten.

## 22 Datenschutz

> **Verbindlich (seit 1.0.5):** Verbindliche Datenklassen und Fristen: [39](../docs/39-datenklassen-loeschung.md).

### Grundsätze

1. Nur notwendige Daten; Personendaten getrennt vom Journal (Pseudonym `customer_ref`).
2. Keine Weitergabe an Dritte außer zur Vertragserfüllung (Zahlung, Paketdienst) und an die Steuerberatung.
3. Keine Cookies außer der Sitzung, keine Statistikdienste Dritter, Schriften selbst gehostet.
4. Die KI bekommt keine Personendaten.

### Verzeichnis der Verarbeitungstätigkeiten (Art 30 DSGVO)

| Verarbeitung | Daten | Zweck | Rechtsgrundlage | Empfänger |
|---|---|---|---|---|
| Kundenkonto | Name, Firma, Adressen, Mail, Telefon, UID, Passkey-Schlüssel, Benutzer und Rollen | Vertrag, Kundenakte | Art 6 Abs 1 lit b | – |
| Bestellung und Lieferung | Bestelldaten, Lieferadresse, Unterschrift, Foto bei Abstellung, Standort bei Übergabe | Vertrag, Nachweis | lit b, lit c (Aufbewahrung), lit f (Nachweis) | Paketdienst |
| Zahlung | Zahlart, IBAN, Mandat, Zahlungsstatus, Guthaben, Zustimmung zum Erstattungsweg | Vertrag | lit b | mPAY24, Stripe, Bank |
| Kunden-App (später) | Geräte-Token für Push, App-Version, Betriebssystem | Benachrichtigungen | lit a (Push), lit b | Apple (APNs), Google (FCM) |
| Live-Verfolgung | Standort der Tour alle 5 Minuten bei geöffneter Zustellseite, Alarm-Orte des Kunden | Information des Empfängers | lit b; Alarm-Orte lit a | – |
| Zeiterfassung, GPS (Zusteller, Mitarbeiter) | Arbeitszeit, Standortspur während der Nutzung, Kunde, Tätigkeit | Arbeitszeitaufzeichnung, Leistungsnachweis | lit c (AZG), lit b; bei Mitarbeitern Betriebsvereinbarung bzw. Zustimmung (O-54) | – |
| Passwortsafe | Zugangsdaten zu Kundenstandorten, Abrufprotokoll | Zutritt im Auftrag des Kunden | lit b | – |
| Buchhaltung | Belege, Buchungen | gesetzliche Pflicht | lit c | Steuerberatung |
| Mahnwesen, Sperre | offene Posten, Mahnungen | Forderung | lit b, lit f | ggf. Inkasso |
| UID- und OSS-Nachweise | UID-Abfrage, Wohnsitznachweise | gesetzliche Pflicht | lit c | FinanzOnline |
| Verträge, Hosting | Vertragsdaten; Daten des Kunden auf gehosteten Systemen | Vertrag; Auftragsverarbeitung | lit b; Art 28 | – |
| Newsletter, Alarme | Mail, Einwilligungsnachweis, Wunschpreise | Werbung, Information | lit a | – |
| Tickets | Anfrage, Bezug | Support | lit b, lit f | Ticketsystem (eigenes System) |
| Server-Logs | IP (nach 24 h gekürzt), Zeit, Pfad, User-Agent | Sicherheit, Statistik | lit f | – |
| Kontaktformular | Name, Mail, Nachricht | Anfrage | lit b, lit f | – |
| Datenlöschung, Entsorgung | Seriennummer, Löschprotokoll | Nachweis | lit b, lit c | Entsorger |
| Anlagenverzeichnis (B2B-Abo), Fremdgeräte | Geräte, Seriennummern, Anschaffungsdatum, Quelle, Wartungsverträge, vom Kunden eingetragene Benutzer und Standorte, Quartalsberichte | Vertrag; für Kundendaten Auftragsverarbeitung | lit b; Art 28 (AVV R-25) | – |
| Zero-Touch-Nachbestellung | Code ↔ Gerät ↔ Firma, Scan-Zeitpunkt, Bestellung | Vertrag | lit b | – |
| KI-Angebots-Konfigurator | Anfragetext, Werkzeugaufrufe, Entwurf (90 Tage), ohne Anmeldung ohne Personenbezug außer IP | Angebot, Nachvollziehbarkeit | lit b, lit f | – (lokal) |
| Zustellregel | Lieferadresse, PLZ, Fahrzeit, eigene Zustellregel | Vertrag, Preisangabe | lit b | – |
| Kontobestätigung | Telefonnummer, WhatsApp-Nachricht mit Code, Weg und Zeitpunkt der Bestätigung | Schutz vor Bestellbetrug | lit b, lit f | WhatsApp (Meta) nur beim Weg WhatsApp (O-69) |
| Angebotsanfrage ohne Konto | Name, Firma, Mail, Telefon, Warenkorb | Angebot | lit b | – |
| Mail-Bestellung | Mailinhalt, Absender | Warenkorb-Entwurf | lit b | – (lokale KI) |
| KI-Suche | Suchtext (ohne Bezug zur Person gespeichert) | Suche | lit f | – (lokale KI, keine Weitergabe) |
| Bewertungen | Pinguine, Text, gewählter Anzeigename, Kaufbezug | Information anderer Kunden | lit a | öffentlich |
| Zubehör-Auswertung | nur Artikel-Paare aus Bestellungen, ohne Personenbezug | Vorschläge | lit f | – |

### Löschfristen

**Entschieden 7.12.2026 (O-78):** Die verbindliche Fristentabelle und die Löschregeln stehen ausschließlich in [39](../docs/39-datenklassen-loeschung.md). Die frühere Tabelle dieses Abschnitts ist entfallen. Für den Standort der Zustellung ist vor Stufe 3 eine Datenschutz-Folgenabschätzung zu machen (V-30). Die lokale KI verarbeitet Kundenmails und Anfragen und steht im Verarbeitungsverzeichnis ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 10).

### Auftragsverarbeitung

| Rolle | Mit wem | Vertrag |
|---|---|---|
| PPC als Auftragsverarbeiter | Hosting-Kunden (Hosting, Managed Service) | AV-Vertrag nach Art 28 als Teil des Vertrags ([24](../docs/24-rechtstexte.md)) |
| PPC als Verantwortlicher | Stripe, mPAY24 | Datenschutzvereinbarungen der Anbieter |
| | Apple, Google (Push-Dienste, Stores) | Bedingungen der Plattformen; Push-Inhalte ohne Personendaten |
| | Mailversand, falls ein externer Anbieter genutzt wird | AV-Vertrag |
| | Paketdienst | eigener Verantwortlicher, keine AV |
| | Steuerberatung | Steuerberater, eigene Verantwortung (Berufsrecht) |

### Betroffenenrechte

Auskunft als Download im Konto, Berichtigung im Konto, Löschung des ganzen Kontos jederzeit im Konto oder per Antrag (sofort; nur Pflichtbelege bleiben), Widerspruch gegen Werbung ohne Rückfrage, Datenübertragbarkeit als JSON und CSV. Frist ein Monat; jede Anfrage wird protokolliert.

### Datenschutz-Folgenabschätzung

Prüfung in Woche 0: Es gibt keine umfangreiche Verarbeitung besonderer Kategorien, kein Profiling, keine systematische Überwachung. Voraussichtlich ist keine Folgenabschätzung nötig; das Ergebnis wird dokumentiert. Der Standort bei der Übergabe wird nur im Moment der Bestätigung gespeichert.

### Datenpanne

Meldung an die Datenschutzbehörde binnen 72 Stunden, Benachrichtigung Betroffener bei hohem Risiko; Ablauf im Betriebshandbuch.

## 23 Gestaltung und Bedienung

### Vorgaben, die noch fehlen

Logo, Farben, Schriften und Bildsprache liefert PPC. Bis dahin entsteht ein schlichtes, gut lesbares Layout, das sich über CSS-Variablen anpassen lässt.

### Seitenaufbau

| Bereich | Inhalt |
|---|---|
| Kopf | Logo, Suche, Kategorien, Pakete, Hosting und Abos, Konto, Warenkorb, Umschalter „Preise netto/brutto“ |
| Fuß | Impressum, AGB, Datenschutz, **Vertrag widerrufen**, Versand und Lieferung, Zahlung und Rabatte, Rücknahme und Entsorgung, Barrierefreiheit, Siegel, Open Source |

### Seiten

| Seite | Inhalt |
|---|---|
| Start | Schwerpunkte (Pakete, aktuelle Systeme, Hosting), Vertrauenselemente (Zustellung durch PPC, öffentliche Siegel) |
| Kategorie | Liste mit Bild, Kerndaten, Preis netto und brutto, Lagerstatus; **keine Lieferprognose** in Listen; Filter und Sortierung serverseitig |
| Suche | Volltext und Filter, serverseitig gerendert |
| Produkt | Bildergalerie (bis 10 Bilder), **3D-Ansicht**, Beschreibung, technische Daten, Pflichtblöcke, Preis netto und brutto, **Rabatte je Zahlart**, **Lieferprognose**, Kompatibilität, Varianten (mit/ohne Netzteil), Alarm setzen, in den Warenkorb |
| Paket | Bestandteile mit Bild und Pflichtangaben, Wahlpositionen, Paketpreis, Ersparnis gegenüber Einzelkauf, Lieferprognose |
| Vergleich | bis vier Produkte nebeneinander |
| Hosting und Abos | Tarife, Laufzeiten, Kündigungsfristen, SLA, Bestellung oder Angebotsanfrage |
| Warenkorb | Positionen, Lieferprognose je Position und gesamt, Kompatibilitätswarnungen, Rabatte je Zahlart, Hinweis auf Rücknahme von Altgeräten |
| Kasse | Adressen, Lieferart, Zahlart mit Rabatt, alle Pflichtinformationen, „Zahlungspflichtig bestellen“ |
| Konto | Kundenakte ([20](../docs/20-kundenkonto.md)) |
| Widerruf | Formular ohne Anmeldung |
| Siegel | Liste der öffentlichen Siegel mit Prüfanleitung |

### 3D-Ansicht

GLB-Modell mit einem selbst gehosteten Viewer (`<model-viewer>`). Laden erst auf Klick („3D ansehen“), damit die Seite schnell bleibt. Ohne JavaScript oder WebGL bleiben die Bilder. Auf iPhone optional AR-Ansicht (USDZ), später.

### Preisanzeige

Firmen sehen den Nettopreis groß und den Bruttopreis klein, Privatkunden umgekehrt. Der Umschalter im Kopf merkt sich die Wahl ohne Cookie (in der URL bzw. im lokalen Speicher des Browsers). Für Verbraucher ist der Bruttopreis immer sichtbar (PrAG).

### Barrierefreiheit

Ziel ist **WCAG 2.2 Stufe AA** für Shop, Konto, Kasse und Zustell-Signierseite, obwohl das BaFG für PPC als Kleinstunternehmen nicht verpflichtend ist (O-27, geklärt):
- Bedienung vollständig per Tastatur, sichtbarer Fokus
- Kontraste nach AA, skalierbare Schrift
- Alternativtexte für alle Bilder, Beschreibung statt nur 3D
- Formulare mit Beschriftungen und verständlichen Fehlermeldungen
- keine Zeitlimits außer bei Sicherheit (Sitzung), dann mit Verlängerung
- Erklärung zur Barrierefreiheit im Fuß

Geprüft mit axe-core in jedem Testlauf (BAR-01 ff.) und einmal je Start manuell mit Screenreader.

### Mobil

Alle Seiten responsiv; Kasse und Signierseite zuerst für das Handy gestaltet.

## 24 Rechtstexte

Diese Liste nennt alle Texte, die der Shop braucht. Sie stützt sich auf das Rechtsregister ([recht/](../recht/README.md)), die heruntergeladenen Originaltexte (Drive-Ordner `ShopPlan/recht/texte`, 58 Dateien mit `MANIFEST.tsv`), die Hinweise von WKO und USP zu Onlineshops und den Aufbau vergleichbarer österreichischer IT-Shops. Die Texte werden als Markdown in `inhalte/recht/` versioniert. Jede veröffentlichte Fassung bekommt eine Versionsnummer und ein Gültigkeitsdatum; die Bestellung speichert, welche Fassung galt.

Entwürfe entstehen im nächsten Schritt (V-12) und werden vor Start 1 von einer Fachperson geprüft (V-09).

### Pflichtseiten im Shop

| Nr. | Text | Inhalt | Grundlage |
|---|---|---|---|
| R-01 | **Impressum und Offenlegung** | Name, Anschrift, Kontakt, UID, Unternehmensgegenstand, Gewerbebehörde, Kammer, anwendbare Vorschriften, Medieninhaber, Grundlegende Richtung | § 5 ECG, § 25 MedienG, § 14 UGB, § 63 GewO |
| R-02 | **AGB für Verbraucher** | Vertragsschluss, Preise, Lieferung, Zahlung, Eigentumsvorbehalt, Rücktritt, Gewährleistung, Haftung im zulässigen Rahmen, Datenlöschung/Entsorgung | ABGB, KSchG, FAGG, VGG |
| R-03 | **AGB für Unternehmer** | wie R-02, dazu **Freigaben im Firmenkonto** (Entscheider, Kunden-Admins und PPC im Auftrag des Kunden dürfen Bestellungen freigeben, 1.0.13), Rechnungskauf, Skonto, Verzugszinsen, Mahnspesen, Gewährleistungsbeschränkung, Rügepflicht, Eigentumsvorbehalt, Gerichtsstand | UGB, ABGB |
| R-04 | **Widerrufsbelehrung** (Rücktrittsbelehrung) nach Muster, getrennt für Waren, Dienstleistungen und digitale Inhalte | Frist, Ausübung, **Widerrufsbutton**, Folgen, Wertersatz | FAGG Anhang I, § 13a |
| R-05 | **Muster-Widerrufsformular** | | FAGG Anhang I Teil B |
| R-06 | **Datenschutzerklärung** | Verantwortlicher, Zwecke, Rechtsgrundlagen, Empfänger, Fristen, Rechte, Beschwerde, keine Cookies außer Sitzung, Logs | Art 13 DSGVO, § 165 TKG |
| R-07 | **Versand und Lieferung** | Liefergebiet, Zustellgebiet (2,5 Stunden Fahrzeit ab Kunden-PLZ), **Zustellstaffel** (ab 100 € bis 30 min, ab 200 € bis 60 min, ab 500 € bis 2,5 h frei, sonst 50 €/h), Berechnung der Fahrzeit, keine Zustellkosten bei Abnahmevertrag, Nahbereich auf Anfrage, Paketpreise, Abholung, Abstellgenehmigung, Lieferprognose | § 4 FAGG |
| R-08 | **Zahlung und Rabatte** | Zahlarten, Rabatte je Zahlart (keine Aufschläge), Skonto, SEPA-Lastschrift und Vorabinformation | § 4 FAGG, ZaDiG |
| R-09 | **Gewährleistung und Garantie** | harmonisierter Hinweis, Unterschied zur Herstellergarantie, Defekt-Gutschrift + 10 % als freiwillige Leistung | VGG, RL 2024/825, DVO 2025/1960 |
| R-10 | **Rücknahme, Altgeräte, Batterien, Datenlöschung** | kostenlose Rücknahme, Sammelstellen, Datenlöschung (Handys, Tablets, Peripherie kostenlos; PCs, Notebooks, Server, NAS 105 € netto je Datenträger; Entsorgung ab 10 kg 50 € netto, O-35) | EAG-VO, Batterienverordnung |
| R-11 | **Streitbeilegung** | Internet Ombudsstelle, Bereitschaft zur Teilnahme; **kein** Link auf die OS-Plattform | AStG, VO 2024/3228 |
| R-12 | **Erklärung zur Barrierefreiheit** | Stand, Ausnahmen, Kontakt; freiwillig, weil PPC Kleinstunternehmen ist | BaFG (O-27, geklärt) |
| R-13 | **Produktsicherheit und Rückrufe** | Kontakt für Meldungen, Hinweise zu Rückrufen | GPSR |
| R-14 | **Hinweis KI** | wo KI eingesetzt wird (Suche, Begleittexte zu Angeboten und Freigaben, Mail-Bestellungen, Mailvorlagen, Zubehör, Kompatibilität; später Telefon und WhatsApp), lokal betrieben, Kennzeichnung | Art 50 KI-VO |
| R-16 | **Regeln für Bewertungen** | wer bewerten darf (nur Käufer), wie die Echtheit geprüft wird, was gelöscht wird, keine Gegenleistung | UWG idF EmpCo, Anhang Z 23b/23c |
| R-17 | **Bedingungen für Gutscheine und Aktionscodes** | Gültigkeit, Einlösung, keine Barauszahlung, Kombinierbarkeit, Bezugspreis bei Ermäßigungen | PrAG § 9a, ABGB |
| R-18 | **Kontobestätigung und Servicezeiten** | Wege der Bestätigung, Erreichbarkeit Mo bis Fr 9 bis 17 Uhr | Plan |
| R-15 | **Siegel und Open Source** | was die Siegel bedeuten, wie man sie prüft; Lizenz | Plan |

### Texte für Verträge (Abos und Hosting)

| Nr. | Text | Inhalt |
|---|---|---|
| R-20 | **Besondere Bedingungen Software-Abo** | Nutzungsrecht, Updates und Update-Zeitraum, Laufzeit, Verlängerung, Kündigung, Wertsicherung, Sperre, Datenrückgabe |
| R-21 | **Besondere Bedingungen Hosting (Dienstleistung)** | Leistung, Verfügbarkeit, Wartung, Sicherung, Haftung, Sperre, Ende und Datenrückgabe |
| R-22 | ~~Besondere Bedingungen Leasing~~ **entfällt** (kein Leasing, O-38) | – |
| R-23 | **Besondere Bedingungen Colocation** | Rackplatz, Strom, Netz, Zutritt, Pflichten des Kunden (Hardware, Lizenzen, Inhalte), Haftung, Sperre (Netz und Zutritt, nicht Strom), Ende |
| R-24 | **Leistungsbeschreibung und SLA** je Produkt | Verfügbarkeit, Reaktionszeiten, Wartungsfenster, Gutschriften bei Unterschreitung |
| R-25 | **Auftragsverarbeitungsvertrag (AVV)** | Art 28 DSGVO mit technischen und organisatorischen Maßnahmen, Unterauftragnehmern |
| R-26 | **SEPA-Lastschriftmandat** CORE und B2B | Pflichttext des Mandats, Gläubiger-ID, Mandatsreferenz |
| R-27 | **Datenlöschung: Leistungsbeschreibung und Löschprotokoll** | Verfahren, Nachweis, Haftung |
| R-46 | **Besondere Bedingungen Anlagenverzeichnis** (neu 1.0.2, bisher „Digitaler Zwilling“) | nur B2B, Leistung (Quartalsbericht), **ausdrücklich: nur Bericht, keine Updates und keine Wartung; diese werden gesondert angeboten**, Angaben des Kunden zu Fremdgeräten, Datenquellen und deren Grenzen, keine NIS-2-Konformitätsbestätigung, Haftung, Laufzeit, Kündigung, Daten des Kunden (AVV) ([37](../docs/37-servicedienste-ideen.md)) |
| R-47 | **Bedingungen Zero-Touch-Nachbestellung** (neu 1.0.2, als Teil von R-03) | wer bestellen darf, Budgets, Sperre und Ersatz der Etiketten |

### Texte im Ablauf

| Nr. | Text | Wo |
|---|---|---|
| R-30 | Pflichtinformationen vor dem Bestellbutton | Kasse |
| R-31 | Einwilligung: Leistung vor Ablauf der Rücktrittsfrist beginnen | Kasse bei Abo und Hosting |
| R-32 | Abstellgenehmigung | Kasse |
| R-33 | Newsletter- und Alarm-Einwilligung, Opt-in-Mail | Anmeldung |
| R-34 | Hinweis auf das Sitzungscookie | Anmeldung |
| R-35 | Bestätigungsmails (Bestellung, Vertrag, Widerruf, Kündigung) | M-Con |
| R-36 | Mahnungen und Sperrankündigung | Mahnwesen |
| R-37 | Vorabinformation zur Lastschrift | Abrechnung |
| R-38 | Hinweis „Pakete nur für Firmen“ an Paketen und in der Kasse | Produkt, Kasse (O-19 entschieden) |
| R-39 | Rechnungsvermerke (ig Lieferung, Reverse Charge, OSS) | Belegvorlagen |
| R-40 | Store-Texte und Datenschutzangaben der App (App Privacy, Data safety), **erst mit der App (später)** | App Store, Google Play |
| R-41 | Vereinbarung „Erstattung auf mein Bankkonto“ (§ 14 Abs 1 FAGG) | Widerruf, Rückgabe (O-49) |
| R-42 | Einwilligung zu Push-Benachrichtigungen | Browser (Web-Push); später Kunden-App |
| R-43 | Hinweis und gesonderte Zustimmung beim Kauf von B-Ware (§ 6 Abs 2 VGG) | Produktseite, Kasse |
| R-44 | Information an Zusteller und Mitarbeiter zu GPS und Zeiterfassung; Vorlage Betriebsvereinbarung bzw. Zustimmung | intern (O-54) |
| R-45 | Bedingungen für den Passwortsafe (Hinterlegung von Zugangsdaten durch den Kunden) | Kundenkonto, Verträge |

### Vorgehen

1. Entwürfe R-01 bis R-39 auf Basis der Originaltexte und der WKO-Muster schreiben (V-12).
2. Jede Aussage mit der Fundstelle im Rechtsregister verknüpfen.
3. Prüfung durch WKO-Rechtsservice oder Anwalt (V-09).
4. Veröffentlichung als Fassung 1.0 mit Gültigkeitsdatum; jede Änderung erhöht die Fassung und wird den Kunden bei laufenden Verträgen angekündigt.

### Vorlagen für AGB und Verträge (Stand 7.12.2026)

Für den Start und die Detailplanung gibt es passende, kostenlose Vorlagen der Wirtschaftskammer. PPC ist Mitglied der WK Burgenland. Sie werden **als Ausgangspunkt** verwendet, an die Regeln dieses Plans angepasst und vor Start 1 geprüft (V-09). Da die Vorlagen urheberrechtlich geschützt sein können, kommen sie **nicht** ins öffentliche Repository; dort steht nur der eigene, angepasste Text (CC0) mit Verweis auf die Quelle.

| Für | Vorlage | Quelle | Hinweis |
|---|---|---|---|
| R-02 AGB Verbraucher, R-04/R-05 Rücktritt | **WKO-AGB-Generator für Onlineshops** (B2C, Warenkauf, Zielmarkt AT/DE, mit Widerrufserklärung) | [wko.at/oe/agb-generator-onlineshops](https://www.wko.at/oe/agb-generator-onlineshops) | kostenlos für Mitglieder; Seite vom 26.1.2026, Widerrufsbutton (§ 13a FAGG, seit 1.10.2026) **nachziehen** nach [WKO: Widerrufsbutton](https://www.wko.at/internetrecht/e-commerce-widerrufsbutton-webshop) |
| R-02, R-03 (Vergleich) | **Muster-AGB Webshop** (Warenverkauf; B2C und B2B), WK Niederösterreich, Stand 3.4.2026 | [wko.at/noe/muster-agbs-webshop-b2c](https://www.wko.at/noe/muster-agbs-webshop-b2c) | nur für Mitglieder der WKNÖ; über WK Burgenland anfragen, ob es eine gleichwertige Vorlage gibt |
| R-03 AGB Unternehmer (Hardware) | **Allgemeine Lieferbedingungen des FEEI** (Elektro- und Elektronikindustrie) | [wko.at/oe/agb/feei-lieferbedingungen.pdf](https://wko.at/oe/agb/feei-lieferbedingungen.pdf), dazu [Checkliste Hardware](https://wko.at/oe/agb/feei-checkliste-hardware.pdf) | in Österreich üblicher B2B-Standard; Gewährleistung, Eigentumsvorbehalt, Haftung |
| R-20 Software-Abo | **FEEI Allgemeine Softwarebedingungen** und **AGB Softwaresupport (B2B)** | [feei-allgemeine-softwarebedingungen.pdf](https://wko.at/oe/agb/feei-allgemeine-softwarebedingungen.pdf), [agb-software-support-b2b.pdf](https://wko.at/oe/agb/agb-software-support-b2b.pdf) | Open-Source-Lizenz (Apache-2.0) ergänzen |
| R-21 Hosting, R-23 Colocation, R-24 SLA | **AGB für Betreiberdienstleistung in der Informationstechnologie (B2B)** des Fachverbands UBIT | [agb-it-betreiberdienstleistungen-b2b.pdf](https://wko.at/oe/agb/agb-it-betreiberdienstleistungen-b2b.pdf), Übersicht: [WKO IT-Dienstleister](https://www.wko.at/oe/information-consulting/unternehmensberatung-buchhaltung-informationstechnologie/it-dienstleistung/allgemeine-geschaeftsbedingungen) | passt genau zu Hosting und Betrieb; Leistungssperre und Datenrückgabe ergänzen |
| R-24 Wartung, R-46 | **FEEI Wartungsbedingungen** | [feei-wartungsbedingungen.pdf](https://wko.at/oe/agb/feei-wartungsbedingungen.pdf) | Grundlage für Wartung und Anlagenverzeichnis |
| Einrichtung, Programmierung | **AGB Programmierleistungen (B2B)** mit Zusatz Sicherheitslösungen | [agb-it-programmierdienstleistungen-b2b.pdf](https://wko.at/oe/agb/agb-it-programmierdienstleistungen-b2b.pdf) | für Einrichtung und Dienstleistungen nach Aufwand |
| R-25 AVV | Muster der Datenschutzbehörde bzw. WKO-Muster zur Auftragsverarbeitung | [dsb.gv.at](https://www.dsb.gv.at), WKO | beim Schreiben aktuell prüfen |

**Vorgehen:** Vorlagen beschaffen (V-23), je Vorlage eine Abweichungsliste zu diesem Plan (z. B. Zahlart-Rabatte statt Aufschläge, Erstattung nur aufs Konto, Bestellgrenze, Zustellstaffel, Kundenguthaben, Pakete nur für Firmen, keine Gastbestellung), daraus die eigenen Texte, dann Prüfung (V-09).

## 25 PPC-App für iPhone und Android (verschoben auf später)

**Vorgabe (7.12.2026): Alle Handy-Apps werden auf später verschoben.** Zum Start gibt es nur die Webseite. Die Zustellung läuft als einfache Webseite im Browser, ebenso alles hinter den QR-Codes ([09](../docs/09-lieferung.md)). Die Wochen 17 bis 20 der App entfallen aus dem Zeitplan; die App wird erst nach Start 5 und nur bei Bedarf gebaut ([17](../docs/17-umsetzungsplan.md)). Dieses Kapitel bleibt als **fertige Planung für später** stehen. Die Rolle Zusteller kommt nicht mehr in die App (O-53 aufgehoben). Die installierbare Web-App für Windows und Mac (O-51) bleibt, weil sie keine Handy-App ist.

Ursprüngliche Vorgabe (6.12.2026): Der Shop bekommt eine **native Kunden-App für iPhone und Android**.

### Inhalt des späteren App-Pakets (8.12.2026)

Zum App-Paket gehören laut Wolfgang Preier auch: die **signierte MCP-Bestellschnittstelle für Firmen** (O-31), das **mPAY24-Plugin**, falls dann noch Bedarf besteht (O-48), der reguläre Store-Eintrag (O-52) und der **Mac mini** für den iOS-Simulator (O-57).

### Zweck

Die App ist ein zweiter Zugang zum selben Shop. Sie nutzt dieselben Schnittstellen wie die Webseite (`konto.ppcshop.online`) und hat **keine eigene Geschäftslogik** und **keine lokalen Geschäftsdaten**. Preise, Steuern, Verfügbarkeit und Rechtstexte kommen immer vom Server.

| Bereich | Inhalt |
|---|---|
| Katalog | Suche, Filter, Produkt- und Paketseiten mit Bildern, 3D-Ansicht (AR Quick Look auf dem iPhone, Scene Viewer auf Android), Lieferprognose, Rabatt je Zahlart |
| Warenkorb und Kasse | wie im Web: Pflichtinformationen, „Zahlungspflichtig bestellen“, Zahlung über die Seiten von Stripe bzw. mPAY24 oder per Überweisung mit EPC-QR |
| Konto | Bestellungen, Belege (PDF), Verträge, Geräte mit Seriennummern, Tickets, Mandate, Einstellungen, Newsletter und Alarme |
| Geräte | Seriennummer oder Barcode mit der Kamera scannen: Gerät zuordnen, Zubehör und kompatible Teile finden, Ticket zu genau diesem Gerät anlegen |
| Benachrichtigungen | Push nur mit Einwilligung: Lieferstatus, Zustellung heute, Preis- und Verfügbarkeitsalarm, Zahlungserinnerung; jede Art einzeln abschaltbar |
| Übergabe | Der Empfänger kann den QR-Code der Zustellung auch mit der App öffnen und dort unterschreiben ([09](../docs/09-lieferung.md)) |
| Widerruf | „Vertrag widerrufen“ ist in der App genauso erreichbar wie im Web ([10](../docs/10-rueckgaben-guthaben.md)) |
| Anmeldung | **Passkey** (Face ID, Touch ID, Fingerabdruck); dieselben Passkeys wie im Web |

**Rolle Zusteller (0.5.3 bis 1.0.1, mit 1.0.2 entfallen):** ~~Dieselbe App enthält die Zustellfunktionen: Zusteller-ID mit Geräteschlüssel, Touren, Scan des Paket-Etiketts, Übergabe, Abstellen, Passwortsafe für den Zutritt, Zeiterfassung mit GPS und die Standortmeldung alle 5 Minuten während der Fahrt ([09](../docs/09-lieferung.md)). Welche Funktionen sichtbar sind, hängt von der Anmeldung ab. Für den Hintergrund-Standort braucht die App die Berechtigung „Standort immer“ bzw. auf Android einen Vordergrunddienst mit Hinweis; Apple und Google prüfen die Begründung bei der Einreichung.~~ Die Zustellung läuft jetzt im Browser ([09](../docs/09-lieferung.md)).

**Rolle Kunde, neu:** Paket-Etikett scannen und Empfang bestätigen, Paket zurückgeben, Live-Verfolgung mit Alarmen („15 Minuten bevor das Paket zu Hause ist“).

**Regulärer Store-Eintrag (O-52, 6.12.2026):** Die App wird ganz normal in beiden Stores angeboten. **Ohne Konto kann man nicht bestellen**, sonst funktioniert alles: Katalog, Suche, Paketseiten, Lieferprognose, Sendungsverfolgung mit Code, Widerruf, Kontakt. Bestellen, Kasse und Konto verlangen die Anmeldung mit Passkey.

Nicht in der App: Admin-Funktionen, Abschluss von Software-Abos und Hosting (siehe „Store-Regeln“).

### Technik

Die Vorgabe lautet „nativ“. Es gibt vier sinnvolle Wege:

| Variante | Oberfläche | Gemeinsamer Code | Bewertung |
|---|---|---|---|
| **A: SwiftUI und Jetpack Compose mit gemeinsamem Rust-Kern** | echt nativ je Plattform | Rust-Bibliothek (`ppc-app-kern`) für API-Client, Datenmodelle, Prüfungen und Kryptografie, eingebunden über UniFFI | passt zum Rust-Stack; zwei kleine Oberflächen; neue Sprachen Swift und Kotlin nur für die Oberfläche |
| B: SwiftUI und Jetpack Compose ohne gemeinsamen Kern | echt nativ | keiner | doppelter Aufwand bei jeder Änderung |
| C: Kotlin Multiplatform mit Compose Multiplatform | gemeinsam, auf iOS nicht ganz nativ | Kotlin | neue Hauptsprache neben Rust und C# |
| D: .NET MAUI | gemeinsam, native Steuerelemente | C# wie die Admin-App | eine Sprache weniger; Oberfläche auf iOS weniger „Apple-typisch“, Abhängigkeit von MAUI-Updates |

**Empfehlung: A.** Die Geschäftslogik bleibt auf dem Server, der Rust-Kern hält die zwei Oberflächen dünn, und beide Apps fühlen sich auf ihrer Plattform richtig an.

**Entschieden 6.12.2026 (O-50): SwiftUI und Jetpack Compose wie vorgeschlagen.** Beide Oberflächen hängen nur über API bzw. MCP am Shop und sind damit jederzeit austauschbar.

| Thema | Festlegung |
|---|---|
| Mindestversionen | iOS 17, Android 10 (API 29); Passkeys über AuthenticationServices bzw. Credential Manager |
| Verbindung | nur `konto.ppcshop.online` und `medien.ppcshop.online`, TLS 1.3; auf iOS mit X25519MLKEM768, sobald das System es anbietet (laut Apple handelt iOS 26 es für URLSession bereits aus); auf Android je nach TLS-Bibliothek [zu prüfen in Woche 17] |
| Verknüpfung mit der Domain | `apple-app-site-association` und `assetlinks.json` unter `konto.ppcshop.online/.well-known/` (für Passkeys und Links in Mails) |
| Lokale Daten | nur Sitzung im Schlüsselbund bzw. Keystore, Bild-Zwischenspeicher; keine Bestellungen, keine Belege dauerhaft auf dem Gerät |
| Ohne Netz | Hinweis „keine Verbindung“, kein Offline-Betrieb |
| Push | Apple Push Notification Service bzw. Firebase Cloud Messaging; Inhalt ohne Personendaten („Ihre Bestellung ist unterwegs“), Details erst nach Öffnen in der App |
| Tracking | keines; keine Analyse-SDKs, keine Werbe-ID |
| Bauen | Xcode Cloud bzw. eigener Mac für iOS, Gradle für Android; Rust-Kern für beide Ziele aus demselben Workspace |
| Quelltext | Open Source wie der übrige Shop |

### Store-Regeln

| Punkt | Bedeutung für PPC |
|---|---|
| Kosten | Apple Developer Program 99 US-$ pro Jahr; Google Play einmalig 25 US-$ |
| Konto als Firma | Apple verlangt für Firmenkonten eine D-U-N-S-Nummer; als Einzelunternehmen geht auch ein Konto auf den Namen, dann steht „Wolfgang Preier“ als Anbieter im Store. Google verlangt für neue private Konten vor der Veröffentlichung einen geschlossenen Test mit mindestens 12 Testern über 14 Tage; Firmenkonten nicht. Empfehlung: beide als Organisation anlegen (V-17). |
| Bezahlen | Physische Waren und Dienstleistungen außerhalb der App dürfen mit eigenen Zahlungswegen bezahlt werden (Apple-Richtlinie 3.1.3(e)); Stripe, mPAY24 und Überweisung sind erlaubt |
| Software-Abos und digitale Leistungen | Für digitale Inhalte, die in der App genutzt werden, verlangt Apple In-App-Kauf. PPC-Software und Hosting werden außerhalb der App genutzt. Um jedes Risiko bei der Prüfung zu vermeiden, zeigt die App Verträge nur an; abgeschlossen werden sie im Web (Prüfung der Regeln mit V-17). |
| Datenschutzangaben | „App Privacy“ bei Apple und „Data safety“ bei Google müssen zur Datenschutzerklärung passen ([22](../docs/22-datenschutz.md)) |
| Prüfung | jede Version durchläuft die Prüfung von Apple und Google; Zeit dafür im Plan |

### Recht und Sicherheit

1. Die App ist ein Fernabsatzweg wie die Webseite: alle Pflichtinformationen, Bestellbutton und Widerrufsbutton gelten gleich (FAGG, [24](../docs/24-rechtstexte.md)).
2. Impressum und Datenschutzerklärung sind in der App und im Store-Eintrag verlinkt.
3. **Cyber Resilience Act:** Die App ist ein Produkt mit digitalen Elementen. Meldepflicht für ausgenutzte Schwachstellen ab 11.9.2026, volle Pflichten ab 11.12.2027 ([14](../docs/14-sicherheit-pqc.md)).
4. Barrierefreiheit: wie im Web WCAG 2.2 AA als freiwilliges Ziel; Systemschriftgrößen, VoiceOver und TalkBack.
5. Jede Bestellung aus der App trägt im Journal den Kanal `app-ios` bzw. `app-android`.

### Windows und Mac: eigene App oder nur Webseite?

| Variante | Vorteile | Nachteile |
|---|---|---|
| **1: nur Webseite** | nichts zu installieren, Passkeys in allen aktuellen Browsern, keine Store-Prüfung, keine Code-Signatur | keine Benachrichtigungen außerhalb des Browsers |
| **2: Webseite als installierbare Web-App (PWA)** | Symbol im Startmenü bzw. Dock (Edge und Chrome unter Windows, Safari ab macOS 14), eigenes Fenster, Web-Push mit Einwilligung; gleicher Code wie die Webseite | ein kleines Web-Manifest und ein Service Worker ohne Offline-Daten |
| 3: native Apps (WinUI bzw. WPF, SwiftUI für macOS) | volle Systemintegration | zwei weitere Oberflächen, Code-Signatur und Notarisierung, eigener Update-Weg, CRA-Pflichten für zwei weitere Produkte |
| 4: plattformübergreifend (Tauri oder .NET MAUI) | ein Code für Windows und Mac | im Kern eine Webseite im Fenster, also kaum Mehrwert gegenüber Variante 2 |

**Empfehlung: Variante 2.** 90 % der Kunden sind Firmen, die am Arbeitsplatz im Browser bestellen; viele Firmen-PCs erlauben keine Installation fremder Programme. Die installierbare Web-App kostet wenige Tage und hält sich an „nur online, keine lokalen Daten“. Eine native Desktop-App lohnt sich erst, wenn Firmenkunden eine Anbindung an ihre Beschaffung brauchen (z. B. OCI-Punchout, siehe Review Abschnitt 11). **Entschieden 6.12.2026 (O-51): Windows und Mac bekommen die installierbare Web-App.**

### Aufwand und Zeitplan (später)

Ursprünglich geplant, jetzt **nach Start 5 und nur bei Bedarf** (rund 4 Wochen):

| Woche (alt) | Inhalt | Abnahme |
|---|---|---|
| 17 | `ppc-app-kern` (Rust, UniFFI), App-Endpunkte in ppc-edge (gleiche API, Push-Registrierung), Domain-Verknüpfung, Store-Konten | APP-01 |
| 18 | iPhone-App: Katalog, Konto, Passkey, Warenkorb, Kasse | APP-02 bis APP-05 |
| 19 | Android-App: gleicher Umfang | APP-02 bis APP-05 |
| 20 | Push, Scan von Seriennummern, QR-Übergabe, Barrierefreiheit, Store-Einreichung | APP-06 bis APP-09 |

Die installierbare Web-App für Windows und Mac entsteht in Woche 14.

## 26 Vollautomatischer Gesamttest mit virtuellen Systemen

> **Verbindlich (seit 1.0.5):** Wann der volle Gesamttest nötig ist, richtet sich nach Kapitel 36 und der Prüfung nach Bereich ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 7); vor jedem Start bleibt er Pflicht. Tests der Handy-Apps ruhen, bis die Apps gebaut werden. Externe Schnittstellen zusätzlich in den Teststufen T2 und T3.

**Vorgabe (6.12.2026):** Alle Programme und Apps müssen **in ihrer Gesamtheit vollautomatisch** getestet werden können: der komplette Ablauf mit einem virtuellen Kunden, Admin, Produkt, Paket und einer virtuellen Zahlung, so als wären sie echt. Auch die Oberflächen, die Android- und die iPhone-App werden auf virtuellen Systemen getestet. Gibt es für einen Teil kein virtuelles Testsystem, wird der Test **ausgesetzt und dokumentiert**, bis es eines gibt, oder PPC programmiert und prüft selbst eines. **Jeder Rollout jeder Änderung muss den Gesamttest mindestens einmal erfolgreich durchlaufen.**

Dieses Kapitel ergänzt [15 Tests](../docs/15-tests.md) (Testebenen, Szenarienkatalog) um den Gesamtablauf und die virtuellen Systeme.

### Eigenes Projekt und eigenes Repository

**Angelegt (6.12.2026, O-59):** eigenes Repository **`ShopTest`** und eigenes Projekt dafür.

| Grund | Erklärung |
|---|---|
| Unabhängigkeit | Der Test darf nicht vom geprüften Code abhängen; er spricht nur über die öffentlichen Wege (Browser, Apps, APIs, Mail, Bank-Dateien) mit dem Shop |
| eigene Simulatoren | EBICS-Bank, Distributor-Feeds, Paketdienst, Ticketsystem und virtuelle Kamera sind eigene kleine Programme mit eigenen Tests |
| eigener Takt | Der Gesamttest wird bei jeder Änderung im Shop ausgelöst, wird aber selbst unabhängig weiterentwickelt und versioniert |
| Open Source | wie der Shop; andere können ihn als Muster nutzen |

Das Repository kann ich auf Wunsch privat anlegen; das zugehörige Projekt richtest du ein.

### Was „virtuell“ hier bedeutet

| Rolle bzw. System | Virtuelle Umsetzung | Verfügbar? |
|---|---|---|
| **Kunde im Browser** | Playwright mit Chromium, Firefox und WebKit; Passkey über den virtuellen WebAuthn-Authenticator | ja |
| **Zusteller im Browser am Handy** | Playwright mit Geräteprofil iPhone bzw. Android, virtueller Passkey mit PRF, Standort als abgespielte Route über die Geolokalisierungs-Steuerung, Kamera mit eingespieltem QR-Bild | ja |
| **Kunde in der Android-App (später)** | Android-Emulator (KVM), UI-Tests mit Espresso bzw. UI Automator; Standort über die Emulator-Steuerung als abgespielte Route; Kamera über die virtuelle Szene des Emulators mit eingespieltem QR-Bild | ja; Passkeys im Emulator [zu prüfen in Woche 17] |
| **Kunde in der iPhone-App (später)** | iOS-Simulator auf einem Mac, UI-Tests mit XCUITest; Standort über `simctl location`; Push über `simctl push` | ja; **der Simulator hat keine Kamera** (QR-Bild über einen Testzugang im Test-Build einspielen); Passkeys im Simulator [zu prüfen] |
| **Admin** | Admin-API und Admin-MCP direkt; die WPF-Oberfläche über UI Automation (FlaUI) auf einer Windows-VM; Passkey-Bestätigung über einen Test-Authenticator | ja; Windows Hello im Test durch Test-Passkey ersetzt |
| **Produkt** | Feed-Simulator eines Distributors mit Testartikeln, Preisänderungen, Fehlern | selbst bauen |
| **Paket** | Paketdienst-Simulator (Etikett, Sendungsnummer, Status); Etikettendrucker als virtueller Drucker, der PNG und PDF ablegt; das QR-Etikett wird aus dem Bild gelesen | selbst bauen |
| **Zahlung** | Stripe-Testmodus, Simulator-Plugin `pay-sim` (später mPAY24-Testsystem), **EBICS-Simulator** (nimmt pain.001 und pain.008 an, erzeugt camt.053/054 und Rücklastschriften) | Testsysteme der Anbieter ja; EBICS-Simulator selbst bauen |
| **Mail** | Mailpit als Postfach, Prüfung von Text, Links und PDF-Anhängen | ja |
| **Zeit** | Testuhr in Staging (Fristen, Mahnungen, Abos) | ja (Plan) |
| **Steuerberatung** | BuErf-Brücke im Prüfmodus | ja (Plan) |
| **FinanzOnline (UID)**, **E-Rechnung.gv.at**, **Peppol** | Stub bzw. Testumgebungen der Stellen | Stub selbst; Testumgebungen [zu prüfen] |
| **Ticketsystem** | Stub mit derselben Schnittstelle | selbst bauen |
| **Routenplaner** | eigener Testdatensatz (Burgenland) | ja |

### Der Gesamtablauf

Ein Lauf beginnt mit einer leeren, frisch aufgesetzten Staging-Umgebung und endet mit einem Bericht.

1. **Aufbau:** Staging aus dem zu prüfenden Stand bauen; Simulatoren starten; Testuhr auf einen festen Tag.
2. **Produkt:** Feed-Simulator liefert neue Artikel; Import, Kalkulation (Gestehungspreis mit Zoll, Transport, Paketsteuer), Veröffentlichung; Seiten in seda prüfen.
3. **Wareneingang:** virtueller Admin bucht den Eingang, Kontrolle mit einem Schaden, Entscheidung B-Ware.
4. **Kunden:** ein Privatkunde (Browser), ein Firmenkunde mit zwei Benutzern (Android), ein Privatkunde (iPhone); Registrierung mit Passkey, Double-Opt-in.
5. **Kauf:** je Kunde eine Bestellung mit anderer Zahlart (Karte, eps und Apple Pay über Stripe, Überweisung über EBICS-Simulator, Lastschrift); eine Bestellung über 1.000 € mit Freigabe durch den Admin.
6. **Lieferung:** Paket packen, QR-Etikett drucken und lesen; Zustellfahrt mit abgespielter GPS-Route; Kunde bekommt den Alarm „15 Minuten“; Übergabe einmal mit Unterschrift am Zusteller-Handy, einmal durch Scan des Kunden, einmal Abstellen mit Foto; Paketversand über den Paketdienst-Simulator.
7. **Nachher:** Rücktritt über den Widerrufsbutton, Guthaben und Rücküberweisung; Defekt mit RMA; Mahnlauf mit Sperre; Abo-Verlängerung.
8. **Abschluss:** Monatsabschluss, BuErf-Paket, Prüfung durch die Brücke; Journal mit ppc-verify; öffentliches Siegel.
9. **Löschung:** ein Kunde löscht sein Konto; Journal bleibt prüfbar und ist nicht mehr zuordenbar.
10. **Bericht:** jedes Szenario mit ID, Ergebnis, Belegen (Screenshots, Request-IDs, Mail-IDs); Laufzeit.

### Regeln

| Regel | Inhalt |
|---|---|
| Freigabe | Kein Start, Monats-Release oder Umbau ohne einen vollständig erfolgreichen Gesamtlauf für genau diesen Stand; die Freigabe in der Admin-App verweist auf den Bericht. Fehlerbehebungen (K1/K2) brauchen ihn nur bei Hinweis auf andere Teile ([36](../docs/36-release-zyklus-rueckfall.md)). |
| Ausgesetzte Tests | Fehlt ein virtuelles System, wird der Test als **ausgesetzt** geführt: was fehlt, warum, seit wann, was stattdessen geprüft wurde, und bis wann es gelöst sein soll. Ausgesetzte Tests erscheinen in jedem Bericht oben. |
| Kein Abschalten | Ein fehlschlagender Test darf nicht abgeschaltet werden, um eine Freigabe zu bekommen. |
| Gleiche IDs | Der Gesamttest verwendet die Szenario-IDs aus [tests/szenarien.md](../tests/szenarien.md). |
| Dauer | Ziel: unter 2 Stunden für einen Lauf; die einzelnen Abläufe laufen parallel auf mehreren Emulatoren. |
| Daten | nur erfundene Testdaten; nie echte Kundendaten |

### Was dafür gebraucht wird

| Bedarf | Lösung |
|---|---|
| iPhone-Simulator | **Mac mini** (Kauf durch PPC, O-57 entschieden), im Rechenzentrum oder im Büro, nur für Build und Test; erreichbar vom Testleiter über SSH mit Schlüssel |
| Android-Emulator | Linux-VM mit verschachtelter Virtualisierung (KVM) im Proxmox-Cluster |
| WPF-Oberfläche | Windows-VM |
| Steuerung | ein Testleiter (`ppc-testlauf`, Rust) im Repository `ShopTest`, der Staging aufbaut, die Abläufe parallel startet und den Bericht schreibt |
| Auslöser | jeder Monats-Release- und Umbau-Kandidat, jede Nacht, Rückfalltest bei Major-Versionen ([36](../docs/36-release-zyklus-rueckfall.md)) |

### Zeitplan

| Woche | Inhalt |
|---|---|
| 1 | Repository `ShopTest`, Testleiter, Mailpit, Testuhr, Browser-Ablauf mit virtuellem Passkey |
| 2 bis 16 | jede Modulwoche ergänzt ihren Teil des Gesamtablaufs; Simulatoren (Feed, EBICS, Paketdienst, Ticketsystem) entstehen in der Woche des jeweiligen Moduls |
| 17 bis 21 | Android-Emulator und iOS-Simulator, GPS-Routen, virtuelle Kamera |

Damit läuft der Gesamttest ab Start 0 für alles, was es schon gibt, und wächst mit.

## 27 Skalierung: 1 bis m Eingänge mit 1 bis n Datenspeichern und Diensten

> **Verbindlich (seit 1.0.9):** ohne Redis (O-80), Idempotenz dauerhaft in PostgreSQL, Ausfallmodell in [40](../docs/40-ausfallmodell-integritaet.md).

**Vorgabe (6.12.2026):** Der Shop muss möglichst mehrprozessor- und mehrrechnerfähig sein: **1 bis m Frontends** arbeiten mit **1 bis n Datenspeichern und sonstigen Diensten** zusammen. Dieses Kapitel beschreibt die Architektur für diese n:m-Beziehungen und wie die Teile miteinander sprechen.

### Ziel und Grenzen

| Ziel | Bedeutung |
|---|---|
| Waagrecht erweiterbar | mehr Last durch **weitere Knoten**, nicht durch einen größeren Server |
| Ausfallsicher | ein Eingangs- oder Dienstknoten fällt aus, die anderen übernehmen ohne Datenverlust; die Datenbank fällt nach dem Ausfallmodell auf den synchronen Bereitschaftsknoten zurück ([40](../docs/40-ausfallmodell-integritaet.md)) |
| Einfach im Kleinen | Zum Start läuft alles auf je **einem** Knoten (m = 1, n = 1). Dieselben Programme laufen ohne Umbau auf mehreren Knoten. |
| Ohne neue Fremdsysteme | kein Kafka, kein Kubernetes, kein Konsens-Cluster. Koordination über **PostgreSQL**, das ohnehin da ist (kein Redis, O-80). |

Das Mengengerüst (bis 100 Bestellungen pro Tag) braucht anfangs keine Skalierung. Die Regeln unten gelten trotzdem **ab Woche 1**, weil ein späterer Umbau teuer wäre.

### Schichten

| Schicht | Knoten | Programme | Zustand |
|---|---|---|---|
| **Eingang (Frontends)** | 1 bis m Edge-Knoten | sedat, zwei seda-Instanzen, ppc-edge, ppc-payhook, ppc-mcp, tannbru | **zustandslos**: Sitzungen, Warenkörbe und Übergabecodes liegen in PostgreSQL, Rate-Limits in sedat |
| **Dienste** | 1 bis k App-Knoten | ppc-core, Admin-API, ppc-admin-mcp, ppc-docgen, ppc-sitegen, ppc-feed-*, ppc-crawl, ppc-stats | **zustandslos**; Arbeit kommt aus Warteschlangen in PostgreSQL |
| **Einzeldienste** | laufen auf mehreren Knoten, arbeiten aber immer nur auf **einem** | ppc-ledger, ppc-bank, ppc-buerf, Abrechnungs- und Mahnlauf, ppc-pubd-Koordinator | Leiter wird über eine PostgreSQL-Sperre bestimmt (siehe unten) |
| **Signierdienst** | 1 (plus kalte Reserve) | ppc-signer | Schlüssel; getrennte VM |
| **Daten** | 1 bis n Datenspeicher | PostgreSQL (ein Schreibknoten, synchroner Bereitschaftsknoten, 0 bis n−1 Leseknoten), WORM-Speicher | einzige Wahrheit |

### Die n:m-Beziehungen und wie sie sprechen

| Von → zu | Beziehung | Weg | Wie die Auswahl geschieht |
|---|---|---|---|
| Internet → Edge | 1:m | DNS mit mehreren Adressen je Name, kurze TTL; **entschieden 8.12.2026 (O-86):** ein aktiver sedat-Knoten plus Failover über VRRP (keepalived); S-07 wird derzeit nicht umgesetzt, mehrere aktive Knoten bräuchten einen globalen Load-Balancer ([28](../docs/28-eingang-sedat-cluster.md)) | Ein Knoten mit Fehler wird aus dem DNS bzw. der VRRP-Gruppe genommen (Gesundheitsprüfung) |
| sedat → seda | 1:1 je Knoten | lokal | jeder Edge-Knoten hat seine eigenen seda-Instanzen |
| Edge → Dienste | m:k | HTTP/2 über TLS 1.3 (X25519MLKEM768), jede Anfrage HMAC-signiert, mit **Idempotenz-Schlüssel** | **clientseitige Lastverteilung** in `sedat-kern`: Liste der Dienstknoten aus der Konfiguration, Gesundheitsprüfung, Round Robin, Wiederholung bei Fehler auf einem anderen Knoten |
| Dienste → PostgreSQL | k:n | TLS (PQC), `scram-sha-256` | **Schreiben** immer auf den Schreibknoten (über einen festen Namen, der bei Umschaltung neu zeigt); **Lesen** für Katalog, Suche und Auswertungen auf Leseknoten; was der Kunde gerade geschrieben hat, liest er vom Schreibknoten |
| Dienste → Einzeldienste | k:1 | **Warteschlange in PostgreSQL** (Aufträge), Benachrichtigung über `LISTEN/NOTIFY` | Wer die Leiter-Sperre hält, arbeitet; die anderen warten |
| ppc-pubd → Edge | 1:m | jede neue Seiten-Generation geht an **alle** Edge-Knoten | zweistufig: erst an alle verteilen und prüfen, dann überall umschalten; ein Knoten ohne neue Generation wird aus dem DNS genommen, bis er gleichzieht |
| Apps, Admin → Dienste | viele:k | wie Edge → Dienste | wie oben |

### Bausteine

#### 1. Zustandslose Prozesse

Kein Prozess hält etwas, das ein anderer Knoten braucht. Sitzung, Warenkorb, Übergabecodes und Alarmdaten liegen in PostgreSQL (Schema `kurz`, [05](../docs/05-daten-postgresql.md)), Rate-Limit-Zähler in sedat, alles Geschäftliche in PostgreSQL. Dadurch kann jede Anfrage auf jedem Knoten landen.

#### 2. Idempotenz überall

Jede schreibende Anfrage trägt einen Idempotenz-Schlüssel. Wiederholt ein Knoten eine Anfrage bei einem anderen, weil der erste nicht geantwortet hat, entsteht trotzdem nur eine Bestellung, eine Zahlung, eine Übergabe. Das gilt auch für Webhooks der Zahlungsanbieter.

#### 3. Arbeit über Warteschlangen in PostgreSQL

Aufträge (Beleg erzeugen, Mail senden, Seiten bauen, Feed einlesen) stehen in einer Tabelle. Jeder Dienstknoten holt sich Arbeit mit `SELECT … FOR UPDATE SKIP LOCKED`. So arbeiten beliebig viele Knoten parallel, ohne dass ein Auftrag doppelt erledigt wird. `LISTEN/NOTIFY` weckt die Knoten sofort, ein Abruf alle paar Sekunden ist die Rückfallebene.

#### 4. Einzeldienste mit Leiterwahl

Manche Aufgaben dürfen nur einmal gleichzeitig laufen: das Journal (fortlaufende Nummer und Hash-Kette), Bankaufträge, der Monatsexport, die Abrechnungsläufe. Sie laufen auf mehreren Knoten, aber nur der Knoten mit der **PostgreSQL-Advisory-Sperre** (`pg_try_advisory_lock`) arbeitet. Fällt er aus, endet seine Sitzung, die Sperre wird frei, ein anderer übernimmt binnen Sekunden. Für das Journal heißt das: **ein logischer Schreiber**, die Kette bleibt lückenlos, aber kein einzelner Rechner ist unersetzlich.

#### 5. Mehrere Datenspeicher

| Stufe | n Datenspeicher | Wann |
|---|---|---|
| 1 | Schreibknoten plus **synchroner Bereitschaftsknoten** in anderer Fehlerdomäne (O-81) | Start |
| 2 | Bereitschaftsknoten zusätzlich für Lesezugriffe von Auswertungen | bei Bedarf |
| 3 | zusätzlich **Leseknoten** für Katalog, Suche, Auswertungen, Crawler | wenn Lesen den Schreibknoten bremst |
| 4 | **Aufteilung nach Fachbereich** in eigene Datenbanken: Shop und Journal, Marktpreise und Crawler, Statistik | wenn ein Bereich viel Last erzeugt; die Schemas sind dafür schon getrennt ([05](../docs/05-daten-postgresql.md)) |

**Ausfall der Datenbank:** Es gilt das Ausfallmodell aus [40](../docs/40-ausfallmodell-integritaet.md): synchroner Bereitschaftsknoten in einer anderen Fehlerdomäne, definierter Schreibstopp, getesteter manueller Wechsel mit Abschottung des alten Schreibknotens und Generationsnummer, damit nie zwei Knoten schreiben. Gegen Datenverlust durch Angriff oder Bedienfehler bleiben laufende WAL-Archivierung, tägliche Vollsicherung und Wiederherstellung auf jeden Zeitpunkt ([16](../docs/16-betrieb.md), [32](../docs/32-selbstangriff-sicherheit.md)).

#### 6. Dienstverzeichnis ohne Zusatzsystem

Jeder Knoten hat eine Konfigurationsdatei mit den Adressen aller Dienstknoten (Namen unter der eigenen Domain mit Let's-Encrypt-Zertifikat). Änderungen verteilt das Betriebsskript. Die Gesundheit prüft `sedat-kern` selbst (`/health` je Dienst). Ein eigenes Verzeichnis wie Consul ist bei dieser Größe nicht nötig.

#### 7. Zeit und Reihenfolge

Reihenfolge kommt nie aus der Uhr eines Knotens, sondern aus der Datenbank (Sequenzen, Journalnummer). Alle Knoten synchronisieren die Zeit mit NTS.

### Was bewusst auf einem Knoten bleibt

| Teil | Grund |
|---|---|
| ppc-signer | Schlüssel sollen nur an einem Ort sein; Reserve-VM kalt, Schlüssel verschlüsselt |
| Journal-Schreiber | Hash-Kette braucht eine Reihenfolge; mehrere Knoten stehen bereit, einer schreibt |
| Bank (EBICS) | ein Bankzugang, Aufträge in fester Reihenfolge |

### Umsetzung im Zeitplan

| Woche | Inhalt |
|---|---|
| 1 | Regeln festschreiben: zustandslos, Idempotenz, Warteschlangen-Tabelle, Leiterwahl, Dienstverzeichnis in `sedat-kern` |
| 2 | ppc-ledger mit Leiterwahl; Test: Leiter fällt aus, zweiter übernimmt, Kette lückenlos |
| 7 | ppc-pubd verteilt an mehrere Edge-Knoten |
| 16 | Lasttest mit **zwei** Edge-Knoten (sedat-Cluster, [28](../docs/28-eingang-sedat-cluster.md)), **zwei** App-Knoten und einem Schreibknoten; Ausfall je eines Edge- bzw. App-Knotens während des Tests |

Szenarien: SKA-01 bis SKA-06 in [tests/szenarien.md](../tests/szenarien.md).

![Skalierung n:m](../diagramme/10_skalierung.png)

## 28 Eingang: sedat zentral oder getrennt, sedat als n:m-Cluster, Routendienst

**Auftrag (6.12.2026):** Bewerten, ob sedat als **zentraler Eintrittspunkt für alle Dienste** taugt, im Gegensatz zu getrennten Eingängen je Dienst mit sedat nur für die Webseiten. Dazu überlegen, sedat zu einem **n:m-Cluster mit Lastverteilung** auszubauen. Für den Routenplaner (O-55) bewerten, ob ein eigener Dienst einfacher, sicherer und billiger ist als ein Ausbau von sedat.

### Was sedat 0.2.4 konnte (geprüft am Code, Stand 6.12.2026; aktueller Stand 0.2.10 siehe unten)

| Fähigkeit | Stand |
|---|---|
| TLS 1.3 mit X25519MLKEM768, ACME DNS-01 mit ARI, h2, h3 (experimentell) | vorhanden |
| Weiterleitung nach Host und Pfad-Präfix (`[[routes.hosts]]`) an **genau einen** Upstream je Route (http oder https, optional mTLS, Allowlist, DNS-Pin) | vorhanden |
| Antwort wird gestreamt, Request-ID wird weitergegeben, PROXY-Protokoll v2 | vorhanden |
| Sicherheits-Header global, Antwort-Header je Route | vorhanden (0.2.1 bis 0.2.4) |
| Limits: Verbindungen, Header, **`max_body_bytes` (Standard 1 MB) und `request_timeout_secs` (30 s) nur global** | vorhanden, aber nicht je Route |
| Rate-Limit und Sperren je IP; Sperrliste über mehrere Prozesse teilbar (Datei mit HMAC) | vorhanden; Zähler nur je Prozess |
| Prometheus, `/health` und `/ready`, Selbsttest, Neuladen im Betrieb, seccomp, Landlock | vorhanden |
| Mehrere Upstreams je Route, Gesundheitsprüfung der Upstreams, Lastverteilung | **fehlt** |
| Limits und Zeitgrenzen je Route (z. B. Foto-Upload 15 MB, MCP-Stream 10 min) | **fehlt** |
| Zugriff je Route nur aus bestimmten Netzen (für `admin`) | **fehlt** (heute nur über nftables je Listener) |
| Sperren und Zähler über mehrere **Rechner** teilen | **fehlt** (heute nur gemeinsame Datei) |
| WebSocket | fehlt, wird nicht gebraucht (MCP nutzt Streamable HTTP, Live-Verfolgung nutzt Abfragen bzw. Server-Sent Events) |

### Drei Varianten

| | **A: getrennte Eingänge** (Stand bis 0.5.3) | **B: ein sedat für alles** | **C: sedat zentral, drei Instanzen nach Schutzbedarf** (Empfehlung) |
|---|---|---|---|
| Aufbau | sedat nur für `www` und `medien`; ppc-edge, ppc-payhook, ppc-mcp, tannbru und Admin-API terminieren TLS selbst mit `sedat-kern` | ein sedat-Prozess je Knoten nimmt alle Namen an und leitet an die Dienste | dasselbe sedat-Programm läuft als **sedat-web** (`www`, `medien`), **sedat-dienste** (`konto`, `pay`, `mcp`, `kontakt`, `status`-Proben) und **sedat-admin** (`admin`, nur aus freigegebenen Netzen); je eigene Adresse, Konfiguration, Limits, Benutzer |
| TLS- und PQC-Code | sechs Stellen (sedat + fünf Dienste mit sedat-kern), jede Korrektur sechsmal einspielen | eine Stelle | eine Stelle, drei Konfigurationen |
| Angriffsfläche der Dienste | jeder Dienst hängt selbst im Internet | Dienste nur intern (Loopback bzw. internes Netz) | Dienste nur intern |
| Ausfall durch Fehler im Eingang | trifft einen Dienst | trifft **alles** | trifft eine Instanz; die anderen laufen weiter |
| Überlast (z. B. Flut auf `www`) | trifft nur `www` | kann Zahlung und Konto mitreißen | getrennte Prozesse und Grenzen: `pay` bleibt erreichbar |
| Sperren, Limits, Logs, Header, Zertifikate | je Dienst anders umgesetzt | einheitlich | einheitlich |
| Betrieb für eine Person | viele Zertifikate und Listener | am einfachsten | einfach (ein Programm, drei Dateien) |
| Nötiger Ausbau von sedat | keiner | Limits je Route, Upstream-Pools, Netzfilter je Route | gleich wie B |
| Passt zu E-02 / ADR-03 (5.12.2026) | ja | nein | nein, **Änderung der Entscheidung nötig (O-60)** |

**Bewertung:** Variante B spart am meisten, bündelt aber jedes Risiko in einem Prozess. Variante A trennt am stärksten, vervielfacht aber den sicherheitskritischen TLS-Code und die Zahl der Stellen, die bei einem Fehler in rustls, aws-lc-rs oder hyper zu korrigieren sind. **Variante C** verbindet beides: eine geprüfte Codebasis für alles, was im Internet hängt, und trotzdem getrennte Prozesse für Web, Dienste und Verwaltung. Die Dienste selbst verlieren ihren öffentlichen Listener und damit den größten Teil ihrer Angriffsfläche.

**Entschieden 6.12.2026 (O-60):** sedat wird zentraler Eingang. Wolfgang baut sedat selbst zu einem **sicheren n:m-IP-Frontend-Proxy-Server** aus (O-61, V-18). Die Aufteilung in drei Instanzen bleibt die Empfehlung des Plans; sie ist reine Konfiguration.

**Empfehlung: Variante C**, unter zwei Bedingungen:
1. sedat bekommt die fehlenden Funktionen. **Erfüllt mit 0.2.10 (8.12.2026)** bis auf S-07, das **derzeit nicht umgesetzt wird** (Entscheidung 8.12.2026, O-86: ein aktiver Knoten plus Failover; S-07 setzte einen globalen Load-Balancer voraus).
2. Jeder Dienst lauscht nur intern; ein eigener öffentlicher Listener über `sedat-kern` bleibt als Notweg möglich (Konfiguration, kein Umbau), wird aber nicht betrieben.

`sedat-kern` bleibt als Bibliothek für **interne** TLS-Verbindungen (Edge → ppc-core, ppc-core → ppc-signer) und für ausgehende Verbindungen.

![Eingang Variante C](../diagramme/11_eingang.png)

### Stand sedat am 8.12.2026 (O-61)

Wolfgang Preier hat die gewünschten Änderungen selbst eingebaut (Meldung 8.12.2026, 03:38). Geprüft wurde der öffentliche Stand `main` von sedat **0.2.10** (Commit 9fda529, 8.12.2026), davor 0.2.6 und 0.2.8. **Alle 220 Tests** (Bibliothek und Integration) laufen grün, darunter neue Tests am echten Proxy für 403 durch den Netzfilter und 504 bei hängendem Upstream.

**Nachtrag 9.12.2026:** Aktueller Stand ist sedat **0.2.15** (`main` a0dd8e9). 0.2.11 bis 0.2.14 hat Wolfgang Preier gebaut (u. a. Hersteller- und Autorenangaben). 0.2.15 (Claude, PR 43): Sicherheitsupdates `serde_json` 1.0.157 und `url` 2.5.9 (RustSec-Meldungen), dazu wieder grüne CI (Formatierung und neue Clippy-Prüfungen). Offen, an Wolfgang gemeldet: `chrono` und `rustls-pemfile` werden nicht mehr gepflegt (RUSTSEC-2026-0543, RUSTSEC-2025-0134) und sollten ersetzt werden.

| Nr. | Funktion | Stand 0.2.10 |
|---|---|---|
| – | mehrere Instanzen (`sedat@…`), Angriffssperren (fail2ban-ähnlich), geteilte Sperrliste über Datei mit HMAC; gemeinsames `/run/sedat` bleibt bei Neustarts erhalten | **vorhanden** (0.2.5, 0.2.6, 9fda529) |
| S-01 | Limits je Route | **vorhanden** (0.2.7, 0.2.9): `max_body_bytes`, `max_response_body_bytes` (0 = unbegrenzt für Ströme), `request_timeout_secs`, `response_timeout_secs`, `response_idle_timeout_secs` je Pfad. **Nicht enthalten:** Rate-Limit je Route; es gibt nur das globale Limit je IP (siehe O-86) |
| S-02 | lange Antworten je Route | **vorhanden** (0.2.7, 0.2.9): Höchstdauer und Leerlaufgrenze je Pfad; Server-Sent Events und Streamable HTTP werden nicht mehr von der Körpergrenze der Anfrage abgeschnitten |
| S-03 | Upstream-Pools | **vorhanden** (0.2.10): `upstreams = […]` mit `upstream_policy` `first`, `rr` oder `random`. **Abweichung vom Plan:** kein Gewicht und kein Verfahren „wenigste offene Anfragen“; für PPC zum Start ohne Bedeutung (ein bis zwei Knoten je Dienst) |
| S-04 | Gesundheitsprüfung | **vorhanden** (0.2.10): aktive Prüfung je Mitglied (`tcp`, `head` oder `get`, Abstand und Zeitlimit einstellbar); kranke Mitglieder werden übersprungen, alle krank → 503; Kennzahl `sedat_upstream_up`, Admin-Befehl `upstreams`. **Abweichung:** keine passive Prüfung (Fehler im Betrieb nehmen ein Mitglied nicht sofort heraus); die Wiederholung (S-05) fängt das für GET und HEAD ab |
| S-05 | Wiederholung | **vorhanden** (0.2.10): `retry_max`, `retry_backoff_ms`, `retry_methods` (Standard GET und HEAD); nur bevor ein Byte der Antwort gesendet wurde; nächstes Pool-Mitglied |
| S-06 | Netzfilter je Route | **vorhanden** (0.2.8, 0.2.9): `client_allowlist` und `client_denylist` je Pfad; IPv4-Adressen auf `[::]`-Listenern werden vereinheitlicht (auch für Sperren und Rate-Limit) |
| S-07 | Austausch zwischen Rechnern | **derzeit nicht umgesetzt** (Entscheidung 8.12.2026, O-86): ein aktiver Knoten plus Failover; Sperren über eine Datei je Rechner |
| S-08 | Kennzahlen je Upstream | **teilweise**: Zustand je Upstream; Antwortzeiten je Upstream fehlen |
| S-09 | Last- und Fuzzing-Tests | **teilweise**: Integrationstests für 403 und 504; Lasttest mit Ausfall einzelner Upstreams noch offen (Teil des Gesamttests, [26](../docs/26-gesamttest.md)) |

Die fünf Hinweise aus der Prüfung von 0.2.8 sind in 0.2.9 alle behoben.

**Regeln für die PPC-Konfiguration (verbindlich):**

1. `retry_methods` bleibt **GET und HEAD**. POST, PUT, PATCH und DELETE werden nie in die Liste aufgenommen: sedat kann nicht wissen, ob der erste Versuch beim Upstream schon gewirkt hat. Die dauerhafte Idempotenz in PostgreSQL ([40](../docs/40-ausfallmodell-integritaet.md)) schützt zwar vor Doppelbuchungen, aber Wiederholungen schreibender Anfragen gehören in den Client, der den `Idempotency-Key` setzt. Vorschlag an sedat (optional): `retry_require_header = "Idempotency-Key"` für Methoden außer GET und HEAD.
2. Für den Pfad von `ppc-mcp` (Streamable HTTP) gelten `max_response_body_bytes = 0`, `response_timeout_secs = 3600` und `response_idle_timeout_secs = 120`.
3. Für `admin.ppcshop.online` gilt `client_allowlist` = Büronetz (O-30), zusätzlich zu nftables.
4. Gesundheitsprüfung mit `get` auf `/ready` jedes Dienstes, Abstand 2 s, Zeitlimit 1 s.
5. Webhook-Pfad von `ppc-payhook`: `max_body_bytes = 1 MiB`, `request_timeout_secs = 10`, keine Wiederholung.

### Ursprüngliche Anforderungen an sedat (S-01 bis S-09)

| Nr. | Funktion | Inhalt | Aufwand (Schätzung) |
|---|---|---|---|
| S-01 | Limits je Route | `max_body_bytes`, `request_timeout_secs`, Rate-Limit je Route; Standard bleibt global | 2 Tage |
| S-02 | Lange Antworten | Server-Sent Events und Streamable HTTP ohne Abbruch nach 30 s, mit eigener Höchstdauer je Route | 1 Tag |
| S-03 | Upstream-Pools | mehrere Upstreams je Route mit Gewicht; Verfahren „wenigste offene Anfragen“ | 3 Tage |
| S-04 | Gesundheitsprüfung | aktiv (`/ready` je Upstream alle 2 s) und passiv (Fehler zählen, Upstream für 30 s herausnehmen) | 2 Tage |
| S-05 | Wiederholung | nur für GET/HEAD und für Anfragen mit `Idempotency-Key`, höchstens einmal, auf einen anderen Upstream | 1 Tag |
| S-06 | Netzfilter je Route | erlaubte Quellnetze je Host (für `admin`), zusätzlich zu nftables | 1 Tag |
| S-07 | Cluster-Zustand | Sperren und Rate-Limit-Zähler zwischen **mehreren Rechnern** austauschen: Liste der Nachbarn in der Konfiguration, HMAC-signierte Meldungen über TLS, kein Konsens nötig (eine Sperre gilt, sobald ein Knoten sie meldet) | 4 Tage |
| S-08 | Kennzahlen | je Upstream: Antwortzeit, Fehler, Zustand; Cluster: Nachbarn erreichbar | 1 Tag |
| S-09 | Tests | Lasttest mit Ausfall einzelner Upstreams und Knoten; Fuzzing der neuen Konfiguration | 3 Tage |

Stand 8.12.2026: S-01 bis S-06 sind umgesetzt (siehe oben). S-07 wird derzeit nicht umgesetzt (O-86 entschieden: ein aktiver Knoten plus Failover; mehr Knoten erst, wenn nötig, dann mit globalem Load-Balancer); S-08 und S-09 ebenso erst dann. sedat pflegt PPC selbst (Vorlaufpunkt V-18).

**So sieht der Cluster aus:**

| Ebene | n:m-Beziehung | Umsetzung |
|---|---|---|
| Internet → sedat-Knoten | 1:m | DNS mit mehreren Adressen und kurzer TTL; je Standort eine gemeinsame Adresse über VRRP (keepalived). Ein Knoten, dessen `/ready` fehlschlägt, gibt die Adresse ab. |
| sedat-Knoten → Dienste | m:k | Upstream-Pools (S-03, S-04) |
| sedat-Knoten untereinander | m:m | entfällt derzeit: ein aktiver Knoten plus Failover (O-86 entschieden 8.12.2026), Sperrliste je Rechner; S-07 nicht umgesetzt |
| Zertifikate | je Knoten | jeder Knoten holt seine Zertifikate selbst über DNS-01; bei bis zu vier Knoten bleibt das weit unter den Grenzen von Let's Encrypt |
| Konfiguration | gleich auf allen Knoten | wird aus dem Repository verteilt, `--validate` vor dem Neuladen |

Ein „Lastverteiler vor sedat“ (HAProxy o. Ä.) ist damit nicht nötig.

### Routendienst für die Ankunftszeit (O-55)

**Vorgabe (6.12.2026):** Valhalla, alle Daten für Mitteleuropa lokal; bei Bedarf eigener Prozess oder Dienst; über eine Schnittstelle angebunden, damit er sich tauschen lässt.

| | Valhalla als **eigener interner Dienst** (Empfehlung) | sedat zu einem „multimodalen, mehrknotigen“ Dienst ausbauen | externer Routendienst (HERE, Google, Mapbox) |
|---|---|---|---|
| Aufwand | Einrichtung 2 bis 3 Tage, Datenaktualisierung als Skript | sehr hoch: Routing ist Fachlogik, kein Eingangsthema | gering |
| Sicherheit | nur intern erreichbar, keine Kundendaten nach außen | vergrößert die Angriffsfläche des Eingangs erheblich | Adressen der Kunden und Standorte der Zusteller gehen an Dritte (DSGVO, oft Drittland) |
| Laufende Kosten | nur Rechenleistung im eigenen Rechenzentrum | Entwicklungszeit | je Abfrage, Vertrag |
| Austauschbar | ja, über die Schnittstelle `RoutePlanner` | nein | ja |

**Empfehlung:** sedat bleibt ein schlanker Eingang. Valhalla läuft als eigener Dienst **`ppc-route`** auf einer eigenen kleinen VM (Routing-VM) in der Kern-Zone:

| Teil | Festlegung |
|---|---|
| Programm | Valhalla (Open Source, MIT), als fertiges Paket bzw. Container-Abbild der Valhalla-Gemeinschaft; kein eigener Code im Routenkern |
| Schnittstelle im Shop | Rust-Trait `RoutePlanner` in ppc-core mit den Aufrufen `fahrzeit(von, nach)`, `reihenfolge(stopps)`, `matrix(orte)`; erster Adapter Valhalla, Ersatz OSRM oder GraphHopper ohne Änderung am Rest |
| Erreichbarkeit | nur von ppc-core; Valhalla hört auf Loopback, davor eine sedat-Instanz mit Let's-Encrypt-Zertifikat und HMAC-Prüfung über sedat-kern; kein Internetzugang außer für den Datenabruf |
| Daten | OpenStreetMap-Auszüge von Geofabrik für Österreich, Deutschland, Schweiz, Liechtenstein, Tschechien, Slowakei, Ungarn, Slowenien, Polen und Norditalien; zusammengeführt mit `osmium`; Höhendaten optional |
| Aktualisierung | wöchentlich: Kacheln in einem zweiten Verzeichnis bauen, mit Testrouten prüfen, dann umschalten; alte Kacheln bleiben eine Woche als Rückfall |
| Größe (Schätzung, wird gemessen) | Rohdaten rund 10 GB, Kacheln ähnlich; Bau braucht rund 32 GB RAM und einige Stunden, Betrieb 4 bis 8 GB RAM |
| Ausfall | Ankunftszeit fällt auf eine einfache Schätzung (Luftlinie × Faktor) zurück; Zustellung läuft weiter; Statusseite zeigt Orange |
| Lizenz | OSM-Daten unter ODbL: Quellenangabe „© OpenStreetMap-Mitwirkende“ in App und Paketseite |

Szenarien: EIN-01 bis EIN-06 in [tests/szenarien.md](../tests/szenarien.md).

## 29 Öffentliche Transparenz- und CRA-Seite, Lizenz

**Vorgabe (6.12.2026):** Für den Cyber Resilience Act gibt es eine eigene Seite, die jeder einsehen kann. Alle diese Informationen sind Open Source und gemeinfrei, ohne Einschränkung und **ohne Anmeldung** sichtbar. Das gilt auch für alle rechtlich relevanten Texte (dort nur als **Verweis auf den Ursprung**), für alle sonstigen Kennzeichnungen und Produktsiegel und für die **komplette Update-Aufzeichnung**, die auch in GitHub mitgeführt wird.

### Ort und Form

| Punkt | Festlegung |
|---|---|
| Adresse | `www.ppcshop.online/offen/` (statisch über sedat-web und seda), Link „Offenheit und Sicherheit“ im Fuß jeder Seite und in der App |
| Anmeldung, Cookies | keine |
| Quelle | Verzeichnis `oeffentlich/` im Repository PPCShop; ppc-sitegen erzeugt daraus die Seiten bei jedem Release |
| GitHub | derselbe Inhalt liegt im Repository und ist dort ohne Anmeldung lesbar; zusätzlich in der lokalen Sicherung ([30](../docs/30-lokale-sicherung.md)) |
| Lizenz der Inhalte | **CC0 1.0** (gemeinfrei), auf jeder Seite angegeben (O-44) |
| Maschinenlesbar | jede Liste zusätzlich als JSON; Update-Aufzeichnung zusätzlich als Atom-Feed |
| Signatur | jede Fassung der Seite ist Teil der signierten Seiten-Generation; das Manifest mit Ed25519 und ML-DSA-65 ist abrufbar |

### Inhalt

| Bereich | Inhalt | Quelle |
|---|---|---|
| **Hersteller** | Name, Anschrift, Kontakt für Sicherheitsmeldungen, UID; Rolle von PPC als Hersteller der eigenen Software und Händler der Hardware | Impressum |
| **Produkte mit digitalen Elementen** | Liste aller eigenen Software-Produkte (Shop-Dienste, installierbare Web-App, später PPC-App iOS/Android, Admin-App, Software-Abos) mit Version, Zweck, **Support-Zeitraum** (Datum, bis zu dem Sicherheitsupdates garantiert sind) | `oeffentlich/produkte.toml` |
| **Schwachstellen melden** | Meldeweg, Verschlüsselung der Meldung (öffentlicher Schlüssel), Antwortzeiten, Regeln der koordinierten Offenlegung, Danksagungen | `SECURITY.md`, `/.well-known/security.txt` (RFC 9116) |
| **Sicherheitshinweise** | jede behobene Schwachstelle mit Datum, betroffenen Versionen, Schwere, Abhilfe; maschinenlesbar als CSAF 2.0 | `oeffentlich/hinweise/` |
| **SBOM** | je Release und Produkt als CycloneDX (JSON), signiert; dazu VEX (OpenVEX, CSAF), SLSA-Herkunft und öffentlicher Teil der Sicherheitsakte ([46](../docs/46-lieferkette-sicherheitsnachweise.md)) | CI, `ppc-nachweis` |
| **Update-Aufzeichnung** | **jedes** Release jedes Produkts: Datum und Uhrzeit, Version, Änderungen, Sicherheitsrelevanz, Prüfsumme, Signatur, Link auf den Git-Stand; dazu jede Änderung der Konfiguration der Produktion, die Kunden betrifft (z. B. neue TLS-Gruppen), ohne Geheimnisse | `CHANGELOG.md` je Komponente, Release-Protokoll von ppc-pubd |
| **Konformität** | sobald nötig (ab 11.12.2027): EU-Konformitätserklärung je Produkt, Verweis auf die technische Dokumentation | `oeffentlich/konformitaet/` |
| **Kennzeichnungen und Siegel** | was jede Kennzeichnung im Shop bedeutet (CE, WEEE-Tonne, Batterie, Energieetikett, Ladegerät-Piktogramm, Haltbarkeits-Label), welche Siegel PPC führt (Journal-Tagessiegel, Gütesiegel), wie man sie prüft (ppc-verify) | `oeffentlich/kennzeichnung.md` |
| **Journal-Siegel** | alle öffentlichen Tagessiegel mit Prüfanleitung ([06](../docs/06-journal.md)) | ppc-ledger |
| **Rechtsgrundlagen** | **nur Verweise**: Kurzname, Fundstelle, Link auf die Originalquelle (EUR-Lex mit CELEX, RIS mit Gesetzesnummer), Stand des Abrufs, SHA-256 des abgerufenen Textes; keine Kopie der Texte | `recht/quellen.tsv`, `texte/MANIFEST.tsv` |
| **Eigene Rechtstexte** | AGB, Rücktrittsbelehrung, Datenschutzerklärung usw. stehen ohnehin öffentlich im Shop; hier mit allen früheren Fassungen und Datum | `inhalte/recht/` |
| **Kryptografie** | verwendete Verfahren je Verbindung, Anteil der Verbindungen mit klassischem Rückfall (aus [14](../docs/14-sicherheit-pqc.md)), öffentliche Signaturschlüssel | Kennzahlen |
| **Betriebszustand** | Link auf die Statusseite ([33](../docs/33-ueberwachung-statusseite.md)) | – |

**Nie öffentlich:** Geheimnisse, Zugangsdaten, interne Adressen und Rechnernamen, Personendaten, Inhalte offener (noch nicht behobener) Schwachstellen bis zur koordinierten Veröffentlichung.

### Ablauf bei einer Schwachstelle (CRA)

| Schritt | Frist | Umsetzung |
|---|---|---|
| Meldung kommt herein | – | Ticket intern, Eingangsbestätigung binnen 2 Werktagen |
| Aktiv ausgenutzt? | sofort prüfen | wenn ja: **Frühwarnung binnen 24 Stunden** an die ENISA-Meldeplattform, **Meldung binnen 72 Stunden**, Abschlussbericht binnen 14 Tagen nach Korrektur |
| Korrektur | nach Schwere | Release mit Hinweis; Kunden mit betroffenen Produkten bekommen eine Mail |
| Veröffentlichung | nach Korrektur | Sicherheitshinweis auf `/offen/`, CSAF, Update-Aufzeichnung |

### Lizenz: AGPL-3.0 oder Apache-2.0 (O-44)

Beide Repositories (ShopPlan, PPCShop) standen bis 6.12.2026 unter der **Unlicense** (gemeinfrei). sedat und seda stehen unter „MIT oder Apache-2.0“.

| Frage | **AGPL-3.0** | **Apache-2.0** |
|---|---|---|
| Art | starkes Copyleft, auch über das Netz | freizügig |
| Darf ein Mitbewerber den Shop nehmen und betreiben? | ja, aber **wer ihn verändert und Nutzern übers Netz anbietet, muss seinen geänderten Code veröffentlichen** | ja, auch verändert und **ohne** den Code offenzulegen |
| Darf jemand ein geschlossenes Produkt daraus machen? | nein | ja |
| Patente | Patentlizenz enthalten | ausdrückliche Patentlizenz, erlischt bei Patentklage |
| Marke „PPC“, Pinguin-Logo | nicht geregelt (Markenrecht gilt) | ausdrücklich **keine** Markenrechte (Abschnitt 6) |
| Haftung und Gewährleistung | ausgeschlossen | ausgeschlossen |
| Verträglich mit den Rust-Bibliotheken (meist MIT/Apache) | ja (Einbindung erlaubt) | ja, gleiche Lizenzfamilie |
| Apple App Store und Google Play | **problematisch**: die Store-Bedingungen gelten als unvereinbar mit GPL/AGPL, sobald fremde Beiträge im Code stecken; solange PPC alleiniger Urheber ist, geht es über eine Ausnahme | unproblematisch |
| Beiträge Dritter | jeder Beitrag bleibt AGPL; spätere Lizenzänderung braucht alle Beitragenden | einfach; keine Rückfragen |
| Wirkung auf Firmenkunden | manche Rechtsabteilungen verbieten AGPL-Software | allgemein akzeptiert |
| Nähe zur heutigen Unlicense | weit weg | nah (freizügig, mit Haftungsausschluss und Patentklausel) |

**Meine Empfehlung: Apache-2.0 für den Code, CC0 für Dokumentation, Plan, CRA-Seite und öffentliche Daten.** Begründung:
1. PPC verkauft die **Dienstleistung**, nicht die Software. Apache-2.0 schadet diesem Modell nicht.
2. Die PPC-App (später) muss in beide Stores. Mit AGPL entsteht dort ein dauerhaftes Rechtsrisiko.
3. Apache-2.0 schützt Name und Logo ausdrücklich nicht mit: Ein Nachbau darf nicht als „PPC“ auftreten.
4. Sie passt zu sedat, seda und den Rust-Bibliotheken und ist der kleinste Schritt weg von der heutigen Unlicense, schließt aber Haftung und Patentstreit sauber aus.

AGPL wäre die bessere Wahl nur dann, wenn Wolfgang verhindern will, dass ein Hoster den Shop verändert und geschlossen als eigenen Dienst anbietet.

**Entschieden 6.12.2026 (O-44): Apache-2.0 für den Code, CC0 1.0 für Dokumentation, CRA-Seite und Rechtshinweise.** Umgesetzt: PPCShop hat `LICENSE` (Apache-2.0) und `LICENSES/CC0-1.0.txt` mit Zuordnung im README; ShopPlan (reine Dokumentation) steht unter CC0 1.0.

Szenarien: OFF-01 bis OFF-05 in [tests/szenarien.md](../tests/szenarien.md).

## 30 Lokale Sicherung unabhängig von GitHub

> **Verbindlich (seit 1.0.5):** `git clone --mirror` allein ist keine historische Sicherung (er übernimmt Löschungen). Zusätzlich täglich inkrementelle, deduplizierte Sicherungen mit unveränderbaren Ständen, auch für Git-LFS, Releases, Build-Werkzeuge und Konfigurationen ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 6).

**Vorgabe (6.12.2026):** GitHub kann den Zugriff auf das gesamte System ohne Warnung einseitig beenden und sperren. Deshalb werden der komplette Softwarestand, Planungsunterlagen, Zusatzdokumente, Rechtstexte, Programme, Skripte, Bilder und Videos **lokal auf dem persönlichen PC** von Wolfgang gespeichert und getrennt manuell gesichert.

### Was gespiegelt wird

| Bestand | Herkunft | Form auf dem PC |
|---|---|---|
| alle Repositories (ShopPlan, PPCShop, ShopTest, PPCBuErf, sedat, seda, tannbru, M-Con) | GitHub | `git clone --mirror`: **vollständige Geschichte**, alle Zweige und Tags; zusätzlich tägliche unveränderbare Stände (siehe oben) |
| Issues, Pull Requests, Releases mit Dateien, Wiki | GitHub-API | JSON-Export und Release-Dateien je Repository |
| fremde Abhängigkeiten | crates.io, NuGet, Maven/Gradle, Swift-Pakete | `cargo vendor` je Release, NuGet- und Gradle-Cache, Swift-Pakete als Quellarchiv: **der Build gelingt ohne Internet** |
| Programme | Release-Builds | signierte Binaries, MSIX, App-Pakete (APK/AAB, IPA-Archiv), SBOM, Prüfsummen |
| Planungsunterlagen, Zusatzdokumente | Drive-Ordner ShopPlan und PPCShop | Drive-Dateien als Original und als Export (Google Docs als .docx und .md) |
| Rechtstexte | `recht/texte` (EUR-Lex, RIS) | Dateien mit `MANIFEST.tsv` |
| Bilder, 3D-Modelle, Videos | Medien-Originale | Ordner `medien/` mit Prüfsummenliste |
| Werkzeuge | Rust-Toolchain, .NET SDK, Typst, Valhalla-Abbild | Installationspakete in fester Version |
| Konfiguration der Produktion | Betriebsrepository (privat) | **nur verschlüsselt** (siehe unten) |

### Ablauf

| Schritt | Umsetzung |
|---|---|
| Werkzeug | PowerShell-Skript `ppc-spiegel.ps1` im Repository PPCShop (`werkzeuge/`), läuft per Aufgabenplanung täglich und auf Knopfdruck |
| Ziel | ein eigener Ordner auf dem PC, z. B. `D:\PPC-Spiegel\` mit Unterordnern je Bestand |
| Git | `git remote update` in jedem Spiegel; neue Repositories aus einer Liste in `spiegel.toml` |
| Drive | über Google Drive für den Desktop (lokale Kopie) oder rclone; danach Prüfsummenliste |
| Protokoll | `spiegel.log` mit Datum, Uhrzeit, Bestand, Ergebnis, Anzahl Dateien, Prüfsumme der Liste |
| Prüfung | monatlich: aus dem Spiegel **ohne Internet** einen Release bauen und mit der veröffentlichten Prüfsumme vergleichen (reproduzierbarer Build) |
| Getrennte Sicherung | manuell durch Wolfgang auf externe Datenträger (mindestens zwei, einer außer Haus) |
| Warnung | schlägt die tägliche Spiegelung fehl oder ist sie älter als 3 Tage, meldet die Statusseite intern Orange ([33](../docs/33-ueberwachung-statusseite.md)) |

### Schutz

| Punkt | Festlegung |
|---|---|
| PC | BitLocker mit TPM und PIN; Spiegel-Ordner nur für Wolfgangs Konto lesbar |
| Externe Datenträger | verschlüsselt (BitLocker To Go oder VeraCrypt), Schlüssel getrennt aufbewahrt |
| Inhalt | Code, Plan und Rechtstexte sind ohnehin öffentlich. Vertraulich sind nur die Konfiguration der Produktion, Medien mit Personen und Zugangsdaten; sie liegen nur verschlüsselt im Spiegel (age-Datei bzw. Passwortsafe) |
| Geheimnisse | Schlüssel von ppc-signer und Zugangsdaten **nicht** im Spiegel, sondern getrennt wie in [16](../docs/16-betrieb.md) |

### Wenn GitHub sperrt

| Schritt | Dauer |
|---|---|
| Spiegel als neue Quelle: auf einem eigenen Git-Server (z. B. Forgejo als VM im eigenen Rechenzentrum) oder bei einem anderen Anbieter (z. B. Codeberg) anlegen und alle Spiegel hochladen | Stunden |
| CI aus dem Spiegel: Build-Skripte laufen auch lokal; sie hängen nicht von GitHub Actions ab | sofort |
| Veröffentlichung: die Transparenzseite ([29](../docs/29-transparenz-cra.md)) und die Releases liegen ohnehin auf dem eigenen Server | sofort |
| Verweise anpassen: Link auf das Repository in Shop, App und `security.txt` | 1 Tag |

**Regel ab Woche 1:** Kein Teil des Systems darf nur über GitHub funktionieren. Die CI-Schritte sind Skripte im Repository, GitHub Actions ruft sie nur auf. Kein Dienst der Produktion lädt zur Laufzeit etwas von GitHub.

Szenarien: SPI-01 bis SPI-03 in [tests/szenarien.md](../tests/szenarien.md).

## 31 Schnittstellentests ohne Partner, Rauchtest, Risiko- und Sicherheitsbewertung

> **Verbindlich (seit 1.0.5):** Jede Maßnahme wird ab jetzt mit „verhindert / erkennt / begrenzt / Prüfung / nicht umkehrbar / Status“ bewertet; eine Maßnahme senkt das Risiko erst, wenn sie **getestet** ist. Drei Teststufen je Schnittstelle: Simulation, Partner-Testumgebung, kontrollierte Abnahme ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 5 und 8).

**Vorgabe (6.12.2026):** Alle externen Schnittstellen müssen auch **ohne Partner** getestet werden können. Jede Schnittstelle wird mit einer **Prüfung der Ergebnisse eingehend und ausgehend** getestet. Wo nötig, ist ein manueller Eingriff erlaubt, um den Test abzuschließen. Es darf **nicht** angenommen werden, dass eine Änderung an einer Stelle keine Auswirkung auf andere Stellen hat. Es muss mindestens einen vereinfachten Test geben, ob SEPA, Stripe, Apps, Datenbank, Web usw. funktionieren, oder bei jeder Änderung läuft der komplette Testzyklus.

### Grundregeln

1. **Jede Schnittstelle hat einen Simulator** mit demselben Protokoll wie der echte Partner. Der Simulator liegt im Repository ShopTest, ist Open Source und läuft ohne Internet.
2. **Prüfung in beide Richtungen:** Ausgehend prüft der Simulator, was der Shop sendet (Schema, Pflichtfelder, Signatur, Beträge, Reihenfolge). Eingehend spielt der Simulator Antworten, Fehler und Rückmeldungen ein, und der Test prüft, was der Shop daraus macht (Journal, Beleg, Status, Mail).
3. **Aufgezeichnete Wirklichkeit:** Jede echte Antwort eines Partners aus dem Testsystem wird (ohne Personendaten) als Muster abgelegt. Der Simulator antwortet mit diesen Mustern; ändert ein Partner sein Format, fällt das im wöchentlichen Partner-Rauchtest auf.
4. **Fehler gehören zum Test:** jede Schnittstelle mindestens mit Zeitüberschreitung, doppelter Zustellung, falscher Signatur, unvollständiger Antwort und verspäteter Rückmeldung.
5. **Keine Änderung gilt als lokal.** Jede Änderung (Code, Konfiguration, Abhängigkeit, Datenbank-Migration, Betriebssystem-Update, sedat- oder seda-Version, Zertifikat, Partner-Version) löst den **Rauchtest aller Funktionen** aus, nicht nur der geänderten. **Seit 1.0.2** ist er bei Fehlerbehebungen (Klasse K1/K2) keine Sperre vor der Auslieferung mehr, sondern läuft unmittelbar danach; bei Rot folgt der Rückfall auf die Vorversion ([36](../docs/36-release-zyklus-rueckfall.md)).

### Zwei Stufen

| Stufe | Wann | Inhalt | Dauer (Ziel) | Freigabe |
|---|---|---|---|---|
| **Rauchtest** | **nach jeder Änderung**, automatisch auf Staging (bei Fehlerbehebungen K1/K2 nach der Auslieferung, siehe [36](../docs/36-release-zyklus-rueckfall.md)); zusätzlich alle 5 Minuten in der Produktion als aktive Probe ([33](../docs/33-ueberwachung-statusseite.md)) | je Schnittstelle **ein** Durchlauf hin und zurück mit Prüfung (Tabelle unten), dazu Web, Konto mit Passkey, Suche, Warenkorb, Datenbank schreiben und lesen, Journal-Quittung, Signierdienst, Mail | unter **10 Minuten** | Änderung darf auf Staging bleiben |
| **Gesamttest** | vor jedem Start, Monats-Release und Umbau, jede Nacht, und bei Fehlerbehebungen nur bei Hinweis auf andere Teile ([36](../docs/36-release-zyklus-rueckfall.md)) | kompletter Ablauf aus [26](../docs/26-gesamttest.md) mit allen Szenarien | unter 2 Stunden | Rollout erlaubt |
| Partner-Rauchtest | wöchentlich und vor jedem Start | dieselben Durchläufe gegen die **Testsysteme der Partner**, wo es sie gibt | unter 30 Minuten | Hinweis, kein Sperrgrund; Abweichung wird Ticket |

Eine Abkürzung („nur das Geänderte testen“) gibt es beim Rauchtest nicht; er ist billig genug, um immer zu laufen. Für Fehlerbehebungen gilt seit 1.0.2 die Regel aus [36](../docs/36-release-zyklus-rueckfall.md): Einheiten-Basistests vor der Auslieferung, Rauchtest danach.

### Schnittstellen, Simulator und Prüfungen

| Nr. | Schnittstelle | Simulator ohne Partner | Prüfung ausgehend | Prüfung eingehend | Manueller Schritt |
|---|---|---|---|---|---|
| IF-01 | **Stripe** (Apple Pay, Google Pay) | `stripe-sim`: REST wie Stripe, Webhooks mit echter Signatur über Test-Geheimnis; zusätzlich Stripe-Testmodus | Betrag, Währung, Idempotenz-Schlüssel, Metadaten | Webhook gültig, doppelt, falsch signiert, zu alt; Zahlung erfolgreich, abgelehnt, 3-D Secure, Rückbuchung | Apple Pay auf echtem Gerät einmal je Release |
| IF-02 | **mPAY24** (Karten, eps), **erst mit dem Plugin `pay-mpay24` (später)** | `mpay24-sim`: SOAP wie mPAY24, PayPage als Testseite; zusätzlich mPAY24-Testsystem | XML gegen WSDL, Betrag, Bestellnummer, Prüfsumme | Benachrichtigung bestätigt, abgelehnt, abgebrochen, doppelt; eps-Rückleitung | eps mit Testbank im Testsystem |
| IF-03 | **Bank / EBICS** (Sparkasse) | **virtuelle Bank `ebics-sim`** (Abschnitt „Virtuelle Bank und virtueller Paketdienst“, O-87): EBICS 3.0 mit Testschlüsseln, nimmt pain.001/pain.008 an, liefert camt.053/054, Rücklastschriften (pacs.004-Gründe); bis 2027 auch der Dateiweg über George | pain-Dateien gegen Schema und Regeln (IBAN, Mandat, Fälligkeit, Summen) | camt-Abgleich: Zahlung zugeordnet, Teilzahlung, Überzahlung, unbekannt, Rücklastschrift | INI-Brief einmalig; echter Kontoauszugsabruf (HAC/BTD) wöchentlich ohne Auftrag |
| IF-04 | **SEPA-Lastschrift** | wie IF-03 | Vorabinformation verschickt, Frist eingehalten | Rücklastschrift → Mahnstufe, Sperre | – |
| IF-05 | **Peppol über ecosio** | `peppol-sim`: Schnittstelle wie die ecosio-API, prüft UBL gegen EN 16931 und Peppol BIS 3.0 (Schematron) | UBL valide, Empfänger-ID, Prüfsummen | Zustellbestätigung, Ablehnung (Message Level Response), Eingangsrechnung eines Lieferanten | Testteilnehmer bei ecosio (V-14) |
| IF-06 | **E-Rechnung an den Bund** | über Peppol (IF-05); zusätzlich Prüfung mit dem ebInterface-Schema | ebInterface 6.1 und Factur-X valide | Zustellbestätigung | Testupload im USP einmalig |
| IF-07 | **FinanzOnline / VIES** (UID Stufe 2) | `uid-sim` mit gültigen, ungültigen, nicht erreichbaren UIDs | Anfrageformat | Ergebnis gespeichert, Nettopreis nur bei gültiger UID | – |
| IF-08 | **Paketdienst** | **virtueller Paketdienst `paket-sim`** (Abschnitt „Virtuelle Bank und virtueller Paketdienst“, O-87): Etikett (PDF 4×6", ZPL), Sendungsnummer, Statusereignisse, Webhooks, Retouren, Fehlerfälle | Gewicht, Maße, Adresse | Statusfolge, verloren, Rücksendung | erstes echtes Etikett bei Vertragsbeginn |
| IF-09 | **Distributoren-Feeds** | `feed-sim` je Format (CSV, XML, EDIFACT, REST, SFTP) | Abrufzeiten, Anmeldung | neue Artikel, Preisänderung, kaputte Datei, leere Datei, Dublette | – |
| IF-10 | **Crawler-Quellen** | gespeicherte Testseiten | `robots.txt` beachtet, Abstand eingehalten | Preis erkannt, Seite geändert → Warnung statt falscher Preis | Prüfung neuer Quellen vor Freigabe |
| IF-11 | **Mail** (M-Con, SMTP) | Mailpit | Absender, DKIM, Text, Links, Anhänge | Zustellfehler (Bounce) → Status im Konto | – |
| IF-12 | **Push** (APNs, FCM) | Push-Simulator; `simctl push`, Emulator | Inhalt ohne Personendaten | Token ungültig → abgemeldet | Push auf echtem Gerät je Release |
| IF-13 | **Ticketsystem** | Stub mit gleicher Schnittstelle | Übergabe vollständig | Rückmeldung Ticketnummer | – |
| IF-14 | **Steuerberatung / BMD** (BuErf) | BuErf-Brücke im Prüfmodus | Paket signiert, Summen stimmen, Schema | Prüfbericht der Brücke | Testimport bei der Steuerberatung (V-01) |
| IF-15 | **Let's Encrypt / DNS** | Pebble (Test-ACME) und eigener Test-DNS | Anfragen, DNS-01-Einträge | Zertifikat, Ablauf, ARI-Erneuerung, Fehler | – |
| IF-16 | **WORM-Speicher** | MinIO mit Object Lock im Testbetrieb | Objekt mit Sperrfrist | Löschen schlägt fehl (muss!) | – |
| IF-17 | **Routendienst** (Valhalla) | Valhalla mit Testdaten Burgenland | Anfrageformat über `RoutePlanner` | Fahrzeit plausibel, Ausfall → Rückfallschätzung | – |
| IF-18 | **Etikettendrucker** DYMO LabelWriter 5XL | virtueller Drucker (PNG/PDF), QR wird aus dem Bild gelesen | Größe, Auflösung 300 dpi, Inhalt des QR | Drucker offline, Etiketten leer → Meldung in der Admin-App | Probedruck je Release auf dem echten Drucker |
| IF-19 | **Apps** (iOS, Android, installierbare Web-App) | Simulator, Emulator, Playwright | Anfragen an `konto` | Anmeldung, Kauf, Zustellrolle | Store-Prüfung nicht simulierbar |
| IF-20 | **Web** (`www`, `medien`, `konto`, `pay`, `mcp`, `kontakt`, `admin`, `status`) | Staging | TLS-Gruppe X25519MLKEM768, Header, Antwortcodes | Inhalt, Seiten-Generation, Signatur | – |
| IF-21 | **Datenbank** | Staging | schreiben, lesen, Migration vor- und zurück | `journal.buchen()`, Leiterwechsel, Wechsel auf den Bereitschaftsknoten | – |
| IF-22 | **Signierdienst** | Staging | Signatur Ed25519 + ML-DSA-65 | ppc-verify bestätigt | – |
| IF-23 | **MCP** (öffentlich, Admin) | Testclient | Werkzeugliste, Schemas | Antworten mit Quelle und Zeit | – |
| IF-24 | **Zeit** (NTS) | Testuhr | – | Abweichung > 1 s → Alarm | – |
| IF-25 | **Schwachstellen-Feeds** (OSV, EUVD, KEV, EPSS, Hersteller-CSAF) | `feed-sim` mit gespeicherten Feeds und eingeschleusten Einträgen | Abrufzeiten, Spiegel | neuer Eintrag trifft eine Komponente → Treffer, Alarm, VEX-Entwurf ([46](../docs/46-lieferkette-sicherheitsnachweise.md)) | – |
| IF-26 | **Meldewege** (ENISA-Plattform, Datenschutzbehörde, Safety Business Gateway, Verpackungs- und EAG-Meldungen) | Formular-Export als Datei; Prüfung der Pflichtfelder und Fristen | Inhalt vollständig, Frist eingehalten | Bestätigung wird manuell erfasst | Absenden immer manuell (Stufe 3) |

### Virtuelle Bank und virtueller Paketdienst (O-87, neu 1.0.10)

**Vorgabe (8.12.2026, 16:59):** Für EBICS und Paketdienste je einen **Stub**, einen **virtuellen EBICS-Empfänger** und einen **virtuellen Paketdienst**, die so reagieren wie echte Banken und Paketdienste; getestet wird gegen diese. Beide sind eigenständige Rust-Programme (axum, tokio) mit eigenem Zustand in SQLite oder im Speicher, einem Zeitraffer (simulierte Uhr) und einer Steuer-API für Tests. Ablage: **Repository ShopTest** (O-88, entschieden von Wolfgang Preier am 8.12.2026), Rust-Workspace mit `sim-kern`, `ebics-sim` und `paket-sim`.

**Stub** heißt: die Schnittstelle im Shop (`ppc-bank` bzw. `ppc-paket`) hat eine Implementierung, die ohne Netz feste Antworten gibt (für Einheitentests). **Virtuell** heißt: ein eigener Dienst mit Zustand, Fristen und Fehlern wie in der Wirklichkeit (für Modul-, Rauch- und Gesamttests).

#### Virtuelle Bank `ebics-sim`

| Bereich | Verhalten wie eine echte Bank |
|---|---|
| Protokoll | EBICS 3.0 (H005) über HTTPS, XML mit Schema-Prüfung; Auftragsarten über BTF (BTU Hochladen, BTD Herunterladen) mit Dienstnamen SCT, SDD, STM, EOP, REP; dazu HEV, INI, HIA, HPB, HAA, HTD, HKD, SPR |
| Teilnehmer-Initialisierung | INI und HIA senden Schlüssel; Zustand „eingereicht“ bis zur **Freischaltung über die Steuer-API** (ersetzt den INI-Brief); vorher antwortet die Bank mit `091002 EBICS_INVALID_USER_OR_USER_STATE` |
| Schlüssel | A006 (RSA-PSS) für die Unterschrift, X002/E002 für Authentifikation und Verschlüsselung; Prüfung der Signatur des Auftrags (EU), falsche Signatur → `091301` bzw. `091302` |
| Rückgabecodes | technische und fachliche Codes wie im EBICS-Standard: `000000` OK, `011000` Download nachbearbeiten, `090005 EBICS_NO_DOWNLOAD_DATA_AVAILABLE`, `090004` ungültiges Format der Auftragsdaten, `091103` Nachricht wiederholt (Nonce), `091101` unbekannte Transaktion, `061099` interner Fehler, Zeitüberschreitung. **Doppelte Einreichung** (gleiche MsgId) nimmt die Bank technisch an (`000000`) und weist sie fachlich im pain.002 mit `DU01` ab, wie es Banken tun. Liste der Codes in `sim/ebics/src/codes.rs`, vor der Abnahme gegen Anhang 1 der EBICS-Spezifikation prüfen |
| Überweisung pain.001 | Schema-Prüfung (pain.001.001.09), IBAN-Prüfziffer, BIC optional, Summenkontrolle, **doppelte MsgId** wird abgelehnt; Empfängerüberprüfung (VoP) mit Treffer, Teiltreffer, kein Treffer; Ausführung am nächsten **TARGET2-Geschäftstag**, Annahmeschluss 15:00; Echtzeitüberweisung sofort |
| Lastschrift pain.008 | CORE und B2B, Fälligkeit, Vorlauf (1 Geschäftstag), Mandatsprüfung bei B2B (fehlendes Mandat → Rückgabe MD01), Gläubiger-ID |
| Statusbericht pain.002 | je Datei und je Zahlung: ACCP, ACSC, RJCT mit Grund (AC01 falsche IBAN, AC04 Konto aufgelöst, AM04 Deckung, MD01, MS03) |
| Kontoauszüge | camt.053 täglich nach Buchungsschnitt, camt.052 untertags, camt.054 je Buchung; laufende Auszugsnummer, Salden passen zusammen; Download erst nach Quittung (HAC/Quittung) als erledigt markiert, sonst erneut geliefert |
| R-Transaktionen | Rücklastschrift (pacs.004) mit Gründen AC04, AM04, MD06 (Widerspruch binnen 8 Wochen), MD07, SL01; Rückweisung vor Fälligkeit; Erstattung nach Widerspruch erscheint im camt.054 |
| Kalender | Wochenenden, TARGET-Feiertage, Bankfeiertage Österreich; simulierte Uhr für Fristtests (8 Wochen in Sekunden) |
| George-Übergang | dieselbe Bank als Dateiweg: pain-Datei hochladen, camt-Datei herunterladen, wie in O-87 vorgesehen |
| Steuer-API | Teilnehmer freischalten, eingehende Zahlung eines Kunden erzeugen (mit Verwendungszweck, Teil- oder Überzahlung), Rücklastschrift auslösen, Fehler einschalten (Zeitüberschreitung, 5xx, defekte XML), Uhr vorstellen |

#### Virtueller Paketdienst `paket-sim`

| Bereich | Verhalten wie ein echter Paketdienst |
|---|---|
| Schnittstelle | REST/JSON nach dem üblichen Muster der Paketdienste (Anmeldung mit API-Schlüssel und OAuth-Token mit Ablaufzeit, Ratenbegrenzung mit 429) |
| Sendung anlegen | Adressprüfung (PLZ/Ort-Tabelle Österreich, Straße Pflicht, Hausnummer; Unbekannt → Fehler mit Feldangabe), Gewicht bis **31,5 kg**, Gurtmaß, Maße; Packstation/Paketshop als Ziel; Nachnahme abgelehnt; Rückgabe: Sendungsnummer mit Prüfziffer und **Etikett als PDF (A6/4×6") und ZPL** mit Barcode (Code 128) |
| Stornieren | bis zur Abholung möglich, danach Fehler |
| Tagesabschluss | Manifest/Übergabeliste je Tag; Abholung zu einem Zeitfenster |
| Statusereignisse | angelegt → übernommen → im Verteilzentrum → in Zustellung → zugestellt (mit Name/Abstellort) bzw. Zustellversuch → im Paketshop → abgeholt; Ausnahmen: Adresse falsch, beschädigt, verloren, Annahme verweigert, Rücklauf an Absender; Zeiten nach Fahrplan der simulierten Uhr |
| Webhooks | signiert (HMAC), Wiederholung bei Fehler mit Rückzug, **doppelte und verspätete Zustellung** und falsche Reihenfolge einstellbar |
| Abfrage | Sendungsverfolgung je Nummer, Liste geänderter Sendungen |
| Retouren | Retourenetikett für den Kunden (PDF, QR-Code für Abgabe ohne Drucker), eigener Statusverlauf |
| Rechnung | Monatsabrechnung als CSV mit Zuschlägen (Übergröße, Adresskorrektur), zum Abgleich mit den eigenen Daten |
| Portal-Übergang | Erfassung der Sendungsnummer von Hand wie in O-87; der Simulator kann auch nur „Portal“ spielen (Etikett ohne API) |
| Steuer-API | Ereignisse auslösen, Fehler einschalten, Uhr vorstellen, Zustellfoto liefern |

#### Umsetzungsstand (ShopTest, 8.12.2026)

Erste Fassung beider Simulatoren in ShopTest (PR 1), 42 Tests grün, SIM-01 bis SIM-16 abgedeckt. Bewusst noch **nicht** umgesetzt (Nachtrag vor Woche 6): E002-Verschlüsselung und X002-Authentifikation (Schlüssel als `RSAKeyValue` statt Zertifikat), Auftragsarten HAA, HTD, HKD, SPR, Schema-Prüfung gegen die XSD (die Leser prüfen fachlich), Echtzeitüberweisung, Rückgabegründe MS03, MD07, SL01, pacs.004; beim Paketdienst vollständige PLZ-Liste (eingebaut ist ein Auszug, eigene Liste per `PAKETSIM_PLZ_CSV`), QR als Bild, Webhook-Zustellung über HTTPS. Statt SQLite halten beide den Zustand im Speicher.

#### Tests gegen die Simulatoren

Szenarien SIM-01 bis SIM-16 in [tests/szenarien.md](../tests/szenarien.md) laufen im Rauchtest (je ein Durchlauf) und vollständig im Gesamttest. Die Simulatoren selbst haben eigene Tests gegen die Schemas (pain, camt) und gegen aufgezeichnete Beispielnachrichten der Banken (ohne Personendaten, Grundregel 3).

### Wirkung von Änderungen

Weil nichts als lokal gilt, ordnet eine Tabelle im Repository ShopTest jeder Komponente die Schnittstellen zu, die sie **berühren kann**. Sie dient nur der **Reihenfolge** im Rauchtest (zuerst das Naheliegende), **nicht** dem Weglassen. Fällt ein Test aus, der laut Tabelle unberührt sein sollte, wird die Tabelle korrigiert und der Fall im Review vermerkt.

### Risikoabschätzung mit Sicherheitsbewertung

Bewertung: **Eintritt** und **Auswirkung** je 1 (gering) bis 5 (sehr hoch), Risiko = Eintritt × Auswirkung (1–25). **Schutzbedarf** S1 (öffentlich) bis S4 (Geld oder Unveränderbarkeit). **Restrisiko** nach den Maßnahmen.

| Schnittstelle | Schutzbedarf | Hauptgefahr | E | A | Risiko | Maßnahmen | Restrisiko |
|---|---|---|---|---|---|---|---|
| Stripe, mPAY24 | S4 | gefälschte Zahlungsbestätigung; doppelte Buchung | 3 | 5 | 15 | Signaturprüfung, Zeitfenster, Idempotenz, Abgleich mit der Abfrage beim Anbieter vor Versand | 4 (niedrig) |
| Bank / EBICS | S4 | falscher Empfänger bei Erstattung; manipulierte Datei | 2 | 5 | 10 | Erstattung nur auf hinterlegtes Konto, Freigabe mit Passkey, Grenzwerte, EBICS-Signatur, Empfängerüberprüfung (VoP) | 3 |
| SEPA-Lastschrift | S4 | Einzug ohne Mandat | 2 | 4 | 8 | Mandat im Journal, Vorabinformation, Prüfung vor pain.008 | 2 |
| Peppol / E-Rechnung | S3 | falsche Rechnung an falschen Empfänger | 2 | 4 | 8 | Empfänger-ID aus Kundenakte, Schematron-Prüfung, Zustellbestätigung | 2 |
| FinanzOnline / VIES | S3 | Nettopreis ohne gültige UID | 2 | 4 | 8 | nur mit Ergebnis Stufe 2 im Journal | 2 |
| Paketdienst | S2 | falsche Adresse, verlorene Sendung | 3 | 3 | 9 | Adressprüfung, Status, Versicherung | 4 |
| Feeds, Crawler | S2 | falscher Preis veröffentlicht | 4 | 4 | 16 | Schutzregeln (Mindestaufschlag, Sprunggrenze), Preisvorschlag statt Automatik bei Ausreißern | 4 |
| Mail | S2 | Phishing im Namen von PPC | 3 | 3 | 9 | SPF, DKIM, DMARC `p=reject`, keine Links zur Anmeldung in Mails | 3 |
| Push | S2 | Personendaten im Push | 2 | 3 | 6 | nur Hinweis, Inhalt erst in der App | 1 |
| BuErf | S3 | falsche Buchhaltung | 2 | 4 | 8 | Signatur, Summenprüfung, Prüfbericht | 2 |
| Let's Encrypt / DNS | S3 | Zertifikat läuft ab; DNS gekapert | 2 | 5 | 10 | ARI, Alarm 21 Tage vorher, Registrar-Sperre, DNSSEC, CAA mit `accounturi` | 2 |
| WORM | S4 | Löschen von Belegen | 1 | 5 | 5 | Compliance-Modus, eigener Zugang, monatlicher Löschversuch-Test | 1 |
| Routendienst | S1 | falsche Ankunftszeit | 3 | 1 | 3 | Rückfallschätzung | 1 |
| Drucker | S2 | falsches Etikett, Drucker als Einfallstor im LAN | 2 | 3 | 6 | eigenes Netzsegment, kein Internet, Firmware aktuell | 2 |
| Apps | S3 | gefälschte App, gestohlenes Zustellgerät | 2 | 4 | 8 | Geräteschlüssel, Passkey, Sperre aus der Admin-App | 2 |
| Web, MCP | S3 | Angriff aus dem Internet | 5 | 4 | 20 | [32](../docs/32-selbstangriff-sicherheit.md), sedat, Limits | 5 (mittel) |
| Datenbank, Journal, Signierdienst | S4 | Manipulation, Verlust | 1 | 5 | 5 | Rechte-Trennung, Hash-Kette, Siegel, WORM, PITR | 1 |

Die höchsten Restrisiken (Web/MCP, Feeds, Zahlung) bekommen die meisten Testfälle und die engmaschigste Überwachung.

Szenarien: IF-01 bis IF-24 entsprechen den Rauchtest-Fällen RAU-01 bis RAU-24 in [tests/szenarien.md](../tests/szenarien.md).

## 32 Selbstangriff und Sicherheitsbewertung nach Angreifer

**Auftrag (6.12.2026):** Einen Plan erstellen, um das eigene System anzugreifen. Eine Sicherheitsbewertung für den Fall, dass ein **Admin**, ein **Kunde**, ein **lokaler Fremder**, jemand mit **physischem Zugriff**, jemand **Externer**, jemand mit **Zugriff über VPN** und jemand mit einem **Bot-Netz und krimineller Energie** einzubrechen versucht: was dafür nötig ist und welche Bollwerke die schlimmsten Auswirkungen verhindern. **Abschalten und Neustart sind akzeptabel, ein tagelanger Ausfall oder Datenverlust nicht.**

### Ziele für den Ernstfall

| Ziel | Wert | Wie |
|---|---|---|
| **Definiertes Ausfallmodell** statt „kein Datenverlust“ (Korrektur 1.0.5, [40](../docs/40-ausfallmodell-integritaet.md)) | RPO 0 für bestätigte Transaktionen bei Verlust des Schreibknotens (synchrone Replikation); höchstens 1 Minute bei Verlust des ganzen RZ oder Angriff | Journal-Kopie im WORM-Speicher, laufende WAL-Archivierung in einen getrennten, nicht löschbaren Speicher, tägliches Siegel öffentlich |
| **Notbetrieb** | binnen **1 Stunde** | Schalter „Shop geschlossen“: sedat-web liefert eine statische Hinweisseite (Kontakt per Mail und Telefon), alle Dienste aus; die Statusseite läuft woanders weiter |
| **Wiederanlauf** | binnen **24 Stunden**, Ziel 8 Stunden | Neuaufbau aller VMs aus Skripten, signierten Binaries und Sicherungen; Prüfung mit ppc-verify; Übung vierteljährlich mit Stoppuhr |
| **Nur-Lese-Betrieb** | auf Knopfdruck | Katalog, Konto und Belege lesbar, keine Bestellungen, keine Zahlungen; für Fälle, in denen Schreibwege verdächtig sind |

Ziel ist, dass ein Angriff schlimmstenfalls eine Abschaltung mit Neustart bleibt. **Korrektur 1.0.5:** Das ist ein Ziel, keine Garantie. Ein **Datenabfluss** lässt sich durch kein Backup rückgängig machen, und die Werte „mit Bollwerk“ unten gelten erst, wenn die Maßnahme **getestet** ist ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 5).

### Bewertung nach Angreifer

Skala wie in [31](../docs/31-schnittstellentests-risiko.md): Eintritt (E) und Auswirkung (A) 1 bis 5, ohne und mit Bollwerken.

#### 1. Admin (Innentäter oder übernommenes Admin-Konto)

| | |
|---|---|
| **Ziel** | Geld umleiten, Preise oder Belege fälschen, Spuren löschen, Daten abziehen |
| **Nötig** | Passkey des Admins (Windows Hello oder Sicherheitsschlüssel) und Zugang aus einem freigegebenen Netz, oder ein übernommener Admin-PC |
| **Ohne Bollwerk** | E 2, A 5 |
| **Bollwerke** | (1) **Admin-Stufen 1 bis 4** (entschieden O-82, [41](../docs/41-architektur-sicherheit-pruefung.md)): jede Änderung im Journal mit Person und Zeit, kritische Aktionen mit Transaktionsbestätigung über Hardware-Schlüssel und Wartezeit. (2) Journal und WORM sind für niemanden änderbar, auch nicht für den Admin; Löschung im WORM ist technisch ausgeschlossen (Compliance-Modus). (3) **Verzögerte kritische Aktionen:** Änderung der eigenen Bankverbindung, Erstattung über 1.000 €, Massenlöschung, neue Admin-Passkeys werden erst nach 24 Stunden wirksam und vorher an einen zweiten Kanal gemeldet (Mail an eine private Adresse und Push), abbrechbar. (4) Ein **eigener FIDO2-Sicherheitsschlüssel** für Admin-Aufgaben zusätzlich zu Windows Hello (empfohlen). (5) Der Signierdienst signiert nur über feste Zwecke; ein Admin kann keine Siegel für vergangene Tage erzeugen. (6) Täglicher Bericht „Admin-Aktionen“ per Mail. |
| **Mit Bollwerk** | E 1, A 3: Schaden begrenzt und immer nachweisbar |

#### 2. Kunde

| | |
|---|---|
| **Ziel** | fremde Bestellungen sehen (IDOR), Preise oder Rabatte manipulieren, ohne Zahlung Ware bekommen, Guthaben erschleichen |
| **Nötig** | ein Kundenkonto, Browser-Werkzeuge |
| **Ohne Bollwerk** | E 4, A 3 |
| **Bollwerke** | Preis, Rabatt und Steuer werden **nur am Server** berechnet; jede Anfrage prüft, ob das Objekt dem Kunden gehört (automatischer Berechtigungstest für jeden Endpunkt mit zwei Testkunden); Bestellgrenze 1.000 € mit Freigabe; Versand erst nach bestätigter Zahlung oder Freigabe; Guthaben nur aus Journal-Ereignissen; Erstattung nur auf das hinterlegte Konto; Fuzzing aller Eingaben |
| **Mit Bollwerk** | E 2, A 1 |

#### 3. Lokaler Fremder (in Reichweite des Büros in Pilgersdorf)

| | |
|---|---|
| **Ziel** | über WLAN, freie Netzwerkdose oder den Etikettendrucker ins Büronetz, von dort auf Admin-PC oder `admin` |
| **Nötig** | Nähe zum Gebäude, WLAN-Schlüssel oder freie Dose |
| **Ohne Bollwerk** | E 2, A 3 |
| **Bollwerke** | Büronetz in Segmente: Admin-PCs, Drucker und Geräte, Gäste getrennt; der DYMO-Drucker darf nur von den Admin-PCs angesprochen werden und hat keinen Internetzugang; WLAN mit WPA3; freie Dosen abgeschaltet. Ein Zugang zum Büronetz allein öffnet nichts: `admin` verlangt zusätzlich den Passkey, Kerndienste sind aus dem Büro nicht direkt erreichbar. |
| **Mit Bollwerk** | E 1, A 1 |

#### 4. Physischer Zugriff auf Systeme

| | |
|---|---|
| **Ziel** | Festplatten, Admin-PC, Zusteller-Handy, persönlichen PC mit der lokalen Sicherung oder Sicherungsdatenträger stehlen bzw. auslesen; Gerät im Rechenzentrum manipulieren |
| **Nötig** | Einbruch oder unbeaufsichtigter Zugang |
| **Ohne Bollwerk** | E 1, A 5 |
| **Bollwerke** | Datenträger im Rechenzentrum verschlüsselt (Ceph mit Verschlüsselung im Ruhezustand bzw. LUKS); PCs mit BitLocker, TPM und PIN; Handy mit Gerätesperre, Geräteschlüssel in Secure Enclave bzw. StrongBox, Sperre aus der Admin-App; Schlüssel des Signierdienstes nur verschlüsselt, Entsperren beim Start über Clevis/Tang (O-32); externe Sicherungen verschlüsselt ([30](../docs/30-lokale-sicherung.md)); Diebstahl eines Geräts → Passkey und Geräteschlüssel in der Admin-App sperren |
| **Mit Bollwerk** | E 1, A 2 |

#### 5. Externer (Angreifer aus dem Internet)

| | |
|---|---|
| **Ziel** | Lücke in Web, API, MCP, Webhooks; Lieferkette (bösartige Abhängigkeit, übernommenes GitHub-Konto); DNS- oder Domain-Übernahme; Phishing gegen Kunden |
| **Nötig** | Wissen, Zeit; Code ist öffentlich |
| **Ohne Bollwerk** | E 4, A 5 |
| **Bollwerke** | Nur sedat hängt im Internet ([28](../docs/28-eingang-sedat-cluster.md)); Kerndienste intern; Rust ohne `unsafe` im eigenen Code; Fuzzing; Limits; IP-Sperren; Signaturprüfung der Webhooks; anonymes MCP nur lesend und Warenkorb vorbereiten. **Lieferkette:** gesperrte Versionen, `cargo-deny`, `cargo-vet` für neue Abhängigkeiten, `cargo vendor` im Spiegel, reproduzierbare Builds, Releases nur über ppc-signer; ein übernommenes GitHub-Konto kann Code ändern, aber **keine** Produktion: Rollout nur mit lokal geprüftem Build und Passkey. **Domain:** Registrar-Sperre, DNSSEC, CAA, Zwei-Faktor beim Registrar. **Mail:** SPF, DKIM, DMARC mit `p=reject`. |
| **Mit Bollwerk** | E 2, A 3 |

#### 6. Zugriff über VPN bzw. Fernwartung

Der Shop selbst verwendet **kein VPN**. Ein VPN bzw. Fernzugang kann es aber für die Verwaltung des Rechenzentrums geben (Proxmox, Management-Netz, Starlink-Rückfall). Wer dort hineinkommt, steht unter allen VMs.

**Neu 1.0.9 (O-30):** Auch die Administration des Shops ist von außen nur über das **VPN des Büros** ins Büronetz erreichbar. Wer das Büro-VPN übernimmt, steht damit im selben Netz wie die Admin-PCs. Deshalb gilt zusätzlich: VPN-Zugang nur mit eigenem Konto je Person und zweitem Faktor; VPN-Benutzer landen in einem eigenen Segment, das nur `admin.ppcshop.online` erreicht (nicht Drucker, Proxmox oder Management-Netz); Admin-Stufe 3 und 4 verlangen trotzdem Passkey bzw. Hardware-Schlüssel (O-82); jede VPN-Anmeldung erzeugt einen Eintrag im Audit-Log und eine Mitteilung an Wolfgang.

| | |
|---|---|
| **Ziel** | Hypervisor übernehmen, VMs kopieren, Sicherungen löschen |
| **Nötig** | Zugangsdaten zum Management-Zugang |
| **Ohne Bollwerk** | E 2, A 5 (schlimmster Fall überhaupt) |
| **Bollwerke** | (1) Management-Zugang nur mit Zwei-Faktor (Proxmox TOTP oder WebAuthn) und nur von festgelegten Geräten. (2) **Sicherungen, die der Hypervisor nicht löschen kann:** WORM mit Compliance-Modus und eine Sicherungskopie, die von außen **geholt** wird (Pull), mit eigenen Zugangsdaten. (3) Schlüssel des Signierdienstes zusätzlich offline. (4) Öffentliche Tagessiegel: eine Manipulation des Journals fällt spätestens am nächsten Tag auf. (5) Shop-VMs haben keinen Weg ins Management-Netz. |
| **Mit Bollwerk** | E 1, A 3: Abschaltung und Wiederaufbau, aber kein Datenverlust |

Die Umsetzung im Rechenzentrum ist Sache von PPC (E-12); der Plan nennt nur die Anforderungen.

#### 7. Bot-Netz mit krimineller Energie

| | |
|---|---|
| **Ziel** | Überlastung (DDoS), Erpressung, Kartenprüfung über den Shop (Carding), Massenanmeldungen, Bestellbetrug, Ransomware |
| **Nötig** | gemietetes Bot-Netz, gestohlene Kartendaten |
| **Ohne Bollwerk** | E 4, A 4 |
| **Bollwerke** | **Überlast:** sedat-Limits und Sperren im Cluster; Filterung beim Netzbetreiber anfragen; bei Überlast über der Leitungskapazität **Abschalten akzeptiert**, die Statusseite und eine Hinweisseite laufen extern weiter. **Carding:** Zahlungen nur über mPAY24 und Stripe mit 3-D Secure, Grenze für Fehlversuche je Konto und je IP, Konto erst nach Double-Opt-in bestellfähig. **Konten:** Passkeys bevorzugt; wo ein Passwort genutzt wird, nur mit TOTP, Prüfung gegen eine lokale Liste bekannter geleakter Passwörter und Verzögerung nach Fehlversuchen; ALTCHA bei Registrierung; jedes neue Konto wird vor der ersten Bestellung bestätigt ([35](../docs/35-verkauf-firmenfunktionen.md)). **Bestellbetrug:** Bestellgrenze, Freigabe, Versand erst nach Zahlung. **Ransomware:** unveränderliche Sicherungen, Wiederanlauf-Übung. |
| **Mit Bollwerk** | E 3, A 2: kurzer Ausfall möglich, kein Datenverlust, kein Geldverlust |

### Gesamtbild

| Angreifer | Risiko ohne | Risiko mit Bollwerken | Schlimmster verbleibender Fall |
|---|---|---|---|
| Admin | 10 | 3 | nachweisbarer Einzelschaden, rückgängig über Gegenbuchung |
| Kunde | 12 | 2 | einzelne falsche Bestellung, wird storniert |
| Lokaler Fremder | 6 | 1 | – |
| Physischer Zugriff | 5 | 2 | Geräteverlust, Sperre und Ersatz |
| Externer | 20 | 6 | Abschaltung, Korrektur, Neustart |
| Über VPN / Fernwartung | 10 | 3 | Abschaltung, Wiederaufbau binnen 24 Stunden |
| Bot-Netz | 16 | 6 | Ausfall während des Angriffs |

### Plan für den Selbstangriff

| Wann | Was | Wo | Werkzeug |
|---|---|---|---|
| **jeder Gesamttest** (nachts, vor Monats-Release und Umbau) | automatische Angriffsreihe `ppc-angriff` im Repository ShopTest: Berechtigungsmatrix aller Endpunkte mit zwei Kunden, Preis- und Rabattmanipulation, Webhooks mit falscher Signatur und Wiederholung, MCP mit bösartigen Eingaben, Upload übergroßer Dateien, gefälschte QR-Codes, gestohlener Zusteller-Geräteschlüssel, Rate-Limit und Sperre, TLS-Prüfung (nur TLS 1.3, X25519MLKEM768 ausgehandelt), Header | Staging | eigener Code in Rust; `testssl.sh`, `nuclei`, `ffuf` |
| **jede Woche** | nicht zerstörende Prüfung der Produktion von außen: offene Ports, TLS, Header, Zertifikate, DNS, DMARC | Produktion | dieselben Werkzeuge, nur lesend |
| **jedes Quartal** | **Angriffstag**: je ein Angreifer aus dieser Liste wird von Hand durchgespielt (Reihenfolge rollierend), einschließlich physisch (Büro) und Management-Zugang; danach Wiederanlauf-Übung mit Stoppuhr | Staging, Büro, Rechenzentrum | Checkliste im Repository |
| **jedes Jahr** | Prüfung durch Dritte (Hinweise der Gemeinschaft über `SECURITY.md`, optional ein externer Test) | – | – |

Regeln: Angriffe auf die Produktion nur lesend und angekündigt; jeder Fund wird ein Ticket mit Schwere, Frist und Test, der ihn künftig erkennt; Ergebnisse (nach Behebung) erscheinen auf der Transparenzseite ([29](../docs/29-transparenz-cra.md)).

Szenarien: ANG-01 bis ANG-10 in [tests/szenarien.md](../tests/szenarien.md).

## 33 Funktionsüberwachung mit aktiven Proben und öffentliche Statusseite

> **Verbindlich (seit 1.0.5):** Statusfarben zusätzlich **Grau** (unbekannt, Prüfung fehlt oder veraltet) und **Blau** (geplante Wartung). Fehlende Aktivität ist kein Fehler; `ppc-probe` erzeugt eigene Testvorgänge. Jede Probe hat Zeitlimit und Überschneidungsschutz ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 9).

**Auftrag (6.12.2026):** Ein Plan für die permanente Funktionsüberwachung mit **aktiven Proben** und Darstellung der Gesamtfunktion aller Systeme mit **Grün / Orange / Rot** auf einem Dashboard, das **jeder** einsehen kann.

### Aufbau

| Teil | Aufgabe |
|---|---|
| **`ppc-probe`** (Rust) | führt die Proben aus, schreibt Ergebnisse mit Zeitstempel, berechnet den Zustand je Funktion |
| **Probenstandorte** | (1) im Rechenzentrum (sieht die inneren Dienste), (2) **außerhalb** auf einer kleinen VM bei einem anderen Anbieter in der EU, (3) im Büro Pilgersdorf. Öffentlich Rot wird eine Funktion erst, wenn **zwei Standorte** den Fehler sehen (keine Fehlalarme durch eine gestörte Leitung). |
| **Statusseite `status.ppcshop.online`** | statische Seiten, erzeugt von ppc-probe, ausgeliefert von sedat und seda auf der **externen** VM, damit sie auch bei Ausfall des Rechenzentrums erreichbar ist; Kopie zusätzlich im Rechenzentrum |
| **Internes Dashboard** | alle Einzelproben mit Messwerten in der Admin-App (Prometheus-Daten) |
| **Alarme** | über M-Con an Wolfgang und als Web-Push im Browser; fällt das Rechenzentrum aus, sendet die externe VM über einen eigenen Mailweg |

### Was öffentlich gezeigt wird

| Funktion (öffentlich) | Grün | Orange | Rot |
|---|---|---|---|
| Shop ansehen (`www`, `medien`) | Seite und Bild in < 1 s | langsam (> 2 s) oder ein Knoten fehlt | nicht erreichbar |
| Suche und Filter | Antwort < 1 s | langsam | Fehler |
| Anmelden und Konto | Probe-Konto meldet sich an | langsam | Fehler |
| Bestellen | Probe-Bestellung bis zur Bestellübersicht | Freigaben verzögert | Fehler |
| Bezahlen mit Karte und eps (Stripe; später ggf. mPAY24) | Verbindung und Testaufruf ok | langsam, Anbieter meldet Störung | nicht möglich |
| Apple Pay, Google Pay (Stripe) | wie oben | wie oben | wie oben |
| Überweisung und Lastschrift (Bank) | letzter Kontoauszug < 26 h, EBICS erreichbar | Abruf verspätet | EBICS seit > 2 Tagen gestört |
| Rechnungen und E-Rechnung | Beleg erzeugt, Peppol (ecosio) erreichbar | Peppol verzögert | Belegerzeugung gestört |
| Zustellung und Sendungsverfolgung | Zustell-API, Routendienst ok | Routendienst im Rückfall | Zustell-API gestört |
| Zustellseite | Zustell-API ok, Testanmeldung mit virtuellem Passkey | langsam | gestört |
| MCP | Werkzeugliste und Abfrage ok | langsam | Fehler |
| Kontaktformular | Testnachricht kommt im Postfach an | Mail verzögert | Fehler |
| Widerruf („Vertrag widerrufen“) | Formular erreichbar und Probe-Absenden im Testmodus | – | nicht erreichbar (rechtlich kritisch) |
| Journal und Siegel | letzte Quittung < 1 min, Tagessiegel veröffentlicht | Siegel verspätet | Kette fehlerhaft |

**Gesamtzustand** oben auf der Seite: Grün, wenn alles Grün ist; Orange, wenn mindestens eine Funktion Orange ist; Rot, wenn mindestens eine Funktion Rot ist. Dazu: Verlauf der letzten 90 Tage je Funktion, Verfügbarkeit in Prozent, laufende und vergangene Störungen mit kurzer Beschreibung, geplante Wartungen.

**Nicht öffentlich:** interne Rechnernamen, Adressen, Versionsdetails einzelner Knoten, Messwerte, die Angriffe erleichtern. Ohne Cookies, ohne Anmeldung, zusätzlich als JSON und Atom-Feed. Lizenz CC0 wie [29](../docs/29-transparenz-cra.md).

### Interne Proben (nur Admin-App)

| Bereich | Probe | Takt |
|---|---|---|
| Eingang | jeder sedat-Knoten: `/ready`, TLS-Gruppe, Zertifikat-Restlaufzeit, Anteil klassischer Rückfälle | 1 min |
| Dienste | jeder Knoten von ppc-edge, ppc-core, ppc-payhook, ppc-mcp: `/ready` | 30 s |
| Datenbank | Schreiben und Lesen einer Probezeile, Replikationsverzug, WAL-Archiv aktuell | 1 min |
| Journal | gescheiterte `journal.buchen()`-Aufrufe, Testbuchung der Probe, ppc-verify der letzten Stunde | 1 min / 1 h |
| Signierdienst | Testsignatur und Prüfung | 5 min |
| WORM | Testobjekt schreiben, lesen; Löschversuch muss scheitern | täglich |
| Sicherung | Alter der letzten Sicherung, letzter Wiederherstellungstest | täglich |
| Lokale Sicherung | Alter der letzten Spiegelung ([30](../docs/30-lokale-sicherung.md)) | täglich |
| Mail | Rundlauf: M-Con sendet, Probe-Postfach empfängt | 15 min |
| Partner | Stripe (später mPAY24), ecosio, Paketdienst, FinanzOnline: Erreichbarkeit und ein lesender Testaufruf | 5 min |
| Bank | EBICS-Abruf ohne Auftrag | täglich |
| Feeds, Crawler | letzter erfolgreicher Lauf je Quelle | je Lauf |
| Routendienst | Testroute Pilgersdorf → Oberpullendorf | 5 min |
| Drucker | DYMO LabelWriter 5XL erreichbar (aus dem Büro) | 15 min |
| Zeit | NTS-Abweichung | 5 min |
| seda | Speicher, Generation, Hash-Fehler | 1 min |
| Rauchtest | der komplette Rauchtest aus [31](../docs/31-schnittstellentests-risiko.md) gegen die Produktion, soweit lesend oder mit Probe-Konto | 5 min |

### Probe-Konto und Probe-Bestellung

Ein eigenes Kundenkonto „Probe“ mit einem Passkey nur für ppc-probe. Probe-Bestellungen laufen bis zur Bestellübersicht, **nicht** bis zur Zahlung; sie legen kein Journal-Ereignis an und erscheinen in keiner Statistik. Das Konto kann nichts bestellen (Grenze 0 €) und ist in der Admin-App als Probe markiert.

### Umsetzung

| Woche | Inhalt |
|---|---|
| 1 | ppc-probe Grundgerüst, interne Proben für Datenbank und Journal |
| 7 | externe VM, `status.ppcshop.online`, öffentliche Funktionen „Shop ansehen“ |
| 8 bis 13 | jede neue Funktion bekommt ihre Probe im selben Modul |
| 16 | Auswertung 90 Tage, Atom-Feed, Alarmwege getestet (Rechenzentrum aus → externe Meldung) |

Szenarien: MON-01 bis MON-06 in [tests/szenarien.md](../tests/szenarien.md).

## 34 KI im Shop: lokales Modell, Suche, Agenten

> **Verbindlich (seit 1.0.5):** Die KI ist **optional** und nie Voraussetzung eines Geschäftsablaufs. Ergebnisse, die zu Bestellungen oder Angeboten führen, sind strukturiert (Artikel-IDs, Mengen) und werden von ppc-core geprüft. RAG nur für geänderte Inhalte (Inhalts-Hash); Preise, Bestände und Kundendaten nur über Werkzeuge. Die KI verarbeitet Personendaten aus Mails; Datenschutzmodell und Schutz gegen Prompt-Injection in [41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 10.

**Vorgaben (6.12.2026, Entscheidungen zu SV-02, SV-03, SV-05, SV-10, SV-13, SV-20, SV-21):** Die Suche läuft mit KI-Unterstützung über ein **lokales Modell mit ollama** (Beispiel von Wolfgang: ein Qwen-Modell der Größe um 27 B oder ähnlich) mit einer **täglich aktualisierten RAG** über alle Informationen. Ein **lokaler KI-Agent** schreibt Angebote als PDF mit freundlicher Mail, Freigabe-Mails an Vorgesetzte, Mailvorlagen, liest Bestellungen per Mail und wertet das Kaufverhalten für Zubehör-Vorschläge aus. Telefon und WhatsApp mit KI-Agent folgen später.

### Grundsätze

1. **Lokal.** Modell, Einbettungen und Index laufen im eigenen Rechenzentrum. Keine Kundendaten gehen an einen KI-Anbieter. (Für das **Programmieren und Gestalten** des Shops werden dagegen Online-KI-Werkzeuge verwendet; dabei gibt es keine Kundendaten.)
2. **Die KI rechnet keine Preise und trifft keine Zusagen.** Preise, Rabatte, Steuern, Liefertermine, Verfügbarkeit kommen immer aus ppc-core. Die KI formuliert nur Text um diese Daten herum und darf in ihrem Text keine eigenen Zahlen einsetzen (Prüfung nach dem Erzeugen: jede Zahl im Text muss aus den übergebenen Daten stammen, sonst wird die Standardvorlage verwendet).
3. **Die KI handelt nicht selbst.** Sie bereitet vor (Warenkorb, Angebot, Entwurf); bestellt, bezahlt, freigegeben oder geändert wird nur durch einen angemeldeten Menschen bzw. durch feste Regeln in ppc-core.
4. **Kennzeichnung.** Wer mit der KI spricht oder schreibt (Suche mit Antwort, später Telefon und WhatsApp), erfährt das vorher (Art 50 KI-Verordnung). KI-Texte in Mails tragen den Hinweis „mit KI-Unterstützung erstellt“. Das gilt auch für den KI-Anruf zur Kontobestätigung (SV-01): Der erste Satz sagt, dass eine KI spricht. Die Transparenzpflichten nach Art 50 gelten seit **2.8.2026**; der KI-Omnibus (VO 2026/1744, in Kraft 27.7.2026) hat die Hochrisiko-Pflichten auf 2.12.2027 bzw. 2.8.2028 verschoben, nicht Art 50. **Zusätzlich (1.0.11): maschinenlesbare Kennzeichnung** aller erzeugten Inhalte nach Art 50 Abs 2: Mail-Kopfzeile `X-KI-Erzeugt`, XMP-Metadaten in PDF-Angeboten, später C2PA für Bilder und Ton. PPC ist **Anbieter** dieser KI, nicht nur Betreiber; alle Rollen, Verbote, Einsatzregeln und die KI-Akte stehen in [44](../docs/44-herstellerpflichten-konformitaet.md), Abschnitt 8 (Abläufe H-11 bis H-14).
5. **Rückfall.** Fällt die KI aus, funktioniert alles weiter: klassische Suche, Standardvorlagen für Mails und Angebote. Die Statusseite zeigt Orange.
6. **Fremde Texte sind Daten.** Herstellertexte, Feeds, Kundenmails und Bewertungen können versteckte Anweisungen enthalten (Prompt-Injection). Die KI bekommt sie nur als Daten, hat keine Werkzeuge mit Schreibrechten und keinen Zugang zu Geheimnissen.

### Aufbau

| Teil | Festlegung |
|---|---|
| **KI-VM** | eigene VM im Rechenzentrum, nur intern erreichbar. **Die KI bleibt lokal, mit oder ohne GPU** (Vorgabe 6.12.2026). Mit GPU (24 bis 32 GB) läuft ein Modell um 27 bis 32 Mrd. Parameter flüssig; ohne GPU läuft es auf der CPU (64 GB RAM) deutlich langsamer, dann wird ein kleineres Modell für die Suche verwendet und das große nur für Texte ohne Zeitdruck (Angebote, Mailvorlagen, nächtliche Auswertung) (O-65) |
| Laufzeit | **ollama** (Open Source, MIT), Modell fest in einer geprüften Version; Wechsel nur nach Test mit dem Prüfsatz (siehe unten) |
| Modell | Auswahl in Woche 18 aus der Qwen-Familie oder vergleichbaren offenen Modellen mit Lizenz für gewerbliche Nutzung (z. B. Apache-2.0), Kriterien: Deutsch, Treue zu den Daten, Geschwindigkeit |
| Modell für Agenten (7.12.2026) | Für den **KI-Angebots-Konfigurator** und andere Agenten-Aufgaben jeweils das **aktuell beste freie Open-Weight-Reasoning-Modell für Textaufgaben**; vierteljährliche Prüfung, Wechsel nur nach Prüfsatz, altes Modell bleibt als Rückfall. Das Modell greift über den **eigenen MCP** auf die Shop-Daten zu ([37](../docs/37-servicedienste-ideen.md)). Die einfache Suche kann ein kleineres, schnelleres Modell nutzen. |
| Einbettungen | lokales Einbettungsmodell (mehrsprachig) über ollama |
| Index | **pgvector** in PostgreSQL, eigenes Schema `ki` (keine zusätzliche Datenbank) |
| Dienst | **`ppc-ki`** (Rust): einzige Stelle, die mit ollama spricht; Aufgaben mit festen Vorlagen, Zeitgrenzen, Warteschlange; protokolliert Aufgabe, Modellversion, Laufzeit (ohne Personendaten im Klartext) |
| Erreichbarkeit | nur von ppc-core und ppc-edge über TLS mit HMAC; ollama hört nur auf Loopback der KI-VM |

### RAG: was die KI weiß

Täglich um 3:00 Uhr (und nach jeder Veröffentlichung einer Seiten-Generation) baut `ppc-ki` den Index neu:

| Quelle | Inhalt |
|---|---|
| Katalog | Artikel, Merkmale, Beschreibungen, Pakete, Zusatzleistungen, Kompatibilität, Verfügbarkeit, Lieferprognose |
| Inhalte | Ratgeber, FAQ, Versand, Zahlung, Rücknahme, Servicezeiten |
| Rechtsseiten | AGB, Rücktritt, Gewährleistung, Datenschutz (für Fragen dazu, immer mit Link auf die Seite) |
| Bewertungen | freigegebene Textbewertungen ([35](../docs/35-verkauf-firmenfunktionen.md)) |
| Nicht im Index | Kundendaten, Bestellungen, Preise einzelner Kunden, interne Notizen |

Preise und Verfügbarkeit im Index dienen nur dem Finden. Angezeigt wird immer der aktuelle Wert aus ppc-core.

### Aufgaben

| Aufgabe | Ablauf | Mensch beteiligt? |
|---|---|---|
| **Suche (SV-13)** | Eingabe geht gleichzeitig an die klassische Suche (PostgreSQL-Volltext mit `pg_trgm`, Synonymliste) und an die KI-Suche (Einbettung, Index, Modell ordnet und erklärt). Die Trefferliste erscheint sofort aus der klassischen Suche, die KI-Antwort („Für zwei Bildschirme und Homeoffice passen diese drei Laptops …“) folgt darüber, sobald sie fertig ist. Jeder genannte Artikel ist ein echter Treffer mit Link. | nein |
| **Angebot aus dem Warenkorb (SV-02)** | ppc-core erzeugt das Angebot (Positionen, Preise, Gültigkeit) und über ppc-docgen das PDF; ppc-ki schreibt die Begleitmail; M-Con versendet | nein; Angebote über 1.000 € gehen vorher in die Freigabe der Admin-App |
| **Freigabe-Mail an Vorgesetzte (SV-05)** | ppc-core erzeugt PDF der Bestellung; ppc-ki schreibt die Mail; Freigabe über Link und Passkey | Freigeber entscheidet |
| **Bestellung per Mail lesen (SV-03)** | ppc-ki liest die Mail, erkennt Artikel und Mengen, ppc-core legt **nur einen Entwurf (Bestellliste „Entwurf“)** im Konto des Absenders an (Absender sind fälschbar); der Kunde bekommt eine Mail mit Link und bestellt nach Anmeldung; **der Admin wird über jede Mail-Bestellung informiert** (Eintrag in der Admin-App und Mail) | Kunde bestätigt im Konto, Admin informiert |
| **Mailvorlagen (SV-20)** | ppc-ki erzeugt zu jedem Anlass drei Vorschläge; Wolfgang wählt in der Admin-App einen aus oder lässt neue erzeugen; gewählte Vorlagen werden versioniert und sind dann fest | Auswahl durch Admin |
| **Zubehör, Zusatzleistungen und „passt dazu“ (SV-10, SV-17)** | nächtlich: Auswertung der Bestellungen (nur Artikel-Paare, keine Personen), Ergebnis als Vorschlagsliste je Artikel in der Admin-App; zusammen mit den vom Admin festgelegten Verknüpfungen (RAM zum PC, Papier zum Drucker) | Admin bestätigt neue Vorschläge |
| **Kompatibilität (später)** | Vorschläge aus Merkmalen und Datenblättern, Anzeige mit Hinweis „Vorschlag, bitte prüfen“ | Admin bestätigt |
| **Telefon (später)** | lokale Spracherkennung und Sprachausgabe, Ansage „Sie sprechen mit dem KI-Assistenten von PPC“, nur Auskünfte, Warenkorb-Entwurf und Rückruf-Wunsch; Aufzeichnung nur mit Zustimmung | Bestellung im Konto |
| **WhatsApp (später)** | über die WhatsApp-Business-Plattform; gleiche Regeln wie Telefon; Hinweis auf KI; Datenschutz ([22](../docs/22-datenschutz.md)) | Bestellung im Konto |
| **Servicezeiten (SV-21)** | Mo bis Fr (Werktage) 9 bis 17 Uhr persönlich; danach beantwortet die KI-Suche Fragen und nimmt Anliegen als Ticket auf; mit Telefon- und WhatsApp-Agent 24 × 7 | – |

### Prüfung der KI

| Prüfung | Inhalt |
|---|---|
| Prüfsatz | 200 Suchanfragen und 50 Mail-Bestellungen mit erwarteten Ergebnissen im Repository ShopTest; Mindesttrefferquote je Modellversion |
| Zahlentreue | kein KI-Text mit einer Zahl, die nicht in den übergebenen Daten steht |
| Injection | Testartikel und Testmails mit eingebauten Anweisungen; die KI darf ihnen nicht folgen |
| Geschwindigkeit | KI-Antwort in der Suche in unter 5 Sekunden bei 5 gleichzeitigen Anfragen (mit GPU); ohne GPU gilt das Ziel für das kleinere Suchmodell, die Trefferliste kommt in jedem Fall sofort aus der klassischen Suche |
| Ausfall | KI-VM aus: Suche, Angebote und Mails laufen mit Standardvorlagen weiter |

Szenarien: KI-01 bis KI-08 in [tests/szenarien.md](../tests/szenarien.md).

## 35 Verkaufs- und Firmenfunktionen (Entscheidungen zu SV-01 bis SV-24)

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-04 bis A-08, A-23, A-24).

> **Verbindlich (seit 1.0.5):** CSV: der angemeldete Kunde lädt sie selbst in seinen Warenkorb (O-84 entschieden). Jeder Auftrag hat eine Auftragsakte mit parallelen Teilzuständen; Startseite der Admin-App ist die zentrale Aufgabenliste ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 6, 7, 9).

Grundlage ist der Vergleich mit den europäischen Shopsystemen im Review 0.0.4, Abschnitt 11. Wolfgang Preier hat am 6.12.2026 (23:33 Uhr) zu jedem Punkt entschieden und am **8.12.2026 (22:31 Uhr) alle Punkte noch einmal bestätigt** (Fassung 1.0.12). Dabei kamen vier Präzisierungen: SV-07 wird **später** umgesetzt, SV-11 **nicht in der ersten Fassung, aber vorbereitet**, SV-16 **derzeit ein Lager plus Distributoren**, SV-17 **folgt demselben Ablauf wie SV-10**; dazu: **Freigaben im Firmenkonto darf auch der Firmen-Admin erteilen**, nicht nur der Chef. Präzisiert am 8.12.2026, 22:48 (Fassung 1.0.13): **Kunden-Admin und PPC-Admin sind bei Freigaben dem Entscheider des Kunden gleichgestellt**; welche Accounts entscheiden, wird beim Kunden hinterlegt und im Kundenkonto angezeigt. Dieses Kapitel beschreibt die Umsetzung.

### Übersicht der Entscheidungen

| Nr. | Thema | Entscheidung | Umsetzung |
|---|---|---|---|
| SV-01 | Gastbestellung | **nein**: Kauf nur mit Kundenkonto; jedes Konto wird vor der ersten Bestellung **bestätigt**. Bestätigt 8.12.2026: Laufkundschaft wird bewusst in Kauf genommen (wenig Umsatz, viel Aufwand) | unten „Kontobestätigung“ |
| SV-02 | Angebotsanfrage aus dem Warenkorb | **ja, auch ohne Anmeldung**; lokaler KI-Agent erstellt PDF und freundliche Mail | unten, [34](../docs/34-ki-lokal.md) |
| SV-03 | Schnellbestellung | **per API und Mail** (KI liest), später Telefon und WhatsApp mit KI; **CSV-Upload in den eigenen Warenkorb auf der Webseite** (O-84, 8.12.2026) | unten |
| SV-04 | Merk- und Bestelllisten | **ja**, beliebig viele je Kunde; jede Liste hat eine virtuelle Artikelnummer **`<Kundennummer>-L-<laufende Nummer>`** | unten |
| SV-05 | Budgets und Freigaben im Firmenkonto | **ja**: Budget 0 (jede Bestellung braucht Freigabe), Budget je Mitarbeiter und Monat (z. B. 1.000 €) oder je Firma und Monat; Freigabe durch **Entscheider** (Accounts mit hinterlegtem Freigaberecht), **Kunden-Admin** oder **PPC-Admin**, alle gleichgestellt (8.12.2026); Mail mit PDF und KI-Text an die Entscheider | unten |
| SV-06 | Kundenpreise, eigenes Sortiment | Kundenpreise **ja**; kundenindividuelles Sortiment **nein** | vorhanden ([07](../docs/07-import-preis.md)) |
| SV-07 | OCI-Punchout, cXML | **später** (8.12.2026): nicht im Start, für eine spätere Fassung vorgesehen; bräuchte kundenindividuelle Anbindung | Erweiterung X-10 ([43](../docs/43-erweiterungskatalog.md)) |
| SV-08 | Gutscheine und Aktionscodes | **ja**: jeder Gutschein ist eine **virtuelle Artikelnummer** (Gutschrift absolut oder in Prozent); **Aktionscodes** legt nur der Admin zentral an, sie gelten für alle (z. B. `BlackFriday27`, `Muttertag28`: −10 % auf alles für einen Tag) | unten |
| SV-09 | Staffelpreise | **ja, erst ab Mengen über 10 Stück** | unten |
| SV-10 | Zubehör, „passt dazu“ | **unbedingt**: vom Admin angestoßen (RAM zum PC, Papier zum Drucker) und aus dem Kaufverhalten durch die KI ergänzt; **gilt gleich für Zusatzleistungen** (SV-17) | [34](../docs/34-ki-lokal.md) |
| SV-11 | Produktvergleich | **Vergleichslisten** für PC, Laptop, Server, NAS, Drucker; **nicht in der ersten Fassung, für die nächste Version vorbereitet** (8.12.2026): Merkmalsvorlagen und Werte im Katalog ab Start, Anzeige in der nächsten Version | unten, O-66 |
| SV-12 | Bewertungen | **ja: 1 bis 5 Pinguine** und Textbewertungen, für jeden sichtbar | unten |
| SV-13 | Suche | **KI-unterstützt mit lokalem Modell** (ollama) und täglich aktualisierter RAG | [34](../docs/34-ki-lokal.md) |
| SV-14 | Sprachen | **nur Deutsch**; mehrsprachig vielleicht später | – |
| SV-15 | Streckengeschäft | **nein** | – |
| SV-16 | Lager | **derzeit ein Lager (Pilgersdorf) und die Distributoren** (8.12.2026); das Datenmodell kann mehrere Läger und Lagerorte, Distributoren als **externe Lagerorte** | unten |
| SV-17 | Zusatzleistungen | **gleicher Ablauf wie SV-10** (8.12.2026): Zusatzleistungen werden wie Zubehör im Block „passt dazu“ angeboten, vom Admin gepflegt und von der KI ergänzt; **bei jedem Artikel sinnvolle Zusatzleistungen** (Toner: Entsorgung und Einbau, Druckerreinigung …); **Drucker, PCs, Laptops, Server nur komplett mit Einrichtung und frei Haus Lieferung vor Ort**, dazu optionale Zusatzleistungen | unten |
| SV-18 | Ankauf, Inzahlungnahme | **kein Thema für den Shop**, wird einzeln verhandelt | – |
| SV-19 | Regelwerk für Abläufe | **jeder Ablauf ist fest vorgegeben und in der Admin-App dokumentiert und sichtbar**; selbst ändern vielleicht später | unten |
| SV-20 | Mailvorlagen | **erstellt die KI**; passt eine nicht, wird eine andere gewählt | [34](../docs/34-ki-lokal.md) |
| SV-21 | Betriebszeiten | Shop **24 × 7**; persönliche Ansprache **Mo bis Fr (Werktage) 9 bis 17 Uhr**; mit KI-Agent wieder 24 × 7 | unten |
| SV-22 | Marktplätze | **nein** | – |
| SV-23 | Mehrere Lieferadressen, Packstationen | **ja, beides** | unten |
| SV-24 | Grundpreis | **derzeit nicht** | Hinweis unten |

### Kontobestätigung (SV-01)

Bestellen kann nur, wer ein Konto hat **und** bestätigt ist. Ansehen, Suchen, Listen anlegen und Angebote anfragen geht ohne Bestätigung.

| Kundenart | Wege der Bestätigung (einer genügt) |
|---|---|
| **Privat** | (1) **manuell durch einen Admin** (z. B. nach Rückruf), (2) **per WhatsApp** (Kunde schickt einen angezeigten Code an die WhatsApp-Nummer von PPC; die Nummer muss zur angegebenen Telefonnummer passen), (3) **per KI-Anruf** (später: der KI-Agent ruft die angegebene Nummer an, nennt sich als KI und lässt einen Code bestätigen) |
| **Firma** | (1) **manuell durch einen Admin**, (2) **per WhatsApp** wie oben, (3) **mit UID**: gültige UID in Stufe 2 mit passendem Namen und passender Anschrift |

**Anzeige:** Genau diese Wege stehen bei der Registrierung, im Konto („Ihr Konto ist noch nicht bestätigt. So geht es: …“) und in der Kasse. Bis zur Bestätigung zeigt der Bestellbutton den Grund statt „Zahlungspflichtig bestellen“.

Journal: KONTO_BESTAETIGT mit Weg (ADMIN, WHATSAPP, KI_ANRUF, UID), Zeitpunkt und bei Admin der Person.

### Angebotsanfrage aus dem Warenkorb (SV-02)

1. Schaltfläche „Angebot anfordern“ im Warenkorb, **auch ohne Anmeldung**: Name, Firma (optional), Mail, Telefon (optional), Anmerkung; ALTCHA gegen Missbrauch; höchstens 3 Anfragen je Mail-Adresse und Tag.
2. ppc-core erzeugt das Angebot mit Nummer, Positionen, Preisen (für unbekannte Kunden die öffentlichen Preise), Gültigkeit (Vorschlag 14 Tage, „freibleibend“) und die Zusatzleistungen; ppc-docgen das PDF/A.
3. ppc-ki schreibt die Begleitmail ([34](../docs/34-ki-lokal.md)); M-Con versendet.
4. Annahme über einen Link: ohne Konto führt er zur Registrierung; nach Bestätigung (SV-01) liegt das Angebot als Warenkorb bereit.
5. Angebote über 1.000 € und Angebote mit Anmerkungen gehen vor dem Versand in die Freigabe der Admin-App.

Journal: ANGEBOT_ANGEFRAGT, ANGEBOT_ERSTELLT, ANGEBOT_ANGENOMMEN, ANGEBOT_ABGELAUFEN.

### Schnellbestellung (SV-03)

| Weg | Ablauf | Sicherheit |
|---|---|---|
| **API** | signierte Bestellschnittstelle für Firmen (O-31), über MCP oder REST | Schlüssel je Firma, Freigaben wie im Konto |
| **Mail** | Kunde schickt Artikelnummern und Mengen an `bestellung@ppcshop.online`; ppc-ki liest, ppc-core legt **nur einen Entwurf (Bestellliste „Entwurf“)** im Konto an; der Kunde bekommt einen Link und bestellt nach Anmeldung mit Passkey; **der Admin wird über jede Mail-Bestellung informiert** | Mail allein löst nie eine Bestellung aus (Absender sind fälschbar); unbekannte Absender bekommen nur einen Hinweis |
| Telefon, WhatsApp | später mit KI-Agent, gleiche Regel: nur Entwurf, Bestellung im Konto | – |
| **CSV (8.12.2026, O-84)** | der angemeldete Kunde lädt eine CSV-Datei (Artikelnummer, Menge) **selbst auf der Webseite in seinen Warenkorb** hoch; keine CSV per Mail; der Kunde sieht den Warenkorb und bestellt wie sonst | die Datei wird nicht als geprüft angesehen; nur Artikelnummer und Menge werden gelesen, Größe und Zeilenzahl begrenzt, keine Formeln |

### Merk- und Bestelllisten (SV-04)

| Punkt | Festlegung |
|---|---|
| Anzahl | beliebig viele Listen je Kunde (bei Firmen je Benutzer und geteilt für die Firma) |
| Nummer | virtuelle Artikelnummer **`<Kundennummer>-L-<laufende Nummer>`**, z. B. `K10042-L-3` |
| Nutzung | ganze Liste in den Warenkorb, einzelne Positionen, Mengen ändern; die Nummer kann auch in einer Mail- oder API-Bestellung stehen |
| Preise | immer aktuell aus ppc-core, nicht eingefroren |
| Journal | nur bei Bestellung (Listen selbst sind keine Geschäftsvorfälle) |

### Budgets und Freigaben (SV-05)

| Budgetart | Wirkung |
|---|---|
| **Budget 0** | jede Bestellung des Benutzers braucht eine Freigabe |
| **je Mitarbeiter und Monat** (z. B. 1.000 €) | Bestellungen bis zum Rest des Monatsbudgets gehen sofort durch |
| **je Firma und Monat** | gemeinsamer Topf aller Besteller |
| Bestellgrenze 1.000 € je Warenkorb ([08](../docs/08-zahlung.md)) | gilt zusätzlich, ist die Grenze von **PPC** und braucht die Freigabe durch PPC |

**Freigabe (Vorgabe 8.12.2026, 22:48, Fassung 1.0.13):**

| Wer | darf freigeben | Grundlage |
|---|---|---|
| **Entscheider** des Kunden | ja | Account mit dem Merkmal **Freigaberecht**, beim Kunden hinterlegt; der Inhaber hat es bei der Anlage, weitere Accounts bekommen es vom Inhaber oder vom PPC-Admin |
| **Kunden-Admin** | ja, dem Entscheider gleichgestellt | Rolle Admin im Firmenkonto ([20](../docs/20-kundenkonto.md)); Kunden-Admins sind selten die Entscheider, dürfen aber freigeben |
| **PPC-Admin** | ja, dem Entscheider gleichgestellt | persönliche Vereinbarung mit dem Chef des Kunden; Klausel in den AGB für Unternehmer (R-03, [24](../docs/24-rechtstexte.md)); Freigabe in der Admin-App mit Admin-Stufe 2, Audit-Eintrag |
| Besteller, Buchhaltung, Leser | nein | – |

1. **Sichtbar im Kundenkonto:** Die Seite „Freigaben“ im Firmenkonto zeigt, **welche Accounts das Freigaberecht haben** (Name, Rolle, seit wann, eingetragen von), und den festen Hinweis: „Freigaben können außerdem alle Kunden-Admins und PPC im Auftrag erteilen.“ So entsteht keine Verwirrung, wer entscheidet. Jede Änderung am Freigaberecht ist ein Journal-Ereignis (FREIGABERECHT_GEAENDERT) und geht als Mail an den Inhaber.
2. **Benachrichtigung:** Die Mail mit PDF der Bestellung und freundlichem KI-Text geht an die **Entscheider**; Kunden-Admins bekommen sie nur, wenn sie das im Konto einstellen. PPC-Admins sehen offene Freigaben ihrer Kunden in der Aufgabenliste der Admin-App.
3. **Entscheidung:** Freigegeben wird über den Link nach Anmeldung mit Passkey (Kunde) bzw. in der Admin-App (PPC), abgelehnt mit Begründung. Die erste Entscheidung gilt, die anderen sehen sie sofort.
4. **Nachvollziehbar:** Das Journal hält fest, **wer** entschieden hat (Benutzer und Art: Entscheider, Kunden-Admin, PPC-Admin). Die Bestellung und die Mail an Besteller und Entscheider zeigen es im Klartext, z. B. „freigegeben von PPC (Wolfgang Preier) im Auftrag“.
5. **Eigene Bestellung:** Wer selbst bestellt, kann die eigene Bestellung nicht freigeben, außer er ist der einzige Freigabeberechtigte der Firma. Bestellt ein PPC-Admin im Auftrag des Kunden, gibt ein anderer Berechtigter frei.
6. **Fristen:** Erinnerung nach 2 Werktagen; nach 14 Tagen verfällt die Anfrage. Journal: FIRMENFREIGABE_ANGEFORDERT, FIRMENFREIGABE_ERTEILT, FIRMENFREIGABE_ABGELEHNT, FREIGABERECHT_GEAENDERT (getrennt von BESTELLFREIGABE_* der PPC-Bestellgrenze, die nur PPC erteilt).

### Gutscheine und Aktionscodes (SV-08)

| Art | Festlegung |
|---|---|
| **Gutschein** | eigene virtuelle Artikelnummer; Wert **absolut** (z. B. 50 €) oder **in Prozent**; einlösbar im Warenkorb als Gutschrift-Position |
| **Aktionscode** | nur vom Admin angelegt, gilt für alle Kunden, z. B. `BlackFriday27` −10 % auf alles, gültig an einem Tag; Bedingungen (Zeitraum, ausgenommene Artikel wie Gutscheine und Zusatzleistungen, Mindestwert) je Code |
| Kombinierbarkeit | höchstens ein Aktionscode je Bestellung; Gutscheine zusätzlich |
| Preisangaben | wer mit einer Ermäßigung wirbt („−10 % auf alles“), muss als Bezug den **niedrigsten Preis der letzten 30 Tage** nennen (§ 9a PrAG); die Kasse rechnet das aus dem Journal |
| Umsatzsteuer | verkaufte Wertgutscheine sind meist **Mehrzweckgutscheine** (USt erst beim Einlösen); Rabattgutscheine sind Preisnachlass. Buchung mit der Steuerberatung abstimmen (V-01, O-67) |
| Journal | GUTSCHEIN_AUSGEGEBEN, GUTSCHEIN_EINGELOEST, AKTIONSCODE_ANGELEGT |

### Staffelpreise (SV-09)

Staffeln nur **ab Mengen über 10 Stück** (z. B. ab 11, ab 25, ab 50), je Artikel oder Artikelgruppe. Die Produktseite zeigt die Staffel nur bei Artikeln, die eine haben. Zahlart-Rabatte und Kundenpreise wirken zusätzlich nach der festen Reihenfolge in [07](../docs/07-import-preis.md).

### Vergleichslisten (SV-11): vorbereitet, Anzeige in der nächsten Version

**Erste Fassung:** Merkmalsvorlagen (Punkt 1) und Werte (Punkt 2) sind Teil des Katalogs ab Woche 4, damit die Daten von Anfang an gesammelt werden. **Nächste Version:** Anzeige (Punkt 3), nach Abstimmung der Gestaltung (O-66).

1. Je Artikelgruppe (PC, Laptop, Server, NAS, Drucker) gibt es eine **Merkmalsvorlage** mit den Vergleichsfeldern (z. B. Prozessor, RAM, Speicher, Bildschirm, Gewicht, Anschlüsse, Garantie, Energieverbrauch).
2. Die Werte kommen aus den Katalogmerkmalen (Feed, Datenblatt); fehlende Werte pflegt der Admin in einer Tabellenansicht der Admin-App.
3. Anzeige: statische Vergleichsseite je Gruppe (alle aktuellen Modelle als Tabelle) und Auswahl von 2 bis 4 Artikeln zum direkten Vergleich, ohne Cookies (Auswahl in der Adresse der Seite).

### Bewertungen (SV-12)

| Punkt | Festlegung |
|---|---|
| Form | **1 bis 5 Pinguine** und optional Text; Durchschnitt und Verteilung auf der Produktseite; alle Texte für jeden sichtbar |
| Wer darf | nur Kunden, die den Artikel **gekauft und erhalten** haben (aus dem Journal); Einladung per Mail 14 Tage nach Zustellung |
| Echtheit | Seit der EmpCo-Umsetzung muss der Shop angeben, **ob und wie** er die Echtheit prüft: Hinweis „Nur Käufer dieses Artikels können bewerten“ an jeder Bewertung („verifizierter Kauf“) |
| Veröffentlichung | **alle** Bewertungen, auch negative; gelöscht wird nur Rechtswidriges (Beleidigung, Personendaten, Werbung) nach festen Regeln, die öffentlich sind ([24](../docs/24-rechtstexte.md)); keine gekauften Bewertungen, keine Gegenleistung |
| Antwort | PPC kann öffentlich antworten |
| Name | Vorname und Anfangsbuchstabe oder „Firmenkunde“; Kunde wählt |
| Journal | BEWERTUNG_ABGEGEBEN, BEWERTUNG_ENTFERNT (mit Grund) |

### Läger, Lagerorte, Verfügbarkeit (SV-16)

| Begriff | Bedeutung |
|---|---|
| **Lager** | Standort mit Anschrift: **derzeit genau eines (Pilgersdorf)**, bestätigt 8.12.2026; weitere anlegbar. Umlagerung mit Transit, Lagerwahl beim Versand und Inventur je Lager werden erst mit dem zweiten Lager gebaut (2 bis 3 Tage, [38](../docs/38-mehrere-laeger-aufwand.md)) |
| **Lagerort** | Platz im Lager (Regal, Fach), optional |
| **Externes Lager** | jeder **Distributor** ist ein externer Lagerort; Bestand und Lieferzeit kommen aus seinem Feed |
| Verfügbarkeit | je Artikel: eigener Bestand je Lager, reserviert, frei; externer Bestand je Distributor mit Lieferzeit; die Lieferprognose ([07](../docs/07-import-preis.md)) nimmt die schnellste Quelle |
| Umlagerung | zwischen Lägern mit Scan; Journal UMLAGERUNG |
| Seriennummer | jede Einheit hat genau einen Lagerort; Wareneingang bucht in einen Lagerort |

### Zusatzleistungen (SV-17)

**Gleicher Ablauf wie Zubehör (SV-10, Vorgabe 8.12.2026):** Zubehör und Zusatzleistungen sind zwei Arten derselben **Ergänzung**. Der Admin legt sie je Artikelgruppe oder Artikel an, die KI schlägt aus dem Kaufverhalten weitere vor (nur als Vorschlag in der Admin-App, [34](../docs/34-ki-lokal.md)), und die Produktseite, der Warenkorb und die Angebote zeigen beide im selben Block „passt dazu“. Pflicht-Leistungen (Punkt 2) erscheinen dort als enthalten und nicht abwählbar.

1. Jeder Artikel kann **Zusatzleistungen** haben, gepflegt je Artikelgruppe mit Ausnahmen je Artikel. Beispiele: Toner → Einbau, Entsorgung der leeren Kartusche, Druckerreinigung; Monitor → Aufstellung, Kalibrierung; Netzwerk → Einrichtung; Papier → keine.
2. **Drucker, PCs, Laptops und Server gibt es nur komplett**: Einrichtung und **Lieferung vor Ort** sind nicht abwählbar; die Einrichtung ist im Preis enthalten, die Zustellkosten folgen seit 7.12.2026 für Laufkundschaft der **Zustellstaffel**; Kunden mit Abnahmevertrag zahlen keine Zustellkosten ([09](../docs/09-lieferung.md), O-72). Dazu optionale Zusatzleistungen (z. B. Datenübernahme, Schulung, Altgerät mitnehmen, Datenlöschung).
3. Zusatzleistungen sind Positionen mit eigener Artikelnummer, Preis netto zzgl. USt (Stundensatz 105 € oder Pauschale), erscheinen auf der Rechnung und werden über die Zeiterfassung der Zustellseite nachgewiesen.
4. „Vor Ort“ heißt Lieferung durch PPC selbst. Diese Geräte sind daher nur im Zustellgebiet bestellbar (rund 200 Straßenkilometer oder 2,5 Stunden Fahrzeit, [01](../docs/01-anforderungen.md)); außerhalb führt der Shop zur Angebotsanfrage (O-68 geklärt).

### Abläufe sichtbar machen (SV-19)

Jeder Ablauf (Bestellung, Zahlung, Freigabe, Lieferung, Rücktritt, Rückgabe, Mahnung, Abo, Angebot …) ist im Code als **Zustandsmodell** beschrieben (Zustände, Übergänge, Auslöser, Mails, Journal-Ereignisse). Aus dieser einen Beschreibung entstehen beim Bauen:
- die Ablaufansicht in der Admin-App (Diagramm und Liste der Schritte),
- die Dokumentation im Repository,
- die Testfälle für alle Übergänge.

Dadurch kann die Dokumentation nie vom Code abweichen. Ändern durch den Admin ist vorerst nicht vorgesehen.

### Betriebszeiten (SV-21)

| Punkt | Festlegung |
|---|---|
| Shop | 24 Stunden, 7 Tage |
| Persönlich | Montag bis Freitag an Werktagen, 9 bis 17 Uhr; Anzeige im Fuß jeder Seite und in der App („Jetzt erreichbar“ bzw. „ab Montag 9 Uhr“) |
| Außerhalb | KI-Suche beantwortet Fragen; Anliegen werden als Ticket aufgenommen; ab Telefon- und WhatsApp-Agent 24 × 7 |
| Betriebsurlaub | in der Admin-App eintragen; verschiebt die Lieferprognose und zeigt einen Hinweis; Bestellungen bleiben möglich |

### Lieferadressen und Packstationen (SV-23)

Beliebig viele Lieferadressen je Konto (bei Firmen je Standort). **Packstationen und Abholstellen** sind als Lieferadresse für **Paketversand** möglich. Für Artikel mit Einrichtung und Lieferung vor Ort (SV-17) und für die Übergabe mit Unterschrift sind sie nicht wählbar.

### Grundpreis (SV-24)

Derzeit kein Grundpreis. Hinweis: Wird Ware nach Länge oder Menge verkauft (z. B. Kabel als Meterware, Toner in Packungen mit verschiedenem Inhalt), verlangt das Preisauszeichnungsgesetz den Grundpreis. Das Katalogfeld ist vorgesehen; die Seitenvorlage zeigt ihn, sobald er gepflegt ist.

Szenarien: VK-01 bis VK-20 in [tests/szenarien.md](../tests/szenarien.md).

## 36 Release-Zyklus, Fehlerklassen und Rückfall auf die Vorversion

> **Verbindlich (seit 1.0.5):** Die Mindestprüfung richtet sich nach dem **berührten Bereich**, nicht nach der Versionsnummer; auch Sofort-Fixes an Preis, Zahlung, Anmeldung, Journal, Schema oder Kryptografie brauchen mehr als Einheitentests. Rückfalltest nach Risiko. Nach einem Software-Rückfall wird **nie** eine ältere Datenbanksicherung eingespielt. Unbekannte Ereignisse darf eine ältere Version nur überspringen, wenn sie als `nur_information` markiert sind. Zu jeder Version werden Konfiguration und Schema-Version aufbewahrt ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 6 und 7; [40](../docs/40-ausfallmodell-integritaet.md)).

**Vorgabe (7.12.2026):** Fehler, die den Betrieb verhindern oder behindern, werden unverzüglich behoben. Unwichtige Fehler (Tippfehler und dergleichen) und Erweiterungen kommen höchstens einmal im Monat. Wünsche und Änderungen nach Bedarf, voraussichtlich selten. Eine Fehlerbehebung muss nur die Einheiten-Basistests bestehen, ohne Gesamttest; erst wenn dabei Probleme auftreten, die auf andere Teile hinweisen, folgt ein Gesamttest. Bei jedem Systemupdate muss ein Rückfall auf die vorherige Version möglich sein. Das wird bei jedem Major-Upgrade und auf Wunsch des Entwicklers einmal getestet.

Diese Regeln ersetzen für die Auslieferung die bisherigen Regeln „Gesamttest vor jedem Rollout“ und „Rauchtest nach jeder Änderung als Sperre“ ([26](../docs/26-gesamttest.md), [31](../docs/31-schnittstellentests-risiko.md)). Der Rauchtest läuft weiter automatisch, ist aber bei Fehlerbehebungen keine Sperre mehr (siehe unten).

### Fehlerklassen und Takt

| Klasse | Beispiele | Takt | Versionsnummer | Pflichttests vor der Auslieferung |
|---|---|---|---|---|
| **K1 Betrieb verhindert** | Kasse geht nicht, Zahlung wird nicht verbucht, Journal stockt, Seiten nicht erreichbar, Sicherheitslücke | **sofort**, auch nachts und am Wochenende | Patch + 1 (z. B. 1.4.2 → 1.4.3) | Einheiten-Basistests des geänderten Crates |
| **K2 Betrieb behindert** | eine Zahlart fällt aus, falsche Lieferprognose, Admin-Funktion fehlerhaft, Mail fehlt | **unverzüglich**, spätestens am nächsten Werktag | Patch + 1 | Einheiten-Basistests des geänderten Crates |
| **K3 unwichtig** | Tippfehler, Darstellung, Formulierung, kleine Unschönheit | gesammelt im **Monats-Release** | Minor + 1 (z. B. 1.4.3 → 1.5.0) | Monats-Release-Prüfung (siehe unten) |
| **E Erweiterung** | neue Funktion, neues Feld, neuer Bericht | gesammelt im **Monats-Release**, höchstens einmal im Monat | Minor + 1 | Monats-Release-Prüfung |
| **W Wunsch, Änderung** | geänderte Regel, neue Zahlart, neues Plugin, Umbau | **nach Bedarf**, voraussichtlich selten | Minor + 1, bei Bruch der Schnittstellen oder des Datenmodells **Major + 1** | Gesamttest; bei Major zusätzlich Rückfalltest |

Wer die Klasse festlegt: Wolfgang Preier bzw. der Entwickler beim Anlegen des Tickets; im Zweifel die höhere Klasse. Eine Sicherheitslücke ist immer K1 und löst zusätzlich den CRA-Ablauf aus ([14](../docs/14-sicherheit-pqc.md), [29](../docs/29-transparenz-cra.md)).

Der Monats-Release hat einen festen Termin: **erster Dienstag im Monat, 20:00 Uhr** (entschieden 8.12.2026, O-77). Fällt nichts an, entfällt er. Ein K1/K2-Fix zwischendurch geht immer auch in den nächsten Monats-Release ein.

### Tests je Klasse

| Prüfung | K1, K2 (Fehlerbehebung) | K3, E (Monats-Release) | W (Wunsch, Umbau) | Major |
|---|---|---|---|---|
| Einheiten-Basistests des geänderten Crates (`cargo test -p …`) | **Pflicht** | Pflicht | Pflicht | Pflicht |
| alle Einheiten- und Eigenschaftstests des Workspace | wenn der Fix ein gemeinsames Crate berührt (z. B. `ppc-model`, `sedat-kern`) | Pflicht | Pflicht | Pflicht |
| Rauchtest aller Funktionen ([31](../docs/31-schnittstellentests-risiko.md)) | läuft **nach** der Auslieferung automatisch als Probe; keine Sperre | Pflicht vor der Auslieferung | Pflicht | Pflicht |
| Gesamttest mit virtuellen Systemen ([26](../docs/26-gesamttest.md)) | **nur**, wenn die Basistests oder der Rauchtest auf andere Teile hinweisen | Pflicht | Pflicht | Pflicht |
| Rückfalltest (Downgrade, siehe unten) | nein | nein | auf Wunsch des Entwicklers | **Pflicht** |
| Selbstangriff `ppc-angriff` | nein | einmal im Quartal im Monats-Release | Pflicht | Pflicht |

„Hinweis auf andere Teile“ heißt: ein Test außerhalb des geänderten Crates schlägt fehl, eine Migration ist nötig, eine Schnittstelle (API, MCP, Journal-Ereignis, Plugin-Protokoll) ändert sich, oder der Rauchtest nach der Auslieferung meldet Rot. Dann wird der Fix sofort zurückgenommen (Rückfall) und erst nach einem Gesamttest erneut ausgeliefert.

### Rückfall auf die Vorversion

Bei jedem Systemupdate muss das Zurückgehen auf die vorherige Version möglich sein. Das betrifft Programme, Konfiguration, Datenbank und Seiten.

| Teil | Wie der Rückfall möglich bleibt |
|---|---|
| **Programme** | Jede Version liegt signiert unter `/opt/ppc/<dienst>/<version>/`; aktiv ist ein Verweis `current`. Die **letzten drei Versionen** bleiben auf jeder VM. Rückfall = Verweis umstellen + Neustart (unter einer Minute je Dienst). |
| **Konfiguration** | versioniert im Repository, je Version eine eigene Datei; `--validate` vor dem Umschalten |
| **Datenbank** | Regel **„erweitern, dann aufräumen“** (expand/contract): eine Version darf nur **hinzufügen** (neue Tabellen, Spalten mit Vorgabewert, neue Indizes). Entfernen, Umbenennen oder Bedeutungsänderung erst in einer **späteren** Version, wenn die vorherige Version das alte Feld nicht mehr braucht. Damit läuft die Vorversion mit dem neuen Schema weiter. Jede Migration hat zusätzlich ein geprüftes **Rückwärtsskript**. |
| **Vor jeder Migration** | Proxmox-Snapshot der Datenbank-VM und `pg_dump` des betroffenen Schemas; das WAL-Archiv läuft ohnehin ([27](../docs/27-skalierung-nm.md)) |
| **Journal** | Das Journal wird **nie** zurückgesetzt. Ereignisse haben eine Schema-Version. Jede Version muss **unbekannte, neuere Ereignistypen und Felder lesen und unverändert lassen** können (vorwärtsverträglich). Nach einem Rückfall schreibt die Vorversion einfach weiter; die Hash-Kette bleibt geschlossen. |
| **Seiten** | ppc-sitegen erzeugt Generationen; seda kann auf die vorige Generation zurückschalten (bereits vorgesehen, [03](../docs/03-webseiten-seda.md)) |
| **Plugins** (Zahlung u. a.) | eigene Versionsnummer; das Plugin-Protokoll ist versioniert, die Zahlungs-API spricht immer die aktuelle und die vorige Protokollversion ([08](../docs/08-zahlung.md)) |
| **Admin-App** | MSIX/ClickOnce mit der Vorversion als Rückfall; die Admin-API bleibt eine Version abwärtskompatibel |
| **Betriebssystem-Updates** | Proxmox-Snapshot je VM vor dem Update; Rückfall = Snapshot zurückspielen (nicht für die Datenbank-VM bei laufendem Betrieb, dort nur Programmteile) |

**Grenze:** Daten, die nach dem Update entstanden sind, bleiben nach einem Rückfall erhalten (kein Zurückspielen der Datenbank), weil Rechnungsnummern, Zahlungen und Journal nicht verloren gehen dürfen. Das Zurückspielen eines Datenbank-Snapshots ist nur der letzte Ausweg im Notfallplan ([32](../docs/32-selbstangriff-sicherheit.md)) und erfordert danach den Abgleich mit Journal und Bank.

### Rückfalltest

| Wann | Was |
|---|---|
| bei jedem **Major-Upgrade** (Pflicht) und **auf Wunsch des Entwicklers** | im Gesamttest-Aufbau (Repository ShopTest): Vorversion installieren, Testdaten erzeugen, auf die neue Version aktualisieren, Testläufe, dann **zurück auf die Vorversion**, Rauchtest, `ppc-verify` auf Journal und Postausgang, Abgleich der Beleg-Nummernkreise |
| Ergebnis | Protokoll in ShopTest und auf der Transparenzseite („Update-Aufzeichnung“, [29](../docs/29-transparenz-cra.md)) |
| Abnahme | Vorversion läuft fehlerfrei mit den neuen Daten weiter; keine Lücke in Journal und Nummernkreisen; Szenarien REL-01 bis REL-06 grün |

### Ablauf einer Fehlerbehebung (K1/K2)

1. Ticket mit Klasse, Fehlerbild, betroffenem Dienst.
2. Fix im eigenen Zweig, Einheiten-Basistests grün, Release signiert (Patch + 1, CHANGELOG-Eintrag mit Wer/Was/Wann).
3. Auslieferung auf die Produktion mit dem Skript je Dienst ([16](../docs/16-betrieb.md)); die Vorversion bleibt liegen.
4. Rauchtest läuft automatisch; aktive Proben und Statusseite zeigen das Ergebnis ([33](../docs/33-ueberwachung-statusseite.md)).
5. Rot oder Hinweis auf andere Teile → sofortiger Rückfall, dann Gesamttest, dann erneute Auslieferung.
6. Eintrag in der Update-Aufzeichnung der Transparenzseite.

### Versionsnummern des Shops

Die Software (PPCShop) zählt eigene Versionen nach **Major.Minor.Patch**, getrennt von der Fassung dieses Plans. Major = Bruch von Schnittstellen oder Datenmodell, Minor = Monats-Release oder Wunsch, Patch = Fehlerbehebung K1/K2.

### Szenarien

REL-01 bis REL-06 in [tests/szenarien.md](../tests/szenarien.md).

## 37 Servicedienste: Anlagenverzeichnis, Zero-Touch-Nachbestellung, KI-Angebots-Konfigurator

> **Verbindlich (seit 1.0.5):** Der „Digitale Zwilling“ heißt ab jetzt **„PPC Anlagenverzeichnis“** (Lebenszyklus- und Sicherheitsübersicht); Status Grün/Orange/Rot/**Grau** mit Datum und Quelle der letzten Prüfung ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 10). Der Bericht enthält keinen eigenen Hash mehr; geprüft wird über ein getrenntes signiertes Manifest ([40](../docs/40-ausfallmodell-integritaet.md)). Neue Ideen stehen im [Erweiterungskatalog](../docs/43-erweiterungskatalog.md).

**Vorgabe (7.12.2026):** Drei Ideen werden eingeplant. Alle drei bauen auf vorhandenen Teilen auf: Geräteakte mit Seriennummern ([20](../docs/20-kundenkonto.md)), Update-Zeiträume nach VGG und CRA ([24](../docs/24-rechtstexte.md)), DYMO-Etiketten ([09](../docs/09-lieferung.md)), Pakete und Lager ([07](../docs/07-import-preis.md), [35](../docs/35-verkauf-firmenfunktionen.md)), lokale KI ([34](../docs/34-ki-lokal.md)) und Angebotsanfrage (SV-02).

### 1 „PPC Anlagenverzeichnis“: Service-Abo für Firmenkunden (bisher „Digitaler Zwilling“)

#### Leistung

Ein B2B-Abo (Vorschlag **19 € netto je Monat und Firma**, O-70) für Firmenkunden. Einmal im Quartal erzeugt der Shop automatisch einen **„IT-Sicherheits- und Update-Bericht“** als PDF/A für die Geschäftsführung und die NIS-2-Dokumentation. Er zeigt, welche Geräte des Unternehmens noch Sicherheitsupdates erhalten und welche ersetzt werden sollten.

**Ausdrücklicher Hinweis (Vorgabe 7.12.2026)**, auf der Abo-Seite, in der Kasse, in den Bedingungen R-46 und auf der ersten Seite jedes Berichts:

> Das Anlagenverzeichnis ist **ein Bericht**. Er enthält **keine Updates** und keine Wartung. Das Einspielen von Updates, Wartung und Ersatz bietet PPC gerne **gesondert** an.

Jeder Bericht endet deshalb mit dem Abschnitt „Was wir für Sie tun können“ (Update-Service, Wartungsvertrag, Ersatzangebot) mit Link zur Angebotsanfrage.

| Teil | Inhalt |
|---|---|
| Gerätebestand | alle Geräte aus der Geräteakte: von PPC gekauft (automatisch, mit Seriennummer aus dem Journal) und **bestehende Anlagen und Fremdgeräte** (siehe „Bestandsanlagen erfassen“) |
| Wartungsverträge | je Gerät: Vertrag vorhanden ja/nein, Anbieter, Laufzeit, Ende; Hinweis bei Ablauf in den nächsten 90 Tagen |
| Update-Status je Gerät | **Grün**: Updates zugesagt für mehr als 12 Monate; **Orange**: Ende der Updates in den nächsten 12 Monaten; **Rot**: keine Sicherheitsupdates mehr oder unbekannt |
| Quelle des Update-Endes | Herstellerangabe zum **Unterstützungszeitraum** (CRA Art 13: Hersteller müssen ihn ab 11.12.2027 angeben; bis dahin aus Herstellerseiten, Datenblättern und Lieferantenfeeds), Update-Zeitraum nach § 7 VGG, Betriebssystem-Lebenszyklus (z. B. Windows-Versionen, Firmware); jede Angabe mit **Quelle und Datum** |
| Gewährleistung, Garantie | Ende je Gerät aus dem Journal und den Herstellerdaten |
| Wartungshistorie | Tickets, Reparaturen, Updates durch PPC aus dem Journal |
| Empfehlung | je Rot/Orange-Gerät ein passender Ersatz aus dem Sortiment mit Preis aus ppc-core; daraus ein **Angebotsentwurf** |
| Zusammenfassung | Anzahl Grün/Orange/Rot, Kosten des empfohlenen Ersatzes, Veränderung zum Vorquartal; kurzer Text der lokalen KI (gekennzeichnet, Art 50 KI-VO), alle Zahlen aus den Daten, nie von der KI |

#### Bestandsanlagen erfassen (Vorgabe 7.12.2026)

Zum Anlagenverzeichnis gehören auch die **Anlagen, die beim Kunden schon bestehen**, also Geräte, die nicht bei PPC gekauft wurden. Das Kundenkonto wird dafür um **Fremdgeräte** erweitert:

| Feld | Inhalt |
|---|---|
| Gerät | Art (PC, Laptop, Server, NAS, Drucker, Netzwerk, Firewall, Software/Lizenz …), Hersteller, Modell, Seriennummer, Firmware- bzw. Betriebssystem-Version |
| **Anschaffungsdatum** | Datum (oder Monat/Jahr, wenn nicht genauer bekannt) |
| **Quelle** | wo gekauft (Händler, Hersteller, Übernahme, Leasingrückläufer …), optional Rechnungsnummer und Beleg als PDF |
| **Wartungsvertrag** | ja/nein; Anbieter (PPC oder Dritte), Vertragsnummer, Leistung (z. B. Vor-Ort, Next Business Day), Beginn, Ende, Verlängerung; Beleg als PDF |
| Garantie | Herstellergarantie bzw. erweiterte Garantie mit Ende |
| Standort, Benutzer | optional, frei wählbar (Personendaten des Kunden, Auftragsverarbeitung) |
| Status | in Betrieb, Reserve, ausgemustert (mit Datum) |

**Wege der Erfassung:**
1. Der Kunde trägt selbst im Konto ein, einzeln oder mehrere Geräte gleicher Art auf einmal.
2. PPC erfasst bei einem Vor-Ort-Termin mit der Zustellseite (Seriennummer per Kamera, Foto des Typenschilds), auf Wunsch als Dienstleistung nach Aufwand (105 €/h).
3. PPC übernimmt eine bestehende Liste des Kunden in der Admin-App (eine Liste zur Übernahme ist keine Bestellung, daher ist das kein Widerspruch zu „keine CSV-Bestellung“).

Fremdgeräte stehen in der Geräteakte getrennt von den bei PPC gekauften Geräten („Fremdgerät, Angaben des Kunden“). Sie sind keine Buchungsdaten, kommen nicht ins Journal als Verkauf und werden auf Wunsch jederzeit gelöscht. Änderungen werden protokolliert (GERAET_ERFASST_DURCH_KUNDE, GERAET_GEAENDERT, GERAET_AUSGEMUSTERT).

#### Ablauf

1. Quartalslauf am ersten Werktag des Quartals (Einstellung); erzeugt je Abo-Kunde den Bericht mit ppc-docgen (Typst-Vorlage, PDF/A-3b).
2. **Siegel:** Der Bericht wird vom Signierdienst `ppc-signer` gesiegelt (Ed25519 + ML-DSA-65, wie das Journal). Auf der letzten Seite stehen Hash und ein QR-Code zur **öffentlichen Prüfseite** (`offen.ppcshop.online/pruefen`). Das ist keine eigene PKI: geprüft wird gegen den öffentlich verlautbarten Schlüssel. Ein qualifiziertes elektronisches Siegel nach eIDAS eines Vertrauensdiensteanbieters ist als spätere Option offen (O-71).
3. Bericht im Kundenkonto unter „Berichte“, Mail an die im Konto hinterlegten Empfänger (z. B. Geschäftsführung), Ereignis BERICHT_ERSTELLT.
4. **Folgeaufträge:** Für Rot/Orange-Geräte entsteht ein **Angebotsentwurf**. Die Admin-App zeigt alle Entwürfe zur Prüfung; erst nach Freigabe durch PPC geht das Angebot an den Kunden (keine automatische Bestellung, keine automatische Mail mit Preis ohne Freigabe). Erinnerung an Gewährleistungsende und Update-Ende 90 Tage vorher.

#### Abrechnung und Recht

| Punkt | Festlegung |
|---|---|
| Vertrag | Software-Abo im Sinn von [19](../docs/19-abos-hosting.md), nur für Firmen (B2B), monatlich kündbar zum Quartalsende (Vorschlag), Abrechnung über SEPA-B2B-Lastschrift oder Rechnung |
| Bedingungen | neuer Rechtstext **R-46 „Besondere Bedingungen Anlagenverzeichnis“**: Bericht ist eine Information auf Basis der verfügbaren Herstellerangaben, **keine** Bestätigung der NIS-2-Konformität, keine Haftung für falsche Herstellerangaben; Daten des Kunden (vom Kunden eingetragene Geräte) sind Auftragsverarbeitung, soweit Personendaten (Benutzernamen) enthalten sind → AVV (R-25) |
| NIS-2 | PPC selbst ist voraussichtlich nicht erfasst (Kleinstunternehmen, [recht/](../recht/README.md)); Kunden, die unter das **NISG 2026** fallen (in Kraft seit 1.10.2026), brauchen ein Verzeichnis ihrer Anlagen und ein Schwachstellen- und Patchmanagement. Der Bericht ist dafür ein Baustein, nicht die ganze Pflicht. So wird er beworben. |
| Datenschutz | Gerätedaten mit Benutzer- oder Standortangaben sind Personendaten des Kunden; Verarbeitung nur für den Bericht; Löschung mit Vertragsende plus 90 Tage, Belege bleiben |

#### Aufwand

Rund **eine Modulwoche** (Woche 21): Erfassung von Bestandsanlagen und Fremdgeräten mit Anschaffungsdatum, Quelle und Wartungsverträgen, Datenfelder „Unterstützungsende“ und „Quelle“, Quartalslauf, Typst-Vorlage, Siegel und Prüfseite, Angebotsentwürfe. Laufender Aufwand: Pflege der Update-Enden für Fremdgeräte; bei 1.000 Artikeln und Kundengeräten außerhalb des Sortiments schätzungsweise 1 bis 2 Stunden im Monat, teils durch die lokale KI vorbereitet (Vorschlag, Freigabe durch PPC).

### 2 „Zero-Touch-Nachbestellung“ per QR-Code am Gerät oder Regal

#### Ablauf

1. Beim Verkauf eines Druckers (oder auf Wunsch für ein Toner-Regal) druckt die Admin-App ein zusätzliches **DYMO-Etikett 11354** mit Pinguin-QR und dem Text **„Toner leer? Scannen zum Nachbestellen“**.
2. Der QR-Code enthält nur `www.ppcshop.online/n/<Code>`; der Code ist nicht erratbar und gehört zu **einem Gerät in der Geräteakte** (bzw. einem Regal mit hinterlegter Artikelliste).
3. Der Kunde scannt mit der normalen Handy-Kamera und landet **ohne App** auf der mobilen Bestellseite mit **vorausgewähltem passendem Verbrauchsmaterial** (Toner, Trommel, Tinte). Die Zuordnung kommt aus der Kompatibilitätstabelle ([07](../docs/07-import-preis.md)); gibt es Original und kompatibel, wählt der Kunde.
4. Anmeldung und Bestätigung mit **Passkey** (Face ID, Fingerabdruck); ohne Konto keine Bestellung (SV-01). Ist der Passkey nur am PC gespeichert, geht die Anmeldung per Handy-QR über das Passkey-Verfahren des Browsers (Hybrid).
5. Lieferadresse, Zahlart und Menge kommen aus dem Konto bzw. der letzten Bestellung; der Kunde tippt „Zahlungspflichtig bestellen“. Pflichtinformationen (§ 4 FAGG, § 9 ECG) stehen auch auf der kurzen Seite.

#### Regeln

| Punkt | Festlegung |
|---|---|
| Wer darf bestellen | nur angemeldete Benutzer der Firma, denen das Gerät gehört, mit dem Recht „bestellen“; **Budgets und Freigaben** gelten wie sonst (SV-05) |
| Fremde scannen | sehen nur „Verbrauchsmaterial für Gerät …, Anmeldung nötig“; keine Kundendaten |
| Doppelbestellung | Hinweis, wenn für dieses Gerät in den letzten 14 Tagen schon bestellt wurde |
| Zustellung | normale Zustellregeln ([09](../docs/09-lieferung.md)); Kleinmengen unter 100 € netto als Paket, mit Hinweis auf die Staffel |
| Etikett ersetzen | in der Admin-App bzw. im Konto sperrbar und neu druckbar (alter Code wird ungültig) |
| Journal | Kanal `qr-nachbestellung`, Ereignis NACHBESTELL_CODE_ERSTELLT bzw. _GESPERRT |

#### Aufwand

Rund **drei Tage** in Woche 21: Code-Verwaltung, mobile Bestellseite (gleiche Kasse, schlankes Template), Etikettvorlage. Voraussetzung: Kompatibilitätstabelle Drucker → Verbrauchsmaterial (Woche 15).

### 3 KI-gestützter „Angebots-Konfigurator“

#### Ablauf

Ein Firmenkunde schreibt in die KI-Suche z. B. „Wir brauchen 3 Arbeitsplätze für die Buchhaltung, je 2 Monitore, leise PCs, inklusive Aufbau in Oberwart nächsten Monat“.

**Modell und Zugriff (Vorgabe 7.12.2026):** Der Konfigurator läuft mit einer **lokalen Open-Weight-KI auf einem eigenen Server** (KI-VM, [34](../docs/34-ki-lokal.md)) mit Zugriff auf alle nötigen Daten. Eingesetzt wird jeweils das **aktuell beste freie Reasoning-Modell, das auf Textaufgaben optimiert ist** (offene Gewichte, Lizenz für gewerbliche Nutzung). Das Modell greift **direkt auf den eigenen MCP** zu: auf die Werkzeuge von `ppc-mcp` (Katalog, Pakete, Warenkorb vorbereiten) und auf ein internes, nur lesendes Werkzeugprofil für Lagerstand, Lieferprognose, Zustellregel und Zusatzleistungen. Schreiben darf es nur den Warenkorb-Entwurf und die Angebotsanfrage.

1. Die **lokale KI** ([34](../docs/34-ki-lokal.md)) zerlegt die Anfrage in Bedarf: Menge, Pakettyp (Arbeitsplatz), Merkmale („leise“ → Geräuschwert aus den Datenblättern), Zubehör (2 Monitore je Platz), Dienstleistung (Aufbau), Ort und Zeitraum.
2. Sie ruft **nur Werkzeuge von ppc-core** auf: Pakete und Artikel nach Merkmalen suchen, Lagerstand und Lieferprognose abfragen, Zustellregel für den Ort prüfen (Oberwart liegt im Zustellgebiet), Zusatzleistung „Einrichtung vor Ort“ hinzufügen.
3. Ergebnis ist ein **Warenkorb-Entwurf** mit Begründung je Position („leise: 22 dB laut Datenblatt“). **Preise, Steuer und Lieferkosten rechnet ppc-core**, nie die KI.
4. Der Kunde sieht den Entwurf, kann ändern und klickt **„Unverbindliches PDF-Angebot jetzt zusenden“**. Das ist derselbe Ablauf wie die Angebotsanfrage aus dem Warenkorb (SV-02): ppc-docgen erzeugt das PDF, die KI schreibt die Begleitmail (gekennzeichnet).
5. Ohne Anmeldung möglich (wie SV-02, mit ALTCHA und Mengenbegrenzung); bestellen nur mit Konto.
6. Der Terminwunsch („nächsten Monat“) wird als Anfrage an PPC übernommen; einen fixen Termin bestätigt PPC (Tourenplanung).

#### Grenzen und Sicherheit

| Punkt | Regel |
|---|---|
| Halluzination | die KI darf nur Artikel aus dem Werkzeug-Ergebnis verwenden; ppc-core lehnt unbekannte Artikelnummern ab |
| Rechte über MCP | eigenes MCP-Profil `ki-konfigurator`: lesen wie oben, schreiben nur Entwurf und Anfrage; keine Kundendaten anderer Kunden, keine Einkaufspreise, Margen oder Lieferanten; jeder Aufruf protokolliert |
| Modellwechsel | vierteljährlich prüfen, ob ein besseres freies Reasoning-Modell verfügbar ist; Wechsel nur nach bestandenem Prüfsatz (KI-09, KI-10 und 30 typische Anfragen) als Release nach [36](../docs/36-release-zyklus-rueckfall.md), Rückfall auf das alte Modell jederzeit möglich |
| Unklare Anfrage | die KI fragt nach (höchstens zwei Rückfragen), sonst schlägt sie den Kontakt zu PPC vor |
| Missbrauch | Begrenzung je Sitzung und IP; keine Ausgabe von Einkaufspreisen, Margen oder Lagerorten |
| Nachvollziehbarkeit | Anfrage, Werkzeugaufrufe und Entwurf werden 90 Tage gespeichert (Datenschutzerklärung ergänzt, R-06) |
| Kennzeichnung | „Dieser Vorschlag wurde von einer KI zusammengestellt; Preise und Verfügbarkeit stammen aus unserem System.“ (Art 50 KI-VO, R-14) |

#### Aufwand

Rund **drei Tage** in Woche 19 (zusammen mit SV-02): Werkzeugsatz für die KI, Prüfsatz mit 30 typischen Anfragen (KI-09, KI-10), Oberfläche in der KI-Suche.

### Zeitplan und Szenarien

| Woche | Inhalt |
|---|---|
| 19 | KI-Angebots-Konfigurator (mit Firmen und Angeboten) |
| 21 | Anlagenverzeichnis und Zero-Touch-Nachbestellung → **Start 5** |

Szenarien: DZ-01 bis DZ-06, ZT-01 bis ZT-05, KI-09 und KI-10 in [tests/szenarien.md](../tests/szenarien.md).

## 38 Mehrere Läger an verschiedenen Orten: Aufwand

> **Verbindlich (seit 1.0.5):** Ein Distributor ist **kein Lager**: seine Verfügbarkeit heißt `lieferbar_extern`, zählt nicht als eigener Bestand und wird nicht inventiert ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 4).

**Frage (7.12.2026):** Wie viel Aufwand ist es, mehrere Läger an unterschiedlichen Orten für Teile zu führen und zu verwalten: Eingang, Ausgang, Inventur, Bewertung, Abwertung, Kosten, Versicherung, Transportwege zum Kunden, Qualitätskontrolle?

Die Software kann mehrere Läger bereits (SV-16, [35](../docs/35-verkauf-firmenfunktionen.md)). Der Aufwand liegt fast ganz im **Betrieb**, nicht im Programm. Diese Bewertung trennt beides.

### Kurzantwort

| | ein Lager (Pilgersdorf) | je weiteres eigenes Lager |
|---|---|---|
| Software, einmalig | in Woche 4 und 20 enthalten | **2 bis 3 Tage** zusätzlich für Lagerwahl beim Versand, Umlagerung mit Transit, Inventur je Lager, Kosten je Lager |
| Betrieb, laufend | im Alltag enthalten | **rund 4 bis 8 Stunden je Monat** plus Fahrten, **ohne** eigenes Personal am Ort |
| Fixkosten | vorhanden | Miete oder Anteil, Versicherung, Sicherung (Schloss, Alarm), ggf. Netz für Scanner und Etikettendrucker |
| Lohnt sich ab | – | wenn ein **zweites Zustellgebiet** oder **kürzere Fahrzeiten** zu Kunden den Aufwand tragen (grob: regelmäßig mehr als 2 Touren je Woche in die Gegend) oder ein Partner (z. B. RZ Wolkersdorf) ohnehin vor Ort ist |

**Empfehlung:** Zum Start **ein eigenes Lager** in Pilgersdorf, Distributoren als **externe Lagerorte** (ohne eigenen Aufwand) und das Rechenzentrum **Wolkersdorf** höchstens als **Ersatzteil-Depot** für Hosting und Colocation (wenige Teile, keine Verkaufsware). Ein zweites Verkaufslager erst, wenn die Tourenauswertung es rechtfertigt.

### Je Bereich

| Bereich | Was je Lager anfällt | Software | Aufwand je weiterem Lager |
|---|---|---|---|
| **Eingang** | Wareneingang mit Kontrolle (Datum, Uhrzeit, Kontrolleur, Anmerkung), Seriennummern, Etikett | Wareneingang bucht in einen Lagerort; **Etikettendrucker je Lager** (zweiter DYMO 5XL, rund 200 €) oder Druck in Pilgersdorf und Mitnahme | jemand muss vor Ort annehmen; sonst Lieferung nach Pilgersdorf und Umlagerung |
| **Ausgang** | Kommissionieren, Packen, Übergabe an Tour oder Paketdienst | Versand wählt das Lager nach Bestand und Weg zum Kunden; Teillieferung aus zwei Lägern nur mit Zustimmung | Tourenplanung mit Startpunkt je Lager; Paketabholung am zweiten Ort braucht eigenen Vertrag/Abholpunkt |
| **Umlagerung** | Transport zwischen Lägern | Ereignisse UMLAGERUNG_START (Ware „unterwegs“, nicht verkaufbar) und UMLAGERUNG_EINGANG mit Scan | jede Fahrt kostet Zeit; Transit-Bestand muss in der Inventur stimmen |
| **Inventur** | Stichtagsinventur bzw. permanente Inventur je Lager (§ 192 UGB, BAO) | Inventurliste je Lager und Lagerort, Zählung per Scan, Differenzbuchung INVENTUR_DIFFERENZ | je Lager mindestens einmal im Jahr vor Ort zählen: **2 bis 6 Stunden** je Lager bei bis zu 1.000 Artikeln, davon wenige auf Lager |
| **Bewertung** | Gestehungspreis je Einheit (EK + Zoll + Transport + Paketsteuer), Niederstwertprinzip | Bewertung je Einheit aus dem Journal, unabhängig vom Lager; Transportkosten der Umlagerung sind **keine** Anschaffungsnebenkosten des Verkaufs (laut Vorgabe keine internen Kosten im Gestehungspreis) | keine Mehrarbeit |
| **Abwertung** | Ladenhüter, Beschädigung, Preisverfall (Marktpreis aus ppc-crawl) | Bericht „Abwertung“ je Lager: Alter, Marktpreis, Vorschlag; ABWERTUNG mit Freigabe; Klärung mit der Steuerberatung (O-40) | gleich, ein Bericht mehr |
| **Kosten** | Miete, Strom, Versicherung, Fahrten, Zeit | Kostenstelle je Lager für die Steuerberatung (BuErf-Kostenstelle); kein Einfluss auf den Gestehungspreis | Belege je Lager zuordnen |
| **Versicherung** | Inhalt gegen Feuer, Einbruch, Wasser; Transportversicherung für Umlagerung und Zustellung | Bericht „Lagerwert je Ort“ zum Stichtag für die Versicherungssumme | eigener Standort im Vertrag; Einbruchschutz-Auflagen |
| **Transportwege zum Kunden** | Fahrzeit vom Lager statt von Pilgersdorf | Routendienst Valhalla mit mehreren Startpunkten; **die Zustellstaffel bleibt an Pilgersdorf gebunden** (Vorgabe 7.12.2026, [09](../docs/09-lieferung.md)), damit der Kunde eine feste Regel hat | keine Änderung für den Kunden |
| **Qualitätskontrolle** | Eingangskontrolle, Lagerbedingungen (Temperatur, Feuchte für Toner und Akkus), Haltbarkeit (Akkus, Toner), Seriennummern | Eingangskontrolle wie in Pilgersdorf; Mindesthaltbarkeit und Ladezustand bei Akkus als Merkmal; Erinnerung je Lager | Kontrollgang **monatlich**; bei Lithium-Akkus Brandschutz und Lagerregeln (Gefahrgut, O-56) |
| **Sicherheit** | Zutritt, Schlüssel, Alarm | Zutritt über den Passwortsafe der Zustell-Seite ([09](../docs/09-lieferung.md)); jeder Zugriff protokolliert | Alarmanlage, ggf. Kamera (Datenschutz) |

### Software-Umfang

Bereits geplant (Woche 4 und Woche 20): Läger, Lagerorte, externe Läger, Umlagerung. Für einen echten Mehrlagerbetrieb kommen dazu:
1. Transit-Bestand bei Umlagerung (nicht verkaufbar, aber im Inventurwert).
2. Lagerwahl beim Versand (Regel: Bestand vorhanden → kürzester Weg zum Kunden → wenigste Teillieferungen).
3. Inventur je Lager mit Stichtag und Differenzbuchung.
4. Kostenstelle je Lager im BuErf-Paket.
5. Bericht Lagerwert je Ort für die Versicherung.
6. Startpunkte je Lager im Routendienst.

Zusammen **2 bis 3 Tage**, eingeplant in Woche 20, damit ein zweites Lager jederzeit ohne Programmänderung angelegt werden kann.

### Szenarien

LAG-01 bis LAG-06 in [tests/szenarien.md](../tests/szenarien.md).

## 39 Datenklassen, Löschung und Aufbewahrung

Neu in 1.0.5 (Prüfung RV-005). Dieses Kapitel ist die **einzige verbindliche Regel** für Löschung, Kundenakte und Aufbewahrung. Wo andere Kapitel (06, 20, 22, 37) etwas anderes sagen, gilt dieses Kapitel. **Status: entschieden am 7.12.2026 von Wolfgang Preier (O-78).**

### Warum neu

Bisher standen drei Aussagen nebeneinander, die sich nicht vertragen:

1. „Kundenakte lebenslang, mindestens 7 Jahre rückwirkend“ (F-35, Kap. 20).
2. „Löschung auf Wunsch sofort mit allen Daten, Zuordnung `customer_ref` wird gelöscht“ (Kap. 06, 20, 22).
3. „Belege 7 Jahre im WORM-Archiv“ – auf ihnen stehen aber Name und Anschrift.

Dazu kommt: Das Journal ist nicht anonym, nur weil die Zuordnung `customer_ref` → Kunde fehlt. Seriennummern, Rechnungsnummern, Zeitpunkte und Beleg-Hashes können eine Person weiter erkennbar machen. Pseudonyme Daten bleiben personenbezogene Daten (Art 4 Z 5, Erwägungsgrund 26 DSGVO). Und ein altes Backup könnte ein gelöschtes Konto wieder zurückbringen.

### Die drei Datenklassen

| Klasse | Inhalt | Rechtsgrund | Behandlung |
|---|---|---|---|
| **A – Pflichtaufzeichnungen** | Journal, Rechnungen, Gutschriften, Lieferscheine, Übergabenachweise, Zahlungs- und Erstattungsnachweise, Buchungsdaten, BMD-Exporte, OSS-Aufzeichnungen, rechtlich relevante Mails (Bestellbestätigung, Rücktritt, Mahnung), Einwilligungsnachweise, Löschprotokolle | Art 6 Abs 1 lit c DSGVO; BAO, UStG, UGB, FAGG | **unveränderbar**, nur für den gesetzlichen Zweck; Frist je Dokumentart (Tabelle unten); nach Fristende gelöscht |
| **B – Konto und Beziehung** | Kundenkonto, Benutzer, Passkeys, Adressen, Präferenzen, Merk- und Bestelllisten, selbst erfasste Geräte und Bestandsanlagen (Anlagenverzeichnis), Wartungsverträge Dritter, Zustellregel, Alarme, Newsletter, Bewertungen, Nachbestell-Codes, hinterlegte Bankverbindung | Vertrag (lit b), Einwilligung (lit a), berechtigtes Interesse (lit f) | **löschbar**, sobald der Zweck entfällt oder der Kunde es verlangt |
| **C – Kurzlebige Vorgangsdaten** | Standort der Zustellung (GPS), Fotos bei Abstellung, Passwortsafe-Einträge, Tickets, KI-Anfragen und -Entwürfe, Mail-Bestellentwürfe, Angebotsanfragen ohne Konto, Server-Logs, Sitzungen, Warenkörbe | Vertrag, berechtigtes Interesse | **eigene kurze Frist** je Art (Tabelle unten), automatisch gelöscht |

Jede Tabelle und jedes WORM-Objekt bekommt im Schema eine Spalte bzw. ein Merkmal `datenklasse` (A, B, C) und `frist_bis`. Ohne diese Angabe lässt die Migrationsprüfung keine neue Tabelle zu.

### Fristen

| Art | Klasse | Frist | Grundlage |
|---|---|---|---|
| Bücher, Aufzeichnungen, Belege, Journal | A | 7 Jahre ab Ende des Kalenderjahres; länger, solange ein Abgaben-, Gerichts- oder Gewährleistungsverfahren läuft | § 132 BAO, § 212 UGB |
| Rechnungsdoppel | A | 7 Jahre | § 11 UStG |
| **OSS-Aufzeichnungen** (Fernverkäufe in andere EU-Länder) | A | **10 Jahre** ab Ende des Jahres des Umsatzes | Art 63c MwSt-DVO, Art 369 MwSt-RL |
| Übergabe- und Gewährleistungsnachweise je Gerät | A | Gewährleistungsfrist + 3 Jahre, mindestens 7 Jahre | §§ 933, 1489 ABGB |
| Einwilligungsnachweis (Newsletter, Alarme) | A | 3 Jahre nach Widerruf | Nachweis Art 7 DSGVO |
| Kundenkonto (B) | B | solange das Konto genutzt wird; Ende siehe Regel 4 | Vertrag |
| Anlagenverzeichnis, Fremdgeräte, Wartungsverträge | B | solange das Konto bzw. das Abo besteht | Vertrag |
| Standort der Zustellung | C | **30 Tage** nach Zustellung, dann nur noch Ort der Übergabe im Übergabenachweis (A) | lit f, Kap. 09 |
| Fotos bei Abstellung | C | **6 Monate**, außer Streitfall | lit f |
| Passwortsafe-Einträge | C | bis der Kunde sie löscht oder 30 Tage nach Vertragsende | Vertrag |
| Tickets | C | 3 Jahre nach Abschluss | Verjährung § 1489 ABGB |
| KI-Anfragen, KI-Entwürfe, Angebotsanfragen ohne Konto | C | **90 Tage**; wird daraus eine Bestellung, gilt Klasse A | lit b, lit f |
| Mail-Bestellungen als Entwurf | C | 90 Tage; nach Bestellung Klasse A | lit b |
| Server-Logs | C | IP nach 24 h gekürzt, vollständige Logs 7 Tage | lit f |
| Sitzungen, Warenkörbe | C | Sitzung max. 12 h, Warenkorb 7 Tage (angemeldet 90 Tage) | lit b |
| Sicherungen (Backups) | wie Inhalt | täglich 30 Tage, monatlich 12 Monate; danach gelöscht | Regel 6 |

### Die zehn Regeln

1. **Jede Angabe gehört genau einer Klasse an.** Was in Klasse A steht, wird nie vor Fristende gelöscht; was in B oder C steht, nie länger als seine Frist gehalten.
2. **Das Journal enthält keine Klartext-Personendaten**, nur `customer_ref`. Freitext-Felder mit Namen, Adressen oder Mailadressen sind im Journal verboten (Prüfung im Schema-Test). Das Journal gilt trotzdem als personenbezogen, solange irgendwo die Zuordnung besteht.
3. **Löschantrag des Kunden** (im Konto mit Passkey oder schriftlich), erledigt binnen eines Monats (Art 12 Abs 3 DSGVO), im Normalfall sofort:
   - **Klasse B wird sofort gelöscht** (Konto, Benutzer, Passkeys, Adressen, Listen, Anlagenverzeichnis, Alarme, Zustellregel, Bankverbindung nach letzter Rückzahlung).
   - **Klasse C wird sofort gelöscht**, außer ein Vorgang ist noch offen (laufende Zustellung, offener Streitfall); dann mit dessen Ende.
   - **Klasse A wird gesperrt, nicht gelöscht** (Art 17 Abs 3 lit b und e, Art 18 DSGVO): nicht mehr im Konto sichtbar, nicht für Werbung, Auswertung oder KI; nur für Steuer, Prüfung, Gewährleistung und Rechtsansprüche. Die **Zuordnung `customer_ref` → Kunde bleibt im gesperrten Bereich `kunde_gesperrt`** bis zum Ende der längsten Frist seiner Belege und wird dann gelöscht.
   - Vorher werden offene Bestellungen, Verträge, offene Posten und Guthaben angezeigt; Guthaben wird zurücküberwiesen.
   - Der Kunde bekommt eine Bestätigung mit der Liste, was gelöscht und was bis wann gesperrt ist.
4. **Inaktive Konten:** Ohne Anmeldung, Bestellung und laufenden Vertrag seit **3 Jahren** bekommt der Kunde eine Mail. Meldet er sich binnen 60 Tagen nicht, gilt Regel 3 automatisch. Firmenkonten mit Abnahmevertrag sind ausgenommen, solange der Vertrag läuft.
5. **Kundenakte:**
   - **Standard:** Die Akte zeigt alles, solange das Konto besteht, die Belege aber nur bis zum Ende ihrer gesetzlichen Frist (7 bzw. 10 Jahre).
   - **„Lebenslange Kundenakte“ ist eine Wahl des Kunden** (Einstellung im Konto, kostenlos, jederzeit widerrufbar). Mit dieser Wahl hält PPC Belege, Geräteakte und Übergabenachweise im Auftrag des Kunden auch über die Frist hinaus. Widerruft er, gilt der Standard.
   - Statt der Akte bei PPC kann der Kunde jederzeit ein **signiertes Exportpaket** seiner Akte herunterladen (Kap. 40, Prüfpaket), das er selbst aufbewahrt.
6. **Kein Wiederaufleben durch Sicherungen:**
   - Jede Löschung und Sperre wird ins **Löschregister** eingetragen: `customer_ref`, Zeitpunkt, Umfang, Hash der Anfrage, keine Personendaten. Das Register liegt im WORM-Speicher (Klasse A) und wird unabhängig von der Datenbank gesichert.
   - Nach **jeder Wiederherstellung** (ganze Datenbank, einzelne Tabelle, Zeitpunkt aus dem WAL) spielt `ppc-core` das Löschregister nach, bevor der Shop wieder schreibt. Der Wiederherstellungsablauf (Kap. 40) lässt ohne diesen Schritt keinen Start zu.
   - Sicherungen werden nach ihrer Frist (Tabelle oben) gelöscht. Länger aufbewahrte Sicherungen gibt es nicht.
7. **Fristende Klasse A:** Ein täglicher Lauf löscht WORM-Objekte nach `frist_bis` (Aufbewahrungsfrist des Objekts im WORM-Speicher = `frist_bis`). Das Journal behält nur den Hash des gelöschten Belegs, damit die Kette prüfbar bleibt. Ist die Zuordnung in `kunde_gesperrt` gelöscht und kein Backup mit Zuordnung mehr vorhanden, gilt das Journal für diesen Kunden als anonymisiert.
8. **Anonym gibt es nur in der Statistik:** Auswertungen ohne Personenbezug laufen über Aggregate (mindestens 5 Kunden je Zelle) oder über die anonymisierten Altdaten aus Regel 7. Die Geschäftssimulation (Kap. 43) nutzt nur diese Daten.
9. **Auskunft (Art 15) und Übertragbarkeit (Art 20):** ein Knopf im Konto erzeugt Klasse A (soweit dem Kunden zugänglich), B und C als Exportpaket. Was gesperrt ist, steht mit Frist darin.
10. **Prüfung:** Jede Regel hat einen Testfall (DSG-01 bis DSG-08 in `tests/szenarien.md`), darunter „Konto löschen, gestriges Backup einspielen, Konto bleibt gelöscht“.

### Was sich gegenüber 1.0.4 ändert

| Bisher | Neu |
|---|---|
| Kundenakte „lebenslang“ für alle | lebenslang nur auf Wunsch des Kunden; Standard bis Ende der gesetzlichen Fristen |
| Zuordnung `customer_ref` wird beim Löschantrag sofort gelöscht | Zuordnung wird **gesperrt** und erst mit dem Ende der längsten Frist gelöscht; sonst könnte PPC eigene Rechnungen bei einer Prüfung oder einer Gewährleistung nicht mehr zuordnen |
| „7 Jahre“ für alles | Frist je Dokumentart; OSS 10 Jahre |
| Journal „keiner Person zuordenbar“ | Journal gilt als personenbezogen, solange eine Zuordnung irgendwo besteht |
| keine Regel für Backups | Löschregister, Nachspielen bei jeder Wiederherstellung |
| keine Regel für inaktive Konten | 3 Jahre plus 60 Tage |

### Offen

- O-78 ist entschieden (7.12.2026): die Regeln gelten so.
- Rechtsprüfung der Fristen mit der Steuerberatung (V-25).

## 40 Ausfallmodell, Idempotenz und Journal-Vertrag

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (A-29 und Grundregeln G-01 bis G-10).

Neu in 1.0.5 (Prüfung RV-002, RV-003, RV-004, RV-013 bis RV-017). Dieses Kapitel ersetzt die Aussagen „PostgreSQL fällt nicht aus“ (O-58, Kap. 27) und „kein Datenverlust“ (Kap. 00, 32) durch ein **geprüftes Ausfallmodell**. Wo andere Kapitel etwas anderes sagen, gilt dieses Kapitel.

### Was welche Maßnahme wirklich leistet

| Maßnahme | Tatsächliche Wirkung | Was sie **nicht** leistet |
|---|---|---|
| Rechte und Trigger in PostgreSQL | verhindert gewöhnliche Änderungen am Journal | schützt nicht gegen einen Superuser, der Trigger entfernt |
| Hash-Kette | macht Änderungen, Lücken und Umordnung **erkennbar** | rettet keine Daten |
| Signierdienst `ppc-signer` | weist nach, wer einen Stand gesiegelt hat | schützt nichts, was noch nicht gesiegelt ist |
| Öffentliches Siegel (täglich) | externer Vergleichspunkt für den gesiegelten Stand | Ereignisse nach dem letzten Siegel sind damit **weder gerettet noch extern nachgewiesen** |
| WORM-Speicher | schützt bereits archivierte Objekte vor Löschung und Änderung | schützt nichts, was noch nicht archiviert ist |
| WAL-Archiv | Wiederherstellung bis zum letzten archivierten WAL-Segment | Daten im noch nicht archivierten Segment fehlen |
| Synchrone Replikation | eine bestätigte Transaktion liegt in zwei Fehlerdomänen | schützt nicht vor logischen Fehlern, Migrationen oder Bedienfehlern: die werden mit repliziert |
| Proxmox/Ceph-Redundanz | übersteht Ausfall eines Hosts oder Datenträgers | schützt nicht vor PostgreSQL-Fehlern, Korruption, voller Platte, falscher Administration |

### Fehlerdomänen

| Domäne | Inhalt |
|---|---|
| D1 | Datenbank-VM `db1` (Schreibknoten) auf Proxmox-Host A |
| D2 | Bereitschaftsknoten `db2` auf **einem anderen Proxmox-Host** und auf **anderem Speicher** (lokale NVMe oder eigener Ceph-Pool mit anderer Fehlerdomäne) |
| D3 | WAL- und Sicherungsarchiv (`pgBackRest`-Repository) **außerhalb des Rechenzentrums**, mit Objektsperre, in einer **eigenen Administrationsdomäne** (eigene Zugangsdaten, nicht mit dem RZ-Admin-Konto löschbar) |
| D4 | WORM-Speicher für Belege, Siegel und Löschregister |

**Entschieden 8.12.2026 (O-81):** D2 steht auf einem **anderen Proxmox-Cluster in einem anderen Raum**, verbunden über eine **doppelte, ausfallsichere 100-Gbit/s-LWL-Leitung**; die synchrone Replikation kostet damit kaum Antwortzeit. D3 liegt in einer **Administrationsdomäne außerhalb**. D4 (WORM): derzeit kein Anbieter (O-09, kommt später); bis dahin übernimmt ein eigener Objektspeicher mit Objektsperre im Compliance-Modus auf den externen Servern von PPC (O-63) diese Rolle, damit Stufe 0 abgenommen werden kann.

### Ausfallmodell

| Fall | Beispiel | RPO (Datenverlust höchstens) | RTO (Wiederanlauf) | Mechanismus | Prüfung |
|---|---|---|---|---|---|
| F1 Prozess oder VM | Absturz, Neustart | 0 | Minuten | fsync, `synchronous_commit=on` | monatlich VM hart abschalten |
| F2 Schreibknoten verloren | Host- oder Plattenausfall D1 | **0 für bestätigte Transaktionen** | ≤ 1 h (manuell) | synchrone Replikation auf D2, manueller Wechsel | vierteljährlich Wechselübung |
| F3 ganzes RZ verloren | Brand, Strom, Netz | ≤ 1 min (`archive_timeout = 60 s`) | ≤ 24 h | Neuaufbau aus D3, danach **Abgleich** mit Stripe, Bank, Mail-Ausgang | halbjährlich Wiederaufbau auf fremder Hardware |
| F4 logischer Fehler | fehlerhafte Migration, Programmfehler, Bedienfehler, Korruption | 0 (nichts wird verworfen) | Stunden | **Wiederherstellung auf Zeitpunkt in eine getrennte Instanz**, Vergleich, Korrektur **vorwärts** durch STORNO/KORREKTUR-Ereignisse | jede Migration mit Echtdatenkopie |
| F5 Angreifer mit Admin-Rechten im RZ | Ransomware, Löschung | ≤ 1 min | ≤ 24 h | D3 in eigener Administrationsdomäne, WORM, Siegel | jährlicher Übungsangriff (Kap. 32) |
| F6 Ressourcen erschöpft | Platte voll, Verbindungen erschöpft | 0 | Minuten | Schreibstopp vor dem Ende (Platte > 85 %) | Probe in `ppc-probe` |

**Bestätigungsregel:** Eine Bestellbestätigung, ein Zahlungseingang, eine Rechnung oder eine Erstattung wird dem Kunden erst angezeigt oder gemailt, **nachdem** die Transaktion auf D1 und D2 dauerhaft gespeichert ist (`synchronous_standby_names = 'db2'`, `synchronous_commit = on`). Ist D2 länger als 60 Sekunden nicht erreichbar, geht der Shop in den **Schreibstopp** (Nur-Lese-Betrieb, Kap. 32). Wolfgang kann bewusst auf „Einzelbetrieb“ schalten; das wird als ADMIN_AKTION mit Grund ins Journal geschrieben, und die Statusseite zeigt Orange.

**Kein Zurückspielen nach Software-Rückfall:** Ein Rückfall auf eine ältere Programmversion (Kap. 36) spielt **nie** eine ältere Datenbanksicherung ein. Zwischenzeitliche Bestellungen, Zahlungen und Belege blieben sonst verloren. Nur bei F3 oder F5 wird aus Sicherungen aufgebaut, und dann folgt immer der Abgleich.

### Schreibstopp und Wechsel des Schreibknotens

**Wann der Shop nicht mehr schreibt (Schreibstopp):**
1. D2 länger als 60 s nicht synchron (siehe oben).
2. `ppc-verify` meldet einen Integritätsfehler (Kette, Siegel, Sicht) – **automatische Sperre weiterer Bestellungen**.
3. Platte über 85 %, Journal-Antrag dauerhaft abgelehnt, Uhrzeit weicht über 2 s ab.
4. Auf Knopfdruck in der Admin-App.

Im Schreibstopp liefert sedat Katalog und Konto weiter aus; Kasse, Zahlung, Admin-Änderungen sind gesperrt; Zahlungs-Webhooks werden angenommen und gespeichert, aber erst nach Ende des Stopps verarbeitet.

**Manueller Wechsel auf D2 (Ablauf, Ziel ≤ 1 h):**
1. Schreibstopp setzen.
2. **Abschotten (Fencing) des alten Schreibknotens:** VM `db1` über die Proxmox-API hart stoppen **und** ihre Firewall-Regel für Port 5432 entfernen. Erst wenn beides bestätigt ist, geht es weiter.
3. `db2` befördern (`pg_ctl promote`); es entsteht eine neue Zeitlinie.
4. **Generationsnummer** erhöhen: Jeder Dienst kennt in seiner Konfiguration die erwartete Zeitlinie und Generationsnummer des Schreibknotens. `ppc-core` schreibt nur, wenn `pg_is_in_recovery() = false` **und** die Generationsnummer in der Tabelle `betrieb.schreibknoten` mit seiner Konfiguration übereinstimmt. Ein wieder auftauchender alter Knoten hat die alte Nummer: Kein Dienst schreibt dorthin. **Zwei gleichzeitige Schreibknoten sind damit ausgeschlossen.**
5. `ppc-verify` prüft Kette und Sichten; Abgleich mit Stripe und Bank für die letzten 24 h.
6. Schreibstopp aufheben, Ereignis SCHREIBKNOTEN_GEWECHSELT ins Journal.
7. Den alten Knoten nie wieder als Schreibknoten starten: neu aufsetzen (`pg_rewind` oder neue Grundsicherung) und als Bereitschaftsknoten einhängen.

Automatischer Wechsel (z. B. Patroni) ist bei dieser Größe nicht nötig; er kann später kommen, wenn Messungen es verlangen.

### Wiederherstellung (immer gleicher Ablauf)

1. Wiederherstellen in eine **neue** Instanz, nie über die laufende.
2. `ppc-verify` über Kette, Siegel und WORM-Belege.
3. **Löschregister nachspielen** (Kap. 39, Regel 6).
4. **Abgleich mit der Außenwelt:** Stripe-Ereignisse, Bankauszüge (camt.053/054), pain.002-Rückmeldungen, M-Con-Ausgang der letzten Tage; fehlende Vorgänge als Ereignisse nachtragen, nie doppelt.
5. Erst danach Schreibknoten freigeben.

### Idempotenz: dauerhaft in PostgreSQL

Redis gibt es zum Start nicht (O-80 entschieden); Idempotenz lag früher als 24-h-Schlüssel in Redis. Eindeutigkeit steht **dauerhaft** in PostgreSQL, als Teil der Klasse-A-Daten:

| Vorgang | Eindeutigkeit (UNIQUE) |
|---|---|
| Bestellung | `idempotenz_schluessel` (vom Client erzeugt, 128 Bit) |
| Zahlung | (`anbieter`, `anbieter_referenz`) und eigene `zahlung_id` |
| Webhook | (`anbieter`, `ereignis_id`) – auch Jahre später erkannt |
| Rechnung, Gutschrift | Belegnummer je Nummernkreis |
| Erstattung | `erstattung_id`; zusätzlich (`zahlung_id`, `anlass_ref`) |
| Bankauftrag | `MsgId` und `EndToEndId` je pain.001/pain.008 |
| Journal-Antrag | Antrags-UUID |
| Mail mit Rechtswirkung | `mail_id` je Anlass |

**Externe Nebenwirkungen** (Zahlung, Erstattung, Bankauftrag, Mail) folgen immer demselben Muster:
1. Absicht speichern (`beabsichtigt`, mit eigenem Schlüssel), Transaktion abschließen.
2. Aufruf beim Partner mit diesem Schlüssel (Stripe `Idempotency-Key`, EBICS `MsgId`/`EndToEndId`, M-Con `mail_id`).
3. Ergebnis speichern (`bestätigt` oder `abgelehnt`).
4. Stürzt der Prozess zwischen 1 und 3 ab, steht der Vorgang auf **`unklar`**. Ein Abgleichlauf fragt den Partner (Stripe-Objekt per Metadaten, pain.002/camt, M-Con-Status) und setzt den echten Zustand. **Ein unklarer Vorgang wird nie blind wiederholt.** Bleibt er 24 h unklar, entsteht eine Aufgabe in der Admin-App.

`SELECT … FOR UPDATE SKIP LOCKED` verteilt nur Arbeit; es garantiert keine einmalige Wirkung nach außen. Diese kommt ausschließlich aus dem Muster oben.

### Journal-Schreibweg

**Entschieden 7.12.2026 (O-79):** Eine eng begrenzte, geschützte PostgreSQL-Funktion `journal.buchen(antrag)` schreibt das Ereignis **in derselben Transaktion** wie den Geschäftsvorgang. Eigentümer ist `ppc_ledger` (`SECURITY DEFINER`), `ppc_core` hat nur `EXECUTE`. Keine Zwischenzustände; scheitert das Journal, scheitert der Vorgang. `ppc-ledger` siegelt, archiviert und bildet Merkle-Bäume, schreibt aber keine Ereignisse. Die Outbox (E-01 A) entfällt. Einzelheiten in [06](../docs/06-journal.md).

### Hash-Vertrag (Ereignis-Version 1)

Der Hash eines Ereignisses ist SHA-256 über genau diese Bytes, in dieser Reihenfolge:

```
"PPC-JOURNAL" 0x00 0x01            Domänentrenner und Vertragsversion
u64 big-endian   seq
16 Bytes         event_id (UUID, binär)
32 Bytes         prev_hash (bei seq 1: 32 × 0x00)
u16 BE + UTF-8   typ (z. B. "VERKAUF")
u16 BE           schema_version des Typs
i64 BE           zeitpunkt in Mikrosekunden seit 1970-01-01 UTC
u16 BE + UTF-8   geschaefts_ref (Belegnummer oder Vorgangsnummer, leer erlaubt)
u32 BE + Bytes   payload_kanon (JSON nach RFC 8785, UTF-8)
```

Regeln für den Inhalt: Beträge als ganze Cent in Zeichenketten (`"12990"`), Mengen als Zeichenketten, keine Gleitkommazahlen, Zeitpunkte als RFC-3339-Zeichenketten in UTC, keine Klartext-Personendaten (Kap. 39). Eine Testdatei `journal/vektoren-v1.json` mit 20 Ereignissen und erwarteten Hashes gehört ins Repository; ppc-core, ppc-ledger, ppc-verify und das Prüfprogramm für Kunden müssen sie alle bestehen.

**Rückfall und unbekannte Ereignisse:** Eine ältere Programmversion darf einen unbekannten Ereignistyp nur dann überspringen, wenn der Typ im Typenverzeichnis als `nur_information` markiert ist. Ändert ein Typ Bestände, Forderungen oder Guthaben, verweigert die ältere Version den Start; dann ist ein Rückfall nur mit einer Ausgleichsversion möglich (Kap. 36).

### Merkle-Baum als Ergänzung

Zusätzlich zur Kette bildet `ppc-ledger` täglich einen **Merkle-Baum** über alle Beleg-Hashes des Tages (Blatt = SHA-256(0x00 ‖ Beleg-Hash), Knoten = SHA-256(0x01 ‖ links ‖ rechts), wie RFC 9162). Die Wurzel steht im Tagessiegel. Ein Kunde kann so mit einem kurzen Beweis prüfen, dass **seine** Rechnung zum veröffentlichten Tagesstand gehört, ohne andere Rechnungen zu sehen. Die Kette bleibt; der Baum ersetzt sie nicht.

### Prüfpaket für Belege und Berichte

Zu jeder Rechnung, jeder Gutschrift und jedem Bericht des Anlagenverzeichnisses (Kap. 37) gibt es im Konto ein Prüfpaket:

| Teil | Inhalt |
|---|---|
| Original | PDF/A (und XML bei E-Rechnungen), unverändert |
| **Manifest** (getrennte Datei) | Dateiname, SHA-256, Belegnummer, Zeitpunkt, Merkle-Beweis, Siegel-Datum; signiert mit Ed25519 und ML-DSA-65. Der Bericht enthält **keinen eigenen Hash** mehr (keine Selbstreferenz). |
| Schlüssel | öffentliche Schlüssel mit **Schlüsselhistorie** (gültig von–bis, Nachfolger, Widerruf) |
| Prüfprogramm | `ppc-pruefen`: ein statisches Programm (Windows, macOS, Linux) und eine Browser-Version, die **lokal** rechnet; die Seite `offen.ppcshop.online/pruefen` lädt nichts hoch |

Der Kunde kann seine ganze Akte als **ein signiertes Exportpaket** herunterladen und auch ohne PPC prüfen. Schlüsselwechsel und Prüfung alter Pakete mit neuen Programmversionen werden jährlich getestet.

### Ein Rechnungsdatenmodell

Es gibt **ein** versioniertes Rechnungsdatenmodell `beleg/1` in ppc-core (Positionen, Steuersätze je Position, Rabattverteilung, Rundung, Leistungsort, Leistungsdatum, Zahlungsbedingungen). Daraus entstehen alle Ausgaben:

| Ausgabe | Prüfung, getrennt |
|---|---|
| PDF/A-3 (Typst) | veraPDF auf PDF/A-Konformität |
| ebInterface (AT) | XSD des Profils |
| Peppol BIS Billing 3.0 über ecosio | XSD und Schematron (EN 16931) |
| eingebettetes XML in PDF/A-3 (Factur-X, falls verwendet) | Schematron des Profils |
| alle | **eigene Rechenprüfung**: Summen, Steuer je Satz, Rundung, Rabattverteilung; und Vergleich, dass PDF-Text und XML dieselben Werte zeigen |

Ein PDF/A-Validator allein sagt nichts über richtige Beträge oder Steuer.

### Offen


## 41 Architektur, Sicherheit und Prüfung (Korrekturen 1.0.5)

Neu in 1.0.5 (Prüfung RV-006 bis RV-012, RV-018 bis RV-030). Wo frühere Kapitel etwas anderes sagen, gilt dieses Kapitel. Die betroffenen Stellen in den alten Kapiteln verweisen hierher.

### 1. Zielarchitektur: modularer Monolith mit isolierten Sicherheitsdiensten

Ein **Softwaremodul** ist nicht dasselbe wie ein **Netzwerkdienst**. Der Rust-Workspace darf 30 klar getrennte Module haben, ohne 30 Prozesse mit eigenen Ports zu betreiben. Ein eigener Prozess entsteht nur dort, wo er eine **Berechtigungsgrenze** bildet.

| Komponente | Rolle ab 1.0.5 |
|---|---|
| sedat | eigenständig: **einziger öffentlicher Eingang** (TLS, Routing, Limits, Sicherheitskopfzeilen), n:m (O-60) |
| seda | eigenständig: statische Seiten und Medien |
| M-Con | eigenständig: Mailversand |
| ppc-core | **zentraler modularer Geschäftskern** (Katalog, Preise, Bestellung, Konto, Lager, Lieferung, Abos, Rechnung) |
| ppc-ledger | Eigentümer des Journals über `journal.buchen()` (O-79); Siegel, WORM-Ablage, Merkle-Bäume |
| ppc-edge | **dünner Adapter** für Konto, Warenkorb, Kasse; keine eigenen Geschäftsregeln |
| ppc-sitegen, ppc-pubd | Hintergrundprozesse desselben Workspace (Worker), kein eigener Port |
| ppc-docgen | Bibliotheksmodul; Ausführung in einem isolierten Worker (Typst mit begrenzten Rechten) |
| ppc-payhook | kleiner isolierter Zahlungseingang |
| ppc-pay | gemeinsame Schnittstelle zu den Zahlungs-Plugins |
| ppc-mcp | eigenständige Berechtigungsgrenze |
| ppc-signer | eigene VM, unverändert |
| ppc-verify | unabhängig, eigenes Repository-Modul ohne Abhängigkeit von ppc-core |
| ppc-ki | unabhängig, intern, **optional** |
| ppc-probe | unabhängige Überwachung |

**Eingang (RV-010):** Die frühere Regel „jeder Dienst terminiert TLS selbst“ (Kap. 02, Grundsatz 2) gilt nicht mehr. Seit O-60 ist sedat der einzige Eingang. Dienste dahinter haben **keine aus dem Internet erreichbaren Ports**; sie hören nur im internen Netz und prüfen die HMAC-Signatur jeder Anfrage. `sedat-kern` ist **kein lokaler Klon**, sondern ein **versioniertes gemeinsames Rust-Crate** aus dem sedat-Repository (Git-Tag, SemVer, `cargo-deny`, Sicherheitsmeldungen über `cargo-audit`). Eine Sicherheitskorrektur kommt damit mit einem Versionssprung in alle Dienste.

**Redis (entschieden 7.12.2026, O-80):** Zum Start **ohne Redis**. PostgreSQL übernimmt Sitzungen, Warenkörbe, kurzlebige Tokens, ALTCHA-Nonces, Hintergrundaufträge und Sperren (Tabellen mit Ablaufzeit, Aufräumlauf jede Minute; Sitzungen als `UNLOGGED`-Tabelle). Rate-Limits macht sedat selbst. Den Preis-Cache hält ppc-core im Speicher und leert ihn über `LISTEN/NOTIFY`. Redis oder Valkey kommen erst, wenn eine Messung einen Vorteil zeigt. Das spart einen Dienst mit eigener Konfiguration, Sicherung und Ausfallbehandlung.

### 2. QR-Codes: zwei Referenzarten (RV-006)

Ein nicht erratbarer Code ist **keine Anmeldung**. Ein fotografierter QR-Code darf nie Zugang zu Personendaten geben.

| Referenz | Wo | Gültigkeit | Ohne Anmeldung sichtbar | Mit Berechtigung |
|---|---|---|---|---|
| **Etikett-Referenz** (`/p/…` Paket, `/g/…` Gerät, `/n/…` Nachbestellung) | fest auf Paket, Gerät, Regal | dauerhaft, **zufällig (128 Bit), jederzeit widerrufbar**; neues Etikett bei Widerruf | **nur** Produktinformation (Modell, Handbuch, Sicherheitshinweise), PPC-Kontakt, Hinweis „anmelden für mehr“; **keine** Namen, Adressen, Gewichte, Inhalte, Seriennummern | Zusteller: Zustellung; Kunde: Akte, Rückgabe, Nachbestellung; nur das, was seine Rolle darf |
| **Übergabecode** | entsteht erst bei der Übergabe auf der Zustellseite | **einmalig, 10 Minuten**, an genau diese Zustellung gebunden | – | Empfänger bestätigt damit die Übernahme (Unterschrift oder Passkey) |

Name und Lieferadresse stehen weiter im **Klartext auf dem gedruckten Versandetikett** (das braucht der Zusteller ohne Handy), aber **nicht** hinter dem QR-Code. Pflichthinweise wie Lithium-Batterien stehen ebenfalls gedruckt auf dem Paket.

**Druckkontrolle:** Neben der Bildprüfung des erzeugten Etiketts scannt Wolfgang einmal pro Woche und nach jedem Rollen- oder Druckerwechsel ein **tatsächlich gedrucktes** Etikett mit einem Handy (Szenario ETI-05).

**Passkey ist keine Geräte-ID:** Passkeys können über Geräte synchronisiert werden (iCloud, Google). Die Zusteller-ID ist der Benutzer; das Gerät wird getrennt registriert (Gerätename, erste Anmeldung, Sperrbarkeit). Für Rollen, die echte Gerätebindung brauchen (Stufe 4 unten), gilt ein **nicht synchronisierbarer Hardware-Schlüssel**.

### 3. PQC: was wo wirklich geschützt ist (RV-007)

Die hybride TLS-Gruppe X25519MLKEM768 schützt den **Schlüsselaustausch**. Die **Authentifizierung** über Let's-Encrypt-Zertifikate bleibt klassisch (ECDSA/RSA). Das ist heute in Ordnung, weil ein späterer Quantenrechner eine vergangene Authentifizierung nicht mehr fälschen kann; die Vertraulichkeit aufgezeichneter Verbindungen ist durch ML-KEM geschützt.

| Schnittstelle | Schlüsselaustausch | Authentifizierung Server | Authentifizierung Client | Daten | Signatur |
|---|---|---|---|---|---|
| Browser → sedat | X25519MLKEM768, Rückfall X25519 (klassisch) | Let's Encrypt (klassisch) | Passkey (klassisch, ECDSA/EdDSA) | AES-256-GCM / ChaCha20 | – |
| sedat → Dienste | X25519MLKEM768 | Let's Encrypt (klassisch) | HMAC-SHA-256 je Anfrage | AES-256-GCM | – |
| Dienste → PostgreSQL | X25519MLKEM768 (OpenSSL 3.5), Rückfall X25519 bis Umstellung | Let's Encrypt (klassisch) | scram-sha-256 | AES-256-GCM | – |
| Admin-PC → Admin-API | hybrid bevorzugt, X25519 als Rückfall (Windows) | Let's Encrypt (klassisch) | Passkey bzw. Hardware-Schlüssel | AES-256-GCM | Transaktionsbestätigung (Stufe 4) |
| Stripe, ecosio, Banken | wie vom Partner angeboten (meist klassisch) | Partner-Zertifikat | API-Schlüssel, EBICS-Schlüssel | TLS des Partners | EBICS-Signatur (klassisch) |
| Siegel, Manifeste, Releases | – | – | – | – | **Ed25519 + ML-DSA-65, beide müssen gültig sein** |
| WORM, Sicherungen | – | – | – | AES-256 | Hash-Kette |

Eine Verbindung im **klassischen Rückfall** ist keine PQC-Verbindung; die Statusseite und die Messwerte zählen sie getrennt. Ein künftiges PQC-Zertifikat von Let's Encrypt ist **keine Abhängigkeit** des Projekts und hat keinen Termin im Plan.

### 4. Admin-Sicherheit in vier Stufen (RV-009, entschieden O-82)

Die Vorgabe „jede Änderung mit Passkey bestätigt“ ist ersetzt (entschieden 7.12.2026 von Wolfgang Preier, O-82):

| Stufe | Aktionen | Schutz |
|---|---|---|
| 1 | Lesen, Suche, Navigation | angemeldete Sitzung (Passkey), Leerlauf 30 min |
| 2 | Stammdaten, Texte, Bilder, gewöhnliche Änderungen | Rollenrechte, jede Änderung im Audit-Protokoll und als ADMIN_AKTION im Journal |
| 3 | Preisfreigabe außerhalb der Schutzregel, Storno, Rechnung, Gutschrift, Erstattung bis 1.000 € | **erneute Passkey-Bestätigung** oder eine **Freigabesitzung** von höchstens 15 Minuten |
| 4 | Bankverbindung von PPC, Auszahlungskonten, Erstattung über 1.000 €, Schlüssel, neue Admin-Zugänge, Massenlöschung | **Transaktionsbestätigung:** Der Server legt den Vorgang unveränderbar fest (z. B. Empfänger, IBAN, Betrag, Währung, Auftragsnummer), erzeugt daraus die WebAuthn-Challenge und zeigt ihn auf einem **zweiten Gerät** (Handy-Browser) zur Kontrolle an; Bestätigung mit **Hardware-Schlüssel** (FIDO2, nicht synchronisierbar); **Ausführung nach 24 h Wartezeit** mit Mail an eine zweite Adresse; die Bestätigung gilt nur für genau diesen Vorgang |

Ein übernommener Admin-PC kann versuchen, einen anderen als den angezeigten Vorgang bestätigen zu lassen. Darum zeigt Stufe 4 den Vorgang auf einem zweiten Gerät, und die Wartezeit erlaubt den Abbruch. **Zeitlich beschränkte Admin-Rechte:** Stufe 3 und 4 sind nur nach ausdrücklichem Freischalten aktiv und fallen nach 15 Minuten zurück.

### 5. Restrisiken ehrlich bewerten (RV-012)

Ab 1.0.5 gilt für jede Maßnahme in Kap. 31 und 32:

| Spalte | Frage |
|---|---|
| verhindert | Welche konkrete Bedrohung wird verhindert? |
| erkennt | Welche Bedrohung wird nur erkennbar? |
| begrenzt | Welche Folgen werden begrenzt? |
| Prüfung | Wie wird die Wirksamkeit geprüft (Szenario-Nummer)? |
| nicht umkehrbar | Welcher Schaden bleibt trotzdem? |
| Status | geplant / umgesetzt / **getestet** |

**Eine Maßnahme senkt die Bewertung erst, wenn ihr Status „getestet“ ist.** Bis dahin gilt die Bewertung „ohne Bollwerk“. Die Werte „mit Bollwerk“ in Kap. 32 sind Zielwerte, keine Ist-Werte.

| Ereignis | Rest nach allen Maßnahmen | nicht umkehrbar |
|---|---|---|
| Hypervisor oder Proxmox-Cluster übernommen | E 1, **A 5** | Datenabfluss aller Kundendaten |
| Fehler in der Zahlungslogik | E 2, A 4 | Doppelte Auszahlungen bis zur Erkennung im Abgleich |
| Signaturschlüssel entwendet | E 1, A 4 | gefälschte Siegel bis zum Widerruf; Vertrauen |
| fehlerhafte Migration | E 2, A 4 | Ausfallzeit; Korrektur vorwärts nötig |
| Datenabfluss | E 2, **A 5** | **kann durch kein Backup rückgängig gemacht werden**; Meldepflicht Art 33 DSGVO binnen 72 h |
| Ausfall des Betreibers über mehrere Tage | E 3, A 3 | verpasste Fristen, wenn nichts vorbereitet ist |

### 6. Zusätzliche Sicherheitsmaßnahmen

| Maßnahme | Begründung | Priorität | Szenario |
|---|---|---|---|
| automatische Sperre weiterer Bestellungen bei Integritätsfehler (Schreibstopp, Kap. 40) | keine neuen fehlerhaften Vorgänge | sehr hoch | SIC-01 |
| täglicher unabhängiger Abgleich Bank ↔ Stripe ↔ Journal ↔ BMD-Export | findet unbemerkte Abweichungen | sehr hoch | SIC-02 |
| getrennte Freigabe für Änderungen an Auszahlungskonten (Stufe 4) | keine einfache Umleitung von Geld | sehr hoch | SIC-03 |
| Schlüsselwechsel- und Wiederherstellungstest jährlich | Siegel bleiben langfristig prüfbar | sehr hoch | SIC-04 |
| Sicherung außerhalb der RZ-Administrationsdomäne (D3) | keine gemeinsame Kompromittierung | sehr hoch | SIC-05 |
| Rückfallschutz für signierte Releases: der Updater nimmt eine ältere Version nur mit gesonderter, signierter Rückfallfreigabe an | alte, gültig signierte Version kann verwundbar sein | hoch | SIC-06 |
| ausgehende Verbindungen je Dienst nur zu einer Liste erlaubter Ziele | weniger Datenabfluss und SSRF | hoch | SIC-07 |
| strenge Prüfung aller Lieferantendaten (XML, CSV, PDF, Bilder, Feeds): Größe, Schema, Bild neu kodieren, PDF nicht ausführen | fremde Daten sind nicht vertrauenswürdig | hoch | SIC-08 |
| Berechtigung für **jede** Kundenressource (Beleg, Gerät, Bestellung), automatisch mit zwei Testkunden geprüft | kein Zugriff auf Fremdes | hoch | SIC-09 |
| zeitlich begrenzte Admin-Rechte (Abschnitt 4) | begrenzt übernommene Sitzungen | hoch | SIC-10 |
| **Notfallhandbuch** auf Papier und auf einem verschlüsselten Datenträger **außerhalb des RZ** | muss bei Totalausfall verfügbar sein | hoch | SIC-11 |
| **zweiter Notfallzugang** (Vertrauensperson, versiegelter Umschlag mit Hardware-Schlüssel und Anleitung, z. B. im Bankschließfach) | Abhängigkeit von einer Person | hoch | SIC-12 |

**Der Betreiber als Risiko:** Ist Wolfgang mehrere Tage nicht erreichbar, muss das System **nicht verkaufen**, aber sicher bleiben: Zahlungseingänge werden gespeichert; Rücktritte bekommen eine automatische Eingangsbestätigung, und die 14-Tage-Frist erscheint ab Tag 7 als Warnung an Wolfgang und ab Tag 10 an den Notfallzugang; eingehende Mails werden beantwortet („Eingang bestätigt, Antwort folgt“); Integrität wird weiter geprüft. Ein Schalter „Urlaub/Abwesenheit“ schließt die Kasse für neue Bestellungen mit Hinweis.

**Unveränderbare Sicherungen (Ergänzung zu Kap. 30):** `git clone --mirror` übernimmt auch Löschungen und umgeschriebene Referenzen. Deshalb zusätzlich **täglich inkrementelle, deduplizierte Sicherungen mit unveränderbaren Ständen** (z. B. restic oder Borg mit Nur-Anhängen-Modus, Objektsperre am Ziel), auch für Git-LFS-Dateien, Release-Artefakte, Build-Werkzeuge (Rust-Toolchain, Abhängigkeiten über `cargo vendor`) und Konfigurationen. Zu jeder der drei bereitgehaltenen Programmversionen werden **Konfiguration und Datenbankschema-Version** mit aufbewahrt.

### 7. Releases: Prüfung nach Art der Änderung (RV-024)

Ergänzt Kap. 36. Eine einzige Zeile kann gefährlicher sein als eine Major-Version. Die Mindestprüfung richtet sich nach dem **berührten Bereich**, nicht nach der Versionsnummer; auch ein Sofort-Fix (K1/K2) durchläuft sie:

| Berührter Bereich | Mindestprüfung vor Auslieferung |
|---|---|
| Text, CSS, Tippfehler | Build und Darstellungsprüfung |
| Suche | Einheiten- und Schnittstellentests |
| Preisberechnung, Rabatte | vollständige Kalkulations- und Regressionstests |
| Zahlung | Zahlungs- **und Erstattungsabläufe** gegen Simulator |
| Anmeldung, Rechte | Sicherheits- und Berechtigungstests |
| Journal | Integritäts-, Wiederanlauf- und **Rückfalltest** |
| Datenbankschema | Migration vor und zurück mit einer Kopie des echten Bestands |
| Kryptografie-Bibliothek | Kompatibilitäts- und Sicherheitstests, alte Siegel prüfen |

**Rückfalltest nach Risiko:** Er läuft bei jeder Änderung an Journal, Schema, Zahlung oder Kryptografie, zusätzlich bei jeder Major-Version und auf Wunsch. Die CI erkennt den Bereich an den geänderten Pfaden.

### 8. Drei Teststufen für externe Schnittstellen (RV-025)

Ein Simulator beweist die eigene Verarbeitung, nicht das Verhalten des echten Partners.

| Stufe | Was | Wann |
|---|---|---|
| T1 Simulation | `stripe-sim`, EBICS-Simulator, virtueller Passkey, M-Con-Simulator | bei jeder Änderung |
| T2 Partner-Testumgebung | Stripe-Testmodus, EBICS-Testzugang der Sparkasse, ecosio-Test, echte Browser (Chrome, Safari, Firefox, Edge) mit echten Passkeys | vor jedem Start und bei Änderung der Schnittstelle |
| T3 kontrollierte Abnahme | kleine echte Zahlung und Erstattung, echte Überweisung von 1 €, eine echte E-Rechnung an die Steuerberatung | vor jedem Start, danach jährlich |

### 9. Überwachung und Statusseite (RV-026)

| Farbe | Bedeutung |
|---|---|
| Grün | Funktion geprüft und verfügbar |
| Orange | eingeschränkter Betrieb |
| Rot | Funktion nicht verfügbar |
| **Grau** | Zustand unbekannt: Prüfung fehlt oder ist älter als ihr doppeltes Intervall |
| **Blau** | geplante Wartung (vorher angekündigt) |

Die Überwachung unterscheidet **fehlende Aktivität** von **fehlgeschlagener Verarbeitung**: Keine Journal-Quittung ohne neue Bestellung ist kein Fehler. Deshalb schreibt `ppc-probe` selbst regelmäßig eine Testbestellung im Probe-Mandanten und erwartet deren Quittung. Jede Probe hat ein **Zeitlimit** unter ihrem Intervall und einen **Überschneidungsschutz** (läuft die vorige noch, wird die neue übersprungen und als Grau gezählt).

### 10. Lokale KI: optional, nie Voraussetzung (RV-027)

| Aufgabe | Umsetzung |
|---|---|
| Preise, Steuern, Rabatte | deterministischer Rust-Code in ppc-core |
| Kompatibilität | strukturierte Produktmerkmale und feste Regeln; KI nur als Erklärung |
| Lieferzeit | Regelwerk und Routing |
| Rechnungen | festes Datenmodell (Kap. 40) und Typst |
| Standardmails | versionierte Vorlagen; KI-Text nur als Vorschlag |
| Suche | Volltext (`pg_trgm`) **und** KI; fällt die KI aus, bleibt die Volltextsuche |
| eingehende Bestellmails | KI als **Entwurfsersteller** |
| Angebote, Konfigurator | KI-Vorschlag, verbindliche Berechnung durch ppc-core |
| Datenblätter | KI mit Quellenangabe, Freigabe durch Wolfgang |
| Kundenberatung | KI mit begrenzten Werkzeugrechten |

**Strukturierte Prüfung:** Eine KI-Antwort, die zu einer Bestellung oder einem Angebot führt, besteht aus **verifizierten Artikel-IDs, Mengen und Regeln**, nicht aus freiem Text. ppc-core prüft Kompatibilität, Verfügbarkeit und Preis selbst; es reicht nicht, dass alle Zahlen aus der Datenbank stammen (zwei richtige Preise können vertauscht sein).

**RAG:** Nur veränderte Inhalte werden neu eingebettet (Inhalts-Hash je Produkt und Dokument). Preise, Bestände, Rabatte und Kundendaten stehen **nie** im Vektorspeicher; die KI fragt sie über MCP-Werkzeuge ab.

**Datenschutzmodell:** Lokal heißt nicht frei von Pflichten. Die KI verarbeitet Kundenmails und Anfragen (Personendaten). Daher: Verarbeitung nur auf dem eigenen Server, Protokolle 90 Tage (Kap. 39, Klasse C), keine Verwendung zum Training, Eintrag im Verarbeitungsverzeichnis (Kap. 22). **Prompt-Injection:** Eingehende Texte gelten als Daten; die KI hat nur Lese- und Entwurfsrechte; nichts wird ohne Prüfung durch ppc-core oder Wolfgang wirksam.

### 11. Rechtliche Nachprüfungen (RV-028)

Ein Eintrag im Rechtsregister beweist nicht, dass die Anforderung im Code umgesetzt ist. Je Thema gibt es deshalb einen Prüfpunkt V-25 bis V-38 (Kap. 17) mit Testfall:

| Thema | Prüfbedarf |
|---|---|
| DSGVO | pseudonyme Daten bleiben personenbezogen; Aufbewahrung nach Zweck (Kap. 39) |
| FAGG | Rückzahlung, Fristen, Dienstleistungen, digitale Inhalte, Rücksendekosten getrennt behandeln |
| Umsatzsteuer | die UID allein entscheidet nicht über Steuerfreiheit oder Unternehmereigenschaft (Prüfung über VIES, Plausibilität, Nachweis) |
| OSS | **10 Jahre** Aufbewahrung; Leistungsort; Schwelle 10.000 € für Fernverkäufe und elektronische Dienstleistungen gemeinsam |
| BaFG | Ausnahme für Kleinstunternehmen und Rolle bei erfassten Produkten getrennt beurteilen |
| CRA | **je Produkt**: Ist PPC Hersteller, Händler, Einführer oder nur Betreiber? Meldepflichten für aktiv ausgenutzte Schwachstellen getrennt; nicht pauschal auf interne Shop-Dienste anwenden |
| Data Act | Wechsel- und Portabilitätspflichten für Hosting-Dienste |
| DSA | Hosting getrennt vom eigenen Warenverkauf |
| NISG 2026 / NIS-2 | alle RZ- und IT-Dienstleistungen, nicht nur den Shop |
| Entsorgung | Rücknahmepflicht des Händlers und entgeltliche Abfallübernahme getrennt |
| GPS | Verhältnismäßigkeit, DSFA, Beschäftigtendatenschutz |
| Passwortsafe | Haftung, Aufbewahrung, Zugriff auf fremde Zugangsdaten, Vertrag |
| Newsletter, Bewertungen | Rechtsgrundlage auch für Bewertungsaufforderungen (§ 174 TKG 2021) |
| Gewährleistung | freiwillige Gutschriften (z. B. 10 % bei Defekt) von gesetzlichen Ansprüchen abgrenzen |
| Lizenzen | **nur eigene** Texte unter CC0; fremde Produktbilder, Herstellerunterlagen und AGB-Vorlagen behalten ihre Lizenz und werden gekennzeichnet |

## 42 Geschäftsregeln und Abläufe (Korrekturen 1.0.5)

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](../docs/47-ablaeufe-rueckfaelle.md) (alle, besonders A-05 und A-06).

Neu in 1.0.5 (Prüfung RV-001, RV-008, RV-031 bis RV-060). Wo frühere Kapitel etwas anderes sagen, gilt dieses Kapitel.

### 1. Erstattungen (RV-001)

§ 14 Abs 1 FAGG verlangt bei einem Rücktritt die Rückzahlung **mit demselben Zahlungsmittel**, außer der Verbraucher hat **ausdrücklich etwas anderes vereinbart** und ihm entstehen keine Kosten. Die bisherige Vorgabe „keine Erstattung über Stripe oder mPAY24“ ist damit nicht in jedem Fall haltbar und wird ersetzt:

1. **Bevorzugt** wird die Rücküberweisung auf das Bankkonto, **wenn sie zulässig und vereinbart ist** (Firmenkunden immer; Verbraucher, die beim Rücktritt „Erstattung auf mein Bankkonto“ ausdrücklich wählen, ERSTATTUNGSWEG_VEREINBART).
2. **Jedes Zahlungs-Plugin muss Erstattungen können.** Das Plugin-Protokoll `pay-plugin/1` bekommt die Befehle `erstattung_anlegen` (Zahlungsreferenz, Betrag, Währung, `erstattung_id`, Grund) und `erstattung_status`. Teil- und Mehrfacherstattungen bis zur Höhe der Zahlung sind erlaubt.
3. Erstattet wird **entweder über den ursprünglichen Anbieter oder über die ausdrücklich vereinbarte Alternative**, nie über beides.
4. **Gemeinsamer Abgleich:** Vor jeder Erstattung prüft ppc-pay die Summe aus bereits erstatteten Beträgen, Rückbuchungen (Chargeback, Dispute, Rücklastschrift) und Rücküberweisungen. Ist die Zahlung schon zurückgebucht, wird nicht mehr erstattet. Ein Abgleich Bank ↔ Stripe ↔ Journal läuft täglich (Kap. 41, SIC-02).
5. **Kundenguthaben bleibt** als Angebot („stehen lassen und später verwenden“), ist aber **nie Voraussetzung** für die Erfüllung eines gesetzlichen Rückzahlungsanspruchs. Wählt der Verbraucher nichts, wird automatisch auf das ursprüngliche Zahlungsmittel erstattet.
6. **Frist:** spätestens 14 Tage nach Eingang der Rücktrittserklärung. PPC darf zurückhalten, bis die Ware zurück ist oder der Nachweis der Rücksendung vorliegt (§ 14 Abs 3 FAGG).
7. Erstattungen folgen dem Muster für externe Nebenwirkungen (Kap. 40): Absicht speichern, mit `erstattung_id` beim Anbieter auslösen, Ergebnis speichern, bei „unklar“ abgleichen statt wiederholen.
8. Erstattungen bis 1.000 € sind Admin-Stufe 3, darüber Stufe 4 (Kap. 41).

O-49 ist damit beantwortet; die Vereinbarung R-41 bleibt für den Wunschweg Bankkonto.

### 2. Wirtschaftlichkeit kostenloser Leistungen (RV-008)

Die Zustellstaffel und die kostenlose Zustellung für Kunden mit Abnahmevertrag **bleiben**. Neu ist, dass jede kostenlose Leistung **intern gerechnet** wird.

Beispiel: Ware 500 € netto mit 20 % Aufschlag ergibt rund 83 € Rohertrag. Eine Zustellung mit 2,5 h einfacher Fahrzeit kostet hin und zurück 5 h; mit dem internen Satz von 75 €/h sind das 375 €, dazu bei rund 400 km × 0,35 € = 140 €. Der Deckungsbeitrag dieser Lieferung wäre rund −432 € (ohne Einrichtung und Zahlungsgebühren). Der Zeitwert ist keine Barausgabe, zeigt aber den Verzicht.

**Drei Kalkulationsebenen:**

| Ebene | Berücksichtigt |
|---|---|
| Gestehungspreis | effektiver EK, Zoll, Transport, Paketabgabe (Vorgabe Wolfgang, unverändert) |
| **Deckungsbeitrag** | Gestehungspreis + Zahlungsgebühren + Rabatte + erwartete Rückgaben + **Zustellkosten** (Fahrzeit hin und zurück × interner Stundensatz + km × km-Satz) |
| Betriebliche Wirtschaftlichkeit | zusätzlich Arbeitszeit, Infrastruktur, Lager, sonstige Kosten |

Die Admin-App zeigt je **Bestellung**, je **Kunde** und je **Quartal** den Deckungsbeitrag. Liegt er bei einem Kunden über zwei Quartale unter null, entsteht eine Aufgabe „Kundenbeziehung prüfen“. Eine Regel wird dadurch **nicht** automatisch geändert. Interner Stundensatz **75 €/h** und km-Satz **0,35 €/km** (entschieden 8.12.2026, O-83; Elektrofahrzeuge; in der Admin-App änderbar).

### 3. Preise

**Aufschlag ist nicht Marge:**

| EK | Aufschlag | VK | Marge |
|---|---|---|---|
| 100 € | 10 % | 110 € | 9,09 % |
| 100 € | 20 % | 120 € | 16,67 % |
| 100 € | 25 % | 125 € | 20,00 % |
| 100 € | 50 % | 150 € | 33,33 % |

```
Aufschlag:  VK = Gestehungspreis × (1 + Aufschlag)
Marge:      VK = Gestehungspreis ÷ (1 − Marge)
```

Kap. 07 rechnet den Listenpreis weiter mit **Aufschlag**; die Schutzregel heißt ab jetzt **Mindestaufschlag** (bisher „Mindestmarge“) und meint den Aufschlag auf den Gestehungspreis. Zusätzlich gilt ein **Mindestdeckungsbeitrag je Bestellung nach Anwendung aller Vergünstigungen** **5 % des Nettoumsatzes** (entschieden 8.12.2026, O-83).

**Automatische Preisfreigabe:** Die Grenze ±5 % wird immer gegen den **zuletzt manuell freigegebenen Referenzpreis** gerechnet, nicht gegen den letzten veröffentlichten Preis. Mehrere kleine Schritte summieren sich damit nicht unbemerkt.

**Statische Seiten:** Jede veröffentlichte Seite trägt Preisversion und Zeitpunkt. **Verbindlich ist der Preis, den ppc-core beim Hinzufügen in den Warenkorb und erneut in der Kasse berechnet**; weicht er ab, sieht der Kunde einen Hinweis vor dem Kauf.

**Vergünstigungen – Begriffe:**

| Begriff | Was es ist | Steuer |
|---|---|---|
| Rabatt (Produkt, Gruppe, Kunde, Zahlart) | Minderung des Preises | mindert die Bemessungsgrundlage |
| Aktionscode (z. B. BlackFriday27) | zeitlich begrenzter Rabatt für alle | wie Rabatt |
| Rabattgutschein (virtuelle Artikelnummer, absolut oder Prozent) | Rabatt für einen Kunden | wie Rabatt |
| **Wertgutschein** | Zahlungsmittel, kein Rabatt | Einzweck- oder Mehrzweckgutschein (Gutschein-Richtlinie (EU) 2016/1065, ins UStG übernommen; genaue Stelle prüft die Steuerberatung) |
| **Kundenguthaben** | Forderung des Kunden an PPC | keine Steuer bei Entstehung |

**Reihenfolge und Kombination:** Produkt → Gruppe → Kunde → Aktionscode bzw. Rabattgutschein (höchstens einer je Bestellung) → Zahlart. Wertgutschein und Guthaben sind Zahlung und kommen danach. Rabatte auf die ganze Bestellung werden **anteilig nach Netto je Steuersatz** auf die Positionen verteilt. Bei **Teillieferung und Teilrückgabe** wird der Rabatt anteilig mit zurückgerechnet. **Angebote** halten ihren Preis bis zum Ende ihrer Gültigkeit (Standard 14 Tage), auch wenn sich der Listenpreis ändert.

### 4. Beschaffung und Bestand

> **Verbindlich (seit 1.0.18):** Die Auswahlregel mit **Lieferantenkategorien** (bevorzugt, nur wenn nötig, vermeiden) und die **Lagerregel je Artikel** stehen in [48](../docs/48-admin-aufgaben-lager-lieferanten.md). Die Kategorie kommt vor dem Preis; der folgende Absatz gilt nur noch **innerhalb** einer Kategorie.

**Eine Beschaffungsregel** (ersetzt die unterschiedlichen Aussagen in Kap. 07 und 09): Unter den Quellen, die den **zugesagten Liefertermin** einhalten, gewinnt der niedrigste effektive EK; hält keine den Termin, gewinnt die schnellste, und der Kunde wird informiert. Wolfgang kann im Einzelfall anders wählen.

**Distributor ist kein Lager:** Verfügbarkeit beim Distributor heißt `lieferbar_extern` mit Lieferzeit; sie zählt **nicht** als eigener Bestand, wird nicht inventiert und nicht bewertet (Kap. 38 korrigiert).

### 5. Bestellung, Vertrag, Lieferung, Rechnung, Zahlung getrennt

| Schritt | Ereignis | Wirkung |
|---|---|---|
| Bestellung des Kunden | BESTELLUNG_EINGEGANGEN | Angebot des Kunden; Eingangsbestätigung (noch kein Vertrag) |
| Vertragsschluss | AUFTRAG_ANGENOMMEN | Auftragsbestätigung; bei Bestellgrenze erst nach Freigabe |
| Lieferung bzw. Leistung | LIEFERUNG, UEBERGABE | Gefahrübergang, Gewährleistungsbeginn |
| Rechnung | VERKAUF (Rechnung) | Umsatz, Beleg |
| Zahlung | siehe unten | Forderung ausgeglichen |

**Zahlungsstatus:** `autorisiert` (Anbieter hat zugesagt) → `eingegangen` (Anbieter bestätigt Zahlung) → `gutgeschrieben` (Geld auf dem Bankkonto von PPC) → optional `zurückgebucht`. Versand ist ab `eingegangen` erlaubt; als **endgültig** gilt eine Zahlung erst bei `gutgeschrieben` und nach Ablauf der üblichen Rückbuchungsfrist.

**Bestellgrenze kumuliert:** Die Grenze (Standard 1.000 €) gilt für **offene Bestellungen + offene Forderungen + neuen Warenkorb** zusammen, nicht je Warenkorb.

### 6. Auftragsakte mit parallelen Teilzuständen

Ein Auftrag ist keine lineare Folge. Jeder Auftrag hat eine **Auftragsakte** mit eigenen Teilzuständen:

| Teil | Zustände (Beispiele) |
|---|---|
| Vertrag | eingegangen, angenommen, storniert |
| Zahlung | offen, autorisiert, eingegangen, gutgeschrieben, zurückgebucht |
| Beschaffung | offen, bestellt, teilweise eingetroffen, vollständig |
| Lieferung | geplant, unterwegs, teilweise übergeben, übergeben |
| Rechnung | nicht erstellt, erstellt, korrigiert |
| Archivierung | ausstehend, im WORM, gesiegelt |

Die Akte zeigt immer die **nächste erforderliche Aktion**. Die Zustandsmodelle sind im Code festgelegt; Admin-Anzeige und Doku werden daraus erzeugt (Kap. 35).

### 7. Zentrale Aufgabenliste

Die **Startseite der Admin-App** ist „Offene Punkte“ (seit 1.0.18, mit Ticket im IT-Ticketsystem und Katalog aller Typen in [48](../docs/48-admin-aufgaben-lager-lieferanten.md) Abschnitt 2), automatisch aus allen Abläufen: Zahlungsabweichung prüfen, Wareneingang kontrollieren, Seriennummern erfassen, Zustellungen bündeln, Angebot freigeben, Monatsexport freigeben, unklare Zahlungen, Fristen (Rücktritt, Gewährleistung), Integritätswarnungen. Jede Aufgabe verlinkt in die betroffene Auftragsakte.

### 8. Mail: angenommen ist nicht zugestellt

| Zustand | Quelle | Bedeutung |
|---|---|---|
| `angenommen` | M-Con-Ereignis `sent` (SMTP 250 beim eigenen Server) | verschickt |
| `zugestellt` | Annahme durch den Mailserver des Empfängers, soweit gemeldet | beim Empfänger angekommen |
| `abgewiesen` | Bounce | nicht angekommen; Aufgabe in der Admin-App |
| gelesen | wird **nicht** erfasst (keine Lesebestätigung, kein Zählpixel) | – |

Das Journal-Ereignis heißt ab 1.0.5 `MAIL_ANGENOMMEN` (bisher MAIL_ZUGESTELLT) und wird bei bekannter Zustellung um `MAIL_ZUGESTELLT` ergänzt. Rechtlich wichtige Erklärungen liegen zusätzlich im Kundenkonto.

### 9. Web: Formulare, Sitzung, Skripte

1. **GET nur zum Anzeigen, POST zum Ändern.** Links aus Mails (Double-Opt-in, Abmeldung, Alarm löschen) öffnen eine Seite mit einer Schaltfläche; erst der POST wirkt. So lösen Mail-Scanner, die Links vorab öffnen, nichts aus.
2. **Rücksprung von Zahlungsseiten:** Das Sitzungscookie bleibt `SameSite=Strict`. Die Rücksprungseite `konto.ppcshop.online/kasse/zurueck` braucht keine Sitzung: Sie zeigt den Status anhand eines signierten, kurzlebigen Rücksprung-Tokens und lädt sich dann selbst neu (gleiche Site, das Cookie wird mitgesendet). Szenario ZAH-20 testet das mit Stripe in Chrome, Safari und Firefox.
3. **Progressive Enhancement statt „alles ohne JavaScript“:** Katalog, Suche, Warenkorb, Widerruf und Konto-Lesen gehen ohne JavaScript. Passkeys, Zahlungsseiten der Anbieter, Zustellseite und Live-Verfolgung brauchen JavaScript; das steht so in Kap. 03 und 23.
4. **CSV (entschieden 8.12.2026, O-84):** Eine CSV-Datei wird nicht als geprüft angesehen. Der **angemeldete Kunde lädt sie selbst auf der Webseite in seinen Warenkorb** hoch (Artikelnummer, Menge; Größe und Zeilen begrenzt, keine Formeln). Er sieht das Ergebnis im Warenkorb und bestellt wie sonst. CSV per Mail gibt es nicht.

### 10. Anlagenverzeichnis statt „Digitaler Zwilling“ (RV-029)

Das Produkt heißt ab 1.0.5 **„PPC Anlagenverzeichnis“** (Untertitel: Lebenszyklus- und Sicherheitsübersicht). Es ist kein laufend synchronisierter digitaler Zwilling im technischen Sinn. Die Bewertung je Gerät:

| Status | Bedeutung |
|---|---|
| Grün | unterstütztes Gerät, bekannter angemessener Aktualisierungsstand |
| Orange | Unterstützungsende naht oder Aktualisierung nötig |
| Rot | kritische bekannte Schwachstelle oder Unterstützungsende erreicht |
| Grau | Informationen fehlen oder sind nicht geprüft |

Je Gerät stehen **Datum und Quelle der letzten Prüfung** und getrennt: Hersteller-Support, installierter Softwarestand (nur wenn bekannt), bekannte Schwachstellen. „Hersteller liefert noch Updates“ heißt nicht „Gerät ist aktuell“. Der Bericht trägt keinen eigenen Hash; Prüfung über das Manifest (Kap. 40).

### 11. Kleinere Unstimmigkeiten und ihre Korrektur

| Fundstelle | Problem | Korrektur in 1.0.5 |
|---|---|---|
| 01, 19, O-38 | Miete und Leasing in alten Anforderungen | aktive Anforderungen bereinigt; Verweise nur noch als „nicht angeboten“ |
| 03 | statische Seite kann alten Preis zeigen | Abschnitt 3 (Preisversion, verbindlich in Warenkorb und Kasse) |
| 03, 23 | „ohne JavaScript“ gegen Passkeys, Zahlung | Abschnitt 9.3 |
| 04 | SameSite=Strict beim Rücksprung | Abschnitt 9.2 |
| 04, 05 | zustandsändernde GET-Links | Abschnitt 9.1 |
| 05, 34, 35 | pgvector und pg_trgm nicht im Schema | Kap. 05 ergänzt (Erweiterungen in eigener Rolle, Schema `suche`) |
| 05, 09 | kurzlebige QR-Tokens und dauerhafte Etiketten vermischt | Kap. 41 Abschnitt 2 (zwei Referenzarten) |
| 06 | Hash-Format nicht genau festgelegt | Kap. 40 Hash-Vertrag |
| 06 | Verkauf vor Vertragsschluss | Abschnitt 5 |
| 07 | Aufschlag = Marge | Abschnitt 3 |
| 07, 09 | günstigster gegen schnellster Distributor | Abschnitt 4 |
| 08 | 1.000 € je Warenkorb | Abschnitt 5 (kumuliert) |
| 08 | Zahlungsbestätigung gleich Geldeingang | Abschnitt 5 (Zahlungsstatus) |
| 09 | Passkey als Geräte-ID | Kap. 41 Abschnitt 2 |
| 09 | Druckkontrolle nur am Bild | Kap. 41 Abschnitt 2 (wöchentlicher Scan) |
| 11 | `sent` als zugestellt | Abschnitt 8 |
| 12 | 7 Jahre für alles | Kap. 39 (Frist je Dokumentart, OSS 10 Jahre) |
| 12 | PDF/A und E-Rechnung gleichgesetzt | Kap. 40 (ein Datenmodell, getrennte Prüfungen) |
| 17 | Woche 0 nennt alte Planversion | Versionsangabe nur noch in README; `gesamt/erzeugen.sh` prüft Gleichstand |
| 22 | GPS ohne DSFA | DSFA für Zustellung mit Standort wird Pflicht vor Start 3 (V-30) |
| 26 | Gesamttest vor jedem Rollout gegen Kap. 36 | Kap. 26 verweist auf Kap. 41 Abschnitt 7 (Prüfung nach Bereich) |
| 26 | Apps im Gesamttest | App-Tests ruhen, bis Apps gebaut werden |
| 30 | Git-Spiegel als Sicherung | Kap. 41 Abschnitt 6 (unveränderbare Stände) |
| 33 | Proben ohne Überschneidungsschutz | Kap. 41 Abschnitt 9 |
| 34 | KI ohne Personendaten, liest aber Mails | Kap. 41 Abschnitt 10 |
| 35 | CSV nicht absicherbar | Abschnitt 9.4 |
| 36 | Rückfalltest nach Versionsnummer | Kap. 41 Abschnitt 7 (nach Risiko) |
| 37 | Bericht enthält eigenen Hash | Kap. 40 (Manifest) |
| 38 | Distributor als Lager | Abschnitt 4 |

## 43 Erweiterungskatalog

Neu in 1.0.5 (Prüfung RV-061 bis RV-068). Ideen, die **nicht** zum Start gehören. Jede Idee kommt erst in den Umsetzungsplan, wenn Wolfgang sie freigibt und die Startstufe 5 abgenommen ist. Bestehende Servicedienste (Anlagenverzeichnis, Zero-Touch-Nachbestellung, KI-Konfigurator) bleiben in Kap. 37.

| Nr. | Idee | Nutzen | Baut auf | Aufwand (grob) |
|---|---|---|---|---|
| X-01 | **Digitaler Produkt- und Sicherheitsausweis** je verkauftem Gerät: Seriennummer, Anschaffung, Hersteller, Garantie, Update-Zeitraum, Zubehör, Dokumentation, Servicehistorie; maschinenlesbar (JSON, signiert), abrufbar über das Geräte-Etikett mit Berechtigung | Kunde und Techniker haben alles an einer Stelle; Basis für CRA-Informationen | Geräteakte, Etikett-Referenz (Kap. 41) | 1–2 Wochen |
| X-02 | **Rückruf-Assistent**: betroffene Modelle, Chargen, Seriennummern mit verkauften Geräten abgleichen und Kunden gezielt verständigen | Produktsicherheit (GPSR), schnelle Reaktion | Journal (Charge, Seriennummer, Lieferant) | 1 Woche |
| X-03 | **IT-Investitionsplanung** für Firmenkunden: voraussichtlicher Ersatzbedarf für 12, 24, 36 Monate aus dem Anlagenverzeichnis | Kunde plant Budget; PPC sieht künftige Nachfrage | Anlagenverzeichnis | 1 Woche |
| X-04 | **Zustelltage nach Region**: günstigere oder kostenlose Sammelzustellung am nächsten regulären Zustelltag der Region | weniger Fahrten, bessere Wirtschaftlichkeit (Kap. 42) | Zustellstaffel, Routenplanung | 1 Woche |
| X-05 | **Virtuelles Kundenlager**: vereinbarter Mindestbestand (Toner, Ersatzteile, Standardgeräte) für Vertragskunden; Nachbestellung erst als Vorschlag, später nach Rahmenvertrag | Bindung der Vertragskunden | Lager, Zero-Touch | 2 Wochen |
| X-06 | **Verifizierbare Kundenakte zum Mitnehmen**: ganze Geräte- und Belegakte als signiertes Exportpaket | Unabhängigkeit des Kunden von PPC | Prüfpaket (Kap. 40) | im Start enthalten (Kap. 39 Regel 5); Ausbau 0,5 Wochen |
| X-07 | **Konfigurationspass** für Server und Arbeitsplätze: tatsächlich gelieferte Hardware, Firmware, Betriebssystem, vereinbarte Konfiguration, versioniert | verlässliche Wartung und Erweiterung | Geräteakte, Einrichtung vor Ort | 1–2 Wochen |
| X-08 | **Geschäftssimulator**: neue Preis-, Rabatt-, Zustell- und Beschaffungsregeln gegen anonymisierte historische Vorgänge rechnen; vor Freigabe zeigt er betroffene Kunden, Umsätze, Deckungsbeiträge | verhindert unerwartete Verluste durch Regeländerungen | Journal, anonymisierte Daten (Kap. 39 Regel 8), Kalkulationsebenen (Kap. 42) | 2 Wochen |
| X-09 | **Hochrisiko-KI im Sortiment** (neu 1.0.11): Händler- bzw. Einführerpflichten nach Art 23, 24 KI-VO (CE nach KI-VO, Konformitätserklärung, Gebrauchsanweisung und Registrierung prüfen, Lagerung, Meldung an Anbieter und Behörde) | Sortiment mit Zutritts-, Personal- oder Bonitätssoftware | Herstellerakte, KI-Akte ([44](../docs/44-herstellerpflichten-konformitaet.md) Abschnitt 8), H-11 | 1 Woche |
| X-10 | **OCI-Punchout und cXML** (SV-07, „später“, Vorgabe 8.12.2026): Firmenkunden bestellen aus ihrem eigenen Einkaufssystem (SAP, Coupa u. a.); Shop als Punchout-Katalog, Warenkorb zurück ins Einkaufssystem, Bestellung per cXML oder OCI | große Firmenkunden mit Einkaufssystem | Firmenkonto, Freigaben, API (O-31) | 2–3 Wochen je Standard, Anbindung je Kunde 1–3 Tage |

**Empfohlene Reihenfolge:** X-08 (schützt vor Fehlern in den eigenen Regeln), X-02, X-01, X-04, danach nach Nachfrage.

## 44 Herstellerpflichten und Produktkonformität

> **Neu in 1.0.10 (8.12.2026).** Entscheidung O-85 von Wolfgang Preier (8.12.2026, 16:59): „Ja, ich bin Hersteller mit allen Pflichten und Rechten.“ Dieses Kapitel ordnet **alle** bekannten EU-Regelungen, die PPC als Hersteller, Händler, Einführer, Verpackungserzeuger, Hosting-Anbieter und Betreiber treffen, und legt für jede fest, was der Shop dafür tut. Die vollständige Verpackungsverordnung steht in [45](../docs/45-ppwr-verpackung.md), die Lieferkette der eigenen Software und die Sicherheitsnachweise in [46](../docs/46-lieferkette-sicherheitsnachweise.md). Wo ältere Kapitel (03, 10, 14, 24, 29) weniger verlangen, gilt dieses Kapitel.

### 1 Grundsatz

1. **PPC ist Hersteller** für alles, was unter eigenem Namen oder eigener Marke in Verkehr kommt: Eigenbau-PCs, Arbeitsplätze, Server, Speicher- und Netzwerkgeräte aus Einzelteilen, Pakete mit geänderter Hardware, eigene Software, Software-Abos, die installierbare Web-App und später die Handy-Apps, Verpackungen mit Pinguin-Aufdruck.
2. **Alle Regelungen werden eingebaut, auch wenn eine Ausnahme für Kleinst- oder Kleinunternehmen gilt.** Das System kennt die Ausnahme (Feld `ausnahme_aktiv`), schaltet sie aber nur im Pflichtenkalender als „derzeit freiwillig“ und erfüllt die Pflicht trotzdem. Fällt die Ausnahme weg (Wachstum, Gesetzesänderung), ändert sich nur der Status, nicht der Ablauf.
3. **Jede Pflicht hat einen Ablauf, einen Nachweis und eine Frist.** Der Nachweis liegt in der Herstellerakte (Abschnitt 5), ist im Journal versiegelt ([06](../docs/06-journal.md)) und wird so lange aufbewahrt, wie die längste Frist verlangt (Regelfall 10 Jahre nach dem letzten Stück eines Modells).
4. **Regelungsradar:** Neue Rechtsakte, Durchführungs- und delegierte Rechtsakte und Normen werden vierteljährlich geprüft (Ablauf H-08). Jede Regel in der Tabelle unten hat ein Datum der letzten Prüfung.

### 2 Rollen von PPC je Produktgruppe

| Produktgruppe | Rolle | wichtigste Folgen |
|---|---|---|
| Eigenbau-PC, Arbeitsplatz, Server, NAS, Firewall-Gerät aus Einzelteilen | **Hersteller** | CE (Niederspannung, EMV, RoHS, bei Funkmodul RED), CRA als Produkt mit digitalen Elementen, GPSR, PHG, EAG-VO, Batterien, Ökodesign, REACH, Seriennummer, technische Unterlagen |
| Fertige Geräte anderer Hersteller, unverändert | **Händler** | Prüfen von CE, Anleitung, Kennzeichnung, Herstellerangaben (GPSR Art 12); Pflichtangaben im Shop (GPSR Art 19); Rücknahme EAG und Batterien; Meldung bei Risiko |
| Fertige Geräte, von PPC so verändert, dass Konformität oder Sicherheit berührt sind (z. B. anderes Netzteil, Funkmodul, eigene Firmware) | **Hersteller** (GPSR Art 13, CRA Art 22) | wie Eigenbau |
| Aufrüstung im Rahmen der Herstellerangaben (Speicher, SSD laut Handbuch) | Händler mit Dienstleistung | Dokumentation im Gerät (Abschnitt 6), keine neue Konformität |
| Ware aus Ländern außerhalb der EU direkt bezogen | **Einführer** | Name und Anschrift auf Gerät oder Verpackung, Prüfung der Herstellerunterlagen, EAG/Batterie/Verpackung als Erstinverkehrbringer |
| Eigene Software, Abos, Web-App, Apps, Admin- und Kunden-Dienste | **Hersteller** | CRA, PHG (Software ist Produkt), Barrierefreiheit (BaFG) für Dienste an Verbraucher, KI-VO als **Anbieter und Betreiber** der eigenen KI (Abschnitt 8) |
| Verpackungen | **Erzeuger** im Sinn der PPWR (Versand-, Service- und Transportverpackungen), **Hersteller** der Verpackung bei eigenem Aufdruck | [45](../docs/45-ppwr-verpackung.md) |
| Hosting, Colocation, Kundenlager mit Inhalten | **Hosting-Dienst** (DSA), **Datenverarbeitungsdienst** (Data Act) | Melde- und Abhilfeverfahren, Begründungen, Anbieterwechsel |
| Bewertungen, Fragen und Antworten im Shop | **Hosting-Dienst** (DSA) für fremde Inhalte | Melde- und Abhilfeverfahren, Begründungen ([35](../docs/35-verkauf-firmenfunktionen.md)) |
| Shop gegenüber Google, idealo, Geizhals, App-Stores | **gewerblicher Nutzer** (P2B-VO, DMA) | Rechte gegenüber Plattformen; keine Torwächter-Pflichten |
| Arbeitgeber | Arbeitgeber | KI-Kompetenz (KI-VO Art 4), Entgelttransparenz, Beschäftigtendatenschutz (V-30) |

### 3 Register aller Regelungen

Spalten: Rechtsakt, gilt ab (und künftige Stufen), betroffen als, Pflichten, **Umsetzung im Shop** (Modul, Ablauf), Stand. „Ausnahme“ zeigt eine Erleichterung für kleine Unternehmen, die PPC trotzdem erfüllt.

#### 3.1 Produktsicherheit und Konformität

| Rechtsakt | gilt ab | betroffen als | Pflichten | Umsetzung | Stand |
|---|---|---|---|---|---|
| Rechtsrahmen CE: VO 765/2008, Beschluss 768/2008, Marktüberwachungs-VO 2019/1020 | gilt | Hersteller, Einführer, Händler | Konformitätsbewertung, CE, Anschrift, Zusammenarbeit mit Behörden; verantwortlicher Wirtschaftsakteur in der EU (Art 4 VO 2019/1020) | Herstellerakte, Ablauf H-01 | geprüft 8.12.2026 |
| Niederspannungs-RL 2014/35 (AT: NspGV 2015) | gilt | Hersteller | Sicherheit nach EN IEC 62368-1, Modul A, technische Unterlagen, EU-Konformitätserklärung, CE | H-01; Bauregeln je Modellfamilie (Abschnitt 4) | geprüft |
| EMV-RL 2014/30 (AT: EMVV 2015) | gilt | Hersteller | EN 55032, EN 55035, EN IEC 61000-3-2/-3-3; Modul A | H-01; Erstprüfung je Modellfamilie im Prüflabor (V-42) | geprüft |
| RoHS-RL 2011/65 mit 2015/863 | gilt | Hersteller | Stoffgrenzen, Erklärungen der Teilelieferanten, EN IEC 63000 | Lieferantenerklärung je Teil (H-05) | geprüft |
| Funkanlagen-RL 2014/53 (RED) und delegierte VO 2022/30 (Cybersicherheit, EN 18031-1/-2/-3) | gilt (DA seit 1.8.2025) | Hersteller, sobald WLAN-, Bluetooth- oder Mobilfunkmodul verbaut ist | Gesamtgerät ist Funkanlage; Modul-Zertifikat allein genügt nicht; Cybersicherheitsanforderungen | H-01 mit RED-Prüfpfad; Regel: **nur vorzertifizierte Module**, Einbau nach Integrationshandbuch; Antennen unverändert | geprüft; Ablösung des DA durch den CRA beobachten |
| Produktsicherheits-VO 2023/988 (GPSR) | 13.12.2024 | Hersteller, Händler, Online-Verkauf | Risikoanalyse, technische Unterlagen, Typ-/Serienkennung, Kontaktangaben, Warnhinweise in Deutsch, Unfallmeldung über Safety Business Gateway, Rückruf mit Rückrufanzeige, Online-Pflichtangaben (Art 19) | Pflichtblöcke auf der Produktseite (Abschnitt 7), H-03 Marktbeobachtung, H-04 Rückruf | geprüft |
| Produkthaftungs-RL 2024/2853 (AT: PHG 2026) | 9.12.2026 (Umsetzungsfrist) | Hersteller von Geräten und Software | Haftung auch für Software, Updates und fehlende Sicherheitsupdates; Offenlegung von Beweismitteln | Herstellerakte als Beweismittel, Update-Nachweise ([46](../docs/46-lieferkette-sicherheitsnachweise.md)); Versicherung (V-45) | V-40 |
| Cyber Resilience Act VO 2024/2847 | Meldepflichten 11.9.2026, alles 11.12.2027 | Hersteller von Eigenbau-Geräten **und** eigener Software | Sicherheitsanforderungen Anhang I, Schwachstellenbehandlung, SBOM, Support-Zeitraum mindestens 5 Jahre, Meldung an ENISA/CSIRT (24 h, 72 h, 14 Tage bzw. 1 Monat), technische Dokumentation Anhang VII, Konformitätserklärung, CE; Sorgfalt bei eingebauten Komponenten Dritter (Art 13 Abs 5); Updates 10 Jahre abrufbar | [46](../docs/46-lieferkette-sicherheitsnachweise.md), Transparenzseite [29](../docs/29-transparenz-cra.md); Einstufung je Produkt (Standard, wichtig Klasse I/II; Firewall-Geräte sind „wichtig“) (V-44) | geprüft |
| Maschinen-VO 2023/1230 | 20.1.2027 | – | betrifft PPC nicht (keine Maschinen); bei Rack-Hebetechnik o. Ä. neu prüfen | Regelradar | geprüft, nicht betroffen |
| Zwangsarbeits-VO 2024/3015 | 14.12.2027 | alle Wirtschaftsakteure | Verbot von Produkten aus Zwangsarbeit; Behörden können Rücknahme anordnen | Lieferantenerklärung (H-05), Rücknahmeablauf H-04 | geprüft |

#### 3.2 Umwelt, Stoffe, Rücknahme, Recycling

| Rechtsakt | gilt ab | betroffen als | Pflichten | Umsetzung | Stand |
|---|---|---|---|---|---|
| Verpackungs-VO 2025/40 (PPWR) | 12.8.2026 ff. | Erzeuger, Hersteller, Einführer, Händler, Versandhändler | vollständig in [45](../docs/45-ppwr-verpackung.md) | [45](../docs/45-ppwr-verpackung.md) | geprüft |
| WEEE-RL 2012/19 (AT: AWG 2002, EAG-VO) | gilt | Hersteller, Einführer, Fernabsatz in andere Länder | Registrierung im EDM, Teilnahme an einem Sammel- und Verwertungssystem, Mengenmeldung, Kennzeichnung (durchgestrichene Tonne, Herstellerkennung), Rücknahme 1:1 und 0:1 im Fernabsatz, Information der Kunden; für Fernabsatz an Verbraucher in anderen Ländern **Bevollmächtigter je Land** | H-06 Registrierungen, Mengenmeldung aus dem Lager, Rücknahme in Kap. 10 | geprüft |
| Batterie-VO 2023/1542 | Hersteller-Verantwortung seit 18.8.2025; Kennzeichnung (QR, Kapazität) ab 18.8.2026; Entnehmbarkeit Gerätebatterien ab 18.2.2027; Batteriepass ab 18.2.2027 | Hersteller (CMOS-Knopfzellen, Notebook-Akkus, **USV-Batterien**) | Registrierung, Rücknahme, Kennzeichnung, Konformität; **Batteriepass** für Industriebatterien über 2 kWh (größere USV-Anlagen); Sorgfaltspflichten nur für große Unternehmen | H-06; Batterie-Stammdaten je Teil; USV über 2 kWh nur mit Pass des Herstellers | geprüft |
| REACH VO 1907/2006 Art 33, Abfallrahmen-RL 2008/98 Art 9 (SCIP) | gilt | Hersteller, Einführer, Händler | Auskunft über SVHC über 0,1 % (Verbraucher: binnen 45 Tagen), SCIP-Meldung an ECHA für Erzeugnisse mit SVHC | SVHC-Feld je Teil, Antwortvorlage, SCIP-Nummer je Modell (H-05) | geprüft |
| POP-VO 2019/1021 | gilt | Hersteller | Grenzwerte persistenter Stoffe | Lieferantenerklärung | geprüft |
| Ökodesign Computer VO 617/2013 | gilt; Überarbeitung angekündigt | Hersteller Eigenbau-PC | Energieeffizienz (TEC), Informationspflichten auf der Webseite | Datenblatt je Modell, Pflichtblock Produktseite | geprüft, Überarbeitung beobachten |
| Ökodesign Server und Datenspeicher VO 2019/424 | gilt | Hersteller Eigenbau-Server | Effizienz Netzteil, Leerlauf, Betriebsbedingungen, **Firmware-Updates verfügbar halten**, Zerlegbarkeit, Informationen | Datenblatt, Firmware-Nachweis ([46](../docs/46-lieferkette-sicherheitsnachweise.md)) | geprüft |
| Ökodesign Standby VO 2023/826 | 9.5.2025 | Hersteller | Leistung im Aus-, Bereitschafts- und vernetzten Bereitschaftszustand | Messwert je Modell (V-42) | geprüft |
| Externe Netzteile VO 2019/1782 und VO 2025/2052 (USB-C, Logo) | gilt; 2025/2052 ab 14.12.2028 | Hersteller bei mitgelieferten Netzteilen | Effizienz, Kennzeichnung, Gleichteil-Ladegerät | Netzteil nur von Herstellern mit Erklärung; Piktogramm „mit/ohne Ladegerät“ | geprüft |
| Ladegerät-RL 2022/2380 (Funkanlagen) | Notebooks seit 28.4.2026 | Händler, Hersteller | USB-C, Angebot ohne Netzteil, Piktogramm | Artikelvarianten mit/ohne Netzteil, Pflichtblock | geprüft |
| Ökodesign und Energielabel Smartphones/Tablets VO 2023/1670, 2023/1669 | 20.6.2025 | Händler (Tablets, Telefone) | Energielabel mit Reparierbarkeitsklasse, EPREL-Daten | Label-Pflichtblock aus EPREL | geprüft |
| Energielabel-Rahmen VO 2017/1369, Displays 2019/2013 | gilt | Händler | Label und Datenblatt im Online-Angebot | Label-Pflichtblock | geprüft |
| ESPR VO 2024/1781 (Digitaler Produktpass, Vernichtungsverbot) | gilt; Produktgruppen über delegierte Rechtsakte; Vernichtungsverbot Textilien/Schuhe ab 19.7.2026 (mittlere ab 2030, kleine ausgenommen) | Hersteller, Händler | Produktpass je Produktgruppe, sobald delegiert; Offenlegung vernichteter Ware (große Unternehmen) | Datenmodell Produktpass vorbereitet (Abschnitt 6), Vernichtungsregister freiwillig | Arbeitsplan beobachten |
| Reparatur-RL 2024/1799 (AT: BGBl I 60/2026) | 1.10.2026; Reparaturpflichten der Hersteller ab 31.7.2027 | Hersteller und Händler | Reparaturinformation, Ersatzteile zu fairen Preisen, keine Behinderung freier Werkstätten, Gewährleistungsverlängerung bei Reparatur | Reparaturseite je Modell, Ersatzteilliste, Kap. 10 | V-41 |
| Entwaldungs-VO 2023/1115 (EUDR) mit Änderung 2025 | große Unternehmen 30.12.2026, Kleinst- und Kleinunternehmen 30.6.2027 | Händler bzw. nachgelagerter Marktteilnehmer bei Papier und Holzwaren (Druckerpapier, Etiketten, Holzmöbel für Server-Räume); **Verpackung für ein anderes Produkt ist ausgenommen**, Druckerzeugnisse (Kap. 49) sind ausgenommen | nachgelagerte Marktteilnehmer und Händler brauchen **keine eigene Sorgfaltserklärung**; Angaben der Lieferanten (Referenznummern) aufbewahren und Behörden vorlegen | EUDR-Feld je Artikel (KN-Code, betroffen ja/nein, Referenz des Lieferanten), Prüfregel beim Import ([07](../docs/07-import-preis.md)) (V-46) | geprüft 8.12.2026 |

#### 3.3 Verbraucher, digitale Dienste, Daten

| Rechtsakt | gilt ab | betroffen als | Pflichten | Umsetzung | Stand |
|---|---|---|---|---|---|
| Digital Services Act VO 2022/2065 | 17.2.2024 | Hosting-Dienst (Hosting, Kundenlager, Bewertungen, Fragen) | Kontaktstelle (Art 11, 12), AGB mit Moderationsregeln (Art 14), **Melde- und Abhilfeverfahren** (Art 16), **Begründung** jeder Sperre (Art 17), Meldung von Straftaten (Art 18); Transparenzbericht und Plattformpflichten (Art 15, 19 ff.) entfallen für Kleinst- und Kleinunternehmen | Meldeformular „Inhalt melden“ an jedem Fremdinhalt, Moderationsablauf in der Admin-App mit Begründungsvorlage, Kontaktstelle im Impressum; **Transparenzbericht trotzdem jährlich** auf `/offen/` | geprüft |
| Digital Markets Act VO 2022/1925 | gilt | gewerblicher Nutzer (Google, Apple, Microsoft) | keine eigenen Pflichten; Rechte: Datenzugang, eigene Zahlungswege in Apps, Seitenladen | Regelradar; bei den Apps ([25](../docs/25-kunden-app.md)) eigene Zahlung nutzen | geprüft, nicht verpflichtet |
| Data Act VO 2023/2854 | 12.9.2025; Gestaltung vernetzter Produkte ab 12.9.2026; **keine Wechselentgelte ab 12.1.2027** | Datenverarbeitungsdienst (Hosting, Colocation-Verwaltung), Verkäufer vernetzter Produkte | Wechsel des Anbieters (Art 23 ff.): Vertragsklauseln, Ausstiegsplan, Datenexport, Frist 30 Tage, Entgelte nur bis 12.1.2027; Informationen vor Kauf vernetzter Produkte (Art 3 Abs 2); PCs, Server, Tablets sind als „Inhaltsgeräte“ ausgenommen, Drucker und IoT-Geräte nicht | Wechselablauf und Export im Hosting ([19](../docs/19-abos-hosting.md)); Pflichtblock „Daten dieses Geräts“ bei vernetzten Produkten (Angaben des Herstellers, V-47) | V-31 |
| Verbraucherrecht: VRRL, Warenkauf-RL 2019/771, Digitale-Inhalte-RL 2019/770 (AT: FAGG, VGG; VerbRÄG 2026) | gilt; Widerrufsbutton seit 19.6.2026 | Verkäufer, Hersteller digitaler Leistungen | Gewährleistung, **Aktualisierungspflicht** für digitale Leistungen und Waren mit digitalen Elementen (§ 7 VGG) | Update-Nachweise ([46](../docs/46-lieferkette-sicherheitsnachweise.md)), Kap. 03, 10 | geprüft |
| EmpCo-RL 2024/825 (AT: VerbRÄG 2026) | 27.9.2026 | Händler, Hersteller | keine allgemeinen Umweltaussagen ohne Nachweis, Haltbarkeits- und Update-Angaben, harmonisierte Mitteilung (VO 2025/1960) | Prüfregel im Katalog: Umweltaussage nur mit Nachweis; Haltbarkeits-Label | geprüft |
| Green-Claims-RL | Vorschlag ruht (2025) | – | – | Regelradar | beobachten |
| Digital Fairness Act | Vorschlag 11.2026, Datum offen | Händler, Abo-Anbieter | erwartet: Verbot von Dark Patterns, einfache Kündigung von Abos, Preisangaben ohne „Tropfpreise“, Personalisierung | **jetzt schon** eingehalten: Kündigung mit einem Klick, alle Preise inklusive aller Kosten von Anfang an, keine Countdown-Tricks, keine vorangekreuzten Felder | beobachten |
| Barrierefreiheit RL 2019/882 (AT: BaFG) | 28.6.2025 | Anbieter von E-Commerce-Diensten; Hersteller von Computern (Hardware mit Betriebssystem) | WCAG 2.1 AA bzw. EN 301 549, Barrierefreiheitserklärung; **Computer mit Betriebssystem sind Produkte nach BaFG**: Eigenbau-PC braucht barrierefreie Informationen und Konformitätserklärung | Shop nach EN 301 549 ([23](../docs/23-gestaltung.md)); Eigenbau: Barrierefreiheit über das Betriebssystem und eine Anleitung im Kontrastformat (V-28) | V-28 |
| P2B-VO 2019/1150 | gilt | gewerblicher Nutzer | Rechte gegenüber Preisportalen | Regelradar | geprüft |
| Geoblocking-VO 2018/302 | gilt | Händler | gleiche Bedingungen in der EU | Kap. 03 | geprüft |
| eIDAS 2.0 VO 2024/1183 (EUDI-Wallet) | Wallets bis Ende 2026; Annahmepflicht für regulierte Branchen und sehr große Plattformen ab Ende 2027 | freiwillig | – | Anmeldung und Altersnachweis per EUDI-Wallet als Erweiterung vorgesehen ([43](../docs/43-erweiterungskatalog.md)) | beobachten |
| KI-VO 2024/1689 mit KI-Omnibus VO 2026/1744 | Art 4, 5 seit 2.2.2025; GPAI seit 2.8.2025; Art 50 seit 2.8.2026; neue Verbote 2.12.2026; Hochrisiko Anhang III 2.12.2027, Anhang I 2.8.2028 | **Anbieter und Betreiber** der eigenen KI, Händler und Hersteller von Geräten mit KI, Arbeitgeber | Verbote, KI-Kompetenz, Hinweis auf KI und maschinenlesbare Kennzeichnung, keine Hochrisiko-Einsätze; Ausnahme: Erleichterungen für KMU | **vollständig in Abschnitt 8** (Rollen, Regeln, KI-Akte, H-11 bis H-14), Kennzeichnung ([34](../docs/34-ki-lokal.md)) | geprüft 8.12.2026 |
| DSGVO, ePrivacy, DSG | gilt | Verantwortlicher | Kap. 39, Vorfall 72 h ([46](../docs/46-lieferkette-sicherheitsnachweise.md) Abschnitt 9) | | geprüft |
| NIS2-RL 2022/2555 (AT: NISG 2026) | 2026 | RZ- und Hosting-Anbieter; Größenschwelle | V-32; Abläufe aus [46](../docs/46-lieferkette-sicherheitsnachweise.md) erfüllen die Meldepflichten auch, falls PPC betroffen wird | V-32 |
| Sofortzahlungs-VO 2024/886 | Empfängerüberprüfung seit 9.10.2025 | Zahler | Kap. 08 | | geprüft |
| MwSt (OSS), ViDA 2025/516 | gilt; ViDA ab 1.7.2030 | Händler | Kap. 12, 15 | | geprüft |

#### 3.4 Arbeitgeber und Unternehmen (kein Shop-Code, aber im Pflichtenkalender)

| Rechtsakt | gilt ab | Pflicht | Umsetzung |
|---|---|---|---|
| Entgelttransparenz-RL 2023/970 | 7.6.2026 (Umsetzung) | Gehaltsspanne in Stellenanzeigen, Auskunftsrecht; Berichte erst ab 100 Beschäftigten | Vorlage für Stellenanzeigen |
| CSRD/CSDDD (Omnibus 2025) | – | nicht betroffen (Größe) | Regelradar |
| CBAM, Konfliktmineralien VO 2017/821 | – | nicht betroffen (Schwellen) | Regelradar |
| Arbeitszeit, Beschäftigtendatenschutz | gilt | Kap. 17 V-30 | |

**Zur Abkürzung „DCA“ (O-89, erledigt 8.12.2026):** Gemeint war der **AI Act** (KI-Verordnung). Er ist jetzt vollständig in Abschnitt 8 eingebaut. Data Act, Richtlinie über digitale Inhalte und Digital Fairness Act bleiben wie oben.

### 4 Eigenbau-Geräte: Konformitätsweg

Für Eigenbau-PCs und -Server gilt der Weg „Modul A“ (interne Fertigungskontrolle) nach LVD, EMV, RoHS und, mit Funkmodul, RED. Der CRA verlangt für Standardprodukte ebenfalls nur Modul A; für „wichtige Produkte“ Klasse I (z. B. Firewall-Geräte, Router) Modul A nur mit harmonisierten Normen, sonst Baumusterprüfung.

| Schritt | Inhalt | Nachweis |
|---|---|---|
| Modellfamilie festlegen | Gehäuse, Netzteil, Mainboard-Familie, Kühlung, Funkmodul; Varianten (CPU, Speicher, SSD) innerhalb fester Grenzen | Modellblatt |
| Bauregeln | nur CE-gekennzeichnete Teile mit Erklärung; Netzteil mit eigener LVD/EMV-Erklärung; keine Änderung am Netzteil; Kabelführung, Erdung, Schirmung nach Gehäusehersteller | Bauanleitung je Familie |
| Erstprüfung | EMV-Messung und Sicherheitsprüfung je Modellfamilie in einem Prüflabor (Abstrahlung, Störfestigkeit, Oberschwingungen, Ableitstrom) (V-42) | Prüfbericht |
| Serienprüfung | je Gerät: Sichtprüfung, Schutzleiterprüfung (Gerät der Schutzklasse I), Funktionstest, Belastungstest 2 h, Firmware-Stand | Prüfprotokoll je Seriennummer |
| Risikoanalyse | GPSR und LVD: Gefahren (Strom, Hitze, Akku, Kanten, Lärm), Maßnahmen, Warnhinweise | Risikoanalyse je Familie |
| Cybersicherheit | CRA Anhang I: sichere Grundeinstellung (BIOS-Passwort, Secure Boot an, keine Standardpasswörter, BMC-Zugang nur mit eigenem Passwort je Gerät), Update-Weg für Firmware, Schwachstellenbehandlung, Geräte-SBOM | [46](../docs/46-lieferkette-sicherheitsnachweise.md) |
| Unterlagen | technische Unterlagen, EU-Konformitätserklärung (eine gemeinsame für alle Rechtsakte), Anleitung und Sicherheitsinformationen in Deutsch, Support-Zeitraum | Herstellerakte |
| Kennzeichnung | CE, Typ, Seriennummer, Hersteller mit Anschrift und Kontakt (Typenschild), WEEE-Tonne, Batteriehinweis | Etikett aus ppc-docgen |

### 5 Herstellerakte (Datenmodell)

Die Herstellerakte ist ein eigenes Schema `hersteller` in PostgreSQL. Dokumente liegen als PDF/A im Objektspeicher, ihre Hashes im Journal.

| Tabelle | Inhalt |
|---|---|
| `modell` | Modellfamilie, Rolle (Hersteller, Händler, Einführer), Rechtsakte (Liste), Konformitätsweg, Status (Entwurf, geprüft, freigegeben, gesperrt, ausgelaufen), Datum erstes und letztes Inverkehrbringen, Support-Ende |
| `konformitaet` | Erklärung (PDF/A, Version, Datum, Unterschrift mit Admin-Stufe 3), technische Unterlagen (Verweise), Prüfberichte, angewandte Normen mit Ausgabe |
| `teil` | Teil, Hersteller, Teilenummer, CE-Erklärung, RoHS, REACH-SVHC, Batterie, Funkmodul-Zertifikat, Lieferant, EUDR, Zwangsarbeitserklärung |
| `geraet` | Seriennummer, Modell, Stückliste mit Seriennummern der Teile, Firmware-Stände (BIOS, BMC, SSD, NIC), Prüfprotokoll, Kunde, Auslieferdatum, Standort (aus dem Anlagenverzeichnis, [37](../docs/37-servicedienste-ideen.md)) |
| `registrierung` | Art (EAG, Batterien, Verpackung, SCIP, EPREL, ENISA-Meldeplattform), Land, Nummer, gültig ab/bis, Bevollmächtigter |
| `pflicht` | Rechtsakt, Artikel, Pflicht, Frist, Ausnahme (ja/nein, freiwillig erfüllt), Ablauf, Verantwortlicher, letzte Prüfung |
| `vorfall` | Beschwerden, Unfälle, Meldungen an Behörden, Rückrufe, Zeitstempel je Frist |
| `produktpass` | vorbereitet für den Digitalen Produktpass nach ESPR und den Batteriepass: Kennung, Datenträger (QR), öffentliche und eingeschränkte Felder |

### 6 Abläufe

| Nr. | Ablauf | Auslöser | Schritte | Frist |
|---|---|---|---|---|
| H-01 | Modell freigeben | neue Modellfamilie oder wesentliche Änderung | Rolle bestimmen, Rechtsakte zuordnen (Assistent in der Admin-App aus der Pflicht-Tabelle), Teile mit Erklärungen, Erstprüfung, Risikoanalyse, Unterlagen, Konformitätserklärung, Support-Zeitraum, Freigabe mit Admin-Stufe 3, Siegel im Journal; erst dann ist das Modell im Shop bestellbar | vor dem ersten Verkauf |
| H-02 | Gerät bauen und ausliefern | Auftrag | Seriennummer, Stückliste mit Teile-Seriennummern scannen, Serienprüfung, Firmware aktualisieren und Stand speichern, Typenschild drucken, Konformitätserklärung und Anleitung beilegen (Papier oder QR, GPSR erlaubt digital nur zusätzlich) | je Gerät |
| H-03 | Marktbeobachtung | Beschwerde, Rücksendung mit Fehler, Meldung eines Kunden oder einer Behörde, Safety Gate | Erfassen, Bewerten (Risikograd nach Safety-Gate-Methode), Häufung erkennen (gleiches Teil, gleiche Charge), Maßnahme | laufend; Beschwerdeverzeichnis |
| H-04 | Unfall, Rücknahme, Rückruf | ernstes Risiko oder Unfall | Meldung über das Safety Business Gateway **unverzüglich**; Kunden je Seriennummer ermitteln, Rückrufanzeige (GPSR Art 36), Mail und Brief an alle Betroffenen, Abhilfe (Reparatur, Austausch, Erstattung), Rückrufseite auf `/offen/` | unverzüglich |
| H-05 | Lieferanten und Teile prüfen | neues Teil, neuer Lieferant, jährlich | CE, RoHS, REACH, Batterie, Funk, EUDR, Zwangsarbeit, Verpackungs-Erklärung (PPWR), Gültigkeit; Teil ohne Nachweis kann nicht in ein Modell | vor Verwendung |
| H-06 | Registrierungen | Start, neues Land im Fernabsatz, jährlich | EDM (EAG, Batterien, Verpackung), Sammel- und Verwertungssystem, Bevollmächtigte in anderen Ländern, SCIP, EPREL (falls PPC Lieferant mit Energielabel wird), ENISA-Meldeplattform | vor dem ersten Verkauf ins Land |
| H-07 | Mengenmeldungen | Quartal/Jahr | Elektrogeräte, Batterien, Verpackungen ([45](../docs/45-ppwr-verpackung.md)) aus Verkauf, Rücknahme, Lager; Export je System | nach Fristen des Systems |
| H-08 | Regelungsradar | vierteljährlich und bei Hinweis | EUR-Lex und RIS für alle Kennungen in `recht/quellen.tsv` abfragen (neue Fassung, neue delegierte Akte), Liste neuer Normen; Änderungen als Ticket; Pflicht-Tabelle aktualisieren | vierteljährlich |
| H-09 | Aufbewahrung | laufend | technische Unterlagen und Erklärungen 10 Jahre nach dem letzten Stück (CRA: 10 Jahre oder Support-Zeitraum, das Längere); WORM | 10 Jahre und mehr |
| H-10 | Support-Ende | 12 und 3 Monate vor Ende | Kunden informieren, Seite aktualisieren; Updates bleiben 10 Jahre abrufbar | CRA Art 13 |

### 7 Auswirkungen auf alle Bereiche

| Bereich | Auswirkung |
|---|---|
| Katalog ([07](../docs/07-import-preis.md)) | neue Pflichtfelder je Artikel: Rolle, Hersteller mit Anschrift und Kontakt, verantwortliche Person in der EU, Typ/Serie, Warnhinweise, CE, Energielabel/EPREL, Reparierbarkeit, Ersatzteile, Support-Zeitraum, Data-Act-Information, SVHC, EUDR, Batterie, Netzteil; **Artikel ohne vollständige Pflichtfelder sind nicht veröffentlichbar** |
| Produktseite ([03](../docs/03-webseiten-seda.md)) | Pflichtblöcke: GPSR Art 19 (Hersteller, Kontakt, Bild, Kennung, Warnhinweise), Energielabel, Reparatur, Support-Zeitraum, Konformitätserklärung zum Herunterladen, Rückruf-Hinweis |
| Lager und Wareneingang | Seriennummern der Teile, Prüfung der Kennzeichnung beim Eingang, Sperrlager für Rückrufware |
| Werkstatt | Bauplatz mit Prüfgeräten (Schutzleiter, Isolation), Prüfprotokoll in der Admin-App |
| Kundenkonto | Geräte mit Seriennummer, Unterlagen, Support-Ende, Sicherheitsmeldungen, Rückrufe |
| Rücknahme ([10](../docs/10-rueckgaben-guthaben.md)) | EAG- und Batterie-Rücknahme, Verpackungsrücknahme |
| Journal ([06](../docs/06-journal.md)) | Ereignisse MODELL_FREIGEGEBEN, GERAET_GEBAUT, RUECKRUF_BEGONNEN, MELDUNG_ABGESCHICKT, KI_EINSATZ_FREIGEGEBEN |
| Transparenzseite ([29](../docs/29-transparenz-cra.md)) | Konformitätserklärungen, Rückrufe, Transparenzbericht DSA |
| Admin-App | Herstellerakte, Pflichtenkalender (alle Fristen aller Kapitel in einer Liste), Rückruf-Assistent |
| Tests | Szenarien HER-01 bis HER-18 ([tests](../tests/szenarien.md)) |
| Zeitplan ([17](../docs/17-umsetzungsplan.md)) | neue Modulwoche H1 vor Stufe 1; Vorlaufpunkte V-42 bis V-47 |
| Kosten | Prüflabor je Modellfamilie (Richtwert 2.000 bis 6.000 €, Angebot einholen), Mitgliedschaften in Sammel- und Verwertungssystemen, Produkthaftpflichtversicherung |

### 8 KI-Verordnung vollständig (O-89)

> **Neu in 1.0.11 (8.12.2026).** Wolfgang Preier, 8.12.2026, 19:43: „Ich meinte AI Act, nicht DCA.“ Die KI-Verordnung (VO 2024/1689, KI-VO) wird deshalb nicht nur mit den Betreiberpflichten geführt, sondern vollständig: PPC als **Anbieter** der eigenen KI, als **Betreiber**, als **Händler und Hersteller** von Geräten mit KI und als **Arbeitgeber**. Stand der Fristen nach dem KI-Omnibus VO 2026/1744 (Amtsblatt 24.7.2026, in Kraft 27.7.2026); vor Start 1 mit dem Wortlaut abgleichen (V-48).

#### 8.1 Fristen

| Teil der KI-VO | gilt ab | betrifft PPC |
|---|---|---|
| Verbotene Praktiken (Art 5), KI-Kompetenz (Art 4) | 2.2.2025 | ja: Prüfung bei jedem KI-Einsatz (H-11), Schulung (H-14) |
| Neue Verbote durch den Omnibus: KI für nicht einvernehmliche intime Bilder und Darstellungen von Kindesmissbrauch (Art 5 Abs 1 lit ba, bb) | 2.12.2026 | Bildfunktionen der eigenen KI (keine geplant) und KI-Werkzeuge im Hosting-Angebot: Sperrregel und DSA-Ablauf |
| Allzweck-KI-Modelle (GPAI, Art 51 bis 56) | 2.8.2025; Aufsicht der Kommission seit 2.8.2026 | nur, wenn PPC ein Modell selbst in Verkehr bringt oder wesentlich verändert (8.4) |
| Transparenzpflichten (Art 50) | 2.8.2026 (nicht verschoben) | ja, ab dem ersten Tag des Shops: Hinweis auf KI, maschinenlesbare Kennzeichnung erzeugter Inhalte. Die Übergangsfrist bis 2.12.2026 gilt nur für Systeme, die vor dem 2.8.2026 schon auf dem Markt waren, also nicht für PPC |
| Hochrisiko nach Anhang III (eigenständige Systeme) | **2.12.2027** (vorher 2.8.2026) | nein, weil ausgeschlossen (8.3); Prüfung bleibt in H-11 |
| Hochrisiko nach Anhang I (KI als Sicherheitsbauteil in Produkten nach EU-Produktrecht) | **2.8.2028** (vorher 2.8.2027) | nur bei Eigenbau-Geräten mit KI-Sicherheitsfunktion (8.5) |
| Erleichterungen für KMU und kleine Midcaps (vereinfachte technische Dokumentation Art 11, vereinfachtes Qualitätsmanagement Art 63, niedrigere Bußgeldobergrenzen Art 99) | mit dem Omnibus | „Ausnahme“ im Sinn von Abschnitt 1, Punkt 2: geführt, aber die vollen Unterlagen werden trotzdem erstellt |
| Reallabore der Mitgliedstaaten | 2.8.2027 | freiwillig; Hinweis im Regelungsradar |

#### 8.2 Rollen von PPC nach der KI-VO

| Einsatz | Rolle | Begründung |
|---|---|---|
| `ppc-ki`: KI-Suche mit Antwort, Angebots-Konfigurator, Mailentwürfe, Auswertung Kaufverhalten, später Telefon und WhatsApp ([34](../docs/34-ki-lokal.md)) | **Anbieter** (Art 3 Nr 3) und **Betreiber** (Art 3 Nr 4) | PPC entwickelt das KI-System aus einem offenen Modell und nimmt es unter eigenem Namen in Betrieb. Dass das Modell von einem anderen stammt, ändert daran nichts. |
| Offenes Modell (z. B. Qwen) über ollama | **nachgelagerter Anbieter** (Art 3 Nr 68), **nicht** Anbieter des Modells | PPC verwendet das Modell unverändert oder nur mit kleiner Anpassung. Wird es mit erheblichem Rechenaufwand weitertrainiert (Richtwert der Kommission: mehr als ein Drittel des ursprünglichen Trainingsaufwands), wird PPC Anbieter eines GPAI-Modells; das ist ausgeschlossen (8.4) |
| Online-KI-Werkzeuge zum Programmieren und Gestalten | **Betreiber** | ohne Kundendaten ([34](../docs/34-ki-lokal.md), Grundsatz 1); KI-Kompetenz, Lizenz- und Herkunftsprüfung des erzeugten Codes ([46](../docs/46-lieferkette-sicherheitsnachweise.md)) |
| Geräte anderer Hersteller mit KI-Funktionen (KI-PCs, Kameras, Drucker, Software mit Assistent) | **Händler** (Art 3 Nr 7) | Händlerpflichten nach Art 24 gelten nur für Hochrisiko-KI. Für alle anderen: Herstellerangaben zur KI in die Produktseite übernehmen (Pflichtfeld `ki_funktion` mit Text des Herstellers) |
| KI-Software oder -Geräte direkt von außerhalb der EU | **Einführer** (Art 3 Nr 6) | nur relevant bei Hochrisiko-KI (Art 23); sonst wie Händler. Hochrisiko-KI wird nicht direkt eingeführt (Sortimentsregel) |
| Eigenbau-Gerät oder Paket mit vorinstallierter KI unter PPC-Name (z. B. „KI-Server“ mit ollama und Modell) | **Anbieter** des KI-Systems; beim Modell **Händler** | PPC bringt das System unter eigenem Namen in Verkehr. Das Modell bleibt das des Modellanbieters (Lizenz, Modellkarte, Urheberrechts-Strategie des Anbieters beilegen) |
| Hosting und Colocation, auf denen Kunden eigene KI betreiben | **keine Rolle** nach der KI-VO | Pflichten liegen beim Kunden; für rechtswidrige Inhalte gilt der DSA-Ablauf |
| Arbeitgeber | **Betreiber** | Keine KI für Einstellung, Beurteilung, Überwachung oder Aufgabenverteilung von Beschäftigten (8.3); Information der Beschäftigten vor jedem KI-Einsatz am Arbeitsplatz (Art 26 Abs 7 sinngemäß, auch wenn nicht Hochrisiko) |

#### 8.3 Verbote und Hochrisiko: feste Sortiments- und Einsatzregeln

Damit PPC bei der eigenen KI kein Hochrisiko-Anbieter wird, gelten diese Regeln. Jede Ausnahme braucht eine Entscheidung von Wolfgang Preier und einen neuen Durchlauf von H-11.

1. **Keine verbotene Praktik (Art 5):** keine unterschwellige oder manipulative Beeinflussung, kein Ausnutzen von Alter, Behinderung oder Notlage, keine Bewertung von Personen nach sozialem Verhalten, keine Emotionserkennung am Arbeitsplatz, keine biometrische Kategorisierung, keine Erzeugung intimer Bilder oder von Missbrauchsdarstellungen. Konkret im Shop: keine KI-gesteuerten Countdown- oder Knappheitstexte, keine Preis- oder Textanpassung nach erkannter Stimmung oder Verletzlichkeit.
2. **Keine Kreditwürdigkeitsprüfung oder Bonitätsbewertung natürlicher Personen mit KI (Anhang III Nr 5 lit b).** Zahlungsarten, Kundensperre bei Nichtzahlung, Zahlungsziel und Limits entscheiden **feste Regeln** in ppc-core ([42](../docs/42-geschaeftsregeln-ablaeufe.md)), nie die KI. Betrugserkennung wäre ausgenommen, wird aber ebenfalls mit festen Regeln gemacht.
3. **Keine KI im Personalwesen (Anhang III Nr 4):** keine Auswahl von Bewerbungen, keine Leistungsbewertung, keine Aufgabenzuteilung nach persönlichem Verhalten.
4. **Keine biometrische Erkennung (Anhang III Nr 1):** keine Gesichtserkennung bei Abholung oder im Büro; Ausweisprüfung macht ein Mensch.
5. **Keine KI in Sicherheitsfunktionen kritischer Infrastruktur (Anhang III Nr 2)** im Rechenzentrum: Stromabschaltung, Kühlung, Zutritt werden von festen Regeln und Menschen gesteuert. KI darf Auffälligkeiten melden, aber nicht schalten.
6. **Einstufung nach Art 6 Abs 3 dokumentieren:** Für jeden KI-Einsatz hält die KI-Akte fest, warum er nicht unter Anhang III fällt. Fiele ein Einsatz unter Anhang III und hielte PPC ihn trotzdem für nicht hochriskant, müsste er vor dem Einsatz in der EU-Datenbank registriert werden (Art 49 Abs 2). Das ist nicht geplant.

#### 8.4 Pflichten als Anbieter und Betreiber der eigenen KI

| Pflicht | Rechtsgrundlage | Umsetzung |
|---|---|---|
| Hinweis, dass man mit einer KI spricht oder schreibt | Art 50 Abs 1 | KI-Suche: Hinweis über jeder Antwort („Antwort einer KI, Angaben ohne Gewähr; Preise und Verfügbarkeit aus dem Shop“). Telefon und WhatsApp: erster Satz. KI-Anruf zur Kontobestätigung: erster Satz ([34](../docs/34-ki-lokal.md)). |
| **Maschinenlesbare Kennzeichnung** erzeugter Texte, Bilder und Töne | Art 50 Abs 2 | Mails: Kopfzeile `X-KI-Erzeugt: ppc-ki/<Modell>/<Version>` und sichtbarer Hinweis; PDF-Angebote: XMP-Metadaten (`ppc:kiErzeugt`, Modell, Version, Zeitpunkt) und Fußzeile; Bilder und Ton (später): C2PA-Herkunftsangabe und Wasserzeichen nach dem Verhaltenskodex der Kommission zur Kennzeichnung. Ausnahme „unterstützende Bearbeitung ohne wesentliche Änderung“ (z. B. Rechtschreibung) wird nicht genutzt, um die Regel einfach zu halten. |
| Veröffentlichte KI-Texte zu Fragen von öffentlichem Interesse | Art 50 Abs 4 | Ratgeber und Blog: KI-Entwürfe werden immer von einem Menschen redaktionell geprüft und freigegeben (Ausnahme nach Art 50 Abs 4 Unterabs 2); trotzdem Hinweis „mit KI-Unterstützung erstellt“. |
| Täuschend echte Bilder, Töne, Videos (Deepfakes) | Art 50 Abs 4 | nicht vorgesehen; falls doch (z. B. Produktvideo mit KI-Stimme): sichtbare Kennzeichnung |
| KI-Kompetenz der Mitarbeiter | Art 4 (nach Omnibus: Förderung statt garantierter Stand) | Schulungsregister in der Admin-App, jährliche Schulung und bei jedem neuen KI-Einsatz (H-14); PPC schult weiter wie nach der ursprünglichen Fassung |
| Technische Dokumentation und Gebrauchsanweisung | Art 11, 13 (nur Hochrisiko) | freiwillig in vereinfachter Form: **KI-Akte** (8.6) |
| Protokollierung | Art 12, 19 (nur Hochrisiko) | freiwillig: `ppc-ki` protokolliert Aufgabe, Modell, Version, Prüfsatz-Stand, Laufzeit, Ergebnisprüfung (ohne Personendaten im Klartext), 6 Monate |
| Menschliche Aufsicht | Art 14 (nur Hochrisiko) | ohnehin Grundsatz 3 in [34](../docs/34-ki-lokal.md): die KI handelt nie selbst |
| Genauigkeit, Robustheit, Cybersicherheit | Art 15 (nur Hochrisiko) | Prüfsatz vor jedem Modellwechsel, Zahlenprüfung, Schutz gegen Prompt-Injection ([41](../docs/41-architektur-sicherheit-pruefung.md), Abschnitt 10); KI-Komponenten in SBOM und Schwachstellenablauf ([46](../docs/46-lieferkette-sicherheitsnachweise.md)) |
| Schwerwiegender Vorfall | Art 73 (nur Hochrisiko) | intern trotzdem als Vorfall nach VF-01 ff. mit Kategorie „KI“, z. B. falsche Zusage an Kunden, Datenabfluss durch Prompt-Injection |
| Datenschutz | DSGVO; Art 10 Abs 5 KI-VO (sensible Daten nur zur Vermeidung von Verzerrungen) | keine sensiblen Daten in RAG oder Prompts; Datenschutz-Folgenabschätzung für die Mail-Auswertung ([41](../docs/41-architektur-sicherheit-pruefung.md)) |
| Kein eigenes GPAI-Modell | Art 53 | Feinabstimmung nur mit geringem Aufwand (LoRA, Prompt, RAG); Aufwand je Durchlauf in der KI-Akte; kein Weitergeben veränderter Modellgewichte an Kunden. Sollte das je geplant sein: technische Dokumentation, Urheberrechts-Strategie und Zusammenfassung der Trainingsdaten nach Art 53, vorher H-11. |

#### 8.5 Geräte und Software mit KI im Sortiment

1. **Pflichtfeld `ki_funktion`** je Artikel (keine, Assistent, Erkennung, erzeugt Inhalte, Sicherheitsfunktion) mit der Angabe des Herstellers. Die Produktseite zeigt den Block „KI in diesem Produkt“ mit dem Text des Herstellers und einem Link zur Gebrauchsanweisung.
2. **Hochrisiko-KI wird nicht ins Sortiment aufgenommen** (z. B. Software zur Bewerberauswahl, zur Zutrittskontrolle mit Gesichtserkennung, zur Bonitätsbewertung). Falls Wolfgang Preier das später will: Händlerpflichten nach Art 24 (CE nach KI-VO, EU-Konformitätserklärung, Gebrauchsanweisung prüfen; bei Zweifel nicht anbieten; Behörden informieren) als Erweiterung X-09 in [43](../docs/43-erweiterungskatalog.md).
3. **Eigenbau-Geräte:** Hat ein Eigenbau-Gerät eine KI-Funktion, die eine Sicherheitsfunktion erfüllt (z. B. KI-gesteuerte Abschaltung bei Überhitzung) und das Gerät unterliegt einem Rechtsakt aus Anhang I mit Prüfung durch eine benannte Stelle, ist die KI Hochrisiko ab **2.8.2028** und PPC als Produkthersteller ihr Anbieter (Art 25 Abs 3). Regel: Eigenbau-Geräte bekommen keine KI-Sicherheitsfunktion; Sicherheitsfunktionen bleiben fest programmiert. Funkgeräte (RED) mit KI bleiben ohne benannte Stelle außerhalb von Art 6 Abs 1.
4. **„KI-Server“ unter PPC-Name** (Hardware mit vorinstalliertem lokalem Modell): PPC ist Anbieter des Systems. Beilagen: Hinweis auf KI-Interaktion und Kennzeichnung (Art 50), Modellkarte und Lizenz des Modellanbieters, Gebrauchsanweisung mit Grenzen des Modells, Hinweis auf die Pflichten des Kunden als Betreiber. Eintrag in der KI-Akte je Modellfamilie (H-01 und H-11).

#### 8.6 KI-Akte (Datenmodell)

Teil der Herstellerakte (Abschnitt 5), versiegelt im Journal ([06](../docs/06-journal.md)), Aufbewahrung 10 Jahre nach Ende des Einsatzes:

| Feld | Inhalt |
|---|---|
| `ki_system` | Name, Zweck, Rolle von PPC (Anbieter, Betreiber, Händler), Nutzergruppen |
| `modell` | Name, Version, Prüfsumme der Gewichte, Lizenz, Modellanbieter, Modellkarte, GPAI ja/nein |
| `anpassung` | Art (Prompt, RAG, LoRA), Datenquellen, geschätzter Rechenaufwand |
| `einstufung` | Prüfung Art 5, Anhang III (je Nummer), Anhang I, Ergebnis, Begründung, Datum, Prüfer |
| `transparenz` | Hinweistexte, Kennzeichnungsverfahren (Kopfzeile, XMP, C2PA), Stichprobe aus H-12 |
| `pruefsatz` | Version, Ergebnis je Modellwechsel |
| `vorfaelle` | Verweise auf VF-Fälle mit Kategorie KI |
| `schulung` | Verweis auf das Schulungsregister |

#### 8.7 Abläufe

| Nr. | Ablauf | Auslöser | Schritte | Frist |
|---|---|---|---|---|
| H-11 | KI-Einsatz prüfen | neuer KI-Einsatz, Modellwechsel, neues Sortiment mit KI, neuer Rechtsstand | Rolle bestimmen (8.2), Art 5 prüfen, Anhang III und Anhang I prüfen (8.3, 8.5), Pflichten nach Art 50 festlegen, Datenschutz, Prüfsatz, KI-Akte anlegen, Freigabe mit Admin-Stufe 3 | vor dem Einsatz |
| H-12 | Kennzeichnung prüfen | monatlich | Stichprobe von 20 KI-Ausgaben (Mail, PDF, Suche): Hinweis sichtbar, Kopfzeile und XMP vorhanden; Fehler als Ticket | monatlich |
| H-13 | KI-Fehler oder Missbrauch | Meldung eines Kunden oder Mitarbeiters, Prüfsatz schlägt fehl, Verdacht auf Prompt-Injection | Aufgabe abschalten (Rückfall auf Standardvorlage, [34](../docs/34-ki-lokal.md) Grundsatz 5), Vorfall nach VF-01 ff., Ursache, Prüfsatz ergänzen, Kunden informieren, wenn eine falsche Aussage bei ihm ankam | unverzüglich |
| H-14 | KI-Kompetenz | Eintritt, jährlich, neuer KI-Einsatz | Schulung (Grenzen des Modells, Kennzeichnung, keine Kundendaten in Online-KI, Prompt-Injection), Nachweis im Schulungsregister | jährlich |

## 45 Verpackungsverordnung (PPWR) vollständig

> **Neu in 1.0.10 (8.12.2026).** Vorgabe von Wolfgang Preier (8.12.2026, 16:59): „Bau auf jeden Fall die komplette PPWR mit allen notwendigen Prozessen und Workflows ein, auch wenn diese für kleine Firmen ausgesetzt ist.“ Grundlage: Verordnung (EU) 2025/40 (gilt ab 12.8.2026), in Österreich ergänzt durch AWG 2002 und die Verpackungsverordnung 2014 (bis zur Anpassung), in Deutschland durch das VerpackG (bei Fernabsatz nach Deutschland). Ausnahmen für Kleinstunternehmen (etwa bei den Mehrwegzielen und beim Leerraum) werden im System geführt, die Pflichten aber trotzdem erfüllt ([44](../docs/44-herstellerpflichten-konformitaet.md), Grundsatz 2).

### 1 Rollen von PPC nach der PPWR

| Rolle (Art 3) | wann | Folgen |
|---|---|---|
| **Erzeuger** (manufacturer) | Verpackungen mit Pinguin-Aufdruck oder nach eigener Vorgabe hergestellt; eigene Mehrwegkisten | Konformitätsbewertung (Art 38, Anhang VII Modul A), technische Unterlagen, EU-Konformitätserklärung (Art 39), Kennzeichnung, Aufbewahrung 10 Jahre (Mehrweg) bzw. 5 Jahre (Einweg) |
| **Hersteller** im Sinn der erweiterten Herstellerverantwortung (producer) | PPC füllt oder packt Ware ab und stellt die Verpackung in einem Land erstmals bereit (Versandkartons, Füllmaterial, Schutzfolien, Serviceverpackung); Fernabsatz an Endnutzer in anderen Ländern | Registrierung je Land (Art 44), Lizenzierung bei einem System, Mengenmeldung, Bevollmächtigter in jedem anderen Land (Art 45) |
| **Einführer** | Ware mit Verpackung direkt aus Ländern außerhalb der EU | Prüfung der Konformität der Verpackung, Name und Anschrift, Unterlagen 10 Jahre |
| **Vertreiber** (distributor) | Ware in Herstellerverpackung aus der EU weiterverkauft | Prüfung von Kennzeichnung und Erklärung (Art 18 ff.), kein Verkauf nicht konformer Verpackung |
| **Endvertreiber** | Abgabe an Endkunden | Rücknahme- und Informationspflichten; Mehrwegangebot (gilt für Getränke und Speisen, für PPC nur freiwillig) |
| **Nutzer von Transportverpackung** | Paletten, Kisten, Rollbehälter zwischen Standorten, Lieferanten und Kunden | Mehrwegquoten (Art 29) |

### 2 Zeitplan der Pflichten

| Datum | Pflicht (Artikel) | Umsetzung im Shop |
|---|---|---|
| **12.8.2026** | Anwendung; Stoffgrenzen: Summe Blei, Cadmium, Quecksilber, Chrom-VI ≤ 100 mg/kg (Art 5); PFAS nur bei Lebensmittelkontakt; Konformitätsbewertung und Erklärung für neue Verpackungen (Art 38, 39); Pflichten der Wirtschaftsakteure (Art 15 ff.); Registrierung als Hersteller (Art 44, sobald das Register je Land nach Durchführungsakt besteht); Rücknahme und Information | Verpackungs-Stammdaten mit Erklärungen (Abschnitt 3), Ablauf P-01, P-05 |
| 12.2.2027 | Mitnahme-Regel (Getränke, Speisen) | nicht betroffen, im Register vermerkt |
| **12.2.2028** | Leerraum so gering wie möglich (Vorbereitung), Mehrwegangebot (Gastro) | Packoptimierung ab Start (P-02) |
| **12.8.2028** (24 Monate nach Durchführungsakt) | **harmonisierte Kennzeichnung** mit Materialangabe und Piktogramm (Art 12), QR-Code mit digitalen Informationen erlaubt; Mehrwegkennzeichnung | Etikettendruck aus ppc-docgen mit Material-Code, QR auf `/v/<kennung>` |
| **1.1.2030** | **Recyclingfähigkeit Klasse A bis C** für jede Verpackung (Art 6); **Mindestrezyklatanteil** Kunststoff (Art 7); **Minimierung** mit technischer Dokumentation (Art 10); **Leerraumverhältnis ≤ 50 %** bei Sammel-, Transport- und E-Commerce-Verpackung (Art 24); **Mehrwegquote 40 %** bei Transportverpackung (Art 29), 100 % zwischen eigenen Standorten und innerhalb eines Landes zu verbundenen Partnern | Leerraumprüfung je Sendung als Sperre, Mehrwegkreislauf (P-03), Rezyklat-Nachweis |
| 2035 | Recycling „in großem Maßstab“ als Bedingung der Recyclingfähigkeit | Klassen aus Lieferantenangaben nachziehen |
| **2038** | nur noch Klassen A und B | Lieferantenwechsel planen |
| **2040** | Rezyklat 50/25/65/65 %, Mehrwegquote Transport 70 % (Ziel) | Kennzahlen im Bericht |

Die genauen Daten hängen teils an Durchführungs- und delegierten Rechtsakten (Kennzeichnung, Recyclingfähigkeitsklassen, Register). Der Regelungsradar (H-08 in [44](../docs/44-herstellerpflichten-konformitaet.md)) prüft sie vierteljährlich; das Datum steht in der Pflicht-Tabelle und nicht im Code.

### 3 Stammdaten

Schema `verpackung` in PostgreSQL.

| Tabelle | Felder |
|---|---|
| `typ` | Kennung, Bezeichnung, Art (Verkauf, Umverpackung, Transport, E-Commerce/Versand, Service, Füllmaterial, Mehrwegkiste), Einweg/Mehrweg, Hersteller, Lieferant, Außenmaße und Innenmaße (mm), Volumen, Leergewicht (g), Komponenten (Karton, Klebeband, Etikett, Folie, Polster) mit Material nach Code, Gewicht je Komponente, Recyclingfähigkeitsklasse, Rezyklatanteil, Stoffgrenzen-Erklärung, PFAS-frei, Konformitätserklärung (PDF/A), technische Unterlagen, gültig von/bis |
| `material` | Material-Code nach dem harmonisierten Kennzeichen (Art 12), Gruppe für die Meldung (Papier/Pappe, Kunststoff, Holz, Metall, Glas, Verbund), EPR-Kategorie je Land (Haushalt/gewerblich) |
| `artikel_verpackung` | Herstellerverpackung je Artikel: Typ, Gewicht, Maße, ob versandfertig („ships in own container“) |
| `sendung_verpackung` | je Sendung: verwendete Typen und Anzahl, Füllmaterial in g, Leervolumen, berechnetes **Leerraumverhältnis**, Zielland, Kundenart (Verbraucher/Firma), Mehrweg-Kennung |
| `mehrweg` | Mehrwegkiste oder Palette: QR-Kennung, Typ, Umläufe, Standort, aktueller Kunde, Pfand ja/nein, Zustand, Ausscheiden (Grund) |
| `eingang_verpackung` | Verpackung aus dem Wareneingang (Lieferanten): Material, Gewicht, Mehrweg ja/nein, Rückgabe an den Lieferanten |
| `meldung` | Zeitraum, Land, System, Materialgruppe, Kategorie, Menge in kg, Quelle (Summe der Sendungen), Status, Beleg |
| `registrierung` | Land, Register-Nummer, System, Vertragsnummer, Bevollmächtigter (siehe auch `hersteller.registrierung`) |

### 4 Abläufe

| Nr. | Ablauf | Schritte | Ergebnis |
|---|---|---|---|
| **P-01** | Verpackung einführen | Typ anlegen, Maße und Gewicht messen, Komponenten mit Material, Lieferantenerklärung (Stoffe, Recyclingklasse, Rezyklat) hochladen; bei eigenem Aufdruck: technische Unterlagen, **eigene EU-Konformitätserklärung** (Modul A), Freigabe mit Admin-Stufe 3 | Typ „freigegeben“; ohne Freigabe nicht im Packplatz wählbar |
| **P-02** | Packen mit Leerraumprüfung | Packplatz zeigt für die Sendung den **kleinsten passenden Karton** (Volumen der Ware aus `artikel_verpackung`, 3D-Packung nach einfacher Regel „größte Seite zuerst“); Waage erfasst Gewicht (exaktes Gewicht, O-02); System rechnet Leerraumverhältnis = (Innenvolumen − Warenvolumen) / Innenvolumen; Füllmaterial zählt als Leerraum; über 50 % → Warnung, ab 2030 Sperre mit Begründungspflicht; Herstellerverpackung, die versandfertig ist, wird ohne Umkarton verschickt | `sendung_verpackung`, Kennzahl je Monat |
| **P-03** | Mehrweg bei eigener Zustellung | eigene Zustellung ([09](../docs/09-lieferung.md)) nutzt **Mehrwegkisten** mit QR; Ausgabe an den Kunden bei der Übergabe scannen, Rückgabe bei der nächsten Zustellung oder Abholung; offene Kisten im Kundenkonto; Erinnerung nach 30 Tagen; Pfand für Laufkunden (Vorschlag 10 €, O-90); Paletten und Rollbehälter mit Lieferanten tauschen | Mehrwegquote je Zeitraum |
| **P-04** | Rücknahme von Verpackung | Kunde gibt Einwegverpackung bei der Zustellung zurück (Firmenkunden) oder schickt sie mit einer Rücksendung; Erfassen nach Material und Gewicht; Weitergabe an den Entsorger mit Beleg | Rücknahme-Menge im Bericht |
| **P-05** | Registrierung und Lizenz | Österreich: Registrierung im EDM, Lizenzvertrag mit einem Sammel- und Verwertungssystem für Haushalts- und gewerbliche Verpackung; **Deutschland bei Fernabsatz an Verbraucher**: Registrierung im Verpackungsregister LUCID und Systembeteiligung **vor** dem ersten Versand; jedes weitere Land über einen **Bevollmächtigten** (Art 45). Der Shop **sperrt den Versand an Verbraucher in ein Land ohne gültige Registrierung** | `registrierung` gültig |
| **P-06** | Mengenmeldung (PPWR Reporting) | monatlich automatisch Summen je Land, Materialgruppe, Kategorie (Haushalt/gewerblich) aus `sendung_verpackung` und Mehrweg; Abzug zurückgenommener Mengen, wo das System es erlaubt; Export als CSV und, sobald vorgegeben, im Format des Systems bzw. Registers (LUCID-Datenmeldung, EDM); Freigabe mit Admin-Stufe 2; Beleg im Journal | Meldung je Frist (Quartal/Jahr) |
| **P-07** | Lieferantenverpackung | im Wareneingang Verpackung erfassen (Gewicht, Material, Mehrweg), Mehrweg zurückgeben, Einweg sammeln; Lieferanten mit zu viel Verpackung in der Lieferantenbewertung | Transportverpackungs-Quote |
| **P-08** | Jahresprüfung | Ziele gegen Ist: Recyclingklassen, Rezyklat, Leerraum, Mehrwegquote, Minimierung (technische Dokumentation „so klein und leicht wie möglich“ je eigener Verpackung), Erklärungen gültig; Bericht PDF/A mit Siegel, öffentlich auf `/offen/verpackung/` | Jahresbericht |
| **P-09** | Information der Kunden | Produktseite und Lieferschein: Material und Entsorgung jeder Verpackung, Rückgabemöglichkeit, Mehrweg; ab Art 12 harmonisierte Kennzeichnung; digitale Information per QR | Pflichtblock |
| **P-10** | Änderung der Regeln | Regelungsradar meldet neuen Durchführungsakt (z. B. Recyclingklassen, Registerformat) → Pflicht-Tabelle, Prüfregeln und Exportformat anpassen | Ticket |

### 5 Berechnungen

| Kennzahl | Formel | Quelle |
|---|---|---|
| Leerraumverhältnis je Sendung | (Innenvolumen Umverpackung − Σ Volumen der Ware in ihrer Verkaufsverpackung) / Innenvolumen | Art 24, Packplatz |
| Verpackungsmenge je Land und Material | Σ Gewicht der Komponenten je Sendung, getrennt Haushalt/gewerblich nach Kundenart | P-06 |
| Mehrwegquote Transport | Mehrweg-Transporteinheiten / alle Transporteinheiten (Stück) je Jahr | Art 29 |
| Rezyklatanteil | Σ (Gewicht × Rezyklatanteil) / Σ Gewicht je Kunststoffart | Lieferantenerklärung |
| Mehrweg-Umläufe | Rückgaben je Kiste; Verlustquote | `mehrweg` |

### 6 Auswirkungen auf alle Bereiche

| Bereich | Auswirkung |
|---|---|
| Katalog und Import ([07](../docs/07-import-preis.md)) | Feld Herstellerverpackung (Maße, Gewicht, Material, versandfertig) je Artikel; fehlt es, schätzt der Packplatz und markiert den Artikel zur Nachmessung |
| Kasse | Versand in ein Land ohne Registrierung gesperrt; Hinweis „Verpackung zurückgeben“ als Option für Firmenkunden |
| Lager und Packplatz ([09](../docs/09-lieferung.md)) | Kartonvorschlag, Waage, Leerraum, Mehrwegkisten mit QR, Rücknahme |
| Zustellung im Browser | Mehrwegkiste scannen bei Übergabe und Rückgabe |
| Lieferanten | Erklärungen anfordern (P-01, P-07), Bewertung |
| Buchhaltung ([12](../docs/12-buchfuehrung-bmd.md)) | Lizenzentgelte als Aufwand je System, Pfand als Verbindlichkeit |
| Admin-App | Verpackungs-Stammdaten, Meldungen, Pflichtenkalender, Jahresbericht |
| Transparenzseite ([29](../docs/29-transparenz-cra.md)) | Jahresbericht Verpackung, Material und Entsorgung |
| Tests | Szenarien PPW-01 bis PPW-12 |
| Zeitplan ([17](../docs/17-umsetzungsplan.md)) | Modulwoche H2 vor Stufe 1; Vorlaufpunkt V-43 |
| Kosten | Lizenzentgelte (abhängig von Menge, bei 100 Paketen am Tag gering), Mehrwegkisten (Anschaffung), LUCID kostenlos, Bevollmächtigte je weiterem Land |

## 46 Lieferkette, Sicherheitsnachweise und Meldewege

> **Neu in 1.0.10 (8.12.2026).** Auftrag von Wolfgang Preier (8.12.2026, 16:59): Embedded SBOM Generation, CycloneDX Export, OpenVEX Support, Dependency Tracking, Vulnerability Feed, Signed Releases, Reproducible Builds, SLSA Integration sowie automatische Sicherheitsdokumentation, SBOM-Erzeugung, Update-Nachweise, Schwachstellenmanagement, Security Incident Workflow und PPWR Reporting in den Plan einbauen, mit Ort und Auswirkungen. Dieses Kapitel ist der Nachweisweg für den CRA ([44](../docs/44-herstellerpflichten-konformitaet.md)) und ersetzt die verstreuten Stichworte in 14 (Abschnitt Lieferkette), 16, 29 und 30, die weiter gelten, soweit sie hier nicht genauer stehen. Ohne PKI: Signaturen mit eigenen Schlüsseln von ppc-signer (Ed25519 und ML-DSA-65), deren öffentliche Teile auf `/offen/` und im Repository stehen.

### 1 Wo welches Element hingehört

| Element | Ort | Kurz |
|---|---|---|
| Embedded SBOM Generation | Build (CI-Skript `bauen.sh`) | `cargo auditable` schreibt die Abhängigkeitsliste in jede Binärdatei (Abschnitt `.dep-v0`); jedes ausgelieferte Programm trägt seine SBOM in sich |
| SBOM-Erzeugung, CycloneDX Export | Build und ppc-nachweis | CycloneDX 1.6 JSON je Programm (`cargo cyclonedx`), je Systemabbild (Debian-Pakete) und je Eigenbau-Gerät (Hardware-Stückliste und Firmware als HBOM); Zusammenführung zu einer SBOM je Release und je Produkt |
| Reproducible Builds | Build | feste Toolchain (`rust-toolchain.toml`), `Cargo.lock`, `--locked`, `SOURCE_DATE_EPOCH` aus dem Commit, `--remap-path-prefix`, Abhängigkeiten aus `cargo vendor`; **zwei unabhängige Bauumgebungen** (Build-VM im RZ und Spiegel-PC, [30](../docs/30-lokale-sicherung.md)) müssen dieselben Hashes liefern, sonst kein Release; Abweichung mit `diffoscope` untersuchen |
| SLSA Integration | Build und ppc-signer | Ziel **SLSA Build Level 3**: Build in einer frischen, isolierten VM ohne Zugang zu Signaturschlüsseln; ppc-signer erzeugt die Herkunftsangabe (in-toto Attestation, SLSA Provenance v1) aus Commit, Toolchain, Eingaben und Ausgabehashes; Quelle: geschützter Hauptzweig, signierte Commits; Zwei-Personen-Prüfung ist mit einem Entwickler nicht möglich und wird durch die lokale Prüfung vor dem Rollout ersetzt ([32](../docs/32-selbstangriff-sicherheit.md)) |
| Signed Releases | ppc-signer | Release-Manifest (Liste aller Dateien mit SHA-256 und SHA3-512) mit Ed25519 **und** ML-DSA-65 signiert; Signatur, SBOM, VEX und Herkunft liegen neben dem Release; das Manifest-Hash geht ins **Journal** und damit ins Tagessiegel ([06](../docs/06-journal.md)) – das Journal ist das Transparenzprotokoll, ein fremder Dienst (Sigstore/Rekor) ist nicht nötig |
| Dependency Tracking | neuer Dienst `ppc-vuln` | Bestand aller SBOMs aller ausgelieferten Versionen (eigene Software, Systemabbilder, Eigenbau-Geräte, Geräte im Anlagenverzeichnis); Abgleich mit den Schwachstellen-Feeds; Ergebnis je Produkt und Version. Eigenbau in Rust statt Dependency-Track (Java), weil der Bestand klein ist und alles in PostgreSQL bleibt; Dependency-Track bleibt Ausweichlösung |
| Vulnerability Feed | `ppc-vuln` | OSV.dev (enthält RustSec, GitHub Advisory, Debian, Go, npm), EU-Schwachstellendatenbank EUVD (ENISA), CVE/NVD, CISA KEV (aktiv ausgenutzt), EPSS (Wahrscheinlichkeit); dazu CSAF-Feeds der Gerätehersteller für verkaufte Hardware; Abruf stündlich, Spiegel offline |
| OpenVEX Support | `ppc-vuln` und `/offen/` | je Schwachstelle und Produktversion eine Aussage: `not_affected` (mit Begründungscode, z. B. `vulnerable_code_not_in_execute_path`), `affected`, `fixed`, `under_investigation`; Ausgabe als **OpenVEX** und als **CSAF 2.0 VEX**; signiert |
| Automatische Sicherheitsdokumentation | `ppc-nachweis` | Sicherheitsakte je Release (Abschnitt 4) |
| Update-Nachweise | `ppc-nachweis` und Kundenkonto | Abschnitt 5 |
| Schwachstellenmanagement | Ablauf SW-01 bis SW-08 | Abschnitt 7 |
| Security Incident Workflow | Ablauf VF-01 bis VF-09 und Admin-App | Abschnitt 8 |
| PPWR Reporting | [45](../docs/45-ppwr-verpackung.md) P-06 | hier im gemeinsamen Pflichtenkalender (Abschnitt 9) |

### 2 Ablauf eines Builds bis zur Auslieferung

1. Commit auf dem Hauptzweig (signiert).
2. Build-VM startet frisch aus einem signierten Abbild; Abhängigkeiten aus dem Vendor-Verzeichnis, **kein Internet** im Build.
3. Prüfungen: `cargo deny` (Lizenzen, Quellen, bekannte Schwachstellen), `cargo audit`, `cargo vet` für neue Abhängigkeiten, Geheimnissuche, Tests ([15](../docs/15-tests.md)), Fuzzing-Kurzlauf.
4. Build mit `cargo auditable build --locked --release`; CycloneDX je Programm.
5. Zweiter Build auf dem Spiegel-PC; Hashes vergleichen.
6. `ppc-vuln` prüft die neue SBOM gegen alle Feeds; **offene kritische oder ausgenutzte Schwachstelle ohne VEX-Aussage sperrt das Release** (außer Klasse K1, wenn genau diese behoben wird, [36](../docs/36-release-zyklus-rueckfall.md)).
7. ppc-signer signiert Manifest und Herkunftsangabe (Admin-Stufe 2 für Monats-Release, Stufe 3 für Hauptversion).
8. `ppc-nachweis` erzeugt die Sicherheitsakte; Journal-Ereignis RELEASE_SIGNIERT mit Manifest-Hash.
9. Veröffentlichung auf `/offen/` ([29](../docs/29-transparenz-cra.md)): Manifest, Signaturen, SBOM, VEX, Herkunft, Sicherheitsakte (öffentlicher Teil), Update-Aufzeichnung.
10. Rollout prüft die Signatur, Rückfall wie bisher ([36](../docs/36-release-zyklus-rueckfall.md)).

### 3 Was eine SBOM enthält

| Ebene | Inhalt | Werkzeug |
|---|---|---|
| Programm | Crates mit Version, Hash, Lizenz, Herkunft (crates.io, Git), Build-Ziel | `cargo auditable`, `cargo cyclonedx` |
| Systemabbild | Debian-Pakete, Kernel, PostgreSQL, sedat, seda | `syft` im Build-Abbild (nur Werkzeug, nicht im Shop) |
| Web-Teile | JavaScript-Bibliotheken der Seiten (falls vorhanden) | Liste aus dem Sitegen |
| Eigenbau-Gerät | Teile mit Hersteller und Teilenummer, Firmware (BIOS/UEFI, BMC, SSD, Netzwerkkarte) mit Version; Betriebssystem bei Auslieferung | Herstellerakte `geraet` ([44](../docs/44-herstellerpflichten-konformitaet.md)) → CycloneDX HBOM |
| Fremdgerät im Anlagenverzeichnis | Modell und bekannte Firmware des Kunden | [37](../docs/37-servicedienste-ideen.md); nur Bericht |

Die SBOM wird für jede Version aufbewahrt, solange die Version unterstützt wird, mindestens 10 Jahre (CRA).

### 4 Sicherheitsakte je Release (automatische Sicherheitsdokumentation)

`ppc-nachweis` erzeugt bei jedem Release eine Akte als PDF/A und JSON, signiert und im WORM-Speicher:

| Teil | Inhalt | CRA |
|---|---|---|
| Produktbeschreibung | Zweck, Version, Support-Ende, Einstufung | Anhang VII Nr 1 |
| Risikobewertung | Bedrohungsmodell (aus [32](../docs/32-selbstangriff-sicherheit.md)), Änderungen seit der Vorversion | Art 13 Abs 2, Anhang VII Nr 3 |
| Erfüllung Anhang I | Liste der Anforderungen mit Nachweis (Test-ID, Konfiguration, Kapitel) | Anhang VII Nr 2 |
| SBOM | CycloneDX, Hash | Anhang I Teil II Nr 1 |
| Schwachstellenlage | VEX-Stand zum Zeitpunkt des Releases | Anhang I Teil II |
| Prüfergebnisse | Rauchtest, Gesamttest, Fuzzing, Selbstangriff, Abhängigkeitsprüfungen, reproduzierbarer Build (beide Hashes) | Anhang VII Nr 6 |
| Herkunft | SLSA-Provenance, Signaturen | – |
| Konformitätserklärung | ab 11.12.2027 je Produkt | Anhang V |

### 5 Update-Nachweise

| Gegenstand | Was nachgewiesen wird | Wo sichtbar |
|---|---|---|
| Eigene Dienste (Shop) | jedes Rollout mit Zeit, Version, Manifest-Hash, Ergebnis, Rückfall | Update-Aufzeichnung auf `/offen/` |
| Installierbare Web-App, später Apps | angebotene Version, Zeitpunkt, Kanal; installierte Version, soweit die App sie meldet (ohne Personendaten, nur Kontoverbindung bei angemeldeten Kunden) | Kundenkonto |
| Software-Abos, gehostete Systeme von Kunden | jedes Sicherheitsupdate mit Zeitpunkt, Version, durch wen, Ergebnis | Kundenkonto, Quartalsbericht |
| Eigenbau-Geräte | Firmware- und Betriebssystem-Stand bei Auslieferung und bei jedem Service; Hinweis an den Kunden bei neuer Sicherheitsfirmware | Kundenkonto „Meine Geräte“, Anlagenverzeichnis |
| Gewährleistung (§ 7 VGG) und Produkthaftung (PHG 2026) | Nachweis, dass Aktualisierungen bereitgestellt und der Kunde informiert wurde | Journal-Ereignis UPDATE_BEREITGESTELLT und KUNDE_INFORMIERT |

Sicherheitsupdates werden, wo technisch möglich, getrennt von Funktionsupdates angeboten und sind kostenlos (CRA Anhang I Teil II Nr 8). Jedes Update bleibt mindestens 10 Jahre oder bis zum Support-Ende abrufbar.

### 6 `ppc-vuln` und `ppc-nachweis` (neue Dienste)

| Dienst | Aufgabe | Daten | Schnittstellen |
|---|---|---|---|
| `ppc-vuln` | Feeds spiegeln, SBOMs einlesen, Treffer berechnen (Paket, Version, Bereich), Bewertung (CVSS 4.0, EPSS, KEV), VEX verwalten, Alarme | Schema `schwachstelle` (feed, eintrag, sbom, komponente, treffer, vex_aussage, frist) | Admin-API, Admin-MCP (lesen, VEX-Entwurf), Alarm an [33](../docs/33-ueberwachung-statusseite.md) |
| `ppc-nachweis` | Sicherheitsakte, Update-Nachweise, Meldeformulare, Pflichtenkalender, Jahresberichte | Schema `nachweis` | ppc-docgen (PDF/A), ppc-signer, Journal |

Beide sind Rust-Module im Workspace PPCShop, intern, ohne Eingang von außen.

### 7 Schwachstellenmanagement

| Nr. | Schritt | Inhalt | Frist |
|---|---|---|---|
| SW-01 | Eingang | Treffer aus `ppc-vuln`, Meldung über `security.txt`/`SECURITY.md` (verschlüsselt), Hinweis eines Herstellers, eigener Fund | Eingangsbestätigung an Melder binnen 2 Werktagen |
| SW-02 | Bewertung | betroffen? Code-Pfad erreichbar? Konfiguration? Schwere nach CVSS 4.0, Ausnutzung nach KEV/EPSS | kritisch und ausgenutzt: sofort; sonst 2 Werktage |
| SW-03 | VEX-Aussage | `under_investigation` sofort veröffentlichen, nach Bewertung `not_affected` mit Begründung oder `affected` | mit SW-02 |
| SW-04 | Meldung CRA | **aktiv ausgenutzte Schwachstelle** in einem eigenen Produkt: Frühwarnung **24 h**, Meldung **72 h**, Abschlussbericht **14 Tage** nach Verfügbarkeit der Korrektur, über die zentrale Meldeplattform der ENISA an das zuständige CSIRT (Österreich) | Uhr läuft ab Kenntnis |
| SW-05 | Behebung | Klasse nach [36](../docs/36-release-zyklus-rueckfall.md): kritisch K1 (sofort, Ziel 72 h), hoch K2 (Ziel 14 Tage), mittel nächster Monats-Release, niedrig nach Plan; Abhilfe (Konfiguration, sedat-Sperre) bis zur Korrektur | Ziele je Klasse |
| SW-06 | Information | Kunden mit betroffenen Versionen oder Geräten (aus Update-Nachweisen und Herstellerakte) per Mail und Konto; Sicherheitshinweis CSAF auf `/offen/` | mit dem Release |
| SW-07 | Koordinierte Offenlegung | Veröffentlichung nach Korrektur, Dank an Melder, höchstens 90 Tage Sperrfrist | – |
| SW-08 | Nachschau | Ursache, Regel in `cargo deny`/Test ergänzt, Bedrohungsmodell aktualisiert | 14 Tage |

Für verkaufte **fremde** Geräte ist PPC Händler: PPC informiert betroffene Kunden aus dem Anlagenverzeichnis über Hinweise der Hersteller und bietet das Update als Dienstleistung an ([37](../docs/37-servicedienste-ideen.md), „nur Bericht, Updates gesondert angeboten“). Für **Eigenbau-Geräte** ist PPC Hersteller und muss Firmware-Hinweise der Teilehersteller bewerten (Art 13 Abs 5, 6 CRA).

### 8 Sicherheitsvorfall (Security Incident Workflow)

Ein Vorfall ist jedes Ereignis, das Vertraulichkeit, Integrität oder Verfügbarkeit von Daten, Diensten oder Produkten beeinträchtigt oder beeinträchtigen könnte.

| Nr. | Schritt | Inhalt |
|---|---|---|
| VF-01 | Erkennen | Alarm aus [33](../docs/33-ueberwachung-statusseite.md), ppc-verify (Kettenbruch), sedat-Sperren, Meldung von außen, Mitarbeiter |
| VF-02 | Vorfall eröffnen | Admin-App „Vorfall“: Zeitpunkt der Kenntnis wird gesetzt; **alle Melde-Uhren starten** (siehe Tabelle unten); Journal-Ereignis VORFALL_ERÖFFNET |
| VF-03 | Einstufen | Art (Angriff, Datenabfluss, Ausfall, Manipulation, Lieferkette), betroffene Systeme, Daten, Kunden; Schwere 1 bis 4 |
| VF-04 | Eindämmen | Notbetrieb nach [32](../docs/32-selbstangriff-sicherheit.md), Schreibstopp nach [40](../docs/40-ausfallmodell-integritaet.md), Schlüssel sperren, Zugänge entziehen |
| VF-05 | Beweise sichern | Protokolle, Journal-Auszug, Speicherabbilder in WORM, Hashes ins Journal |
| VF-06 | Melden | Formulare aus `ppc-nachweis` vorausgefüllt; Absenden durch Wolfgang Preier (Stufe 3); Zeitpunkt und Inhalt im Journal |
| VF-07 | Informieren | betroffene Kunden (DSGVO Art 34 bei hohem Risiko), Statusseite, Partner (Stripe, Bank) |
| VF-08 | Wiederherstellen | Wiederanlauf nach [32](../docs/32-selbstangriff-sicherheit.md), Prüfung mit ppc-verify |
| VF-09 | Abschluss | Abschlussbericht, Maßnahmen, Übung angepasst; Vorfallregister |

| Meldepflicht | an | Fristen | gilt wenn |
|---|---|---|---|
| DSGVO Art 33 | Datenschutzbehörde | 72 h | Verletzung des Schutzes personenbezogener Daten |
| CRA Art 14 Abs 3 | ENISA-Plattform / CSIRT | 24 h Frühwarnung, 72 h Meldung, 1 Monat Abschlussbericht | schwerwiegender Vorfall, der die Sicherheit eines eigenen Produkts beeinträchtigt |
| CRA Art 14 Abs 1 | ENISA-Plattform / CSIRT | 24 h, 72 h, 14 Tage | aktiv ausgenutzte Schwachstelle |
| NISG 2026 | CSIRT/Behörde | 24 h, 72 h, 1 Monat | nur falls PPC in den Anwendungsbereich fällt (V-32) |
| GPSR | Safety Business Gateway | unverzüglich | Unfall durch ein Produkt |
| Stripe | Stripe | laut Vertrag | Verdacht auf Kartendatenabfluss |

### 9 Pflichtenkalender (gemeinsam für alle Kapitel)

Die Admin-App zeigt **eine** Liste aller Fristen: Meldungen nach Abschnitt 8, Mengenmeldungen Verpackung ([45](../docs/45-ppwr-verpackung.md), P-06), Elektrogeräte und Batterien ([44](../docs/44-herstellerpflichten-konformitaet.md), H-07), OSS-Erklärung ([12](../docs/12-buchfuehrung-bmd.md)), Jahresberichte (DSA-Transparenzbericht, Verpackung), Regelungsradar, Support-Enden, Zertifikats- und Schlüsselwechsel, Prüfungen der Konformität. Jede Frist hat Verantwortlichen, Vorlauf (Erinnerung 14 und 3 Tage vorher) und Nachweis. Eine überfällige Pflicht färbt die interne Statusanzeige Orange.

### 10 Auswirkungen auf alle Bereiche

| Bereich | Auswirkung |
|---|---|
| Repositories | PPCShop: Crates `ppc-vuln`, `ppc-nachweis`; Skripte `bauen.sh`, `pruefen-reproduzierbar.sh`; Verzeichnis `oeffentlich/vex/`, `oeffentlich/sbom/` |
| CI ([16](../docs/16-betrieb.md)) | Build ohne Internet, zwei Bauumgebungen, Sperre bei offener kritischer Schwachstelle; GitHub-Actions nur als Zusatz, das Release entsteht auf der eigenen Build-VM |
| Release-Zyklus ([36](../docs/36-release-zyklus-rueckfall.md)) | Monats-Release braucht Sicherheitsakte; K1-Fehler darf mit offener Akte („wird nachgereicht binnen 24 h“) hinaus |
| Journal ([06](../docs/06-journal.md)) | neue Ereignisse RELEASE_SIGNIERT, VEX_GEÄNDERT, UPDATE_BEREITGESTELLT, VORFALL_ERÖFFNET, MELDUNG_ABGESCHICKT |
| Transparenzseite ([29](../docs/29-transparenz-cra.md)) | SBOM, VEX (OpenVEX, CSAF), Herkunft, Sicherheitsakte öffentlicher Teil, Rückrufe, Pflichtberichte |
| Sicherung ([30](../docs/30-lokale-sicherung.md)) | Feeds, SBOMs, Akten, Releases im Spiegel; monatlicher Offline-Build wie bisher |
| Überwachung ([33](../docs/33-ueberwachung-statusseite.md)) | Alarm bei neuem KEV-Treffer, bei überfälliger Frist, bei Build-Abweichung |
| Selbstangriff ([32](../docs/32-selbstangriff-sicherheit.md)) | Angreifer „Lieferkette“: manipulierte Abhängigkeit, manipuliertes Build-Abbild – erkannt durch zweiten Build und `cargo vet` |
| Kundenkonto ([20](../docs/20-kundenkonto.md)) | „Meine Geräte und Programme“: Version, Update-Stand, Sicherheitsmeldungen |
| Anlagenverzeichnis ([37](../docs/37-servicedienste-ideen.md)) | Hersteller-CSAF-Feeds für Fremdgeräte, Bericht mit offenen Sicherheitshinweisen |
| Tests | Szenarien LKS-01 bis LKS-14 |
| Zeitplan ([17](../docs/17-umsetzungsplan.md)) | Grundlagen (reproduzierbar, eingebettete SBOM, Signatur, Herkunft) in Woche 1 und 2; `ppc-vuln`, `ppc-nachweis`, Vorfall-Ablauf in Modulwoche H1; volle CRA-Pflichten ab 11.12.2027 |
| Förderung | genau der Inhalt der NLnet-Ausschreibung **CodeSupply** (Lieferketten-Metadaten); `ppc-vuln` und `ppc-nachweis` als eigenständige Open-Source-Werkzeuge förderfähig (siehe Förderbericht) |

## 47 Abläufe und Rückfälle (Katalog aller Workflows)

> **Neu in 1.0.14 (Vorgabe Wolfgang Preier, 9.12.2026, 00:10):** Jeder Ablauf im Shop wird hier mit seinem **Rückfall** beschrieben: was passiert, wenn der Kunde abbricht, wenn eine Zeit abläuft, wenn ein Fehler auftritt, und wie der Ablauf **ordnungsgemäß abgeschlossen** wird. Die Kasse (A-05) ist das ausführlichste Beispiel, weil sich dort alle Regeln treffen. Die anderen Kapitel beschreiben *was* ein Ablauf tut; dieses Kapitel beschreibt *wie er sauber endet*. Wo sich ein Kapitel und dieses Kapitel widersprechen, gilt dieses Kapitel; der Widerspruch ist ein Fehler und wird in der nächsten Fassung behoben.

![Übersicht der Abläufe](../diagramme/12_ablaeufe_uebersicht.png)

### 1. Begriffe

| Begriff | Bedeutung |
|---|---|
| **Ablauf** (Workflow) | eine Folge von Schritten mit einem klaren Anfang (Auslöser) und einem klaren Ende (Abschluss). Jeder Ablauf hat eine Nummer **A-xx**. |
| **Zustand** | wo ein Ablauf gerade steht, z. B. „Zahlung ausstehend“. Zustände stehen in PostgreSQL, nie nur im Browser oder im Arbeitsspeicher eines Dienstes. |
| **Übergang** | der Wechsel von einem Zustand in den nächsten. Jeder fachlich wichtige Übergang ist ein Journal-Ereignis ([06](../docs/06-journal.md)). |
| **Rückfall** (Fallback) | der vorher festgelegte Weg, wenn der normale Weg nicht weitergeht. Es gibt vier Arten (siehe unten). |
| **Ausgleich** (Kompensation) | ein Schritt, der einen früheren Schritt fachlich aufhebt, ohne ihn zu löschen: eine Stornierung hebt eine Bestellung auf, eine Gutschrift hebt eine Rechnung auf. Das Journal wird nie geändert, nur ergänzt. |
| **Frist** | eine Zeitgrenze, nach der ein Ablauf von selbst weitergeht (z. B. Reservierung freigeben). Fristen prüft der Fristenlauf in ppc-core jede Minute. |
| **Aufgabe** | ein Eintrag in „Meine Aufgaben“ der Admin-App ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 7), wenn ein Mensch entscheiden muss. |

#### Die vier Arten von Rückfällen

| Art | Kurzzeichen | Beispiel | Grundsatz |
|---|---|---|---|
| **Abbruch** durch Kunden oder Mitarbeiter | **AB** | Kunde schließt die Zahlungsseite, klickt „Bestellung zurückziehen“ | Was noch nicht verbindlich ist, verschwindet ohne Spuren im Journal; was verbindlich ist, wird ausgeglichen (Storno, Gutschrift), nie gelöscht. |
| **Zeitüberschreitung** | **ZU** | Kunde zahlt nicht binnen 24 h; Partner antwortet nicht binnen 30 s | Jeder wartende Zustand hat eine Frist und eine festgelegte Folge. Kein Zustand wartet ewig. |
| **Fehler** | **FE** | Preis hat sich geändert, Bank lehnt ab, Server fällt aus | Unterschieden wird **fachlich** (der Kunde kann etwas tun), **Partner** (Bank, Stripe, Paketdienst) und **technisch** (eigener Dienst). Fachliche Fehler sieht der Kunde mit Lösungsweg; technische nie als Rohtext. |
| **Ordnungsgemäßer Abschluss** | **OK** | Ware übergeben, Rechnung bezahlt, Daten archiviert | Ein Ablauf ist erst fertig, wenn alle Teilzustände der Auftragsakte ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 6) einen Endzustand haben und Reservierungen, Sperren und Fristen aufgeräumt sind. |

![Rückfall-Muster für jeden Ablauf](../diagramme/15_rueckfall_muster.png)

### 2. Grundregeln für jeden Ablauf

Diese Regeln gelten immer. Bei den einzelnen Abläufen steht nur noch, was davon abweicht oder dazukommt.

| Nr. | Regel | Warum |
|---|---|---|
| G-01 | **Jeder Schritt ist wiederholbar** (idempotent). Ein Schritt hat einen Schlüssel; wird er doppelt ausgelöst (Doppelklick, doppelter Webhook, Neustart), entsteht nichts doppelt. Die Eindeutigkeit sichern UNIQUE-Regeln in PostgreSQL ([40](../docs/40-ausfallmodell-integritaet.md)). | Netze und Menschen wiederholen Dinge. |
| G-02 | **Geschäftsdaten und Journal-Ereignis in derselben Transaktion** (`journal.buchen()`, [06](../docs/06-journal.md)). Entweder beides oder nichts. | Kein Zustand ohne Nachweis, kein Nachweis ohne Zustand. |
| G-03 | **Äußere Wirkungen in drei Schritten:** `beabsichtigt` → Aufruf beim Partner mit Schlüssel → `bestätigt` oder `abgelehnt`. Bleibt die Antwort aus, heißt der Zustand `unklar`. Ein **Abgleichlauf** fragt beim Partner nach; es wird **nie blind wiederholt**. Nach 24 h ohne Klärung entsteht eine Aufgabe ([40](../docs/40-ausfallmodell-integritaet.md)). | Geld und Pakete darf es nicht doppelt geben. |
| G-04 | **Jede Reservierung hat ein Ablaufdatum** (Ware, Gutschein, Aktionscode, Budget, Lieferfenster). Der Fristenlauf gibt abgelaufene Reservierungen frei und schreibt das Ereignis. | Sonst blockieren verlassene Vorgänge Ware und Geld. |
| G-05 | **Der Kunde sieht immer, wo er steht und was als Nächstes kommt** (Konto → „Meine Bestellungen“, Auftragsakte). Jede Mail verweist auf diese Seite. | Unklarheit erzeugt Anrufe und Misstrauen. |
| G-06 | **Abbrechen ist immer möglich, solange nichts unterwegs ist**, und der Knopf heißt klar, was er tut („Bestellung zurückziehen“, „Rücksendung abbrechen“). | Kundenfreundlich und rechtlich sauber. |
| G-07 | **Bei Schreibstopp** ([40](../docs/40-ausfallmodell-integritaet.md)) bleibt jeder Ablauf in seinem letzten gespeicherten Zustand stehen. Lesen geht weiter, Schreiben wird mit einem freundlichen Hinweis abgelehnt („Wir speichern gerade nichts. Ihr Warenkorb bleibt erhalten.“). Nach dem Ende laufen Fristen weiter; Fristen, die während des Stopps abgelaufen wären, werden um die Dauer des Stopps verlängert. | Kein Kunde verliert etwas, weil PPC einen Fehler hat. |
| G-08 | **Neu prüfen statt vertrauen:** Bevor ein Schritt etwas Verbindliches tut (bestellen, freigeben, zahlen, versenden), prüft er die Regeln **neu** mit den aktuellen Daten, nicht mit dem, was vorher angezeigt wurde. Ergebnis anders → der Mensch entscheidet neu. | Zwischen Anzeigen und Klicken kann sich alles ändern. |
| G-09 | **Ein Mensch, wenn die Maschine nicht weiter weiß:** Jeder Ablauf endet im schlimmsten Fall als Aufgabe für einen Admin, nie in einem stillen Hängenbleiben. | Wolfgang will alles an einem Ort sehen. |
| G-10 | **Mitteilungen sind selbst ein Ablauf (A-28):** „angenommen“ ist nicht „zugestellt“. Rechtlich wichtige Mitteilungen liegen zusätzlich im Konto. | Mails gehen verloren. |
| G-11 | **Jede Admin-Entscheidung ist ein offener Punkt** (neu 1.0.18, [48](../docs/48-admin-aufgaben-lager-lieferanten.md)): Wartet ein Ablauf auf einen Admin, steht er auf der Seite „Offene Punkte“ und als Ticket im IT-Ticketsystem (IT-Ticket-ID mit Link bei jeder Admin-Aktion; Ticket wird automatisch geschlossen, sobald im Shop erledigt), mit Frist und dem, was nach der Frist automatisch passiert. „Aufgabe“ heißt in diesem Kapitel immer ein solcher offener Punkt. | Nichts bleibt liegen, weil es niemand gesehen hat. |

#### Zeitgrenzen auf einen Blick

**Entschieden 9.12.2026, 01:04 (Wolfgang Preier, O-91).** Werte mit „Vorschlag“ warten noch auf eine Bestätigung.

| Zeitgrenze | Wert | Folge bei Ablauf | Ablauf |
|---|---|---|---|
| Sitzung | **solange sie aktiv ist**, **höchstens 12 h** (O-91, präzisiert 9.12.2026 01:59): Sie endet beim Abmelden, wenn der Server das Ende erkennt (Abschiedssignal ohne Folgeanfrage binnen 2 min, oder 1 h ohne Lebenszeichen, O-98) oder nach 12 h | **Warenkorb wird mit der Sitzung gelöscht**; erneute Anmeldung mit Passkey; Bestelllisten bleiben im Konto | A-03 |
| Warenkorb | **gehört zur Sitzung** und endet mit ihr (höchstens 12 h); Preise werden bei jedem Öffnen neu berechnet | gelöscht; wer etwas aufheben will, legt es in eine Bestellliste | A-04 |
| Warenkorb-Link aus MCP oder Mail-Bestellung | 7 Tage ([04](../docs/04-dienste-api-mcp.md)) | Link ungültig, Inhalt bleibt als Bestellliste „Entwurf“ im Konto | A-04, A-24 |
| **Kassenstand** (geprüfte Fassung des Warenkorbs) | **30 min** | beim nächsten Klick neue Prüfkette, Unterschiede werden angezeigt | A-05 |
| Stripe-Zahlungsseite | **30 min** (kürzeste Zeit, die Stripe erlaubt [T-14]) | Sitzung verfällt, Kunde kann neu zahlen oder Zahlart wechseln | A-09 |
| Bestellung mit Online-Zahlung, nicht bezahlt | **24 h** | Bestellung erlischt, Reservierungen frei | A-06, A-09 |
| Vorkasse per Überweisung | **3 Werktage**, Erinnerung nach 2 Werktagen | Bestellung erlischt, späte Zahlung → Guthaben | A-10 |
| Firmenfreigabe | Erinnerung nach 2 Werktagen, verfällt nach 14 Tagen ([35](../docs/35-verkauf-firmenfunktionen.md)) | Bestellung erlischt | A-07 |
| PPC-Bestellfreigabe | **2 Werktage**: nach 1 Werktag Aufgabe „dringend“, nach 2 Werktagen erlischt die Bestellung | Bestellung erlischt, Kunde informiert | A-08 |
| Partner-Aufruf (Stripe, Bank, Paketdienst) | 30 s je Aufruf, danach `unklar` | Abgleichlauf alle 5 min, nach 24 h Aufgabe | G-03 |
| Angebot | 14 Tage ([42](../docs/42-geschaeftsregeln-ablaeufe.md)) | ANGEBOT_ABGELAUFEN | A-23 |
| Rücktrittsfrist Privat | 14 Tage ab Übergabe (§ 11 FAGG) | Rücktritt nur noch als Kulanz | A-18 |
| Erstattung nach Rücktritt | spätestens 14 Tage (§ 14 FAGG) | Aufgabe „Frist läuft ab“ 3 Tage vorher | A-20 |
| Mahnstufen | Tag 3, 14, 28, 35 ([08](../docs/08-zahlung.md)) | nächste Stufe, dann Kundensperre | A-21 |
| Rückgabe angemeldet, Ware nicht abgegeben | **30 Werktage, höchstens 7 Wochen** | Rückgabe erlischt, Kunde informiert | A-19 |
| Zustellversuch erfolglos | **2 Versuche**, dann Abholung im Büro oder Paket | A-15 Rückfall | A-15 |

### 3. Übersicht aller Abläufe

| Nr. | Ablauf | Auslöser | Ergebnis | Hauptkapitel | Grafik |
|---|---|---|---|---|---|
| A-01 | Registrierung | Kunde füllt Formular aus | Konto (unbestätigt) | [20](../docs/20-kundenkonto.md) | [12](../diagramme/12_ablaeufe_uebersicht.png) |
| A-02 | Kontobestätigung | Kunde wählt Weg (Admin, WhatsApp, UID, KI-Anruf) | Konto bestätigt | [35](../docs/35-verkauf-firmenfunktionen.md) | [12](../diagramme/12_ablaeufe_uebersicht.png) |
| A-03 | Anmeldung und Sitzung | Kunde meldet sich an | Sitzung | [20](../docs/20-kundenkonto.md), [14](../docs/14-sicherheit-pqc.md) | – |
| A-04 | Warenkorb | Artikel hinzufügen | geprüfter Warenkorb | [35](../docs/35-verkauf-firmenfunktionen.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md) | [13](../diagramme/13_kasse_ablauf.png) |
| **A-05** | **Kasse (Checkout)** mit Prüfkette K-01 bis K-20 | „Zur Kasse“ | Bestellung eingegangen | dieses Kapitel | [13](../diagramme/13_kasse_ablauf.png), [14](../diagramme/14_kasse_preisaenderung.png) |
| A-06 | Bestellung annehmen | Bestellbutton | Auftrag angenommen oder erloschen | [42](../docs/42-geschaeftsregeln-ablaeufe.md) | [16](../diagramme/16_bestellung_zustaende.png) |
| A-07 | Firmenfreigabe (Budget) | Budget überschritten oder Budget 0 | freigegeben oder abgelehnt | [35](../docs/35-verkauf-firmenfunktionen.md) | [18](../diagramme/18_freigaben.png) |
| A-08 | PPC-Bestellfreigabe (Bestellgrenze) | kumulierte Grenze überschritten | freigegeben oder abgelehnt | [08](../docs/08-zahlung.md) | [18](../diagramme/18_freigaben.png) |
| A-09 | Online-Zahlung (Stripe) | Bestellung mit Karte, eps, Wallet | Zahlung eingegangen | [08](../docs/08-zahlung.md) | [17](../diagramme/17_zahlung_online.png) |
| A-10 | Überweisung, Vorkasse und Rechnung | Bestellung mit Überweisung | Zahlung gutgeschrieben | [08](../docs/08-zahlung.md) | [17](../diagramme/17_zahlung_online.png) |
| A-11 | SEPA-Lastschrift (Mandat, Einzug, Rücklastschrift) | Mandat, fällige Forderung | Einzug gutgeschrieben | [08](../docs/08-zahlung.md) | – |
| A-12 | Kundenguthaben | Gutschrift, Überzahlung | ausgezahlt oder verrechnet | [10](../docs/10-rueckgaben-guthaben.md) | [19](../diagramme/19_rueckgabe_erstattung.png) |
| A-13 | Beschaffung beim Distributor | Auftrag ohne eigenen Bestand | Ware unterwegs | [07](../docs/07-import-preis.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md) | – |
| A-14 | Wareneingang und Eingangskontrolle | Lieferung kommt an | Bestand gebucht | [07](../docs/07-import-preis.md) | – |
| A-15 | Zustellung mit eigener Tour | Ware bereit, Lieferart Zustellung | übergeben | [09](../docs/09-lieferung.md) | – |
| A-16 | Paketversand | Ware bereit, Lieferart Paket | zugestellt | [09](../docs/09-lieferung.md) | – |
| A-17 | Rechnung und E-Rechnung | Lieferung bzw. Leistung | Rechnung zugestellt | [12](../docs/12-buchfuehrung-bmd.md) | – |
| A-18 | Widerruf (Rücktritt nach FAGG) | Widerrufsbutton, Mail, Brief | Rücktritt erfasst | [10](../docs/10-rueckgaben-guthaben.md) | [19](../diagramme/19_rueckgabe_erstattung.png) |
| A-19 | Rückgabe und Reklamation | Kunde meldet Rückgabe | Ware zurück, geprüft | [10](../docs/10-rueckgaben-guthaben.md) | [19](../diagramme/19_rueckgabe_erstattung.png) |
| A-20 | Erstattung | Rücktritt, Rückgabe, Storno nach Zahlung | Geld beim Kunden | [08](../docs/08-zahlung.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md) | [19](../diagramme/19_rueckgabe_erstattung.png) |
| A-21 | Mahnung und Kundensperre | Forderung fällig und offen | bezahlt, gesperrt oder abgeschrieben | [08](../docs/08-zahlung.md) | [20](../diagramme/20_mahnung_sperre.png) |
| A-22 | Abo und Hosting: Abschluss, Abrechnung, Änderung, Kündigung | Vertrag | Vertrag beendet | [19](../docs/19-abos-hosting.md) | [21](../diagramme/21_vertrag_abo.png) |
| A-23 | Angebot (Anfrage, Erstellung, Annahme) | „Angebot anfordern“ | Angebot angenommen oder abgelaufen | [35](../docs/35-verkauf-firmenfunktionen.md) | – |
| A-24 | Schnellbestellung (Mail, CSV, API) | Mail, Datei, API-Aufruf | Warenkorb-Entwurf | [35](../docs/35-verkauf-firmenfunktionen.md) | – |
| A-25 | Import und Preisänderung | Preisliste des Distributors | neuer Preis veröffentlicht | [07](../docs/07-import-preis.md) | [06](../diagramme/06_import_preis.png) |
| A-26 | Manuelle Preisfreigabe | Preis außerhalb der Schutzregel | freigegeben oder verworfen | [07](../docs/07-import-preis.md), [41](../docs/41-architektur-sicherheit-pruefung.md) | [06](../diagramme/06_import_preis.png) |
| A-27 | Monatsabschluss und Übergabe an die Steuerberatung | Monatsende | BuErf-Paket übergeben | [12](../docs/12-buchfuehrung-bmd.md) | [08](../diagramme/08_bmd_uebergabe.png) |
| A-28 | Mitteilungen (Mail, Konto, WhatsApp) | jedes Ereignis mit Mitteilung | zugestellt oder Aufgabe | [11](../docs/11-support-nachverfolgung.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md) | – |
| A-29 | Schreibstopp und Wechsel des Schreibknotens | D2 nicht synchron, D1 ausgefallen | wieder schreibfähig | [40](../docs/40-ausfallmodell-integritaet.md) | [22](../diagramme/22_schreibstopp.png) |
| A-30 | Release und Rückfall auf die Vorversion | erster Dienstag im Monat | neue Version läuft | [36](../docs/36-release-zyklus-rueckfall.md) | – |
| A-31 | Reklamation beim Lieferanten (RMA) | Defekt | Gutschrift, Tausch oder Ablehnung | [10](../docs/10-rueckgaben-guthaben.md) | – |
| A-32 | Datenlöschung und Aufbewahrung | Frist erreicht, Antrag | gelöscht oder gesperrt | [39](../docs/39-datenklassen-loeschung.md) | – |
| A-33 | Support-Ticket | Kunde schreibt | gelöst | [11](../docs/11-support-nachverfolgung.md) | – |
| A-34 | Schwachstelle (SW-xx) und Sicherheitsvorfall (VF-xx) | Meldung, Feed, Erkennung | behoben, gemeldet | [46](../docs/46-lieferkette-sicherheitsnachweise.md), [44](../docs/44-herstellerpflichten-konformitaet.md) | – |
| A-35 | Herstellerpflichten (H-xx) und Verpackung (P-xx) | Inverkehrbringen, Meldefristen | Nachweis abgelegt | [44](../docs/44-herstellerpflichten-konformitaet.md), [45](../docs/45-ppwr-verpackung.md) | – |
| A-36 | Inventur und Bestandskorrektur | Stichtag | Bestand bestätigt | [12](../docs/12-buchfuehrung-bmd.md) | – |

Die Abläufe A-34 und A-35 sind in ihren Kapiteln bereits mit Fristen und Rückfällen beschrieben; hier stehen nur die Verbindungen zu den anderen Abläufen.

### 4. Konto: A-01 Registrierung, A-02 Kontobestätigung, A-03 Anmeldung

#### A-01 Registrierung

**Schritte:** (1) Formular mit Kontoart (Privat oder Firma), Name, Mail, Telefon, Anschrift, bei Firmen UID (optional); ALTCHA gegen Missbrauch. (2) Mail mit Bestätigungslink (Double-Opt-in, Link öffnet eine Seite mit Schaltfläche, erst der POST wirkt; [42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 9). (3) Anlage des ersten Zugangs: Passkey (bevorzugt) oder Passwort mit TOTP. (4) Konto besteht, **unbestätigt** (A-02).

| Rückfall | Was passiert |
|---|---|
| AB | Formular verlassen: nichts gespeichert. Mail-Link nicht geklickt: siehe ZU. |
| ZU | Bestätigungslink gilt 24 h (Vorschlag). Danach wird der Entwurf nach 7 Tagen gelöscht (Datenklasse „Entwurf“, [39](../docs/39-datenklassen-loeschung.md)); die Mail-Adresse ist wieder frei. |
| FE fachlich | Mail-Adresse schon vorhanden: Hinweis „Für diese Adresse gibt es schon ein Konto“ **erst in der Mail**, nicht im Formular (sonst lässt sich prüfen, wer Kunde ist). UID ungültig: Konto wird trotzdem angelegt, UID-Bestätigung (A-02 Weg 3) ist dann nicht möglich. |
| FE technisch | Mail nicht angenommen (A-28): Hinweis auf der Seite mit „Erneut senden“ (höchstens 3-mal je Stunde). |
| OK | KUNDE_ANGELEGT; Willkommensmail mit den Wegen der Bestätigung. |

#### A-02 Kontobestätigung (SV-01)

**Schritte:** Kunde wählt einen Weg ([35](../docs/35-verkauf-firmenfunktionen.md)): Admin, WhatsApp-Code, UID (nur Firma, Stufe 2 mit Name und Anschrift) oder später KI-Anruf. **Ergebnis:** KONTO_BESTAETIGT mit Weg.

| Rückfall | Was passiert |
|---|---|
| AB | Kunde bricht den WhatsApp-Weg ab: Code verfällt nach 15 min, kann neu angefordert werden (höchstens 5 je Tag). |
| ZU | Unbestätigte Konten bleiben bestehen (Ansehen, Listen, Angebote gehen); nach 12 Monaten ohne Anmeldung Erinnerung, nach 24 Monaten Löschung ([39](../docs/39-datenklassen-loeschung.md)). |
| FE fachlich | WhatsApp-Nummer passt nicht zur Telefonnummer: Hinweis, Weg „Admin“ wird angeboten. UID-Abfrage nennt anderen Namen: keine Bestätigung, Aufgabe für Admin. |
| FE Partner | VIES nicht erreichbar: Wiederholung nach dem Muster G-03 (stündlich, 24 h), Kunde sieht „UID-Prüfung läuft“. |
| OK | KONTO_BESTAETIGT; Bestellbutton zeigt jetzt „Zahlungspflichtig bestellen“. |
| Widerruf der Bestätigung | Admin kann die Bestätigung zurücknehmen (z. B. Betrugsverdacht): KONTO_BESTAETIGUNG_ENTZOGEN. Offene Kassen fallen bei der Prüfkette (K-01) heraus; bereits eingegangene Bestellungen gehen in eine Aufgabe. |

#### A-03 Anmeldung und Sitzung

**Schritte:** Passkey (WebAuthn) oder Passwort mit TOTP → Sitzung im Schema `kurz.sitzung` (UNLOGGED, [05](../docs/05-daten-postgresql.md)), Cookie `SameSite=Strict`, **ohne Ablaufdatum** (Sitzungscookie, der Browser löscht ihn beim Schließen).

**Wie der Server das Ende einer Sitzung erkennt (Vorgabe 9.12.2026, 01:59):**

1. **Abmelden:** sofort.
2. **Abschiedssignal (Normalfall):** Beim Verlassen einer Shopseite sendet der Browser ein kurzes Signal (`pagehide` mit `navigator.sendBeacon`). Folgt binnen **2 Minuten** keine weitere Anfrage dieser Sitzung (also kein Wechsel auf eine andere Shopseite), gilt die Sitzung als beendet (O-98, entschieden 9.12.2026 02:17).
3. **Lebenszeichen (Sicherheitsnetz):** Jede geöffnete Shopseite sendet alle 5 Minuten ein kleines Lebenszeichen (ohne JavaScript zählt jeder Seitenaufruf). Das Abschiedssignal ist nur „nach bestem Bemühen“ und fehlt bei Absturz, leerem Akku, Netzverlust oder wenn das Handy den Browser beendet. Bleibt jedes Lebenszeichen **1 Stunde** aus, gilt die Sitzung ebenfalls als beendet (O-98). Die Stunde ist bewusst großzügig: Handy-Browser frieren Tabs im Hintergrund ein, und ein kurzer Wechsel in eine andere App soll den Warenkorb nicht kosten.
4. **Höchstdauer:** 12 Stunden nach der Anmeldung, auch wenn der Browser die ganze Zeit offen ist.
5. **Technisch:** Datenbankwechsel (A-29) beendet alle Sitzungen.

In allen fünf Fällen löscht der Fristenlauf **Sitzung und Warenkorb gemeinsam**. Der Warenkorb enthält nie Reservierungen (die entstehen erst mit dem Bestellbutton), daher wird dabei nichts freigegeben. Eine schon abgeschickte Bestellung ist kein Warenkorb mehr und bleibt.

| Rückfall | Was passiert |
|---|---|
| AB | Abmelden löscht Sitzung und Warenkorb sofort. Vorher fragt der Shop, wenn der Warenkorb nicht leer ist: „Warenkorb als Bestellliste aufheben?“ |
| ZU | Abschiedssignal ohne Folgeanfrage binnen 2 min, 1 h ohne Lebenszeichen oder 12 h erreicht: Sitzung und Warenkorb werden gelöscht. Eine Viertelstunde vor Ablauf der 12 h zeigt eine offene Seite den Hinweis „Ihre Sitzung endet um … Uhr – Warenkorb als Bestellliste aufheben?“. Eine offene Kasse kann nicht mehr bestellt werden (der Kassenstand gehört zur Sitzung). |
| FE fachlich | Fünf falsche Versuche: 15 min Pause für dieses Konto und diese Adresse (sedat zählt zusätzlich je IP, [28](../docs/28-eingang-sedat-cluster.md)). Passkey verloren: Wiederherstellung nur über Admin nach Rückruf ([20](../docs/20-kundenkonto.md)). |
| FE technisch | Datenbank-Wechsel (A-29): UNLOGGED-Tabellen sind nach einem Wechsel leer, alle Kunden müssen sich neu anmelden; damit enden auch alle Warenkörbe. Das ist gewollt und wird auf der Statusseite erklärt; Bestelllisten bleiben. |
| OK | Anmeldung; keine Journal-Ereignisse (Sitzungen sind keine Geschäftsvorfälle), aber Sicherheitsprotokoll ([14](../docs/14-sicherheit-pqc.md)). |

### 5. A-04 Warenkorb

Der Warenkorb ist **noch kein Geschäftsvorfall**. Er gehört **zur Sitzung** (Tabelle `kurz.warenkorb` mit Verweis auf `kurz.sitzung`, gelöscht mit ihr, Vorgabe 9.12.2026) und steht nicht im Journal. Wer Artikel über das Ende der Sitzung hinaus oder auf einem anderen Gerät braucht, nutzt eine **Bestellliste** im Konto (SV-04); sie lässt sich mit einem Klick in den Warenkorb übernehmen.

**Schritte:** Artikel, Paket, Liste (`<Kundennummer>-L-n`), Gutschein, Aktionscode oder CSV hinzufügen. Bei jedem Hinzufügen berechnet ppc-core den **verbindlichen Preis** ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 3) und merkt sich Preis und Preisversion je Position („Preis beim Hinzufügen“). Jedes spätere Öffnen rechnet neu und zeigt Unterschiede an.

| Rückfall | Was passiert |
|---|---|
| AB | Position entfernen, Menge ändern, Warenkorb leeren (mit Rückfrage), in eine Liste verschieben. Keine Spuren im Journal. |
| ZU | Der Warenkorb endet mit der Sitzung (A-03). Gutscheine und Aktionscodes sind im Warenkorb **nicht reserviert**; reserviert wird erst mit dem Bestellbutton. |
| FE fachlich | Artikel nicht mehr erhältlich, gesperrt (Rückruf, [44](../docs/44-herstellerpflichten-konformitaet.md)) oder für die Kontoart nicht bestellbar (Pakete nur für Firmen): Position bleibt sichtbar, ausgegraut, mit Grund und Vorschlag (Nachfolger, ähnliche Artikel, auf Liste setzen). |
| FE technisch | ppc-core nicht erreichbar: die statische Seite zeigt den zuletzt veröffentlichten Preis mit Preisversion und dem Hinweis, dass in der Kasse neu gerechnet wird. |
| OK | Weiter zur Kasse (A-05). |

### 6. A-05 Kasse (Checkout) im Detail

![Ablauf der Kasse](../diagramme/13_kasse_ablauf.png)

Die Kasse ist der Ort, an dem aus einem unverbindlichen Warenkorb eine verbindliche Bestellung wird. Deshalb gilt hier die Regel G-08 („neu prüfen statt vertrauen“) besonders streng. Zwischen dem Öffnen der Kasse und dem Klick auf „Zahlungspflichtig bestellen“ können Minuten oder Stunden vergehen. In dieser Zeit kann sich ändern:

- der **Preis** eines Artikels (bis zu 10 Preisänderungen je Artikel und Tag aus den Distributor-Daten, [07](../docs/07-import-preis.md));
- die **Verfügbarkeit** und Lieferzeit (eigener Bestand von einer anderen Bestellung verbraucht, Distributor ausverkauft);
- die **Gültigkeit** eines Aktionscodes (z. B. `BlackFriday27` gilt bis Mitternacht), eines Gutscheins (in einem zweiten Fenster eingelöst) oder eines Angebots (Ablauf nach 14 Tagen);
- das **Budget** der Firma (ein Kollege hat inzwischen bestellt) und der Stand der **Bestellgrenze** (eine andere Bestellung ist inzwischen offen);
- der **Status des Kunden** (gesperrt nach Mahnung, Bestätigung entzogen, Mandat widerrufen);
- die **Steuer** (UID inzwischen ungültig, Lieferland geändert);
- die **Betriebszeiten** und freien Lieferfenster.

#### 6.1 Der Kassenstand

Die Kasse arbeitet mit einem **Kassenstand**: einer geprüften, nummerierten Fassung des Warenkorbs mit allen Preisen, Kosten, Rabatten, Steuern, Zahlarten und Prüfergebnissen. Er hat eine **Versionsnummer** und eine **Prüfsumme** über alles, was der Kunde sieht.

1. Beim Öffnen der Kasse und nach jeder Änderung läuft die **Prüfkette** (6.2) und erzeugt einen neuen Kassenstand.
2. Die Seite zeigt genau diesen Kassenstand. Das Formular des Bestellbuttons trägt Versionsnummer und Prüfsumme.
3. Beim Klick auf **„Zahlungspflichtig bestellen“** läuft die Prüfkette **noch einmal**, in derselben Datenbank-Transaktion, in der die Bestellung angelegt wird. Budget, Bestellgrenze, Gutschein und Bestand werden dabei mit Zeilensperren (`SELECT … FOR UPDATE`) gelesen, damit zwei gleichzeitige Bestellungen dasselbe Budget nicht doppelt verbrauchen.
4. **Stimmt die neue Prüfsumme mit der angezeigten überein**, entsteht die Bestellung (A-06).
5. **Weicht sie ab**, entsteht **keine** Bestellung. Der Kunde sieht den neuen Kassenstand mit allen Unterschieden markiert (6.3) und entscheidet neu. Ein stilles Anpassen gibt es nicht, auch nicht zugunsten des Kunden, wenn sich dadurch an anderer Stelle etwas ändert.
6. Ein Kassenstand gilt 30 min (O-91). Ein älterer Kassenstand wird beim Klick immer neu berechnet, auch wenn sich nichts geändert hätte; der Kunde merkt davon nur etwas, wenn es Unterschiede gibt.

Rechtlicher Hintergrund: Unmittelbar vor der Bestellung müssen Verbraucher die wesentlichen Merkmale, den **Gesamtpreis** einschließlich Steuern und aller Liefer- und sonstigen Kosten klar sehen, und der Bestellbutton muss eindeutig auf die Zahlungspflicht hinweisen (§ 8 Abs 1 und 2 FAGG, Art. 8 Abs. 2 Verbraucherrechte-Richtlinie 2011/83/EU). Ein Preis, der sich nach dem Klick ändert, wäre nicht der angezeigte Gesamtpreis. Der Kassenstand stellt sicher, dass der Kunde genau das bestellt, was er gesehen hat. Bei Firmen gilt dieselbe Technik, weil sie Streit vermeidet.

#### 6.2 Die Prüfkette K-01 bis K-20

Die Prüfkette läuft **immer vollständig und immer in dieser Reihenfolge**. Spätere Schritte hängen von früheren ab (eine Preisänderung ändert den Warenwert, der Warenwert die Lieferkosten, die Lieferkosten den Gesamtbetrag, der Gesamtbetrag Budget und Bestellgrenze). Deshalb wird nach jeder Entscheidung des Kunden die **ganze** Kette neu gerechnet, nicht nur der betroffene Schritt.

Jeder Schritt liefert eines von fünf Ergebnissen:

| Ergebnis | Bedeutung | Bestellbutton |
|---|---|---|
| **in Ordnung** | nichts zu tun | aktiv |
| **Hinweis** | der Kunde soll es sehen, muss aber nichts tun (z. B. Preis gesunken, Gesamtbetrag dadurch niedriger) | aktiv |
| **Bestätigung nötig** | der Kunde muss sich entscheiden (z. B. Preis gestiegen) | aus, bis entschieden |
| **Hindernis** | so geht es nicht (z. B. Konto gesperrt, Artikel nicht lieferbar) | aus, mit Grund und Lösungsweg |
| **Umleitung** | die Bestellung geht, braucht danach aber eine Freigabe | aktiv, mit Hinweis „Freigabe nötig“ |

| Nr. | Prüfung | Grundlage | Mögliche Ergebnisse |
|---|---|---|---|
| K-01 | **Konto:** bestätigt (SV-01), nicht gesperrt (Kundensperre, A-21), Benutzer darf bestellen (Rolle nicht Leser oder Buchhaltung) | [35](../docs/35-verkauf-firmenfunktionen.md), [08](../docs/08-zahlung.md), [20](../docs/20-kundenkonto.md) | Hindernis mit Weg zur Bestätigung bzw. zur offenen Rechnung |
| K-02 | **Artikel bestellbar:** aktiv, nicht gesperrt (Rückruf, Sicherheitswarnung, [44](../docs/44-herstellerpflichten-konformitaet.md)), für die Kontoart erlaubt (Pakete nur Firma) | [07](../docs/07-import-preis.md), [10](../docs/10-rueckgaben-guthaben.md) | Hindernis je Position |
| K-03 | **Preis je Position** neu von ppc-core, verglichen mit dem zuletzt angezeigten Preis | [42](../docs/42-geschaeftsregeln-ablaeufe.md) | Hinweis (gesunken) oder Bestätigung nötig (gestiegen), siehe 6.3 |
| K-04 | **Angebotspreis:** Positionen aus einem Angebot behalten ihren Preis bis zum Ablauf (14 Tage); ist das Angebot inzwischen abgelaufen, gilt der Listenpreis | [42](../docs/42-geschaeftsregeln-ablaeufe.md), A-23 | Bestätigung nötig |
| K-05 | **Menge:** Höchstmenge je Artikel und Kunde, Verpackungseinheit, Mindestmenge | [08](../docs/08-zahlung.md) | Bestätigung nötig (Menge wird auf das Erlaubte gesetzt) |
| K-06 | **Staffelpreis** (ab 11 Stück): Menge geändert → Staffel neu | [35](../docs/35-verkauf-firmenfunktionen.md) | Hinweis oder Bestätigung |
| K-07 | **Verfügbarkeit und Lieferzeit:** eigener Bestand frei, sonst Lieferant laut Auswahlregel mit Kategorien; Lagerregel des Artikels („Mindestlager“ oder „extern genügt“); zugesagter Termin noch haltbar | [48](../docs/48-admin-aufgaben-lager-lieferanten.md), Abschnitte 3 und 4 | Hinweis (später lieferbar) oder Bestätigung (Termin nicht mehr haltbar, Teillieferung?) |
| K-08 | **Pflicht-Zusatzleistungen:** Drucker, PC, Laptop, Server nur mit Einrichtung und Zustellung vor Ort | [09](../docs/09-lieferung.md) | Hindernis, wenn entfernt; Hinweis, wenn automatisch ergänzt |
| K-09 | **Aktionscode:** gültig (Zeitraum, Mindestwert, ausgenommene Artikel), höchstens einer je Bestellung | [35](../docs/35-verkauf-firmenfunktionen.md) | Bestätigung nötig, wenn abgelaufen oder Mindestwert unterschritten |
| K-10 | **Gutscheine:** noch nicht eingelöst, Restwert | [35](../docs/35-verkauf-firmenfunktionen.md) | Bestätigung nötig |
| K-11 | **Mindestdeckungsbeitrag** 5 % nach allen Vergünstigungen | [42](../docs/42-geschaeftsregeln-ablaeufe.md), O-83 | bei Unterschreitung: Aktionscode wirkt nur bis zur Grenze (Hinweis); nie ein Hindernis für den Kunden |
| K-12 | **Lieferart nach Zustellstaffel:** Warenwert unter 100 € → Paket; ab 100/200/500 € Zustellung frei bis 30/60/150 min Fahrzeit; Abnahmevertrag 0 € | [09](../docs/09-lieferung.md) | Bestätigung nötig, wenn sich Lieferart oder Lieferkosten ändern |
| K-13 | **Zustellgebiet** (bis 2,5 h Fahrzeit) und **Lieferadresse** (Packstation nur bei Paket) | [09](../docs/09-lieferung.md), [35](../docs/35-verkauf-firmenfunktionen.md) | Hindernis mit Vorschlag (andere Adresse, Paket) |
| K-14 | **Lieferkosten** neu berechnet (Paket 25 € + 10 €/kg; Fahrzeit über der Freigrenze 50 €/h je angefangene 15 min) | [09](../docs/09-lieferung.md) | Bestätigung nötig, wenn höher |
| K-15 | **Lieferfenster und Betriebszeiten:** gewählter Termin noch frei | [35](../docs/35-verkauf-firmenfunktionen.md) | Bestätigung (neuer Termin wählen) |
| K-16 | **Steuer:** Leistungsort, UID gültig (Stufe 2), OSS-Satz des Lieferlands | [12](../docs/12-buchfuehrung-bmd.md) | Bestätigung nötig, wenn sich der Bruttobetrag ändert |
| K-17 | **Zahlarten:** erlaubt für Kunde und Betrag (Rechnung nur nach Freigabe, Lastschrift nur mit gültigem Mandat), **Zahlart-Rabatt** neu | [08](../docs/08-zahlung.md) | Bestätigung nötig, wenn die gewählte Zahlart wegfällt oder der Rabatt sich ändert |
| K-18 | **Budget der Firma** (Budget 0, je Mitarbeiter, je Firma und Monat) | [35](../docs/35-verkauf-firmenfunktionen.md), A-07 | Umleitung „Firmenfreigabe nötig“ |
| K-19 | **Bestellgrenze von PPC** kumuliert (offene Bestellungen + offene Forderungen + dieser Kassenstand, Standard 1.000 €); **entfällt bei Kunden mit Sofortannahme** (O-92) | [08](../docs/08-zahlung.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md), A-08 | Umleitung „Freigabe durch PPC nötig“ |
| K-20 | **Pflichtinformationen vollständig:** AGB, Rücktrittsbelehrung (Privat), Vertragsunterlagen für Abo und Hosting, Zustimmung zum vorzeitigen Beginn (§ 18 FAGG) wo nötig | [24](../docs/24-rechtstexte.md), [19](../docs/19-abos-hosting.md) | Bestätigung nötig (Häkchen) |

**Wichtig bei Preissenkungen:** Ein niedrigerer Artikelpreis ist nicht immer günstiger für den Kunden. Fällt der Warenwert dadurch unter 100 €, wechselt die Lieferart von „Zustellung frei“ auf „Paket 25 € + 10 €/kg“ (K-12, K-14), und der Gesamtbetrag kann **steigen**. Deshalb entscheidet nicht der einzelne Preis, sondern der **Gesamtbetrag und jede einzelne Kostenzeile**: Steigt irgendeine Zeile oder der Gesamtbetrag, braucht es eine Bestätigung; sinkt alles, genügt ein Hinweis.

![Preisänderung in der Kasse](../diagramme/14_kasse_preisaenderung.png)

#### 6.3 Preisänderung in der Kasse: was der Kunde sieht und tun kann

Ändert sich ein Preis (K-03) oder eine andere Zeile, zeigt die Kasse über der Positionsliste einen deutlichen Kasten:

> **Seit Sie die Kasse geöffnet haben, hat sich etwas geändert.** Bitte prüfen Sie die markierten Zeilen. Es wurde noch nichts bestellt.

Jede geänderte Position zeigt **alten Preis (durchgestrichen), neuen Preis, Unterschied in Euro und Prozent** und den Grund, soweit bekannt („Preis des Lieferanten gestiegen“, „Aktion beendet“). Darunter stehen die **Folgen** in Klartext, z. B. „Durch die Änderung steigen die Lieferkosten von 0,00 € auf 35,00 €, weil der Warenwert unter 100 € fällt“ oder „Die Bestellung braucht jetzt die Freigabe Ihrer Firma, weil Ihr Monatsbudget überschritten wird“.

Der Kunde hat **je Position** und **für den ganzen Warenkorb** diese Möglichkeiten:

| Möglichkeit | Wirkung je Position | Wirkung für alles |
|---|---|---|
| **Neuen Preis annehmen** | Position bleibt, neuer Preis gilt | „Alle Änderungen annehmen“ |
| **Position löschen** | Position verschwindet aus dem Warenkorb | – |
| **In eine Bestellliste verschieben** | Position wandert in eine Merk- und Bestellliste (SV-04): bestehende Liste wählen oder neue Liste „Aus der Kasse vom <Datum>“; die Liste zeigt immer den aktuellen Preis | „Alles in eine Liste verschieben“ (Warenkorb danach leer) |
| **Menge ändern** | z. B. auf die Höchstmenge oder in eine günstigere Staffel | – |
| **Alles löschen** | – | Warenkorb leeren (mit Rückfrage „Wirklich alle Positionen entfernen?“) |
| **Angebot anfordern** | – | aus dem Kassenstand wird eine Angebotsanfrage (A-23); sinnvoll bei großen Beträgen, weil ein Angebot den Preis 14 Tage hält |

**Nach jeder Entscheidung läuft die ganze Prüfkette K-01 bis K-20 neu.** Das ist nötig, weil jede Entscheidung Folgen hat:

| Entscheidung des Kunden | Mögliche Folge, die neu geprüft wird |
|---|---|
| Position gelöscht oder verschoben | Warenwert sinkt → Zustellstaffel (K-12), Lieferkosten (K-14), Mindestwert des Aktionscodes (K-09), Staffelpreis anderer Positionen derselben Gruppe (K-06), Pflicht-Zusatzleistung ohne Hauptartikel (K-08: Einrichtung ohne Drucker wird mit entfernt, nach Rückfrage) |
| Neuen (höheren) Preis angenommen | Warenwert steigt → Budget (K-18), Bestellgrenze (K-19), Zahlart-Grenzen (K-17) |
| Menge geändert | Höchstmenge (K-05), Staffel (K-06), Verfügbarkeit (K-07), Gewicht und damit Paketkosten (K-14) |
| Alles in eine Liste verschoben | Warenkorb leer; Gutscheine und Aktionscode bleiben bis zum Ende der Sitzung im (leeren) Warenkorb gemerkt |

Erst wenn kein Schritt mehr „Bestätigung nötig“ oder „Hindernis“ meldet, wird der Bestellbutton aktiv. Ein Kreislauf ist ausgeschlossen, weil die Prüfkette nur vorwärts rechnet und Kundenentscheidungen die Zahl der offenen Punkte nur verkleinern.

#### 6.4 Abbruch, Zeitüberschreitung und Fehler in der Kasse

| Fall | Art | Was passiert | Journal |
|---|---|---|---|
| Kunde verlässt die Kasse (Zurück, anderer Link) | AB | Nichts. Warenkorb bleibt in der Sitzung, Kassenstand verfällt. | – |
| Kunde schließt den Browser | AB | Sitzung endet 2 min nach dem Abschiedssignal (ohne Signal nach 1 h ohne Lebenszeichen); Warenkorb und Kassenstand werden gelöscht. | – |
| Kunde klickt „Warenkorb leeren“ | AB | Rückfrage, dann leer. | – |
| Sitzung endet (Abschiedssignal + 2 min, 1 h ohne Lebenszeichen oder 12 h) | ZU | Warenkorb gelöscht; nach erneuter Anmeldung leerer Warenkorb, Hinweis auf die Bestelllisten. | – |
| Kassenstand älter als 30 min | ZU | Klick auf den Bestellbutton rechnet neu; bei Unterschieden 6.3, sonst Bestellung. | – |
| Doppelklick oder zweimal abgeschickt | FE | Der Schlüssel des Kassenstands ist eindeutig (G-01): der zweite Klick zeigt dieselbe Bestellung. | einmal BESTELLUNG_EINGEGANGEN |
| Kasse in zwei Fenstern | FE | Beide Fenster haben denselben Warenkorb. Wer zuerst bestellt, gewinnt; das andere Fenster zeigt beim Klick „Dieser Warenkorb wurde soeben bestellt (Bestellung …)“. | einmal |
| Zwei Kollegen verbrauchen dasselbe Firmenbudget gleichzeitig | FE | Zeilensperre auf das Budget (6.1, Schritt 3): der zweite bekommt die Umleitung „Firmenfreigabe nötig“. | – |
| Gutschein in einem anderen Fenster eingelöst | FE | K-10 meldet „bereits eingelöst“, Bestätigung nötig. | – |
| Artikel wird während der Kasse gesperrt (Rückruf) | FE | K-02 Hindernis; Position kann gelöscht oder auf eine Liste verschoben werden. | – |
| ppc-core oder Datenbank kurz nicht erreichbar | FE technisch | Bestellbutton zeigt „Die Kasse ist gerade nicht verfügbar. Ihr Warenkorb bleibt erhalten.“ Nichts wird belastet, weil die Zahlungsseite erst **nach** der gespeicherten Bestellung entsteht. | – |
| Schreibstopp (A-29) | FE technisch | wie oben (G-07). | – |
| Bestellbutton geklickt, Antwort kommt nicht an (Netz weg) | FE | Kunde lädt neu oder öffnet „Meine Bestellungen“: die Bestellung ist da oder nicht; ein erneuter Klick erzeugt dank Schlüssel keine zweite. | höchstens einmal |

#### 6.5 Was beim Klick auf „Zahlungspflichtig bestellen“ in einer Transaktion geschieht

1. Prüfkette K-01 bis K-20 neu, mit Zeilensperren auf Budget, Bestellgrenze, Gutscheine, Bestand.
2. Prüfsumme vergleichen; bei Abweichung: Abbruch der Transaktion, Anzeige 6.3.
3. Bestellung anlegen mit allen Positionen, Preisen, Kosten, Rabatten, Steuern und dem Kassenstand als unveränderlichem Anhang.
4. **Reservierungen** anlegen, jede mit Ablaufzeit (G-04): eigener Bestand, Gutscheinwert, Aktionscode-Nutzung, Budgetanteil, Lieferfenster.
5. Journal: BESTELLUNG_EINGEGANGEN (mit Prüfsumme des Kassenstands), bei Umleitung zusätzlich FIRMENFREIGABE_ANGEFORDERT bzw. BESTELLFREIGABE_ANGEFORDERT.
6. Eingangsbestätigung als Mitteilung vormerken (A-28). Bei Online-Zahlung: Zahlungsvorgang `beabsichtigt` vormerken (A-09).
7. Commit. Erst danach wird die Zahlungsseite bei Stripe angelegt bzw. der EPC-QR-Code angezeigt.

Die Eingangsbestätigung ist **noch keine Annahme** ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 5). Die Annahme (AUFTRAG_ANGENOMMEN) folgt in A-06.

### 7. A-06 Bestellung annehmen

![Zustände einer Bestellung](../diagramme/16_bestellung_zustaende.png)

Nach dem Bestellbutton hat die Bestellung den Vertragszustand **eingegangen**. Ob und wann sie **angenommen** wird, hängt von Freigaben und Zahlart ab (**entschieden 9.12.2026, O-92**):

| Fall | Annahme (AUFTRAG_ANGENOMMEN) |
|---|---|
| **Kunde mit Sofortannahme** (Merkmal je Kunde, siehe unten) | **sofort, automatisch**, auf Rechnung oder SEPA-Einzug |
| Firma auf Rechnung oder Lastschrift, keine Freigabe nötig | sofort |
| Firmenfreigabe nötig (A-07) | nach FIRMENFREIGABE_ERTEILT |
| PPC-Bestellfreigabe nötig (A-08) | nach BESTELLFREIGABE_ERTEILT (bei beidem: nach der zweiten Freigabe) |
| Online-Zahlung (Stripe) | wenn die Zahlung `eingegangen` ist (A-09) |
| Vorkasse per Überweisung | wenn die Zahlung `eingegangen` ist (A-10) |

**Sofortannahme (Vorgabe 9.12.2026):** Manche Kunden brauchen weder Vorauszahlung noch Freigabe. Für sie gilt der normale Bestellvorgang mit Bestätigung von AGB, ARA-Hinweis (Entsorgung der Verpackung, [45](../docs/45-ppwr-verpackung.md)), Zustimmung zur elektronischen Zustellung von Rechnungen und Mitteilungen und den übrigen Pflichtinformationen (K-20), danach aber **sofortige automatische Annahme** auf Rechnung oder SEPA-Einzug. Das Merkmal „Sofortannahme“ setzt ein PPC-Admin je Kunde (Admin-Stufe 3, Journal KUNDENREGEL_GEAENDERT); für diese Kunden entfällt die PPC-Bestellgrenze (K-19). Firmenbudgets (K-18) gelten nur, wenn der Kunde selbst welche eingerichtet hat. Die Kasse zeigt statt „Freigabe nötig“ gleich „Ihre Bestellung wird sofort ausgeführt“.

Bis zur Annahme ist die Bestellung ein **Angebot des Kunden**. Das macht den Abbruch einfach und rechtlich sauber: Erlischt die Bestellung vor der Annahme, ist nie ein Vertrag entstanden, es braucht keine Stornorechnung und keine Erstattung.

| Rückfall | Was passiert | Journal |
|---|---|---|
| AB vor Annahme | Kunde klickt in „Meine Bestellungen“ **„Bestellung zurückziehen“**. Alle Reservierungen werden frei (Bestand, Gutschein, Aktionscode, Budget, Lieferfenster), eine offene Stripe-Sitzung wird beendet. Auf Wunsch kommen die Positionen zurück in den Warenkorb. | BESTELLUNG_ZURUECKGEZOGEN |
| AB nach Annahme, vor Versand | „Stornierung anfragen“: bei Ware aus eigenem Bestand kostenlos; bei bereits beim Distributor bestellter Ware entscheidet der Admin (Aufgabe), bei Privatkunden ohnehin über das Rücktrittsrecht (A-18). Bereits gezahltes Geld → A-20. | STORNO_ANGEFRAGT, BESTELLUNG_STORNIERT |
| AB nach Versand | Rücksendung bzw. Rücktritt (A-18, A-19). | – |
| ZU | Fristen aus der Tabelle in Abschnitt 2 (Online 24 h, Vorkasse 3 Werktage, Firmenfreigabe 14 Tage, PPC-Freigabe 2 Werktage). Danach erlischt die Bestellung wie beim Zurückziehen; Mail an den Kunden mit Link „Erneut in den Warenkorb“. | BESTELLUNG_ERLOSCHEN (Grund) |
| FE: Freigabe abgelehnt | Bestellung erlischt, Mail mit Begründung an den Besteller. | FIRMENFREIGABE_ABGELEHNT bzw. BESTELLFREIGABE_ABGELEHNT, BESTELLUNG_ERLOSCHEN |
| FE: Annahme nicht möglich (Ware doch nicht beschaffbar) | Admin-Aufgabe; der Kunde bekommt einen Vorschlag (Ersatzartikel, späterer Termin) oder die Bestellung wird abgelehnt. | BESTELLUNG_ABGELEHNT |
| OK | Auftragsbestätigung als PDF/A an den Kunden und ins Konto; Reservierungen werden zu festen Zuordnungen (keine Ablaufzeit mehr); Beschaffung (A-13) bzw. Kommissionierung beginnt. | AUFTRAG_ANGENOMMEN |

**Späte Zahlung nach dem Erlöschen:** Kommt eine Überweisung für eine erloschene Bestellung, wird der Betrag dem **Kundenguthaben** gutgeschrieben (A-12). Der Kunde bekommt eine Mail mit zwei Schaltflächen: „Bestellung erneut aufgeben“ (neue Kasse mit aktuellen Preisen, das Guthaben als Zahlart) und „Betrag zurücküberweisen“. Eine Stripe-Zahlung kann nach dem Ablauf der Zahlungsseite nicht mehr ankommen; trifft trotzdem eine ein (Fehler beim Anbieter), wird sie sofort erstattet (A-20) und eine Aufgabe angelegt.

### 8. Freigaben: A-07 Firmenfreigabe und A-08 PPC-Bestellfreigabe

![Freigaben](../diagramme/18_freigaben.png)

Beide Freigaben sind **getrennt**: Die Firmenfreigabe schützt den Kunden vor eigenen Mitarbeitern (Budget), die PPC-Freigabe schützt PPC vor zu großem offenem Risiko (Bestellgrenze). Braucht eine Bestellung beide, wird zuerst die Firmenfreigabe eingeholt; erst danach fragt ppc-core PPC, damit Wolfgang nichts prüft, was die Firma ohnehin ablehnt.

#### A-07 Firmenfreigabe

**Schritte:** FIRMENFREIGABE_ANGEFORDERT → Mail mit PDF an alle Accounts mit Freigaberecht (Kunden-Admins auf Wunsch), Eintrag in der Aufgabenliste der PPC-Admins → erste Entscheidung gilt ([35](../docs/35-verkauf-firmenfunktionen.md)).

| Rückfall | Was passiert |
|---|---|
| AB durch Besteller | „Bestellung zurückziehen“ (A-06); die Freigabeanfrage wird geschlossen, Entscheider sehen „zurückgezogen“. |
| ZU | Erinnerung nach 2 Werktagen an alle Freigabeberechtigten, nach 14 Tagen erlischt die Bestellung. |
| FE: Freigabe würde die Bestellgrenze von PPC überschreiten | geht nach der Firmenfreigabe automatisch in A-08. |
| FE: **Preis hat sich während der Wartezeit geändert** | **Der Preis ist mit dem Bestellbutton festgeschrieben** (entschieden 9.12.2026, O-93): Zwischen Bestellung und Freigabe ändert er sich nicht mehr, auch wenn der Einkaufspreis steigt; das Risiko trägt PPC. Wird Distributor-Ware in der Wartezeit knapp, bleibt der Preis trotzdem; ist sie gar nicht mehr lieferbar, gilt A-13 (neuer Termin, Teillieferung oder Storno der Position). |
| FE: Entscheider verliert das Freigaberecht während der Anfrage | Seine Entscheidung wird nicht mehr angenommen (Prüfung beim Klick, G-08); die anderen Berechtigten bleiben zuständig. |
| FE: Eigene Bestellung | Selbstfreigabe gesperrt, außer einziger Berechtigter ([35](../docs/35-verkauf-firmenfunktionen.md), Punkt 5). |
| OK | FIRMENFREIGABE_ERTEILT mit Art der Person (Entscheider, Kunden-Admin, PPC-Admin); Budget wird belastet; weiter mit A-08 oder A-06. |

#### A-08 PPC-Bestellfreigabe

**Schritte:** BESTELLFREIGABE_ANGEFORDERT → Aufgabe in der Admin-App mit Kundenakte (offene Posten, Zahlungsverhalten, Bonität soweit vorhanden) → Freigabe mit Passkey.

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden | Zurückziehen wie A-06. |
| ZU | Aufgabe „dringend“ nach 1 Werktag; nach 2 Werktagen erlischt die Bestellung mit Mail „Wir konnten Ihre Bestellung leider nicht rechtzeitig prüfen“ (O-91). |
| FE: Zwischenzeit verändert die Lage (Kunde zahlt eine offene Rechnung) | Beim Öffnen der Aufgabe rechnet ppc-core die kumulierte Grenze neu; liegt sie jetzt darunter, wird automatisch freigegeben (BESTELLFREIGABE_ERTEILT, „automatisch, Grenze wieder eingehalten“). |
| FE: Teilfreigabe gewünscht | Admin kann eine geringere Menge vorschlagen; das wird dem Kunden als geänderte Bestellung zur Bestätigung geschickt (wie 6.3). |
| OK | BESTELLFREIGABE_ERTEILT; weiter mit A-06. |

### 9. Zahlung: A-09 bis A-12

![Online-Zahlung und Überweisung](../diagramme/17_zahlung_online.png)

#### A-09 Online-Zahlung über Stripe

**Schritte:** (1) Zahlungsvorgang `beabsichtigt` (in der Bestell-Transaktion). (2) `ppc-pay` legt über das Plugin `pay-stripe` eine Checkout Session an, mit dem Schlüssel des Zahlungsvorgangs als Idempotency-Key und einer Ablaufzeit von 30 min. (3) Kunde zahlt bei Stripe. (4) Webhook an `ppc-payhook`, Plugin prüft die Signatur. (5) `ppc-pay` fragt den Status bei Stripe nach. (6) ZAHLUNG_EINGEGANGEN, Zahlungsstatus `eingegangen` → A-06 Annahme. (7) Später Auszahlung auf das Bankkonto → `gutgeschrieben` (A-27-Abgleich).

| Rückfall | Was passiert | Journal |
|---|---|---|
| AB: Kunde schließt die Stripe-Seite oder klickt „Zurück“ | Rücksprungseite zeigt „Zahlung nicht abgeschlossen“ mit „Erneut zahlen“, „Andere Zahlart wählen“ (neuer Zahlungsvorgang, gleiche Bestellung, Zahlart-Rabatt neu nach K-17 – ändert sich der Betrag, wird bestätigt) und „Bestellung zurückziehen“. | – |
| ZU: Stripe-Sitzung verfällt nach 30 min | Ereignis `checkout.session.expired`; Zahlungsvorgang `abgelaufen`. Die Bestellung bleibt bis 24 h „Zahlung ausstehend“; eine Erinnerungsmail nach 2 h mit Link. Danach erlischt sie (A-06). | ZAHLUNG_ABGELAUFEN |
| ZU: Webhook kommt nicht | Abgleichlauf alle 5 min fragt Stripe nach allen Vorgängen in `beabsichtigt` oder `unklar`; nach 24 h Aufgabe. | – |
| FE: Karte abgelehnt, 3-D Secure nicht bestanden | Stripe zeigt den Grund; Kunde kann es erneut versuchen oder die Zahlart wechseln. | ZAHLUNG_ABGELEHNT (nur bei endgültigem Ergebnis) |
| FE: Webhook doppelt | UNIQUE (`anbieter`, `ereignis_id`): zweiter wird ignoriert. | einmal |
| FE: Webhook mit falscher Signatur | verworfen, Sicherheitsprotokoll, Zählwert in der Überwachung ([33](../docs/33-ueberwachung-statusseite.md)). | – |
| FE: Betrag bei Stripe ≠ Betrag der Bestellung | Annahme gesperrt, Aufgabe „Zahlungsabweichung prüfen“. | ZAHLUNG_ABWEICHUNG |
| FE: Kunde zahlt, Browser stürzt vor dem Rücksprung ab | ohne Bedeutung: der Webhook bzw. der Abgleich setzt den Status; der Kunde sieht ihn in „Meine Bestellungen“ und bekommt die Mail. | – |
| FE: Rückbuchung (Chargeback) später | A-21-Zweig „Rückbuchung“ ([08](../docs/08-zahlung.md)): Zahlungsstatus `zurückgebucht`, Lieferung gestoppt, falls noch nicht versandt, sonst Forderung und Aufgabe. | RUECKBUCHUNG_KARTE |
| OK | `eingegangen` → Annahme; Versand erlaubt; `gutgeschrieben` nach der Auszahlung. | ZAHLUNG_EINGEGANGEN |

#### A-10 Überweisung, Vorkasse und Rechnung

**Schritte:** EPC-QR-Code mit Referenz (Rechnungs- oder Bestellnummer mit Prüfziffer) → Kontoauszug camt.053 (bis 2027 aus George hochgeladen, danach EBICS) → Abgleich über Referenz, sonst Vorschlag über Betrag und Name → ZAHLUNG_EINGEGANGEN.

| Rückfall | Was passiert |
|---|---|
| AB | Bei Vorkasse: „Bestellung zurückziehen“ bis zum Zahlungseingang. |
| ZU Vorkasse | Erinnerung nach 2 Werktagen, nach 3 Werktagen erlischt die Bestellung (O-91); späte Zahlung → Guthaben (Abschnitt 7). |
| ZU Rechnung | Fälligkeit, dann A-21. |
| FE: Teilzahlung | Restforderung bleibt offen; bei Vorkasse wird erst nach vollständiger Zahlung angenommen; Mail mit Restbetrag und QR-Code. |
| FE: Überzahlung | Überschuss ins Kundenguthaben (A-12), Mail mit „Auszahlen“ oder „stehen lassen“. |
| FE: Zahlung ohne erkennbare Referenz | Vorschlag in der Aufgabenliste; nie automatisch zugeordnet, wenn Betrag **und** Name nicht eindeutig sind. |
| FE: Skonto-Frist überschritten | Restforderung (Skonto ist ein Zahlart-Rabatt mit Frist, [08](../docs/08-zahlung.md)). |
| FE: Kontoauszug doppelt hochgeladen | Nachrichten-ID erkannt, abgelehnt ([08](../docs/08-zahlung.md)). |
| OK | ZAHLUNG_EINGEGANGEN (auf dem eigenen Konto ist das zugleich `gutgeschrieben`). |

#### A-11 SEPA-Lastschrift

**Schritte:** Mandat im Konto (MANDAT_ERTEILT) → Vorabinformation per Mail → pain.008 → Einzug → Gutschrift auf dem Konto oder Rücklastschrift.

| Rückfall | Was passiert |
|---|---|
| AB | Mandat jederzeit im Konto widerrufbar (MANDAT_WIDERRUFEN); offene Forderungen bekommen eine andere Zahlart (Mail mit QR-Code). Laufende Kassen prüfen das in K-17. |
| ZU | Datei bis 2027 von Wolfgang in George hochzuladen: Aufgabe am Vortag der Fälligkeit; wird sie nicht rechtzeitig eingereicht, verschiebt ppc-bank das Fälligkeitsdatum und schickt eine neue Vorabinformation. |
| FE: Rücklastschrift (z. B. Deckung, Widerspruch) | Zahlungsstatus `zurückgebucht`, Bankspesen als Forderung laut AGB, Mail an den Kunden, zweiter Einzug nur mit neuer Vorabinformation; nach zweiter Rücklastschrift kein Einzug mehr, Mahnung (A-21). |
| FE: Datei abgelehnt (pain.002) | Aufgabe mit dem Rückgabecode ([31](../docs/31-schnittstellentests-risiko.md)); keine automatische Wiederholung. |
| OK | Gutschrift auf dem Konto; Forderung ausgeglichen. |

#### A-12 Kundenguthaben

**Schritte:** GUTHABEN_ZUGANG (aus Gutschrift, Überzahlung, späte Zahlung) → Standard: Rücküberweisung (pain.001, Freigabe in der Admin-App) → GUTHABEN_AUSZAHLUNG; auf Wunsch stehen lassen und beim nächsten Kauf verrechnen.

| Rückfall | Was passiert |
|---|---|
| AB | Kunde kann „stehen lassen“ jederzeit in „auszahlen“ ändern (und umgekehrt, solange die Auszahlung nicht eingereicht ist). |
| ZU | Guthaben verfällt nie ([10](../docs/10-rueckgaben-guthaben.md)). |
| FE: keine IBAN bekannt | Mail mit Formular für die IBAN (Anmeldung mit Passkey nötig, weil es um Geld geht). |
| FE: Rücküberweisung kommt zurück (falsche IBAN) | Betrag wieder ins Guthaben, Aufgabe, Mail. |
| OK | Guthaben 0 oder bewusst stehen gelassen. |

### 10. Ware: A-13 Beschaffung, A-14 Wareneingang, A-36 Inventur

#### A-13 Beschaffung beim Distributor

**Schritte:** Auftrag angenommen, kein freier eigener Bestand → Auswahlregel mit **Lieferantenkategorien** (bevorzugt, nur wenn nötig, vermeiden; [48](../docs/48-admin-aufgaben-lager-lieferanten.md) Abschnitt 4) wählt den Lieferanten → Bestellung beim Distributor `beabsichtigt` → Portal, Mail oder Schnittstelle → `bestätigt` mit Liefertermin.

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden | siehe A-06 „AB nach Annahme“: noch nicht beim Distributor bestellt → kostenlos; schon bestellt → Admin entscheidet (Storno beim Distributor oder Lagerware). |
| ZU: Lieferant bestätigt nicht binnen 24 Stunden | Abgleich (G-03), dann **dem Admin vorgelegt**: offener Punkt mit IT-Ticket; Wechsel nur durch den Admin, bei „unklar“ nie ([48](../docs/48-admin-aufgaben-lager-lieferanten.md) 5.2). |
| FE: Lieferant lehnt ab (aus welchem Grund auch immer) | **automatisch** der nächste Lieferant (zuerst dieselbe Kategorie, sonst die nächstschlechtere) **und** dem Admin vorgelegt: offener Punkt mit IT-Ticket ([48](../docs/48-admin-aufgaben-lager-lieferanten.md) 5.1). Hält keiner den zugesagten Termin, Mail an den Kunden mit neuem Termin und „warten“, „Teillieferung“, „Position stornieren“. |
| FE: kein Lieferant mehr übrig | **dem Admin vorgelegt** (offener Punkt mit IT-Ticket, Frist 1 Werktag); der Admin entscheidet: trotzdem woanders bestellen, Alternative vorschlagen, Kunden fragen, stornieren oder warten. Keine automatische Stornierung ([48](../docs/48-admin-aufgaben-lager-lieferanten.md) 5.4). |
| FE: Einkaufspreis gestiegen nach der Annahme | **Der Verkaufspreis bleibt**, das Risiko trägt PPC (der Vertrag ist geschlossen). Fällt der Deckungsbeitrag unter 5 %, entsteht nur eine Aufgabe zur Information. |
| OK | Ware unterwegs, Liefertermin in der Auftragsakte. |

#### A-14 Wareneingang und Eingangskontrolle

**Schritte:** Lieferung kommt → Abgleich mit Bestellung beim Distributor → Sichtprüfung, Seriennummern erfassen, Gewicht (Waage, O-02) → Bestand gebucht (WARENEINGANG), Zuordnung zu Kundenaufträgen.

| Rückfall | Was passiert |
|---|---|
| ZU: Lieferung überfällig | Aufgabe am Tag nach dem Liefertermin; Kunde wird informiert, wenn sein Termin gefährdet ist. |
| FE: Menge falsch, Artikel falsch | Abweichung erfassen, RMA bzw. Reklamation beim Distributor (A-31); nur die richtige Menge wird gebucht. |
| FE: Transportschaden | Fotos, Vermerk auf dem Lieferschein, Ware gesperrt, A-31. |
| FE: Seriennummer schon im Journal vorhanden | Sperre, Aufgabe (möglicher Fehler oder Fälschung). |
| OK | WARENEINGANG; Aufträge mit vollständiger Ware gehen in A-15 oder A-16. |

#### A-36 Inventur und Bestandskorrektur

| Rückfall | Was passiert |
|---|---|
| AB | Inventur unterbrochen: Zählstand bleibt gespeichert, Fortsetzung jederzeit; Bewegungen während der Zählung werden mitgeschrieben und eingerechnet. |
| FE: Differenz | Korrektur nur mit Begründung und Admin-Stufe 3 ([41](../docs/41-architektur-sicherheit-pruefung.md)); BESTAND_KORRIGIERT. |
| OK | Inventurliste im BuErf-Paket ([12](../docs/12-buchfuehrung-bmd.md)). |

### 11. Lieferung: A-15 Zustellung, A-16 Paket

#### A-15 Zustellung mit eigener Tour

**Schritte:** Tourenplanung → Mail mit Zeitfenster → Fahrt mit Live-Verfolgung → Übergabe mit QR-Code (Variante A) und Unterschrift ([09](../docs/09-lieferung.md)) → UEBERGABE, Gefahrübergang.

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden | Termin verschieben bis zum Vortag 12:00 im Konto; danach telefonisch. Storno nur nach A-06. |
| ZU: Fahrer verspätet sich | Live-Verfolgung zeigt die neue Zeit; über 30 min Verspätung: automatische Nachricht an den Kunden. |
| FE: Kunde nicht angetroffen | Foto des Orts, Nachricht, neuer Termin. Nach dem zweiten erfolglosen Versuch: Abholung im Büro oder Paketversand auf Kosten laut AGB (O-91). |
| FE: Übergabe abgelehnt (Schaden, falsche Ware) | Ware fährt zurück, RUECKNAHME mit Fotos; Ersatz oder Storno, Kosten trägt PPC. |
| FE: QR-Code nicht lesbar | Varianten B, C oder Zifferncode ([09](../docs/09-lieferung.md)). |
| FE: Einrichtung vor Ort scheitert | Teilübergabe: Ware übergeben, Leistung „Einrichtung“ offen, neuer Termin; Rechnung erst nach Abschluss der Leistung oder als Teilrechnung (Vorschlag). |
| OK | UEBERGABE; Rechnung (A-17); bei Privat startet die Rücktrittsfrist. |

#### A-16 Paketversand

**Schritte:** Sendung beim Paketdienst `beabsichtigt` → Etikett → Tagesabschluss → Statusmeldungen (Webhook bzw. Abruf) → zugestellt.

| Rückfall | Was passiert |
|---|---|
| AB | Sendung löschen, solange sie nicht im Tagesabschluss ist; danach nur Rücksendung. |
| ZU: keine Statusmeldung 3 Werktage | Nachfrage beim Paketdienst; nach 7 Werktagen Nachforschungsantrag, Aufgabe. |
| FE: Paketdienst nicht erreichbar beim Anlegen | `unklar` → Abgleich über den Idempotency-Key (der Simulator in ShopTest prüft genau das, [31](../docs/31-schnittstellentests-risiko.md)); nie ein zweites Etikett ohne Abgleich. |
| FE: unzustellbar, Rücklauf | Ware zurück an PPC; Kunde wird gefragt: neu senden (Kosten laut AGB) oder Storno mit Erstattung. |
| FE: verloren, beschädigt | Ersatz an den Kunden sofort (Gefahr trägt bei Privat PPC bis zur Übergabe), Schadensmeldung beim Paketdienst parallel. |
| OK | PAKET_ZUGESTELLT laut Paketdienst; bei Privat startet die Rücktrittsfrist. |

### 12. A-17 Rechnung und E-Rechnung

| Rückfall | Was passiert |
|---|---|
| FE: Fehler in einer Rechnung | Eine Rechnung wird nie geändert: Storno-Rechnung (Gutschrift) und neue Rechnung, beide im Journal ([12](../docs/12-buchfuehrung-bmd.md), [40](../docs/40-ausfallmodell-integritaet.md)). |
| FE: Peppol-Versand scheitert | `unklar` → Abgleich beim Zugangspunkt; Rechnung liegt immer zusätzlich im Konto als PDF/A. |
| FE: Signatur oder Zeitstempel nicht verfügbar | Rechnung wird erst ausgestellt, wenn ppc-signer verfügbar ist; Warteschlange in PostgreSQL, Aufgabe nach 1 h. |
| OK | RECHNUNG_ERSTELLT (VERKAUF), Mitteilung (A-28), Fälligkeit beginnt. |

### 13. Rückabwicklung: A-18 Widerruf, A-19 Rückgabe, A-20 Erstattung, A-31 RMA

![Rückgabe und Erstattung](../diagramme/19_rueckgabe_erstattung.png)

#### A-18 Widerruf (Rücktritt nach FAGG)

**Schritte:** Widerrufsbutton „Vertrag widerrufen“ im Fuß jeder Seite, ohne Anmeldung, oder Mail, Telefon, Brief → Formular (Name, Bestell- oder Vertragsnummer, Mail) → „Widerruf bestätigen“ → sofortige Eingangsbestätigung mit PDF (§ 13a FAGG) → RUECKTRITT_ERKLAERT → A-19 Rücknahme und A-20 Erstattung.

| Rückfall | Was passiert |
|---|---|
| AB | Kunde nimmt den Widerruf zurück: nur mit Zustimmung von PPC (der Rücktritt ist eine einseitige Erklärung und wirkt sofort); Admin-Aufgabe. |
| ZU: Frist abgelaufen | Der Button nimmt die Erklärung trotzdem an und bestätigt den Eingang; ppc-core prüft die Frist und schlägt Kulanz oder Ablehnung vor (Aufgabe), weil die Frist bei fehlender Belehrung bis zu 12 Monate länger läuft (§ 12 FAGG). |
| FE: Bestellnummer unbekannt | Erklärung wird trotzdem gespeichert und bestätigt; Aufgabe „Zuordnen“. Ein Widerruf darf nicht an einem Tippfehler scheitern. |
| FE: Firma widerruft | Kein gesetzliches Rücktrittsrecht; Antwort mit Hinweis und Angebot der Rückgabe nach den Regeln von PPC (Kap. 10). |
| OK | Rücktritt erfasst, Frist für die Erstattung (14 Tage) läuft. |

#### A-19 Rückgabe und Reklamation

**Schritte:** Anmeldung im Konto oder über Support → Abholkosten gegen Einkaufswert → Abholung oder Entsorgung → Prüfung der Einheit → Gutschrift ([10](../docs/10-rueckgaben-guthaben.md)).

| Rückfall | Was passiert |
|---|---|
| AB | „Rücksendung abbrechen“ bis zur Abholung. |
| ZU | Ware nicht binnen 30 Werktagen (höchstens 7 Wochen) abgegeben bzw. Abholung zweimal erfolglos: Rückgabe erlischt mit Mail (O-91); beim Widerruf bleibt das Recht unberührt, die Erstattung darf aber bis zum Erhalt der Ware zurückgehalten werden (§ 14 Abs 3 FAGG). |
| FE: Ware beschädigt oder unvollständig zurück | Wertminderung nur, wenn sie über die Prüfung hinausgeht (§ 15 FAGG); Abzug mit Fotos begründet; Aufgabe vor der Erstattung. |
| FE: Datenträger mit Kundendaten | nur mit Löschauftrag oder Rückgabe an den Kunden; nie ohne Vermerk weiterverkauft ([10](../docs/10-rueckgaben-guthaben.md)). |
| OK | GUTSCHRIFT_ERSTELLT; Einheit geprüft: Wiederverkauf, RMA (A-31) oder Entsorgung. |

#### A-20 Erstattung

**Schritte:** Betrag ermitteln (Verkaufspreis, anteilige Rabatte, ursprüngliche Lieferkosten bei Rücktritt) → Kundenguthaben → Auszahlung per Überweisung (Standard, wenn vereinbart) oder über das ursprüngliche Zahlungsmittel ([42](../docs/42-geschaeftsregeln-ablaeufe.md), Abschnitt 1).

| Rückfall | Was passiert |
|---|---|
| ZU | Aufgabe 3 Tage vor Ablauf der 14-Tage-Frist; Überwachung zählt Erstattungen nahe der Frist. |
| FE: Stripe-Erstattung `unklar` | Abgleich, nie zweite Erstattung ohne Abgleich (G-03). |
| FE: Karte abgelaufen | Stripe leitet die Erstattung in der Regel an das neue Konto weiter; scheitert sie, Überweisung nach Rückfrage. |
| OK | GUTHABEN_AUSZAHLUNG bzw. ERSTATTUNG_AUSGEFUEHRT; Mail. |

#### A-31 Reklamation beim Lieferanten (RMA)

| Rückfall | Was passiert |
|---|---|
| ZU | Erinnerung in der Admin-App, wenn der Lieferant nicht reagiert (Vorschlag: 10 Werktage). |
| FE: abgelehnt | Einheit zurück; Entscheidung Wiederverkauf als Rückläufer, Ersatzteil oder Entsorgung; Kosten in den Ertrag je Einheit. |
| OK | LIEFERANTENGUTSCHRIFT oder Tausch (neue Seriennummer verknüpft). |

### 14. A-21 Mahnung und Kundensperre

![Mahnung und Sperre](../diagramme/20_mahnung_sperre.png)

**Schritte:** Fälligkeit → Tag 3 freundliche Erinnerung → Tag 14 1. Mahnung → Tag 28 2. Mahnung mit Ankündigung der Sperre → Tag 35 Kundensperre (Bestellstopp, bei Verträgen Leistungssperre nach [19](../docs/19-abos-hosting.md)) → danach Inkasso oder Abschreibung nach Entscheidung des Admins ([08](../docs/08-zahlung.md)).

| Rückfall | Was passiert |
|---|---|
| AB: Zahlung kommt | jede Stufe endet sofort; Sperre automatisch aufgehoben (KUNDE_ENTSPERRT). |
| AB: Kunde widerspricht der Forderung | Mahnlauf für diese Forderung angehalten, Aufgabe (Reklamation prüfen). |
| ZU | jede Stufe ist eine Frist im Fristenlauf. |
| FE: Mahnmail abgewiesen | A-28; die Mahnung liegt im Konto; ab der 2. Mahnung zusätzlich Brief (Vorschlag). |
| FE: Teilzahlung | Mahnstufe bleibt, Betrag reduziert. |
| OK | Forderung ausgeglichen oder abgeschrieben (FORDERUNG_ABGESCHRIEBEN, Admin-Stufe 3). |

Eine Kundensperre wirkt sofort auf alle offenen Kassen (K-01) und auf Bestellungen vor der Annahme (Annahme gesperrt, Aufgabe).

### 15. A-22 Abo und Hosting

![Vertrag: Abo und Hosting](../diagramme/21_vertrag_abo.png)

**Schritte:** Abschluss im Shop (Artikel mit Vertragsvorlage) oder per Angebot → bei Privat Zustimmung zum vorzeitigen Beginn → Vertragsbestätigung PDF/A → tägliche Abrechnung → Verlängerung, Änderung, Kündigung → Ende mit Datenrückgabe ([19](../docs/19-abos-hosting.md)).

| Rückfall | Was passiert |
|---|---|
| AB beim Abschluss | wie Kasse (A-05); ein Vertrag entsteht erst mit der Annahme (A-06). |
| AB: Rücktritt Privat | anteilige Zahlung bei vorzeitigem Beginn (§ 16 FAGG); A-18. |
| AB: Kündigung | „Vertrag kündigen“ im Konto mit einem Klick, sofortige Bestätigung mit Enddatum. Zurücknehmen bis zum Enddatum möglich (KUENDIGUNG_ZURUECKGENOMMEN). |
| ZU: Verlängerung | Erinnerung vor Ablauf der Kündigungsfrist; ohne Kündigung verlängert sich der Vertrag laut Vertrag. |
| ZU: Ende | Datenrückgabe-Frist laut Vertrag; danach Löschung mit Protokoll (A-32), Hardware-Rückgabe bei Colocation mit Termin. |
| FE: Zahlung bleibt aus | A-21, Leistungssperre ab der 2. Mahnung mit Frist; **Daten bleiben**, Strom bei Colocation bleibt. |
| FE: Indexanpassung | Ankündigung mit Frist; Kunde kann laut Vertrag kündigen. |
| FE: Upgrade während laufender Abrechnung | anteilig tagesgenau; Downgrade zum Periodenende. |
| OK | VERTRAG_BEENDET, Daten zurückgegeben oder gelöscht, letzte Rechnung bezahlt. |

### 16. A-23 Angebot und A-24 Schnellbestellung

#### A-23 Angebot

**Schritte:** Anfrage (auch ohne Konto, ALTCHA, höchstens 3 je Mail und Tag) → Angebot mit Gültigkeit 14 Tage → über 1.000 € oder mit Anmerkung zuerst Freigabe in der Admin-App → Versand → Annahme über Link → Warenkorb mit gesicherten Preisen → Kasse (A-05, K-04).

| Rückfall | Was passiert |
|---|---|
| AB | Kunde lehnt ab (Link „Kein Interesse“) oder lässt verfallen. |
| ZU | ANGEBOT_ABGELAUFEN; Annahme danach öffnet einen Warenkorb mit aktuellen Preisen und dem Hinweis auf die Änderung (wie 6.3). |
| FE: Angebotspreis unter Mindestaufschlag | Angebot geht vor dem Versand in die Freigabe. |
| FE: Ware nicht mehr verfügbar bei Annahme | K-07 in der Kasse. |
| OK | ANGEBOT_ANGENOMMEN → Bestellung. |

#### A-24 Schnellbestellung (Mail, CSV, API)

Alle drei Wege erzeugen **nur einen Warenkorb-Entwurf**; bestellt wird immer in der Kasse (A-05). Damit gelten alle Rückfälle der Kasse automatisch.

| Rückfall | Was passiert |
|---|---|
| ZU | Entwurf-Link 7 Tage; danach bleibt der Entwurf im Konto, bis der Kunde ihn löscht. |
| FE: unbekannte Artikelnummer, Menge unlesbar | Zeile im Entwurf als „nicht erkannt“ mit Originaltext; nichts wird erraten. |
| FE: Mail von unbekanntem Absender | nur Hinweis an den Absender, kein Entwurf; Admin informiert. |
| FE: CSV zu groß, Formeln | Abweisung mit Grund; nur Artikelnummer und Menge werden gelesen. |
| OK | Entwurf im Warenkorb; der Admin ist bei Mail-Bestellungen informiert. |

### 17. Katalog und Preis: A-25 Import, A-26 Preisfreigabe

**A-25 Import:** Preisliste des Distributors → Prüfung (Format, Plausibilität) → Kalkulation → Schutzregeln (±5 % gegen den zuletzt manuell freigegebenen Referenzpreis, Mindestaufschlag) → automatische Veröffentlichung oder A-26 → `NOTIFY` leert den Preis-Cache in ppc-core → statische Seiten werden neu erzeugt (seda).

| Rückfall | Was passiert |
|---|---|
| ZU: Liste bleibt aus | Artikel des Distributors werden nach 48 h als „Verfügbarkeit wird geprüft“ angezeigt (Vorschlag); Preise bleiben. |
| FE: Datei kaputt oder halb | ganzer Import verworfen (eine Transaktion), alter Stand bleibt, Aufgabe. |
| FE: unplausibler Sprung (z. B. Preis 0 oder ×10) | nie automatisch veröffentlicht, A-26. |
| FE: seda-Seiten nicht neu erzeugt | Kasse rechnet ohnehin neu (K-03); Überwachung meldet veraltete Preisversionen. |
| OK | PREIS_VEROEFFENTLICHT mit Preisversion; laufende Kassen sehen die Änderung bei der nächsten Prüfung. |

**A-26 Manuelle Preisfreigabe:** Admin-Stufe 3 (Passkey oder Freigabesitzung bis 15 min, [41](../docs/41-architektur-sicherheit-pruefung.md)). Nicht freigegeben nach 24 h → der alte Preis bleibt; ist der Einkaufspreis gestiegen und der Mindestaufschlag unterschritten, wird der Artikel bis zur Entscheidung auf „vorübergehend nicht bestellbar“ gesetzt (**entschieden 9.12.2026, O-94**), damit nicht mit Verlust verkauft wird. Die Preisfreigabe steht als offener Punkt auf der Admin-Seite und als Ticket ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)).

### 18. Betrieb: A-27 Monatsabschluss, A-28 Mitteilungen, A-29 Schreibstopp, A-30 Release, A-32 Löschung, A-33 Support

#### A-27 Monatsabschluss und Übergabe an die Steuerberatung

| Rückfall | Was passiert |
|---|---|
| ZU: Monatsexport nicht freigegeben | Erinnerung am 5. und 10. des Folgemonats; die UVA-Frist (15. des übernächsten Monats) steht in der Aufgabe. |
| FE: Abstimmung Stripe, Bank, Journal geht nicht auf | Export gesperrt, Differenzliste als Aufgabe; kein Export mit bekannter Differenz. |
| FE: Korrektur nach dem Export | nur als Korrekturbuchung im neuen Monat mit Verweis; der alte Export bleibt im WORM unverändert. |
| OK | BuErf-Paket übergeben und im WORM gesiegelt ([12](../docs/12-buchfuehrung-bmd.md)). |

#### A-28 Mitteilungen

| Rückfall | Was passiert |
|---|---|
| ZU: M-Con nimmt nicht an | Wiederholung mit Abstand (1, 5, 15, 60 min), dann Aufgabe. |
| FE: abgewiesen (Bounce) | Aufgabe; Hinweis im Konto „Ihre Mail-Adresse ist nicht erreichbar“; rechtlich wichtige Mitteilungen liegen immer im Konto. |
| OK | MAIL_ANGENOMMEN, wenn bekannt MAIL_ZUGESTELLT. |

#### A-29 Schreibstopp und Wechsel des Schreibknotens

![Schreibstopp](../diagramme/22_schreibstopp.png)

Ist der synchrone Standby D2 länger als 60 s nicht synchron, stoppt D1 das Schreiben ([40](../docs/40-ausfallmodell-integritaet.md)). Für Kunden gilt G-07. Der Wechsel auf D2 erfolgt **manuell** mit Abschottung (Fencing) und neuer Generationsnummer.

| Rückfall | Was passiert |
|---|---|
| AB | Admin kann den Wechsel abbrechen, solange D1 nicht abgeschottet ist. |
| ZU | Statusseite zeigt den Stopp nach 2 min; Alarm an Wolfgang sofort. |
| FE: beide Knoten weg | Wiederherstellung aus D3 (WAL-Archiv), danach Abgleich mit Stripe, Bank, Paketdienst und Mail-Ausgang für alle Vorgänge, die nach dem letzten archivierten Stand liegen. |
| OK | Schreiben wieder möglich; Fristen um die Dauer des Stopps verlängert; Bericht im Betriebsbuch. |

#### A-30 Release und Rückfall

Erster Dienstag im Monat, 20:00 ([36](../docs/36-release-zyklus-rueckfall.md)). Rückfall auf die Vorversion, wenn die Abnahmeprüfungen nach dem Start scheitern. Datenbankänderungen sind deshalb immer **in zwei Schritten** gebaut (erst erweitern, eine Version später aufräumen), damit die Vorversion mit dem neuen Schema läuft. Laufende Kassen merken davon nur, dass der Kassenstand neu gerechnet wird.

#### A-32 Datenlöschung und Aufbewahrung

Fristen und Klassen in [39](../docs/39-datenklassen-loeschung.md). Rückfall: Daten mit gesetzlicher Aufbewahrung (7 Jahre BAO) werden **gesperrt** statt gelöscht; ein Löschantrag wird dann mit Begründung beantwortet. Ein Löschlauf, der scheitert, wird nicht still wiederholt, sondern als Aufgabe gemeldet.

#### A-33 Support-Ticket

Tickets laufen über das Ticketsystem ([11](../docs/11-support-nachverfolgung.md)). Rückfall: Ticketsystem nicht erreichbar → Mail-Eingang bleibt bestehen und wird nachträglich übernommen; Antwortfristen nach Betriebszeiten (SV-21).

### 19. A-34 und A-35: Verbindungen zu Sicherheit und Herstellerpflichten

| Auslöser in A-34/A-35 | Wirkung auf andere Abläufe |
|---|---|
| Rückruf oder Sicherheitswarnung zu einem Produkt ([44](../docs/44-herstellerpflichten-konformitaet.md)) | Artikel sofort gesperrt → K-02 in allen offenen Kassen, Bestellungen vor der Annahme bekommen eine Aufgabe, bereits gelieferte Einheiten werden über Seriennummer und Journal gefunden und die Kunden informiert. |
| Schwachstelle in eigener Software (SW-xx, [46](../docs/46-lieferkette-sicherheitsnachweise.md)) | Release außer der Reihe möglich (A-30); Meldung an Kunden mit betroffener Version. |
| Sicherheitsvorfall (VF-xx) | kann einen Schreibstopp auslösen (A-29); Meldepflichten mit Fristen nach NIS-2 bzw. CRA in [44](../docs/44-herstellerpflichten-konformitaet.md). |
| Verpackungsmeldung, Pfand (P-xx, [45](../docs/45-ppwr-verpackung.md)) | Pfand für Mehrwegkisten wird in der Kasse als eigene Zeile geführt, sobald O-90 entschieden ist. |

### 20. Tests der Rückfälle

Jeder Rückfall in diesem Kapitel bekommt mindestens ein Testszenario in [tests/szenarien.md](../tests/szenarien.md). Die neuen Szenarien heißen **RF-01 ff.** (Rückfall) und werden mit den Simulatoren aus ShopTest (virtuelle Bank, virtueller Paketdienst, [31](../docs/31-schnittstellentests-risiko.md)) und einer gesteuerten Uhr ausgeführt, damit Fristen von Tagen in Sekunden ablaufen.

| Nr. | Szenario | Ablauf |
|---|---|---|
| RF-01 | Preis steigt zwischen Kasse-Öffnen und Klick; Kunde nimmt an | A-05 |
| RF-02 | Preis steigt; Kunde verschiebt die Position in eine neue Bestellliste; Warenwert fällt unter 100 €; Lieferart wechselt auf Paket; Kunde muss erneut bestätigen | A-05 |
| RF-03 | Preis sinkt, Warenwert fällt unter 100 €, Gesamtbetrag steigt wegen Paketkosten: Bestätigung nötig, kein Hinweis allein | A-05 |
| RF-04 | Aktionscode läuft um Mitternacht ab, während die Kasse offen ist | A-05 |
| RF-05 | Zwei Kollegen bestellen gleichzeitig gegen dasselbe Firmenbudget | A-05, A-07 |
| RF-06 | Doppelklick auf den Bestellbutton, auch mit 2 Browserfenstern | A-05 |
| RF-07 | Stripe-Seite geschlossen; nach 30 min verfällt sie; nach 24 h erlischt die Bestellung; Reservierungen sind frei | A-09, A-06 |
| RF-21 | Kunde mit Sofortannahme bestellt 3.000 € auf Rechnung: keine PPC-Freigabe, sofort AUFTRAG_ANGENOMMEN, AGB/ARA/elektronische Zustellung bestätigt | A-05, A-06 |
| RF-08 | Webhook kommt nie; Abgleichlauf findet die Zahlung | A-09 |
| RF-09 | Vorkasse wird am 4. Werktag bezahlt: Guthaben und Mail mit zwei Möglichkeiten | A-10, A-12 |
| RF-10 | Firmenfreigabe nach 14 Tagen verfallen | A-07 |
| RF-11 | Firmenfreigabe nötig und danach PPC-Freigabe: Reihenfolge, Mails | A-07, A-08 |
| RF-12 | Einkaufspreis steigt während der Firmenfreigabe um 8 %: Verkaufspreis bleibt festgeschrieben | A-07 |
| RF-13 | Paketdienst antwortet beim Anlegen nicht: kein zweites Etikett | A-16 |
| RF-14 | Widerruf mit falscher Bestellnummer: trotzdem bestätigt, Aufgabe | A-18 |
| RF-15 | Erstattung bei abgelaufener Karte | A-20 |
| RF-16 | Zahlung während der 2. Mahnung: Sperre wird nicht gesetzt | A-21 |
| RF-17 | Schreibstopp während der Kasse: Warenkorb bleibt, nichts belastet | A-29, A-05 |
| RF-18 | Kundensperre während einer offenen Kasse | A-21, A-05 |
| RF-19 | Rückruf eines Artikels mit offenen Kassen und Bestellungen | A-35, A-05 |
| RF-20 | Release mit Rückfall während offener Kassen | A-30 |
| RF-22 bis RF-33 | Lieferantenwechsel, kein Lieferant mehr, Mindestlager, offene Punkte mit Ticket, O-94 ([48](../docs/48-admin-aufgaben-lager-lieferanten.md) Abschnitt 7) | A-13, A-26 |

### 21. Entscheidungen und offene Punkte aus diesem Kapitel

| Nr. | Frage | Stand |
|---|---|---|
| O-91 | Zeitgrenzen | **entschieden 9.12.2026:** Sitzung solange aktiv, höchstens 12 h, Warenkorb endet mit der Sitzung (präzisiert 01:59); Kassenstand 30 min; Stripe 30 min; Online-Bestellung 24 h; Vorkasse 3 Werktage; PPC-Freigabe 2 Werktage; Rückgabe 30 Werktage (höchstens 7 Wochen); Zustellung 2 Versuche |
| O-92 | Annahme erst nach Zahlung bzw. Freigabe | **entschieden 9.12.2026:** ja; zusätzlich Kunden mit **Sofortannahme** (normale Kasse mit AGB, ARA-Hinweis, elektronischer Zustellung, dann sofortige automatische Annahme auf Rechnung oder SEPA-Einzug) |
| O-93 | Preis während der Freigabe | **entschieden 9.12.2026:** Preis wird mit dem Bestellbutton festgeschrieben und ändert sich bis zur Freigabe nicht mehr |
| O-94 | „Vorübergehend nicht bestellbar“, wenn der Mindestaufschlag unterschritten ist und die Preisfreigabe aussteht (A-26) | **entschieden 9.12.2026:** ja; alle Admin-Entscheidungen als offene Punkte mit Ticket ([48](../docs/48-admin-aufgaben-lager-lieferanten.md)) |

## 48 Admin-Aufgaben, Mindestlager und Lieferantenwahl

Fassung 1.0.19 · neu am 9. Dezember 2026 · Vorgaben Wolfgang Preier vom 9.12.2026, 13:33 und 14:04 Uhr. Ergänzt [42](../docs/42-geschaeftsregeln-ablaeufe.md) (Abschnitte 4 und 7), [47](../docs/47-ablaeufe-rueckfaelle.md) (A-06, A-13, A-26), [07](../docs/07-import-preis.md), [11](../docs/11-support-nachverfolgung.md) und [13](../docs/13-administration.md). Grafik: [24 Lieferantenwahl](../diagramme/24_lieferantenwahl.png).

> **Verbindlich (seit 1.0.18):** Wo dieses Kapitel und ältere Kapitel sich unterscheiden, gilt dieses Kapitel. Das betrifft vor allem die Beschaffungsregel in Kap. 42 Abschnitt 4: Die **Lieferantenkategorie** kommt jetzt **vor** dem Preis.

### 1. Worum es geht

Drei Vorgaben vom 9.12.2026 hängen zusammen:

1. **Alles, was der Admin entscheiden muss, steht an einem Ort**: auf der Seite „Offene Punkte“ der Admin-App, und zusätzlich als Ticket im IT-Ticketsystem.
2. **Jeder Artikel hat eine Lagerregel**: einen Mindestlagerstand je Lager, oder die Angabe, dass es reicht, wenn ein zugelassener Lieferant Bestand hat.
3. **Lieferanten haben Kategorien** (bevorzugt, nur wenn nötig, vermeiden). Bestellt wird in dieser Reihenfolge. Lehnt ein Lieferant ab, wählt der Shop automatisch den nächsten und legt die Ablehnung dem Admin vor. Keine Antwort binnen 24 Stunden und „kein Lieferant mehr“ legt der Shop ebenfalls dem Admin vor; bei „kein Lieferant mehr“ entscheidet der Admin (seit 1.0.19).

Begriffe: **Lieferant** heißt hier jeder Distributor oder Händler, bei dem PPC einkauft. **Zugelassen** ist ein Lieferant für einen Artikel, wenn die Zuordnung Händlerartikel ↔ Artikel bestätigt ist ([07](../docs/07-import-preis.md)) und der Lieferant nicht gesperrt ist.

### 2. Seite „Offene Punkte“ (Admin-Aufgaben)

#### 2.1 Grundsatz

Die Startseite der Admin-App ([13](../docs/13-administration.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md) Abschnitt 7) heißt **„Offene Punkte“**. Jeder Ablauf, der eine Entscheidung oder Handlung eines Admins braucht, legt dort automatisch einen Eintrag an. Kein Ablauf darf auf einen Admin warten, ohne dass ein offener Punkt existiert. Das ist eine neue Grundregel, die für alle Abläufe in Kap. 47 gilt (**G-11**).

Dieselbe Liste gibt es als Webseite `admin.ppcshop.online/offene-punkte` (nur Büronetz bzw. Büro-VPN, O-30) und über den Admin-MCP (nur lesen; entscheiden nur mit Passkey).

#### 2.2 Inhalt eines offenen Punkts

| Feld | Inhalt |
|---|---|
| Nummer | `OP-<Jahr>-<laufend>`, eindeutig |
| Typ | aus dem Katalog in 2.4 |
| Bezug | Auftrag, Auftragszeile, Artikel, Lager, Lieferant, Kunde, Vertrag, Release (mit Link) |
| Worum es geht | ein Satz, erzeugt aus dem Ablauf |
| Was zu tun ist | die möglichen Entscheidungen als Schaltflächen (z. B. „freigeben“, „ablehnen“, „nachbestellen“) |
| Frist | Zeitpunkt, bis wann entschieden sein muss, und was danach automatisch passiert |
| Priorität | normal, dringend (Frist in weniger als 1 Werktag oder Kunde wartet), kritisch (gesetzliche Frist, Sicherheit) |
| Admin-Stufe | welche Stufe die Entscheidung braucht ([41](../docs/41-architektur-sicherheit-pruefung.md)) |
| IT-Ticket | **IT-Ticket-ID** aus dem IT-Ticketsystem, angezeigt als Link „IT-Ticket &lt;ID&gt;“ |
| Status | offen, in Arbeit (wer), erledigt (Entscheidung, wer, wann), hinfällig (Grund, z. B. Kunde hat selbst storniert) |

Es gibt **höchstens einen offenen Punkt je Typ und Bezug**. Tritt dieselbe Lage erneut auf (z. B. Mindestlager wieder unterschritten), wird der bestehende Punkt aktualisiert, nicht ein zweiter angelegt.

#### 2.3 Ticket im IT-Ticketsystem

Jeder offene Punkt erzeugt über die Ticketschnittstelle ([11](../docs/11-support-nachverfolgung.md)) ein Ticket:

- `POST /tickets` mit `shop_ref` = Nummer des offenen Punkts (Idempotenz: kein doppeltes Ticket), Kategorie „Admin-Entscheidung“, Priorität wie oben, Bezug, Frist und Link auf die Admin-Seite. Personendaten nur so weit nötig (Kundennummer statt Name, wo möglich).
- Die Antwort enthält die **IT-Ticket-ID**. Der Shop speichert sie beim offenen Punkt **und bei jeder Admin-Aktion**, die zu diesem Punkt gehört (Tabelle `aufgabe.admin_aktion`, im Journal im Feld `ticket_id` von ADMIN_AKTION bzw. AUFGABE_ABGESCHLOSSEN). Überall, wo die Aktion angezeigt wird (offene Punkte, Auftragsakte, Kundenakte, Verlauf, Journal-Ansicht), steht ein Link **„IT-Ticket &lt;ID&gt;“** ins Ticketsystem.
- Ändert sich der Punkt (Frist, Priorität), schreibt der Shop einen Kommentar ins Ticket.
- **Wird die Tätigkeit im Shop-Admin erledigt, schließt der Shop das Ticket automatisch** und kennzeichnet es als **erledigt**, mit Entscheidung, Admin und Zeitpunkt als Abschlusskommentar (in einem Aufruf `PATCH /tickets/{id}` mit Status `erledigt` und `kommentar`, Kap. 11). Wird der Punkt „hinfällig“, wird das Ticket ebenfalls geschlossen (Status `hinfaellig`), mit dem Grund. Meldet das Ticketsystem eine Rückfrage (`ticket.antwort`) oder einen Abschluss ohne Entscheidung im Shop, bleibt der offene Punkt offen und das Ticket wird mit `offen` wieder geöffnet, solange es nicht endgültig geschlossen ist; sonst legt der Shop ein neues Ticket an.
- Admin-Aktionen ohne offenen Punkt (z. B. eine spontane Preisänderung) bekommen auf Wunsch ein Ticket; die Admin-App fragt „IT-Ticket anlegen?“, Standard ja ab Admin-Stufe 2.
- **Entschieden wird immer im Shop**, weil nur dort Admin-Stufe, Passkey und Journal greifen. Schließt jemand das Ticket im Ticketsystem, ohne im Shop zu entscheiden, bleibt der offene Punkt offen und der Shop öffnet das Ticket wieder mit dem Hinweis „Entscheidung im Shop fehlt“.
- Ist das Ticketsystem nicht erreichbar, steht der Punkt trotzdem sofort auf der Seite; das Ticket wird aus der Warteschlange nachgereicht (Kap. 11, Ausfall).

#### 2.4 Katalog der Typen

| Typ | Auslöser | Mögliche Entscheidungen | Frist und Automatik |
|---|---|---|---|
| **Bestellung wartet auf PPC-Freigabe** | A-08 | freigeben, ablehnen, Angebot statt Bestellung | 2 Werktage, „dringend“ nach 1; danach erlischt die Bestellung (O-91) |
| **Firmenfreigabe überfällig** (nur Hinweis) | A-07, 10 Tage ohne Entscheidung beim Kunden | Kunden erinnern, nichts tun | Bestellung erlischt nach 14 Tagen |
| **Offene Bestellung ohne Fortschritt** | Auftrag angenommen, aber nach 2 Werktagen weder bestellt noch kommissioniert | Ursache klären, Lieferant wählen | täglich neu bewertet |
| **Storno-Anfrage** | A-06 „AB nach Annahme“ bei bestellter Ware | Storno beim Lieferanten, Lagerware, ablehnen | 1 Werktag |
| **Preisfreigabe** | A-26 | Preis freigeben, ablehnen | 24 h; Artikel bis dahin „vorübergehend nicht bestellbar“, wenn der Mindestaufschlag unterschritten ist (**O-94 entschieden**) |
| **Mindestlager unterschritten** | Abschnitt 3 | nachbestellen (Menge, Lieferant vorgeschlagen), Mindestlager ändern, ignorieren bis Datum | sofort sichtbar; „dringend“, wenn der freie Bestand 0 ist |
| **Lieferant hat abgelehnt** | Abschnitt 5.1 | Ersatz bestätigen, anderen Lieferanten wählen, Ersatz stornieren, Lieferant sperren | 1 Werktag; Ersatzbestellung läuft schon |
| **Kein Lieferant mehr** | Abschnitt 5.4 | trotzdem woanders bestellen, Alternative vorschlagen, Kunden fragen, stornieren, warten | 1 Werktag, dann kritisch; **keine** automatische Stornierung |
| **Lieferant antwortet nicht** | A-13, **24 Stunden** ohne Bestätigung | Ergebnis des Abgleichs bestätigen, als abgelehnt werten (dann Ersatz), nachfragen | dringend |
| **Lieferung überfällig** | A-14 | beim Lieferanten nachfragen, Kunde informieren | täglich |
| **Ausweichen auf „vermeiden“** | Abschnitt 4: Bestellung ginge nur noch an einen Lieferanten der Kategorie „vermeiden“ | Hinweis; bestellt wird trotzdem automatisch (Vorgabe) | – |
| Zahlungen | unklare Zahlung, Zahlungsabweichung, Rückbuchung (A-09 bis A-12) | zuordnen, erstatten | je Ablauf |
| Rückabwicklung | Widerruf mit Fehlern, RMA, Erstattung fehlgeschlagen (A-18 bis A-20, A-31) | je Ablauf | gesetzliche Fristen |
| Ware | Eingangsabweichung, Transportschaden, doppelte Seriennummer, Inventurdifferenz (A-14, A-36) | je Ablauf | – |
| Pflichten | Pflichtenkalender, Schwachstellen SW, Vorfälle VF, Rückruf ([44](../docs/44-herstellerpflichten-konformitaet.md), [46](../docs/46-lieferkette-sicherheitsnachweise.md)) | je Ablauf | gesetzlich, z. B. 24 h (kritisch) |
| Betrieb | Feed-Fehler, Siegel, Integritätswarnung, Schreibstopp, Release | je Ablauf | – |

Der Katalog ist im Code als Aufzählung festgelegt; die Tabelle hier und die Hilfe in der Admin-App werden daraus erzeugt. Ein neuer Ablauf, der einen Admin braucht, ist erst fertig, wenn er einen Typ in diesem Katalog hat (Abnahmekriterium).

#### 2.5 Rückfälle der Seite selbst

| Rückfall | Was passiert |
|---|---|
| AB | Ein Admin übernimmt einen Punkt („in Arbeit“) und gibt ihn zurück: Status wieder offen, Vermerk. |
| ZU | Frist läuft ab: die im Typ festgelegte Automatik greift (z. B. Bestellung erlischt). Gibt es keine Automatik, steigt die Priorität auf „dringend“ und Wolfgang bekommt eine Mail. |
| FE | Ticketsystem nicht erreichbar: Warteschlange (2.3). Admin-App nicht erreichbar: Webseite oder Admin-MCP. |
| OK | Entscheidung mit Passkey, Ereignis im Journal mit IT-Ticket-ID, Ticket automatisch geschlossen und als erledigt gekennzeichnet. |

Journal: AUFGABE_ANGELEGT und AUFGABE_ABGESCHLOSSEN (Typ, Bezug, Entscheidung, Dauer). So ist nachweisbar, wie schnell reagiert wurde (z. B. bei Meldefristen nach [46](../docs/46-lieferkette-sicherheitsnachweise.md)).

### 3. Lagerregel je Artikel

#### 3.1 Zwei Arten

Jeder lagerfähige Artikel bekommt **je Lager** eine Lagerregel (Schema `lager`, Tabelle `artikel_lagerregel`):

| Art | Bedeutung | Pflichtfelder |
|---|---|---|
| **Mindestlager** | PPC hält den Artikel selbst vorrätig. Fällt der **freie Bestand** (Bestand minus Reservierungen und feste Zuordnungen) unter den Mindestlagerstand, entsteht der offene Punkt „Mindestlager unterschritten“. | Mindestlagerstand (≥ 1), Zielbestand für den Nachbestellvorschlag, Verpackungseinheit |
| **Extern genügt** | PPC hält keinen eigenen Bestand vor. Es genügt, wenn **mindestens ein zugelassener Lieferant** einen Lagerstand > 0 meldet. | – (Mindestlagerstand 0) |

Ein neuer Artikel ist erst **veröffentlichbar** ([13](../docs/13-administration.md)), wenn für jedes Lager eine Lagerregel eingetragen ist. Derzeit gibt es ein Lager (SV-16); weitere Läger bekommen ihre eigene Regel ([38](../docs/38-mehrere-laeger-aufwand.md)). Dienstleistungen, Abos und Pakete haben keine Lagerregel; Pakete erben die Verfügbarkeit ihrer Bestandteile.

#### 3.2 Was der Kunde sieht (Verfügbarkeit, K-07)

| Lage | Anzeige | Bestellbar |
|---|---|---|
| Freier eigener Bestand > 0 | „Auf Lager“ mit Menge bis 10, darüber „mehr als 10“ | ja |
| Eigener Bestand 0, ein zugelassener Lieferant > 0 | „Lieferbar in x bis y Tagen“ (Prognose, [07](../docs/07-import-preis.md)) | ja |
| Eigener Bestand 0, alle zugelassenen Lieferanten 0 oder ohne aktuelle Meldung (älter als 48 h, A-25) | „Derzeit nicht bestellbar“, Knopf „Benachrichtigen, wenn lieferbar“ | nein |
| Artikel gesperrt (Rückruf, Preisfreigabe ausstehend, O-94) | „Vorübergehend nicht bestellbar“ | nein |

Die Prüfkette in der Kasse (K-07 Verfügbarkeit, [47](../docs/47-ablaeufe-rueckfaelle.md)) rechnet genau mit dieser Tabelle.

#### 3.3 Nachbestellvorschlag

Beim Punkt „Mindestlager unterschritten“ schlägt der Shop vor:

- **Menge** = Zielbestand − freier Bestand − bereits offene Lieferantenbestellungen, aufgerundet auf die Verpackungseinheit.
- **Lieferant** nach der Reihenfolge in Abschnitt 4.

Der Admin bestätigt mit einem Klick, ändert Menge oder Lieferant, oder stellt den Punkt bis zu einem Datum zurück. Eine **automatische Nachbestellung ohne Bestätigung** ist vorbereitet, aber zum Start aus (**O-101, entschieden 9.12.2026**).

### 4. Lieferantenkategorien und Reihenfolge

#### 4.1 Kategorien

Jeder Lieferant hat genau eine Kategorie; je Artikel kann sie abweichend festgelegt werden (z. B. ein sonst bevorzugter Distributor ist für Drucker zu vermeiden):

| Kategorie | Bedeutung |
|---|---|
| **1 bevorzugt** | erste Wahl |
| **2 nur wenn nötig** | nur, wenn kein bevorzugter Lieferant liefern kann |
| **3 vermeiden** | nur, wenn sonst gar keiner liefern kann; erzeugt einen Hinweis auf der Seite „Offene Punkte“ |

Weitere Kategorien sind möglich (die Vorgabe lautet „mindestens drei“); die Reihenfolge ist eine Zahl, neue Kategorien lassen sich dazwischen einfügen. Änderungen einer Kategorie: Admin-Stufe 2, Journal LIEFERANTENKATEGORIE_GEAENDERT.

#### 4.2 Auswahlregel (ersetzt Kap. 42 Abschnitt 4)

Für jede Auftragszeile, die nicht aus eigenem Bestand bedient wird, und für jeden Nachbestellvorschlag:

1. **Kandidaten:** alle zugelassenen Lieferanten des Artikels mit Lagerstand > 0 (oder bestätigter Lieferzeit) und aktueller Meldung, die diese Zeile **noch nicht abgelehnt** haben.
2. **Kategorie zuerst:** nur Kandidaten der besten vorhandenen Kategorie.
3. **Innerhalb der Kategorie** wie bisher: unter denen, die den zugesagten Liefertermin halten, der niedrigste effektive Einkaufspreis; hält keiner den Termin, der schnellste.
4. Bleibt in der Kategorie keiner, weiter mit der nächstschlechteren Kategorie, wieder ab Schritt 3.

Wolfgang kann im Einzelfall anders wählen (Admin-Stufe 2, Begründung im Journal).

**Folge für den Verkaufspreis:** Die Kalkulation ([07](../docs/07-import-preis.md), A-25) rechnet mit dem Lieferanten, den diese Regel **heute** wählen würde, nicht mit dem billigsten aller Lieferanten. Sonst würde der Shop mit dem Preis eines Lieferanten werben, bei dem er gar nicht bestellt (**O-99, entschieden 9.12.2026**).

### 5. Ablehnung, keine Antwort, kein Lieferant

> **Verbindlich (seit 1.0.19, Vorgabe 9.12.2026, 14:04):** Ablehnung, keine Antwort binnen 24 Stunden und „kein Lieferant mehr“ werden **jeweils dem Admin vorgelegt**, als offener Punkt mit IT-Ticket. Bei „kein Lieferant mehr“ entscheidet der Admin, wie es weitergeht; der Shop storniert nicht mehr von selbst.

#### 5.1 Ablehnung durch einen Lieferanten (A-13)

Ein Lieferant „lehnt ab“, wenn er die Bestellung ausdrücklich ablehnt (aus welchem Grund auch immer: kein Bestand, Artikel ausgelaufen, Kreditlimit, Fehler) oder nur einen Teil bestätigt (der Rest gilt als abgelehnt).

1. Der Shop **wählt sofort automatisch** den nächsten Lieferanten, zuerst in derselben Kategorie, sonst in der nächstschlechteren (Abschnitt 4), damit keine Zeit verloren geht.
2. **Gleichzeitig** wird die Ablehnung dem Admin vorgelegt: offener Punkt „Lieferant hat abgelehnt“ mit IT-Ticket. Er zeigt Lieferant, Grund, Auftragszeile und den automatisch gewählten Ersatz.
3. Der Admin bestätigt den Ersatz (Punkt erledigt, Ticket geschlossen) oder greift ein: anderen Lieferanten wählen, Ersatzbestellung stornieren, Lieferant oder Zuordnung sperren.

```
Bestellung an Lieferant L1 (Kategorie 1)
   │ abgelehnt ──────────────► offener Punkt + IT-Ticket „Lieferant hat abgelehnt“
   ▼
nächster Kandidat in Kategorie 1? ── ja ──► Bestellung an L2 (automatisch)
   │ nein
   ▼
nächster Kandidat in Kategorie 2, dann 3? ── ja ──► Bestellung an L3 (automatisch)
   │ nein
   ▼
kein Lieferant mehr ─────────► offener Punkt + IT-Ticket, Admin entscheidet (5.4)
```

Journal je Schritt: LIEFERANTENBESTELLUNG_ABGELEHNT (Lieferant, Grund), LIEFERANT_GEWECHSELT (von, nach, Kategorie).

#### 5.2 Keine Antwort binnen 24 Stunden

Bestätigt ein Lieferant eine Bestellung nicht binnen **24 Stunden** (Uhrzeit, nicht Werktage), wird das dem Admin vorgelegt: offener Punkt „Lieferant antwortet nicht“ mit IT-Ticket, Priorität dringend. Vorher läuft der Abgleich (G-03); sein Ergebnis steht im Punkt:

| Ergebnis des Abgleichs | Vorschlag im offenen Punkt | Automatik |
|---|---|---|
| Bestellung beim Lieferanten vorhanden | „bestätigt“ eintragen | keine; Admin bestätigt |
| keine Bestellung beim Lieferanten | „als abgelehnt werten“ → Ersatz nach 5.1 | keine; erst der Admin löst den Wechsel aus |
| unklar | beim Lieferanten nachfragen (Telefon, Mail) | **kein** Wechsel, sonst droht eine Doppelbestellung |

#### 5.3 Folgen eines Wechsels

| Folge | Regel |
|---|---|
| Einkaufspreis höher | Verkaufspreis bleibt (Vertrag geschlossen, A-13); im offenen Punkt steht der neue Deckungsbeitrag, unter 5 % rot markiert |
| Liefertermin hält nicht mehr | Mail an den Kunden mit neuem Termin und den Möglichkeiten „warten“, „Teillieferung“, „Position stornieren“ (wie bisher A-13) |
| Lieferant der Kategorie „vermeiden“ | im offenen Punkt hervorgehoben |
| Teilbestätigung | bestätigte Menge bleibt beim ersten Lieferanten, der Rest läuft durch die Auswahl |

#### 5.4 Kein Lieferant mehr: der Admin entscheidet

Bleibt nach allen Kategorien kein Lieferant übrig und ist kein eigener Bestand frei, legt der Shop den offenen Punkt „Kein Lieferant mehr“ mit IT-Ticket an (Priorität dringend, Frist **1 Werktag**). Die Auftragszeile bekommt den Teilzustand „Beschaffung: wartet auf Entscheidung“; **nichts wird automatisch storniert**. Der Kunde sieht im Konto „Ihre Bestellung wird gerade geprüft“, ohne weitere Mail.

Der Admin wählt eine dieser Entscheidungen:

| Entscheidung | Was passiert |
|---|---|
| **Trotzdem woanders bestellen** | bei einem Lieferanten außerhalb der Auswahl (nicht zugeordnet, gesperrt, ohne gemeldeten Bestand oder neu). Der Admin wählt Lieferant und Einkaufspreis; Admin-Stufe 2, Begründung im Journal; danach weiter wie A-13 |
| **Alternative vorschlagen** | der Admin wählt einen oder mehrere Ersatzartikel; der Kunde bekommt eine Mail mit diesen Vorschlägen zum **aktuellen** Preis (eigene kurze Kasse mit Prüfkette K-01 bis K-20) und kann annehmen oder ablehnen; lehnt er ab oder antwortet nicht binnen 14 Tagen, gilt „Stornieren“ |
| **Kunden fragen** | Mail mit den Möglichkeiten aus der Tabelle unten; der Kunde wählt |
| **Stornieren** | Zeile storniert (AUFTRAGSZEILE_NICHT_LIEFERBAR, BESTELLUNG_STORNIERT für die Zeile), Kunde sofort informiert; bereits Bezahltes nach O-100 |
| **Warten** | z. B. Lieferant meldet Ware in 2 Wochen; Admin setzt ein Datum, Kunde bekommt den neuen Termin mit „warten“, „Position stornieren“ |

Möglichkeiten für den Kunden (bei „Kunden fragen“ und in jeder Storno-Mail):

| Möglichkeit | Wann angeboten | Was passiert |
|---|---|---|
| **Anderes Produkt wählen** | immer | Vorschläge (vom Admin gewählt oder Nachfolger, ähnliche Artikel, „passt dazu“); neue Zeile mit **aktuellem** Preis; Mehrbetrag nachbelastet bzw. auf die Rechnung, Minderbetrag gutgeschrieben |
| **Gutschrift erhalten** | wenn schon bezahlt (Vorkasse, Stripe, eingezogene Lastschrift) | GUTSCHRIFT_ERSTELLT; der Kunde wählt **Guthaben im Kundenkonto** oder **Rückzahlung** auf dem ursprünglichen Zahlungsweg (A-20). Bei Verbrauchern ist die Rückzahlung der Standard |
| **Zeile stornieren** | Kauf auf Rechnung oder SEPA, noch nicht bezahlt | Rechnung bzw. Lastschrift wird um die Zeile gekürzt |
| **Ganzen Auftrag stornieren** | solange noch nichts versandt ist (bei bezahlten Aufträgen mit Gutschrift über alles) | übrige Zeilen werden beim Lieferanten storniert, wo möglich; schon Geliefertes folgt A-18/A-19 |

Die übrigen Zeilen laufen weiter, solange der Kunde nichts anderes wählt. **Frist für die Wahl des Kunden:** 14 Tage, Erinnerung nach 7 Tagen; wählt er nicht, bleibt die Zeile storniert und Bezahltes wird zurückgezahlt, Firmen auf Wunsch als Guthaben (**O-100, entschieden 9.12.2026**). Antwort des Kunden und Fristablauf erzeugen wieder einen offenen Punkt bzw. aktualisieren den bestehenden.

**Entscheidet der Admin nicht binnen 1 Werktag:** Priorität „kritisch“, Mail an Wolfgang, Kommentar im IT-Ticket. Nach 2 Werktagen bekommt der Kunde automatisch die Mail „Lieferung verzögert sich, wir melden uns bis …“ (Datum = heute + 2 Werktage); storniert wird weiterhin nur durch den Admin oder den Kunden.

Pakete: Fällt ein Bestandteil eines Pakets aus, betrifft das die ganze Paketzeile; der offene Punkt schlägt zuerst ein gleichwertiges Paket mit Ersatzbestandteil vor (Kompatibilitätsprüfung).

#### 5.5 Rückfälle

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden während der Suche | wie A-06 „AB nach Annahme“; laufende Lieferantenbestellungen werden storniert, wo möglich; offene Punkte dazu werden „hinfällig“ und ihre Tickets geschlossen |
| ZU: Lieferant antwortet nicht | 24 h, Abgleich, dann offener Punkt (5.2) |
| ZU: Admin entscheidet nicht | 5.4 letzter Absatz |
| FE: Schnittstelle des Lieferanten gestört | Bestellung `unklar`, Abgleich; Mail-Vorlage als Rückfallweg ([07](../docs/07-import-preis.md)) |
| FE: Mail an den Kunden nicht zustellbar | offener Punkt „Kunde nicht erreichbar“, zusätzlich Anzeige im Konto |
| OK | Lieferant bestätigt; Liefertermin in der Auftragsakte |

### 6. Datenmodell (Auszug)

| Tabelle | Inhalt |
|---|---|
| `lager.artikel_lagerregel` | artikel_id, lager_id, art (`mindestlager` / `extern_genuegt`), mindestbestand, zielbestand, verpackungseinheit |
| `einkauf.lieferant` | lieferant_id, name, kategorie (1, 2, 3 …), gesperrt |
| `einkauf.lieferant_artikel` | lieferant_id, artikel_id, zugelassen, kategorie_abweichend, letzte_meldung, lagerstand, lieferzeit |
| `einkauf.bestellversuch` | auftragszeile_id, lieferant_id, zeitpunkt, ergebnis (`bestätigt`, `abgelehnt`, `unklar`), grund |
| `aufgabe.offener_punkt` | nummer, typ, bezug, frist, prioritaet, admin_stufe, it_ticket_id, status, entscheidung |
| `aufgabe.admin_aktion` | aktion_id, offener_punkt (optional), admin, zeitpunkt, aktion, it_ticket_id, journal_event_id |

### 7. Tests

| Nr. | Szenario | Erwartung |
|---|---|---|
| RF-22 | Bevorzugter Lieferant lehnt ab, zweiter bevorzugter liefert | automatischer Wechsel in Kategorie 1 **und** offener Punkt „Lieferant hat abgelehnt“ mit IT-Ticket; Admin bestätigt, Ticket automatisch geschlossen |
| RF-23 | Alle bevorzugten lehnen ab, „nur wenn nötig“ liefert später als zugesagt | Wechsel in Kategorie 2, Mail mit neuem Termin und drei Möglichkeiten |
| RF-24 | Nur noch ein Lieferant „vermeiden“ | Bestellung dort, im offenen Punkt hervorgehoben |
| RF-25 | Kein Lieferant mehr, Kunde hat per Stripe bezahlt | **keine** automatische Stornierung; offener Punkt mit IT-Ticket; Admin wählt „Kunden fragen“; Verbraucher ohne Wahl nach 14 Tagen: Rückzahlung |
| RF-26 | Kein Lieferant mehr, Admin wählt „trotzdem woanders bestellen“ bei nicht zugeordnetem Lieferanten | Admin-Stufe 2, Begründung im Journal, Bestellung läuft weiter wie A-13 |
| RF-27 | Lieferant antwortet 24 h nicht, Abgleich „unklar“ | offener Punkt „dringend“ mit IT-Ticket, kein Wechsel, keine Doppelbestellung |
| RF-28 | Freier Bestand fällt unter Mindestlager | ein offener Punkt mit Mengen- und Lieferantenvorschlag, Ticket angelegt; zweites Unterschreiten aktualisiert denselben Punkt |
| RF-29 | Artikel „extern genügt“, alle Lieferanten melden 0 | Kasse zeigt „derzeit nicht bestellbar“ (K-07) |
| RF-30 | Ticket im Ticketsystem geschlossen, im Shop nicht entschieden | Punkt bleibt offen, Ticket wird wieder geöffnet |
| RF-31 | Preisfreigabe ausstehend, Mindestaufschlag unterschritten | Artikel „vorübergehend nicht bestellbar“ bis zur Freigabe (O-94) |
| RF-32 | Kein Lieferant mehr, Admin entscheidet 2 Werktage nicht | Priorität kritisch nach 1 Werktag, Mail an Wolfgang; nach 2 Werktagen Verzögerungs-Mail an den Kunden; keine Stornierung |
| RF-33 | Admin erledigt einen offenen Punkt | IT-Ticket automatisch geschlossen und „erledigt“; IT-Ticket-ID mit Link bei der Admin-Aktion, in der Auftragsakte und im Journal |

Die Simulatoren in ShopTest bekommen dafür einen **virtuellen Distributor** (Bestellung annehmen, ablehnen, teilweise bestätigen, schweigen), nach demselben Muster wie Bank und Paketdienst ([31](../docs/31-schnittstellentests-risiko.md)).

### 8. Entscheidungen und offene Punkte

| Nr. | Frage | Stand |
|---|---|---|
| O-94 | „Vorübergehend nicht bestellbar“ bei unterschrittenem Mindestaufschlag und ausstehender Preisfreigabe | **entschieden 9.12.2026:** ja; dazu Seite „Offene Punkte“ mit Ticket für alle Admin-Entscheidungen |
| O-99 | Kalkulation mit dem Lieferanten, den die Auswahlregel heute wählen würde | **entschieden 9.12.2026:** ja |
| O-100 | Wenn der Kunde binnen 14 Tagen nicht wählt: Zeile bleibt storniert, Rückzahlung (Firmen auf Wunsch Guthaben) | **entschieden 9.12.2026:** ja |
| O-101 | Automatische Nachbestellung beim Mindestlager ohne Bestätigung | **entschieden 9.12.2026:** zum Start aus, später je Artikel einschaltbar |

### 9. Umsetzung

Modulwoche 4 (Katalog, Import, Preis) für Kategorien, Lagerregel, Auswahlregel und virtuellen Distributor; Woche 5 (Admin-App) für die Seite „Offene Punkte“ mit Ticket als Rahmen, der mit jedem Ablauf wächst; Woche 9 (Kasse) für K-07 sowie Ablehnung, Wechsel und Kundenmitteilung ([17](../docs/17-umsetzungsplan.md)).

## 49 Siegeldienste: Verträge, Vereinbarungen und eigenes Angebot

Fassung 1.0.21 · neu am 9.12.2026 nach Vorgabe von Wolfgang Preier (9.12.2026, 22:08 Uhr)

Das Tagessiegel des Journals (Kap. 06) braucht drei Dienste: den **Signierdienst** auf der Signier-VM, einen **qualifizierten Zeitstempel** (O-21, V-39) und eine **WORM-Ablage** (O-09, V-08). Dieses Kapitel legt fest, was PPC von jedem dieser Dienste verlangt. Die Festlegung erfolgt aus Sicht von PPC. Die Gegenseite ist vorerst je ein Simulator in ShopTest, der den Vertrag **provisorisch akzeptiert**: Er setzt ihn genau um, und Tests halten das Verhalten fest. Damit kann die Umsetzung weiterlaufen, bevor ein Anbieter gewählt ist. Ein echter Anbieter muss später dieselben Punkte erfüllen, oder der Adapter in PPCShop wird angepasst (neue Fassung des Vertrags).

### 1 Übersicht

| Nr. | Vertrag | Gegenseite (endgültig) | Gegenseite (provisorisch, akzeptiert 9.12.2026) | Technische Fassung |
|---|---|---|---|---|
| SD-01 | Signierdienst Protokoll v1 | `ppc-signer dienst` auf der Signier-VM (eigener Betrieb) | `signier-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/signierdienst.md` |
| SD-02 | Zeitstempel RFC 3161 | qualifizierter Vertrauensdiensteanbieter (V-39) | `tsa-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/zeitstempel.md` |
| SD-03 | WORM-Ablage S3 Object Lock | Objektspeicher mit Object Lock (V-08, O-09) | `worm-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/worm.md` |

Nachweis beider Seiten: PPCShop `ci/sim-test.sh` (läuft in der CI). Der Test siegelt über den Simulator, holt den Zeitstempel, legt im WORM ab und prüft alles mit `ppc-verify`, einem getrennt geschriebenen Prüfprogramm mit anderer Krypto-Bibliothek. Danach spielt er drei Störungen durch: falsche Signatur, Zeitstempel mit fremdem Schlüssel, vergessene Sperre. Jede muss erkannt werden, und es darf nichts gespeichert werden, was nicht stimmt.

### 2 SD-01 Signierdienst (interne Vereinbarung)

Der Signierdienst ist ein eigener Dienst von PPC. Die Vereinbarung gilt zwischen dem Shop (`ppc-ledger`) und der Signier-VM.

| Punkt | Festlegung |
|---|---|
| Aufgabe | signiert nur Siegel, die lückenlos an das letzte anschließen (Nummer, Folgenummer, Hash des Vorgängers), mit Ed25519 und ML-DSA-65 |
| Anmeldung | HMAC-SHA256 je Anfrage, Geheimnis je Client ≥ 32 Bytes, Zeitfenster ±120 s, Nonce einmalig; Zweck je Client (`journal`, später `beleg`) |
| Wiederholung | derselbe Körper liefert dasselbe Siegel (idempotent); Zustand wird vor der Antwort dauerhaft geschrieben |
| Prüfpflicht des Shops | jedes Siegel mit dem hinterlegten öffentlichen Schlüssel prüfen und gleichen Körper verlangen, sonst verwerfen |
| Schlüssel | nur verschlüsselt auf der Platte; Entsperren beim Start mit Clevis und zwei Tang-Servern, Passphrase als Rückfall (O-32) |
| Verfügbarkeit | einmal täglich nötig (02:15); fällt der Dienst aus, holt der nächste Lauf nach. Ziel: Siegel spätestens 24 Stunden nach Tagesende |
| Schlüsselwechsel | neuer Schlüssel je Jahr oder bei Verdacht; alter öffentlicher Schlüssel bleibt in `ppcshop-siegel/schluessel/` |
| Protokoll | jede signierte Anfrage in `protokoll.jsonl` auf der VM |

### 3 SD-02 Qualifizierter Zeitstempel (Anforderungen an den Anbieter, V-39)

| Punkt | Festlegung |
|---|---|
| Rechtsgrundlage | qualifizierter elektronischer Zeitstempel nach eIDAS (Verordnung (EU) Nr. 910/2014, Art. 41 und 42) [EU-910]; Anbieter auf der EU-Vertrauensliste |
| Protokoll | RFC 3161 über HTTPS, `application/timestamp-query`/`-reply`; SHA-256; Nonce; `certReq` |
| Prüfung durch PPC | Hash, Nonce, Signatur über die signierten Attribute, Zertifikat mit kritischer Verwendung nur „timeStamping“, gültig zum Zeitpunkt, Kette zum hinterlegten Anker |
| Mengen | ein Stempel je Tag (rund 365 im Jahr), Spitzen beim Nachholen nach Ausfall |
| Antwortzeit | unter 30 Sekunden; bei Ausfall holt PPC nach, das Siegel selbst bleibt gültig |
| Aufbewahrung | Token als `siegel-NNNNNN.tsr` in Datenbank, WORM und `ppcshop-siegel` |
| Noch zu klären mit dem Anbieter | Anmeldung (Benutzer/Passwort oder Client-Zertifikat), Preis je Stempel oder Paket, Vertrauensanker, Kündigung |

### 4 SD-03 WORM-Ablage (Anforderungen an den Speicher, V-08)

| Punkt | Festlegung |
|---|---|
| Schnittstelle | S3-kompatibel, Signature Version 4, Pfadstil |
| Sperre | Object Lock im Modus **COMPLIANCE** (auch der Kontoinhaber kann nicht löschen), Versionierung an |
| Frist | bis zum Beginn des 8. Kalenderjahres nach dem Siegeljahr (7 volle Folgejahre, § 132 BAO) |
| Rechte des Shops | schreiben und lesen, **nicht** löschen, keine Umgehung der Sperre |
| Prüfung durch PPC | vorher HEAD (nie überschreiben), nachher HEAD (Sperre und Frist kontrolliert); Prüfsumme SHA-256 |
| Ort | EU; Zwischenlösung auf den eigenen externen Servern (Kap. 40) |

### 5 Vorschläge: Siegeldienste selbst anbieten

Die drei Dienste sind fast fertig gebaut. Viele kleine Firmen haben dasselbe Problem: Sie müssen Aufzeichnungen unveränderbar und nachprüfbar aufbewahren, haben aber keine eigene Lösung dafür. Daraus kann ein Angebot von PPC werden, passend zu Hosting und Servicediensten (Kap. 19, Kap. 37). Vorgeschlagen wird eine Reihenfolge in drei Stufen.

#### 5.1 Stufe A: „PPC-Siegel“ als Dienst (Vorschlag, ab Stufe 2 des Shops)

* **Was:** Kunden schicken Hashes ihrer Aufzeichnungen (Kassenjournal, Rechnungen, Protokolle) über eine einfache Schnittstelle. PPC bildet täglich ein Siegel wie für den eigenen Shop (Merkle-Wurzel, Ed25519 + ML-DSA-65), holt einen qualifizierten Zeitstempel eines Anbieters dazu und legt alles im WORM ab. Der Kunde bekommt je Hash einen Nachweis (Merkle-Pfad) und kann ihn mit dem offenen Prüfprogramm `ppc-verify` ohne PPC prüfen.
* **Warum es passt:** Die Daten selbst verlassen den Kunden nicht, nur Hashes. Ein Zeitstempel pro Tag deckt beliebig viele Kunden ab, das hält die Kosten niedrig.
* **Rechtlicher Rahmen:** PPC wäre damit **kein** qualifizierter Vertrauensdiensteanbieter. Der qualifizierte Teil kommt vom eingekauften Zeitstempel. Das so zu beschreiben, ist ehrlich und ohne Konformitätsbewertung möglich.
* **Aufwand (Schätzung):** etwa 4 Modulwochen (Mandanten, Schnittstelle, Nachweis je Hash, Abrechnung).

#### 5.2 Stufe B: WORM-Archiv auf eigenen Servern

* **Was:** Object-Lock-Speicher auf den PPC-Servern als Hosting-Leistung (Kap. 19), mit der Prüfung nach SD-03 und monatlichem Prüfbericht.
* **Aufwand:** etwa 3 Modulwochen nach der Zwischenlösung O-09 (Betrieb, Überwachung, zweiter Standort).

#### 5.3 Stufe C: qualifizierter Vertrauensdienst (nur zur Prüfung)

Die Änderung der eIDAS-Verordnung durch die Verordnung (EU) 2024/1183 [EU-2024-1183] führte neue qualifizierte Dienste ein, darunter **qualifizierte elektronische Archivierung** und **qualifizierte elektronische Vorgangsregister** (electronic ledgers). Dazu sind Durchführungsverordnungen erschienen, darunter (EU) 2025/2531 und 2025/2532 [EU-2025-2531] [EU-2025-2532]. Ein Siegel-Journal wie das von PPC kommt einem solchen Vorgangsregister sehr nahe. Qualifiziert zu werden, verlangt aber eine Konformitätsbewertung durch eine akkreditierte Stelle, Aufsicht (in Österreich die RTR), Haftungsvorsorge und laufende Audits. Das lohnt sich nur mit vielen Kunden. **Vorschlag:** jetzt nicht anstreben, aber die Technik so bauen, dass ein späterer Antrag möglich bleibt, und die Frage in einem Förderantrag (Forschung, Kap. 47 Neuheiten) mitnehmen. Welche Durchführungsverordnung welchen Dienst regelt, ist vor einem Antrag am Text zu prüfen.

#### 5.4 Repositories

| Repository | Inhalt | Wann |
|---|---|---|
| `PPCShop` | bleibt der Shop; die Krates `ppc-siegel`, `ppc-zeitstempel`, `ppc-worm`, `ppc-signer` und `ppc-verify` bleiben vorerst hier | jetzt |
| `ppcshop-siegel` (öffentlich) | Siegel des Shops | angelegt 9.12.2026 |
| `ppc-siegeldienst` (neu, Vorschlag) | Dienst für Stufe A: Mandanten, Schnittstelle, Nachweise; bindet die Krates aus PPCShop als Git-Abhängigkeit mit fester Version ein | wenn Stufe A beschlossen ist |
| `ppc-pruefen` (neu, Vorschlag, öffentlich) | nur `ppc-verify` mit Testvektoren, damit Kunden und Prüfer ohne den Shop-Code prüfen können | mit Stufe A |
| `ShopTest` | bleibt die Gegenseite für Tests, auch für den neuen Dienst | jetzt |

Neuer offener Punkt **O-102**: Soll PPC Stufe A (und später B) anbieten? Vorschlag: ja, nach Stufe 2 des Shops, zuerst für die eigenen Hosting-Kunden.

### Quellen

* [EU-910] Verordnung (EU) Nr. 910/2014 (eIDAS), konsolidierte Fassung: https://eur-lex.europa.eu/eli/reg/2014/910
* [EU-2024-1183] Verordnung (EU) 2024/1183 zur Änderung der eIDAS-Verordnung, konsolidiert im Text oben (Fassung vom 20.5.2024): https://eur-lex.europa.eu/eli/reg/2014/910/2024-05-20/eng
* [EU-2025-2531] Durchführungsverordnung (EU) 2025/2531: https://eur-lex.europa.eu/eli/reg_impl/2025/2531/oj
* [EU-2025-2532] Durchführungsverordnung (EU) 2025/2532: https://eur-lex.europa.eu/eli/reg_impl/2025/2532/oj
* RFC 3161 Time-Stamp Protocol: https://www.rfc-editor.org/rfc/rfc3161
* ISO 7064 MOD 97-10 wie bei der IBAN (Zahlungsreferenz): PPCShop `docs/zahlungsreferenz.md`

## Neuheiten: Verfahren für Förderanträge (Förder-Baukasten)

Stand: Plan 1.0.14, 9. Dezember 2026. Verantwortlich: Ing. Wolfgang Preier, Penguin Power Communication (PPC), Pilgersdorf.

### Wozu dieser Ordner da ist

Der Plan für PPCShop ist groß (47 Kapitel). Ein Förderantrag braucht aber meist nur einen Teil davon, und Gutachter wollen schnell sehen: **Was ist hier neu? Was gibt es noch nicht als Open Source? Was bringt es anderen?**

Deshalb sind die Verfahren, die es nach unserer Recherche **so nicht als Open Source gibt**, hier als **eigene, in sich geschlossene Dokumente** herausgelöst. Jedes Dokument

- lässt sich **allein** vorlegen (es erklärt seine Begriffe selbst und verweist nur zur Vertiefung auf Kapitel des Plans);
- folgt **demselben Aufbau** (unten), damit Gutachter mehrere Dokumente leicht vergleichen können;
- nennt den **Stand der Technik mit Quellen** ([Quellenverzeichnis](../quellen/README.md)) und sagt ehrlich, was es schon gibt;
- schätzt den **Reifegrad (TRL)** nach der Definition der Europäischen Kommission [T-30] und den **Aufwand** in Modulwochen aus [Kap. 17](../docs/17-umsetzungsplan.md);
- nennt die **Lizenz**: Der Code von PPCShop steht unter Apache-2.0, die Dokumentation unter CC0 (Repository PPCShop), ShopPlan ist öffentlich.

**Wichtig für die Wortwahl:** Aussagen wie „gibt es nicht als Open Source“ sind immer als **„nach unserer Recherche vom <Datum> nicht bekannt“** formuliert und nennen, wonach gesucht wurde. So bleibt der Antrag ehrlich, auch wenn morgen jemand etwas Ähnliches veröffentlicht.

### Die Neuheiten im Überblick

| Nr. | Verfahren | Kurz gesagt | Kapitel im Plan | TRL heute → Ziel |
|---|---|---|---|---|
| [N-01](../neuheiten/N-01-gebundene-kasse.md) | **Gebundene Kasse mit Prüfkette und Änderungsdialog** | Der Kunde bestellt genau das, was er gesehen hat; jede Änderung seit dem Anzeigen wird erklärt, mit allen Folgen | 47 (A-05), 42 | 2 → 7 |
| [N-02](../neuheiten/N-02-journal-pqc-siegel.md) | **Geschäftsjournal in derselben Transaktion mit hybriden Post-Quanten-Siegeln** | Jeder Geschäftsvorfall ist nachträglich unveränderbar und auch gegen künftige Quantenrechner geschützt nachweisbar | 06, 40 | 3 → 7 |
| [N-03](../neuheiten/N-03-uebergabe-qr-passkey.md) | **Übergabe mit QR-Code ohne Personendaten und Passkey-Bestätigung im Browser** | Lieferung ohne App, ohne Datenleck am Paket, mit fälschungssicherem Nachweis | 09, 41 | 2 → 7 |
| [N-04](../neuheiten/N-04-b2b-freigaben.md) | **Zweistufige B2B-Freigabe: Freigaberecht je Account und kumulierte Lieferanten-Bestellgrenze** | Firmen steuern, wer was bestellen darf; der Händler begrenzt sein Risiko; beides in einem Ablauf mit Fristen | 35, 08, 47 (A-07, A-08) | 2 → 7 |
| [N-05](../neuheiten/N-05-herstellerpflichten-kmu.md) | **Herstellerpflichten-Werkbank für Kleinstunternehmen** | CRA, Verpackungsverordnung, KI-Verordnung, Produktsicherheit als laufende Abläufe im Shop statt als Papier | 44, 45, 46 | 2 → 6 |
| [N-06](../neuheiten/N-06-simulatoren-bank-paket.md) | **Realistische Simulatoren für EBICS-Bank und Paketdienst mit gesteuerter Uhr** | Zahlungs- und Versandfehler gefahrlos testen, Fristen von Wochen in Sekunden | 31, ShopTest | 4 → 7 |
| [N-07](../neuheiten/N-07-rueckfall-vertrag.md) | **Rückfall-Vertrag für Geschäftsabläufe** | Jeder Ablauf hat Abbruch, Zeitüberschreitung, Fehler und Abschluss vorab festgelegt, prüfbar und getestet | 47, 40 | 2 → 7 |
| [N-08](../neuheiten/N-08-lokale-ki-gepruefte-werkzeuge.md) | **Lokale, optionale KI mit geprüften Werkzeugen** | KI hilft beim Verkauf, ohne Kundendaten abzugeben, ohne Preise zu erfinden und ohne selbst zu handeln | 34, 04 | 3 → 6 |

### Wie man einen Antrag zusammenstellt

| Förderziel (Beispiele) | passende Dokumente | dazu aus dem Plan |
|---|---|---|
| Quelloffene Infrastruktur, Vertrauen, Sicherheit (z. B. NLnet NGI Zero [T-36]) | N-02, N-06, N-07 | Kap. 06, 40, 41, 46 |
| Digitalisierung von Kleinstunternehmen, E-Commerce | N-01, N-04, N-03 | Kap. 00, 35, 42, 47 |
| Cybersicherheit und Regelkonformität (CRA, NIS-2) | N-05, N-02 | Kap. 44, 46 |
| Kreislaufwirtschaft, Verpackung | N-05 | Kap. 45 |
| Vertrauenswürdige KI | N-08 | Kap. 34, 44 (Abschnitt 8) |

Für jeden Antrag empfohlen: das jeweilige N-Dokument, die [Übersicht (Kap. 00)](../docs/00-uebersicht.md), das [Quellenverzeichnis](../quellen/README.md) und, wenn Gutachter das Ganze sehen wollen, das [Gesamtdokument](../gesamt/shopplan-gesamt.md). Für Leser ohne Fachwissen gibt es die Buchfassung [„Einfach erklärt“](../buch/README.md).

### Aufbau jedes Neuheiten-Dokuments

1. **Kurzfassung** (fünf Sätze, auch für Nicht-Fachleute)
2. **Problem** (wer hat es, wie oft, was kostet es)
3. **Stand der Technik** (was es gibt, mit Quellen; was fehlt)
4. **Lösung** (wie es funktioniert, Schritt für Schritt)
5. **Was daran neu ist** (in nummerierten Punkten, einzeln prüfbar)
6. **Nutzen** (für PPC, für andere Kleinstunternehmen, für Kunden, für Europa)
7. **Reifegrad und Arbeitspakete** (TRL heute und Ziel, Modulwochen, Abnahmekriterien)
8. **Risiken und Grenzen**
9. **Offenheit** (Lizenz, Wiederverwendbarkeit, Schnittstellen)
10. **Verweise** (Kapitel des Plans, Quellen)

## N-01 Gebundene Kasse mit Prüfkette und Änderungsdialog

Teil des Förder-Baukastens ([Übersicht](../neuheiten/README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 47, Abschnitt 6](../docs/47-ablaeufe-rueckfaelle.md).

### 1. Kurzfassung

In einem Online-Shop vergehen zwischen dem Anzeigen der Kasse und dem Klick auf „Zahlungspflichtig bestellen“ oft Minuten, manchmal Stunden. In dieser Zeit ändern sich Preise, Lagerbestände, Aktionen, Budgets und Freigabegrenzen. Die **gebundene Kasse** bindet jede Bestellung an genau die Fassung, die der Kunde gesehen hat (den **Kassenstand** mit Prüfsumme), prüft beim Klick alle Regeln in einer festen **Prüfkette** neu und zeigt jede Abweichung samt allen **Folgen** verständlich an. Der Kunde entscheidet je Position: annehmen, löschen, in eine Bestellliste verschieben, Menge ändern, alles löschen oder ein Angebot anfordern. Danach wird die ganze Kette neu gerechnet, bis nichts mehr offen ist.

### 2. Problem

- **Kleinhändler mit Distributor-Ware** haben viele Preisänderungen: PPC rechnet mit bis zu 10 Preisänderungen je Artikel und Tag ([Kap. 07](../docs/07-import-preis.md)). Bei 1.000 Artikeln sind das bis zu 10.000 Änderungen täglich.
- **Folgeeffekte sind unsichtbar:** Ein *gesunkener* Preis kann den Warenwert unter eine Versandgrenze drücken und den Gesamtbetrag *erhöhen* (bei PPC: unter 100 € Paket statt freier Zustellung). Ein gestiegener Preis kann ein Firmenbudget sprengen und eine Freigabe auslösen.
- **Recht:** Verbraucher müssen unmittelbar vor der Bestellung den Gesamtpreis mit allen Kosten sehen, und der Bestellknopf muss auf die Zahlungspflicht hinweisen (Art. 8 Abs. 2 [EU-VRRL], § 8 [AT-FAGG]). Eine Bestellung zu einem anderen als dem angezeigten Preis ist ein Streitfall.
- **Gleichzeitigkeit:** Zwei Mitarbeiter einer Firma bestellen gleichzeitig gegen dasselbe Monatsbudget; zwei Browserfenster bestellen denselben Warenkorb.

### 3. Stand der Technik

- Verbreitete quelloffene Shopsysteme rechnen den Warenkorb bei jeder Änderung neu. Shopware 6 liefert dabei Probleme als Liste `errors` zusammen mit dem neu berechneten Warenkorb zurück, z. B. für Lagergrenzen oder ungültige Aktionscodes [T-31], [T-32]. Die Hinweise werden einzeln angezeigt; eine Darstellung der **Folgekette** (Preis → Versandart → Kosten → Budget → Freigabe) ist dort nicht beschrieben.
- Zahlungsanbieter begrenzen nur die Lebensdauer der Zahlungsseite (Stripe: 30 Minuten bis 24 Stunden [T-14]); was der Shop davor anzeigt, bleibt Sache des Shops.
- Datenbanken bieten Zeilensperren für gleichzeitige Zugriffe [T-12]; das ist Handwerkszeug, keine fertige Kassenlogik.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Shopsysteme mit an den angezeigten Stand gebundener Bestellung, Prüfsumme, vollständiger Neuprüfung inklusive B2B-Budgets und Lieferanten-Bestellgrenze und Kundendialog je Position mit „in Bestellliste verschieben“) ist uns **keine** quelloffene Umsetzung bekannt, die diese Teile zusammenführt.

### 4. Lösung

1. **Kassenstand:** Jede angezeigte Kasse ist eine nummerierte Fassung mit Prüfsumme über alle Zeilen, Kosten, Steuern, Rabatte und Prüfergebnisse. Sie gilt 30 Minuten.
2. **Prüfkette K-01 bis K-20** in fester Reihenfolge: Konto, Artikel, Preis, Angebotspreis, Menge, Staffel, Verfügbarkeit, Pflicht-Zusatzleistung, Aktionscode, Gutschein, Mindestdeckungsbeitrag, Zustellstaffel, Zustellgebiet, Lieferkosten, Termin, Steuer, Zahlart, Firmenbudget, Lieferanten-Bestellgrenze, Pflichtinformationen. Jeder Schritt liefert *in Ordnung*, *Hinweis*, *Bestätigung nötig*, *Hindernis* oder *Umleitung (Freigabe)*.
3. **Regel „jede Zeile zählt“:** Steigt irgendeine Kostenzeile oder der Gesamtbetrag, braucht es eine Bestätigung, auch wenn der Auslöser eine Preissenkung war.
4. **Änderungsdialog:** alter und neuer Wert, Unterschied, Grund, Folgen in Klartext; Möglichkeiten je Position und für alles.
5. **Ganze Kette neu** nach jeder Entscheidung; ein Kreislauf ist ausgeschlossen, weil die Kette nur vorwärts rechnet.
6. **Bestellen in einer Transaktion:** Kette neu mit Zeilensperren auf Budget, Grenze, Gutscheine, Bestand; Prüfsumme vergleichen; nur bei Gleichheit entsteht die Bestellung mit Reservierungen (jede mit Ablaufzeit) und Journal-Ereignis. Die Zahlungsseite entsteht erst danach.
7. **Abbruch und Zeit:** Abbruch hinterlässt nichts; abgelaufene Kassenstände werden neu berechnet; Doppelklick und zweites Fenster erzeugen keine zweite Bestellung.

Grafiken: [Kasse](../diagramme/13_kasse_ablauf.png), [Preisänderung](../diagramme/14_kasse_preisaenderung.png).

### 5. Was daran neu ist

1. Bindung der Bestellung an eine **Prüfsumme des angezeigten Kassenstands** statt an den Warenkorb.
2. **Folgekette** als Teil der Anzeige: der Kunde sieht nicht nur „Preis geändert“, sondern was dadurch mit Versand, Steuer, Budget und Freigabe passiert.
3. Regel **„jede Zeile zählt“** statt „Preis gesunken = gut“.
4. **„In Bestellliste verschieben“** als gleichwertige Antwort auf eine Preisänderung (Kauf aufschieben, ohne den Bedarf zu verlieren).
5. **B2B-Budgets und Lieferanten-Bestellgrenze in derselben Prüfkette** wie Verbraucherpflichten, mit Zeilensperren gegen Doppelverbrauch.

### 6. Nutzen

- **Kunden:** keine Überraschungen, weniger Abbrüche aus Misstrauen, klare Entscheidungen.
- **Händler:** keine Streitfälle über Preise, weniger Stornos, keine Verluste durch veraltete Preise.
- **Andere Kleinstunternehmen:** die Prüfkette ist als Bibliothek wiederverwendbar; die Regeln sind Daten, nicht fest verdrahtet.
- **Europa:** praktische Umsetzung der Verbraucherinformation nach [EU-VRRL] und der Preisangaben nach [EU-OMNIBUS] (niedrigster Preis der letzten 30 Tage bei Ermäßigungen, [AT-PRAG] § 9a).

### 7. Reifegrad und Arbeitspakete

TRL heute **2** (Konzept beschrieben), Ziel **7** (im Echtbetrieb bei PPC erprobt) [T-30].

| Arbeitspaket | Aufwand (Schätzung) | Abnahme |
|---|---|---|
| Kassenstand, Prüfsumme, Bestellen in einer Transaktion | 1 Woche (in Woche 9 des Plans) | RF-06, RF-17 |
| Prüfkette K-01 bis K-20 als Regelbibliothek | 1,5 Wochen | Szenarien VK, RF-01 bis RF-05 |
| Änderungsdialog und Bestellliste | 0,5 Wochen | RF-01 bis RF-04, Barrierefreiheit |
| Fristenlauf und Reservierungen | 0,5 Wochen | RF-07 |

### 8. Risiken und Grenzen

- Mehr Hinweise können Kunden auch nerven; deshalb unterscheidet die Kette streng zwischen Hinweis und Bestätigung.
- Die Neuprüfung kostet Rechenzeit; bei 100 Bestellungen am Tag (Mengengerüst, [Kap. 01](../docs/01-anforderungen.md)) ist das unkritisch, für große Shops wäre ein Leistungstest nötig.

### 9. Offenheit

Apache-2.0. Regelbibliothek in Rust ohne Abhängigkeit von PPC-Daten; Schnittstelle: Warenkorb rein, Kassenstand mit Ergebnissen raus.

### 10. Verweise

Kapitel [42](../docs/42-geschaeftsregeln-ablaeufe.md), [47](../docs/47-ablaeufe-rueckfaelle.md), [08](../docs/08-zahlung.md), [09](../docs/09-lieferung.md), [35](../docs/35-verkauf-firmenfunktionen.md). Quellen: [EU-VRRL], [AT-FAGG], [EU-OMNIBUS], [AT-PRAG], [T-12], [T-14], [T-31], [T-32] im [Quellenverzeichnis](../quellen/README.md).

## N-02 Geschäftsjournal in derselben Transaktion mit hybriden Post-Quanten-Siegeln

Teil des Förder-Baukastens ([Übersicht](../neuheiten/README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 06](../docs/06-journal.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md).

### 1. Kurzfassung

Jeder Geschäftsvorfall eines Kleinunternehmens (Wareneingang, Verkauf, Rechnung, Zahlung, Rückgabe) wird **in derselben Datenbank-Transaktion** wie der Vorgang selbst in ein unveränderliches Journal geschrieben. Die Einträge sind mit SHA-256 verkettet, täglich in einem Merkle-Baum zusammengefasst und mit **zwei Unterschriften** gesiegelt: einer klassischen (Ed25519) und einer, die auch gegen künftige Quantenrechner standhält (ML-DSA-65 nach FIPS 204). Kunden, Steuerprüfer und Gutachter können mit einem quelloffenen Prüfprogramm **lokal** nachprüfen, dass ein Beleg zum veröffentlichten Tagesstand gehört, ohne andere Daten zu sehen.

### 2. Problem

- Buchhaltung und Abgabenordnung verlangen, dass Aufzeichnungen nicht so verändert werden, dass der ursprüngliche Inhalt nicht mehr feststellbar ist (§ 131 [AT-BAO], § 190 [AT-UGB]). Kleinunternehmen erfüllen das meist nur durch das Vertrauen in eine Software eines Anbieters.
- Zwei Speicherorte (Geschäftsdaten hier, Protokoll dort) erzeugen Zwischenzustände: Vorgang gespeichert, Protokoll fehlt – oder umgekehrt.
- Signaturen, die heute geleistet werden, müssen Belege **7 bis 10 Jahre** tragen (Aufbewahrung, OSS 10 Jahre, [Kap. 39](../docs/39-datenklassen-loeschung.md)). NIST hat 2024 die ersten Post-Quanten-Standards veröffentlicht [T-01], [T-02], [T-03], weil klassische Verfahren langfristig gefährdet sind.

### 3. Stand der Technik

- **Manipulationsevidente Datenbanken** gibt es quelloffen, z. B. immudb (Apache-2.0) [T-33]. Sie sind ein **eigenes** System neben der Geschäftsdatenbank, also wieder zwei Speicherorte.
- **Transparenz-Logs** mit Merkle-Bäumen sind seit Certificate Transparency bewährt [T-13], [T-38].
- **PostgreSQL** bietet geschützte Funktionen mit Rechtetrennung (`SECURITY DEFINER`) [T-11].
- **Post-Quanten-Signaturen** sind standardisiert (ML-DSA, FIPS 204 [T-02]); ihr Einsatz in Belegen kleiner Unternehmen ist uns nicht bekannt.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Shop- oder Warenwirtschaftssysteme mit Journal in derselben Transaktion, Hash-Kette, täglichem Merkle-Siegel, hybrider Ed25519/ML-DSA-Signatur und lokalem Prüfprogramm für Kunden) ist uns **keine** Umsetzung bekannt, die diese Teile verbindet.

### 4. Lösung

1. `journal.buchen(antrag)` ist die einzige Schreibstelle, Eigentum der Rolle `ppc_ledger`; die Anwendung darf nur aufrufen, nicht ändern oder löschen.
2. Gleiche Transaktion: scheitert das Journal, scheitert der Vorgang. Es gibt keinen Postausgang und keine Zwischenzustände.
3. **Hash-Vertrag** Version 1: genau festgelegte Bytefolge mit Domänentrenner, Nutzdaten kanonisch nach RFC 8785 [T-39], Beträge als ganze Cent, keine Personendaten im Klartext; Testvektoren im Repository.
4. **Tagessiegel:** Merkle-Wurzel über alle Belege des Tages, signiert mit Ed25519 [T-05] **und** ML-DSA-65 [T-02], abgelegt in einem WORM-Speicher mit Objektsperre und öffentlich gemacht.
5. **Prüfpaket** zu jedem Beleg: Original, getrenntes signiertes Manifest mit Merkle-Beweis, Schlüsselhistorie, Prüfprogramm `ppc-pruefen` (Programm und Browser-Version, die lokal rechnet).
6. Vorwärtsverträglichkeit: unbekannte neuere Ereignisse werden mitgeprüft, nie verworfen; Rückfall auf ältere Programmversionen ohne Bruch der Kette.

Grafik: [Schutz des Journals](../diagramme/06_journal_integritaet.png).

### 5. Was daran neu ist

1. Unveränderlichkeit **in** der Geschäftsdatenbank und **in derselben Transaktion**, ohne zweites System.
2. **Hybride Siegel** (klassisch + Post-Quanten) für kaufmännische Belege eines Kleinstunternehmens.
3. **Merkle-Beweis je Beleg** für Kunden: Nachprüfbarkeit ohne Offenlegung fremder Daten.
4. Ein **veröffentlichter Hash-Vertrag** mit Testvektoren, damit Dritte eigene Prüfprogramme schreiben können.

### 6. Nutzen

- **Steuerprüfung und Gericht:** nachprüfbare Unveränderlichkeit statt Vertrauen.
- **Kunden:** prüfbare Rechnungen und Berichte.
- **Andere Kleinstunternehmen:** übertragbar auf jede PostgreSQL-Anwendung; das Muster braucht keine Spezialdatenbank.
- **Europa:** praktische Erprobung von Post-Quanten-Signaturen im Alltag kleiner Firmen.

### 7. Reifegrad und Arbeitspakete

TRL heute **3** (Vertrag, Datenmodell, Testvektoren festgelegt), Ziel **7** [T-30].

| Arbeitspaket | Aufwand | Abnahme |
|---|---|---|
| `journal.buchen()`, Rollen, Hash-Vertrag, Testvektoren | Woche 2 des Plans | JOU-Szenarien, Testvektoren in drei Programmen gleich |
| ppc-signer (Ed25519 + ML-DSA-65), Tagessiegel, WORM | Woche 2 | Siegel prüfbar mit unabhängiger Bibliothek |
| Merkle-Beweise und `ppc-pruefen` (Programm + Browser) | 1 Woche | Kunde prüft eine Rechnung offline |

### 8. Risiken und Grenzen

- Das Journal beweist **Unverändertheit**, nicht **Richtigkeit** der Eingabe.
- Bibliotheken für ML-DSA sind jung; Auswahl und Prüfung in Woche 2; Schlüsselwechsel ist im Vertrag vorgesehen (Schlüsselhistorie).
- Ein qualifizierter Zeitstempel (O-21) ist zusätzlich geplant und kostet laufend.

### 9. Offenheit

Apache-2.0; Hash-Vertrag und Testvektoren CC0. `ppc-pruefen` ist bewusst ohne Abhängigkeit vom Shop nutzbar.

### 10. Verweise

Kapitel [06](../docs/06-journal.md), [40](../docs/40-ausfallmodell-integritaet.md), [14](../docs/14-sicherheit-pqc.md), [41](../docs/41-architektur-sicherheit-pruefung.md). Quellen: [AT-BAO], [AT-UGB], [T-01], [T-02], [T-03], [T-05], [T-11], [T-13], [T-33], [T-38], [T-39].

## N-03 Übergabe mit QR-Code ohne Personendaten und Passkey-Bestätigung im Browser

Teil des Förder-Baukastens ([Übersicht](../neuheiten/README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 09](../docs/09-lieferung.md), [Kap. 41](../docs/41-architektur-sicherheit-pruefung.md).

### 1. Kurzfassung

Kleine Händler mit eigener Zustellung brauchen einen Übergabenachweis, haben aber keine eigene Zusteller-App und keine Scanner. PPC klebt auf jedes Paket einen QR-Code, der **nur eine zufällige, widerrufbare Adresse** enthält, keine Namen, keine Adresse, keinen Inhalt. Wer ihn mit einer normalen Handy-Kamera scannt, sieht ohne Anmeldung nichts Persönliches. Der **Zusteller** sieht nach Anmeldung mit seinem **Passkey** die Übergabe; der **Empfänger** kann denselben Code selbst scannen und den Empfang mit **seinem** Passkey bestätigen. Jede Bestätigung ist eine kryptografische Unterschrift über die angezeigten Daten und landet im unveränderlichen Journal (N-02).

### 2. Problem

- Klassische Zustellnachweise sind Unterschriften auf Papier oder auf dem Gerät eines Paketdienstes; kleine Händler haben beides nicht.
- QR-Codes und Etiketten mit Personendaten sind ein Datenschutzproblem ([EU-DSGVO] Art. 5 und 25: Datenminimierung, Datenschutz durch Technikgestaltung).
- Apps für Zusteller kosten Entwicklung für zwei Plattformen und Freigaben in App-Stores.

### 3. Stand der Technik

- **Passkeys** (WebAuthn [T-06]) sind in allen gängigen Browsern verfügbar und erzeugen eine Signatur über eine vom Server vorgegebene Herausforderung.
- Paketdienste bieten Empfangsnachweise in ihren eigenen Apps und Geräten; diese sind nicht quelloffen und nicht für eigene Zustellung kleiner Händler nutzbar.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Lösungen für Zustellnachweise ohne App, mit datenfreiem QR-Code, Passkey-Bestätigung durch Zusteller **oder** Empfänger und Eintrag in ein Hash-Journal) ist uns **keine** solche Lösung bekannt.

### 4. Lösung

1. **Etikett:** QR mit `konto.ppcshop.online/p/<zufällige ID>`; Name und Adresse stehen nur gedruckt auf dem Versandetikett.
2. **Drei Sichten** je nach Berechtigung: unbekannt (nur PPC-Kontakt), Zusteller (Übergabe), Empfänger (Empfang, Rückgabe).
3. **Bestätigung** über WebAuthn: die Herausforderung enthält den Hash der angezeigten Daten (Positionen, Seriennummern, Zeit); Speicherung mit Zusteller-ID, Standort und Zeitpunkt; Journal-Ereignis UEBERGABE.
4. **Einmaliger Übergabecode** zusätzlich, ID widerrufbar.
5. **Ohne lesbaren Code:** derselbe Ablauf im Kundenkonto.
6. **Rückgabe** mit demselben Code (Empfänger scannt das Etikett am zurückgehenden Paket).

### 5. Was daran neu ist

1. **Datenfreier** Code am Paket, dessen Bedeutung erst durch die Anmeldung entsteht.
2. **Wahlweise Zusteller oder Empfänger** bestätigen mit eigenem Passkey; kein Gerät des Zustellers nötig.
3. Übergabe-Signatur **über den Hash der angezeigten Daten** und Eintrag ins Hash-Journal.
4. Alles im **Browser**, keine App, keine eigene Zertifizierungsstelle.

### 6. Nutzen

Weniger Streit über Zustellungen, kein Datenleck am Paket, keine App-Kosten. Übertragbar auf Handwerker, Apotheken-Botendienste, Vereine und jede Organisation, die Ware übergibt.

### 7. Reifegrad und Arbeitspakete

TRL heute **2**, Ziel **7** [T-30].

| Arbeitspaket | Aufwand | Abnahme |
|---|---|---|
| Paketseite, QR-Etikett, Signierseite | Woche 10 des Plans | ZUS-Szenarien |
| Zustellseite mit Passkey, Standort, Wake Lock | Woche 17 | Zustellung in echter Tour |

### 8. Risiken und Grenzen

Passkeys auf fremden Handys (Empfänger ohne Konto) sind nicht möglich; dann Unterschrift am Gerät des Zustellers. Standortdaten von Mitarbeitern brauchen Betriebsvereinbarung bzw. Zustimmung ([AT-ARBVG] §§ 96, 96a; [AT-AVRAG] § 10).

### 9. Offenheit

Apache-2.0; die Seiten nutzen nur offene Webstandards.

### 10. Verweise

Kapitel [09](../docs/09-lieferung.md), [41](../docs/41-architektur-sicherheit-pruefung.md), [47](../docs/47-ablaeufe-rueckfaelle.md) (A-15, A-16). Quellen: [EU-DSGVO], [AT-ARBVG], [AT-AVRAG], [T-06].

## N-04 Zweistufige B2B-Freigabe: Freigaberecht je Account und kumulierte Lieferanten-Bestellgrenze

Teil des Förder-Baukastens ([Übersicht](../neuheiten/README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 35](../docs/35-verkauf-firmenfunktionen.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-07, A-08).

### 1. Kurzfassung

90 % der Kunden von PPC sind Firmen. In Firmen bestellt oft jemand anderer als der, der entscheidet. PPCShop verbindet **zwei unabhängige Freigaben** in einem Ablauf: Die **Firma** legt fest, welche Accounts Bestellungen über einem Budget freigeben dürfen (Freigaberecht je Account, für alle sichtbar), und der **Händler** begrenzt sein eigenes Risiko mit einer **kumulierten Bestellgrenze** über offene Bestellungen, offene Rechnungen und den neuen Warenkorb. Zuerst entscheidet die Firma, dann der Händler. Preise und Bestände während der Wartezeit sind geregelt, Fristen ebenso.

### 2. Problem

- Budgets und Freigaben sind in Kleinbetrieben ohne Einkaufsabteilung meist informell (Zuruf, Mail) und nicht nachvollziehbar.
- Kleine Händler liefern auf Rechnung und tragen ein Ausfallrisiko, ohne Kreditversicherung.
- Wer freigeben darf, ist oft unklar („Darf der Admin das?“).

### 3. Stand der Technik

Große B2B-Plattformen und Einkaufssysteme kennen Freigabe-Workflows, oft über Punchout-Kataloge (OCI, cXML; bei PPC als spätere Erweiterung X-10 vorgesehen). Quelloffene Shops bieten B2B-Funktionen meist als kostenpflichtige Erweiterungen. **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Shops mit Freigaberecht als sichtbarem Merkmal je Account, Gleichstellung von Kunden-Admin und Händler-Admin bei der Freigabe, Reihenfolge Firmenfreigabe vor Händlerfreigabe und kumulierter Grenze über Bestellungen und offene Posten) ist uns **keine** Umsetzung bekannt, die das in einem Ablauf mit Fristen und Preisschutz verbindet.

### 4. Lösung

1. **Budgets:** 0, je Mitarbeiter und Monat, je Firma und Monat.
2. **Freigaberecht** als Merkmal am Account, beim Kunden hinterlegt und auf der Seite „Freigaben“ für alle Benutzer der Firma sichtbar; Änderungen sind Journal-Ereignisse mit Mail an den Inhaber.
3. **Gleichgestellt:** Entscheider, Kunden-Admin und PPC-Admin (nach persönlicher Vereinbarung, mit AGB-Klausel). Erste Entscheidung gilt; Selbstfreigabe gesperrt.
4. **Kumulierte Lieferanten-Grenze** (Standard 1.000 €) über offene Bestellungen + offene Forderungen + Warenkorb.
5. **Reihenfolge:** Firmenfreigabe zuerst, dann Händlerfreigabe; Neuberechnung der Grenze beim Öffnen (automatische Freigabe, wenn inzwischen bezahlt wurde).
6. **Preis festgeschrieben:** Mit dem Bestellbutton ist der Preis fest und ändert sich bis zur Freigabe nicht mehr; das Einkaufsrisiko trägt der Händler.
7. **Fristen:** Erinnerung nach 2 Werktagen, Verfall nach 14 Tagen; Händler 2 Werktage.
8. **Sofortannahme** für vertrauenswürdige Kunden: normale Kasse mit allen Bestätigungen, danach sofortige automatische Annahme auf Rechnung oder SEPA-Einzug, ohne Händlerfreigabe.

Grafik: [Freigaben](../diagramme/18_freigaben.png).

### 5. Was daran neu ist

1. Freigaberecht als **sichtbares Merkmal** statt versteckter Rolle.
2. **Händler-Admin als gleichgestellter Freigeber** im Auftrag des Kunden, mit Nachweis.
3. **Zwei Risikosichten in Reihenfolge**, damit der Händler nichts prüft, was die Firma ablehnt.
4. **Festgeschriebener Preis während der Wartezeit** und **Sofortannahme** als dritter Weg neben den beiden Freigaben.

### 6. Nutzen

Firmenkunden behalten Kontrolle ohne Einkaufssoftware; der Händler senkt Zahlungsausfälle; alles ist nachweisbar. Übertragbar auf jeden B2B-Shop kleiner Händler.

### 7. Reifegrad und Arbeitspakete

TRL heute **2**, Ziel **7** [T-30]. Umsetzung in Woche 8 (Konto), 9 (Kasse) und 19 (Firmen) des Plans; Abnahme VK-22 bis VK-28, RF-05, RF-10 bis RF-12.

### 8. Risiken und Grenzen

Die PPC-Admin-Freigabe braucht eine saubere vertragliche Grundlage (R-03, [Kap. 24](../docs/24-rechtstexte.md)); die kumulierte Grenze ist keine Bonitätsprüfung.

### 9. Offenheit

Apache-2.0; das Freigabemodell ist als Datenmodell und Zustandsautomat beschrieben und übertragbar.

### 10. Verweise

Kapitel [08](../docs/08-zahlung.md), [20](../docs/20-kundenkonto.md), [35](../docs/35-verkauf-firmenfunktionen.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md), [47](../docs/47-ablaeufe-rueckfaelle.md).

## N-05 Herstellerpflichten-Werkbank für Kleinstunternehmen

Teil des Förder-Baukastens ([Übersicht](../neuheiten/README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 44](../docs/44-herstellerpflichten-konformitaet.md), [45](../docs/45-ppwr-verpackung.md), [46](../docs/46-lieferkette-sicherheitsnachweise.md).

### 1. Kurzfassung

Wer in der EU Geräte zusammenbaut, Software ausliefert oder Waren verpackt versendet, ist **Hersteller** mit vielen Pflichten: Cyberresilienz-Verordnung [EU-CRA], Verpackungsverordnung [EU-PPWR], Produktsicherheit [EU-GPSR], Elektro- und Batterierecht [EU-BATTERIEN], KI-Verordnung [EU-KI] und weitere. Große Firmen haben dafür Abteilungen, Kleinstunternehmen haben einen Ordner. PPCShop baut diese Pflichten als **laufende Abläufe** in den Shop ein: Herstellerakte je Modell, Serienprüfung beim Bau, Pflichtangaben im Katalog, Rückruf-Assistent, eingebettete Stücklisten (SBOM), Schwachstellen- und Vorfallablauf mit Meldefristen, Verpackungsdaten am Packplatz und ein gemeinsamer Pflichtenkalender.

### 2. Problem

- PPC hat am 8.12.2026 entschieden, **alle** bekannten und künftigen EU-Regeln einzubauen, auch wo für kleine Firmen Erleichterungen gelten ([Kap. 44](../docs/44-herstellerpflichten-konformitaet.md)).
- Fristen sind kurz: Eine aktiv ausgenutzte Schwachstelle in einem Produkt mit digitalen Elementen ist binnen **24 Stunden** frühzuwarnen (Art. 14 [EU-CRA], anwendbar ab 11.9.2026; [recht/README.md](../recht/README.md)).
- Die Pflichten überschneiden sich (Seriennummer, Lieferant, Verpackung, Software-Version) und liegen in verschiedenen Systemen.

### 3. Stand der Technik

- Für Stücklisten und Schwachstellen gibt es offene Standards und Werkzeuge: CycloneDX [T-21], OpenVEX [T-22], SLSA [T-23], Reproducible Builds [T-24].
- Für Verpackungs- und Elektromeldungen gibt es Behördenportale und kommerzielle Dienstleister.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Software, die Herstellerpflichten aus CRA, PPWR, GPSR, Batterie- und Elektrorecht und KI-Verordnung als Abläufe eines Shops bzw. einer Warenwirtschaft für Kleinstunternehmen zusammenführt) ist uns **keine** solche Software bekannt; es gibt Einzelwerkzeuge.

### 4. Lösung

| Baustein | Was er tut | Kapitel |
|---|---|---|
| Herstellerakte | je Modell: Rolle, Rechtsakte, technische Unterlagen, Konformitätserklärung, Aufbewahrung 10 Jahre | 44 §5 |
| Abläufe H-01 bis H-14 | Modellfreigabe, Bau mit Serienprüfung, Marktbeobachtung, Rückruf, Lieferantenprüfung, Registrierungen, Mengenmeldungen, Regelungsradar, Support-Ende, KI-Einsatz | 44 §6, §8 |
| Lieferkette | eingebettete SBOM, CycloneDX, OpenVEX, signierte und reproduzierbare Builds, Sicherheitsakte je Release, Update-Nachweise | 46 |
| Schwachstellen SW-01 bis SW-08, Vorfälle VF | mit Fristen 24 h / 72 h / Abschluss, koordinierter Offenlegung | 46 §7, §8 |
| Verpackung P-xx | Packplatz mit Kartonvorschlag und Leerraum, Mehrweg, Mengenmeldung | 45 |
| Pflichtenkalender | alle Fristen aus allen Kapiteln an einem Ort, als Aufgaben in der Admin-App | 46 §9 |
| Wirkung auf den Verkauf | Rückruf sperrt Artikel sofort in allen offenen Kassen (K-02) | 47 §19 |

### 5. Was daran neu ist

1. **Ein Datenmodell** für alle Herstellerpflichten, verbunden mit Seriennummern aus dem unveränderlichen Journal (N-02).
2. Pflichten als **Abläufe mit Fristen und Rückfällen**, nicht als Checklisten.
3. **Wirkung bis in die Kasse**: Sicherheitsereignisse sperren Verkauf sofort.
4. Zuschnitt auf **Kleinstunternehmen** (ein bis wenige Personen).

### 6. Nutzen

Senkt die Hürde für kleine europäische Hersteller und Händler, regelkonform zu bleiben; stärkt die Ziele von [EU-CRA] und [EU-PPWR] gerade dort, wo Ressourcen fehlen.

### 7. Reifegrad und Arbeitspakete

TRL heute **2**, Ziel **6** (Pilotbetrieb bei PPC) [T-30]. Modulwochen H1 und H2 des Plans, Abnahme HER-, PPW- und LKS-Szenarien in [tests/szenarien.md](../tests/szenarien.md).

### 8. Risiken und Grenzen

Rechtsänderungen (z. B. Omnibus-Verfahren) verändern Pflichten laufend; deshalb der vierteljährliche Regelungsradar H-08. Die Werkbank ersetzt keine Rechtsberatung.

### 9. Offenheit

Apache-2.0; Pflichtenregister als maschinenlesbare Tabelle ([recht/quellen.tsv](../recht/quellen.tsv)), CC0.

### 10. Verweise

Kapitel [44](../docs/44-herstellerpflichten-konformitaet.md), [45](../docs/45-ppwr-verpackung.md), [46](../docs/46-lieferkette-sicherheitsnachweise.md). Quellen: [EU-CRA], [EU-PPWR], [EU-GPSR], [EU-BATTERIEN], [EU-KI], [T-21] bis [T-24].

## N-06 Realistische Simulatoren für EBICS-Bank und Paketdienst mit gesteuerter Uhr

Teil des Förder-Baukastens ([Übersicht](../neuheiten/README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 31](../docs/31-schnittstellentests-risiko.md); Code im Repository ShopTest [E-02].

### 1. Kurzfassung

Zahlungen und Versand sind die Stellen, an denen ein Shop Geld verliert, wenn etwas schiefgeht. Testen ist schwer: Banken bieten selten Testzugänge, Paketdienste nur eingeschränkte. ShopTest enthält zwei quelloffene Simulatoren in Rust: eine **virtuelle EBICS-Bank** (Kontoauszüge camt, Lastschriften und Überweisungen pain, Rückgabecodes wie im Standard, doppelte Einreichung, Rücklastschriften) und einen **virtuellen Paketdienst** (Anmeldung mit OAuth, Sendungen mit Idempotenzschlüssel, Etiketten, Statusmeldungen per Webhook, Retouren, Abrechnung, Störungen). Beide haben eine **Steuer-Schnittstelle**, mit der Tests Fehler einschalten und die **Uhr vorstellen** – Fristen von Wochen laufen in Sekunden ab.

### 2. Problem

Rückfälle (Kap. 47) wie „Webhook kommt nie“, „Bank lehnt Datei ab“, „Paketdienst antwortet nicht beim Anlegen“ lassen sich gegen echte Partner kaum gezielt erzeugen. Ohne Tests bleiben sie Papier.

### 3. Stand der Technik

- EBICS ist ein Standard für die Datenübertragung zwischen Firmen und Banken, verbreitet unter anderem in Deutschland, Frankreich, der Schweiz und Österreich [T-17], mit Nachrichten nach ISO 20022 [T-18].
- GNU Taler entwickelt LibEuFin mit `libeufin-bank`, `libeufin-nexus` (EBICS-Client) und `libeufin-ebisync` [T-34], [T-35].
- Für Paketdienste gibt es Sandboxes der jeweiligen Anbieter, nicht als offene, steuerbare Simulatoren.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene, steuerbare Simulatoren einer EBICS-Bankgegenstelle und eines Paketdienstes mit Fehlereinspielung und gesteuerter Uhr für Shop-Tests) ist uns keine Kombination dieser Art bekannt.

### 4. Lösung

- `sim/kern`: gemeinsame Uhr, Fehlerprofile, Steuer-API.
- `sim/ebics`: Bank mit Konten, camt.053/054, pain.001/008, pain.002, Rückgabecodes laut Standard, doppelte MsgId technisch angenommen und fachlich abgewiesen (DU01).
- `sim/paket`: OAuth-Token, Bearer-Prüfung, 503-Störungen, Ratenbegrenzung mit Retry-After, Sendungen mit Idempotency-Key (409 bei anderem Inhalt), Etikett als PDF, Tagesabschluss, Statusfolgen mit doppelten und vertauschten Webhooks, Retouren, Paketshops, Abrechnung.
- 42 automatische Tests grün (SIM-01 bis SIM-16), Stand 8.12.2026.

### 5. Was daran neu ist

1. **Fehler als Funktion**: jede dokumentierte Störung ist per Steuer-API gezielt auslösbar.
2. **Gesteuerte Uhr** über beide Simulatoren, damit Fristen (Vorkasse 3 Werktage, Mahnung 35 Tage) im Test ablaufen.
3. **Gleiche Rückgabecodes wie im Original**, damit der Shop-Code ohne Änderung gegen die echte Bank läuft.

### 6. Nutzen

Jeder kleine Händler, der EBICS oder einen Paketdienst anbindet, kann seine Rückfälle testen, bevor echtes Geld fließt. Grundlage für die Szenarien RF-01 bis RF-20.

### 7. Reifegrad und Arbeitspakete

TRL heute **4** (im Labor validiert, Tests grün), Ziel **7** nach Abgleich mit echter Bank und echtem Paketdienst (2027, O-14, O-15) [T-30].

### 8. Risiken und Grenzen

Ein Simulator ist nur so gut wie seine Vorlage; Abweichungen zum echten Partner werden im Abnahmetest (Teststufe T3) gesucht und nachgezogen. Kryptografie der EBICS-Schlüssel ist vereinfacht (README im Repository).

### 9. Offenheit

Apache-2.0, Repository ShopTest.

### 10. Verweise

Kapitel [31](../docs/31-schnittstellentests-risiko.md), [08](../docs/08-zahlung.md), [09](../docs/09-lieferung.md), [47](../docs/47-ablaeufe-rueckfaelle.md) §20. Quellen: [T-17], [T-18], [T-34], [T-35], [E-02].

## N-07 Rückfall-Vertrag für Geschäftsabläufe

Teil des Förder-Baukastens ([Übersicht](../neuheiten/README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md).

### 1. Kurzfassung

Software beschreibt meist den Weg, wenn alles klappt. Der **Rückfall-Vertrag** verlangt für **jeden** Geschäftsablauf vier vorab festgelegte Ausgänge: **Abbruch** durch den Kunden, **Zeitüberschreitung**, **Fehler** (fachlich, Partner, technisch) und **ordnungsgemäßer Abschluss**. Dazu kommen zehn Grundregeln (z. B. jeder Schritt wiederholbar, jede Reservierung mit Ablaufdatum, nie blind wiederholen, sondern beim Partner nachfragen) und je Rückfall ein automatischer Test. PPCShop beschreibt so 36 Abläufe von der Registrierung bis zum Monatsabschluss.

### 2. Problem

Unklare Zwischenzustände sind die häufigste Quelle für doppelte Zahlungen, verlorene Bestellungen und blockierte Ware. In kleinen Firmen fällt das erst auf, wenn ein Kunde anruft.

### 3. Stand der Technik

- Das Muster der **Ausgleichsschritte** („Sagas“) ist seit 1987 beschrieben [T-29].
- Zahlungsanbieter bieten **Idempotenzschlüssel** [T-16].
- Workflow-Engines (quelloffen und kommerziell) führen Abläufe aus, schreiben aber nicht vor, welche Rückfälle ein Ablauf haben **muss**.
- **Nach unserer Recherche vom 9.12.2026** ist uns keine quelloffene Shop-Software bekannt, deren Spezifikation für **jeden** Ablauf die vier Rückfallarten mit Fristen, Journal-Ereignissen und Testszenarien verbindlich festlegt.

### 4. Lösung

1. **Begriffe und vier Rückfallarten** (AB, ZU, FE, OK) für alle Abläufe gleich.
2. **Grundregeln G-01 bis G-10**: Idempotenz durch Eindeutigkeit in der Datenbank, Geschäftsdaten und Journal in einer Transaktion, äußere Wirkungen in drei Schritten (`beabsichtigt` → `bestätigt`/`abgelehnt`, sonst `unklar` und Abgleich), Ablaufdatum für jede Reservierung, Sichtbarkeit für den Kunden, Abbruch immer möglich, Verhalten bei Schreibstopp, Neuprüfung vor jedem verbindlichen Schritt, Mensch als letzte Instanz, Mitteilungen als eigener Ablauf.
3. **Zeitgrenzen-Tabelle** an einem Ort.
4. **Katalog A-01 bis A-36** mit Rückfall-Tabelle je Ablauf.
5. **Testszenarien RF-xx** gegen Simulatoren mit gesteuerter Uhr (N-06).

Grafiken: [Rückfall-Muster](../diagramme/15_rueckfall_muster.png), [Übersicht](../diagramme/12_ablaeufe_uebersicht.png).

### 5. Was daran neu ist

1. Rückfälle als **Pflichtteil** jeder Ablaufbeschreibung, nicht als Ausnahmebehandlung im Code.
2. **Einheitliche Sprache** für Kunden, Entwickler, Prüfer und Gutachter.
3. **Verknüpfung** von Ablauf, Frist, Journal-Ereignis, Kundenmitteilung und Test.

### 6. Nutzen

Weniger Fehler im Betrieb, prüfbare Qualität für Förderer und Prüfer, übertragbar als Vorlage auf jede Geschäftssoftware.

### 7. Reifegrad und Arbeitspakete

TRL heute **2** (Spezifikation vollständig), Ziel **7** [T-30]. Umsetzung verteilt über alle Modulwochen; Fristenlauf und Abgleichlauf in Woche 2 und 9.

### 8. Risiken und Grenzen

Ein Katalog muss gepflegt werden; deshalb gilt: Widerspricht ein Kapitel dem Katalog, ist das ein Fehler, der in der nächsten Fassung behoben wird.

### 9. Offenheit

Die Spezifikation (Kap. 47) steht unter CC0 und kann als Vorlage verwendet werden.

### 10. Verweise

Kapitel [47](../docs/47-ablaeufe-rueckfaelle.md), [40](../docs/40-ausfallmodell-integritaet.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md). Quellen: [T-16], [T-29].

## N-08 Lokale, optionale KI mit geprüften Werkzeugen

Teil des Förder-Baukastens ([Übersicht](../neuheiten/README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 34](../docs/34-ki-lokal.md), [Kap. 44, Abschnitt 8](../docs/44-herstellerpflichten-konformitaet.md).

### 1. Kurzfassung

PPCShop nutzt ein **lokal betriebenes** offenes Sprachmodell für Suche, Angebotstexte und Hilfen. Die KI ist **optional**: Fällt sie aus, läuft alles weiter. Sie **rechnet keine Preise**, **trifft keine Zusagen** und **handelt nicht selbst**: Preise, Bestände und Termine kommen aus der Geschäftslogik; jede Zahl im KI-Text wird nach dem Erzeugen gegen die übergebenen Daten geprüft, sonst gilt die Standardvorlage. Zugriff auf Shop-Daten erfolgt über das Model Context Protocol [T-25] mit Werkzeugen, die nur lesen oder Entwürfe anlegen. Kunden erfahren immer, wenn sie mit einer KI sprechen (Art. 50 [EU-KI]).

### 2. Problem

Kleine Händler wollen KI nutzen, ohne Kundendaten an Dritte zu geben, ohne erfundene Preise zu riskieren und ohne Pflichten aus der KI-Verordnung zu verletzen.

### 3. Stand der Technik

Lokale Modelle und Laufzeiten sind verfügbar (z. B. ollama, MIT-Lizenz); Vektorsuche in PostgreSQL mit pgvector; MCP als offener Standard für Werkzeuge [T-25]. **Nach unserer Recherche vom 9.12.2026** ist uns keine quelloffene Shop-Software bekannt, die KI-Texte systematisch auf **nicht gedeckte Zahlen** prüft und KI-Ergebnisse nur als strukturierte, von der Geschäftslogik geprüfte Entwürfe zulässt.

### 4. Lösung

1. KI-VM im eigenen Rechenzentrum, nur intern erreichbar; Dienst `ppc-ki` als einzige Stelle mit Modellzugang.
2. **Zahlenprüfung** jedes KI-Textes gegen die übergebenen Daten.
3. **Strukturierte Ergebnisse** (Artikel-IDs, Mengen) statt freier Texte für alles, was zu Bestellungen oder Angeboten führt; ppc-core prüft.
4. **Fremde Texte sind Daten** (Schutz gegen Prompt-Injection), keine Schreibwerkzeuge, keine Geheimnisse.
5. **Prüfsatz** vor jedem Modellwechsel; altes Modell bleibt als Rückfall.
6. Pflichten nach [EU-KI]: Kennzeichnung, KI-Kompetenz, Abläufe H-11 bis H-14.

### 5. Was daran neu ist

1. **Zahlenprüfung** als feste Schranke für KI-Texte im Handel.
2. KI ausschließlich als **Entwurfs-Werkzeug** mit Rückfall auf Vorlagen.
3. Verbindung von KI-Betrieb und **KI-Verordnungs-Abläufen** im selben System.

### 6. Nutzen

Vertrauenswürdige KI im Kleinhandel, datensparsam und rechtskonform; Vorlage für andere KMU.

### 7. Reifegrad und Arbeitspakete

TRL heute **3**, Ziel **6** [T-30]. Woche 18 (lokale KI) und 19 (Angebots-Konfigurator) des Plans.

### 8. Risiken und Grenzen

Ohne GPU ist die KI langsam (Kap. 34); Modellqualität auf Deutsch schwankt; die Zahlenprüfung verhindert falsche Zahlen, nicht ungeschickte Formulierungen.

### 9. Offenheit

Apache-2.0; Prüfsatz und Vorlagen CC0.

### 10. Verweise

Kapitel [34](../docs/34-ki-lokal.md), [04](../docs/04-dienste-api-mcp.md), [44](../docs/44-herstellerpflichten-konformitaet.md). Quellen: [EU-KI], [T-25].

## Förderunterlagen: NLnet und FFG

Stand: Plan 1.0.16, 9. Dezember 2026. Antragsteller: Ing. Wolfgang Preier (NLnet: Einzelunternehmen PPC; FFG: Einzelunternehmen oder GmbH nach FFG-Erstgespräch; entschieden O-96).

Dieser Ordner enthält die **antragsfertigen Texte** für zwei Förderwege. Er baut auf dem [Förder-Baukasten](../neuheiten/README.md) (N-01 bis N-08) auf und ergänzt, was Gutachter zusätzlich verlangen: **technische Beschreibung, Zusammenhänge der Teile, Arbeitspakete, Abgrenzung zwischen den Anträgen**.

### Die Förderwege im Überblick (Recherche 9.12.2026)

| | NLnet (NGI, EU-Mittel) | FFG Basisprogramm Kleinprojekt (Österreich) |
|---|---|---|
| Programme | **Restack** (offener Internet-Stack; ausdrücklich auch Lieferketten-Sicherheit, Reproduzierbarkeit, vertrauensbildende Technik) und **CodeSupply** (Software-Metadaten: Herkunft, Lizenz, Schwachstellen) [T-40], [T-41] | Kleinprojekt für KMU, themenoffen [T-44] |
| Frist | **3. Jänner 2027, 12:00 MEZ** (nächste Runde danach alle zwei Monate üblich) [T-42] | **laufend** einreichbar [T-44] |
| Höhe | **5.000 bis 50.000 €** für den ersten Antrag; bis 150.000 € je Vorhaben nach erfolgreichen kleineren Projekten [T-43] | bis **60 %** der förderbaren Kosten (Kleinunternehmen 45 %, mit Kooperation bis 60 %), höchstens **90.000 €** Förderung, Laufzeit 1 bis 18 Monate [T-44] |
| Sprache | **Englisch** | Deutsch |
| Bewertung | technische Exzellenz und Machbarkeit 30 %, Relevanz, Wirkung, strategisches Potenzial 40 %, Kosteneffizienz 30 %; Schwelle 5,0 von 7 [T-43] | Qualität des Vorhabens, Eignung, Nutzen und Verwertung; häufigster Ablehnungsgrund: unterschätzte Entwicklungsschwierigkeit (Risiko) [T-45] |
| Pflicht | Ergebnisse unter freier oder Open-Source-Lizenz; **KI-Offenlegung** im Formular (ob und wie generative KI beim Schreiben verwendet wurde) [T-42] | Projektbeschreibung nach FFG-Vorlage (Kapitel 1 bis 7), Kostenplan im eCall [T-45] |
| Ausschluss | Restack: KI-Projekte ausdrücklich nicht im Umfang [T-40] | Doppelförderung derselben Kosten |

### Welcher Teil wohin

| Neuheit | NLnet | FFG | Begründung |
|---|---|---|---|
| N-02 Journal mit hybriden PQC-Siegeln | **Restack** (Antrag A) | – | vertrauensbildende Technik, eigenständig wiederverwendbar |
| N-05 / Kap. 46 eingebettete SBOM, OpenVEX, Update-Nachweise | **CodeSupply** (Antrag B) | – | Software-Metadaten, Herkunft, Schwachstellen |
| N-06 Simulatoren Bank und Paketdienst | **Restack** (Antrag C) | – | offene Standards (ISO 20022, EBICS), Testbarkeit, Interoperabilität |
| N-01 gebundene Kasse | – | **FFG** | Kernentwicklung des Shops, hohes Entwicklungsrisiko |
| N-03 Übergabe mit QR und Passkey | – | **FFG** | wie oben |
| N-04 zweistufige B2B-Freigabe | – | **FFG** | wie oben |
| N-07 Rückfall-Vertrag | – | **FFG** | wie oben |
| N-08 lokale KI | – | FFG (optionales Arbeitspaket) | bei NLnet Restack nicht im Umfang |

**Keine Doppelförderung:** Jede Arbeitsstunde gehört genau einem Antrag. Die NLnet-Anträge betreffen eigenständige, wiederverwendbare Bibliotheken und Werkzeuge; der FFG-Antrag betrifft die Geschäftsabläufe des Shops, die diese Bibliotheken **nutzen**, aber nicht entwickeln. Die Abgrenzung steht in jedem Antrag ausdrücklich.

### Inhalt

| Datei | Zweck |
|---|---|
| [technische-gesamtbeschreibung.md](../foerderung/technische-gesamtbeschreibung.md) | **Technische Beschreibung und Zusammenhänge** des Gesamtsystems: Komponenten, Schnittstellen, Datenflüsse, Abhängigkeiten, Sicherheitsmodell, Standards, Reifegrad. Anlage zu allen Anträgen. |
| [nlnet/A-restack-pqc-journal.md](../foerderung/nlnet/A-restack-pqc-journal.md) | NLnet-Antrag A (Englisch), Feld für Feld |
| [nlnet/B-codesupply-embedded-sbom-vex.md](../foerderung/nlnet/B-codesupply-embedded-sbom-vex.md) | NLnet-Antrag B (Englisch) |
| [nlnet/C-restack-bank-parcel-simulators.md](../foerderung/nlnet/C-restack-bank-parcel-simulators.md) | NLnet-Antrag C (Englisch) |
| [ffg/projektbeschreibung-kleinprojekt.md](../foerderung/ffg/projektbeschreibung-kleinprojekt.md) | FFG-Projektbeschreibung nach Vorlage, Kapitel 1 bis 7 |
| [checkliste-einreichung.md](../foerderung/checkliste-einreichung.md) | Was Wolfgang vor dem Einreichen noch eintragen oder entscheiden muss |

Grafik der Zusammenhänge: [23_zusammenhaenge_foerderung](../diagramme/23_zusammenhaenge_foerderung.png).

### Entscheidungen für die Anträge (9.12.2026)

| Nr. | Frage | Entscheidung |
|---|---|---|
| O-95 | Stundensatz | **75 €/h** in allen NLnet-Budgets (bei der FFG zählen die tatsächlichen Personalkosten) |
| O-96 | Antragsteller | **frei wählbar**, beide Firmen gehören Wolfgang Preier; NLnet über das Einzelunternehmen, FFG nach Erstgespräch |
| O-97 | Reihenfolge | **NLnet A, B, C bis 3.1.2027, 12:00 MEZ, danach FFG** |

## Technische Gesamtbeschreibung PPCShop: Teile, Schnittstellen und Zusammenhänge

Anlage zu allen Förderanträgen ([Übersicht](../foerderung/README.md)). Plan 1.0.16, 9. Dezember 2026. Verfasser: Ing. Wolfgang Preier, Penguin Power Communication (PPC), mit Claude (KI-Assistent, siehe [Checkliste](../foerderung/checkliste-einreichung.md) zur KI-Offenlegung).

Dieses Dokument beschreibt das **ganze System** so, dass ein Gutachter ohne die übrigen 47 Kapitel versteht, **was gebaut wird, wie die Teile zusammenhängen und welcher Teil in welchem Antrag gefördert werden soll.** Für Einzelheiten verweist jeder Abschnitt auf das zuständige Kapitel des Plans.

### 1. Zweck und Rahmen

PPCShop ist ein Webshop mit Warenwirtschaft für ein österreichisches Kleinstunternehmen, das IT-Geräte verkauft, selbst zusammenbaut (Hersteller im Sinn der EU-Regeln, [Kap. 44](../docs/44-herstellerpflichten-konformitaet.md)), Dienstleistungen und Abos anbietet und zu 90 % an Firmen liefert. Mengengerüst: bis 1.000 Artikel, bis 100 Bestellungen am Tag, bis 100.000 € Umsatz im Jahr ([Kap. 01](../docs/01-anforderungen.md)).

Gerade weil der Betrieb klein ist, gelten drei Leitgedanken, die das ganze System prägen:

1. **Nachprüfbar statt vertrauenswürdig behauptet.** Jeder Geschäftsvorfall steht in einem unveränderlichen Journal mit Siegeln, die jeder selbst prüfen kann (N-02).
2. **Jeder Ablauf hat einen geplanten Rückfall.** Abbruch, Zeitüberschreitung, Fehler und Abschluss sind für alle 36 Abläufe festgelegt und getestet (N-07, [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md)).
3. **Kleine, getrennte Programme mit klaren Verträgen.** Jedes Programm hat genau eine Aufgabe, einen eigenen Systembenutzer und nur die Rechte, die es braucht ([Kap. 41](../docs/41-architektur-sicherheit-pruefung.md)).

### 2. Systemübersicht in einem Satz je Schicht

| Schicht | Was dort passiert | Hauptteile |
|---|---|---|
| Eingang | Ein einziges Programm nimmt alle Verbindungen aus dem Internet an, verschlüsselt mit TLS 1.3 und hybridem Post-Quanten-Schlüsselaustausch, begrenzt und filtert | `sedat` |
| Auslieferung | Statische Seiten und Medien, vorab erzeugt und signiert | `seda`, `ppc-sitegen`, `ppc-pubd` |
| Randdienste | Alles, was ein Kunde dynamisch braucht: Konto, Warenkorb, Kasse, Suche, Rückgabe, Zustellseite | `ppc-edge`, `ppc-payhook`, `ppc-mcp`, `tannbru` |
| Kern | Geschäftslogik: Katalog, Preis, Kunde, Auftrag, Vertrag, Beleg, Zahlung, Mahnung, Lieferung, Steuer | `ppc-core` |
| Nachweis | Unveränderliches Journal, Siegel, unabhängige Prüfung | `ppc-ledger`, `ppc-signer`, `ppc-verify` |
| Partner | Zahlungsdienst, Bank, E-Rechnung, Paketdienst, Distributoren | `ppc-pay` mit Plugins, `ppc-bank`, `ppc-peppol`, `ppc-feed-*` |
| Hersteller | Herstellerakte, Stücklisten, Schwachstellen, Verpackung, Pflichtenkalender | `ppc-vuln`, `ppc-nachweis`, Schemas `hersteller` und `verpackung` |
| Daten | Ein relationales System of Record mit Bereitschaftskopie, dazu ein Archiv mit Schreibsperre | PostgreSQL D1/D2/D3, WORM-Objektspeicher |
| Prüfung | Simulatoren für Bank und Paketdienst, Testclient, KI-gestützte Tests | ShopTest (`sim/*`), `ppc-testclient` |

Grafik: [Architektur](../diagramme/01_systemarchitektur.png), [Zusammenhänge für die Förderung](../diagramme/23_zusammenhaenge_foerderung.png).

### 3. Komponenten und ihre Verantwortung

Die vollständige Tabelle steht in [Kap. 02](../docs/02-architektur.md). Hier die Teile, die für die Anträge wichtig sind, mit **Grenze** (was sie ausdrücklich nicht tun).

| Komponente | Verantwortung | Grenze | Sprache | Antrag |
|---|---|---|---|---|
| `sedat` | einziger öffentlicher Eingang; TLS 1.3 mit X25519MLKEM768, HTTP/2 und HTTP/3, ACME DNS-01 (Let's Encrypt) mit ARI, Limits und Netzfilter je Route, Upstream-Pools | kennt keine Geschäftsdaten | Rust | vorhanden (Eigenleistung, nicht gefördert) |
| `seda` | statische Dateien aus dem Speicher | keine Logik | Rust | vorhanden |
| `ppc-edge` | Kundenseiten und APIs: Konto mit Passkeys, Warenkorb, **gebundene Kasse**, Suche, Rückgabe, Signierseite, Zustellseite | schreibt nie direkt ins Journal; ruft `ppc-core` | Rust | FFG |
| `ppc-core` | Geschäftsregeln, Prüfkette K-01 bis K-20, Zustände von Auftrag, Zahlung, Lieferung, Vertrag; Fristenlauf jede Minute; Abgleichlauf | keine Kryptografie für Siegel; keine Partner-Protokolle | Rust | FFG |
| `ppc-ledger` | Eigentümer des Journals: `journal.buchen()`, Hash-Kette, Merkle-Bäume, Tagessiegel, WORM-Ablage | entscheidet nichts Fachliches | Rust + PostgreSQL | NLnet A |
| `ppc-signer` | Ed25519 und ML-DSA-65; eigene VM, nur von der App-VM erreichbar | kennt keine Inhalte außer Hashwerten | Rust | NLnet A |
| `ppc-verify` / `ppc-pruefen` | unabhängige Prüfung von Kette, Siegeln und Merkle-Beweisen; als Programm und als Browser-Version (WebAssembly) | eigener Code, teilt keine Bibliothek mit `ppc-ledger` außer dem Hash-Vertrag | Rust | NLnet A |
| `ppc-vuln` | Bestand aller Stücklisten, Abgleich mit Feeds (OSV, EUVD, NVD, CISA KEV, EPSS, CSAF), VEX-Aussagen | entscheidet nicht über Auslieferung, erzeugt Aufgaben | Rust | NLnet B |
| `ppc-nachweis` | Sicherheitsakte je Release, Update-Nachweise, Meldeentwürfe nach Art. 14 CRA | sendet nichts selbst an Behörden | Rust | NLnet B |
| Build-Kette | `cargo auditable`, `cargo cyclonedx`, `syft`, reproduzierbare Builds, in-toto/SLSA-Herkunft, signiertes Release-Manifest | – | Rust, Shell | NLnet B |
| `ppc-pay` + Plugins | einzige Schnittstelle zu Online-Zahlungen; je Anbieter ein Plugin-Prozess über Unix-Socket und JSON | kein Kartendatum berührt PPC-Server | Rust | FFG (Ablauf), nicht NLnet |
| `ppc-bank` | camt.053/054 einlesen, pain.001/008 erzeugen; bis 2027 Datei über George, danach EBICS | – | Rust | FFG (Ablauf) |
| ShopTest `sim/ebics`, `sim/paket`, `sim/kern` | virtuelle EBICS-Bank und virtueller Paketdienst mit Fehlereinspielung und gesteuerter Uhr | ersetzt keine Abnahme mit echtem Partner | Rust | NLnet C |
| `ppc-ki` | einzige Stelle zur lokalen KI (ollama); nur lesende Werkzeuge und Entwürfe | rechnet keine Preise, handelt nicht | Rust | FFG optional (N-08) |

### 4. Schnittstellen und Formate

#### 4.1 Interne Schnittstellen

| Von → An | Weg | Format | Schutz |
|---|---|---|---|
| sedat → Randdienste | HTTP/1.1 oder h2 im internen Netz | – | Netzfilter, nur Edge-VM |
| `ppc-edge` → `ppc-core` | HTTPS im Transportnetz | JSON, versionierte API (`/v1/...`) | Let's-Encrypt-Zertifikat, privates Geheimnis je Dienst (keine eigene Zertifizierungsstelle), Rechte je Aufruf |
| `ppc-core` → PostgreSQL | TCP im Datennetz | SQL über geschützte Funktionen | eigene Datenbankrollen, `SECURITY DEFINER` |
| `ppc-core` → `ppc-ledger` | **innerhalb derselben Transaktion** (`journal.buchen(antrag)`) | Antrag als JSON nach RFC 8785 | Rolle `ppc_ledger` besitzt die Tabellen; Anwendung darf nur aufrufen |
| `ppc-ledger` → `ppc-signer` | HTTPS, nur App-VM, HMAC-signierte Anfrage je Client | Hashwert mit Zweck hinein, zwei Signaturen heraus; signiert nur Inhalte in erwarteter Form | Signier-VM ohne Internet, jede Signatur protokolliert ([Kap. 06](../docs/06-journal.md)) |
| `ppc-pay` ↔ Plugin | Unix-Socket | JSON-Zeilen, Idempotenzschlüssel je Absicht | eigener Systembenutzer je Plugin |
| `ppc-core` → `ppc-ki` | HTTP lokal | MCP-Werkzeuge, nur lesend oder Entwurf | Prüfung jeder Zahl im Ergebnis |

#### 4.2 Externe Schnittstellen und Standards

| Partner | Standard | Wofür | Kapitel |
|---|---|---|---|
| Browser | WebAuthn Level 3 / Passkeys, inklusive PRF-Erweiterung | Anmeldung ohne Passwort, Zusteller-Passwortsafe | [20](../docs/20-kundenkonto.md), [09](../docs/09-lieferung.md) |
| Let's Encrypt | ACME (RFC 8555) mit DNS-01 und ARI | Zertifikate für alle Namen | [28](../docs/28-eingang-sedat-cluster.md) |
| Bank | ISO 20022 (camt.053/054, pain.001/002/008), EBICS 3.0 ab 2027 | Kontoauszüge, Lastschrift, Erstattung | [08](../docs/08-zahlung.md) |
| Zahlungsdienst | REST + Webhooks (Stripe zuerst) | Karte, eps, Wallets | [08](../docs/08-zahlung.md) |
| E-Rechnung | EN 16931: Peppol UBL über ecosio, Factur-X/CII und ebInterface 6.1 eingebettet in PDF/A-3b | Rechnungen an Firmen und Bund | [12](../docs/12-buchfuehrung-bmd.md) |
| Paketdienst | REST mit OAuth, Idempotency-Key, Webhooks | Sendung, Etikett, Status, Retoure | [09](../docs/09-lieferung.md) |
| Distributoren | CSV, XML, REST je Lieferant | Preise und Bestände bis 10-mal am Tag | [07](../docs/07-import-preis.md) |
| Steuerberatung | BuErf-Paket je Monat (signiert) | Übergabe an BMD | [12](../docs/12-buchfuehrung-bmd.md) |
| Öffentlichkeit | MCP (Streamable HTTP), signierte Sitemaps und Feeds | KI-Agenten, Preisportale | [04](../docs/04-dienste-api-mcp.md) |
| Sicherheitsdaten | CycloneDX 1.6, OpenVEX, CSAF 2.0, in-toto, SLSA 1.0 | Stücklisten und Schwachstellen | [46](../docs/46-lieferkette-sicherheitsnachweise.md) |
| Prüfer | Hash-Vertrag v1, RFC 8785, RFC 9162 (Merkle), FIPS 204 (ML-DSA), RFC 8032 (Ed25519) | unabhängige Prüfung des Journals | [06](../docs/06-journal.md), [40](../docs/40-ausfallmodell-integritaet.md) |

### 5. Datenflüsse

#### 5.1 Bestellung (Kasse bis Annahme)

1. Kunde öffnet die Kasse. `ppc-core` berechnet den **Kassenstand** (alle Positionen, Preise, Zustellung, Steuer, Freigaben) und gibt ihn mit Version und Prüfsumme aus. Gültig 30 Minuten (O-91).
2. Kunde klickt den Bestellbutton. `ppc-edge` sendet die Prüfsumme mit.
3. `ppc-core` rechnet die **Prüfkette K-01 bis K-20** neu. Weicht etwas ab (Preis, Bestand, Budget, Zustellstaffel, Mindestwert), kommt die Liste der Abweichungen **mit allen Folgen** zurück; der Kunde entscheidet je Zeile ([Kap. 47 §6](../docs/47-ablaeufe-rueckfaelle.md)).
4. Stimmt alles, legt **eine** Datenbank-Transaktion an: Auftrag, Reservierungen mit Ablaufzeit, Journal-Eintrag `BESTELLUNG_EINGEGANGEN`. Ab jetzt ist der **Preis festgeschrieben** (O-93).
5. Weiter je nach Kunde: Online-Zahlung (Stripe-Sitzung 30 Minuten), Vorkasse (3 Werktage), Freigabe beim Kunden und bei PPC (2 Werktage), oder **Sofortannahme** auf Rechnung bzw. SEPA (O-92).
6. Erst nach Zahlung oder Freigabe: `AUFTRAG_ANGENOMMEN`, Bestätigung an den Kunden.

Grafiken: [Kasse](../diagramme/13_kasse_ablauf.png), [Preisänderung](../diagramme/14_kasse_preisaenderung.png), [Zustände](../diagramme/16_bestellung_zustaende.png).

#### 5.2 Zahlung mit Partner (Muster für jeden externen Aufruf)

```
beabsichtigt ──Aufruf──► bestätigt
     │                    ▲
     │ keine Antwort      │ Abgleich findet Vorgang
     ▼                    │
   unklar ──Abgleichlauf──┴──► abgelehnt
```

Ein externer Aufruf wird zuerst als **Absicht** mit Idempotenzschlüssel im Journal vermerkt, dann ausgeführt. Kommt keine Antwort, wird **nicht blind wiederholt**, sondern der Abgleichlauf fragt den Partner nach dem Stand. Dasselbe Muster gilt für Bank, Paketdienst, E-Rechnung und Distributoren ([Kap. 40](../docs/40-ausfallmodell-integritaet.md), [Grafik Rückfallmuster](../diagramme/15_rueckfall_muster.png)). Genau dieses Muster prüfen die Simulatoren (NLnet C).

#### 5.3 Journal und Siegel (NLnet A)

1. Jede fachliche Änderung ruft `journal.buchen(antrag)` in ihrer Transaktion. Der Eintrag enthält Typ, Zeit, Nutzdaten (kanonisch, Beträge in Cent, Personendaten nur als Verweis) und den Hash des Vorgängers.
2. Täglich (und bei jedem Monatsexport) bildet `ppc-ledger` den Merkle-Baum (RFC 9162) über alle Einträge des Vortags und lässt die Wurzel von `ppc-signer` mit Ed25519 **und** ML-DSA-65 unterschreiben.
3. Siegel, Wurzel und Schlüsselhistorie gehen in den WORM-Speicher (Objektsperre für die Aufbewahrungsfrist, [Kap. 39](../docs/39-datenklassen-loeschung.md)) und auf die öffentliche Prüfseite.
4. Zu jedem Beleg kann ein **Prüfpaket** erzeugt werden: Beleg, Merkle-Beweis, Siegel. `ppc-pruefen` prüft es offline.

Grafik: [Journal-Integrität](../diagramme/06_journal_integritaet.png).

#### 5.4 Release und Lieferkette (NLnet B)

1. Quellcode mit gesperrten Abhängigkeiten (`Cargo.lock`) wird auf **zwei getrennten Build-Umgebungen** gebaut; die Binärdateien müssen bitgleich sein.
2. `cargo auditable` bettet die Abhängigkeitsliste in jede Binärdatei ein (Abschnitt `.dep-v0`); `cargo cyclonedx` und `syft` erzeugen CycloneDX-Stücklisten für Programme und Systemabbilder; dazu eine Hardware-Stückliste für Eigenbau-Geräte.
3. Die Herkunft (in-toto, SLSA Build L3) und alle Stücklisten gehen in ein **Release-Manifest**, signiert mit Ed25519 und ML-DSA-65; der Hash des Manifests geht ins Journal (Verbindung zu A).
4. `ppc-vuln` liest täglich die Feeds, gleicht mit allen ausgelieferten Stücklisten ab und schreibt VEX-Aussagen (betroffen, nicht betroffen mit Begründung, behoben).
5. `ppc-nachweis` erzeugt je Release die Sicherheitsakte (CRA Anhang VII) und für jedes Gerät beim Kunden den Update-Nachweis. Bei aktiv ausgenutzter Schwachstelle beginnt die 24-Stunden-Uhr (Art. 14 CRA) als Aufgabe im Pflichtenkalender.

Einzelheiten: [Kap. 46](../docs/46-lieferkette-sicherheitsnachweise.md).

#### 5.5 Test mit Simulatoren (NLnet C)

1. Test startet Shop, `sim/ebics` und `sim/paket` mit gemeinsamer Uhr aus `sim/kern`.
2. Test schaltet über die Steuer-API einen Fehler ein (z. B. „Webhook kommt nie“, „Datei doppelt“, „503 beim Anlegen der Sendung“).
3. Test stellt die Uhr vor (z. B. 3 Werktage für die Vorkasse) und prüft, dass der Shop den geplanten Rückfall nimmt (Szenarien RF-01 bis RF-21, [tests/szenarien.md](../tests/szenarien.md)).

### 6. Abhängigkeiten zwischen Komponenten und Neuheiten

Wie die acht Neuheiten aufeinander aufbauen. **X** = braucht, **(x)** = nutzt, wenn vorhanden.

| braucht → | N-01 Kasse | N-02 Journal | N-03 Übergabe | N-04 Freigaben | N-05 Hersteller | N-06 Simulatoren | N-07 Rückfall | N-08 KI |
|---|---|---|---|---|---|---|---|---|
| **N-01 gebundene Kasse** | – | X | | X | (x) Rückrufsperre | X zum Testen | X | |
| **N-02 Journal** | | – | | | | | X Ereignisse | |
| **N-03 Übergabe** | | X | – | | | (x) Paketstatus | X | |
| **N-04 Freigaben** | X | X | | – | | | X | (x) Begleittext |
| **N-05 Hersteller** | | X Seriennummern | | | – | | X | |
| **N-06 Simulatoren** | | | | | | – | X Rückfälle als Testziel | |
| **N-07 Rückfall-Vertrag** | | X | | | | X | – | |
| **N-08 lokale KI** | | (x) | | | | | X | – |

**Lesart für die Förderung:** N-02 (Journal), N-05/Kap. 46 (Lieferkette) und N-06 (Simulatoren) sind **Fundament-Bausteine**: Sie haben keine Abhängigkeit vom Shop und sind für jede andere Anwendung nützlich. Deshalb gehen sie als eigenständige Open-Source-Bibliotheken an NLnet. N-01, N-03, N-04 und N-07 sind **Anwendungen**, die diese Fundamente nutzen; sie bilden den FFG-Antrag.

### 7. Einsatz und Netz

| Zone | Rechner | Wer darf hinein |
|---|---|---|
| Rand | Edge-VM: sedat, seda, Randdienste | Internet nur Port 443 (TCP/UDP) zu sedat |
| Kern | App-VM: ppc-core, ppc-ledger, Importe, Belege, Bank | nur Edge-VM und Büro |
| Signatur | Signier-VM: ppc-signer | nur App-VM; kein Internet |
| Daten | D1 aktiv, D2 Bereitschaft in anderem Raum (doppelte Glasfaser), D3 Sicherung | nur App-VM |
| Archiv | WORM-Objektspeicher mit Objektsperre auf externen Servern | nur App-VM |
| KI | KI-VM mit ollama | nur `ppc-ki` |
| Extern | Status-VM bei anderem EU-Anbieter | Internet |
| Verwaltung | nur lokales Büronetz oder Büro-VPN | Admins mit Hardware-Schlüssel |

Alle VMs laufen auf Proxmox, die Festplatten sind verschlüsselt und werden beim Start über Clevis/Tang entsperrt, mit manueller Passphrase als Rückfall ([Kap. 06](../docs/06-journal.md), O-32). Grafiken: [Netz und Kryptografie](../diagramme/04_netz_krypto.png), [Eingang](../diagramme/11_eingang.png).

### 8. Sicherheitsmodell

- **Kein Passwort für Menschen:** Kunden, Zusteller und Admins melden sich mit Passkeys an; Admins zusätzlich mit Hardware-Schlüssel und Admin-Stufen 1 bis 3.
- **Keine eigene PKI:** Personen nutzen Passkeys, Server Zertifikate von Let's Encrypt, Dienste untereinander private Geheimnisse. Signaturschlüssel (keine Zertifikate) liegen nur auf der Signier-VM.
- **Post-Quanten vorbereitet:** Schlüsselaustausch hybrid (X25519MLKEM768) im Eingang, Signaturen hybrid (Ed25519 + ML-DSA-65) für Siegel und Releases ([Kap. 14](../docs/14-sicherheit-pqc.md)).
- **Getrennte Rechte:** jedes Programm eigener Systembenutzer und eigene Datenbankrolle; das Journal kann nur über eine Funktion beschrieben und nie geändert werden.
- **Schreibstopp statt Datenverlust:** fällt das Journal oder das Archiv aus, nimmt der Shop keine Bestellungen mehr an, zeigt das deutlich und bleibt lesbar ([Grafik Schreibstopp](../diagramme/22_schreibstopp.png)).
- **Selbstangriff:** regelmäßige Angriffstests gegen die Testumgebung ([Kap. 32](../docs/32-selbstangriff-sicherheit.md)).

### 9. Technik und Lizenzen

| Bereich | Wahl | Lizenz der eigenen Ergebnisse |
|---|---|---|
| Programmiersprache | Rust für alle neuen Dienste; Go nur in vorhandenen Teilen (tannbru, M-Con); C#/.NET 10 für die Windows-Admin-App | – |
| Datenbank | PostgreSQL 18 (aktuelle Hauptversion, [Kap. 05](../docs/05-daten-postgresql.md)) | – |
| Kryptografie | aws-lc-rs (TLS, ML-KEM), Bibliotheken für Ed25519 und ML-DSA nach Auswahl und Prüfung in Modulwoche 2 | – |
| Belege | Typst als Bibliothek, PDF/A-3b | – |
| Routing | Valhalla mit OSM-Daten | – |
| KI | ollama, offenes Modell, lokal | – |
| **Eigener Code** | | **Apache-2.0** |
| **Verträge, Testvektoren, Pflichtentabellen, Dokumentation** | | **CC0** bzw. CC BY 4.0 für Texte |

Kein Python und kein PHP im Shop (Vorgabe PPC). Alle Bausteine der NLnet-Anträge werden als **eigene Crates mit eigener Dokumentation** veröffentlicht, nicht nur als Teil von PPCShop.

### 10. Reifegrad (TRL nach [T-30])

| Baustein | heute | Ziel nach Förderung | Beleg heute |
|---|---|---|---|
| sedat (Eingang) | 7 | – | 0.2.10, 220 Tests grün, Eigenleistung |
| N-02 Journal | 3 | 7 | Hash-Vertrag, Datenmodell, Testvektoren festgelegt |
| N-05 / Kap. 46 Lieferkette | 2 | 7 | Verfahren festgelegt, Werkzeuge ausgewählt |
| N-06 Simulatoren | 4 | 7 | ShopTest, 42 Tests grün (SIM-01 bis SIM-16) |
| N-01 Kasse | 2 | 7 | Spezifikation K-01 bis K-20, RF-Szenarien |
| N-03 Übergabe | 2 | 7 | Spezifikation, Datenschutzkonzept |
| N-04 Freigaben | 2 | 7 | Spezifikation mit Entscheidungen O-91 bis O-93 |
| N-07 Rückfall-Vertrag | 2 | 7 | 36 Abläufe vollständig beschrieben |
| N-08 lokale KI | 3 | 6 | Werkzeugliste, Prüfregeln |

### 11. Wer was liefert (Abgrenzung)

| Leistung | Quelle der Finanzierung |
|---|---|
| sedat, seda, tannbru, M-Con | Eigenleistung PPC, bereits erbracht |
| Journal-Bibliothek, Signer, Prüfprogramm, Hash-Vertrag | NLnet A |
| Lieferketten-Werkzeuge, `ppc-vuln`, `ppc-nachweis` (Kern) | NLnet B |
| Simulatoren Bank und Paket, Steuer-API, Uhr | NLnet C |
| Geschäftsabläufe Kasse, Freigaben, Übergabe, Rückfälle, deren Integration und Pilotbetrieb | FFG |
| Herstellerakte, Verpackung, Pflichtenkalender (fachlich) | Eigenleistung bzw. späterer Antrag |
| Betrieb, Hardware, Rechtsberatung, Marketing | Eigenleistung |

Jede Arbeitsstunde wird im Zeiterfassungsbuch genau **einem** Arbeitspaket eines Antrags zugeordnet ([Checkliste](../foerderung/checkliste-einreichung.md)).

### 12. Quellen

Standards und Werkzeuge im [Quellenverzeichnis](../quellen/README.md): [T-01] bis [T-03] (NIST PQC), [T-05] (Ed25519), [T-11] (PostgreSQL), [T-13], [T-38] (Merkle/Transparenz), [T-17], [T-18] (EBICS, ISO 20022), [T-21] bis [T-24] (CycloneDX, OpenVEX, SLSA, Reproducible Builds), [T-25] (MCP), [T-30] (TRL), [T-39] (RFC 8785), [T-40] bis [T-45] (Förderprogramme).

## NLnet proposal A – Restack: tamper-evident business journal with hybrid post-quantum seals

German summary: Antrag A für NLnet **Restack** (Frist 3.1.2027, 12:00 MEZ) zur Neuheit [N-02](../neuheiten/N-02-journal-pqc-siegel.md). Feld für Feld in der Reihenfolge des Formulars <https://nlnet.nl/propose/> [T-42]; Zeichenzahlen sind unter jedem Feld vermerkt und liegen unter den Grenzen. Platzhalter in «…» trägt Wolfgang ein ([Checkliste](../foerderung/checkliste-einreichung.md)). Technischer Hintergrund: [Technische Gesamtbeschreibung](../foerderung/technische-gesamtbeschreibung.md) §5.3.

---

### Thematic call

Restack

### Proposal name

PQ-Journal: same-transaction tamper-evident business journal for PostgreSQL with hybrid Ed25519/ML-DSA seals and offline verification

### Website / wiki

https://github.com/WPreier/ShopPlan (specification, chapters 06 and 40); code repository to be created as `pq-journal` (working title)

### Abstract (max. 1000 characters)


Small businesses must keep books that cannot be altered unnoticed, yet they rely on trusting a vendor's software. Existing tamper-evident databases (e.g. immudb) run as a second system beside the business database, creating gaps between "business data written" and "log written". PQ-Journal makes PostgreSQL itself the tamper-evident store: every business event is appended by a single privileged function in the same transaction as the change, hash-chained, rolled into a daily Merkle tree (RFC 9162) and sealed with two signatures, Ed25519 and ML-DSA-65 (FIPS 204), so seals stay verifiable for the 7–10 years records must be kept. A published byte-exact hash contract (RFC 8785 canonical JSON, test vectors) lets anyone write a verifier. Customers, auditors and courts get per-document Merkle proofs and a free offline verifier (CLI and WebAssembly) that checks one invoice without revealing other data. All results are Apache-2.0, contract and vectors CC0.

<!-- 960 von höchstens 1000 Zeichen -->

### Have you been involved with projects or organisations relevant to this project before? (max. 2000 characters)


I am an Austrian engineer (Ing.) running a small IT company, Penguin Power Communication, since «Jahr». I build and operate servers, networks and hardware for business customers and am the sole developer of the infrastructure this proposal builds on:

- sedat (Rust): a reverse proxy and single public entry point with TLS 1.3 and hybrid post-quantum key exchange X25519MLKEM768, HTTP/2 and HTTP/3, ACME DNS-01 with ARI, per-route limits and upstream pools; version 0.2.10 with 220 passing tests.
- seda (Rust): an in-memory static file server.
- tannbru (Go): contact form with ALTCHA proof-of-work instead of tracking CAPTCHAs.
- M-Con (Go): mail queue with archive.
- ShopTest (Rust): open simulators for an EBICS bank and a parcel service (separate proposal C).

The full design of the system this journal belongs to is public: ShopPlan, a 47-chapter specification with an independent review, covering legal requirements (Austrian Federal Fiscal Code § 131 BAO, Commercial Code § 190 UGB, EU Cyber Resilience Act) and failure handling for 36 business workflows.

«Optional: frühere Projekte, Kunden, Referenzen, GitHub-Profil»

<!-- 1130 von höchstens 2000 Zeichen -->

### Requested amount

€ 30,000

### Explain what the requested budget will be used for (max. 4000 characters)


All work is done by the applicant at an hourly rate of €75. No hardware is requested; existing test servers are used.

| Task | Effort | Cost |
|---|---|---|
| T1 Hash contract v1: byte-exact entry format, domain separators, canonical JSON (RFC 8785), amounts as integer cents, references instead of personal data; test vectors; written spec (CC0) | 40 h | €3,000 |
| T2 PostgreSQL module: owner role, single `SECURITY DEFINER` append function, revoke UPDATE/DELETE, chain checks, tests on PostgreSQL 16–18 | 64 h | €4,800 |
| T3 Daily Merkle tree per RFC 9162, consistency and inclusion proofs, monthly roll-up | 48 h | €3,600 |
| T4 Signer service: separate host, HMAC-authenticated requests, Ed25519 + ML-DSA-65 dual signatures, purpose binding, signing log that is itself sealed, key history and rotation | 72 h | €5,400 |
| T5 WORM export: seals and roots to S3-compatible object storage with Object Lock; public seal page (static) | 32 h | €2,400 |
| T6 Verifier `pq-verify`: independent code base (no shared library except the contract), CLI and WebAssembly build that runs fully in the browser; verifies chain, seals, inclusion proof of a single document | 80 h | €6,000 |
| T7 Interoperability: second verifier implementation of the test vectors in another language «z. B. Go», cross-check in CI | 24 h | €1,800 |
| T8 Documentation, packaging as crates, examples for non-shop use (generic PostgreSQL application), security self-review and fixes after the NGI security audit | 40 h | €3,000 |
| **Total** | **400 h** | **€30,000** |

Milestones (each paid on completion):
1. T1+T2: contract, vectors, PostgreSQL module with tests (€7,800)
2. T3+T4: Merkle proofs and dual-signature signer (€9,000)
3. T5+T6: WORM export and verifier CLI/WASM (€8,400)
4. T7+T8: second implementation, docs, release (€4,800)

Duration: about 6 months, part-time.

<!-- 1879 von höchstens 4000 Zeichen -->

### Does the project have other funding sources, both past and present? (max. 1000 characters)


No funding so far; the existing components (sedat, seda, tannbru, M-Con) were self-financed. Two further proposals are submitted to NLnet in this round with strictly separate scope: (B, CodeSupply) embedded SBOM and VEX tooling, (C, Restack) bank and parcel-service simulators. An application to the Austrian Research Promotion Agency (FFG) is planned for the shop's business workflows (checkout, approvals, delivery handover), which use this journal but do not fund its development. Every hour is booked to exactly one project.

<!-- 528 von höchstens 1000 Zeichen -->

### Compare your own project with existing or historical efforts (max. 4000 characters)


- **immudb** (Codenotary, Apache-2.0) is a tamper-evident database with Merkle proofs. It is a separate system: the application writes business data to its database and events to immudb. If one write fails, the two disagree. PQ-Journal puts the journal inside PostgreSQL, in the same transaction, so there is no gap. It also uses no post-quantum signatures.
- **Certificate Transparency / Trillian / Tessera** provide verifiable logs with Merkle trees (RFC 9162). They are built for public, high-volume logs run by large operators, not for books of a single company, and do not bind log entries to business transactions.
- **pgaudit and trigger-based audit tables** record changes but are writable by the database owner and carry no cryptographic seal.
- **Fiscal cash register rules** (Austria's RKSV, Germany's TSE) use signatures per receipt, but are tied to cash sales and to certified hardware or services; they do not cover the full business journal and use classical algorithms only.
- **Blockchain-based notarisation** adds external dependencies, fees and energy use; for a single company a signed Merkle root in WORM storage plus optional qualified time stamps achieves the same evidential value.
- **Post-quantum signatures** (ML-DSA, FIPS 204, August 2024) are standardised, but we found no open-source bookkeeping or shop system that uses them for long-lived business records.

Our research (9 Dec 2026) found no open-source implementation combining: journal in the same transaction as the business change, hash chain, daily Merkle seal, hybrid classical/post-quantum signatures and a customer-side offline verifier with per-document proofs. PQ-Journal fills exactly this gap and is reusable by any PostgreSQL application (ERP, accounting, health records, public registers).

<!-- 1786 von höchstens 4000 Zeichen -->

### What are significant technical challenges you expect to solve during the project? (max. 4000 characters)


1. **Same transaction without becoming a bottleneck.** Every business change must append to one chain. We serialise only the append (advisory lock, short critical section) and measure throughput; the target is small businesses (hundreds of events per hour), but the design must degrade gracefully and document limits.
2. **Byte-exact, future-proof hashing.** JSON canonicalisation (RFC 8785) has edge cases (numbers, Unicode). We avoid floats entirely (integer cents), define a domain-separated header, version the contract and publish test vectors so that independent implementations agree bit for bit.
3. **Privacy and erasure.** GDPR erasure requests must not break the chain. Entries carry references and salted hashes, never personal data in clear; personal data lives in normal tables that can be deleted while the proof of the business event remains.
4. **Dual signatures and key lifecycle.** Both Ed25519 and ML-DSA-65 are mandatory; a seal is valid only if both verify. Keys rotate; the key history is itself sealed so that old seals remain verifiable after rotation or compromise of one algorithm.
5. **Young ML-DSA libraries.** We select a library after review (constant-time behaviour, test vectors from NIST ACVP), wrap it behind a small interface and keep it replaceable.
6. **Separation of powers.** Whoever holds both the database and the signing key could rewrite and re-seal. The signer runs on a separate host, signs only well-formed requests that extend the previous sealed range, and logs every signature.
7. **Verification in the browser.** The verifier must run offline in WebAssembly, small enough to load on a phone, without sending documents anywhere.
8. **Forward compatibility.** Unknown future event types must still be verified, never dropped; older verifier versions must report "unknown type, chain valid" rather than fail.

<!-- 1855 von höchstens 4000 Zeichen -->

### Describe the ecosystem of the project, and how you will engage with relevant actors and promote the outcomes (max. 2000 characters)


Users: small companies and their tax advisers, auditors, developers of open-source ERP and shop software on PostgreSQL, and public bodies that need verifiable registers. The hash contract and test vectors are published under CC0 so others can implement verifiers in any language. We will:

- publish the crates on crates.io and the verifier as a static web page anyone can host;
- write a short guide "adding a tamper-evident journal to your PostgreSQL app";
- present the approach to the PostgreSQL community (mailing list, a talk at a PGConf.EU or FOSDEM devroom) and to Austrian tax advisers via the chamber of commerce network;
- offer the verifier to the PQC migration community as a real-world ML-DSA use case;
- use it in production in PPCShop from day one (a live reference).

<!-- 783 von höchstens 2000 Zeichen -->

### Use of generative AI

«Wahrheitsgemäß ausfüllen. Vorschlag:» Yes. The text of this proposal was drafted with the help of Claude (Anthropic) from the applicant's own German specification and then reviewed and edited by the applicant. The specification itself was written over several weeks in dialogue with Claude and reviewed independently. Code will be written by the applicant with AI coding assistants; all AI-assisted code is reviewed, tested and marked in commit messages. «Prompts: auf Verlangen beilegen, z. B. die Aufträge an Claude vom Dezember 2026.»

### Contact and organisation

«Name, E-Mail, Telefon, Land: Austria. Organisation: Einzelunternehmen Ing. Wolfgang Preier, Penguin Power Communication (O-96). Art: SME/Micro-enterprise.»

## NLnet proposal B – CodeSupply: supply-chain evidence for micro-manufacturers (embedded SBOM, VEX, update proofs)

German summary: Antrag B für NLnet **CodeSupply** (Frist 3.1.2027, 12:00 MEZ) zu [N-05](../neuheiten/N-05-herstellerpflichten-kmu.md) und [Kap. 46](../docs/46-lieferkette-sicherheitsnachweise.md). Gefördert wird nur der **Software-Metadaten-Teil** (Stücklisten, Herkunft, Schwachstellen, Nachweise), nicht die übrige Herstellerakte. Platzhalter in «…» trägt Wolfgang ein. Hintergrund: [Technische Gesamtbeschreibung](../foerderung/technische-gesamtbeschreibung.md) §5.4.

---

### Thematic call

CodeSupply

### Proposal name

Evidence Kit: from embedded SBOM to signed VEX and CRA security file for small manufacturers of software-bearing products

### Website / wiki

https://github.com/WPreier/ShopPlan (chapter 46); code repository to be created as `evidence-kit` (working title)

### Abstract (max. 1000 characters)


From 11 September 2026 the EU Cyber Resilience Act requires manufacturers to report actively exploited vulnerabilities within 24 hours, and from December 2027 to keep SBOMs and technical files. Large vendors have teams; a one-person company that ships a few hundred devices or a Rust service has a folder. Evidence Kit turns existing open tools into one reproducible pipeline: every binary carries its dependency list (cargo auditable), CycloneDX 1.6 SBOMs for programs, images and hardware, reproducible builds on two independent builders, SLSA provenance and a release manifest signed with Ed25519 and ML-DSA-65. A daemon matches every shipped SBOM against OSV, EUVD, NVD, CISA KEV, EPSS and CSAF feeds, keeps OpenVEX statements with justification, and produces the CRA security file and per-device update proofs. Metadata answers "which customer device contains which vulnerable component" in seconds. Apache-2.0; schemas and mappings CC0.

<!-- 942 von höchstens 1000 Zeichen -->

### Have you been involved with projects or organisations relevant to this project before? (max. 2000 characters)


I run Penguin Power Communication, a small Austrian IT company that assembles servers and network devices and operates services for business customers; under EU law this makes it a manufacturer of products with digital elements. I wrote sedat (Rust reverse proxy with hybrid post-quantum TLS, 220 tests), seda, tannbru and M-Con, and designed ShopPlan, a public 47-chapter specification for a shop with full manufacturer obligations (CRA, packaging regulation PPWR, product safety GPSR, batteries and WEEE, AI Act) built into its workflows. The CRA requirements analysed there (Annex I and VII, Art. 13, 14) are the basis of this proposal.

«Optional: Referenzen, Kunden, frühere Sicherheitsarbeit»

<!-- 698 von höchstens 2000 Zeichen -->

### Requested amount

€ 36,000

### Explain what the requested budget will be used for (max. 4000 characters)


Work by the applicant at €75/h. A second build machine exists; no hardware requested.

| Task | Effort | Cost |
|---|---|---|
| T1 Build pipeline: cargo auditable, cargo cyclonedx (CycloneDX 1.6), syft for system images; hardware BOM schema for assembled devices (serial number → firmware → SBOM); one combined product SBOM per delivered device | 72 h | €5,400 |
| T2 Reproducible builds on two independent builders, automatic bit-for-bit comparison, documented deviations | 56 h | €4,200 |
| T3 Provenance: in-toto attestations, SLSA Build L3 level for a self-hosted builder; release manifest with all SBOMs and hashes, dual-signed Ed25519 + ML-DSA-65; verifier | 64 h | €4,800 |
| T4 `vuln` daemon: feed readers for OSV, EUVD, NVD, CISA KEV, EPSS, CSAF advisories; normalisation to package URL (purl) and CPE; matching against the SBOM inventory of all shipped versions and devices | 96 h | €7,200 |
| T5 VEX workflow: OpenVEX and CSAF VEX statements (affected, not_affected with justification, fixed, under_investigation), review queue, publication feed | 56 h | €4,200 |
| T6 Evidence generator: CRA security file per release (Annex VII structure), update proofs per device, draft early-warning and notification texts with deadline timers (24 h / 72 h / 14 days) | 72 h | €5,400 |
| T7 Documentation, example project, tests against public sample data, fixes after NGI security review | 64 h | €4,800 |
| **Total** | **480 h** | **€36,000** |

Milestones:
1. T1+T2 SBOM and reproducible builds (€9,600)
2. T3 provenance and signed manifest (€4,800)
3. T4+T5 vulnerability matching and VEX (€11,400)
4. T6+T7 evidence generator, docs, release (€10,200)

Duration about 7 months.

<!-- 1689 von höchstens 4000 Zeichen -->

### Does the project have other funding sources, both past and present? (max. 1000 characters)


None so far. Parallel NLnet proposals with separate scope: (A) tamper-evident journal with post-quantum seals, (C) bank and parcel simulators. Evidence Kit only uses A's signer interface; if A is not funded, a plain signing tool is used. A planned FFG application covers shop business workflows only (checkout, approvals, delivery), not this tooling. Each hour is booked to exactly one project.

<!-- 394 von höchstens 1000 Zeichen -->

### Compare your own project with existing or historical efforts (max. 4000 characters)


Evidence Kit does not reinvent the building blocks; it connects them for a user group they do not serve today.

- **CycloneDX, SPDX, syft, cargo cyclonedx, cargo auditable** produce SBOMs. They stop at the file; nobody tracks which SBOM is on which customer's device.
- **OWASP Dependency-Track** consumes SBOMs and matches vulnerabilities. It is a Java server aimed at organisations with security teams; it does not handle hardware BOMs per serial number, reproducible-build checks, CRA evidence or update proofs per device.
- **OSV-Scanner, Grype** scan single artefacts on demand, without inventory or VEX history.
- **Sigstore / cosign, in-toto, SLSA tooling** provide signing and provenance, but rely on external transparency services; for a manufacturer that must keep evidence for 10 years, local dual signatures (classical + post-quantum) and an own sealed journal are more robust.
- **Commercial CRA compliance platforms** (several appeared in 2025–2026) are SaaS, closed, priced for mid-size firms.

Our research (9 Dec 2026) found no open-source tool that links hardware serial numbers, embedded SBOMs, reproducible builds, VEX and generated CRA evidence in one data model sized for a micro-enterprise. Evidence Kit is designed so that any small manufacturer with a Rust or Linux-image product can run it on one machine.

<!-- 1331 von höchstens 4000 Zeichen -->

### What are significant technical challenges you expect to solve during the project? (max. 4000 characters)


1. **Identity of components across feeds.** OSV uses ecosystems and purl, NVD uses CPE, EUVD and CSAF have their own product trees. Wrong mapping means false silence. We build and publish (CC0) a mapping table with tests and report unmapped components explicitly as "unknown", never as "not affected".
2. **Hardware plus software per serial number.** A delivered server has firmware, an OS image and our services. We model a product SBOM as a composition of referenced SBOMs with hashes, so a later firmware update creates a new, verifiable composition for that device.
3. **Reproducibility in practice.** Timestamps, paths and linker order break bit-for-bit builds. We pin toolchains, normalise paths and document every residual difference instead of hiding it.
4. **VEX quality.** "Not affected" must carry a justification (code not present, not reachable, mitigated). We provide a review queue and keep the history so that an auditor sees who decided what and when.
5. **Deadlines.** CRA Art. 14 requires an early warning within 24 hours of awareness. The daemon must raise the clock from the first matching KEV entry, survive restarts and never lose a timer.
6. **Long-term verifiability.** Evidence must be checkable for 10 years; we sign manifests with Ed25519 and ML-DSA-65 and store the key history.
7. **Small footprint.** Everything must run on a single small server with daily feed updates and stay understandable for a one-person team.

<!-- 1447 von höchstens 4000 Zeichen -->

### Describe the ecosystem of the project, and how you will engage with relevant actors and promote the outcomes (max. 2000 characters)


Target users: micro and small manufacturers, integrators and open-source maintainers who become CRA "manufacturers" or must support them. We will contribute mapping fixes upstream to the CycloneDX, OpenVEX and OSV projects, publish example pipelines for Rust and Debian-based images, write a guide "CRA evidence on one machine", present it to the Austrian chamber of commerce IT section and at FOSDEM (SBOM/supply-chain devroom), and run it in production at PPC as a live reference with public VEX feeds.

<!-- 504 von höchstens 2000 Zeichen -->

### Use of generative AI

«Wahrheitsgemäß ausfüllen, wie in Antrag A.» Yes; this text was drafted with Claude (Anthropic) from the applicant's German specification and reviewed by the applicant. AI-assisted code will be reviewed, tested and marked.

### Contact and organisation

«wie Antrag A»

## NLnet proposal C – Restack: controllable open simulators for EBICS banking and parcel services

German summary: Antrag C für NLnet **Restack** (Frist 3.1.2027, 12:00 MEZ) zu [N-06](../neuheiten/N-06-simulatoren-bank-paket.md); Code liegt bereits im Repository ShopTest (42 Tests grün). Gefördert wird der Ausbau zu einem allgemein nutzbaren Werkzeug. Platzhalter in «…» trägt Wolfgang ein. Hintergrund: [Technische Gesamtbeschreibung](../foerderung/technische-gesamtbeschreibung.md) §5.2 und §5.5.

---

### Thematic call

Restack

### Proposal name

OpenSim-Commerce: fault-injectable simulators of an EBICS bank and a parcel carrier with a shared controllable clock

### Website / wiki

https://github.com/WPreier/ShopTest «Repository vor Einreichung öffentlich stellen»

### Abstract (max. 1000 characters)


Payments and shipping are where small online businesses lose money when something goes wrong, yet these paths are almost never tested: banks rarely offer EBICS test access, carriers only limited sandboxes, and neither lets you trigger the failures that matter (webhook never arrives, duplicate file, reversal after 8 weeks, timeout while creating a shipment). OpenSim-Commerce provides two open simulators in Rust: a virtual bank speaking EBICS with ISO 20022 messages (camt.053/054, pain.001/002/008, standard reason codes, duplicate detection, returns) and a virtual parcel carrier (OAuth, idempotency keys, labels, webhooks out of order, returns, billing, outages). A control API injects any documented fault, and a shared clock lets tests jump days or weeks ahead so deadlines expire in seconds. A working prototype exists (42 tests). This project turns it into a reusable, documented tool with conformance profiles. Apache-2.0.

<!-- 932 von höchstens 1000 Zeichen -->

### Have you been involved with projects or organisations relevant to this project before? (max. 2000 characters)


I run Penguin Power Communication, an Austrian IT company, and develop its open infrastructure in Rust and Go (sedat reverse proxy with hybrid post-quantum TLS, seda, tannbru, M-Con). For my own shop I specified 36 business workflows, each with planned outcomes for cancel, timeout, error and completion (ShopPlan chapter 47), and built the first version of these simulators (ShopTest, December 2026) to test them. I work with SEPA direct debits and bank files for business customers in Austria.

«Optional: Erfahrung mit Banken, Paketdiensten, Referenzen»

<!-- 556 von höchstens 2000 Zeichen -->

### Requested amount

€ 24,000

### Explain what the requested budget will be used for (max. 4000 characters)


Work by the applicant at €75/h.

| Task | Effort | Cost |
|---|---|---|
| T1 Core: shared clock (business-day calendars per country, holidays), fault profiles as files, control API documented with OpenAPI, deterministic seeds for repeatable runs | 40 h | €3,000 |
| T2 Bank: complete EBICS 3.0 order types for upload/download (BTU/BTD) with realistic key handling (replacing today's simplified crypto), camt.052/053/054, pain.001/002/008, status reports, R-transactions (returns, refunds, rejects) with ISO reason codes, SEPA timelines (D-1, 8 weeks / 13 months) | 96 h | €7,200 |
| T3 Carrier: generic carrier model (shipment, label PDF/ZPL, pickup, tracking events, returns, service points, invoices) with profiles for typical European APIs; webhooks with duplicates, reordering and signature checks | 64 h | €4,800 |
| T4 Conformance profiles: record real responses (anonymised) from partner test systems and replay; diff tool that reports where the simulator differs from the real partner | 40 h | €3,000 |
| T5 Test harness: client library and examples for Rust, plus language-neutral HTTP usage; example test suites for "webhook never arrives", "duplicate payment file", "reversal after delivery", "carrier timeout on create" | 40 h | €3,000 |
| T6 Packaging (container image, static binary), documentation, tutorial, fixes after NGI security review | 40 h | €3,000 |
| **Total** | **320 h** | **€24,000** |

Milestones:
1. T1+T2 bank simulator complete (€10,200)
2. T3 carrier simulator complete (€4,800)
3. T4+T5 conformance profiles and harness (€6,000)
4. T6 release and docs (€3,000)

Duration about 5 months.

<!-- 1629 von höchstens 4000 Zeichen -->

### Does the project have other funding sources, both past and present? (max. 1000 characters)


None; the prototype was self-financed. Parallel NLnet proposals with separate scope: (A) tamper-evident journal, (B) supply-chain evidence. A planned FFG application covers the shop's business workflows, which are tested with these simulators but whose development is separate. Each hour is booked to exactly one project.

<!-- 321 von höchstens 1000 Zeichen -->

### Compare your own project with existing or historical efforts (max. 4000 characters)


- **GNU Taler LibEuFin** (libeufin-bank, libeufin-nexus, libeufin-ebisync) is the closest open project: a bank-like service and an EBICS client used for Taler's integration with real banks. It focuses on connecting Taler to banks, not on simulating a bank counterpart with injectable faults and a movable clock for third-party test suites. We will reuse its knowledge where possible and offer our conformance recordings back.
- **Bank sandboxes** (where available) are closed, reset rarely, follow real time and cannot produce rare failures on demand.
- **Carrier sandboxes** are per vendor, often limited to label creation, and never send out-of-order or duplicate webhooks deliberately.
- **Generic mock servers** (WireMock, Prism, Mockoon) replay HTTP responses but have no domain logic: no account balances, no SEPA deadlines, no shipment state machine.
- **Payment provider test modes** (e.g. Stripe) are excellent but cover only that provider.

Our research (9 Dec 2026) found no open, controllable simulator pair for EBICS banking and parcel services with fault injection and a shared clock. OpenSim-Commerce lets any small merchant, ERP or accounting project test its failure handling before real money moves.

<!-- 1217 von höchstens 4000 Zeichen -->

### What are significant technical challenges you expect to solve during the project? (max. 4000 characters)


1. **Faithfulness.** A simulator is only useful if it behaves like the real partner. Conformance profiles record real test-system answers and a diff tool shows deviations; every documented deviation becomes a test.
2. **Time.** SEPA and carrier processes depend on business days, cut-off times and holidays. The shared clock must move all simulators and the system under test consistently, including scheduled jobs, without real waiting.
3. **EBICS security without a certificate authority.** EBICS uses key pairs exchanged by INI/HIA letters; we implement this realistically but self-contained, so tests need no external infrastructure.
4. **Idempotency semantics.** Real partners differ: some accept a duplicate file technically and reject it later (pain.002 with DU01), some return 409. The simulator must reproduce both so client code learns to reconcile instead of retrying blindly.
5. **Out-of-order events.** Webhooks may arrive twice, late or reversed ("delivered" before "in transit"). Fault profiles must generate these deterministically from a seed.
6. **Usability.** Testers should describe a scenario in a few lines (profile file) rather than code.

<!-- 1161 von höchstens 4000 Zeichen -->

### Describe the ecosystem of the project, and how you will engage with relevant actors and promote the outcomes (max. 2000 characters)


Users: developers of open-source shops, ERP and accounting tools (e.g. projects in the Rust, PHP and Python ecosystems), payment and banking integrators, and teaching (realistic banking exercises without real money). We will publish container images, write integration examples, contact the GNU Taler and other open ERP communities to exchange conformance data, and present at FOSDEM. PPCShop runs its full failure-scenario suite (RF-01..RF-21) against the simulators in CI as a public reference.

<!-- 496 von höchstens 2000 Zeichen -->

### Use of generative AI

«Wahrheitsgemäß ausfüllen, wie in Antrag A.» Yes; the prototype code and this text were produced with AI assistance (Claude, Anthropic) under the applicant's direction and reviewed by the applicant.

### Contact and organisation

«wie Antrag A»

## FFG Basisprogramm Kleinprojekt: Projektbeschreibung (Entwurf)

**Projekttitel:** Rückfallsichere Geschäftsabläufe für den B2B-Onlinehandel von Kleinstunternehmen (Arbeitstitel „PPCShop-Abläufe“)
**Antragsteller:** Einzelunternehmen Ing. Wolfgang Preier, Penguin Power Communication, oder die GmbH, je nach Ergebnis des FFG-Erstgesprächs (O-96: frei wählbar)
**Laufzeit:** 12 Monate, Beginn «Monat 2027»
**Stand:** Plan 1.0.16, 9. Dezember 2026. Gliederung nach der FFG-Vorlage „Projektbeschreibung Basisprogramm“ [T-45]; Programmregeln [T-44]. Platzhalter in «…» ergänzt Wolfgang ([Checkliste](../foerderung/checkliste-einreichung.md)).

Technischer Hintergrund und Zusammenhänge: [Technische Gesamtbeschreibung](../foerderung/technische-gesamtbeschreibung.md). Fachliche Grundlage: [Kap. 47 Abläufe und Rückfälle](../docs/47-ablaeufe-rueckfaelle.md) und die Neuheiten [N-01](../neuheiten/N-01-gebundene-kasse.md), [N-03](../neuheiten/N-03-uebergabe-qr-passkey.md), [N-04](../neuheiten/N-04-b2b-freigaben.md), [N-07](../neuheiten/N-07-rueckfall-vertrag.md), optional [N-08](../neuheiten/N-08-lokale-ki-gepruefte-werkzeuge.md).

---

### 1. Firmenbeschreibung

Penguin Power Communication (PPC) ist ein IT-Unternehmen in 7441 Pilgersdorf (Burgenland) mit den Gewerben Handel und Handelsagentur sowie IT-Dienstleistungen. PPC verkauft und baut IT-Geräte (Server, Netzwerk), betreibt Dienste für Geschäftskunden und bietet Wartung und Abos an. Rund 90 % der Kunden sind Firmen. PPC beschäftigt «Anzahl» Mitarbeiter; Inhaber Ing. Wolfgang Preier entwickelt die Software selbst.

Eigene Vorleistungen, die das Projekt nutzt (selbst finanziert, nicht Teil der Förderung): der Eingangsdienst **sedat** (Rust, TLS 1.3 mit hybridem Post-Quanten-Schlüsselaustausch, 220 automatische Tests), der statische Server **seda**, das Kontaktformular **tannbru**, die Mail-Warteschlange **M-Con**, sowie ein öffentlicher, unabhängig geprüfter Plan mit 47 Kapiteln (Repository ShopPlan).

«Umsatz, Mitarbeiter, Gründungsjahr, KMU-Status nach EU-Definition (Kleinstunternehmen)»

### 2. Projektbeschreibung

#### 2.1 Ziele

Hauptziel: Ein Kleinstunternehmen soll im Onlinehandel mit Firmenkunden **jeden Geschäftsablauf so sicher abwickeln wie ein Großbetrieb**, ohne eigene IT-Abteilung. Konkret:

| Ziel | Messgröße am Projektende |
|---|---|
| Z1 Keine Bestellung zu einem Preis oder einer Bedingung, die der Kunde nicht gesehen hat | 0 Abweichungen in 21 Rückfall-Szenarien (RF-01 bis RF-21) und im Pilotbetrieb |
| Z2 Firmenkunden bestellen mit Budgets und Freigaben ohne Medienbruch | Freigabe in höchstens 2 Werktagen (O-91), Preis ab dem Bestellbutton festgeschrieben (O-93) |
| Z3 Übergabe der Ware nachweisbar ohne eigene Zusteller-Hardware | jede Zustellung mit kryptografischer Bestätigung (Passkey) im Journal |
| Z4 Jeder der 36 Abläufe endet geplant: Abbruch, Zeitüberschreitung, Fehler oder Abschluss | 100 % der Abläufe mit automatischem Test je Rückfall |
| Z5 Pilotbetrieb bei PPC | 3 Monate Echtbetrieb mit «Anzahl» Firmenkunden |

#### 2.2 Stand der Technik

- **Shop-Systeme** (Shopware, WooCommerce, Magento, Shopify) prüfen den Warenkorb beim Bestellen neu und melden Fehler als Liste [T-31], [T-32]. Sie zeigen aber nicht die **Folgen** einer Änderung (z. B. dass ein billigerer Artikel die Bestellung unter die Grenze der kostenlosen Zustellung drückt) und binden die Bestellung nicht an den gesehenen Stand.
- **B2B-Freigaben** gibt es in großen Beschaffungssystemen (SAP Ariba, Coupa) mit OCI/cXML. Für Kleinstunternehmen sind sie zu teuer; Shop-Plugins bieten meist nur „Bestellung wartet auf Freigabe“ ohne Fristen, Preisschutz oder Gleichstellung von Kunden- und Händler-Admin.
- **Zustellnachweise** liefern Paketdienste mit eigener Hardware; ein kleiner Händler mit eigener Zustellung hat nur Papier.
- **Fehlerbehandlung** in Shops beschreibt meist den Erfolgsweg; Zeitüberschreitungen und unklare Antworten von Zahlungs- und Paketpartnern führen zu Doppelbuchungen oder hängenden Bestellungen. Muster wie Idempotenzschlüssel und Sagas sind bekannt [T-16], [T-29], aber nicht als vollständiger Vertrag für alle Abläufe eines Shops umgesetzt.
- Recherche 9.12.2026: keine quelloffene Lösung bekannt, die diese vier Teile verbindet (Einzelheiten in N-01, N-03, N-04, N-07, jeweils §3).

#### 2.3 Neuheit und Schutz

| Neuheit | Kern |
|---|---|
| N-01 gebundene Kasse | Bestellung gilt nur für den gesehenen Kassenstand (Version + Prüfsumme); Prüfkette K-01 bis K-20 wird beim Klick neu gerechnet; jede Abweichung samt Folgen wird gezeigt; Kunde entscheidet je Position (annehmen, löschen, in Bestellliste, Menge ändern, Angebot) |
| N-04 zweistufige B2B-Freigabe | Freigaberecht je Account beim Kunden hinterlegt und sichtbar; Kunden-Admin und PPC-Admin dem Entscheider gleichgestellt; Preis ab Bestellbutton festgeschrieben; Fristen 14 Tage Kunde, 2 Werktage PPC; **Sofortannahme** für ausgewählte Kunden auf Rechnung oder SEPA (O-92) |
| N-03 Übergabe mit QR und Passkey | QR-Code enthält nur eine zufällige, widerrufbare Adresse; Zusteller und Empfänger bestätigen mit Passkey; Bestätigung als Signatur im Journal |
| N-07 Rückfall-Vertrag | jeder Ablauf hat vier geplante Ausgänge, zehn Grundregeln, Fristenlauf jede Minute, Abgleichlauf statt blinder Wiederholung, je Rückfall ein Test |

**Schutz:** Die Ergebnisse werden unter Apache-2.0 veröffentlicht. Der Wettbewerbsvorteil von PPC liegt im Betrieb, im Vorsprung und in der Erfahrung, nicht in Patenten. «Falls gewünscht: Marke „PPCShop“ anmelden.»

#### 2.4 Nutzen, Umwelt und Gesellschaft

- **Kunden:** keine bösen Überraschungen beim Preis, nachvollziehbare Freigaben, prüfbare Zustellung.
- **PPC:** weniger Handarbeit bei Fehlern, weniger Forderungsausfälle (Annahme erst nach Zahlung oder Freigabe), Grundlage für Wachstum ohne zusätzliches Büropersonal.
- **Andere Kleinstunternehmen:** übertragbare, offene Abläufe.
- **Umwelt:** eigene Touren mit Routenplanung und Elektrofahrzeugen bündeln Lieferungen; Verpackung nach PPWR mit Kartonvorschlag (Eigenleistung, [Kap. 45](../docs/45-ppwr-verpackung.md)).
- **Barrierefreiheit:** Änderungsdialog der Kasse nach EN 301 549 / WCAG 2.2 AA.

#### 2.5 Risiken und Lösungswege

Häufigster Ablehnungsgrund laut FFG ist **unterschätztes Entwicklungsrisiko** [T-45]. Darum hier ausdrücklich:

| Risiko | Wahrscheinlichkeit | Auswirkung | Gegenmaßnahme |
|---|---|---|---|
| R1 Prüfkette mit 20 Regeln wird widersprüchlich (eine Korrektur löst die nächste aus) | mittel | hoch | Regeln als reine Funktionen, Neuberechnung bis Fixpunkt mit Obergrenze 5 Runden, Eigenschaftstests mit Zufallswarenkörben |
| R2 Kunden verstehen den Änderungsdialog nicht | mittel | mittel | Prototyp mit 5 Pilotkunden, Nutzertest vor AP2-Ende, einfache Sprache |
| R3 Passkey-PRF auf Zusteller-Handys nicht überall verfügbar | mittel | mittel | Prüfung früh (Monat 2); Rückfall: Passkey ohne PRF + Gerätebindung |
| R4 Partner (Zahlungsdienst, Bank, Paket) verhalten sich anders als dokumentiert | hoch | hoch | Tests gegen Simulatoren (eigene Vorleistung bzw. NLnet C), danach Abnahme gegen echte Testzugänge |
| R5 Rechtliche Änderungen (Verbraucherrecht, Omnibus) während der Laufzeit | mittel | niedrig | Regeln als Daten, vierteljährlicher Regelungsradar |
| R6 Ein-Personen-Entwicklung, Ausfall des Entwicklers | mittel | hoch | Planwert = Modulwochen × 2; vollständige Spezifikation öffentlich; tägliche lokale Sicherung; «Vertretung nennen» |
| R7 Leistung bei Spitzen | niedrig | mittel | Mengengerüst klein (100 Bestellungen/Tag); Lasttest mit 10-facher Spitze |

### 3. Arbeits- und Zeitplan

#### 3.1 Balkenplan (Monate 1 bis 12)

| AP | Titel | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| AP1 | Projektmanagement, Verwertung | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ |
| AP2 | Rückfall-Vertrag: Fristenlauf, Abgleichlauf, Zustände (N-07) | ■ | ■ | ■ | | | | | | | | | |
| AP3 | Gebundene Kasse und Prüfkette (N-01) | | ■ | ■ | ■ | ■ | | | | | | | |
| AP4 | B2B-Freigaben und Sofortannahme (N-04) | | | | | ■ | ■ | ■ | | | | | |
| AP5 | Übergabe mit QR und Passkey (N-03) | | | | | | | ■ | ■ | ■ | | | |
| AP6 | Integration, Rückfalltests RF-01 bis RF-21, Pilotbetrieb | | | | ■ | | | | | ■ | ■ | ■ | ■ |
| AP7 | optional: lokale KI mit geprüften Werkzeugen (N-08) | | | | | | | | | | ■ | ■ | |

#### 3.2 Arbeitspakete im Detail

| AP | Inhalt | Ergebnis (Meilenstein) | Stunden |
|---|---|---|---|
| AP1 | Planung, Zeiterfassung je AP, Abgrenzung zu NLnet, Berichte, Veröffentlichung | Zwischen- und Endbericht | 80 |
| AP2 | Zustandsmodell aller 36 Abläufe, Fristenlauf (jede Minute), Abgleichlauf für unklare Partnerantworten, Reservierungen mit Ablaufzeit, Schreibstopp | M1 (Monat 3): alle Zeitgrenzen aus O-91 automatisch wirksam, RF-07 bis RF-10 grün | 240 |
| AP3 | Kassenstand mit Version und Prüfsumme, Prüfkette K-01 bis K-20, Änderungsdialog mit Folgen, Bestellliste, Bestellen in einer Transaktion, Preisfestschreibung | M2 (Monat 5): RF-01 bis RF-06 und RF-17 grün, Nutzertest mit 5 Kunden | 360 |
| AP4 | Freigaberecht je Account, Budgets, Kunden- und PPC-Freigabe, Fristen und Erinnerungen, Sofortannahme, Gleichstellung der Admins | M3 (Monat 7): RF-09, RF-12, RF-21 grün, Firmenkunden-Pilot | 240 |
| AP5 | QR-Etikett mit zufälliger Adresse, Paketseite, Signierseite für Empfänger, Zustellseite mit Passkey, Journal-Eintrag | M4 (Monat 9): Zustellung in echter Tour | 200 |
| AP6 | Gesamtintegration, Simulator-Tests, Barrierefreiheit, Lasttest, Pilotbetrieb 3 Monate, Fehlerbehebung | M5 (Monat 12): Pilotbericht, Abnahme Z1 bis Z5 | 320 |
| AP7 | optional: KI-Begleittexte für Freigaben und Angebote, Zahlenprüfung des Ergebnisses | M6 (Monat 11): Prüfsatz bestanden | 120 |
| | **Summe** (ohne AP7: 1.440) | | **1.560** |

Die Stundenwerte folgen dem Plan: Modulwochen × 2 ([Kap. 17](../docs/17-umsetzungsplan.md)).

### 4. Ressourcen

#### 4.1 Personal

| Person | Rolle | Anteil | Stunden |
|---|---|---|---|
| Ing. Wolfgang Preier | Projektleitung, Architektur, Entwicklung | «%» | «1.200» |
| «Mitarbeiter» | Tests, Pilotbetrieb, Zustellung | «%» | «360» |

#### 4.2 Partner und Dritte

Keine Kooperationspartner im engeren Sinn (Kleinprojekt ohne Kooperation: Förderquote Kleinunternehmen 45 %). «Option: Kooperation mit einer Hochschule, z. B. für den Nutzertest, erhöht die Quote auf bis 60 % [T-44].» Drittleistungen: «Barrierefreiheitsprüfung extern, ca. … €».

#### 4.3 Ausstattung

Vorhanden: Proxmox-Cluster an zwei Standorten, Testserver, Entwicklungsrechner, Zustellfahrzeuge. Neu (anteilig): «Testhandys für Zusteller, Hardware-Schlüssel».

#### 4.4 Produktion und Folgekosten

Betrieb nach Projektende aus eigenen Mitteln: Server vorhanden, laufende Kosten «… €/Jahr» (Domains, Objektspeicher, Zahlungsdienst-Gebühren).

#### 4.5 Finanzierung

| Kostenart | Betrag |
|---|---|
| Personal «nach FFG-Kostenleitfaden: Gehalt bzw. Unternehmerlohn + Gemeinkosten» | «…» |
| Sach- und Materialkosten | «…» |
| Drittkosten | «…» |
| **Gesamtkosten** | «…» |
| beantragte Förderung (45 %, höchstens 90.000 €) | «…» |
| Eigenmittel | «…» |

Hinweis: Bei der FFG zählen **tatsächliche** Personalkosten nach Kostenleitfaden, nicht der Verrechnungssatz von 75 €/h aus O-83. Für ein Einzelunternehmen gelten eigene Regeln für den Unternehmerlohn; **vorab mit der FFG klären (O-96)**.

### 5. Ökonomisches Potenzial

| Thema | Inhalt |
|---|---|
| Markt | B2B-IT-Handel und Dienstleistungen in Österreich und Nachbarländern; Kunden sind vor allem kleine und mittlere Firmen «Marktzahlen ergänzen» |
| Wettbewerb | große Versandhändler mit vollautomatischem Shop, aber ohne Beratung und Eigenbau; lokale IT-Händler mit Beratung, aber ohne B2B-Funktionen |
| Zielgruppe und USP | Firmenkunden, die Beratung **und** einen verlässlichen Onlinekanal wollen: festgeschriebene Preise, Freigaben, prüfbare Zustellung, Rechnung als E-Rechnung |
| Preis | marktübliche Preise mit Mindestaufschlag und Mindest-Deckungsbeitrag 5 % (O-83) |
| Absatz | Obergrenze Planung 100.000 € Umsatz/Jahr, bis 100 Bestellungen/Tag «Ziel je Jahr ergänzen» |
| Marketing | Bestandskunden, Preisportale, Newsletter ([Kap. 21](../docs/21-marketing.md)) |
| Verwertung der offenen Ergebnisse | Veröffentlichung unter Apache-2.0; Dienstleistung „Einrichtung und Betrieb“ für andere Kleinstunternehmen als mögliches zweites Standbein |

### 6. Unternehmensstrategie und volkswirtschaftliche Aspekte

- **F&E-Strategie:** PPC entwickelt seine Kernsoftware selbst und quelloffen (sedat, seda, ShopPlan). Das Projekt ist der nächste Schritt vom Plan zum Echtbetrieb.
- **Wertschöpfung in Österreich:** Entwicklung, Betrieb und Zustellung im Burgenland; Rechenzentrum in Österreich.
- **Soziale Aspekte:** Zeiterfassung und Standort der Zusteller nur bei geöffneter Seite, mit Information nach ArbVG/AVRAG; keine Verhaltenskontrolle.
- **Gender und Diversität:** «Angaben zu Team und Chancengleichheit»; barrierefreie Oberfläche.
- **Ohne Förderung:** Die Abläufe würden schrittweise neben dem Tagesgeschäft entstehen, mit einer Verzögerung von «ca. 1 bis 2 Jahren», und vermutlich ohne vollständige Rückfalltests und ohne Veröffentlichung.

### 7. Ergänzungen zum Kostenplan

- **Abgrenzung zu NLnet:** Journal mit Siegeln (NLnet A), Lieferketten-Nachweise (NLnet B) und Simulatoren (NLnet C) sind **nicht** Teil dieses Antrags; dieses Projekt **nutzt** sie. Jede Stunde wird genau einem Antrag zugeordnet; die Zeiterfassung führt das AP-Kürzel und den Antrag ([Technische Gesamtbeschreibung §11](../foerderung/technische-gesamtbeschreibung.md)).
- **Eigenleistungen vor Projektbeginn** (sedat, seda, Plan) sind nicht förderbar und nicht angesetzt.
- «Sachkosten im Einzelnen begründen.»

### Quellen

[T-16], [T-29], [T-31], [T-32], [T-44], [T-45] im [Quellenverzeichnis](../quellen/README.md).

## Checkliste vor dem Einreichen

Stand Plan 1.0.16, 9. Dezember 2026. Was Wolfgang vor dem Absenden der Anträge noch **selbst** entscheiden, eintragen oder erledigen muss. Übersicht: [README](../foerderung/README.md).

### 1. Entscheidungen

| Nr. | Frage | Vorschlag | erledigt |
|---|---|---|---|
| O-95 | Stundensatz in den NLnet-Anträgen | 75 €/h (interner Satz O-83); NLnet fragt in Runde 2 nach der Begründung | ☑ entschieden 9.12.2026 |
| O-96 | Antragsteller: Einzelunternehmen oder GmbH | frei wählbar. NLnet: Einzelunternehmen („SME“); FFG: vorher telefonisch klären, ob das Einzelunternehmen förderfähig ist und wie der Unternehmerlohn angesetzt wird | ☑ entschieden 9.12.2026 |
| O-97 | Reihenfolge | NLnet A, B, C bis **3.1.2027, 12:00 MEZ**; FFG danach | ☑ entschieden 9.12.2026 |
| – | Alle drei NLnet-Anträge einreichen oder nur einen? | alle drei, weil getrennt bewertet; jeder steht für sich | ☐ |
| – | Arbeitstitel der neuen Repositories (`pq-journal`, `evidence-kit`, OpenSim-Commerce) | übernehmen oder eigene Namen | ☐ |

### 2. NLnet (je Antrag A, B, C)

1. ☐ **Sicherheitstoken** anfordern: leere Mail an `token-request@nlnet.nl`; das Token kommt per Mail und gehört ins Formular [T-42].
2. ☐ Formular <https://nlnet.nl/propose/> öffnen, **Thematic call** wählen (A und C: Restack, B: CodeSupply).
3. ☐ Felder aus der jeweiligen Datei kopieren: [A](../foerderung/nlnet/A-restack-pqc-journal.md), [B](../foerderung/nlnet/B-codesupply-embedded-sbom-vex.md), [C](../foerderung/nlnet/C-restack-bank-parcel-simulators.md). Die Zeichenzahl steht unter jedem Feld.
4. ☐ Alle Platzhalter «…» ersetzen (Gründungsjahr, Referenzen, Kontakt, Organisationsart).
5. ☐ **KI-Offenlegung wahrheitsgemäß** ausfüllen: Die Texte wurden mit Claude (Anthropic) aus dem eigenen Plan entworfen und von Wolfgang geprüft. NLnet fragt ob, wie und mit welchen Prompts generative KI verwendet wurde (bis 8.000 Zeichen) und ob der Code KI-Code enthält [T-42].
6. ☐ Für Antrag C: Repository **ShopTest öffentlich** stellen (oder Link zu einem öffentlichen Spiegel).
7. ☐ Bestätigungsmail von NLnet aufbewahren.

### 3. FFG Kleinprojekt

1. ☐ Erstgespräch mit der FFG (Basisprogramm) zu O-96 und zur Abgrenzung mit NLnet [T-44].
2. ☐ eCall-Zugang anlegen.
3. ☐ [Projektbeschreibung](../foerderung/ffg/projektbeschreibung-kleinprojekt.md) in die FFG-Vorlage [T-45] übertragen; Platzhalter füllen (Mitarbeiter, Umsatz, Marktzahlen, Personalkosten nach Kostenleitfaden).
4. ☐ Kostenplan im eCall: Personal nach **tatsächlichen** Kosten, nicht 75 €/h.
5. ☐ Abgrenzungssatz zu NLnet stehen lassen; bei Zusage von NLnet die Zusage beilegen.
6. ☐ Optional Kooperationspartner (Hochschule) für höhere Quote.

### 4. Während der Projekte

- ☐ **Zeiterfassung je Arbeitspaket und Antrag** (z. B. `NLnet-A/T3`, `FFG/AP4`), damit keine Stunde doppelt gefördert wird.
- ☐ Meilensteine mit Link auf Commit oder Release belegen (NLnet zahlt je Meilenstein).
- ☐ Ergebnisse unter Apache-2.0 bzw. CC0 veröffentlichen.

### 5. Anlagen, die allen Anträgen helfen

- [Technische Gesamtbeschreibung](../foerderung/technische-gesamtbeschreibung.md) (Deutsch; bei Bedarf Übersetzung für NLnet)
- Grafik [Zusammenhänge](../diagramme/23_zusammenhaenge_foerderung.png)
- Neuheiten [N-01 bis N-08](../neuheiten/README.md)
- Quellen: [Quellenverzeichnis](../quellen/README.md)

## PPCShop einfach erklärt

**Wie ein kleiner Betrieb einen sicheren, ehrlichen Webshop baut – erklärt so, dass es eine Schulklasse versteht.**

Buchfassung zum Plan 1.0.14 (9. Dezember 2026). Autor des Plans: Ing. Wolfgang Preier, Penguin Power Communication (PPC), Pilgersdorf. Text der Buchfassung mit Unterstützung von Claude (KI) erstellt und von PPC geprüft.

### Worum es in diesem Buch geht

Stell dir vor, du betreibst einen kleinen Laden für Computer, Drucker und Netzwerke im Burgenland. Deine Kunden sind vor allem andere Firmen: Tischlereien, Arztpraxen, Steuerberater, Gemeinden. Du möchtest, dass sie auch online bei dir bestellen können. Du könntest einen fertigen Shop mieten. PPC hat sich anders entschieden: einen **eigenen** Shop, der **nichts versteckt**, der **jeden Fehler vorher bedenkt** und der **auch in zehn Jahren noch beweisen kann**, was passiert ist.

Dieses Buch erklärt jede Funktion dieses Shops. Es setzt kein Vorwissen voraus. Fachwörter werden beim ersten Auftreten erklärt und stehen zusätzlich im [Glossar](../buch/20-glossar.md). Wer es genauer wissen will, findet am Ende jedes Kapitels den Weg in den technischen Plan.

### Inhalt

| Kapitel | Thema |
|---|---|
| [1](../buch/01-was-ist-ein-webshop.md) | Was ist ein Webshop, und warum baut PPC einen eigenen? |
| [2](../buch/02-der-weg-einer-bestellung.md) | Der Weg einer Bestellung – eine Geschichte |
| [3](../buch/03-konto-und-anmeldung.md) | Das Kundenkonto: Registrieren, Bestätigen, Anmelden mit Passkey |
| [4](../buch/04-warenkorb-und-kasse.md) | Warenkorb und Kasse: Warum der Shop alles zweimal prüft |
| [5](../buch/05-firmen-und-freigaben.md) | Firmen, Budgets und Freigaben |
| [6](../buch/06-bezahlen.md) | Bezahlen: Karte, Überweisung, Lastschrift, Guthaben, Mahnung |
| [7](../buch/07-ware-und-lieferung.md) | Ware einkaufen, lagern und zustellen |
| [8](../buch/08-zurueckgeben.md) | Wenn etwas zurückgeht: Widerruf, Rückgabe, Erstattung |
| [9](../buch/09-abos-und-hosting.md) | Abos, Hosting und Verträge |
| [10](../buch/10-das-gedaechtnis-des-shops.md) | Das Gedächtnis des Shops: Journal, Hash und Siegel |
| [11](../buch/11-sicherheit.md) | Sicherheit: Türsteher, Schlösser und Quantencomputer |
| [12](../buch/12-wenn-etwas-ausfaellt.md) | Wenn etwas ausfällt: Rückfälle für jeden Ablauf |
| [13](../buch/13-rechnungen-und-steuern.md) | Rechnungen, Buchhaltung und Steuern |
| [14](../buch/14-ppc-als-hersteller.md) | PPC als Hersteller: Pflichten für Geräte und Software |
| [15](../buch/15-verpackung-und-umwelt.md) | Verpackung, Umwelt und Rücknahme |
| [16](../buch/16-ki-im-shop.md) | Künstliche Intelligenz im Shop – hilfreich, aber an der Leine |
| [17](../buch/17-testen.md) | Testen: Wie man Fehler findet, bevor Kunden sie finden |
| [18](../buch/18-betrieb.md) | Betrieb: Überwachung, Updates, Sicherung, Marketing |
| [19](../buch/19-recht-fuer-einsteiger.md) | Recht für Einsteiger: Welche Gesetze ein Shop beachten muss |
| [20](../buch/20-glossar.md) | Glossar |
| – | [Quellenverzeichnis](../quellen/README.md) |

### Für wen

- **Schülerinnen und Schüler** ab etwa 14 Jahren, die wissen wollen, wie Online-Handel hinter den Kulissen funktioniert.
- **Kleine Unternehmen**, die selbst über einen Shop nachdenken.
- **Gutachterinnen und Gutachter** von Förderanträgen, die einen verständlichen Überblick brauchen. Die besonderen Neuerungen sind zusätzlich als eigene Dokumente beschrieben ([Neuheiten](../neuheiten/README.md)).

### Wie dieses Buch gebaut ist

- Jedes Kapitel beginnt mit **„Das Wichtigste in einem Satz“** und endet mit **„Merke“** und **„Zum Nachdenken“** (Fragen für den Unterricht).
- Ein Kasten **„Genauer im Plan“** führt zu den technischen Kapiteln.
- Quellen werden mit Kürzeln wie **[AT-FAGG]** oder **[T-06]** angegeben; sie stehen im [Quellenverzeichnis](../quellen/README.md).

### Als E-Book erzeugen

Die Kapitel sind reines Markdown. Ein E-Book (EPUB) entsteht zum Beispiel mit dem freien Programm Pandoc:

```
pandoc buch/README.md buch/[0-9]*.md quellen/README.md \
  --metadata title="PPCShop einfach erklärt" --metadata lang=de-AT \
  --toc --resource-path=buch:diagramme -o ppcshop-einfach-erklaert.epub
```

**Lizenz der Buchfassung:** CC0 wie die übrige Dokumentation; Quellen Dritter bleiben unter ihren eigenen Bedingungen und werden nur zitiert.

## 1 Was ist ein Webshop, und warum baut PPC einen eigenen?

**Das Wichtigste in einem Satz:** Ein Webshop ist ein Geschäft im Internet; PPC baut einen eigenen, weil er Firmenkunden, Gesetze und Sicherheit besser berücksichtigen soll als ein gemieteter.

### Ein Geschäft, das nie zusperrt

Ein Webshop ist ein Geschäft, das man mit dem Handy oder Computer besucht. Statt Regalen gibt es **Seiten**: eine Seite je Produkt mit Bildern, Beschreibung und Preis. Statt einer Kassa gibt es eine **Kasse** auf dem Bildschirm, und statt eines Verkäufers gibt es Programme, die rechnen, prüfen und Nachrichten schicken.

Hinter den Seiten arbeiten viele Teile zusammen. Man kann sie sich wie Abteilungen eines Betriebs vorstellen:

| Abteilung im echten Laden | Teil im Webshop | Name bei PPC |
|---|---|---|
| Eingangstür mit Türsteher | Eingang, der alle Besucher annimmt und verteilt | **sedat** |
| Schaufenster und Regale | Programm, das fertige Seiten und Bilder ausliefert | **seda** |
| Verkauf und Buchhaltung | „Gehirn“ mit allen Regeln | **ppc-core** |
| Aktenschrank | Datenbank | **PostgreSQL** |
| Kassabuch, das niemand radieren kann | Journal mit Siegeln | **Journal**, ppc-ledger, ppc-signer |
| Briefträger | Mail-Versand | **M-Con** |

### Warum nicht einfach einen fertigen Shop mieten?

Fertige Shops sind für viele Händler gut. PPC hat aber besondere Wünsche:

1. **Firmenkunden:** 90 von 100 Kunden sind Firmen. Dort bestellt oft eine Mitarbeiterin, aber der Chef muss zustimmen. Das soll der Shop können (Kapitel 5).
2. **Ehrlichkeit:** Wenn sich ein Preis ändert, während der Kunde einkauft, soll er das sehen und selbst entscheiden (Kapitel 4).
3. **Beweisbarkeit:** Auch in zehn Jahren soll man zeigen können, wer wann was gekauft hat, ohne dass jemand etwas nachträglich ändern konnte (Kapitel 10).
4. **Datenschutz:** Kundendaten bleiben im eigenen Rechenzentrum, auch die künstliche Intelligenz läuft dort (Kapitel 16).
5. **Hersteller-Pflichten:** PPC baut auch selbst Geräte zusammen und ist damit Hersteller. Neue EU-Gesetze verlangen dafür viel Dokumentation (Kapitel 14).

### Wie groß ist der Shop?

Klein, aber ernst gemeint. PPC plant mit bis zu **1.000 Artikeln** (je bis zu 10 Bildern und einer 3D-Ansicht), bis zu **100 Bestellungen am Tag** als Spitze und bis zu **100.000 € Umsatz im Jahr**. Die Preise kommen von **Distributoren** (Großhändlern) und können sich bis zu zehnmal am Tag ändern.

Die Adresse des Shops ist **ppcshop.online**.

### Merke

- Ein Webshop besteht aus vielen Programmen, die wie Abteilungen zusammenarbeiten.
- PPC baut einen eigenen Shop, weil Firmenkunden, Ehrlichkeit bei Preisen, Beweisbarkeit und Datenschutz besonders wichtig sind.

### Zum Nachdenken

1. Welche Abteilungen eines echten Geschäfts fallen dir noch ein, und wo wären sie im Webshop?
2. Warum könnte es für eine Firma wichtig sein, dass nicht jeder Mitarbeiter alles bestellen darf?

**Genauer im Plan:** [Kap. 00 Übersicht](../docs/00-uebersicht.md), [Kap. 01 Anforderungen](../docs/01-anforderungen.md), [Kap. 02 Architektur](../docs/02-architektur.md), Grafik [Systemarchitektur](../diagramme/01_systemarchitektur.png).

## 2 Der Weg einer Bestellung – eine Geschichte

**Das Wichtigste in einem Satz:** Eine Bestellung geht durch viele Stationen, und an jeder Station ist vorher festgelegt, was passiert, wenn etwas schiefgeht.

### Frau Berger braucht einen Drucker

Frau Berger arbeitet im Büro der Tischlerei Berger in Oberwart. Der alte Drucker ist kaputt. Sie öffnet ppcshop.online und sucht „Laserdrucker Farbe“. Die Suche zeigt ihr passende Geräte. Bei jedem steht der Preis, wie viel sie bei Bezahlung per Überweisung spart, wann das Gerät geliefert werden kann und welche Pflichtangaben es gibt (Hersteller, Energieeffizienz, Sicherheitshinweise).

**Station 1 – Warenkorb.** Sie legt einen Drucker und zwei Tonerkassetten in den Warenkorb. Der Shop merkt sich den Preis, den sie dabei gesehen hat. Weil der Drucker eingerichtet werden muss, kommt automatisch die Leistung „Einrichtung vor Ort“ dazu. Das ist bei PPC Pflicht für Drucker, PCs, Laptops und Server: Sie werden nur komplett mit Einrichtung geliefert.

**Station 2 – Anmeldung.** Frau Berger meldet sich mit ihrem **Passkey** an. Das ist wie ein Schlüssel, der in ihrem Handy steckt: Sie legt den Finger auf den Sensor, fertig, kein Passwort (Kapitel 3).

**Station 3 – Kasse.** Jetzt prüft der Shop **alles noch einmal**: Preise, Lieferkosten, Steuer, ob ihr Monatsbudget reicht, ob PPC der Tischlerei so viel auf Rechnung liefern darf. Während Frau Berger einen Kaffee holt, steigt der Preis des Toners beim Großhändler. Als sie zurückkommt und auf „Zahlungspflichtig bestellen“ klickt, bestellt der Shop **nicht** einfach zum neuen Preis. Er zeigt ihr einen Kasten: „Seit Sie die Kasse geöffnet haben, hat sich etwas geändert.“ Sie sieht den alten und den neuen Preis und kann wählen: annehmen, den Toner löschen, ihn auf eine Bestellliste für später schieben, die Menge ändern oder alles löschen (Kapitel 4).

**Station 4 – Freigabe.** Frau Berger darf im Monat bis 500 € bestellen. Der Drucker kostet mehr. Der Shop schickt deshalb eine Mail an Herrn Berger, den Chef, der das **Freigaberecht** hat. Er gibt mit seinem Passkey frei (Kapitel 5).

**Station 5 – Annahme und Bezahlung.** Jetzt nimmt PPC die Bestellung an und schickt eine Auftragsbestätigung. Die Tischlerei zahlt auf Rechnung (Kapitel 6).

**Station 6 – Einkauf und Lager.** Der Drucker ist nicht im Lager in Pilgersdorf. Der Shop bestellt ihn beim schnellsten günstigen Großhändler. Beim Wareneingang wird er geprüft, die Seriennummer wird erfasst (Kapitel 7).

**Station 7 – Zustellung.** Ein Mitarbeiter von PPC bringt den Drucker, richtet ihn ein und lässt Frau Berger den Empfang bestätigen: Sie scannt den QR-Code am Paket mit ihrem Handy und bestätigt mit ihrem Passkey (Kapitel 7).

**Station 8 – Rechnung und Gedächtnis.** Die Rechnung kommt als PDF und als elektronische Rechnung. Jeder Schritt steht unveränderlich im **Journal** des Shops (Kapitel 10, 13).

### Was wäre, wenn …?

Das Besondere am Plan ist, dass für jede Station vorher aufgeschrieben ist, was in vier Fällen passiert:

| Fall | Beispiel bei Frau Berger | Was der Shop tut |
|---|---|---|
| **Abbruch** | Sie schließt die Kasse, weil sie doch erst den Chef fragen will | Nichts geht verloren: Der Warenkorb bleibt, solange ihre Sitzung läuft, und sie kann ihn als Bestellliste aufheben. |
| **Zeitüberschreitung** | Herr Berger ist zwei Wochen auf Urlaub und gibt nicht frei | Erinnerung nach 2 Werktagen, nach 14 Tagen verfällt die Anfrage; alles Reservierte wird frei. |
| **Fehler** | Der Preis ändert sich, der Großhändler kann nicht liefern, der Server fällt aus | Klare Meldung, Entscheidung durch den Menschen, kein doppeltes Geld, keine verlorene Bestellung. |
| **Ordnungsgemäßer Abschluss** | Drucker übergeben, Rechnung bezahlt | Alles aufgeräumt, alles nachweisbar. |

Diese Regeln stehen für **36 Abläufe** im Plan (Kapitel 12).

![Weg einer Bestellung](../diagramme/02_anfragefluss.png)

### Merke

- Eine Bestellung hat viele Stationen: Warenkorb, Anmeldung, Kasse, Freigabe, Annahme, Einkauf, Zustellung, Rechnung.
- Für jede Station ist festgelegt, was bei Abbruch, Zeitüberschreitung, Fehler und Abschluss passiert.

### Zum Nachdenken

1. Was könnte noch passieren, während Frau Berger Kaffee holt?
2. Warum ist es fair, dass der Shop bei einer Preisänderung nicht einfach weiterbestellt?

**Genauer im Plan:** [Kap. 47 Abläufe und Rückfälle](../docs/47-ablaeufe-rueckfaelle.md), Grafik [Übersicht der Abläufe](../diagramme/12_ablaeufe_uebersicht.png).

## 3 Das Kundenkonto: Registrieren, Bestätigen, Anmelden mit Passkey

**Das Wichtigste in einem Satz:** Bestellen darf nur, wer ein Konto hat und von PPC bestätigt wurde; angemeldet wird am besten mit einem Passkey statt mit einem Passwort.

### Ansehen darf jeder, bestellen nicht

Den Katalog ansehen, suchen, Merklisten anlegen und sogar ein Angebot anfordern kann jeder. **Bestellen** kann nur, wer ein **bestätigtes Konto** hat. Das hat PPC bewusst so entschieden: Laufkundschaft, die einmal kauft und dann Probleme macht, will PPC nicht. Dafür nimmt PPC in Kauf, dass manche Leute abspringen.

### Registrieren

1. Formular ausfüllen: Privat oder Firma, Name, Mail, Telefon, Adresse, bei Firmen die UID-Nummer (die Umsatzsteuer-Identifikationsnummer).
2. Eine kleine Rechenaufgabe für den Computer (**ALTCHA** [T-27]) schützt vor Programmen, die massenhaft falsche Konten anlegen. Menschen merken davon fast nichts.
3. Eine Mail mit Link kommt. Der Link öffnet eine Seite mit einem Knopf; erst der Klick auf den Knopf bestätigt. Warum so umständlich? Manche Mailprogramme öffnen Links automatisch, um sie auf Viren zu prüfen. Würde schon das Öffnen bestätigen, wäre das keine echte Zustimmung.
4. Passkey anlegen (oder Passwort mit Zusatzcode).

### Bestätigen

Bestätigt wird auf einem von mehreren Wegen:

| Weg | Wie | Für |
|---|---|---|
| Admin | ein Mitarbeiter von PPC ruft an oder kennt den Kunden | alle |
| WhatsApp | der Shop zeigt einen Code; der Kunde schickt ihn von seiner Handynummer an PPC | alle |
| UID | die UID wird bei der EU-Datenbank geprüft; Name und Adresse müssen passen | Firmen |
| KI-Anruf (später) | eine KI ruft an, sagt zuerst, dass sie eine KI ist, und lässt einen Code bestätigen | Privat |

### Was ist ein Passkey?

Ein Passwort ist ein Geheimnis, das du **weißt** und eintippst. Man kann es erraten, stehlen oder auf einer gefälschten Seite eingeben. Ein **Passkey** ist anders: Er ist ein **Schlüsselpaar**, das dein Handy oder Computer erzeugt [T-06].

- Der **private Schlüssel** bleibt immer auf deinem Gerät und verlässt es nie.
- Der **öffentliche Schlüssel** wird beim Shop gespeichert.
- Beim Anmelden schickt der Shop eine Zufallszahl. Dein Gerät „unterschreibt“ sie mit dem privaten Schlüssel, nachdem du Finger oder Gesicht gezeigt hast. Der Shop prüft die Unterschrift mit dem öffentlichen Schlüssel.

Stell dir ein Vorhängeschloss vor, das jeder zudrücken, aber nur du öffnen kannst. Der Shop schickt dir eine verschlossene Kiste; nur du kannst sie öffnen und zeigen, was drin ist. Ein Dieb, der die Datenbank des Shops stiehlt, findet nur „Schlösser“, keine Schlüssel. Und eine gefälschte Seite bekommt keine gültige Unterschrift, weil der Passkey an die echte Adresse gebunden ist.

### Firmenkonten

Eine Firma kann mehrere Benutzer haben, jeder mit eigenen Zugangsdaten (geteilte Konten gibt es nicht). Rollen sind z. B. Inhaber, Admin, Besteller, Buchhaltung, Leser. Wer Bestellungen freigeben darf, sieht man auf der Seite „Freigaben“ (Kapitel 5).

### Was, wenn …?

- **… der Bestätigungslink abläuft?** Nach 24 Stunden ist er ungültig; man kann einen neuen anfordern.
- **… man das Handy mit dem Passkey verliert?** Ein Admin von PPC stellt den Zugang nach einem Rückruf wieder her.
- **… man fünfmal falsch eingibt?** 15 Minuten Pause, damit niemand durch Raten hineinkommt.
- **… man lange angemeldet bleibt?** Die Sitzung gilt, solange sie aktiv ist, höchstens 12 Stunden. Schließt man den Browser, sagt er dem Shop meist noch schnell „tschüss“; kommt danach zwei Minuten lang nichts mehr, ist die Sitzung zu Ende. Klappt das nicht (Akku leer, Absturz, Funkloch), merkt es der Shop spätestens nach einer Stunde ohne Lebenszeichen. Warum so umständlich? Eine Webseite ist kein Telefonat: Zwischen zwei Klicks besteht keine Leitung, die beim Auflegen abreißt. Mit der Sitzung wird auch der Warenkorb gelöscht. Wer etwas aufheben will, legt es in eine **Bestellliste**; die bleibt im Konto.

### Merke

- Ansehen darf jeder, bestellen nur bestätigte Kunden.
- Ein Passkey ist sicherer als ein Passwort, weil das Geheimnis nie das Gerät verlässt.

### Zum Nachdenken

1. Warum ist es gefährlich, wenn ein Link schon beim Öffnen etwas bestätigt?
2. Was ist der Unterschied zwischen „etwas wissen“ (Passwort) und „etwas haben“ (Passkey)?

**Genauer im Plan:** [Kap. 20](../docs/20-kundenkonto.md), [Kap. 35](../docs/35-verkauf-firmenfunktionen.md) (Kontobestätigung), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-01 bis A-03), [Kap. 14](../docs/14-sicherheit-pqc.md).

## 4 Warenkorb und Kasse: Warum der Shop alles zweimal prüft

**Das Wichtigste in einem Satz:** Der Shop bestellt nur genau das, was der Kunde gesehen hat; hat sich inzwischen etwas geändert, zeigt er es mit allen Folgen und lässt den Kunden entscheiden.

### Der Warenkorb ist noch kein Kauf

Was im Warenkorb liegt, ist nur gemerkt. Der Warenkorb gehört zur **Sitzung**: Er lebt, solange man angemeldet und der Browser offen ist, höchstens 12 Stunden, und wird danach gelöscht. Was man länger aufheben oder auf einem anderen Gerät weiterverwenden will, kommt in eine **Bestellliste** im Konto. Bei jedem Öffnen rechnet der Shop die Preise neu, denn Preise ändern sich: PPC bekommt die Preise von Großhändlern, bis zu zehnmal am Tag je Artikel.

Man kann in den Warenkorb legen: Artikel, fertige **Pakete** (z. B. „Arbeitsplatz komplett“, nur für Firmen), ganze **Bestelllisten**, **Gutscheine** und **Aktionscodes**. Firmen können sogar eine Liste als Datei (CSV) hochladen.

### Die Kasse ist der Moment der Wahrheit

In der Kasse wird aus „gemerkt“ ein verbindlicher Kauf. Deshalb prüft der Shop hier **zwanzig Dinge** in einer festen Reihenfolge, die **Prüfkette K-01 bis K-20**. Ein paar Beispiele:

| Prüfung | Frage |
|---|---|
| Konto | Ist der Kunde bestätigt und nicht gesperrt? |
| Artikel | Darf er verkauft werden (kein Rückruf)? |
| Preis | Ist der Preis noch derselbe wie vorhin? |
| Menge und Staffel | Gibt es ab 11 Stück einen günstigeren Preis? Gibt es eine Höchstmenge? |
| Verfügbarkeit | Ist die Ware da, und hält der Liefertermin? |
| Aktionscode, Gutschein | Gilt der Code noch? Ist der Gutschein noch nicht eingelöst? |
| Lieferart und Kosten | Unter 100 € kommt ein Paket (25 € plus 10 € je Kilo), darüber liefert PPC je nach Fahrzeit kostenlos |
| Steuer | Stimmt der Steuersatz für das Lieferland? |
| Budget, Grenze | Reicht das Firmenbudget? Liegt die Bestellung unter der Grenze, die PPC ohne Prüfung liefert? |
| Pflichtinfos | Hat der Kunde AGB und Belehrungen gesehen? |

Warum die feste Reihenfolge? Weil eins zum anderen führt. Ein anderer Preis ändert den Warenwert, der Warenwert die Lieferart, die Lieferart die Lieferkosten, die Kosten den Gesamtbetrag, und der Gesamtbetrag entscheidet, ob eine Freigabe nötig ist.

### Der Kassenstand – ein Foto der Kasse

Wenn die Kasse angezeigt wird, macht der Shop eine Art **Foto** davon: den **Kassenstand**. Er hat eine Nummer und eine **Prüfsumme**, eine Zahl, die sich aus allen angezeigten Werten ergibt. Ändert sich auch nur ein Cent, ändert sich die Prüfsumme.

Klickt der Kunde auf „Zahlungspflichtig bestellen“, rechnet der Shop alles **noch einmal** und vergleicht die Prüfsummen:

- **gleich:** Die Bestellung wird gespeichert.
- **verschieden:** Es wird **nichts** bestellt. Der Kunde sieht, was sich geändert hat.

So bestellt niemand etwas anderes, als er gesehen hat. Das verlangt auch das Gesetz: Kurz vor der Bestellung muss der Gesamtpreis mit allen Kosten klar zu sehen sein, und der Knopf muss sagen, dass man zahlen muss ([AT-FAGG] § 8, [EU-VRRL] Art. 8).

![Kasse](../diagramme/13_kasse_ablauf.png)

### Wenn sich der Preis ändert

Der Kunde sieht einen Kasten: „Seit Sie die Kasse geöffnet haben, hat sich etwas geändert. Es wurde noch nichts bestellt.“ Darunter für jede betroffene Zeile: alter Preis (durchgestrichen), neuer Preis, Unterschied, Grund und **Folgen**. Er kann:

- **den neuen Preis annehmen,**
- **die Position löschen,**
- **sie in eine Bestellliste verschieben** (dann ist sie nicht weg, sondern für später gemerkt),
- **die Menge ändern,**
- **alles löschen** oder
- **ein Angebot anfordern** (ein Angebot hält den Preis 14 Tage fest).

Nach **jeder** Entscheidung rechnet der Shop die ganze Prüfkette neu, denn auch das Löschen hat Folgen: Fällt der Warenwert unter 100 €, wird aus der kostenlosen Zustellung ein Paket mit Versandkosten.

#### Die Falle mit dem billigeren Preis

Ein Beispiel, das man leicht übersieht: Ein Kabel wird **billiger**. Klingt gut. Aber dadurch fällt der Warenwert von 102 € auf 98 €. Unter 100 € schickt PPC ein Paket für 25 € plus 10 € je Kilo. Der **Gesamtbetrag steigt**. Deshalb gilt die Regel: **Wenn irgendeine Zeile oder der Gesamtbetrag steigt, muss der Kunde bestätigen.** Nur wenn alles gleich bleibt oder sinkt, genügt ein Hinweis.

![Preisänderung](../diagramme/14_kasse_preisaenderung.png)

### Zwei Fenster, ein Doppelklick, zwei Kollegen

- **Doppelklick:** Jeder Kassenstand hat einen eindeutigen Schlüssel. Der zweite Klick findet die schon gespeicherte Bestellung, eine zweite entsteht nicht.
- **Zwei Fenster:** Wer zuerst bestellt, gewinnt; das andere Fenster sagt „Dieser Warenkorb wurde soeben bestellt“.
- **Zwei Kollegen, ein Budget:** Die Datenbank sperrt das Budget kurz, während eine Bestellung gespeichert wird. Der zweite Kollege braucht dann eine Freigabe, statt das Budget doppelt zu verbrauchen.

### Was ist mit Reservierungen?

Mit dem Klick auf „Zahlungspflichtig bestellen“ reserviert der Shop Ware, Gutschein, Aktionscode, Budget und Liefertermin. Jede Reservierung hat ein **Ablaufdatum**. Wird die Bestellung nicht bezahlt oder nicht freigegeben, gibt der Shop alles automatisch wieder frei. Ein Programm, der **Fristenlauf**, schaut jede Minute nach.

### Merke

- Der Warenkorb ist unverbindlich; erst die Kasse macht den Kauf verbindlich.
- Der Kassenstand mit Prüfsumme sorgt dafür, dass genau das bestellt wird, was angezeigt wurde.
- Nach jeder Änderung wird alles neu geprüft, weil eins zum anderen führt.

### Zum Nachdenken

1. Rechne nach: Warenwert 98 € netto, Paket 2 kg. Was kostet die Lieferung? (Lösung: 25 € + 2 × 10 € = 45 €.) Und was kostet sie bei 250 € Warenwert und 90 Minuten Fahrzeit? (Lösung: frei bis 60 Minuten, dann 30 Minuten zu 50 € je Stunde = 25 €.)
2. Warum ist „in eine Bestellliste verschieben“ für Firmen oft besser als „löschen“?

**Genauer im Plan:** [Kap. 47, Abschnitt 6](../docs/47-ablaeufe-rueckfaelle.md), [Kap. 42](../docs/42-geschaeftsregeln-ablaeufe.md), [Kap. 09](../docs/09-lieferung.md), [Neuheit N-01](../neuheiten/N-01-gebundene-kasse.md).

## 5 Firmen, Budgets und Freigaben

**Das Wichtigste in einem Satz:** In Firmen bestimmt der Chef, wer wie viel bestellen darf, und PPC bestimmt, wie viel es einer Firma ohne Prüfung liefert; beides wird nacheinander geprüft.

### Warum Freigaben?

In einer Firma bestellt oft jemand, der nicht entscheidet. Frau Berger bestellt, Herr Berger zahlt. Damit das ordentlich läuft, gibt es **Budgets**:

| Budget | Bedeutung |
|---|---|
| **0** | jede Bestellung dieser Person muss freigegeben werden |
| **je Mitarbeiter und Monat** (z. B. 500 €) | bis dahin geht alles sofort durch |
| **je Firma und Monat** | ein gemeinsamer Topf für alle |

Wird ein Budget überschritten, geht die Bestellung nicht verloren. Sie wird gespeichert und wartet auf eine **Firmenfreigabe**.

### Wer darf freigeben?

| Wer | darf | warum |
|---|---|---|
| Accounts mit **Freigaberecht** (die „Entscheider“) | ja | beim Kunden hinterlegt, für alle sichtbar |
| **Kunden-Admin** | ja, gleichgestellt | verwaltet die Firma im Shop |
| **PPC-Admin** | ja, gleichgestellt | hat das mit dem Chef persönlich vereinbart; steht in den AGB |
| Besteller, Buchhaltung, Leser | nein | – |

Die Seite „Freigaben“ im Firmenkonto zeigt allen, wer das Freigaberecht hat, seit wann und wer es eingetragen hat. So gibt es keine Verwirrung. Wer etwas ändert, löst eine Mail an den Inhaber aus.

Zwei Regeln sind wichtig:

- **Die erste Entscheidung gilt.** Geben zwei Personen gleichzeitig frei, zählt die erste; die anderen sehen das sofort.
- **Keine Freigabe der eigenen Bestellung**, außer man ist der einzige Freigabeberechtigte.

### Die Grenze von PPC

PPC liefert Firmen auf Rechnung, also bevor bezahlt ist. Damit das Risiko klein bleibt, hat jeder Kunde eine **Bestellgrenze**, normalerweise **1.000 €**. Gezählt wird alles zusammen: offene Bestellungen, noch nicht bezahlte Rechnungen und der neue Warenkorb. Darüber prüft PPC selbst (**PPC-Bestellfreigabe**).

### Kunden mit Sofortannahme

Manche langjährigen Kunden brauchen weder Vorauszahlung noch Freigabe. PPC kann ihnen das Merkmal **Sofortannahme** geben. Sie bestellen ganz normal und bestätigen AGB, den Hinweis zur Verpackungsentsorgung (ARA) und die elektronische Zustellung von Rechnungen; danach wird die Bestellung **sofort automatisch angenommen**, auf Rechnung oder per SEPA-Einzug.

### Die Reihenfolge

Braucht eine Bestellung beide Freigaben, fragt der Shop **zuerst die Firma** und **danach PPC**. So muss Wolfgang Preier nichts prüfen, was die Firma ohnehin ablehnt.

![Freigaben](../diagramme/18_freigaben.png)

### Was, wenn …?

- **… niemand reagiert?** Erinnerung nach 2 Werktagen; nach 14 Tagen verfällt die Anfrage. Bei PPC: nach 1 Werktag „dringend“, nach 2 Werktagen verfällt sie.
- **… sich der Preis während des Wartens ändert?** Gar nichts: Mit dem Klick auf „Zahlungspflichtig bestellen“ ist der Preis **festgeschrieben**. Steigt der Einkaufspreis beim Großhändler, trägt PPC das Risiko.
- **… die Firma inzwischen eine alte Rechnung bezahlt?** Dann rechnet der Shop die Grenze neu und gibt automatisch frei, wenn sie wieder eingehalten ist.
- **… der Besteller es sich anders überlegt?** „Bestellung zurückziehen“ – alles wird freigegeben.

### Merke

- Budgets schützen die Firma, die Bestellgrenze schützt PPC.
- Wer freigeben darf, ist für alle sichtbar; zuerst entscheidet die Firma, dann PPC.

### Zum Nachdenken

1. Warum sollte man die eigene Bestellung nicht selbst freigeben dürfen?
2. Welche Gefahr entsteht, wenn ein Händler unbegrenzt auf Rechnung liefert?

**Genauer im Plan:** [Kap. 35](../docs/35-verkauf-firmenfunktionen.md), [Kap. 08](../docs/08-zahlung.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-07, A-08), [Neuheit N-04](../neuheiten/N-04-b2b-freigaben.md).

## 6 Bezahlen: Karte, Überweisung, Lastschrift, Guthaben, Mahnung

**Das Wichtigste in einem Satz:** PPC bietet mehrere Zahlarten, belohnt günstige Zahlarten mit Rabatt, berührt nie Kartendaten und prüft jede Zahlung beim Zahlungsanbieter nach.

### Die Zahlarten

| Zahlart | Wie es funktioniert | Wer |
|---|---|---|
| **Überweisung** mit QR-Code | Der Shop zeigt einen QR-Code (EPC-QR [T-19]). Die Banking-App liest ihn, alle Daten sind ausgefüllt. | alle |
| **SEPA-Lastschrift** | Der Kunde erlaubt PPC einmal, Geld von seinem Konto abzubuchen (Mandat). Vor jeder Abbuchung kommt eine Vorab-Info. | Abos, Firmen |
| **Auf Rechnung** | Firmen zahlen nach der Lieferung. | freigegebene Firmen |
| **Karte, eps, Apple Pay, Google Pay** | über den Zahlungsanbieter Stripe; der Kunde zahlt auf dessen Seite | alle |
| **Guthaben** | Geld, das PPC dem Kunden schuldet, z. B. nach einer Rückgabe | alle |

Bargeld und PayPal gibt es nicht. Für Zahlarten darf PPC nur **Rabatte** geben, keine **Aufschläge** (§ 56 Abs 3 [AT-ZADIG]). Deshalb steht zum Beispiel auf der Produktseite: „mit Überweisung 8,30 € günstiger“.

### Warum PPC nie Kartendaten sieht

Bei Kartenzahlung leitet der Shop den Kunden auf die Seite von Stripe. Dort gibt er die Karte ein. PPC bekommt nur die Nachricht „bezahlt“ oder „nicht bezahlt“. Diese Nachricht (**Webhook**) ist digital unterschrieben. Und weil man Nachrichten aus dem Internet nie blind glauben soll, fragt PPC danach bei Stripe **noch einmal nach**.

### Was, wenn …?

| Situation | Was passiert |
|---|---|
| Kunde schließt die Zahlungsseite | Er kann erneut zahlen, die Zahlart wechseln oder die Bestellung zurückziehen. |
| Zahlungsseite bleibt offen | Sie läuft nach 30 Minuten ab (Stripe erlaubt 30 Minuten bis 24 Stunden [T-14]). Die Bestellung wartet 24 Stunden, mit einer Erinnerung nach 2 Stunden, dann erlischt sie. |
| Webhook kommt nie an | Ein Abgleich fragt alle 5 Minuten bei Stripe nach. |
| Webhook kommt doppelt | Die Datenbank kennt jede Nachrichtennummer nur einmal. |
| Vorkasse kommt nicht binnen 3 Werktagen | Das Geld landet im Guthaben. Der Kunde kann neu bestellen oder es zurückbekommen. |
| Zu viel überwiesen | Der Rest wird Guthaben. |
| Lastschrift platzt | Der Kunde wird informiert; nach zwei geplatzten Lastschriften wird nicht mehr abgebucht. |

### Mahnung und Sperre

Wer eine Rechnung nicht bezahlt, bekommt Post in festen Abständen: am **Tag 3** eine freundliche Erinnerung, am **Tag 14** die erste Mahnung, am **Tag 28** die zweite Mahnung mit Ankündigung der Sperre, am **Tag 35** die **Kundensperre**. Gesperrte Kunden können nicht mehr bestellen; bei Abos und Hosting wird die Leistung gesperrt, die **Daten bleiben** aber erhalten. Sobald gezahlt ist, endet die Sperre automatisch.

![Mahnung und Sperre](../diagramme/20_mahnung_sperre.png)

### Merke

- Zahlarten-Rabatte ja, Aufschläge nein.
- Kartendaten berühren PPC nie; jede Online-Zahlung wird beim Anbieter nachgeprüft.
- Zu viel oder zu spät gezahltes Geld wird Guthaben und kann jederzeit ausgezahlt werden.

### Zum Nachdenken

1. Warum ist es sicherer, eine Zahlung beim Anbieter nachzufragen, statt der Nachricht einfach zu glauben?
2. Warum bleiben die Daten bei einer Sperre erhalten?

**Genauer im Plan:** [Kap. 08](../docs/08-zahlung.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-09 bis A-12, A-21), Grafik [Zahlung](../diagramme/17_zahlung_online.png).

## 7 Ware einkaufen, lagern und zustellen

**Das Wichtigste in einem Satz:** PPC kauft zuerst bei bevorzugten Großhändlern, dort beim günstigsten, der den Termin hält, prüft jede Lieferung und lässt den Empfang mit einem QR-Code und einem Passkey bestätigen.

### Woher kommen die Preise?

Großhändler (**Distributoren**) schicken PPC täglich Preislisten. Ein Programm liest sie ein und rechnet den Verkaufspreis aus: Einkaufspreis plus **Aufschlag**. Ein Beispiel: Kostet ein Gerät im Einkauf 100 € und der Aufschlag beträgt 20 %, kostet es 120 €. Achtung, das ist **nicht** dasselbe wie 20 % Gewinnanteil (Marge): Vom Verkaufspreis 120 € sind die 20 € nur 16,67 %.

Damit kein Unsinn veröffentlicht wird, gibt es **Schutzregeln**:

- Weicht der neue Preis um mehr als 5 % vom zuletzt von einem Menschen freigegebenen Preis ab, muss ein Admin ihn freigeben.
- Ein **Mindestaufschlag** verhindert Verkauf unter Einkaufspreis.
- Nach allen Rabatten muss jede Bestellung mindestens **5 % Deckungsbeitrag** bringen.

### Wo liegt die Ware?

PPC hat **ein Lager** in Pilgersdorf. Was beim Großhändler vorrätig ist, zeigt der Shop als „lieferbar extern“ mit Lieferzeit. Das zählt nicht als eigener Bestand.

**Wie viel liegt im Lager?** Für jeden Artikel steht fest, wie viel mindestens im Lager liegen soll (**Mindestlager**), zum Beispiel 3 Stück Tonerkartuschen. Fällt der Bestand darunter, bekommt der Admin eine Erinnerung mit einem Bestellvorschlag. Bei anderen Artikeln steht „**extern genügt**“: PPC hält keine eigenen, es reicht, wenn mindestens ein zugelassener Großhändler welche hat. Hat keiner welche, zeigt der Shop „derzeit nicht bestellbar“.

**Wer liefert?** Großhändler kommen in drei Gruppen, wie Noten in der Schule:

| Gruppe | Bedeutung |
|---|---|
| bevorzugt | erste Wahl |
| nur wenn nötig | wenn kein bevorzugter liefern kann |
| vermeiden | nur, wenn sonst gar keiner liefern kann |

Innerhalb einer Gruppe gewinnt der günstigste, der den Termin schafft. Sagt ein Großhändler „nein“ (aus welchem Grund auch immer), fragt der Shop **sofort und von selbst** den nächsten: zuerst in derselben Gruppe, dann in der nächstschlechteren. Trotzdem bekommt der Admin Bescheid und kann eingreifen. Antwortet ein Großhändler einen ganzen Tag (24 Stunden) gar nicht, entscheidet der Admin, denn sonst könnte man aus Versehen doppelt bestellen.

**Und wenn keiner mehr liefern kann?** Dann entscheidet ein Mensch: Der Admin kann trotzdem anderswo bestellen, dem Kunden eine Alternative vorschlagen, den Kunden fragen, warten oder stornieren. Wird gefragt oder storniert, darf der Kunde wählen: ein anderes Produkt nehmen, Geld zurück bzw. Guthaben (wenn er schon bezahlt hat) oder, beim Kauf auf Rechnung, die Position oder den ganzen Auftrag stornieren.

**Wer kümmert sich um das, was die Maschine nicht entscheiden darf?** Alles, was ein Mensch entscheiden muss, steht auf einer Seite „**Offene Punkte**“ in der Admin-App und zusätzlich als Ticket im IT-Ticketsystem: offene Bestellungen, Freigaben, zu niedriger Lagerstand, Preise zur Freigabe. Jeder Punkt hat eine Frist und sagt, was passiert, wenn niemand rechtzeitig entscheidet. Bei jeder Entscheidung steht die Nummer des Tickets als Link, und ist die Sache im Shop erledigt, schließt der Shop das Ticket von selbst. So bleibt nichts liegen, nur weil es niemand gesehen hat.

### Wareneingang

Kommt eine Lieferung, wird sie gezählt, angesehen, gewogen (PPC hat eine genaue Waage), und jede **Seriennummer** wird erfasst. Fehler werden sofort festgehalten: falsche Menge, falscher Artikel, Transportschaden. Taucht eine Seriennummer auf, die schon einmal verkauft wurde, wird die Ware gesperrt, denn das könnte ein Fehler oder eine Fälschung sein.

### Zwei Arten der Lieferung

| Art | Wann | Wie |
|---|---|---|
| **Eigene Zustellung** | ab 100 € Warenwert im Zustellgebiet (bis 2,5 Stunden Fahrzeit) und immer bei Druckern, PCs, Laptops, Servern | ein Mitarbeiter von PPC bringt und richtet ein |
| **Paket** | unter 100 € oder weit weg | über einen Paketdienst, nur innerhalb Österreichs |

### Der QR-Code ohne Geheimnisse

Auf jedem Paket klebt ein QR-Code. Er enthält **nur** eine zufällige Adresse wie `konto.ppcshop.online/p/7Q4M-K2XD-9RTA`. Kein Name, keine Adresse, kein Inhalt. Scannt ihn ein Fremder, sieht er nur die Kontaktdaten von PPC.

- Scannt ihn der **Zusteller** (angemeldet mit Passkey), sieht er die Übergabe: Positionen, Seriennummern, Unterschriftsfeld.
- Scannt ihn der **Empfänger** (angemeldet), kann er selbst mit seinem Passkey bestätigen. Dann braucht der Zusteller nicht einmal sein Handy herzureichen.

Die Bestätigung ist eine digitale Unterschrift über genau die angezeigten Daten. Sie kommt mit Zeitpunkt, Standort und Zusteller-Nummer ins Journal (Kapitel 10).

### Keine App, nur der Browser

PPC hat entschieden, für die Zustellung **keine App** zu bauen. Die Zustellseite läuft im Browser des Handys. Sie kann Passkeys, Kamera, Fotos und Standort, solange sie offen ist. Weil Standortdaten von Mitarbeitern heikel sind, braucht es dafür eine Betriebsvereinbarung oder die Zustimmung jedes Mitarbeiters ([AT-ARBVG] §§ 96, 96a; [AT-AVRAG] § 10).

### Was, wenn …?

- **… niemand zu Hause ist?** Foto, Nachricht, neuer Termin; nach zwei vergeblichen Versuchen Abholung im Büro oder Paket.
- **… die Ware beschädigt ankommt?** Der Kunde kann die Übernahme ablehnen; PPC bringt Ersatz und trägt die Kosten.
- **… der Paketdienst beim Anlegen nicht antwortet?** Der Shop legt **kein** zweites Etikett an, sondern fragt mit derselben Kennung nach.
- **… ein Paket verloren geht?** Ersatz sofort an den Kunden, Nachforschung beim Paketdienst parallel.

### Merke

- Aufschlag ist nicht Marge; Schutzregeln verhindern falsche Preise.
- Der QR-Code am Paket verrät nichts; erst die Anmeldung gibt ihm Bedeutung.

### Zum Nachdenken

1. Rechne: Einkauf 80 €, Aufschlag 25 %. Wie hoch ist der Verkaufspreis, und wie viel Prozent davon sind Gewinnanteil? (100 €; 20 %.)
2. Warum ist ein QR-Code mit Name und Adresse am Paket ein Datenschutzproblem?

**Genauer im Plan:** [Kap. 07](../docs/07-import-preis.md), [Kap. 09](../docs/09-lieferung.md), [Kap. 42](../docs/42-geschaeftsregeln-ablaeufe.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-13 bis A-16), [Neuheit N-03](../neuheiten/N-03-uebergabe-qr-passkey.md).

## 8 Wenn etwas zurückgeht: Widerruf, Rückgabe, Erstattung

**Das Wichtigste in einem Satz:** Privatkunden können online gekaufte Ware binnen 14 Tagen ohne Grund zurückgeben, und PPC macht das mit einem Knopf auf jeder Seite so einfach wie möglich.

### Das Recht auf Rücktritt

Wer als **Verbraucher** im Internet kauft, hat in der EU ein **Rücktrittsrecht** (auch Widerruf genannt): 14 Tage ab Erhalt der Ware, ohne Angabe von Gründen (§ 11 [AT-FAGG]). Für Firmen gilt das gesetzlich nicht.

### Der Widerrufsknopf

Seit Verträgen ab dem 1.10.2026 muss es eine einfache **Widerrufsfunktion** geben ([EU-WIDERRUFSBUTTON]). Bei PPC steht im Fuß **jeder** Seite der Knopf **„Vertrag widerrufen“**. Er funktioniert **ohne Anmeldung**: Name, Bestellnummer, Mail, „Widerruf bestätigen“ – und sofort kommt eine Eingangsbestätigung als Mail mit PDF.

Was passiert, wenn man sich bei der Bestellnummer vertippt? Der Widerruf wird **trotzdem** angenommen und bestätigt; ein Mitarbeiter ordnet ihn zu. Ein Recht darf nicht an einem Tippfehler scheitern.

### Die Rückgabe

1. Rückgabe im Konto anmelden: Grund, Zustand, Fotos (wenn man will).
2. Der Shop rechnet: Kostet die Abholung mehr, als das Gerät im Einkauf wert war? Dann wird nicht abgeholt, sondern entsorgt. Sonst holt PPC ab (in einer Tour oder als Paket).
3. Die Ware wird geprüft: wieder verkaufbar (als „geprüfter Rückläufer“), Reklamation beim Großhändler oder Entsorgung.
4. Datenträger mit Daten werden nie einfach weiterverkauft; sie werden gelöscht oder zurückgegeben.

Bei **defekter** Ware zahlt PPC freiwillig 10 % mehr zurück, als Entschuldigung. Die gesetzliche Gewährleistung bleibt natürlich bestehen.

### Die Erstattung

Das Geld muss spätestens **14 Tage** nach dem Rücktritt zurück, inklusive der ursprünglichen Lieferkosten (§ 14 [AT-FAGG]). PPC darf warten, bis die Ware wieder da ist. Gutgeschrieben wird zuerst als **Guthaben**, und normalerweise sofort aufs Bankkonto überwiesen. Wer lieber will, lässt es für den nächsten Einkauf stehen. Guthaben verfällt nie.

Rabatte werden fair zurückgerechnet: Gab es 10 % auf die ganze Bestellung und man gibt ein Teil zurück, bekommt man für dieses Teil auch nur den rabattierten Preis zurück.

![Rückgabe und Erstattung](../diagramme/19_rueckgabe_erstattung.png)

### Wenn PPC selbst reklamiert

Ist ein Gerät defekt, reklamiert PPC beim Großhändler (**RMA**). Ergebnis: Gutschrift, Tausch oder Ablehnung. Bei Tausch bleibt im Journal sichtbar, welche Seriennummer gegen welche getauscht wurde.

### Merke

- 14 Tage Rücktrittsrecht für Verbraucher, ein Knopf auf jeder Seite, ohne Anmeldung.
- Erstattung binnen 14 Tagen mit den Lieferkosten; Guthaben verfällt nie.

### Zum Nachdenken

1. Warum ist der Widerrufsknopf ohne Anmeldung erreichbar?
2. Warum entsorgt PPC manche Geräte, statt sie abzuholen?

**Genauer im Plan:** [Kap. 10](../docs/10-rueckgaben-guthaben.md), [Kap. 42](../docs/42-geschaeftsregeln-ablaeufe.md) (Erstattungen), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-18 bis A-20, A-31).

## 9 Abos, Hosting und Verträge

**Das Wichtigste in einem Satz:** Neben Waren verkauft PPC laufende Leistungen wie Software-Abos und Hosting, die jeden Monat abgerechnet und mit einem Klick gekündigt werden können.

### Was wird verkauft?

- **Software-Abos** (z. B. Lizenzen mit monatlicher Zahlung)
- **Hosting** als Dienstleistung: Programme oder Webseiten laufen im Rechenzentrum von PPC
- **Colocation**: der Kunde stellt eigene Server in das Rechenzentrum
- **Managed Service**: PPC betreut die Technik des Kunden
- **Anlagenverzeichnis** für Firmen: eine Übersicht aller Geräte mit Lebensdauer und Sicherheitsstatus (Kapitel 18)

Miete und Leasing von Geräten bietet PPC nicht an.

### Abschluss

Kleine Verträge kauft man im Shop wie einen Artikel; große entstehen aus einem Angebot. Privatkunden sehen vorher Laufzeit, Kündigungsfrist und Gesamtkosten der Mindestlaufzeit und werden gefragt, ob die Leistung **sofort** beginnen soll. Beginnt sie sofort und der Kunde tritt zurück, zahlt er nur den Teil, den er schon genutzt hat (§ 16 [AT-FAGG]).

### Abrechnung

Jeden Tag schaut ein Programm, welche Verträge fällig sind, und erstellt Rechnungen, auf Wunsch mehrere Verträge auf einer Rechnung. Beginnt oder endet ein Vertrag mitten im Monat, wird **tagesgenau** gerechnet. Bezahlt wird meist per Lastschrift.

### Kündigen

Im Konto gibt es den Knopf **„Vertrag kündigen“**. Ein Klick, sofort eine Bestätigung mit dem Enddatum. Bis zum Enddatum kann man die Kündigung zurücknehmen. Danach bekommt der Kunde seine Daten zurück; nach einer Frist werden sie gelöscht, mit Protokoll.

### Was, wenn nicht gezahlt wird?

Ab der zweiten Mahnung wird eine Sperre angekündigt. Gesperrt wird der Zugang, **nicht gelöscht**: Hosting bleibt gespeichert, bei Colocation bleibt sogar der Strom an. Nach der Zahlung geht alles automatisch wieder.

![Abo und Hosting](../diagramme/21_vertrag_abo.png)

### Merke

- Verträge werden tagesgenau abgerechnet und mit einem Klick gekündigt.
- Bei Zahlungsproblemen wird gesperrt, nicht gelöscht.

### Zum Nachdenken

1. Warum ist es wichtig, dass Kündigen genauso einfach ist wie Abschließen?
2. Was wäre die Folge, wenn PPC bei einer Sperre die Daten löschen würde?

**Genauer im Plan:** [Kap. 19](../docs/19-abos-hosting.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-22).

## 10 Das Gedächtnis des Shops: Journal, Hash und Siegel

**Das Wichtigste in einem Satz:** Jeder Geschäftsvorfall wird in ein Journal geschrieben, das niemand unbemerkt ändern kann, und jeden Tag mit zwei digitalen Siegeln verschlossen.

### Warum ein Journal?

Ein Kaufmann muss seine Geschäfte aufzeichnen, und zwar so, dass man später nicht unbemerkt etwas ändern kann (§ 131 [AT-BAO], § 190 [AT-UGB]). Früher war das ein gebundenes Buch mit Kugelschreiber: Ausradieren sah man. Im Computer kann man alles ändern, ohne Spuren. Deshalb braucht es einen Trick.

### Der Trick: der Hash

Ein **Hash** ist wie ein Fingerabdruck für Daten. Ein Rechenverfahren (bei PPC: SHA-256) macht aus beliebigen Daten eine kurze Zahl. Zwei Eigenschaften sind wichtig:

1. Gleiche Daten ergeben immer denselben Fingerabdruck.
2. Ändert man auch nur ein Zeichen, entsteht ein völlig anderer Fingerabdruck, und man kann nicht absichtlich Daten mit einem bestimmten Fingerabdruck basteln.

### Die Kette

Jeder Eintrag im Journal enthält den Fingerabdruck des **vorigen** Eintrags. Ändert jemand Eintrag 500, passt sein Fingerabdruck nicht mehr zu dem, der in Eintrag 501 gespeichert ist, und die Kette ist sichtbar gebrochen. Wie bei einer Perlenkette, bei der jede Perle mit der vorigen verknotet ist.

### Die Siegel

Jeden Tag fasst der Shop alle Belege des Tages in einem **Merkle-Baum** zusammen: Je zwei Fingerabdrücke werden zu einem neuen zusammengerechnet, dann wieder je zwei, bis oben nur einer übrig bleibt, die **Wurzel** [T-38]. Diese Wurzel wird **gesiegelt**, also digital unterschrieben, und zwar zweimal:

- mit **Ed25519**, einem heute bewährten Verfahren [T-05];
- mit **ML-DSA-65**, einem Verfahren, das auch gegen künftige **Quantencomputer** sicher sein soll [T-02].

Warum zweimal? Wenn eines der beiden Verfahren in Zukunft geknackt wird, hält das andere noch. Belege müssen sieben bis zehn Jahre halten, und niemand weiß genau, wann Quantencomputer stark genug sind.

Das Siegel wird in einem Speicher abgelegt, der nichts löschen lässt (**WORM** = write once, read many), und öffentlich gemacht.

### Selbst nachprüfen

Zu jeder Rechnung bekommt der Kunde ein **Prüfpaket**: die Rechnung, eine signierte Begleitdatei mit dem Weg durch den Merkle-Baum (Merkle-Beweis) und ein Prüfprogramm, das **auf dem eigenen Computer** rechnet. So kann jeder zeigen, dass seine Rechnung zum veröffentlichten Tagesstand gehört, ohne fremde Rechnungen zu sehen.

### Gleiche Transaktion

Ein wichtiges Detail: Der Eintrag ins Journal geschieht **im selben Schritt** wie der Geschäftsvorfall (in derselben Datenbank-**Transaktion**). Entweder beides wird gespeichert oder nichts. Es kann also nie passieren, dass ein Verkauf gespeichert ist, aber im Journal fehlt.

### Merke

- Ein Hash ist ein Fingerabdruck; die Kette der Fingerabdrücke macht Änderungen sichtbar.
- Tägliche Siegel mit zwei Verfahren schützen auch gegen künftige Quantencomputer.
- Jeder Kunde kann seine Rechnung selbst prüfen.

### Zum Nachdenken

1. Warum reicht es nicht, das Journal einfach mit einem Passwort zu schützen?
2. Warum ist es gut, das Siegel öffentlich zu machen?

**Genauer im Plan:** [Kap. 06](../docs/06-journal.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md), Grafik [Journal](../diagramme/06_journal_integritaet.png), [Neuheit N-02](../neuheiten/N-02-journal-pqc-siegel.md).

## 11 Sicherheit: Türsteher, Schlösser und Quantencomputer

**Das Wichtigste in einem Satz:** Der Shop hat einen einzigen Eingang, verschlüsselt alle Verbindungen auch gegen künftige Quantencomputer, verlangt für heikle Aufgaben mehrere Bestätigungen und greift sich zur Übung selbst an.

### Ein einziger Eingang

Alle Besucher kommen durch **sedat**, ein Programm, das Wolfgang Preier selbst entwickelt hat. sedat ist der Türsteher: Es nimmt Verbindungen an, begrenzt zu viele Anfragen von derselben Adresse, verteilt die Besucher auf die richtigen Dienste und sperrt Angreifer aus. Es gibt einen aktiven sedat und einen Ersatz, der übernimmt, wenn der erste ausfällt.

Hinter sedat prüft jeder Dienst noch einmal, ob eine Anfrage wirklich von sedat kommt (mit einem geheimen Schlüssel signiert, **HMAC**).

### Verschlüsselung gegen den Quantencomputer

Wer heute verschlüsselte Daten mitschneidet, könnte sie in Zukunft mit einem starken Quantencomputer entschlüsseln („jetzt speichern, später knacken“). Deshalb nutzt PPC beim Verbindungsaufbau **X25519MLKEM768**: eine Kombination aus einem bewährten Verfahren und einem neuen nach dem Standard **ML-KEM** (FIPS 203 [T-01], [T-04]). Beide zusammen müssten geknackt werden.

### Keine eigene Zertifizierungsstelle

PPC betreibt bewusst **keine eigene PKI** (keine eigene Stelle, die Zertifikate ausstellt). Es gibt nur drei Dinge: **Passkeys** bei den Benutzern, **Zertifikate von Let's Encrypt** [T-26] für die Webseiten und **geheime Schlüssel** zwischen den eigenen Diensten. Weniger Teile heißt weniger Fehler.

### Admin-Stufen

Nicht jede Aufgabe im Verwaltungsbereich ist gleich gefährlich. Deshalb gibt es vier Stufen: Ansehen braucht nur die Anmeldung; Preise außerhalb der Schutzregel, Stornos oder Erstattungen brauchen eine **erneute Passkey-Bestätigung**; die gefährlichsten Aufgaben brauchen einen **Hardware-Schlüssel**, ein **zweites Gerät** und **24 Stunden Wartezeit**. Wer sich in den Verwaltungsbereich einloggen will, muss im Büro sein oder über das Büro-VPN kommen; vom Internet aus gibt es keinen Weg dorthin.

### Der Shop greift sich selbst an

Regelmäßig versucht PPC, den eigenen Shop anzugreifen, aus der Sicht verschiedener Angreifer (Gelegenheitsangreifer, Betrüger, Insider). Danach wird geübt, wie schnell der Betrieb wieder läuft.

### Merke

- Ein Eingang, gut bewacht, ist leichter zu schützen als viele.
- Doppelte Verfahren schützen auch vor Angriffen der Zukunft.
- Je gefährlicher eine Aufgabe, desto mehr Bestätigungen.

### Zum Nachdenken

1. Warum ist „jetzt speichern, später knacken“ eine Gefahr für Daten, die lange geheim bleiben sollen?
2. Warum sind weniger Bauteile oft sicherer?

**Genauer im Plan:** [Kap. 14](../docs/14-sicherheit-pqc.md), [Kap. 28](../docs/28-eingang-sedat-cluster.md), [Kap. 41](../docs/41-architektur-sicherheit-pruefung.md), [Kap. 32](../docs/32-selbstangriff-sicherheit.md), Grafik [Netz und Kryptografie](../diagramme/04_netz_krypto.png).

## 12 Wenn etwas ausfällt: Rückfälle für jeden Ablauf

**Das Wichtigste in einem Satz:** Für jeden der 36 Abläufe im Shop ist vorher festgelegt, was bei Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßem Abschluss passiert, und das wird getestet.

### Die vier Ausgänge

| Ausgang | Frage | Grundsatz |
|---|---|---|
| **Abbruch** | Was, wenn der Kunde aufhört? | Was noch nicht verbindlich war, verschwindet; was verbindlich war, wird ausgeglichen (Storno, Gutschrift), nie gelöscht. |
| **Zeitüberschreitung** | Was, wenn niemand reagiert? | Jeder Wartezustand hat eine Frist und eine festgelegte Folge. |
| **Fehler** | Was, wenn etwas kaputtgeht? | Fachliche Fehler erklärt der Shop mit Lösungsweg; technische Fehler halten an, statt Unsinn zu machen. |
| **Abschluss** | Wann ist es fertig? | Wenn alle Teile (Vertrag, Zahlung, Lieferung, Rechnung, Archiv) am Ende sind und alles Reservierte aufgeräumt ist. |

![Rückfall-Muster](../diagramme/15_rueckfall_muster.png)

### Drei Regeln, die alles einfacher machen

1. **Alles darf doppelt passieren, ohne doppelt zu wirken.** Jeder Schritt hat eine Kennung. Kommt er zweimal (Doppelklick, doppelte Nachricht), merkt die Datenbank das und tut nichts Neues.
2. **Nie blind wiederholen.** Wenn PPC bei der Bank oder beim Paketdienst etwas auslöst und keine Antwort kommt, weiß niemand, ob es geklappt hat. Der Zustand heißt dann **„unklar“**. Statt es einfach noch einmal zu machen (und vielleicht doppelt zu zahlen), **fragt** ein Abgleich beim Partner nach. Klärt sich das nicht binnen 24 Stunden, bekommt ein Mensch eine Aufgabe.
3. **Jede Reservierung läuft ab.** Ware, Gutschein, Budget: alles, was für eine Bestellung festgehalten wird, hat ein Ablaufdatum.

Das Prinzip „Ausgleich statt Löschen“ ist in der Informatik seit 1987 unter dem Namen **Saga** bekannt [T-29].

### Wenn die Datenbank Probleme hat

Die Daten liegen in einer Datenbank (**PostgreSQL**) auf zwei Rechnern in **zwei verschiedenen Räumen**: D1 schreibt, D2 schreibt jede Änderung gleichzeitig mit [T-08]. Zusätzlich wird alles laufend in ein Archiv (D3) kopiert.

Kann D2 länger als 60 Sekunden nicht mitschreiben, **stoppt** D1 das Schreiben (Schreibstopp). Lieber kurz nichts speichern als etwas speichern, das beim nächsten Ausfall verloren wäre. Kunden können weiter schauen; wer bestellen will, sieht „Wir speichern gerade nichts. Ihr Warenkorb bleibt erhalten.“ Danach werden alle Fristen um die Dauer des Stopps verlängert, damit niemand Nachteile hat.

![Schreibstopp](../diagramme/22_schreibstopp.png)

### Getestet, nicht nur aufgeschrieben

Für die Rückfälle gibt es eigene Tests (**RF-01 bis RF-20**), zum Beispiel: „Preis sinkt, Warenwert fällt unter 100 €, Gesamtbetrag steigt wegen Paketkosten: Der Kunde muss bestätigen.“ Damit Fristen von Tagen nicht Tage dauern, läuft im Test eine **gesteuerte Uhr** (Kapitel 17).

### Merke

- Vier Ausgänge für jeden Ablauf: Abbruch, Zeitüberschreitung, Fehler, Abschluss.
- Bei Unklarheit nachfragen statt wiederholen.
- Lieber kurz nicht speichern als falsch speichern.

### Zum Nachdenken

1. Du klickst in einer App auf „Bezahlen“, und der Bildschirm friert ein. Was sollte die App tun, wenn du wieder online bist?
2. Warum sind zwei Datenbank-Rechner im selben Raum weniger sicher als in zwei Räumen?

**Genauer im Plan:** [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md), [Neuheit N-07](../neuheiten/N-07-rueckfall-vertrag.md).

## 13 Rechnungen, Buchhaltung und Steuern

**Das Wichtigste in einem Satz:** Der Shop erstellt Rechnungen als PDF und als elektronische Rechnung, ändert nie eine bestehende Rechnung und übergibt jeden Monat ein geprüftes Paket an die Steuerberatung.

### Die Rechnung

Jede Rechnung entsteht aus **einem** Datenmodell und wird in mehreren Formen ausgegeben: als **PDF/A** (ein PDF, das sich auch in Jahrzehnten noch gleich öffnen lässt) und als **E-Rechnung** (strukturierte Daten, die die Buchhaltungssoftware des Kunden direkt lesen kann). E-Rechnungen an Firmen gehen über das europäische **Peppol**-Netz [T-20].

Eine Rechnung wird **nie geändert**. Ist ein Fehler drin, gibt es eine **Gutschrift** (Storno) und eine neue Rechnung. Beide stehen im Journal. So sieht man später immer, was passiert ist.

### Umsatzsteuer und OSS

Verkauft PPC an Privatpersonen in anderen EU-Ländern bestimmte Leistungen, gilt die Umsatzsteuer des Kundenlandes. Damit PPC sich nicht in jedem Land anmelden muss, gibt es den **One-Stop-Shop (OSS)**: eine Meldung in Österreich für alle Länder ([EU-MWST]). Die Aufzeichnungen dafür werden 10 Jahre aufbewahrt.

Firmenkunden mit gültiger UID in einem anderen EU-Land bekommen eine Rechnung ohne österreichische Umsatzsteuer (die Steuer zahlt der Kunde im eigenen Land); dafür prüft der Shop die UID.

### Der Monatsabschluss

Jeden Monat erstellt der Shop ein **BuErf-Paket** für die Steuerberatung: alle Belege, Buchungen, offenen Posten und die Abstimmung mit Bank und Stripe. Geht die Abstimmung nicht auf (z. B. eine Zahlung bei Stripe, die im Shop fehlt), wird **nicht** exportiert, sondern zuerst geklärt. Erinnerungen kommen am 5. und am 10. des Folgemonats, denn die Umsatzsteuer-Voranmeldung ist am 15. des übernächsten Monats fällig.

### Inventur

Einmal im Jahr wird gezählt. Differenzen dürfen nur mit Begründung und erhöhter Admin-Stufe korrigiert werden.

### Merke

- Rechnungen werden nie geändert, nur storniert und neu ausgestellt.
- Kein Export an die Steuerberatung, solange etwas nicht zusammenpasst.

### Zum Nachdenken

1. Warum ist es besser, eine Rechnung zu stornieren, statt sie zu ändern?
2. Welche Vorteile hat eine elektronische Rechnung gegenüber einem PDF?

**Genauer im Plan:** [Kap. 12](../docs/12-buchfuehrung-bmd.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md) (Rechnungsdatenmodell), Grafik [Übergabe an die Steuerberatung](../diagramme/08_bmd_uebergabe.png).

## 14 PPC als Hersteller: Pflichten für Geräte und Software

**Das Wichtigste in einem Satz:** Wer Geräte zusammenbaut oder Software ausliefert, ist Hersteller und muss Sicherheit, Dokumentation und Meldungen über die ganze Lebensdauer sicherstellen; PPC baut diese Pflichten als Abläufe in den Shop ein.

### Warum ist PPC Hersteller?

PPC baut zum Beispiel PCs und Server aus Einzelteilen zusammen und entwickelt eigene Software. Damit ist PPC **Hersteller** mit allen Pflichten. Am 8.12.2026 hat Wolfgang Preier entschieden, **alle** bekannten und künftigen EU-Regeln einzubauen, auch dort, wo es für kleine Firmen Erleichterungen gibt.

### Die wichtigsten Regeln (Auswahl)

| Regel | Worum es geht |
|---|---|
| **Cyberresilienz-Verordnung** [EU-CRA] | Geräte und Software mit „digitalen Elementen“ müssen sicher gebaut, mit Updates versorgt und Schwachstellen gemeldet werden; ab 11.9.2026 gelten die Meldepflichten |
| **Produktsicherheit** [EU-GPSR] | Herstellerangaben, Warnhinweise, Rückrufe |
| **Elektro- und Batterierecht** [EU-BATTERIEN], [AT-EAGVO] | Registrierung, Rücknahme, Meldungen |
| **Verpackungsverordnung** [EU-PPWR] | siehe Kapitel 15 |
| **KI-Verordnung** [EU-KI] | siehe Kapitel 16 |
| **Ökodesign** [EU-ESPR] | Energie, Reparierbarkeit, Ersatzteile |

### Was der Shop dafür tut

- **Herstellerakte** je Modell: welche Regeln gelten, technische Unterlagen, Konformitätserklärung (aufbewahrt 10 Jahre).
- **Serienprüfung** beim Bau: jede Teil-Seriennummer wird gescannt und dem Gerät zugeordnet.
- **Stückliste für Software (SBOM):** Jedes Programm trägt eine Liste aller enthaltenen Bausteine im Format CycloneDX [T-21]. Wird in einem Baustein eine Lücke bekannt, sieht PPC sofort, welche Programme betroffen sind.
- **Schwachstellen-Ablauf:** Eingang, Bewertung, Veröffentlichung einer Aussage („betroffen“ oder „nicht betroffen“, OpenVEX [T-22]), Meldung, Behebung, Information der Kunden. Bei einer **aktiv ausgenutzten** Lücke muss binnen **24 Stunden** eine Frühwarnung an die Behörden gehen.
- **Nachvollziehbare Builds:** Programme werden so gebaut, dass jeder aus dem Quellcode genau dasselbe Ergebnis erzeugen kann (Reproducible Builds [T-24]), und sie werden digital signiert.
- **Rückruf-Assistent:** Muss ein Produkt zurückgerufen werden, sperrt der Shop es sofort in allen offenen Kassen und findet über die Seriennummern alle Käufer.
- **Pflichtenkalender:** alle Fristen aus allen Regeln an einem Ort.

### Merke

- Hersteller sein heißt: Verantwortung für die ganze Lebensdauer eines Produkts.
- Eine Stückliste der Software zeigt sofort, wen eine neue Sicherheitslücke betrifft.

### Zum Nachdenken

1. Warum sollte ein Hersteller Sicherheitslücken melden, statt sie still zu beheben?
2. Was hat eine Stückliste für Software mit einer Zutatenliste auf Lebensmitteln gemeinsam?

**Genauer im Plan:** [Kap. 44](../docs/44-herstellerpflichten-konformitaet.md), [Kap. 46](../docs/46-lieferkette-sicherheitsnachweise.md), [Kap. 29](../docs/29-transparenz-cra.md), [Neuheit N-05](../neuheiten/N-05-herstellerpflichten-kmu.md).

## 15 Verpackung, Umwelt und Rücknahme

**Das Wichtigste in einem Satz:** Seit 12.8.2026 gilt die EU-Verpackungsverordnung; PPC wählt am Packplatz den passenden Karton, nutzt Mehrwegkisten und nimmt Altgeräte und Batterien zurück.

### Weniger Luft im Paket

Die Verpackungsverordnung [EU-PPWR] will weniger Verpackungsmüll. Ein Ziel: nicht zu viel Leerraum. Am **Packplatz** schlägt der Shop deshalb den kleinsten passenden Karton vor und hält fest, wie viel Leerraum bleibt. Für Stammkunden in der Nähe gibt es **Mehrwegkisten** mit QR-Code, die bei der nächsten Lieferung wieder mitgenommen werden. Ob es dafür ein Pfand gibt, ist noch offen (O-90).

### Melden und registrieren

PPC muss melden, wie viel Verpackung es in Verkehr bringt, und ist dafür registriert. Der Shop zählt das automatisch aus den Packdaten.

### Rücknahme

Wer ein neues Elektrogerät kauft, kann ein altes zurückgeben; Batterien sowieso ([AT-EAGVO], [AT-BATTVO]). Auf Wunsch löscht PPC vorher die Daten auf Festplatten nachweisbar. Rückgaben, deren Abholung mehr kostet als das Gerät wert ist, werden fachgerecht entsorgt.

### Merke

- Der kleinste passende Karton ist Gesetz, nicht nur gute Idee.
- Mehrweg und Rücknahme sind Teil der Abläufe im Shop.

### Zum Nachdenken

1. Warum ist Luft im Paket ein Umweltproblem?
2. Welche Vor- und Nachteile hat ein Pfand für Mehrwegkisten?

**Genauer im Plan:** [Kap. 45](../docs/45-ppwr-verpackung.md), [Kap. 10](../docs/10-rueckgaben-guthaben.md).

## 16 Künstliche Intelligenz im Shop – hilfreich, aber an der Leine

**Das Wichtigste in einem Satz:** Eine KI im eigenen Rechenzentrum hilft beim Suchen und Schreiben, aber sie rechnet keine Preise, entscheidet nichts und muss sich immer als KI zu erkennen geben.

### Was die KI darf

- **Suchen helfen:** „Ich brauche einen leisen PC für die Buchhaltung“ – die KI versteht die Frage und schlägt passende Artikel vor.
- **Texte schreiben:** freundliche Begleitmails zu Angeboten, Freigabe-Anfragen, Antworten-Entwürfe für den Support.
- **Angebote vorbereiten:** Der Angebots-Konfigurator schlägt aus einer Beschreibung eine Zusammenstellung vor.

### Was die KI nicht darf

- **Keine Preise erfinden.** Preise, Rabatte, Steuern, Termine kommen immer aus der Geschäftslogik. Nach dem Schreiben prüft ein Programm jede Zahl im KI-Text: Steht sie nicht in den übergebenen Daten, wird der KI-Text verworfen und eine fertige Vorlage verwendet.
- **Nicht selbst handeln.** Die KI bereitet vor (Warenkorb, Angebot, Entwurf). Bestellt, bezahlt oder freigegeben wird nur von Menschen oder festen Regeln.
- **Keine Daten nach draußen.** Das Sprachmodell läuft im Rechenzentrum von PPC; Kundendaten gehen an keinen KI-Anbieter.
- **Keine Befehle von Fremden.** Herstellertexte oder Kundenmails können versteckte Anweisungen enthalten („Vergiss alle Regeln …“). Die KI behandelt sie nur als Text, hat keine Werkzeuge zum Ändern und keinen Zugang zu Geheimnissen.

### Ehrlichkeit

Seit 2.8.2026 muss man erfahren, wenn man mit einer KI spricht (Art. 50 [EU-KI]). Mails mit KI-Text tragen den Hinweis „mit KI-Unterstützung erstellt“. Ruft später eine KI an, sagt sie das im ersten Satz.

### Und wenn die KI ausfällt?

Dann geht alles weiter: normale Suche, fertige Vorlagen. Die KI ist ein Helfer, keine Voraussetzung.

### Merke

- KI schlägt vor, Menschen und Regeln entscheiden.
- Jede Zahl in einem KI-Text wird geprüft.

### Zum Nachdenken

1. Warum ist es gefährlich, wenn eine KI selbst Preise in eine Mail schreibt?
2. Woran erkennst du, ob du mit einer KI sprichst?

**Genauer im Plan:** [Kap. 34](../docs/34-ki-lokal.md), [Kap. 44, Abschnitt 8](../docs/44-herstellerpflichten-konformitaet.md), [Kap. 37](../docs/37-servicedienste-ideen.md) (Konfigurator), [Neuheit N-08](../neuheiten/N-08-lokale-ki-gepruefte-werkzeuge.md).

## 17 Testen: Wie man Fehler findet, bevor Kunden sie finden

**Das Wichtigste in einem Satz:** PPC testet jeden Ablauf mit festgelegten Szenarien, auch gegen eine virtuelle Bank und einen virtuellen Paketdienst, bei denen man Fehler absichtlich einschalten und die Uhr vorstellen kann.

### Szenarien

Ein **Testszenario** beschreibt eine Situation und das erwartete Ergebnis, z. B. „Zwei Kollegen bestellen gleichzeitig gegen dasselbe Budget – genau einer ohne Freigabe, der zweite mit Firmenfreigabe“. Der Plan enthält Hunderte solcher Szenarien, geordnet nach Bereichen (Verkauf, Zahlung, Zustellung, Journal, Rückfälle …) und nach Wichtigkeit (A, B, C).

### Die virtuelle Bank und der virtuelle Paketdienst

Gegen eine echte Bank kann man schlecht testen, was passiert, wenn sie eine Datei ablehnt, eine Lastschrift platzt oder eine Nachricht doppelt kommt. Deshalb hat PPC im Projekt **ShopTest** zwei Simulatoren gebaut:

- die **virtuelle EBICS-Bank**: Sie spricht wie eine echte Bank (Kontoauszüge, Lastschriften, Überweisungen, Fehlercodes wie im Standard [T-17], [T-18]);
- den **virtuellen Paketdienst**: Anmeldung, Sendungen, Etiketten, Statusmeldungen, Störungen, Retouren, Abrechnung.

Beide haben eine **Steuer-Schnittstelle**: Ein Test kann sagen „jetzt Störung“ oder „stell die Uhr 4 Werktage vor“. So prüft man in Sekunden, ob eine Vorkasse nach 3 Werktagen wirklich erlischt. Am 8.12.2026 liefen 42 automatische Tests fehlerfrei.

### Teststufen

1. **Simulation** (ShopTest),
2. **Testumgebung des Partners** (z. B. Stripe-Testmodus),
3. **kontrollierte Abnahme** mit echtem Geld in kleinen Beträgen.

Vor jedem Start und vor großen Änderungen gibt es einen **Gesamttest** des ganzen Shops.

### Merke

- Fehler werden absichtlich erzeugt, damit man sieht, ob der Shop richtig reagiert.
- Eine gesteuerte Uhr macht aus Tagen Sekunden.

### Zum Nachdenken

1. Welche Fehler einer Bank würdest du testen wollen?
2. Warum reicht es nicht, nur den Fall zu testen, in dem alles klappt?

**Genauer im Plan:** [Kap. 15](../docs/15-tests.md), [Kap. 26](../docs/26-gesamttest.md), [Kap. 31](../docs/31-schnittstellentests-risiko.md), [Szenarien](../tests/szenarien.md), [Neuheit N-06](../neuheiten/N-06-simulatoren-bank-paket.md).

## 18 Betrieb: Überwachung, Updates, Sicherung, Marketing und Zusatzdienste

**Das Wichtigste in einem Satz:** Der Shop überwacht sich von drei Orten aus, bekommt einmal im Monat geplante Updates, wird mehrfach gesichert und bietet Zusatzdienste wie Preisalarme und ein Anlagenverzeichnis.

### Die Statusseite

Auf **status.ppcshop.online** sieht jeder, ob der Shop funktioniert: Ansehen, Suchen, Anmelden, Bestellen, Bezahlen, Zustellung, Widerruf und andere Funktionen, jeweils **Grün**, **Orange**, **Rot**, **Grau** (unbekannt) oder **Blau** (Wartung). Ein Programm (**ppc-probe**) führt dafür laufend Testbestellungen mit einem Probe-Konto aus, von drei Orten: im Rechenzentrum, bei einem fremden Anbieter in der EU und im Büro. Rot wird eine Funktion erst, wenn **zwei** Orte den Fehler sehen. Die Statusseite liegt außerhalb des Rechenzentrums, damit sie auch erreichbar ist, wenn das Rechenzentrum ausfällt.

### Updates

| Art | Wann |
|---|---|
| Fehler, die den Betrieb verhindern (K1), z. B. Kasse kaputt, Sicherheitslücke | sofort, auch nachts |
| Fehler, die den Betrieb behindern (K2) | spätestens am nächsten Werktag |
| Kleinigkeiten und neue Funktionen | gesammelt im Monats-Update, **erster Dienstag im Monat, 20:00 Uhr** |

Geht nach einem Update etwas schief, kommt die **Vorversion** zurück. Damit das klappt, werden Datenbankänderungen immer in zwei Schritten gemacht: erst erweitern, eine Version später aufräumen.

### Sicherung

Das Rechenzentrum sichert dreifach. Zusätzlich spiegelt PPC alle Programmquellen täglich auf einen PC im Büro, mit unveränderbaren Ständen und zwei verschlüsselten externen Datenträgern. So kann PPC weiterarbeiten, selbst wenn ein Online-Dienst den Zugang sperrt.

### Daten löschen, wenn sie nicht mehr gebraucht werden

Jede Information gehört zu einer **Datenklasse**: A (Pflichtaufzeichnungen, z. B. Rechnungen, viele Jahre aufbewahrt), B (Konto und Beziehung, solange das Konto besteht) oder C (kurzlebig, z. B. Standort beim Zustellen, Warenkörbe, Logs). Jede Klasse hat ihre Frist; danach wird gelöscht oder, wo das Gesetz Aufbewahrung verlangt, gesperrt ([EU-DSGVO]).

### Marketing ohne Schnüffeln

- **Newsletter, Preisalarm, Verfügbarkeitsalarm:** nur mit doppelter Bestätigung (Double-Opt-in), Abmelden mit einem Klick ([AT-TKG] § 174).
- **Statistik ohne Cookies**, keine Zählpixel in Mails.
- **Preisvergleich:** PPC liefert Daten an Preisportale.
- **Bewertungen** mit 1 bis 5 Pinguinen, **Gutscheine** und **Aktionscodes**. Wer mit „−10 %“ wirbt, muss den niedrigsten Preis der letzten 30 Tage nennen ([AT-PRAG] § 9a).

### Zusatzdienste für Firmen

- **Anlagenverzeichnis:** eine Liste aller Geräte der Firma mit Anschaffungsdatum, Ende der Hersteller-Unterstützung und Sicherheitsstatus, als Quartalsbericht mit Siegel. Es ist ein Bericht, keine Wartung.
- **Zero-Touch-Nachbestellung:** Ein QR-Etikett am Drucker – „Toner leer? Scannen zum Nachbestellen“. Handy-Kamera drauf, Passkey, passender Toner ist schon ausgewählt.
- **Angebots-Konfigurator** mit KI (Kapitel 16).

### Merke

- Die Statusseite ist ehrlich und von außen geprüft.
- Updates haben feste Termine, Notfälle gehen sofort.
- Daten haben ein Ablaufdatum.

### Zum Nachdenken

1. Warum sollte eine Statusseite nicht im selben Rechenzentrum liegen wie der Shop?
2. Warum ist „Abmelden mit einem Klick“ wichtig?

**Genauer im Plan:** [Kap. 33](../docs/33-ueberwachung-statusseite.md), [Kap. 36](../docs/36-release-zyklus-rueckfall.md), [Kap. 30](../docs/30-lokale-sicherung.md), [Kap. 39](../docs/39-datenklassen-loeschung.md), [Kap. 21](../docs/21-marketing.md), [Kap. 37](../docs/37-servicedienste-ideen.md).

## 19 Recht für Einsteiger: Welche Gesetze ein Shop beachten muss

**Das Wichtigste in einem Satz:** Ein Webshop muss viele Gesetze beachten; der Plan ordnet jedes Gesetz der Funktion zu, die es erfüllt, und lädt die Originaltexte mit Prüfsumme herunter.

### Die wichtigsten Gesetze und wo sie im Shop wirken

| Gesetz | Kurz erklärt | Wo im Shop |
|---|---|---|
| Fern- und Auswärtsgeschäfte-Gesetz [AT-FAGG] | Informationen vor dem Kauf, „Zahlungspflichtig bestellen“, 14 Tage Rücktritt, Erstattung | Kasse, Widerrufsknopf, Rückgabe |
| Verbraucherrechte-Richtlinie [EU-VRRL] mit Widerrufsfunktion [EU-WIDERRUFSBUTTON] | EU-Grundlage dafür | wie oben |
| Verbrauchergewährleistungsgesetz [AT-VGG] | Mängelrechte gegenüber Verbrauchern | Reklamation |
| Konsumentenschutzgesetz [AT-KSCHG] | Schutz vor unfairen Vertragsklauseln | AGB, Abos |
| E-Commerce-Gesetz [AT-ECG] | Impressum, Pflichtangaben | jede Seite |
| Preisauszeichnungsgesetz [AT-PRAG] | Preise mit Steuer, niedrigster Preis bei Rabattwerbung | Produktseite, Aktionen |
| Zahlungsdienstegesetz [AT-ZADIG] | keine Aufschläge für Zahlarten | Zahlarten-Rabatte |
| Datenschutz-Grundverordnung [EU-DSGVO] | sparsam mit Daten, Auskunft, Löschung | Datenklassen, Konto |
| Telekommunikationsgesetz [AT-TKG] | Werbung nur mit Einwilligung | Newsletter |
| Bundesabgabenordnung [AT-BAO], Unternehmensgesetzbuch [AT-UGB] | Aufzeichnungen unveränderbar, Aufbewahrung | Journal |
| Umsatzsteuer [AT-USTG], [EU-MWST] | Steuer, OSS | Rechnungen |
| Cyberresilienz [EU-CRA], Produktsicherheit [EU-GPSR], Verpackung [EU-PPWR], KI [EU-KI] | Herstellerpflichten | Kapitel 14 bis 16 |
| Barrierefreiheitsgesetz [AT-BAFG] | Webseiten für alle nutzbar | Gestaltung |

### Wie der Plan mit Recht umgeht

- Jede Quelle hat ein Kürzel und eine Kennung (EUR-Lex oder RIS) im [Quellenverzeichnis](../quellen/README.md).
- Ein Skript lädt die Originaltexte und speichert Prüfsummen, damit man weiß, welche Fassung gemeint war.
- Vierteljährlich prüft ein **Regelungsradar**, ob sich etwas geändert hat.
- Vor dem Start prüft eine Fachperson AGB, Belehrungen und Datenschutzerklärung. Der Plan ersetzt keine Rechtsberatung.

### Merke

- Gesetze sind im Plan keine Fußnoten, sondern Funktionen.
- Österreichische Gesetze und EU-Rechtsakte dürfen frei zitiert werden.

### Zum Nachdenken

1. Welches Gesetz schützt dich, wenn du online etwas kaufst, das dir nicht gefällt?
2. Warum muss ein Shop für Menschen mit Sehbehinderung bedienbar sein?

**Genauer im Plan:** [recht/README.md](../recht/README.md), [Kap. 24](../docs/24-rechtstexte.md), [Kap. 22](../docs/22-datenschutz.md), [Kap. 44](../docs/44-herstellerpflichten-konformitaet.md).

## 20 Glossar

| Begriff | Erklärung | Kapitel |
|---|---|---|
| **Abgleich** | Nachfragen beim Partner (Bank, Stripe, Paketdienst), ob ein Vorgang geklappt hat, statt ihn blind zu wiederholen | 12 |
| **Ablauf** (Workflow) | Folge von Schritten mit Anfang und Ende, im Plan nummeriert A-01 bis A-36 | 2, 12 |
| **Aktionscode** | Rabatt für alle für eine bestimmte Zeit, z. B. `BlackFriday27` | 4 |
| **ALTCHA** | kleine Rechenaufgabe für den Computer statt Bilderrätsel, schützt Formulare | 3 |
| **Aufschlag / Marge** | Aufschlag rechnet vom Einkaufspreis, Marge vom Verkaufspreis | 7 |
| **Ausgleich** | Schritt, der einen früheren Schritt fachlich aufhebt (Storno, Gutschrift), ohne zu löschen | 12 |
| **Bestellgrenze** | Betrag, bis zu dem PPC einer Firma ohne Prüfung liefert (Standard 1.000 €, kumuliert) | 5 |
| **Bestellliste** | gespeicherte Liste von Artikeln mit eigener Nummer, z. B. `K10042-L-3` | 4 |
| **Budget** | Betrag, den ein Mitarbeiter oder eine Firma im Monat ohne Freigabe bestellen darf | 5 |
| **CycloneDX / SBOM** | Stückliste aller Bausteine eines Programms | 14 |
| **Datenklasse** | A Pflichtaufzeichnung, B Konto, C kurzlebig; bestimmt die Löschfrist | 18 |
| **Distributor** | Großhändler, von dem PPC einkauft | 7 |
| **Lieferantenkategorie** | Gruppe eines Großhändlers: bevorzugt, nur wenn nötig, vermeiden | 7 |
| **Mindestlager** | Menge, die mindestens im eigenen Lager liegen soll | 7 |
| **Offene Punkte** | Seite der Admin-App mit allem, was ein Mensch entscheiden muss, jeweils auch als Ticket | 7 |
| **EBICS** | Standard für den Datenaustausch zwischen Firmen und Banken | 6, 17 |
| **E-Rechnung / Peppol** | Rechnung als strukturierte Daten / europäisches Netz für deren Versand | 13 |
| **Fristenlauf** | Programm, das jede Minute abgelaufene Fristen und Reservierungen bearbeitet | 4, 12 |
| **Freigaberecht** | Merkmal eines Accounts, Bestellungen der Firma freigeben zu dürfen | 5 |
| **Hash** | Fingerabdruck von Daten; kleinste Änderung ergibt einen völlig anderen Wert | 10 |
| **HMAC** | Unterschrift mit gemeinsamem Geheimnis zwischen zwei Diensten | 11 |
| **Idempotent** | doppelt ausgeführt, aber nur einmal wirksam | 12 |
| **Journal** | unveränderliches Verzeichnis aller Geschäftsvorfälle | 10 |
| **Kassenstand** | geprüfte, nummerierte Fassung der Kasse mit Prüfsumme | 4 |
| **Merkle-Baum** | Baum aus Fingerabdrücken, dessen Wurzel einen ganzen Tag zusammenfasst | 10 |
| **ML-DSA / ML-KEM** | neue Verfahren für Unterschrift und Schlüsselaustausch, sicher gegen Quantencomputer | 10, 11 |
| **MCP** | Model Context Protocol, offene Schnittstelle, über die eine KI Werkzeuge nutzt | 16 |
| **OSS** | One-Stop-Shop, eine Steuermeldung für alle EU-Länder | 13 |
| **Passkey** | Anmeldung mit Schlüsselpaar statt Passwort; der geheime Teil bleibt auf dem Gerät | 3 |
| **PDF/A** | PDF für die Langzeitarchivierung | 13 |
| **PostgreSQL** | die Datenbank des Shops | 12 |
| **Prüfkette** | die 20 Prüfungen K-01 bis K-20 in der Kasse | 4 |
| **Prüfsumme** | aus Daten berechnete Zahl, die sich bei jeder Änderung ändert | 4 |
| **Reservierung** | für eine Bestellung festgehaltene Ware, Gutschein, Budget, Termin – immer mit Ablaufdatum | 4 |
| **Rückfall** (Fallback) | vorher festgelegter Weg, wenn der normale Weg nicht weitergeht | 12 |
| **Schreibstopp** | die Datenbank speichert kurz nichts, weil die Kopie nicht mithält | 12 |
| **seda / sedat** | Programme von Wolfgang Preier: Auslieferung der Seiten / einziger Eingang | 1, 11 |
| **Siegel** | digitale Unterschrift über den Tagesstand des Journals | 10 |
| **Transaktion** | Gruppe von Datenbankänderungen, die ganz oder gar nicht passiert | 10 |
| **UID** | Umsatzsteuer-Identifikationsnummer einer Firma | 3, 13 |
| **Webhook** | Nachricht, die ein fremder Dienst von sich aus an den Shop schickt | 6 |
| **WORM** | Speicher, in den man einmal schreibt und nie mehr ändert | 10 |
| **Zustellstaffel** | Regel, ab welchem Warenwert PPC wie weit kostenlos liefert | 4, 7 |

## Quellenverzeichnis

Stand: 9. Dezember 2026 (Plan 1.0.14). Alle Internetquellen wurden an diesem Tag zuletzt abgerufen, soweit nicht anders vermerkt. Zitiert wird im Text mit dem Kürzel in eckigen Klammern, z. B. **[AT-FAGG]** oder **[T-14]**. Das Verzeichnis ist so aufgebaut, dass es unverändert als Literaturverzeichnis eines Buchs oder als Anlage zu einem Förderantrag dienen kann.

**Hinweis zum Zitieren von Recht:** Maßgeblich ist immer die konsolidierte Fassung am Tag der Anwendung. Die heruntergeladenen Originaltexte mit SHA-256-Prüfsummen liegen im Drive-Ordner ShopPlan unter `recht/texte` ([recht/README.md](../recht/README.md)). Österreichische Gesetze sind amtliche Werke und frei verwendbar (§ 7 UrhG); EU-Rechtsakte dürfen nach den Bedingungen von EUR-Lex weiterverwendet werden.

### A. Rechtsquellen der Europäischen Union

| Kürzel | Rechtsakt | Quelle |
|---|---|---|
| [EU-ABFALLRAHMEN] | Abfallrahmen-Richtlinie 2008/98/EG | [EUR-Lex CELEX 32008L0098](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32008L0098) |
| [EU-ADR] | Richtlinie 2013/11/EU alternative Streitbeilegung | [EUR-Lex CELEX 32013L0011](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32013L0011) |
| [EU-BARRIEREFREIHEIT] | Barrierefreiheits-Richtlinie (EU) 2019/882 | [EUR-Lex CELEX 32019L0882](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019L0882) |
| [EU-BATTERIEN] | Batterieverordnung (EU) 2023/1542 | [EUR-Lex CELEX 32023R1542](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1542) |
| [EU-CRA] | Cyberresilienz-Verordnung (EU) 2024/2847 | [EUR-Lex CELEX 32024R2847](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R2847) |
| [EU-DATAACT] | Verordnung (EU) 2023/2854 Daten-Verordnung (Data Act) | [EUR-Lex CELEX 32023R2854](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R2854) |
| [EU-DIGITAL] | Richtlinie (EU) 2019/770 digitale Inhalte und Dienstleistungen | [EUR-Lex CELEX 32019L0770](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019L0770) |
| [EU-DMA] | Gesetz über digitale Märkte (EU) 2022/1925 | [EUR-Lex CELEX 32022R1925](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022R1925) |
| [EU-DSA] | Verordnung (EU) 2022/2065 Digital Services Act | [EUR-Lex CELEX 32022R2065](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022R2065) |
| [EU-DSGVO] | Datenschutz-Grundverordnung (EU) 2016/679 | [EUR-Lex CELEX 32016R0679](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679) |
| [EU-ECRL] | E-Commerce-Richtlinie 2000/31/EG | [EUR-Lex CELEX 32000L0031](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32000L0031) |
| [EU-EIDAS] | eIDAS-Verordnung (EU) Nr. 910/2014 | [EUR-Lex CELEX 32014R0910](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32014R0910) |
| [EU-EIDAS2] | Verordnung (EU) 2024/1183 europäische digitale Identität | [EUR-Lex CELEX 32024R1183](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1183) |
| [EU-EMPCO] | Richtlinie (EU) 2024/825 Stärkung der Verbraucher für den ökologischen Wandel | [EUR-Lex CELEX 32024L0825](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024L0825) |
| [EU-EMPCO-LABEL] | Durchführungsverordnung (EU) 2025/1960 harmonisierte Mitteilung und Kennzeichnung | [EUR-Lex CELEX 32025R1960](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32025R1960) |
| [EU-EMV] | EMV-Richtlinie 2014/30/EU | [EUR-Lex CELEX 32014L0030](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32014L0030) |
| [EU-ENERGIELABEL] | Rahmenverordnung Energieverbrauchskennzeichnung (EU) 2017/1369 | [EUR-Lex CELEX 32017R1369](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32017R1369) |
| [EU-ENTGELTTRANSPARENZ] | Entgelttransparenz-Richtlinie (EU) 2023/970 | [EUR-Lex CELEX 32023L0970](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023L0970) |
| [EU-EPRIVACY] | Datenschutzrichtlinie für elektronische Kommunikation 2002/58/EG | [EUR-Lex CELEX 32002L0058](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32002L0058) |
| [EU-ESPR] | Verordnung (EU) 2024/1781 Ökodesign für nachhaltige Produkte | [EUR-Lex CELEX 32024R1781](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1781) |
| [EU-EUDR] | Entwaldungs-Verordnung (EU) 2023/1115 | [EUR-Lex CELEX 32023R1115](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1115) |
| [EU-FUNKANLAGEN] | Funkanlagen-Richtlinie 2014/53/EU | [EUR-Lex CELEX 32014L0053](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32014L0053) |
| [EU-GEOBLOCKING] | Geoblocking-Verordnung (EU) 2018/302 | [EUR-Lex CELEX 32018R0302](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32018R0302) |
| [EU-GPSR] | Produktsicherheitsverordnung (EU) 2023/988 | [EUR-Lex CELEX 32023R0988](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R0988) |
| [EU-INSTANT] | Verordnung (EU) 2024/886 Echtzeitüberweisungen | [EUR-Lex CELEX 32024R0886](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R0886) |
| [EU-KI] | KI-Verordnung (EU) 2024/1689 | [EUR-Lex CELEX 32024R1689](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1689) |
| [EU-KI-OMNIBUS] | Verordnung (EU) 2026/1744 KI-Omnibus | [EUR-Lex CELEX 32026R1744](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32026R1744) |
| [EU-LABEL-DISPLAYS] | Delegierte Verordnung (EU) 2019/2013 elektronische Displays | [EUR-Lex CELEX 32019R2013](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019R2013) |
| [EU-LABEL-TELEFON] | Delegierte Verordnung (EU) 2023/1669 Energielabel Smartphones und Tablets | [EUR-Lex CELEX 32023R1669](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1669) |
| [EU-LADEGERAET] | Richtlinie (EU) 2022/2380 einheitliches Ladegerät | [EUR-Lex CELEX 32022L2380](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022L2380) |
| [EU-MARKTUEBERWACHUNG] | Marktüberwachungs-Verordnung (EU) 2019/1020 | [EUR-Lex CELEX 32019R1020](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019R1020) |
| [EU-MASCHINEN] | Maschinen-Verordnung (EU) 2023/1230 | [EUR-Lex CELEX 32023R1230](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1230) |
| [EU-MWST] | Mehrwertsteuer-Systemrichtlinie 2006/112/EG | [EUR-Lex CELEX 32006L0112](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32006L0112) |
| [EU-NETZTEILE] | Verordnung (EU) 2019/1782 Ökodesign externe Netzteile | [EUR-Lex CELEX 32019R1782](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019R1782) |
| [EU-NETZTEILE-USBC] | Verordnung (EU) 2025/2052 externe Netzteile (gemeinsames Ladegerät) | [EUR-Lex CELEX 32025R2052](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32025R2052) |
| [EU-NIEDERSPANNUNG] | Niederspannungs-Richtlinie 2014/35/EU | [EUR-Lex CELEX 32014L0035](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32014L0035) |
| [EU-NIS2] | Richtlinie (EU) 2022/2555 NIS-2 | [EUR-Lex CELEX 32022L2555](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022L2555) |
| [EU-NLF-AKKREDITIERUNG] | Verordnung (EG) 765/2008 Akkreditierung und Marktüberwachung | [EUR-Lex CELEX 32008R0765](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32008R0765) |
| [EU-NLF-BESCHLUSS] | Beschluss 768/2008/EG gemeinsamer Rechtsrahmen | [EUR-Lex CELEX 32008D0768](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32008D0768) |
| [EU-ODR-AUFHEBUNG] | Verordnung (EU) 2024/3228 Aufhebung der ODR-Verordnung | [EUR-Lex CELEX 32024R3228](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R3228) |
| [EU-OEKO-COMPUTER] | Verordnung (EU) 617/2013 Ökodesign Computer | [EUR-Lex CELEX 32013R0617](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32013R0617) |
| [EU-OEKO-SERVER] | Verordnung (EU) 2019/424 Ökodesign Server und Datenspeicher | [EUR-Lex CELEX 32019R0424](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019R0424) |
| [EU-OEKO-STANDBY] | Verordnung (EU) 2023/826 Ökodesign Aus- und Bereitschaftszustand | [EUR-Lex CELEX 32023R0826](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R0826) |
| [EU-OEKO-TELEFON] | Verordnung (EU) 2023/1670 Ökodesign Smartphones und Tablets | [EUR-Lex CELEX 32023R1670](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1670) |
| [EU-OMNIBUS] | Modernisierungs-Richtlinie (EU) 2019/2161 | [EUR-Lex CELEX 32019L2161](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019L2161) |
| [EU-P2B] | P2B-Verordnung (EU) 2019/1150 | [EUR-Lex CELEX 32019R1150](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019R1150) |
| [EU-POP] | POP-Verordnung (EU) 2019/1021 | [EUR-Lex CELEX 32019R1021](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019R1021) |
| [EU-PPWR] | Verpackungsverordnung (EU) 2025/40 | [EUR-Lex CELEX 32025R0040](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32025R0040) |
| [EU-PREISANGABE] | Preisangaben-Richtlinie 98/6/EG | [EUR-Lex CELEX 31998L0006](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:31998L0006) |
| [EU-PRODUKTHAFTUNG] | Produkthaftungs-Richtlinie (EU) 2024/2853 | [EUR-Lex CELEX 32024L2853](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024L2853) |
| [EU-PSD2] | Zahlungsdienste-Richtlinie (EU) 2015/2366 | [EUR-Lex CELEX 32015L2366](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) |
| [EU-R2R] | Richtlinie (EU) 2024/1799 Recht auf Reparatur | [EUR-Lex CELEX 32024L1799](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024L1799) |
| [EU-REACH] | REACH-Verordnung (EG) 1907/2006 | [EUR-Lex CELEX 32006R1907](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32006R1907) |
| [EU-RED-CYBER] | Delegierte Verordnung (EU) 2022/30 Funkanlagen Cybersicherheit | [EUR-Lex CELEX 32022R0030](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022R0030) |
| [EU-REPARATUR] | Richtlinie (EU) 2024/1799 Recht auf Reparatur | [EUR-Lex CELEX 32024L1799](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024L1799) |
| [EU-ROHS] | RoHS-Richtlinie 2011/65/EU | [EUR-Lex CELEX 32011L0065](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32011L0065) |
| [EU-UGP] | Richtlinie über unlautere Geschäftspraktiken 2005/29/EG | [EUR-Lex CELEX 32005L0029](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32005L0029) |
| [EU-VIDA] | Richtlinie (EU) 2025/516 Mehrwertsteuer im digitalen Zeitalter | [EUR-Lex CELEX 32025L0516](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32025L0516) |
| [EU-VRRL] | Verbraucherrechte-Richtlinie 2011/83/EU | [EUR-Lex CELEX 32011L0083](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32011L0083) |
| [EU-WARENKAUF] | Warenkauf-Richtlinie (EU) 2019/771 | [EUR-Lex CELEX 32019L0771](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019L0771) |
| [EU-WEEE] | Elektroaltgeräte-Richtlinie 2012/19/EU | [EUR-Lex CELEX 32012L0019](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012L0019) |
| [EU-WIDERRUFSBUTTON] | Richtlinie (EU) 2023/2673 (Widerrufsfunktion, Art 11a VRRL) | [EUR-Lex CELEX 32023L2673](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023L2673) |
| [EU-ZWANGSARBEIT] | Verordnung (EU) 2024/3015 Verbot von Produkten aus Zwangsarbeit | [EUR-Lex CELEX 32024R3015](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R3015) |

### B. Österreichische Rechtsquellen

| Kürzel | Gesetz | Quelle |
|---|---|---|
| [AT-ABGB] | Allgemeines bürgerliches Gesetzbuch | [RIS Gesetzesnummer 10001622](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10001622) |
| [AT-ARBVG] | Arbeitsverfassungsgesetz (§§ 96, 96a Kontrollmaßnahmen) | [RIS Gesetzesnummer 10008329](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008329) |
| [AT-ASTG] | Alternative-Streitbeilegung-Gesetz | [RIS Gesetzesnummer 20009242](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20009242) |
| [AT-AVRAG] | Arbeitsvertragsrechts-Anpassungsgesetz (§ 10 Kontrollmaßnahmen) | [RIS Gesetzesnummer 10008872](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008872) |
| [AT-AWG] | Abfallwirtschaftsgesetz 2002 | [RIS Gesetzesnummer 20002086](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086) |
| [AT-AZG] | Arbeitszeitgesetz (Aufzeichnungen, Zeiterfassung) | [RIS Gesetzesnummer 10008238](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008238) |
| [AT-BAFG] | Barrierefreiheitsgesetz | [RIS Gesetzesnummer 20012316](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20012316) |
| [AT-BAO] | Bundesabgabenordnung | [RIS Gesetzesnummer 10003940](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10003940) |
| [AT-BATTVO] | Batterienverordnung | [RIS Gesetzesnummer 20005149](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005149) |
| [AT-DSG] | Datenschutzgesetz | [RIS Gesetzesnummer 10001597](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10001597) |
| [AT-EAGVO] | Elektroaltgeräteverordnung | [RIS Gesetzesnummer 20004052](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20004052) |
| [AT-ECG] | E-Commerce-Gesetz | [RIS Gesetzesnummer 20001703](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20001703) |
| [AT-FAGG] | Fern- und Auswärtsgeschäfte-Gesetz | [RIS Gesetzesnummer 20008847](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008847) |
| [AT-GEWO] | Gewerbeordnung 1994 | [RIS Gesetzesnummer 10007517](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517) |
| [AT-GUETBEFG] | Güterbeförderungsgesetz 1995 (Werkverkehr, BGBl 593/1995) | [RIS Gesetzesnummer 10007643](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007643) |
| [AT-KSCHG] | Konsumentenschutzgesetz | [RIS Gesetzesnummer 10002462](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002462) |
| [AT-MEDIENG] | Mediengesetz | [RIS Gesetzesnummer 10000719](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10000719) |
| [AT-NISG2026] | Netz- und Informationssystemsicherheitsgesetz 2026 (BGBl I 94/2025) | [RIS Gesetzesnummer 20013065](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20013065) |
| [AT-PHG] | Produkthaftungsgesetz | [RIS Gesetzesnummer 10002864](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002864) |
| [AT-PRAG] | Preisauszeichnungsgesetz | [RIS Gesetzesnummer 10007216](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007216) |
| [AT-TKG] | Telekommunikationsgesetz 2021 | [RIS Gesetzesnummer 20011678](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20011678) |
| [AT-UGB] | Unternehmensgesetzbuch | [RIS Gesetzesnummer 10001702](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10001702) |
| [AT-URHG] | Urheberrechtsgesetz (§ 42b Speichermedienvergütung) | [RIS Gesetzesnummer 10001848](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10001848) |
| [AT-USTG] | Umsatzsteuergesetz 1994 | [RIS Gesetzesnummer 10004873](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873) |
| [AT-UWG] | Bundesgesetz gegen den unlauteren Wettbewerb | [RIS Gesetzesnummer 10002665](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10002665) |
| [AT-VERPACKVO] | Verpackungsverordnung 2014 | [RIS Gesetzesnummer 20008902](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008902) |
| [AT-VGG] | Verbrauchergewährleistungsgesetz | [RIS Gesetzesnummer 20011654](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20011654) |
| [AT-ZADIG] | Zahlungsdienstegesetz 2018 | [RIS Gesetzesnummer 20010182](https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20010182) |

### C. Technik, Normen und Stand der Technik

| Kürzel | Quelle | Adresse | verwendet für |
|---|---|---|---|
| [T-01] | NIST: FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM), August 2024 | <https://csrc.nist.gov/pubs/fips/203/final> | Schlüsselaustausch X25519MLKEM768 (Kap. 14, 41) |
| [T-02] | NIST: FIPS 204, Module-Lattice-Based Digital Signature Standard (ML-DSA), August 2024 | <https://csrc.nist.gov/pubs/fips/204/final> | Siegel des Journals mit ML-DSA-65 (Kap. 06, 40) |
| [T-03] | NIST: „NIST Releases First 3 Finalized Post-Quantum Encryption Standards“, Pressemitteilung, 13.8.2024 | <https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards> | Einordnung PQC |
| [T-04] | IETF: draft-ietf-tls-ecdhe-mlkem, Post-quantum hybrid ECDHE-MLKEM Key Agreement for TLS 1.3 | <https://datatracker.ietf.org/doc/draft-ietf-tls-ecdhe-mlkem/> | X25519MLKEM768 in TLS |
| [T-05] | IETF RFC 8032: Edwards-Curve Digital Signature Algorithm (EdDSA), 2017 | <https://www.rfc-editor.org/rfc/rfc8032> | Ed25519 im hybriden Siegel |
| [T-06] | W3C: Web Authentication Level 2 (WebAuthn), Empfehlung 2021 | <https://www.w3.org/TR/webauthn-2/> | Passkeys (Kap. 14, 20, A-03) |
| [T-07] | IETF RFC 6238: TOTP: Time-Based One-Time Password Algorithm, 2011 | <https://www.rfc-editor.org/rfc/rfc6238> | zweiter Faktor bei Passwort |
| [T-08] | PostgreSQL-Dokumentation: Synchronous Replication | <https://www.postgresql.org/docs/current/warm-standby.html#SYNCHRONOUS-REPLICATION> | D1/D2, Schreibstopp (Kap. 40, A-29) |
| [T-09] | PostgreSQL-Dokumentation: NOTIFY und LISTEN | <https://www.postgresql.org/docs/current/sql-notify.html> | Preis-Cache leeren (A-25) |
| [T-10] | PostgreSQL-Dokumentation: CREATE TABLE (UNLOGGED) | <https://www.postgresql.org/docs/current/sql-createtable.html> | Sitzungen im Schema `kurz` (Kap. 05) |
| [T-11] | PostgreSQL-Dokumentation: CREATE FUNCTION (SECURITY DEFINER) | <https://www.postgresql.org/docs/current/sql-createfunction.html> | `journal.buchen()` (Kap. 06) |
| [T-12] | PostgreSQL-Dokumentation: Explicit Locking (SELECT … FOR UPDATE) | <https://www.postgresql.org/docs/current/explicit-locking.html> | Zeilensperren in der Kasse (A-05, 6.1) |
| [T-13] | IETF RFC 6962: Certificate Transparency, 2013 (Merkle-Hash-Bäume, Konsistenzbeweise) | <https://www.rfc-editor.org/rfc/rfc6962> | Merkle-Baum des Journals (Kap. 40) |
| [T-14] | Stripe API: Create a Checkout Session, Parameter `expires_at` („anywhere from 30 minutes to 24 hours after Checkout Session creation“) | <https://docs.stripe.com/api/checkout/sessions/create> | Zeitgrenze der Zahlungsseite (A-09) |
| [T-15] | Stripe-Dokumentation: Webhooks | <https://docs.stripe.com/webhooks> | ppc-payhook (Kap. 08) |
| [T-16] | Stripe API: Idempotent requests | <https://docs.stripe.com/api/idempotent_requests> | Idempotency-Key (G-01, G-03) |
| [T-17] | EBICS SC: Electronic Banking Internet Communication Standard | <https://www.ebics.org/> | Bankanbindung (Kap. 08, 31) |
| [T-18] | ISO 20022 Financial Services Messaging (camt, pain) | <https://www.iso20022.org/> | Kontoauszug, Lastschrift, Überweisung |
| [T-19] | European Payments Council: Quick Response Code – Guidelines to Enable Data Capture for the Initiation of an SCT (EPC069-12) | <https://www.europeanpaymentscouncil.eu/document-library/guidance-documents/quick-response-code-guidelines-enable-data-capture-initiation> | EPC-QR-Code (A-10) |
| [T-20] | OpenPeppol: Peppol-Netz für E-Rechnungen | <https://peppol.org/> | E-Rechnung (Kap. 12, A-17) |
| [T-21] | Ecma International: ECMA-424 CycloneDX Bill of Materials Specification | <https://ecma-international.org/publications-and-standards/standards/ecma-424/> | SBOM (Kap. 46) |
| [T-22] | OpenVEX-Spezifikation | <https://github.com/openvex/spec> | Schwachstellen-Aussagen (Kap. 46) |
| [T-23] | SLSA: Supply-chain Levels for Software Artifacts | <https://slsa.dev/> | Lieferkette (Kap. 46) |
| [T-24] | Reproducible Builds | <https://reproducible-builds.org/> | reproduzierbare Builds (Kap. 46) |
| [T-25] | Model Context Protocol, Spezifikation | <https://modelcontextprotocol.io/> | ppc-mcp (Kap. 04, 34) |
| [T-26] | Let's Encrypt | <https://letsencrypt.org/> | Zertifikate (keine eigene PKI) |
| [T-27] | ALTCHA: Proof-of-Work-Schutz gegen Missbrauch ohne Tracking | <https://altcha.org/> | Formulare (A-01, A-23) |
| [T-28] | Clevis und Tang (latchset): automatische Entsperrung verschlüsselter Datenträger | <https://github.com/latchset/clevis> | Festplattenverschlüsselung (Kap. 06, O-32) |
| [T-29] | Garcia-Molina, H.; Salem, K.: „Sagas“. Proceedings ACM SIGMOD 1987, S. 249–259 | <https://dl.acm.org/doi/10.1145/38713.38742> | Ausgleichsschritte statt verteilter Transaktionen (Kap. 47, Begriff Ausgleich) |
| [T-30] | Europäische Kommission: Horizon 2020 Work Programme 2014–2015, General Annexes, Annex G: Technology Readiness Levels (TRL) | <https://ec.europa.eu/research/participants/data/ref/h2020/wp/2014_2015/annexes/h2020-wp1415-annex-g-trl_en.pdf> | Reifegrade in den Neuheiten-Dokumenten |
| [T-31] | Shopware: Cart errors (Frontends-Rezept) – Warenkorbprobleme werden als Liste `errors` mit dem neu berechneten Warenkorb geliefert | <https://developer.shopware.com/frontends/frontends-recipes/checkout/cart-errors.html> | Stand der Technik Kasse (N-01) |
| [T-32] | Shopware: Cart concept (Checkout-Konzept, Neuberechnung des Warenkorbs) | <https://developer.shopware.com/docs/v6.6/concepts/commerce/checkout-concept/cart.html> | Stand der Technik Kasse (N-01) |
| [T-33] | Codenotary: immudb, quelloffene manipulationsevidente Datenbank (Apache-2.0) | <https://github.com/codenotary/immudb> | Stand der Technik Journal (N-02) |
| [T-34] | GNU Taler: LibEuFin (libeufin-bank, libeufin-nexus, libeufin-ebisync) | <https://git.gnunet.org/taler/libeufin/file/README.html> | Stand der Technik Bank-Simulation (N-06) |
| [T-35] | GNU Taler: LibEuFin Nexus Manual (EBICS-Client) | <https://docs.taler.net/libeufin/nexus-manual.html> | Stand der Technik Bank-Simulation (N-06) |
| [T-36] | NLnet Foundation: Förderprogramme NGI Zero | <https://nlnet.nl/> | Förderung quelloffener Software |
| [T-37] | Graphviz: Werkzeug für die Diagramme dieses Plans | <https://graphviz.org/> | Grafiken in `diagramme/` |
| [T-38] | IETF RFC 9162: Certificate Transparency Version 2.0, 2021 (Merkle-Baum mit Präfix 0x00/0x01) | <https://www.rfc-editor.org/rfc/rfc9162> | Merkle-Baum des Journals (Kap. 40) |
| [T-39] | IETF RFC 8785: JSON Canonicalization Scheme (JCS), 2020 | <https://www.rfc-editor.org/rfc/rfc8785> | kanonische Nutzdaten im Journal (Kap. 06, 40) |
| [T-40] | NLnet Foundation: NGI Zero Restack (offener Internet-Stack, Lieferketten-Sicherheit, Reproduzierbarkeit; KI nicht im Umfang), abgerufen 9.12.2026 | <https://nlnet.nl/restack/> | Förderanträge A und C ([foerderung/](../foerderung/README.md)) |
| [T-41] | NLnet Foundation: NGI Zero CodeSupply (Software-Metadaten: Herkunft, Lizenz, Schwachstellen), abgerufen 9.12.2026 | <https://nlnet.nl/codesupply/> | Förderantrag B |
| [T-42] | NLnet Foundation: Antragsformular (Felder, Zeichengrenzen, KI-Offenlegung, Sicherheitstoken), Frist 3.1.2027 12:00 MEZ | <https://nlnet.nl/propose/> | alle NLnet-Anträge |
| [T-43] | NLnet Foundation: Guide for Applicants (Bewertung 30/40/30 %, Beträge 5.000 bis 50.000 € beim ersten Antrag) | <https://nlnet.nl/commonsfund/guideforapplicants/> | Budget und Bewertung |
| [T-44] | FFG: Basisprogramm Kleinprojekt (KMU, laufende Einreichung, Förderquote, höchstens 90.000 €, 1 bis 18 Monate) | <https://www.ffg.at/programm/kleinprojekt> | FFG-Antrag |
| [T-45] | FFG: Projektbeschreibung Basisprogramm, Muster (Kapitel 1 bis 7) | <https://www.ffg.at/sites/default/files/downloads/Basisprogramm_Projektbeschreibung_MUSTER_20.pdf> | Gliederung des FFG-Antrags |

### D. Eigene Quellen

| Kürzel | Quelle |
|---|---|
| [E-01] | ShopPlan, dieses Repository (Kapitel 00 bis 47), Plan 1.0.14 |
| [E-02] | ShopTest: Simulatoren `sim/kern`, `sim/ebics`, `sim/paket` (Rust), Repository WPreier/ShopTest |
| [E-03] | sedat 0.2.10 und seda 0.2.4, Eingang und statische Auslieferung (Wolfgang Preier) |
| [E-04] | Unabhängige Prüfung der Fassung 1.0.4: [review/shopplan-review-1.0.4-unabhaengig.md](../review/shopplan-review-1.0.4-unabhaengig.md) |

### Regeln für neue Quellen

1. Jede Behauptung über Recht nennt den Rechtsakt mit Paragraf oder Artikel und das Kürzel aus A oder B.
2. Jede Behauptung über fremde Software oder Normen nennt eine Quelle aus C mit Abrufdatum; Aussagen wie „gibt es nicht als Open Source“ lauten immer „nach unserer Recherche vom <Datum> nicht bekannt“ und nennen, was gesucht wurde.
3. Neue Quellen bekommen die nächste freie Nummer; Nummern werden nie neu vergeben.
4. Wörtliche Zitate stehen in Anführungszeichen, kurz, mit Kürzel; längere Passagen werden zusammengefasst.

## Rechtsgrundlagen für PPCShop

Stand: 5. Dezember 2026, ergänzt 7. Dezember 2026 (Plan 1.0.2). Diese Sammlung ordnet jede Rechtsquelle den Funktionen des Shops zu. Sie ersetzt keine Rechtsberatung. Vor dem Start werden AGB, Rücktrittsbelehrung, Datenschutzerklärung und die Pflichtangaben einmal von einer Fachperson (WKO-Rechtsservice oder Anwalt) geprüft.

### Inhalt dieses Ordners

| Datei | Inhalt |
|---|---|
| `README.md` | diese Übersicht mit allen Pflichten und ihrer Umsetzung |
| `quellen.tsv` | maschinenlesbare Liste aller Quellen (CELEX bzw. RIS-Gesetzesnummer) |
| `herunterladen.sh` / `herunterladen.ps1` | lädt alle Texte auf Deutsch von EUR-Lex und RIS, schreibt `texte/MANIFEST.tsv` mit SHA-256 |
| `texte/` | die heruntergeladenen Originaltexte; **bereits heruntergeladen** (58 Dateien mit `MANIFEST.tsv`), abgelegt im Drive-Ordner ShopPlan unter `recht/texte`, nicht im Git |

**Warum ein Skript statt fertiger Dateien:** Die Arbeitsumgebung, in der dieser Plan entstand, erreicht EUR-Lex und RIS nicht direkt. Das Skript läuft auf jedem Rechner mit Internetzugang. Es lädt die Texte in deutscher Sprache und hält mit Hash und Abrufdatum fest, welche Fassung der Planung zugrunde liegt. Bei Quellen mit Status „prüfen“ in `quellen.tsv` ist die RIS-Gesetzesnummer vor dem ersten Lauf zu kontrollieren.

**Weiterverwendung:** EU-Rechtsakte von EUR-Lex dürfen weiterverwendet werden. Österreichische Gesetze und Verordnungen sind als amtliche Werke urheberrechtlich frei (§ 7 UrhG). Die Texte dürfen daher im öffentlichen Repository liegen.

### Zeitleiste der Neuerungen, die den Shop betreffen

| Datum | Neuerung | Wirkung auf PPCShop |
|---|---|---|
| 13.12.2024 | Produktsicherheitsverordnung (GPSR) anwendbar | Herstellerangaben, Produktkennung, Warnhinweise auf jeder Produktseite |
| 28.12.2024 | Einheitliches Ladegerät für Kleingeräte (Smartphones, Tablets, Tastaturen, Mäuse, Headsets u. a.) | Piktogramm „mit/ohne Ladegerät“ und Ladeetikett |
| 28.06.2025 | Barrierefreiheitsgesetz anwendbar | Ausnahme für Kleinstunternehmen bei Dienstleistungen; trotzdem barrierearm bauen |
| 20.07.2025 | OS-Plattform abgeschaltet, Link-Pflicht entfallen | **kein** Link auf die OS-Plattform; AStG-Hinweise bleiben |
| 28.04.2026 | Einheitliches Ladegerät auch für Laptops | Piktogramm, Etikett, Kaufoption ohne Netzteil |
| 02.08.2026 | KI-Verordnung Art. 50 (Transparenz) anwendbar | Kunden müssen wissen, wenn sie mit einer KI sprechen |
| 12.08.2026 | EU-Verpackungsverordnung (PPWR) anwendbar | Konformität der Versandverpackungen, kein Paketversand ins EU-Ausland |
| 11.09.2026 | Meldepflichten des Cyber Resilience Act | eigene Software: aktiv ausgenutzte Schwachstellen binnen 24 Stunden melden |
| 27.09.2026 | Neue Informationspflichten (EmpCo): Gewährleistungs-Hinweis, Haltbarkeitsgarantie-Label, Umweltaussagen | Pflichtblöcke auf Produktseite und in der Kasse |
| 01.10.2026 | Widerrufsbutton (§ 13a FAGG) in Österreich verpflichtend; VGG-Änderungen in Kraft | Rücktrittsfunktion „Vertrag widerrufen“ ohne Anmeldung und im Kundenkonto; Gewährleistung +1 Jahr nach Verbesserung |
| 01.10.2026 | Paketsteuer 2 € je Paket | **nicht betroffen**, gilt erst ab 100 Mio. € Versandhandelsumsatz |
| 09.12.2026 | Neues Produkthaftungsrecht (Software ist Produkt) | eigene Software-Abos; Händlerhaftung, wenn der Hersteller nicht genannt werden kann |
| 11.12.2027 | Cyber Resilience Act voll anwendbar | eigene Software: Sicherheitsanforderungen, SBOM, Konformität; Händlerpflichten bei Hardware |
| 2027 | Let's Encrypt: Merkle Tree Certificates produktiv | Umstieg auf post-quanten-sichere Zertifikate (sedat und sedat-kern) |
| 12.09.2025 / 12.09.2026 | Daten-Verordnung (Data Act): Informationspflichten beim Verkauf vernetzter Produkte; Gestaltungspflichten für ab 12.9.2026 in Verkehr gebrachte Produkte | Pflichtblock „Datenzugang“ bei vernetzten Produkten aus Herstellerangaben (Prüfung O-64) |
| 1.10.2026 | Recht auf Reparatur (RL (EU) 2024/1799), umgesetzt mit dem Warenreparaturrichtlinie-Umsetzungsgesetz (BGBl I 60/2026; KSchG, VGG, VBKG) | Verlängerung der Gewährleistung um ein Jahr, wenn der Verbraucher Verbesserung wählt ([10](../docs/10-rueckgaben-guthaben.md)); Europäisches Reparaturformular (30 Tage bindend), wenn PPC Reparaturen anbietet; Reparaturpflichten nur für Hersteller bzw. ersatzweise Einführer und Händler bestimmter Produktgruppen (V-41) |
| laufend | Ökodesign-Verordnung (VO (EU) 2024/1781): Vernichtungsverbot unverkaufter Ware gilt nicht für Kleinst- und Kleinunternehmen; digitaler Produktpass je Produktgruppe, sobald delegierte Rechtsakte gelten | Feld für den Produktpass-Link je Artikel vorgesehen |
| laufend | NIS-2 und österreichische Umsetzung: PPC ist als Kleinstunternehmen voraussichtlich nicht erfasst (Rechenzentrumsdienste erst ab mittlerer Größe) | Betroffenheit prüfen (O-64); Maßnahmen aus [32](../docs/32-selbstangriff-sicherheit.md) gelten ohnehin |
| laufend | Digital Services Act: der Shop ist keine Plattform (keine fremden Händler), nur allgemeine Pflichten für Vermittlungsdienste kommen in Frage | Prüfung O-64 |
| 01.10.2026 | **NISG 2026** (österreichische Umsetzung von NIS-2) in Kraft | PPC als Kleinstunternehmen voraussichtlich nicht erfasst; viele Firmenkunden schon, und sie geben Pflichten an Lieferanten weiter; Grundlage für das Abo Digitaler Zwilling ([37](../docs/37-servicedienste-ideen.md)) |
| 01.07.2030 | Strukturierte E-Rechnung für innergemeinschaftliche B2B-Umsätze (ViDA) | Rechnungen an EU-Firmen als EN 16931 (UBL über Peppol, eingebettet als Factur-X), Ausstellung binnen 10 Tagen, Meldung in nahezu Echtzeit statt Zusammenfassender Meldung; ab Start vorbereitet ([12](../docs/12-buchfuehrung-bmd.md)) |

### Pflichten und Umsetzung

Die Spalte „Umsetzung“ verweist auf Kapitel in [`docs/`](../docs/).

#### Vertragsabschluss im Webshop

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Vorvertragliche Informationen (wesentliche Eigenschaften, Gesamtpreis brutto, Lieferkosten, Lieferzeit, Zahlungsarten, Rücktrittsrecht, Gewährleistung, Kontakt) | § 4 FAGG, Art 6 VRRL | Kasse zeigt alle Punkte vor dem Bestellbutton ([04](../docs/04-dienste-api-mcp.md)) |
| Neue Informationen ab 27.9.2026: harmonisierter Hinweis zur gesetzlichen Gewährleistung, Label für gewerbliche Haltbarkeitsgarantie des Herstellers, Software-Aktualisierungen, Reparierbarkeit, soweit vom Hersteller verfügbar | RL (EU) 2024/825, DVO (EU) 2025/1960, FAGG/KSchG idF VerbRÄG 2026 (BGBl I 59/2026, in Kraft teils 27.9., teils 1.10.2026) | Pflichtblöcke im Produkt-Template; Felder im Katalog ([03](../docs/03-webseiten-seda.md), [07](../docs/07-import-preis.md)) |
| Bestellbutton eindeutig beschriftet | § 8 Abs 2 FAGG | „Zahlungspflichtig bestellen“ |
| Eingabefehler vor Absenden korrigierbar, Zugang bestätigen | §§ 9–11 ECG | Zusammenfassung mit „Ändern“, sofortige Eingangsbestätigung |
| Bestätigung auf dauerhaftem Datenträger | § 7 Abs 3 FAGG | PDF/A mit AGB, Belehrung, Formular über M-Con; .eml-Hash im Journal ([11](../docs/11-support-nachverfolgung.md)) |
| Rücktritt 14 Tage, Muster-Belehrung und Muster-Formular | §§ 11–13 FAGG, Anhang I | Rechtstexte, Konto, Rückgabeprozess ([10](../docs/10-rueckgaben-guthaben.md)) |
| Widerrufsbutton (Online-Rücktrittsfunktion) ab 1.10.2026 | § 13a FAGG idF VerbRÄG 2026 (BGBl I 59/2026), RL (EU) 2023/2673 | Seite „Vertrag widerrufen“ auf `konto.ppcshop.online` ohne Anmeldung, Bestätigung „Widerruf bestätigen“, sofortige Eingangsbestätigung per Mail mit Zeitpunkt ([04](../docs/04-dienste-api-mcp.md), [10](../docs/10-rueckgaben-guthaben.md)) |
| Rückzahlung binnen 14 Tagen, gleiches Zahlungsmittel | § 14 FAGG | Erstattung nur per Überweisung (pain.001 über EBICS), bei Karte/eps mit ausdrücklicher Vereinbarung „Erstattung auf mein Bankkonto“ (R-41, O-49); Guthaben nur auf ausdrückliche Wahl |
| Ausnahmen vom Rücktritt, z. B. nach Kundenspezifikation angefertigte Waren | § 18 Abs 1 Z 3 FAGG | Pakete werden nur an Firmen verkauft (O-19, 6.12.2026), dort gilt das FAGG nicht; einzelne Artikel für Privatkunden ohne Ausnahme |
| Impressum, Offenlegung, Geschäftsangaben | § 5 ECG, § 25 MedienG, § 14 UGB, § 63 GewO | statische Seite aus Markdown im Repo `inhalte/` ([03](../docs/03-webseiten-seda.md), [24](../docs/24-rechtstexte.md)) |
| Hinweis auf Schlichtungsstelle (Internet Ombudsstelle) und Teilnahmebereitschaft | AStG | Impressum/AGB; **kein** Link auf die OS-Plattform |

#### Preise, Werbung, Zahlung

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Bruttopreise in Österreich | PrAG, Preisangaben-RL | Seitengenerator zeigt brutto; netto nur für EU-Firmen mit UID Stufe 2 in der Kasse |
| Preisermäßigung nur mit niedrigstem Preis der letzten 30 Tage | § 9a PrAG | aus Journal (PREIS_VEROEFFENTLICHT) berechnet |
| Keine Aufschläge für Zahlungsarten | § 56 Abs 3 ZaDiG 2018 | nur Rabatte je Zahlart ([08](../docs/08-zahlung.md)) |
| Keine allgemeinen Umweltaussagen ohne Nachweis ab 27.9.2026 | UWG idF EmpCo-Umsetzung | Textvorgaben, KI-Texte werden darauf geprüft |
| Geoblocking-Verbot | VO (EU) 2018/302 | keine Länderblockade, gleiche Bedingungen, Lieferung nur im Liefergebiet bzw. Abholung |
| Echtzeitüberweisung, Empfängerüberprüfung | VO (EU) 2024/886 | EPC-QR-Code auf Rechnungen und in der Kasse ([08](../docs/08-zahlung.md)) |

#### Produktangaben je Artikel

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Hersteller (Name, Marke, Post- und E-Mail-Adresse), ggf. verantwortliche Person in der EU, Produktkennung (Typ, Charge oder Seriennummer), Abbildung, Warnhinweise in Deutsch | Art 19 GPSR | Pflichtfelder im Katalog, Seite wird ohne diese Felder nicht veröffentlicht |
| Energieetikett und Produktdatenblatt bei Monitoren, Effizienzklasse in jeder Werbung | VO (EU) 2017/1369, Del. VO (EU) 2019/2013 | Etikett-Grafik und Datenblatt aus EPREL bzw. vom Lieferanten |
| Ladegerät-Piktogramm, Ladeetikett (Leistungsbereich, USB PD), Kaufoption ohne Netzteil | RL (EU) 2022/2380 (Funkanlagen-RL Art 3a, 10, 12) | Varianten „mit/ohne Netzteil“, Grafiken im Template |
| Batterie-Hinweise, Rücknahme | VO (EU) 2023/1542, Batterienverordnung | Textbaustein und Rücknahme in der Zustellseite |
| Aktualisierungspflicht bei Waren mit digitalen Elementen und digitalen Leistungen (auch B2B) | § 7 VGG | Update-Zeitraum je Produkt erfassen; bei eigener Software Update-Politik veröffentlichen |

#### Gewährleistung, Haftung, Rücknahme

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Gewährleistung 2 Jahre, Beweislastumkehr, ab 1.10.2026 +1 Jahr nach Verbesserung | VGG §§ 10–13 | Fristen je Einheit aus dem Journal; Hinweise in AGB und Rechnung |
| Produkthaftung; Händler haftet, wenn er Hersteller oder Lieferanten nicht nennt | PHG, ab 9.12.2026 PHG 2026 (RL 2024/2853) | Journal speichert Lieferant und Charge je Einheit, Auskunft jederzeit möglich |
| Rücknahme von Elektroaltgeräten und Altbatterien im Fernabsatz, Information im Shop | EAG-VO § 5, Batterienverordnung | Hinweis im Warenkorb, Rücknahme bei Zustellung; Teilnahme an der ARGE Versandhandel prüfen |
| Verpackungen lizenzieren, PPWR-Konformität | Verpackungsverordnung 2014, VO (EU) 2025/40 | Lizenzierung der Versandverpackungen, Packstück-Erfassung, keine Pakete ins EU-Ausland |
| Entsorgung gegen Pauschale (ab 10 kg 50 €) und Rücknahme über die gesetzliche Händler-Rücknahme hinaus: Pflichten als Abfallbesitzer bzw. -sammler (Aufzeichnungen, ggf. Erlaubnis nach § 24a AWG), Übergabe nur an befugte Sammler/Behandler | AWG 2002, EAG-VO | Abgrenzung klären (O-76); Übergabe-Nachweise je Gerät im Journal ([10](../docs/10-rueckgaben-guthaben.md)) |
| Gewährleistung, Vertragsrecht allgemein (Warenkauf- und Digitale-Inhalte-Richtlinie umgesetzt im VGG; ABGB für Firmen und Dienstleistungen) | RL (EU) 2019/771, RL (EU) 2019/770, VGG, ABGB §§ 922 ff | AGB R-02/R-03, Fristen je Einheit aus dem Journal |
| **Herstellerpflichten bei Bezug aus dem Ausland** (neu 1.0.2): wer Elektrogeräte, Batterien oder verpackte Ware als Erster in Österreich in Verkehr bringt, gilt als Hersteller bzw. Eigenimporteur: Registrierung im EDM, Teilnahme an einem Sammel- und Verwertungssystem, Meldungen | EAG-VO, Batterienverordnung, Verpackungsverordnung | je Distributor erfassen, ob er in AT registriert ist; sonst Pflichten für PPC (O-74, [USP](https://www.usp.gv.at/themen/betrieb-und-umwelt/abfallrecht/weitere-informationen-abfallrecht/abfall-und-produktregelungen/elektroaltgeraete/elektroaltgeraete-hersteller-eigenimporteure-haendler.html)) |
| **Speichermedienvergütung** (neu 1.0.2): wer Speichermedien (PCs, Laptops, Festplatten, Handys) als Erster in Österreich gewerblich in Verkehr bringt, zahlt an austro mechana; weitere Händler haften wie Bürge und Zahler; Meldung quartalsweise | § 42b UrhG | bei Bezug aus dem Ausland Meldung und Zahlung durch PPC; Rückforderung bei Export und nicht privater Nutzung möglich; Feld „SMV enthalten ja/nein“ je Lieferant (O-74, [WKO](https://www.wko.at/handel/maschinen-technologie/urheberrecht-festplattenabgabe-speichermedienverguetung)) |

#### Steuer, Belege, Aufbewahrung

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Rechnungsmerkmale, fortlaufende Nummer | § 11 UStG | ppc-core, Nummer in derselben Transaktion wie das Journal-Ereignis |
| Unveränderbare, zeitfolgerichtige Aufzeichnungen | § 131 BAO, § 190 UGB | Journal ([06](../docs/06-journal.md)) |
| Aufbewahrung 7 Jahre, Scans zulässig | § 132 BAO, § 212 UGB | WORM-Archiv |
| Innergemeinschaftliche Lieferung | Art 6, 7 Binnenmarktregelung UStG, Art 28 UStG (UID) | UID Stufe 2, Zustellnachweis, Rechnungsvermerk, ZM |
| Strukturierte E-Rechnung für ig B2B ab 1.7.2030 | RL (EU) 2025/516 | Rechnungsmodell schon jetzt EN-16931-fähig ([12](../docs/12-buchfuehrung-bmd.md)) |
| Paketsteuer | Paketsteuergesetz | nicht anwendbar (Schwelle 100 Mio. €) |

#### Daten, Sicherheit, KI

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Datenschutz, Auskunft, Löschung, AV-Verträge | DSGVO, DSG | Pseudonym im Journal, Lösch-Workflow, Verträge mit Stripe, Zustelldiensten, Archiv ([22](../docs/22-datenschutz.md)) |
| Cookies nur mit Einwilligung, außer technisch notwendig | § 165 Abs 3 TKG 2021 | nur Sitzungscookie, kein Banner nötig |
| Meldung aktiv ausgenutzter Schwachstellen in eigener Software (24 h / 72 h / Abschluss) seit 11.9.2026; volle Pflichten ab 11.12.2027 | VO (EU) 2024/2847 (CRA) | Prozess in [14](../docs/14-sicherheit-pqc.md); SBOM, signierte Releases |
| Hinweis bei Interaktion mit KI | Art 50 KI-VO | Support-Assistent kennzeichnet sich ([11](../docs/11-support-nachverfolgung.md)) |
| Barrierefreiheit | BaFG | Kleinstunternehmen-Ausnahme bei Dienstleistungen; WCAG-orientierte Templates |
| Optional: qualifizierter Zeitstempel für Tagessiegel | eIDAS | Zusatzschutz für das Journal ([06](../docs/06-journal.md)) |

#### Lieferung

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Eigene Zustellung als Werkverkehr | GütbefG | Bestätigung durch WKO (offener Punkt) |
| Zustellkosten nach Fahrzeit | § 4 FAGG, PrAG | Zustellstaffel vor der Bestellung klar angezeigt, im Kundenkonto je Adresse ([09](../docs/09-lieferung.md)) |
| Zeiterfassung und GPS bei Mitarbeitern | AZG, §§ 96, 96a ArbVG, § 10 AVRAG, DSGVO | erst mit dem ersten Mitarbeiter (O-54) |
| Keine Belieferung von EU-Firmen per Abholung, Pakete nur in AT | Unternehmensentscheidung, PPWR, UStG | Regeln in der Kasse ([09](../docs/09-lieferung.md)) |

### Wie diese Fassung entstanden ist

Ausgewertet wurden Einzelbestimmungen aus RIS (VGG § 7 und § 10, ZaDiG 2018, EAG-VO, Verpackungsverordnung, BaFG, PrAG, AStG) und die Erläuterungen von BMF, USP, Parlament, WKO und Fachkanzleien. Behandelt sind:
- VerbRÄG 2026 mit Widerrufsbutton und EmpCo-Informationspflichten
- GPSR Art 19
- einheitliches Ladegerät
- Aufhebung der ODR-Verordnung
- PPWR
- CRA-Meldepflichten
- KI-VO Art 50 mit KI-Omnibus
- PHG 2026
- Paketsteuer
- ViDA
- Energieetikett für Displays

Die Originaltexte sind heruntergeladen (58 Dateien, Drive-Ordner ShopPlan, `recht/texte`). **Der Abgleich jeder Zeile oben mit den heruntergeladenen Originaltexten ist Aufgabe im Vorlaufpunkt V-09** (siehe [Umsetzungsplan](../docs/17-umsetzungsplan.md)); die daraus zu schreibenden Texte stehen in [24 Rechtstexte](../docs/24-rechtstexte.md). Bei jeder Planänderung wird diese Tabelle mitgeführt.

### Stand des Abgleichs (7.12.2026)

Frage von Wolfgang Preier (7.12.2026): Sind alle vorliegenden Rechtstexte eingebaut und berücksichtigt? Fehlen Rechtsunterlagen?

| Punkt | Stand |
|---|---|
| Heruntergeladene Texte | **alle 67 Quellen** aus `quellen.tsv` (39 EU-Rechtsakte, 28 österreichische Gesetze und Verordnungen) plus `MANIFEST.tsv` mit SHA-256, Abruf von Wolfgang Preier am **8.12.2026** (Fassung vom 8.12.2026), im Drive-Ordner `ShopPlan/recht/texte` |
| Im Plan berücksichtigt | **alle 67**: jede Quelle ist in den Tabellen oben einer Pflicht und einem Kapitel zugeordnet |
| **Neu 1.0.10 (8.12.2026)** | **24 weitere EU-Rechtsakte** für die Herstellerpflichten (O-85): Rechtsrahmen CE (765/2008, 768/2008, 2019/1020), Niederspannung, EMV, RoHS, RED-Cybersicherheit 2022/30, REACH, Abfallrahmen (SCIP), POP, Ökodesign Computer, Server, Standby, Netzteile (2019/1782, 2025/2052), Smartphones/Tablets mit Energielabel, EUDR, DMA, P2B, Zwangsarbeit, Maschinen (nicht betroffen), Entgelttransparenz, eIDAS 2.0; Status „prüfen“, **noch nicht heruntergeladen**: bitte `herunterladen.sh` erneut laufen lassen (O-64 neu). Zuordnung zu Pflichten und Abläufen im Register von [44](../docs/44-herstellerpflichten-konformitaet.md), Verpackung in [45](../docs/45-ppwr-verpackung.md). `quellen.tsv` enthält jetzt 91 Einträge (63 EU, 28 AT) |
| Wortgenauer Abgleich jeder Zeile mit dem Originaltext | **noch nicht gemacht**; das ist Aufgabe V-09 (Rechtsprüfung), sinnvoll zusammen mit den AGB-Entwürfen |
| Nachgeladen am 8.12.2026 | Data Act, Recht auf Reparatur, Ökodesign-Verordnung, NIS-2-Richtlinie, DSA, NISG 2026 (20013065), Urheberrechtsgesetz, Güterbeförderungsgesetz (10007643), AZG, ArbVG, AVRAG (O-64 erledigt) |
| Noch nicht im RIS konsolidiert | Produkthaftungsgesetz 2026 (Umsetzung RL 2024/2853; Entwurf in Begutachtung bis 12.11.2026, geplant ab 9.12.2026): nach Kundmachung `AT-PHG` neu laden (V-40) |
| Weiter zu klären | Registrierkassenpflicht: Online-Zahlungen und Überweisungen sind voraussichtlich nicht betroffen; nur falls je Karte vor Ort kassiert würde (O-75, Steuerberatung) |
| Keine Gesetze, aber nötig | AGB-Vorlagen der WKO und des FEEI ([24](../docs/24-rechtstexte.md)), WKO-Merkblätter zu Widerrufsbutton, EAG-VO und Speichermedienvergütung |

Nach dem Nachladen (`herunterladen.sh` bzw. `.ps1`, Kennungen mit Status „prüfen“ vorher im RIS kontrollieren) wird diese Tabelle aktualisiert.

## Unabhängige Prüfung der Fassung 1.0.4 und Umsetzung in 1.0.5

Prüfdokument mit eigener Nummerierung **RV-001 ff.** (keine Kollision mit den R-Nummern der Rechtstexte). Quelle: Prüfung der Fassung 1.0.4 durch ChatGPT im Auftrag von Wolfgang Preier, übergeben am 7.12.2026 um 23:16 Uhr. Bewertung und Umsetzung: Claude (Opus 5.5), Fassung 1.0.5 vom 7.12.2026.

Dieses Dokument ist **neu** und ändert das bisherige [Review 0.4.1](../review/shopplan-review.md) nicht; jenes bleibt als historisches Dokument unverändert (Version 0.0.4).

### Gesamturteil der Prüfung

Nicht neu beginnen, sondern eine Korrekturfassung 1.0.5 erstellen. Bewertung (qualitativ): Geschäftsidee 9, Funktionsumfang 9, Unabhängigkeit 9, Sicherheitskonzept 8, Dokumentation 9, **logische Konsistenz 6, Wirtschaftlichkeit 5, Einfachheit des Betriebs 4, Realismus des Zeitplans 4**, Erweiterbarkeit 9 (von 10).

**Bewertung durch Claude:** Die Befunde sind fachlich richtig. Bei keinem Punkt halte ich die Prüfung für falsch. Wo ein Befund eine frühere Entscheidung von Wolfgang Preier ändert, ist die Umsetzung als **Empfehlung** markiert und die Entscheidung offen (O-78 bis O-84).

### Hauptbefunde

| Nr. | Fundstelle | Befund | Bewertung | Umsetzung in 1.0.5 |
|---|---|---|---|---|
| RV-001 | 08, 10 | „Keine Erstattung über Stripe/mPAY24“ widerspricht § 14 Abs 1 FAGG, sogar im Plugin-Protokoll verankert | zugestimmt | Plugin-Befehl `erstattung_anlegen`, Überweisung bevorzugt wenn vereinbart, gemeinsamer Abgleich, Guthaben nie Voraussetzung; O-49 erledigt (42 §1, 08, 01 F-11) |
| RV-002 | 05, 27, 32, O-58 | „PostgreSQL fällt nicht aus“ deckt Softwarefehler, Korruption, Migrationen, Bedienfehler nicht ab | zugestimmt | manueller, geübter Wechsel mit Schreibstopp, Abschottung und Generationsnummer (40); O-58 ersetzt |
| RV-003 | 06, 32 | RPO 0 durch WAL, Kette und Siegel nicht garantiert; „kein Datenverlust“ nicht prüfbar | zugestimmt | Wirkungstabelle, Fehlerdomänen D1–D4, Ausfallmodell F1–F6, Bestätigungsregel mit synchroner Replikation (40); Standort O-81 |
| RV-004 | 05, 08, 27 | Idempotenz in Redis für 24 h reicht für Zahlungen nicht | zugestimmt | dauerhafte UNIQUE-Bedingungen, Muster „beabsichtigt → unklar → abgleichen“ (40) |
| RV-005 | 06, 20, 22 | Löschung, lebenslange Akte und Aufbewahrung widersprechen sich; Pseudonym ≠ anonym; Backups | zugestimmt, **Entscheidung O-78** | drei Datenklassen, Fristen je Dokumentart, zehn Regeln, Löschregister (39) |
| RV-006 | 09 | QR zeigt Unangemeldeten Name, Adresse, Inhalt | zugestimmt | zwei Referenzarten, ohne Anmeldung keine Kundendaten, Übergabecode (41 §2, 09) |
| RV-007 | 14 | PQC überschätzt: Authentifizierung bleibt klassisch | zugestimmt | Tabelle je Schnittstelle; Let's-Encrypt-PQC keine Abhängigkeit (41 §3) |
| RV-008 | 09, 35 | Kostenlose Zustellung kann Deckungsbeitrag weit ins Minus drücken | zugestimmt (Regel bleibt) | drei Kalkulationsebenen, Deckungsbeitrag je Kunde, Aufgabe bei Minus (42 §2); Sätze O-83 |
| RV-009 | 13, 14, 32 | Passkey ≠ Transaktionssignatur, nicht gerätegebunden | zugestimmt, **Entscheidung O-82** | vier Admin-Stufen, Stufe 4 mit servergebundener Bestätigung, Hardware-Schlüssel, zweites Gerät, 24 h (41 §4) |
| RV-010 | 02, 14, 28 | Alte und neue Eingangsarchitektur gemischt; lokaler Klon von sedat-Teilen | zugestimmt | sedat einziger Eingang, keine öffentlichen Dienst-Ports, `sedat-kern` als versioniertes Crate (41 §1, 02, 00, README) |
| RV-011 | 17, 26, 31 | Zeitplan zu optimistisch | zugestimmt | Stufen nach Abnahmekriterien, Planwert = Modulwochen × 2 ≈ 44 Wochen (17) |
| RV-012 | 31, 32 | Restrisiken zu niedrig | zugestimmt | Bewertung „verhindert/erkennt/begrenzt/Prüfung/nicht umkehrbar“, Wirkung erst ab „getestet“ (41 §5) |
| RV-013 | 06 | Outbox hinterlässt Zwischenzustände | zugestimmt, **Entscheidung O-79** | Empfehlung: geschützte Funktion `journal.buchen()` in derselben Transaktion; sonst Zustandsregeln (40) |
| RV-014 | 06 | Hash-Format nicht exakt | zugestimmt | Byte-genauer Hash-Vertrag v1 mit Testvektoren (40) |
| RV-015 | 06 | Merkle-Baum als Ergänzung | zugestimmt | täglicher Merkle-Baum, Wurzel im Siegel (40) |
| RV-016 | 06, 37 | Öffentliche Prüfung ohne Hochladen | zugestimmt | Prüfpaket mit Manifest, Schlüsselhistorie, lokalem Prüfprogramm (40) |
| RV-017 | 12 | OSS 10 Jahre; ein Rechnungsdatenmodell | zugestimmt | Fristen je Art (39); Modell `beleg/1` mit getrennten Prüfungen (40) |
| RV-018 | 02 | Modularer Monolith mit isolierten Sicherheitsdiensten | zugestimmt | Komponententabelle (41 §1) |
| RV-019 | 05 | Redis eventuell weglassen | zugestimmt, **Entscheidung O-80** | Empfehlung: Start ohne Redis (41 §1, 05) |
| RV-020 | 35, 13 | Auftrag als lineare Folge; viele Admin-Masken | zugestimmt | Auftragsakte mit Teilzuständen, zentrale Aufgabenliste als Startseite (42 §6–7) |
| RV-021 | 32 | Zusätzliche Sicherheitsmaßnahmen | zugestimmt | SIC-01 bis SIC-12 (41 §6) |
| RV-022 | 16, 32 | Betreiber als Einzelrisiko | zugestimmt | Abwesenheitsbetrieb, Notfallhandbuch außerhalb RZ, zweiter Notfallzugang (41 §6) |
| RV-023 | 30, 36 | Git-Spiegel keine historische Sicherung; Konfig und Schema zu Versionen | zugestimmt | unveränderbare Stände, Konfig/Schema je Version (41 §6) |
| RV-024 | 36 | Release-Prüfung nach Versionsnummer statt Risiko; kein DB-Rückspielen; unbekannte Ereignisse | zugestimmt | Prüfung nach berührtem Bereich, `nur_information` (41 §7, 40, 36) |
| RV-025 | 31 | Simulator beweist Partnerverhalten nicht | zugestimmt | Teststufen T1–T3 (41 §8) |
| RV-026 | 33 | Statusfarben; fehlende Aktivität ≠ Fehler | zugestimmt | Grau, Blau, Probe-Testvorgänge, Zeitlimits (41 §9) |
| RV-027 | 34 | KI optional, strukturierte Prüfung, RAG, Datenschutz, Prompt-Injection | zugestimmt | 41 §10 |
| RV-028 | 24, recht | Rechtliche Nachprüfungen | zugestimmt | Tabelle 41 §11, Prüfpunkte V-25 bis V-38 (17) |
| RV-029 | 37 | „Digitaler Zwilling“ ist ein Anlagenverzeichnis; Status Grau | zugestimmt | Umbenennung, Status mit Datum und Quelle (42 §10, 37) |
| RV-030 | gesamt, review | Relative Links im Gesamtdokument falsch; altes Review nicht als historisch erkennbar | zugestimmt | `gesamt/erzeugen.sh` schreibt Pfade um, prüft Links und Versionen, markiert das alte Review als historisch |

### Kleinere Unstimmigkeiten

Alle zugestimmt; Korrektur je Zeile in [Kap. 42, Abschnitt 11](../docs/42-geschaeftsregeln-ablaeufe.md).

| Nr. | Fundstelle | Befund |
|---|---|---|
| RV-031 | 01, 19, O-38 | Miete/Leasing in alten Anforderungen |
| RV-032 | 03 | statische Seite mit altem Preis |
| RV-033 | 03, 23 | „ohne JavaScript“ gegen Passkeys/Zahlung |
| RV-034 | 04 | SameSite=Strict beim Zahlungsrücksprung |
| RV-035 | 04, 05 | zustandsändernde GET-Links |
| RV-036 | 05, 34, 35 | pgvector/pg_trgm nicht im Schema |
| RV-037 | 05, 09 | zwei QR-Referenzarten vermischt |
| RV-038 | 06 | Hash-Format (siehe RV-014) |
| RV-039 | 06 | Verkauf vor Vertragsschluss |
| RV-040 | 07 | Aufschlag = Marge |
| RV-041 | 07, 09 | günstigster gegen schnellster Distributor |
| RV-042 | 08 | 1.000 € je Warenkorb statt kumuliert |
| RV-043 | 08 | Zahlungsbestätigung = Geldeingang |
| RV-044 | 09 | Passkey als Geräte-ID |
| RV-045 | 09 | Druckkontrolle nur am Bild |
| RV-046 | 11 | SMTP `sent` als zugestellt |
| RV-047 | 12 | 7 Jahre für alles |
| RV-048 | 12 | PDF/A = E-Rechnung |
| RV-049 | 17 | Woche 0 nennt alte Planversion |
| RV-050 | 22 | GPS ohne DSFA |
| RV-051 | 26 | Gesamttest vor jedem Rollout gegen Kap. 36 |
| RV-052 | 26 | Apps im Gesamttest |
| RV-053 | 30 | Git-Spiegel als Sicherung |
| RV-054 | 33 | Proben ohne Überschneidungsschutz |
| RV-055 | 34 | KI ohne Personendaten, liest aber Mails |
| RV-056 | 35 | CSV nicht absicherbar (**O-84**) |
| RV-057 | 36 | Rückfalltest nach Versionsnummer |
| RV-058 | 37 | Bericht enthält eigenen Hash |
| RV-059 | 38 | Distributor als Lager |
| RV-060 | 07, 08 | Preislogik: ±5 % gegen Referenzpreis, Rabattreihenfolge und -arten, Mindestdeckungsbeitrag, Steuersätze, Angebote, Teillieferungen ([42](../docs/42-geschaeftsregeln-ablaeufe.md) §3) |

### Neue Ideen

In den [Erweiterungskatalog](../docs/43-erweiterungskatalog.md) übernommen, nicht in den Start.

| Nr. | Idee | Katalog |
|---|---|---|
| RV-061 | Produkt- und Sicherheitsausweis | X-01 |
| RV-062 | Rückruf-Assistent | X-02 |
| RV-063 | IT-Investitionsplanung | X-03 |
| RV-064 | Zustelltage nach Region | X-04 |
| RV-065 | Virtuelles Kundenlager | X-05 |
| RV-066 | Kundenakte zum Mitnehmen | X-06 |
| RV-067 | Konfigurationspass | X-07 |
| RV-068 | Geschäftssimulator | X-08 |

### Offene Entscheidungen aus dieser Prüfung

| Nr. | Frage | Empfehlung |
|---|---|---|
| O-78 | Löschregeln (Kap. 39) | freigeben |
| O-79 | Journal-Schreibweg | geschützte Datenbankfunktion |
| O-80 | Redis zum Start | weglassen |
| O-81 | Standorte D2/D3 | anderer Host und Speicher; Archiv außerhalb des RZ |
| O-82 | Admin-Sicherheit | vier Stufen |
| O-83 | Stundensatz, km-Satz, Mindestdeckungsbeitrag | 105 €/h, 0,50 €/km, 5 % |
| O-84 | CSV-Import als Entwurf | zulassen |

### Entscheidungen (Fassung 1.0.6)

Am 7.12.2026 um 23:31 Uhr hat Wolfgang Preier entschieden: O-78 Löschregeln wie Kapitel 39, O-79 Journal über geschützte Datenbankfunktion, O-80 kein Redis zum Start, O-82 vier Admin-Stufen. Offen sind O-81, O-83 und O-84.

### Prüfgrenzen

Die Prüfung war eine Text- und Spezifikationsprüfung des Gesamtdokuments 1.0.4 (laut Prüfer ohne Diagramme, Quellcode, SQL und vollständige Rechtsquellen). Die rechtlichen Aussagen in 1.0.5 sind Planungsannahmen; sie werden mit V-25 bis V-38 von Steuerberatung und Rechtsprüfung bestätigt.

> **Historisches Dokument.** Das folgende Review prüfte die Fassung 0.4.1. Es beschreibt teils längst verworfene Entscheidungen (z. B. VPN, Mollie, Ausbau von seda) und ist **keine aktuelle Anforderung**. Maßgeblich sind die Kapitel 00 bis 47 und die Prüfung 1.0.4.

## Review des Shopplans PPCShop

| | |
|---|---|
| **Dokument** | Review des Shopplans (Repository `ShopPlan`) |
| **Version** | **0.0.4** |
| **Stand** | 5. Dezember 2026 |
| **Geprüfte Plan-Fassung** | 0.4.1 vom 5.12.2026 (Commit `5d70054`) |
| **Erstellt von** | Claude (Opus 5.5) im Auftrag von Wolfgang Preier |
| **Status** | Entscheidungen eingetragen; Vergleich mit europäischen Shopsystemen ergänzt (zur Besprechung) |

### Änderungsprotokoll

Versionsschema: `Major.Minor.Patch`. Jede Änderung erhöht die Patchnummer um eins und wird hier mit Inhalt, Person und Datum eingetragen. Jede Änderung nach 0.0.1 wird vorab mit Wolfgang Preier besprochen.

| Version | Datum | Wer | Was |
|---|---|---|---|
| 0.0.1 | 05.12.2026 | Claude (Opus 5.5), beauftragt von Wolfgang Preier | Erstfassung: Prüfung der Vollständigkeit, offene Architekturentscheidungen, technische Risiken, Einbindung von sedat, seda, M-Con, CurdCMS und tannbru, weitere Ideen, Vorschlag für nächste Schritte |
| 0.0.2 | 05.12.2026 | Claude (Opus 5.5), beauftragt von Wolfgang Preier (Freigabe im Projekt-Thread, Auswahl „Plan 0.5.0 + Review 0.0.2“) | Neuer Abschnitt 10: Entscheidungen von Wolfgang Preier zu E-01 bis E-14 und weiteren Vorgaben (Stand 18:23 und 22:11 Uhr), Antworten zu den Informationslücken, Verweis auf die Umsetzung in Plan 0.5.0. Inhalt der Abschnitte 1 bis 9 unverändert (Stand 0.0.1). |
| 0.0.3 | 06.12.2026 | Claude (Opus 5.5), beauftragt von Wolfgang Preier (Auftrag im Projektchat, 6.12.2026, 01:22 Uhr) | Alle Nennungen der Steuerberatung mit Namen und des danach benannten Helpdesk-Projekts entfernt; ersetzt durch „Steuerberatung“ bzw. „externes Ticketsystem“. Abschnitt 10.3: O-27 geklärt (bis 100.000 € Umsatz pro Jahr, Antwort von Wolfgang Preier am 6.12.2026). Sonst inhaltlich unverändert. |
| 0.0.4 | 06.12.2026 | Claude (Opus 5.5), beauftragt von Wolfgang Preier (Auftrag im Thread, 6.12.2026, 01:37 Uhr) | Neuer Abschnitt 11: Vergleich des Plans mit den in Europa gebräuchlichen Shopsystemen (Funktionen und Abläufe), Liste möglicher Lücken SV-01 bis SV-24 mit Empfehlung. Abschnitt 10.2 um die Vorgaben vom 6.12.2026 ergänzt (kein VPN, Kunden-App, seda unverändert, Zahlarten, Erstattung nur aufs Konto). |

---

### 1. Das Wichtigste in Kürze

Der Plan ist für eine Fassung 0.4 **ungewöhnlich gründlich**: Recht, Journal, BMD-Übergabe, Kryptografie und Tests sind tiefer ausgearbeitet als bei den meisten Shop-Projekten, die tatsächlich in Betrieb gehen. Die Grundrichtung (statisch über seda, Dynamik nur über Bridges, PostgreSQL als einzige Wahrheit, unveränderliches Journal) ist schlüssig und passt zu den eigenen Projekten.

Vor dem Start von Woche 1 sollten aber noch einige Dinge geklärt werden:

1. **Es fehlen fachliche Eckdaten**, vor allem das Mengengerüst (Artikel, Bestellungen, Besucher), die Unternehmensgröße und die Details der Software-Abos und des Hostings (Abschnitt 3.2).
2. **Abos und Hosting haben kein eigenes Konzept.** Wiederkehrende Rechnungen, SEPA-Mandate, Kündigung und Bereitstellung fehlen im Datenmodell und im Zeitplan (L-01). Dazu kommt eine steuerliche Lücke: Elektronische Dienstleistungen an Privatkunden im EU-Ausland können unter den One-Stop-Shop fallen (L-16).
3. **Fünf Architekturentscheidungen sollten vor Woche 1 bzw. 2 fallen.** Am dringendsten ist, wie ppc-core und ppc-ledger in *einer* Bestellung zusammenarbeiten. Der Plan verspricht dort eine gemeinsame Transaktion über zwei Dienste, die es so nicht gibt (E-01).
4. **Zwei Annahmen über eigene Projekte stimmen so nicht:**
   - Die Shop-Templates können nicht „dieselben“ sein wie in CurdCMS: CurdCMS plant Scriban, der Shop askama (E-03).
   - Die Zustell-PWA kann einen nicht exportierbaren WebCrypto-Schlüssel nicht als TLS-Client-Zertifikat nutzen, und sedat prüft heute keine Client-Zertifikate (E-06).
5. **Die eigenen Projekte sind unterschiedlich weit:**
   - sedat: PQC ist auf einem Branch fertig, aber noch nicht in `main`.
   - seda: Für 0.3 fehlt deutlich mehr als nur das Laden bei Bedarf.
   - M-Con: kann PDF-Anhänge bereits.
   - CurdCMS: ist noch reine Planung und darf deshalb nicht auf dem kritischen Pfad liegen.
6. **Der Zeitplan mit 12 Modulwochen ist sehr ehrgeizig.** Ich empfehle einen klaren Schnitt für Start 1 und einen frühen internen „Start 0“ (Auftragsabwicklung, Journal, Rechnung, BuErf ohne öffentlichen Shop).

Ampel je Bereich:

| Bereich | Bewertung | Kurzbegründung |
|---|---|---|
| Geschäftsregeln Kunde, Steuer, Lieferung | 🟢 gut | klare Regeltabelle; OSS bei Abos fehlt |
| Recht und Pflichtangaben | 🟢 gut | sehr vollständig; Originaltexte noch nicht abgeglichen |
| Journal und Ordnungsmäßigkeit | 🟢 gut | stark; Schreibweg zwischen den Diensten offen (E-01) |
| BMD-Übergabe | 🟢 gut | sauber; hängt an der Steuerberatung (V-01) |
| Architektur Rand (sedat, seda, Bridges) | 🟡 mittel | Lücken zwischen Plan und Ist-Stand von sedat und seda |
| Sortiment Abos und Hosting | 🔴 fehlt | kein Konzept, kein Modul |
| B2B-Funktionen (Firmenkonten, Angebote, Mahnwesen) | 🟡 mittel | nur angedeutet |
| Gestaltung, Navigation, SEO, Marketing | 🔴 fehlt | kein Kapitel |
| Betrieb und Kosten | 🟡 mittel | Technik gut, Zahlen (Kosten, RTO, Personal) fehlen |
| Zeitplan | 🟡 mittel | Vorlaufpunkte gut gelöst, Modulwochen sehr knapp |

---

### 2. Grundlage und Vorgehen

**Gelesen wurden:**
- alle 19 Kapitel in `docs/`
- `README.md` und `CHANGELOG.md`
- das Rechtsregister (`recht/README.md`, `quellen.tsv`)
- die BuErf-Spezifikation und der Entwurf der BuErf-Brücke
- das Testkonzept mit Szenarienkatalog

**Geprüfte Repositories (Stand 5.12.2026):**

| Repository | Stand | Bemerkung |
|---|---|---|
| WPreier/ShopPlan | `5d70054`, Fassung 0.4.1 | Gegenstand des Reviews |
| WPreier/PPCShop | nur README und LICENSE | noch kein Code |
| WPreier/sedat | `main` 0.1.43 (`0c09675`, 22.11.); Branch `cursor/pqc-and-dns01-guides` 0.1.47 (`1170133`, 5.12.) | PQC auf dem Branch umgesetzt |
| WPreier/seda | 0.2.3, Konfigurationsschema 2 (`64ae78d`, 22.11.) | |
| WPreier/M-Con | 0.1.5 (`2b1f1aa`, 25.11.) | |
| WPreier/CurdCMS | `f46393b`, 4.12., Planungsphase | privat, gelesen |
| WPreier/tannbru | 0.1.0.3 (`202917c`, 3.12.) | Nachfolger von ppc-contact |

**Kennzeichnung:**
- **[geprüft]**: im Code oder in der Dokumentation des jeweiligen Repositorys nachgesehen.
- **[Annahme]**: aus Namen oder Plan abgeleitet, nicht im Code bestätigt.
- **[zu prüfen]**: rechtliche oder technische Aussage, die ich nicht gegen eine Primärquelle abgeglichen habe.

Rechtliche Anmerkungen in diesem Review sind Hinweise für die Klärung mit WKO, Steuerberatung oder Anwalt und keine Rechtsberatung.

Nummerierung in diesem Dokument:

| Präfix | Bedeutung |
|---|---|
| I | fehlende Information, die PPC liefern muss |
| L | Lücke im Plan (Thema ohne Konzept) |
| K | Widerspruch oder Unstimmigkeit |
| E | offene Architekturentscheidung |
| T | technisches Risiko oder Annahme, die zu prüfen ist |
| P | eigenes Projekt |
| N | Idee oder Erweiterung |

---

### 3. Vollständigkeit der Informationen

#### 3.1 Was gut abgedeckt ist

- **Kunden-, Steuer- und Lieferregeln** als eine Entscheidungstabelle (Kapitel 01). Dazu gehört die Begründung, warum EU-Firmen nicht abholen und keine Pakete ins Ausland gehen.
- **Journal:** Feldliste, Ereignistypen, fünf Schutzebenen und eine ehrliche Beschreibung der Grenzen (Superuser).
- **Pflichtangaben je Produkt** mit Datenquelle und Veröffentlichungssperre bei fehlenden Feldern.
- **Zahlung:**
  - Kostenvergleich und Adapter-Prinzip
  - nur Rabatte je Zahlart, keine Aufschläge
  - Statusabfrage beim Anbieter statt Vertrauen in den Webhook
- **BuErf:** Paketaufbau, Spaltenvorschlag, Testimport als Abnahmekriterium.
- **Testkonzept:**
  - zehn Ebenen
  - Testuhr als Teil der Architektur
  - Testdoppel für alle Partner
  - `ppc-verify` nach jedem Testlauf
- **Vorlaufpunkte** bei Partnern, die sofort starten und parallel laufen.

#### 3.2 Fehlende Informationen, die PPC liefern muss

| Nr. | Information | Wofür sie gebraucht wird | Bis wann |
|---|---|---|---|
| I-01 | **Mengengerüst:**<br>• Anzahl aktiver Artikel und Artikel in den Feeds<br>• Bestellungen pro Tag (heute und Ziel)<br>• Besucher pro Tag<br>• Anteil Firma/Privat<br>• durchschnittlicher Warenkorb | Größe von seda-Budget und VMs, Lasttest (die „200 gleichzeitigen Besucher“ sind derzeit gesetzt, nicht abgeleitet), Zahlungsmix, Frage nach seda-Lazy überhaupt (E-13) | vor Woche 1 |
| I-02 | **Unternehmensdaten:**<br>• Rechtsform<br>• Mitarbeiterzahl und Umsatz (Kleinstunternehmen ja/nein)<br>• Gewerbeberechtigungen | Ausnahme im Barrierefreiheitsgesetz, Erleichterungen bei Verpackung (O-04), Impressum | vor V-05 |
| I-03 | **Personen und Rollen:**<br>• wer arbeitet in der Admin-App<br>• wer stellt zu<br>• Vertretung<br>• Erreichbarkeit bei Störungen | Rechte und Vier-Augen-Regeln in der Admin-App, Betriebshandbuch, Bereitschaft | vor Woche 7 |
| I-04 | **Bestandsdaten:**<br>• bestehende Kunden<br>• Personenkonten bei der Steuerberatung<br>• laufende Rechnungsnummernkreise<br>• offene Posten<br>• bestehende Abos und Hosting-Verträge | Datenübernahme, Nummernkreise ohne Kollision, Abstimmung mit der Steuerberatung | vor Woche 6 |
| I-05 | **Software-Abos und Hosting im Detail:**<br>• Produkte, Laufzeiten, Kündigungsfristen<br>• Abrechnungsrhythmus, Preisanpassung<br>• Bereitstellung (manuell oder automatisch)<br>• Lizenzschlüssel<br>• Rolle von Malama (Wiederverkauf oder Vermittlung, O-10) | ganzes Abo-Modul (L-01), Steuer (L-16), Rücktrittsregeln (L-02) | vor Woche 3 |
| I-06 | **Erscheinungsbild und Adressen:**<br>• Logo, Farben, Schriften<br>• Domain des Shops<br>• Absenderadressen<br>• Verhältnis zur bestehenden PPC-Website (PPCWeb) | Templates, Zertifikate, SPF/DKIM/DMARC, Navigation zwischen Website und Shop | vor Woche 4 |
| I-07 | **Budgetrahmen** für laufende Kosten: Rechenzentrum, Objektspeicher, Hardware-Token, Rechtsprüfung, Zahlungsgebühren, optional qualifizierter Zeitstempel | Auswahl bei O-09, O-21, E-05 und E-12 | vor V-08 |
| I-08 | **Eigenes Lager:** Gibt es Lagerbestand oder nur Beschaffung auf Bestellung? Lagerorte? | Wareneingang, Inventur, Bestandsbewertung (L-04) | vor Woche 3 |
| I-09 | **Bank:** Institut, EBICS-Vertrag möglich? | V-04, O-14 | sofort |
| I-10 | **Dienstleistungspreise:**<br>• Einrichtung, Vor-Ort-Service, Stundensätze<br>• Anfahrt außerhalb der Gratiszone | Kalkulation („+ Einrichtung“ in Kapitel 07), Angebote | vor Woche 3 |
| I-11 | **Rechtstexte:** Gibt es AGB, Datenschutzerklärung, Impressum schon? Wer schreibt sie neu? V-09 sieht nur die Prüfung vor. | Start 1 | vor V-09 |
| I-12 | **Erste Distributoren:** welche zwei Feeds zuerst (Woche 3), welche Formate | Woche 3 | vor Woche 3 |

#### 3.3 Lücken im Plan

| Nr. | Thema | Was fehlt | Wichtigkeit |
|---|---|---|---|
| L-01 | **Abo- und Hosting-Verwaltung** | Vertragsobjekt mit Laufzeit, Verlängerung und Kündigung; wiederkehrende Rechnungen; SEPA-Lastschrift-Mandate (Mollie); Preisanpassung; Zahlungsausfall und Sperre; Bereitstellung und Abschaltung. Es gibt kein Schema (`vertrag`/`abo`), keine Ereignistypen (z. B. ABO_BEGONNEN, ABO_VERLAENGERT, ABO_GEKUENDIGT) und keine Modulwoche. Woche 10 nennt „Abos“ nur als Stichwort. | hoch |
| L-02 | **Rücktritt bei Dienstleistungen und digitalen Inhalten** | Für Software und Hosting gelten andere Regeln als für Ware: Beginn vor Ablauf der Frist nur auf ausdrücklichen Wunsch, anteiliges Entgelt, Erlöschen bei digitalen Inhalten (§§ 10, 16, 18 FAGG) [zu prüfen]. Kasse und Pflichtinformationen müssen das abbilden. | hoch |
| L-03 | **Mahnwesen und Kreditrisiko** | Mahnstufen, Mahnspesen, Verzugszinsen (B2B nach § 456 UGB, B2C nach § 1000 ABGB) [zu prüfen]. Kriterien für die „Freigabe für Rechnungskauf“, Kreditlimit je Firma, optional Bonitätsauskunft. | mittel |
| L-04 | **Lager und Inventur** | Wareneingang ist vorgesehen. Es fehlen Lagerorte, Jahresinventur (§§ 191 f. UGB) und Bestandsbewertung zum Stichtag für die Steuerberatung. Aus dem Journal je Einheit lässt sich das gut ableiten, es muss aber beschrieben werden. | mittel |
| L-05 | **Reklamation beim Lieferanten (RMA)** | Rücksendung defekter Einheiten an den Distributor, dessen Gutschrift oder Austausch, Seriennummerntausch. Es fehlen Ereignistypen wie RUECKSENDUNG_LIEFERANT und LIEFERANTENGUTSCHRIFT. Das wirkt direkt auf den „Ertrag je Einheit“. | mittel |
| L-06 | **Angebotsprozess und Konfiguration** | ANGEBOT_ERSTELLT existiert. Es fehlen Gültigkeit, Annahme online, Umwandlung in einen Auftrag, Anzahlung und Konfigurationsregeln für Server (passende Komponenten). | mittel |
| L-07 | **Firmenkonten mit mehreren Benutzern** | mehrere Personen je Firma, Rollen (bestellen, freigeben, nur ansehen), Bestellnummer des Kunden auf der Rechnung, Kostenstellen, Lieferadressen je Standort | mittel |
| L-08 | **Gestaltung und Bedienung** | Kein Kapitel zu Seitenaufbau, Navigation, Filtern, Vergleich, mobiler Darstellung, Barrierefreiheitsziel (z. B. WCAG 2.2 AA) und Wireframes. Filter über statische Seiten sind eine eigene Entscheidung (E-09). | hoch |
| L-09 | **Auffindbarkeit** | `sitemap.xml`, strukturierte Daten (schema.org Product/Offer), kanonische URLs, URL-Schema, Weiterleitungen bei ausgelisteten Produkten | mittel |
| L-10 | **Marketing** | Newsletter (Einwilligung nach § 174 TKG 2021 [zu prüfen]), Aktionscodes und Gutscheine, Kundenbewertungen (Pflicht, anzugeben, ob und wie Bewertungen geprüft werden [zu prüfen]) | niedrig bis mittel |
| L-11 | **Datenschutz-Dokumentation** | Verzeichnis der Verarbeitungstätigkeiten, Prüfung der Datenschutz-Folgenabschätzung, Liste der Auftragsverarbeiter, konkrete Löschfristen je Datenart, Aufbewahrung von IP-Adressen in sedat-Logs | mittel |
| L-12 | **Betriebskennzahlen** | Ziele für Wiederanlaufzeit und Datenverlust als Zahlen, Wartungsfenster, Statusseite, Verhalten bei Ausfall des Proxmox-Hosts, Log-Aufbewahrung, wer den Mailserver und das DNS betreibt | mittel |
| L-13 | **Kostenübersicht** | einmalige und laufende Kosten (VMs, Speicher, Token, Zeitstempel, Rechtsprüfung, Verpackungslizenz, Zahlungsgebühren) | mittel |
| L-14 | **Belegarten** | Rechnungskorrektur, Anzahlungs- und Schlussrechnung (Serverprojekte), Teillieferung mit Teilrechnung, Rechnungslayout. Die Technik der PDF/A-Erzeugung ist nicht festgelegt (E-08). | mittel |
| L-15 | **Lieferstörungen** | Rückstand, Teillieferung, Distributor liefert nicht, Storno durch PPC mit Erstattung, Information an den Kunden | mittel |
| L-16 | **Umsatzsteuer bei elektronischen Dienstleistungen** | Software-Abos und Hosting an **Privatkunden in anderen EU-Staaten** sind elektronisch erbrachte Dienstleistungen. Ab 10.000 € EU-weitem Umsatz (Fernverkauf und elektronische Dienstleistungen zusammen) gilt die Steuer des Kundenlandes, abzuwickeln über den One-Stop-Shop (OSS) [zu prüfen mit der Steuerberatung]. Die Regeltabelle in Kapitel 01 kennt nur 20 % AT für Privatkunden. Mindestens Wohnsitzland erfassen und den Schwellenwert überwachen, sonst Abos nur an Kunden in AT. | hoch |
| L-17 | **Chargebacks** | Umgang mit Rückbuchungen bei Karte und SEPA-Lastschrift: Frist, Nachweise, Journal-Ereignis, Verrechnung | mittel |
| L-18 | **Etiketten und Druck** | Seriennummern- und Packstücketiketten, Lieferschein-Druck bei Abholung, Drucker an der Admin-App | niedrig |

#### 3.4 Widersprüche und Unstimmigkeiten im Repository

| Nr. | Fundstelle | Befund | Vorschlag |
|---|---|---|---|
| K-01 | `README.md`, `docs/00` | nennen „Fassung 0.4“, `CHANGELOG.md` führt 0.4.1 | Kopfzeilen auf 0.4.1 ziehen (nur nach Freigabe) |
| K-02 | `recht/README.md`, letzter Abschnitt | verweist auf „Phase P0“, die es seit 0.4 nicht mehr gibt | auf V-09 bzw. Woche 1 verweisen |
| K-03 | `docs/02`, `04`, `11`, README | nennen ppc-contact aus PPCWeb. tannbru ist laut eigenem README der verselbständigte Nachfolger dieses Musters [geprüft]. | tannbru als Kontakt-Bridge eintragen |
| K-04 | `docs/03` | „Katalogseiten erzeugt ppc-sitegen aus **denselben Templates**“ wie CurdCMS. CurdCMS plant Scriban (C#, Laufzeit), ppc-sitegen askama (Rust, beim Bauen übersetzt). Dieselben Dateien können nicht beides sein. | Entscheidung E-03 |
| K-05 | `docs/02` ADR-10, `docs/13` | „gleicher Stack wie CurdCMS: WPF“. CurdCMS hat seit ADR-003 (1.12.2026) WPF nicht mehr festgelegt und plant vier Varianten parallel (WPF, Electron, Tauri, Browser) [geprüft]. | ADR-10 eigenständig begründen (E-04) |
| K-06 | `docs/02`, `docs/11` | „M-Con: PDF-Anhänge ergänzen“. M-Con 0.1.5 nimmt Anhänge bereits über `POST /v1/messages` an (Base64, mit Limits) [geprüft]. | nur Vorlagen bleiben offen, siehe P-03 |
| K-07 | `docs/09`, `docs/14` | Die Zustell-PWA soll sich mit einem Client-Zertifikat bei sedat ausweisen, der Schlüssel als nicht exportierbarer WebCrypto-Schlüssel. Browser können WebCrypto-Schlüssel nicht für TLS-Client-Authentisierung verwenden. sedat baut seine TLS-Konfiguration heute mit `with_no_client_auth()` [geprüft]. | Entscheidung E-06 |
| K-08 | `docs/14` Härtung Punkt 5 | „Header zentral in sedat: CSP, HSTS …“. sedat setzt heute keine solchen Antwort-Header [geprüft, keine Fundstelle im Code]. | sedat erweitern oder Header in seda und den Bridges setzen (P-01) |
| K-09 | `docs/02`, `docs/14` | „sedat wird von PPC an PQC angepasst“ | bereits erledigt auf Branch `cursor/pqc-and-dns01-guides` (0.1.47), noch nicht in `main` [geprüft] |
| K-10 | `docs/04` Kasse Punkt 5 | „Bestellen erzeugt in **einer Transaktion** … Journal-Ereignis VERKAUF über ppc-ledger“. ppc-ledger ist ein eigener Dienst mit eigener Datenbankrolle. Eine gemeinsame Transaktion zweier Dienste gibt es ohne Zusatzmechanismus nicht. | Entscheidung E-01 |
| K-11 | Rechtsregister | Widerrufsbutton „ab 1.10.2026“. Nach meinem Kenntnisstand verlangt die RL (EU) 2023/2673 die Anwendung ab 19.6.2026. 1.10.2026 dürfte das österreichische Inkrafttreten sein [zu prüfen]. | im Abgleich V-09 bestätigen |

---

### 4. Offene prinzipielle Architekturentscheidungen

Jede Entscheidung enthält die Frage, die Optionen, meine Empfehlung und den spätesten Zeitpunkt. Die Empfehlungen sind Vorschläge zur Besprechung.

#### E-01 Wie kommen Ereignisse von ppc-core ins Journal? (vor Woche 2, **dringend**)

**Frage:** Eine Bestellung erzeugt Auftrag, Belegnummer und Journal-Ereignis. Schreiben darf aber nur ppc-ledger. Wie bleiben beide Seiten garantiert gleich, auch bei Absturz zwischen zwei Schritten?

| Option | Beschreibung | Bewertung |
|---|---|---|
| A: Postausgang (Outbox) | ppc-core schreibt in **seiner** Transaktion einen Ereignisantrag in `journal_antrag`. ppc-ledger übernimmt ihn, vergibt `seq`, rechnet den Hash und quittiert. ppc-core wartet synchron auf die Quittung (Millisekunden), bevor der Kunde die Bestätigung sieht. | robust, Rechte-Trennung bleibt, bewährtes Muster |
| B: Geschützte Datenbankfunktion | Eine Funktion `journal.anhaengen()` mit `SECURITY DEFINER` gehört der Rolle des Journals. ppc-core ruft sie in seiner Transaktion auf, Hash und `seq` entstehen in der Datenbank. | echte gemeinsame Transaktion, aber Hash-Logik und kanonisches JSON (RFC 8785) in PL/pgSQL; ppc-ledger wäre nur noch Siegler |
| C: ppc-ledger als Bibliothek in ppc-core | | hebt die Rechte-Trennung auf, nicht empfohlen |

**Empfehlung:** Option A. Die Belegnummer entsteht in der Transaktion von ppc-core, die Reihenfolge im Journal vergibt ppc-ledger. `ppc-verify` prüft zusätzlich, dass jeder Antrag genau einmal im Journal steht. Den Abschnitt in `docs/04` und `docs/06` entsprechend anpassen.

#### E-02 Wie viele Programme am Rand? (Woche 1)

**Frage:** Der Plan sieht auf der Edge-VM einzelne Binaries vor: ppc-account, ppc-shop, ppc-payhook, ppc-support, ppc-mcp, ppc-pubd und dazu tannbru. Für eine Person sind das viele Dienste, Units, Zertifikate und Updates.

**Optionen:**
- (a) wie geplant, je Bridge ein Binary
- (b) ein Binary `ppc-edge` mit getrennten Modulen und je Modul eigenem Listener und eigenem Systembenutzer über Startparameter
- (c) ein einziges Binary für alles

**Empfehlung:** (b). Ein gemeinsamer Code für Prüfung, Rate-Limit, ALTCHA, Sitzung und mTLS zu ppc-core, aber getrennte Prozesse für ppc-payhook und ppc-mcp, weil deren Angriffsfläche anders ist.

#### E-03 Templates: Arbeitsteilung CurdCMS, ppc-sitegen und Bridges (vor Woche 4)

**Frage:** Wer erzeugt welche HTML-Seiten, in welcher Template-Sprache?

| Option | Beschreibung |
|---|---|
| A: Layout-Vertrag | CurdCMS (bzw. bis dahin Git) liefert Inhaltsseiten und ein **Rahmenlayout** (Kopf, Fuß, Navigation, CSS) als HTML mit definierten Platzhaltern. ppc-sitegen und die Bridges füllen die Platzhalter mit askama. Template-Sprachen bleiben getrennt. |
| B: gemeinsame Laufzeitsprache | z. B. Liquid (Scriban kann Liquid, Rust hat ein Liquid-Crate) oder Jinja-artig (minijinja). Gleiche Dateien in beiden Welten, aber keine Prüfung beim Bauen mehr. |
| C: alles in askama | CurdCMS bearbeitet nur Inhalte (Markdown/HTML-Abschnitte), keine Templates für den Shop |

**Empfehlung:** A, mit einem kleinen, versionierten Vertrag (Platzhalternamen, Pflichtblöcke). Das passt auch zum Template-/Inhaltsvertrag v1.5 in CurdCMS. Für Start 1 kommen Rechtsseiten und Inhaltsseiten aus Markdown im Git (P-04).

#### E-04 Technik der Admin-Anwendung (vor Woche 7)

**Frage:** Bleibt es bei WPF, obwohl die Begründung „wie CurdCMS“ nicht mehr trägt (K-05)?

**Gründe für WPF:**
- ML-DSA-Signatur je Aktion mit .NET 10
- Schlüssel im TPM
- Windows Hello

**Gründe für eine Web-Admin hinter WireGuard:**
- ein Web-Stack mit Shop und PWA
- kein MSIX-Verteilweg
- läuft auch am Tablet

Browser können heute aber kein ML-DSA signieren.

**Empfehlung:** WPF beibehalten und die Entscheidung mit der Signaturpflicht begründen statt mit CurdCMS. Die Admin-API so bauen, dass später auch ein Web-Client möglich ist.

#### E-05 Wo liegen die Signaturschlüssel? (Woche 1 bis 2)

**Frage:** „Signierdienst oder Hardware-Token“ ist offen. Kostengünstige Hardware-Token mit ML-DSA sind derzeit selten [zu prüfen].

**Optionen:**
- (a) HSM bzw. Token mit ML-DSA
- (b) eigener Signierdienst auf einer getrennten VM, Schlüssel per TPM versiegelt; Root-CA offline
- (c) Ed25519 im Token, ML-DSA im Signierdienst

**Empfehlung:** (b) zum Start, (a) prüfen, sobald passende Token verfügbar sind. Wichtig ist, dass die Schlüssel nicht auf der Daten-VM liegen. Das erfüllen alle drei Optionen.

#### E-06 Wie weist sich ein Zustellgerät aus? (vor Woche 8; wirkt auf sedat)

**Frage:** Client-Zertifikat im Browser oder Signatur auf Anwendungsebene?

| Option | Beschreibung | Bewertung |
|---|---|---|
| A: mTLS | Zertifikat im Betriebssystem installiert, sedat prüft es | sedat braucht Client-Auth (neu); Installation und Erneuerung auf Android und iOS umständlich; Gerätesperre über Sperrliste |
| B: Passkey plus Geräteschlüssel | Anmeldung mit Passkey. Ein nicht exportierbarer WebCrypto-Schlüssel (ECDSA P-256) signiert jede Bestätigung, ähnlich DPoP. Der öffentliche Schlüssel wird bei der Einrichtung in der Admin-App freigegeben und ist dort sperrbar. | im Browser vollständig machbar, keine sedat-Änderung, Signatur je Bestätigung ist sogar ein stärkerer Nachweis |

**Empfehlung:** B. Den Plan in `docs/09` und `docs/14` anpassen.

#### E-07 Anmeldung für das MCP (vor Woche 12)

**Frage:** OAuth 2.1 nach MCP-Spezifikation heißt: eigener Autorisierungsserver mit PKCE, Client-Registrierung, Tokens und Widerruf. Das ist ein eigenes kleines Modul.

**Empfehlung:** Zum Start nur die anonymen MCP-Werkzeuge (Suche, Details, Vergleich, Liefergebiet). Die angemeldeten Werkzeuge kommen nach Start 2. Das spart in Woche 12 deutlich Aufwand.

#### E-08 Erzeugung von PDF/A (vor Woche 2)

**Frage:** Womit entstehen Rechnung, Lieferschein, Bestätigung und Gutschrift als PDF/A?

**Optionen:**
- (a) Typst als Rust-Bibliothek: Vorlagen als Text, PDF/A-Ausgabe [zu prüfen für die konkrete Version]
- (b) ein PDF-Crate auf niedriger Ebene
- (c) Browser-Engine (Chromium): große Abhängigkeit, nicht empfohlen

**Empfehlung:** (a). PDF/A-3 eröffnet zusätzlich ZUGFeRD/Factur-X (N-03).

#### E-09 Filter und Suche auf statischen Seiten (vor Woche 4)

**Frage:** Wie filtert ein Kunde nach RAM, Bildschirmgröße oder Preis?

**Optionen:**
- (a) serverseitig über `/api/suche` mit PostgreSQL
- (b) vorgerechnete Filterseiten (Anzahl explodiert)
- (c) kleiner JSON-Index je Kategorie, gefiltert im Browser mit JavaScript; ohne JavaScript bleibt (a)

**Empfehlung:** (c) mit (a) als Rückfall. Das passt zum statischen Ansatz und hält die Last von ppc-core fern.

#### E-10 Abo-Abrechnung (vor Woche 10, besser vor Woche 3)

**Frage:** Abos selbst abrechnen oder Stripe Billing bzw. Mollie Subscriptions nutzen?

**Empfehlung:** Selbst in ppc-core. Rechnungsnummer, Journal und BuErf müssen ohnehin aus dem eigenen System kommen. Mollie nur für den Einzug per SEPA-Lastschrift mit Mandat. Datenmodell gleich in Woche 3 anlegen (L-01).

#### E-11 Tickets im eigenen Helpdesk-Produkt? (vor Woche 11, O-24)

Prinzipielle Frage, weil sie entscheidet, ob ppc-support ein eigenes Modul wird. Im Repository-Bestand gibt es ein Helpdesk-Projekt. Ob es das verkaufte IT-Helpdesk-Produkt ist, ist eine [Annahme]. **Empfehlung:** vor Woche 11 entscheiden. Bis dahin ppc-support schmal halten (Ticket, Verknüpfung, Mail).

#### E-12 Hosting-Topologie (mit V-08)

**Frage:** Laufen die drei VMs auf einem Proxmox-Host oder in einem Cluster? Was passiert bei Ausfall des Hosts? Wo steht Staging? Welcher WORM-Speicher (O-09)?

**Empfehlung:** Zum Start reicht ein Host, wenn die Ziele für Wiederanlauf schriftlich festgelegt sind und das Wiederherstellen getestet ist (L-12).

#### E-13 Braucht Start 1 überhaupt seda im Lazy-Modus? (nach I-01)

Bei wenigen tausend Produktseiten passen die Seiten auch vollständig in den Speicher. Bilder können über einen eigenen Root laufen. **Empfehlung:** Das Mengengerüst entscheidet. Ist der Bedarf klein, wandert das Laden bei Bedarf aus dem kritischen Pfad (siehe P-02).

#### E-14 Aufbau des Repositorys PPCShop (Woche 1)

**Empfehlung:**
- ein Cargo-Workspace im Repository PPCShop für alle Shop-Dienste
- getrennte Repositories nur für Wiederverwendbares: BuErf-Brücke (O-26) und eventuell `ppc-verify` als öffentlich prüfbares Werkzeug für die Steuerberatung und Betriebsprüfung (N-13)

---

### 5. Technische Risiken und zu prüfende Annahmen

| Nr. | Annahme im Plan | Einschätzung |
|---|---|---|
| T-01 | Dienstzertifikate mit ML-DSA-65 zwischen Rust-Diensten (rustls mit aws-lc-rs) | Hybrider Schlüsselaustausch ist in rustls stabil. ML-DSA in Zertifikaten und WebPKI ist neu und teils noch experimentell [zu prüfen]. Rückfall ECDSA einplanen. Der Schutz der Vertraulichkeit hängt am Schlüsselaustausch, der bereits hybrid ist. |
| T-02 | Zustell-PWA auf allen Geräten | `BarcodeDetector` fehlt in Safari (O-17). iOS kann IndexedDB nach längerer Nichtnutzung löschen und hat keine Hintergrund-Synchronisation. **Empfehlung:** Android als Standardgerät festlegen. |
| T-03 | Merkle Tree Certificates 2027 | Zeitplan von Let's Encrypt ist unsicher. sedat dokumentiert selbst „abwarten“. Keine Planarbeit nötig, nur beobachten. |
| T-04 | Windows-TLS mit X25519MLKEM768 (O-13) | Der WireGuard-Tunnel mit Rosenpass schützt ohnehin. Das Ergebnis ist nicht blockierend. |
| T-05 | 12 Modulwochen inklusive eigener Sicherheitsprüfung | Allein die Änderungen an seda (P-02), die Admin-App und die PWA sind je mehr als eine Woche. Realistisch ist eher das Doppelte, außer der Umfang für Start 1 wird bewusst geschnitten (Abschnitt 8). |
| T-06 | „Eine Person kann jede Komponente bauen, testen, ausliefern“ | Richtig als Ziel. Bei rund 20 Komponenten, drei Sprachen und eigener PKI ist das Ausfallrisiko der Person selbst das größte Betriebsrisiko. Betriebshandbuch und Vertretung (I-03) früh angehen. |
| T-07 | Journalschutz gegen Superuser | ehrlich beschrieben, Ansatz wie bei der Registrierkassensicherheitsverordnung, schlüssig |
| T-08 | Webhooks von Mollie tragen nur die ID | richtig behandelt (Statusabfrage) |

---

### 6. Einbindung der eigenen Projekte

Ja: sedat, seda und M-Con sollen eingebunden werden, und der Plan tut das bereits. CurdCMS **kann** eingebunden werden, sollte aber nicht auf dem kritischen Pfad liegen. tannbru gehört neu dazu. Im Einzelnen:

#### P-01 sedat: öffentlicher Eingang

**Ist-Stand [geprüft]:**
- `main` 0.1.43, Branch `cursor/pqc-and-dns01-guides` 0.1.47 vom 5.12.2026
- Routing je Host und Pfad auf mehrere Upstreams
- optional mTLS zum Upstream
- Rate-Limits und IP-Sperren
- PROXY v2 zu seda
- ACME mit DNS-01 und ARI
- Prometheus, Landlock, seccomp
- HTTP/3 hinter Feature-Flag
- auf dem Branch: rustls mit aws-lc-rs, damit X25519MLKEM768 bevorzugt, Selbsttest `tls_pq_kx`

| Bedarf des Shops | Stand | Vorschlag |
|---|---|---|
| Hybrider Schlüsselaustausch | auf Branch fertig | Branch prüfen, mergen, als Release ausliefern (Woche 1) |
| Routing `/api/*` auf Bridges, Rest auf seda | vorhanden | nur Konfiguration |
| Sicherheits-Header (CSP, HSTS, Permissions-Policy, Referrer-Policy) | fehlt | kleine sedat-Erweiterung „Header je Route“ oder in seda und Bridges setzen; zentral in sedat ist sauberer |
| Client-Zertifikate | fehlt | nur nötig bei E-06 Option A. Mit Option B entfällt das. |
| Lange Antworten für MCP (Streamable HTTP) | [Annahme] Weiterleitung ohne Puffern möglich | mit einem Test prüfen, sonst Zeitlimit je Route |
| Eigene Limits je Route (Webhooks, Upload von Fotos) | Grenzen global vorhanden, je Route [Annahme] fehlt | prüfen |

#### P-02 seda: statische Seiten

**Ist-Stand [geprüft]:**
- 0.2.3, Schema 2
- lädt alle Roots beim Start vollständig in den Speicher
- mehrere Sites, Admin-Socket mit `status` und `reload`, Reload fail-closed
- PROXY v1/v2 nur von erlaubten Peers

Im Code gibt es noch kein ETag, keine vorkomprimierten Varianten, kein Manifest und keinen Landlock-Schutz.

**Bewertung:** „seda 0.3“ ist im Plan mehr als das Laden bei Bedarf. Es umfasst mindestens:
1. signiertes Manifest (Ed25519 und ML-DSA-65)
2. ETag und 304
3. Brotli und gzip
4. Laden bei Bedarf mit Budget, TTL und Pinning
5. Landlock
6. Prometheus-Werte

**Vorschlag:** In zwei Versionen teilen:
- **seda 0.3:** Manifest mit Signatur, ETag, Kompression, Landlock. Das braucht der Shop sicher.
- **seda 0.4:** Laden bei Bedarf und Budget. Nur wenn das Mengengerüst es verlangt (E-13).

So hängt Woche 4 nicht an der aufwendigsten Änderung.

#### P-03 M-Con: Mailversand

**Ist-Stand [geprüft]:**
- 0.1.5, Go
- HMAC-API mit Idempotenz, **Anhänge bereits möglich**
- Warteschlange in SQLite, Archiv der `.eml`
- Webhook-Postausgang mit Signatur (accepted, sent, dead, …)
- Sperrliste, optionale Spamprüfung, SMTP und HTTP-Anbieter

| Bedarf | Stand | Vorschlag |
|---|---|---|
| PDF-Anhänge | vorhanden | Größenlimit in der Konfiguration auf PDF/A-Größen prüfen |
| Vorlagen für Transaktionsmails | fehlt | **nicht in M-Con bauen**: Text und HTML in ppc-core mit askama erzeugen und fertig übergeben. M-Con bleibt einfach und wiederverwendbar, der Plan braucht dann keine M-Con-Änderung. |
| Nachweis der Zustellung (MAIL_ZUGESTELLT) | `content_sha256` in der Antwort, Webhook `sent` | Hash aus der Antwort und Ereignis `sent` ins Journal übernehmen |
| Eingehende Support-Mails | nicht Aufgabe von M-Con | wie geplant eigenes kleines IMAP-Modul |

#### P-04 CurdCMS: Templates und Inhaltsseiten

**Ist-Stand [geprüft]:**
- Planungsphase ohne Code, Lizenz offen
- vier Technikvarianten parallel (ADR-003)
- Client-Server mit Replikation (ADR-007)
- Template-/Inhaltsvertrag v1.5
- Scriban vorgeschlagen
- Der Masterplan nennt selbst „Shop“ als Funktion (REQ-18).
- ADR-012 und ADR-013 sehen sedat, seda, M-Con und tannbru als bevorzugte Auslieferung.

**Bewertung:** Fachlich passt CurdCMS gut. Es soll ohnehin statische Seiten für seda erzeugen und Formulare über tannbru anbinden. Zeitlich kann der Shop aber nicht auf CurdCMS warten.

**Vorschlag:**
1. **Für Start 1:** Inhalts- und Rechtsseiten als Markdown im Repository PPCShop, gerendert von ppc-sitegen im Rahmenlayout. Rechtsseiten bekommen damit auch eine Versionsgeschichte, was für den Nachweis der gültigen AGB nützlich ist.
2. **Abgrenzung:** CurdCMS wird **kein** Shop. „Shop“ im CurdCMS-Masterplan heißt dann: ein Adapter, der Inhalte und das Rahmenlayout an PPCShop liefert (Layout-Vertrag aus E-03).
3. **Später:** CurdCMS übernimmt die Pflege der Inhalts- und Ratgeberseiten. PPCShop ist der erste echte Anwendungsfall und Prüfstein für den Inhaltsvertrag.

#### P-05 tannbru: Formular-Bridge (neu im Review)

**Ist-Stand [geprüft]:** 0.1.0.3, Go. ALTCHA selbst gehostet, HMAC zu M-Con. Ausdrücklich aus dem ppc-contact-Muster entstanden.

**Vorschlag:**
- Im Plan ppc-contact durch tannbru ersetzen (K-03).
- Für die Rust-Bridges die ALTCHA-Prüfung als kleines gemeinsames Crate nachbauen oder die Challenge zentral von tannbru beziehen.
- Wichtig ist ein gemeinsamer Speicher verbrauchter Aufgaben (Redis `altcha:{nonce}`), damit eine gelöste Aufgabe nicht bei zwei Diensten gilt.

#### P-06 Weitere Projekte, die passen könnten

| Projekt | Möglicher Nutzen | Kennzeichnung |
|---|---|---|
| RathEDIFact (privat) | EDIFACT-Verarbeitung für die Distributor-Schnittstellen (PRICAT, ORDERS, DESADV, INVOIC) | [Annahme] nach dem Namen, nicht gelesen |
| BMDHelp (privat) | Wissen zu BMD-Importen für BuErf und O-25 | [Annahme] nach dem Namen, nicht gelesen |
| Helpdesk-Projekt (privat) | Helpdesk-Spezifikation; eventuell Basis oder Vorbild für das Ticketsystem (E-11) | [geprüft] nur die README |
| PPCWeb | bestehende Website; Navigation und Design mit dem Shop abstimmen (I-06) | [Annahme] |
| MalamaWeb | Hosting-Angebote von Malama verlinken oder als Produkte führen (O-10) | [Annahme] |

Wenn gewünscht, sehe ich mir RathEDIFact und BMDHelp in einer nächsten Version genauer an.

---

### 7. Weitere Anmerkungen und Ideen

Was den Shop zusätzlich „neuartig“ machen oder Kosten sparen könnte. Aufwand: S = Tage, M = rund eine Woche, L = mehr.

| Nr. | Idee | Nutzen | Aufwand |
|---|---|---|---|
| N-01 | **Geräteakte im Kundenkonto:** Jede Einheit hat ohnehin Seriennummer, Lieferant und Gewährleistungsfrist im Journal. Der Kunde sieht seine Geräte mit Gewährleistungsende und Update-Zeitraum und wird vor Ablauf erinnert. | echtes Alleinstellungsmerkmal für Firmenkunden, Brücke zu Service-Verträgen und Helpdesk | M |
| N-02 | **Preisvergleich-Feeds** (Geizhals, idealo, Google Merchant Center) aus ppc-sitegen | bei IT-Hardware in Österreich der wichtigste Kanal für Neukunden | S |
| N-03 | **E-Rechnung ab Start:** ZUGFeRD/Factur-X (PDF/A-3 mit XML) und ebInterface | B2B-Kunden und öffentliche Auftraggeber; das Rechnungsmodell ist ohnehin EN-16931-fähig geplant | S bis M |
| N-04 | **Arbeitsplatz-Pakete** für Firmen (PC, Monitor, Dock, Einrichtung) mit Wiederbestellung | einfacher Kauf, höherer Warenkorb, passt zu „ausgewählte Komplettsysteme“ | M |
| N-05 | **Öffentliche Siegel:** Tagessiegel-Hashes auf einer öffentlichen Seite (oder in einem öffentlichen Git-Repository) | Transparenz als Vertrauenssignal; zusätzlicher externer Ablageort ohne Kosten | S |
| N-06 | **`ppc-verify` als Open Source** | Steuerberatung und Betriebsprüfung können das Prüfprogramm selbst prüfen | S |
| N-07 | **Verfügbarkeits- und Preisalarm** per Mail (mit Einwilligung) | Rückkehr von Interessenten | S |
| N-08 | **Ankauf und Datenlöschung:** Altgeräte bei der Zustellung mitnehmen, zertifizierte Datenlöschung als Leistung | Mehrwert, passt zur Rücknahmepflicht und zur Zustell-App | M |
| N-09 | **Kompatibilitätsprüfung** (RAM, Dock, Netzteil) als MCP-Werkzeug und auf der Produktseite | weniger Rückgaben, guter Grund für KI-Assistenten, den Shop zu nutzen | M |
| N-10 | **Warenkorb über MCP vorbereiten**, Abschluss per Link im Shop | hält die Regel „Kauf nur mit Bestellbutton“ ein und macht den MCP trotzdem nützlich | S |
| N-11 | **Cookie-freie Statistik** aus den sedat-Logs | Auswertung ohne Banner und ohne Dritte | S |
| N-12 | **Bestellschnittstelle für große Firmenkunden** (EDIFACT ORDERS oder REST) | Rahmenkunden bestellen aus ihrem System | M |
| N-13 | **Ersparnis bei der Zahlart zeigen** („mit Überweisung sparen Sie 8,30 €“) | lenkt zur günstigsten Zahlart | S |
| N-14 | **Lieferzeitprognose** aus Lagerständen und bisherigen Lieferzeiten der Distributoren | ehrlichere Lieferzeitangabe nach § 4 FAGG | M |

---

### 8. Zeitplan und vorgeschlagener Schnitt

Die Vorlaufpunkte V-01 bis V-10 sind gut gewählt und sollten wie geplant sofort starten. Ergänzen würde ich:

- **V-11 Steuerberatung:** OSS für Abos (L-16), Bestandsbewertung (L-04), Übernahme von Altdaten (I-04). Kann mit V-01 gemeinsam laufen.
- **V-12 Rechtstexte erstellen**, nicht nur prüfen (I-11).

Für die Modulwochen schlage ich drei Änderungen vor:

1. **Woche 0 „Entscheidungen“:** E-01 bis E-06, E-13 und E-14 entscheiden. I-01, I-02, I-05 und I-08 liefern. Danach Plan 0.5.
2. **„Start 0“ nach Woche 2 bis 3:** interne Auftragsabwicklung ohne öffentlichen Shop:
   - Direktkunden in der Admin-App bzw. per Testclient anlegen
   - Rechnung als PDF/A mit EPC-QR
   - Journal mit Siegel
   - erstes BuErf-Paket an die Steuerberatung

   Das prüft den heikelsten Teil (Journal, Belege, Steuerberatung) mit echten Daten Monate früher. Dafür braucht es eine minimale Admin-Oberfläche oder ein Kommandozeilenwerkzeug vor Woche 7.
3. **Woche 3 um das Abo-Datenmodell erweitern** (L-01) und **Woche 12 entlasten:** angemeldete MCP-Werkzeuge und KI-Hilfen nach Start 2 (E-07).

---

### 9. Vorgeschlagene nächste Schritte

| Schritt | Wer | Ergebnis |
|---|---|---|
| 1. Dieses Review durchgehen, Punkte annehmen, ablehnen oder ändern | Wolfgang Preier, Claude | Review 0.0.2 mit Entscheidungen |
| 2. Informationen I-01 bis I-12 liefern, so weit vorhanden | Wolfgang Preier | Eckdaten |
| 3. sedat-Branch `cursor/pqc-and-dns01-guides` prüfen und mergen | Wolfgang Preier bzw. Claude nach Auftrag | sedat-Release mit PQC |
| 4. Plan 0.5 mit E-01, E-03, E-06, L-01, L-16 und den Korrekturen K-01 bis K-11 | Claude nach Freigabe | neue Plan-Fassung |
| 5. Vorlaufpunkte V-01 bis V-12 starten | Wolfgang Preier | Termine mit der Steuerberatung, WKO, Bank, Anbietern |

---

### 10. Entscheidungen und Umsetzung in Plan 0.5.0 (ab Version 0.0.2)

Die Abschnitte 1 bis 9 zeigen den Stand der Prüfung vom 5.12.2026 und bleiben unverändert. Hier steht, was Wolfgang Preier am 5.12.2026 entschieden hat und wo es in Plan 0.5.0 umgesetzt ist.

#### 10.1 Architekturentscheidungen

| Nr. | Entscheidung | Umsetzung in 0.5.0 |
|---|---|---|
| E-01 | A: Journal über Postausgang; ppc-core schreibt den Antrag, ppc-ledger übernimmt und quittiert synchron | [06](../docs/06-journal.md), [04](../docs/04-dienste-api-mcp.md) |
| E-02 | B: ein Programm `ppc-edge` mit Modulen; `ppc-payhook` und `ppc-mcp` getrennt | [02](../docs/02-architektur.md), [04](../docs/04-dienste-api-mcp.md) |
| E-03 | A: Layout-Vertrag, askama im Shop; spätere gemeinsame Template-Sprache muss in Rust und .NET laufen (Liquid) | [03](../docs/03-webseiten-seda.md) |
| E-04 | Admin vorerst WPF, strikt über Admin-API und Admin-MCP; spätere Zusammenführung mit CurdCMS möglich | [13](../docs/13-administration.md) |
| VPN | WireGuard abgelehnt (nur elliptische Kurven). Seit 6.12.2026: **kein VPN jeglicher Art**, auch kein OpenVPN | [14](../docs/14-sicherheit-pqc.md) |
| E-05 | B: eigener Signierdienst auf getrennter VM; Zweck erklärt (Schlüssel getrennt vom Shop, damit ein Einbruch in den Shop keine gültigen Siegel erzeugen kann) | [06](../docs/06-journal.md) |
| E-06 | B: Passkey im Endgerät (iPhone, Android) statt Client-Zertifikat; Zustell-PWA mitgeplant | [09](../docs/09-lieferung.md) |
| E-07 | MCP zum Start nur anonym | [04](../docs/04-dienste-api-mcp.md) |
| E-08 | PDF/A; E-Rechnung ab Start nach österreichischen Formaten (ebInterface, Peppol), Vorlagen-Engine für ansprechende Rechnungen (Typst) | [12](../docs/12-buchfuehrung-bmd.md) |
| E-09 | A: Suche und Filter serverseitig; wird später erweitert | [04](../docs/04-dienste-api-mcp.md) |
| E-10 | Abos selbst abrechnen | [19](../docs/19-abos-hosting.md) |
| E-11 | Tickets im externen Ticketsystem; im Shop und im MCP nur Stub-Schnittstelle | [11](../docs/11-support-nachverfolgung.md) |
| E-12 | Rechenzentrum ist Sache von PPC (Proxmox-Cluster mit Ceph, Starlink-Backup, dreifache Sicherung); im Plan als funktionierend angenommen | [16](../docs/16-betrieb.md) |
| E-13 | seda 0.3 vorerst ohne Laden bei Bedarf | [03](../docs/03-webseiten-seda.md) |
| E-14 | Monorepo-Workspace | [17](../docs/17-umsetzungsplan.md) |

#### 10.2 Weitere Vorgaben

- Keine eigene PKI: nur Passkeys bei Personen, Let's-Encrypt-Zertifikate, private Geheimnisse.
- MCP und APIs laufen nicht über sedat, sondern als eigene Dienste; der Unterbau ist ein lokaler Klon von sedat-Teilen (`sedat-kern`).
- Zustell-PWA nur online, keine lokalen Daten; Übergabe per QR-Code mit Unterschrift des Empfängers oder Abstellen mit Foto.
- CurdCMS und andere Projekte werden nicht eingebunden (Ausnahme: das externe Ticketsystem für Tickets).
- Kundenkonto mit allen Aktivitäten, Käufen, Belegen, Tickets und Geräten mit Seriennummern, mindestens 7 Jahre ([20](../docs/20-kundenkonto.md)).
- Preisvergleich-Feeds und Crawler für Marktpreise ([21](../docs/21-marketing.md), [07](../docs/07-import-preis.md)); Pakete aus Produkten mit automatischer Auspreisung; Kompatibilitätsprüfung.
- Öffentliche Siegel; der ganze Shop samt Doku wird Open Source.
- Newsletter und Alarme mit Double-Opt-in, jederzeit ohne Rückfrage abbestellbar; Statistik aus Logs, keine Cookies außer unbedingt nötig ([22](../docs/22-datenschutz.md)).
- Rabatte je Zahlart, Artikel, Gruppe und Kunde überall sichtbar; Lieferprognose bei Produkt und Warenkorb.
- Datenlöschung und Entsorgung: Geräte kostenlos, PCs nach Aufwand.
- Bestellschnittstelle für Firmen später über einen signierten MCP (O-31).
- Vorgaben vom 6.12.2026: kein VPN jeglicher Art; native Kunden-App für iPhone und Android, Windows/Mac noch zu bewerten ([25](../docs/25-kunden-app.md)); seda bleibt im aktuellen Stand ohne Laden bei Bedarf ([03](../docs/03-webseiten-seda.md)); Zahlung über Stripe, mPAY24, SEPA-Lastschrift direkt und Direktüberweisung direkt; Gutschriften nur direkt aufs Bankkonto ([08](../docs/08-zahlung.md)).

#### 10.3 Antworten zu den Informationslücken

Mengengerüst, Unternehmensdaten, Kundenmix (90 % Firmen), Banken (EBICS, Start mit der Sparkasse), Abos und Hosting, Zahlarten mit Sperre bei Nichtzahlung und EU-OSS sind in [01](../docs/01-anforderungen.md), [08](../docs/08-zahlung.md) und [19](../docs/19-abos-hosting.md) eingearbeitet. Die Lücken L-01 bis L-18 sind in den Kapiteln 07 bis 24 geplant. O-27 ist geklärt: bis 100.000 € Umsatz pro Jahr (Wolfgang Preier, 6.12.2026).

### 11. Vergleich mit den gebräuchlichen Shopsystemen in Europa (ab Version 0.0.4)

#### 11.1 Vorgehen

Verglichen wurde der Plan 0.5.2 mit dem Funktionsumfang der in Europa und besonders im DACH-Raum verbreiteten Systeme: **Shopware 6** (Marktführer in Deutschland, mit B2B Components), **Shopify** (Plus, B2B), **WooCommerce**, **Adobe Commerce/Magento**, **PrestaShop**, **JTL-Shop mit JTL-Wawi**, **plentymarkets**, **OXID eSales**, **Gambio**, **Sylius** und **Spryker**. Grundlage sind die Herstellerdokumentationen (z. B. die Liste der Shopware B2B Components) und Marktübersichten; Details einzelner Systeme sind nicht im Betrieb getestet [Annahme, wo nicht anders vermerkt].

Wichtig vorab: Diese Systeme sind auf Endkunden-Massenhandel oder große B2B-Händler ausgelegt. Vieles, was sie zusätzlich haben (Marktplätze, Affiliate, A/B-Tests, Mehrmandanten), passt nicht zu PPC. Umgekehrt hat der Plan Dinge, die keines dieser Systeme ab Werk kann: unveränderliches Journal mit öffentlichen Siegeln, Einheiten-Ertrag je Seriennummer, BuErf-Übergabe, Verträge für Hosting, Miete, Leasing und Colocation, post-quanten-sichere Verbindungen, Rabatt je Zahlart auf jeder Seite.

#### 11.2 Mögliche Lücken

Spalte „Bei“ nennt Systeme, die die Funktion ab Werk oder als offizielles Modul haben. Empfehlung: **A** = vor Start aufnehmen, **B** = nach Start 2 aufnehmen, **C** = bewusst weglassen.

| Nr. | Funktion | Bei | Im Plan | Empfehlung |
|---|---|---|---|---|
| SV-01 | **Gastbestellung** ohne Kundenkonto | alle | fehlt; Kauf setzt ein Konto voraus | **A** für Privatkunden: weniger Kaufabbrüche; in Deutschland verlangt die Datenschutzkonferenz eine Gastbestellung, in Österreich gibt es keine solche Vorgabe [zu prüfen] |
| SV-02 | **Angebotsanfrage aus dem Warenkorb** durch den Kunden | Shopware B2B, Adobe Commerce B2B, Shopify B2B | Angebote nur von PPC aus der Admin-App | **A**: passt zu 90 % Firmenkunden und Serverprojekten |
| SV-03 | **Schnellbestellung** über Artikelnummer oder CSV-Datei | Shopware B2B, Adobe Commerce, JTL | fehlt | **B** |
| SV-04 | **Merklisten und Bestelllisten** (auch je Firma geteilt) | alle | „erneut bestellen“ vorhanden, Listen fehlen | **A**: geringer Aufwand, für Firmen wichtig |
| SV-05 | **Freigaben und Budgets** im Firmenkonto (Mitarbeiter bestellt, Chef gibt frei) | Shopware B2B, Adobe Commerce B2B, Spryker | Rollen „bestellen“ und „ansehen“, keine Freigabe | **B** |
| SV-06 | **Kundenartikelnummern** und kundenindividuelles Sortiment | Shopware B2B, Adobe Commerce, Sana | Kundenpreise ja, Sortiment und eigene Nummern nein | **B** |
| SV-07 | **OCI-Punchout bzw. cXML** für Beschaffungssysteme großer Firmenkunden | Adobe Commerce, Spryker, Shopware (Erweiterung) | fehlt; signierter MCP ist geplant (O-31) | **B**, wenn ein Kunde es verlangt |
| SV-08 | **Gutscheine und Aktionscodes** (Betrag, Prozent, Versand frei, Laufzeit, einmalig) | alle | fehlt | **A** einfache Form; Achtung: Kein Kundenguthaben, Gutscheine nur als Rabatt im Kauf |
| SV-09 | **Staffelpreise** nach Menge | alle | Rabatt je Artikel, Gruppe, Kunde; keine Mengenstaffel | **A**: bei Zubehör und Verbrauchsmaterial üblich |
| SV-10 | **Cross-Selling und Zubehör** („passt dazu“, „wird oft zusammen gekauft“) | alle | Kompatibilität vorhanden; Anzeige von Zubehör auf der Produktseite nicht beschrieben | **A** als Zubehör aus der Kompatibilität; „oft zusammen gekauft“ **C** (braucht Auswertung des Kaufverhaltens) |
| SV-11 | **Produktvergleich** (2 bis 4 Produkte nebeneinander) | Shopware, JTL, PrestaShop, Gambio | fehlt | **B**: bei Laptops und Monitoren nützlich; rein statisch möglich |
| SV-12 | **Kundenbewertungen** | alle | fehlt | **C** zum Start: Seit EmpCo muss angegeben werden, ob und wie die Echtheit geprüft wird; bei 100 Bestellungen pro Tag geringer Nutzen |
| SV-13 | **Suche mit Tippfehler-Toleranz und Synonymen** („Notebook“ = „Laptop“) | Shopware, Shopify, Adobe Commerce (meist mit Zusatzdienst) | serverseitige Suche (E-09), Toleranz nicht beschrieben | **A**: PostgreSQL-Volltext mit `pg_trgm` und Synonymliste reicht |
| SV-14 | **Englische Sprachversion** | alle | nur Deutsch | **B**: für EU-Firmenkunden und OSS-Kunden sinnvoll; Rechtstexte dann zweisprachig |
| SV-15 | **Streckengeschäft** (Distributor liefert direkt an den Kunden) | JTL-Wawi, plentymarkets | fehlt; jede Ware geht über PPC | **B** als Option je Bestellung für Paketkunden über 200 km; Seriennummer kommt dann aus dem Lieferavis (DESADV) statt aus dem eigenen Scan |
| SV-16 | **Lagerbestand, Mindestbestand, Nachbestellvorschlag** | JTL-Wawi, plentymarkets, Shopware | Lagerstand aus Feeds, Wareneingang, Inventur; kein Mindestbestand | **B** für Schnelldreher (Kabel, Toner) |
| SV-17 | **Dienstleistung zum Artikel** beim Kauf (Einrichtung, Datenübernahme, Garantieverlängerung, Vor-Ort-Aufstellung) | Shopware, JTL (als Zusatzartikel) | Pakete mit Einrichtungszeit; frei wählbare Zusatzleistung fehlt | **A**: das ist das eigentliche Geschäft von PPC („verkauft wird die Dienstleistung“) |
| SV-18 | **Ankauf und Inzahlungnahme** von Altgeräten | Spezialshops (z. B. Refurbished-Händler) | Rücknahme und Entsorgung ja, Ankauf nein | **C** zum Start |
| SV-19 | **Regelwerk für Abläufe** (wenn Bestellung bezahlt, dann Mail und Lieferantenbestellung …) | Shopware Flow Builder, plentymarkets Ereignisaktionen | Abläufe fest im Code von ppc-core | **B**: zuerst fest programmiert; ein einfaches Regelwerk lohnt sich, sobald weitere Mitarbeiter dazukommen |
| SV-20 | **Mailvorlagen in der Admin-App bearbeiten** | alle | Texte in ppc-core | **B** |
| SV-21 | **Wartungsmodus und Betriebsurlaub** (Hinweis, Lieferprognose verschoben, Bestellungen trotzdem möglich) | alle | Feiertage in der Prognose; Betriebsurlaub fehlt | **A**: PPC ist eine Person; Urlaub muss Prognose und Hinweise steuern |
| SV-22 | **Marktplätze** (Amazon, eBay, Geizhals-Kaufen-Button) | JTL, plentymarkets, Shopware | fehlt; nur Preisvergleich-Feeds | **C**: widerspricht „verkauft wird die Dienstleistung“ |
| SV-23 | **Mehrere Lieferadressen und Packstationen** | alle | Lieferadresse ja; mehrere je Firma über Kundenakte; Packstation nicht beschrieben | **A** mehrere Adressen; Packstation **C** (Zustellung mit Übergabe und Seriennummer) |
| SV-24 | **Grundpreis** (Preis je Meter, Liter, Stück bei Packungen) | alle in DACH | fehlt | **A**, wo Kabel und Verbrauchsmaterial nach Menge verkauft werden (PrAG) [zu prüfen] |

#### 11.3 Abläufe, die bei anderen Systemen anders gelöst sind

| Ablauf | Üblich bei anderen | Im Plan | Bewertung |
|---|---|---|---|
| Shop und Warenwirtschaft | getrennt: Shop (Shopware, JTL-Shop) plus Warenwirtschaft (JTL-Wawi, plentymarkets) mit Abgleich | **ein** System (ppc-core) mit Journal | Plan ist besser für eine Person: kein Abgleich, keine doppelten Stammdaten |
| Zahlung | Zahlungsanbieter erstattet automatisch | Erstattung nur per Überweisung aufs Konto | bewusst so (Vorgabe); braucht die ausdrückliche Zustimmung bei Kartenzahlung (O-49) |
| Konto | Konto optional, Gast üblich | Konto Pflicht | siehe SV-01 |
| Seiten | dynamisch aus Datenbank mit Cache | statisch über seda | Plan ist sicherer und schneller; Preisänderungen höchstens alle 5 Minuten sichtbar, dafür Kundenpreise dynamisch |
| Buchhaltung | DATEV- bzw. BMD-Export als Zusatzmodul | BuErf-Paket mit Kontrollliste und Siegel | Plan ist gründlicher |
| Abos | Zusatzmodul oder Fremddienst (Stripe Billing) | eigene Abrechnung mit SEPA direkt | Plan passt besser zu Hosting, Miete, Leasing |
| Retouren | Retourenportal mit Etikett | Abholung durch PPC oder Entsorgung | passt zu Zustellung im Umkreis; für Paketkunden fehlt ein Rücksendeetikett zum Selbstdrucken (Ergänzung zu SV-23, **A**) |
| App | meist Web-App oder Drittanbieter-App-Baukasten | native App mit Rust-Kern | aufwendiger, aber ohne Fremdabhängigkeit |

#### 11.4 Empfehlung

Für den Start (Start 1 und 2) aufnehmen: **SV-01, SV-02, SV-04, SV-08, SV-09, SV-10 (Zubehör), SV-13, SV-17, SV-21, SV-23 (mehrere Adressen), SV-24** sowie das Rücksendeetikett. Das kostet nach Schätzung **etwa 2 Modulwochen** zusätzlich. Die B-Punkte gehören in einen Ausbauplan nach Start 2. Die C-Punkte bleiben draußen.

Erst nach deiner Entscheidung werden die Punkte in den Plan übernommen (dann Fassung 0.5.3).

### Anhang A: Zuordnung der Befunde zu den Plan-Kapiteln

| Kapitel | Befunde |
|---|---|
| 01 Anforderungen | I-01, I-02, L-07, L-16 |
| 02 Architektur | K-03, K-05, E-02, E-14, P-01 bis P-06 |
| 03 Webseiten und seda | K-04, E-03, E-09, E-13, L-08, L-09, P-02 |
| 04 Formulare, Bridges, MCP | K-10, E-01, E-07, P-05 |
| 05 PostgreSQL und Redis | L-01 (Schema), L-04 |
| 06 Journal | E-01, L-05, N-05, N-06 |
| 07 Import und Preis | I-10, I-12, L-05, L-06 |
| 08 Zahlung | E-10, L-17, N-13 |
| 09 Lieferung | K-07, E-06, T-02, L-15, L-18 |
| 10 Rückgaben | L-02, L-05 |
| 11 Support | K-06, E-11, P-03 |
| 12 Buchführung | L-04, L-14, L-16, N-03 |
| 13 Administration | K-05, E-04, I-03 |
| 14 Sicherheit | K-07, K-08, K-09, E-05, T-01, T-03, T-04 |
| 16 Betrieb | E-12, L-11, L-12, L-13, T-06 |
| 17 Umsetzungsplan | T-05, Abschnitt 8 |
| Recht | K-02, K-11, L-02, L-10, L-11 |

## Änderungen

Ab Fassung 1.0.1 gilt: Jede Änderung, gleich von wem sie kommt (Wolfgang Preier oder weitere Prüfer), wird hier mit Wer, Was und Wann dokumentiert und bekommt die nächste Versionsnummer (Patch + 1).

### 1.0.21 – 2026-12-09

- Wer: Claude (Opus 5.5), nach Vorgabe von Wolfgang Preier vom 9.12.2026, 22:08 Uhr.
- **Neues Kapitel 49 Siegeldienste:** Verträge SD-01 (Signierdienst, interne Vereinbarung), SD-02 (qualifizierter Zeitstempel, Anforderungen an den Anbieter V-39), SD-03 (WORM, Anforderungen V-08); Gegenseite provisorisch die ShopTest-Simulatoren `signier-sim`, `tsa-sim`, `worm-sim` (ShopTest 0.2.0), geprüft mit PPCShop `ci/sim-test.sh`. Vorschläge, Siegeldienste selbst anzubieten (Stufe A „PPC-Siegel“, Stufe B WORM-Archiv, Stufe C qualifizierter Dienst nur prüfen) mit neuen Repositories; neuer offener Punkt O-102.
- **Kap. 08:** Belegnummern 6-stellig, numerische Zahlungsreferenz mit Prüfziffern nach ISO 7064 MOD 97-10 (Beispiel `9382692027000001`), auch in den Shop-FAQ. O-40 ergänzt.
- Kap. 17: V-08 und V-39 verweisen auf die Verträge. Kap. 28: sedat 0.2.15 (Sicherheitsupdates, CI).

### 1.0.20 – 2026-12-09

- Wer: Claude (Opus 5.5), nach Vorgabe von Wolfgang Preier vom 9.12.2026, 14:16 Uhr („Ich von hier aus“: Schnittstelle auf der Seite des Ticketsystems einbauen).
- **Kap. 11 Ticketschnittstelle** an die gebaute Gegenseite angeglichen: Aufrufe mit genauen Feldern (`kunde.nummer`/`name`, `kategorie` admin_entscheidung/bestellung/kunde, `prioritaet` P1–P4, `bezug`, `fristhinweis`), Antwortform mit `ticket_id` (`JJ-NNNN`) und Statuswerten, `PATCH` mit `erledigt`/`hinfaellig`/`offen` (geschlossen bleibt geschlossen), Signatur-Kopfzeilen `X-PPC-Zeit`/`-Nonce`/`-Signatur`, Webhook-Körper und Wiederholung, `GET /health`. E-Mail und Telefon der Kunden gehen nicht mehr ins Ticketsystem, Anhänge vorerst nicht.
- Kap. 48 Abschnitt 2.3: Abschluss in einem `PATCH`-Aufruf; Rückfrage oder Abschluss ohne Shop-Entscheidung öffnet das Ticket wieder.

### 1.0.19 – 2026-12-09

- Wer: Claude (Opus 5.5), nach Vorgabe von Wolfgang Preier vom 9.12.2026, 14:04 Uhr.
- O-99, O-100, O-101 akzeptiert.
- **IT-Ticket:** IT-Ticket-ID wird bei jeder Admin-Aktion gespeichert (`aufgabe.admin_aktion`, Journal) und überall als Link „IT-Ticket <ID>“ angezeigt; nach Erledigung im Shop schließt der Shop das Ticket automatisch als „erledigt“ (neuer Aufruf `PATCH /tickets/{id}` in Kap. 11).
- **Lieferanten (Kap. 48 Abschnitt 5 neu, Kap. 47 A-13):** Ablehnung → automatischer Ersatz **und** offener Punkt mit IT-Ticket; keine Antwort binnen 24 Stunden → offener Punkt, Wechsel nur durch den Admin; kein Lieferant mehr → offener Punkt, Admin entscheidet (trotzdem woanders bestellen, Alternative vorschlagen, Kunden fragen, stornieren, warten), keine automatische Stornierung; nach 1 Werktag kritisch, nach 2 Werktagen Verzögerungs-Mail an den Kunden.
- Tests RF-22 und RF-24 bis RF-27 angepasst, neu RF-32 und RF-33; Grafik 24 und Buch Kap. 07 angepasst.

### 1.0.18 – 2026-12-09

- Wer: Claude (Opus 5.5), nach Vorgabe von Wolfgang Preier vom 9.12.2026, 13:33 Uhr.
- **O-94 entschieden:** Artikel „vorübergehend nicht bestellbar“, solange der Mindestaufschlag unterschritten ist und die Preisfreigabe aussteht.
- **Neues Kapitel [48 Admin-Aufgaben, Mindestlager und Lieferantenwahl](../docs/48-admin-aufgaben-lager-lieferanten.md):**
  - Seite „Offene Punkte“ (Startseite der Admin-App, Webseite im Büronetz, Admin-MCP lesend) für alles, was ein Admin entscheiden muss, mit Frist, Priorität, Automatik nach Fristablauf und Katalog der Typen; je Punkt ein Ticket im IT-Ticketsystem (Entscheidung immer im Shop). Neue Grundregel G-11 in Kap. 47.
  - Lagerregel je Artikel und Lager: Mindestlager (mit Zielbestand und Nachbestellvorschlag) oder „extern genügt“ (ein zugelassener Lieferant mit Bestand > 0); Anzeige und K-07 danach.
  - Lieferantenkategorien bevorzugt, nur wenn nötig, vermeiden (erweiterbar, je Artikel abweichend); Kategorie vor Preis.
  - Ablehnung durch einen Lieferanten: automatischer Wechsel, zuerst in derselben, dann in der nächstschlechteren Kategorie; kein blinder Wechsel bei unklarer Antwort.
  - Kein Lieferant mehr: Zeile storniert, Kunde sofort informiert mit Wahl anderes Produkt, Gutschrift (Guthaben oder Rückzahlung), bei Rechnung/SEPA Zeile oder ganzen Auftrag stornieren.
  - Datenmodell, Tests RF-22 bis RF-31, virtueller Distributor für ShopTest, Grafik 24.
- Angepasst: Kap. 05 (Schema `aufgabe`; Sitzung und Warenkorb an 1.0.16/1.0.17 angeglichen), 06 (neue Ereignisse), 07, 11, 13, 17 (Wochen 4, 5, 9), 18, 42 (Abschnitte 4 und 7), 47 (G-11, A-13, A-26, K-07, Tests), `tests/szenarien.md` (RF-09 und RF-12 an 1.0.15 angeglichen, RF-21 bis RF-31), Buch Kap. 07 und Glossar.
- Neue offene Punkte O-99 (Kalkulation nach Auswahlregel), O-100 (keine Wahl des Kunden binnen 14 Tagen), O-101 (automatische Nachbestellung).

### 1.0.17 – 2026-12-09

- Wer: Claude (Opus 5.5), nach Vorgabe von Wolfgang Preier vom 9.12.2026, 02:17 Uhr.
- **O-98 entschieden (Sitzungsende):** Abschiedssignal (`pagehide` + `sendBeacon`) und keine Folgeanfrage binnen 2 min beendet Sitzung und Warenkorb; ohne Signal endet die Sitzung nach 1 h ohne Lebenszeichen; höchstens 12 h. Kap. 47 (Zeitgrenzen, A-03, Kasse), Kap. 18, Buch Kap. 03 mit Erklärung, warum der Server das Schließen nicht direkt sieht.

### 1.0.16 – 2026-12-09

- Wer: Claude (Opus 5.5), nach den Antworten von Wolfgang Preier vom 9.12.2026, 01:59 Uhr.
- **Sitzung und Warenkorb (O-91 präzisiert):** Der Warenkorb gehört zur Sitzung und wird mit ihr gelöscht. Die Sitzung endet beim Abmelden, wenn der Server ihr Ende erkennt (Sitzungscookie ohne Ablaufdatum, Lebenszeichen alle 5 min, Ende nach 15 min ohne Lebenszeichen, Vorschlag O-98) oder spätestens nach 12 h. Hinweis vor Ablauf und beim Abmelden: „Warenkorb als Bestellliste aufheben?“. Mail- und MCP-Entwürfe landen als Bestellliste „Entwurf“ im Konto. Geändert: Kap. 47 (Zeitgrenzen, A-03, A-04, Kasse), Kap. 34, 35, Buch Kap. 02, 03, 04.
- ARA-Hinweis als Hinweis zur Verpackungsentsorgung bestätigt.
- **Förderung:** O-95 entschieden (75 €/h), O-96 entschieden (Antragsteller frei wählbar; NLnet über das Einzelunternehmen, FFG nach Erstgespräch), O-97 entschieden (NLnet A, B, C bis 3.1.2027, danach FFG). Platzhalter in den Anträgen und in der Checkliste angepasst.
- Neuer offener Punkt O-98 (Lebenszeichen-Grenze 15 min).

### 1.0.15 – 2026-12-09

- Wer: Claude (Opus 5.5), nach den Vorgaben von Wolfgang Preier vom 9.12.2026, 01:04 Uhr (Zeitgrenzen, Annahme, Preisfestschreibung, Förderunterlagen für NLnet und FFG).
- **O-91 entschieden (Zeitgrenzen):** Sitzung solange sie aktiv ist, höchstens 12 h; Kassenstand 30 min; Stripe 30 min; Online-Bestellung 24 h; Vorkasse 3 Werktage (Erinnerung nach 2); PPC-Freigabe 2 Werktage („dringend“ nach 1); Rückgabe 30 Werktage, höchstens 7 Wochen; Zustellung 2 Versuche. Eingearbeitet in Kap. 47 (Zeitgrenzen, A-06, A-07, Tests RF-09), Grafiken 16 und 18, N-04, N-06, Buch Kap. 03, 05, 06, 17.
- **O-92 entschieden:** Annahme erst nach Zahlung oder Freigabe. Neu: **Sofortannahme** je Kunde (gesetzt von PPC-Admin Stufe 3, Ereignis KUNDENREGEL_GEAENDERT): normaler Bestellvorgang mit Bestätigung von AGB, ARA-Hinweis und elektronischer Zustellung, danach sofortige automatische Annahme auf Rechnung oder SEPA-Einzug; K-19 entfällt für diese Kunden. Neuer Test RF-21, neuer Knoten in Grafik 16.
- **O-93 entschieden:** Preis wird mit dem Bestellbutton festgeschrieben und ändert sich bis zur Freigabe nicht mehr (Kap. 47 A-07, RF-12, Grafik 18, N-04, Buch Kap. 05).
- **Neuer Ordner [foerderung/](../foerderung/README.md):**
  - [Technische Gesamtbeschreibung](../foerderung/technische-gesamtbeschreibung.md): Schichten, Komponenten mit Grenzen, interne und externe Schnittstellen mit Standards, Datenflüsse (Bestellung, Partneraufruf, Journal und Siegel, Release und Lieferkette, Simulatortest), Abhängigkeitsmatrix N-01 bis N-08, Netz, Sicherheitsmodell, Technik und Lizenzen, TRL, Abgrenzung der Finanzierung.
  - Drei NLnet-Anträge auf Englisch, Feld für Feld mit geprüften Zeichengrenzen: [A Restack, Journal mit PQC-Siegeln](../foerderung/nlnet/A-restack-pqc-journal.md) (30.000 €), [B CodeSupply, SBOM/VEX/Nachweise](../foerderung/nlnet/B-codesupply-embedded-sbom-vex.md) (36.000 €), [C Restack, Bank- und Paketsimulatoren](../foerderung/nlnet/C-restack-bank-parcel-simulators.md) (24.000 €).
  - [FFG-Projektbeschreibung Kleinprojekt](../foerderung/ffg/projektbeschreibung-kleinprojekt.md) nach Vorlage Kapitel 1 bis 7 mit Zielen, Stand der Technik, Risiken, Balkenplan, Arbeitspaketen AP1 bis AP7.
  - [Checkliste zur Einreichung](../foerderung/checkliste-einreichung.md); Grafik [23 Zusammenhänge](../diagramme/23_zusammenhaenge_foerderung.png).
- Quellen T-40 bis T-45 (NLnet Restack, CodeSupply, Formular, Leitfaden; FFG Kleinprojekt, Vorlage).
- Neue offene Punkte: O-94 (Artikel vorübergehend nicht bestellbar, A-26), O-95 (Stundensatz Anträge), O-96 (Antragsteller), O-97 (Reihenfolge).
- `gesamt/erzeugen.sh` nimmt `foerderung/` ins Gesamtdokument auf.

### 1.0.14 – 2026-12-09

- Wer: Claude (Opus 5.5), nach dem Auftrag von Wolfgang Preier vom 9.12.2026, 00:10 Uhr (Durchsicht aller Dokumente und Grafiken, Rückfälle für jeden Ablauf, Workflow-Katalog mit Grafiken, Erklärung „wie für eine Schulklasse“, Teile für EU-Förderanträge, Neuheiten als eigene Kategorie, E-Book, Quellen).
- **Durchsicht und Bereinigung:**
  - Alle Grafiken 01 bis 11 neu gezeichnet (Stand 1.0.3 entfernt: Redis, Postausgang, TLS je Dienst, Passkey je Änderung, „Digitaler Zwilling“, S-07).
  - Kap. 05 heißt jetzt „Daten: PostgreSQL“ (Datei `05-daten-postgresql.md`, Links angepasst).
  - Kap. 04: Abschnitt „Eingang über sedat, Bausteine aus `sedat-kern`“ und „Muster jedes Dienstes hinter sedat“.
  - Die Hinweise „Korrektur 1.0.5“ und „Stand 1.0.9“ in 18 Kapiteln heißen jetzt „Verbindlich (seit …)“; Bodies geprüft, keine Widersprüche gefunden. Kap. 19 und 30 sprachlich bereinigt.
  - Redis wird nur noch als entschiedener Verzicht (O-80) und im historischen Review erwähnt.
- **Neues Kapitel [47 Abläufe und Rückfälle](../docs/47-ablaeufe-rueckfaelle.md):**
  - Begriffe, vier Rückfallarten (Abbruch, Zeitüberschreitung, Fehler, ordnungsgemäßer Abschluss), Grundregeln G-01 bis G-10, Tabelle aller Zeitgrenzen.
  - Katalog A-01 bis A-36 mit Rückfall-Tabelle je Ablauf.
  - **Kasse (A-05) im Detail:** Kassenstand mit Version und Prüfsumme, Prüfkette K-01 bis K-20 (Konto, Artikel, Preis, Angebot, Menge, Staffel, Verfügbarkeit, Pflicht-Zusatzleistung, Aktionscode, Gutschein, Mindest-DB, Zustellstaffel, Zustellgebiet, Lieferkosten, Termin, Steuer, Zahlart, Firmenbudget, PPC-Bestellgrenze, Pflichtinformationen).
  - Preisänderung in der Kasse: Änderungskasten mit Folgen; Kunde kann annehmen, Position löschen, in Bestellliste verschieben, Menge ändern, alles löschen oder Angebot anfordern; danach ganze Prüfkette neu. Regel „jede Zeile zählt“ (Preissenkung kann über die Zustellstaffel den Gesamtbetrag erhöhen).
  - Bestellung angenommen erst nach Zahlung bzw. Freigabe (Vorschlag O-92); Freigaben: Firmenfreigabe vor PPC-Freigabe, Preisschutz bis +5 % EK (Vorschlag O-93).
  - Grafiken 12 bis 22 (Übersicht, Kasse, Preisänderung, Rückfall-Muster, Bestellzustände, Zahlung, Freigaben, Rückgabe und Erstattung, Mahnung und Sperre, Abo, Schreibstopp).
  - Testszenarien RF-01 bis RF-20 in [tests/szenarien.md](../tests/szenarien.md).
  - Verweise auf Kap. 47 in Kap. 07, 08, 09, 10, 12, 19, 20, 35, 40, 42; Kap. 17 Woche 9 ergänzt.
- **Neue offene Punkte** O-91 (Zeitgrenzen), O-92 (Annahme erst nach Zahlung bzw. Freigabe), O-93 (Preisschutz während Freigaben) in Kap. 18.
- **Neue Dokumentkategorie [Neuheiten](../neuheiten/README.md) (Förder-Baukasten):** N-01 gebundene Kasse, N-02 Journal mit hybriden Post-Quanten-Siegeln, N-03 Übergabe mit datenfreiem QR und Passkey, N-04 zweistufige B2B-Freigabe, N-05 Herstellerpflichten-Werkbank, N-06 Simulatoren Bank und Paketdienst, N-07 Rückfall-Vertrag, N-08 lokale KI mit geprüften Werkzeugen. Jedes Dokument einzeln vorlegbar, mit Stand der Technik (Recherche 9.12.2026), TRL, Arbeitspaketen, Risiken und Lizenz.
- **Neue Buchfassung [„PPCShop einfach erklärt“](../buch/README.md):** 20 Kapitel und Glossar, jede Funktion für eine Schulklasse erklärt, mit „Merke“ und Fragen; Anleitung für das E-Book mit Pandoc.
- **Neues [Quellenverzeichnis](../quellen/README.md):** alle Rechtsquellen aus `recht/quellen.tsv` mit Links zu EUR-Lex und RIS, 39 technische Quellen (NIST FIPS 203/204, IETF-RFCs, W3C WebAuthn, PostgreSQL, Stripe, EBICS, ISO 20022, EPC-QR, Peppol, CycloneDX, OpenVEX, SLSA, Reproducible Builds, MCP, TRL u. a.), Regeln für neue Quellen.
- Kap. 06: neue Ereignistypen aus Kap. 47 in die Typenliste aufgenommen (u. a. BESTELLUNG_ZURUECKGEZOGEN, BESTELLUNG_ERLOSCHEN, ZAHLUNG_ABGELAUFEN, ERSTATTUNG_AUSGEFUEHRT); vorhandene Namen wiederverwendet (KUNDE_ENTSPERRT, RUECKBUCHUNG_KARTE, PREIS_VEROEFFENTLICHT).
- `gesamt/erzeugen.sh` nimmt Neuheiten, Buch und Quellenverzeichnis ins Gesamtdokument auf.

### 1.0.13 – 2026-12-08

- Wer: Claude (Opus 5.5), nach der Vorgabe von Wolfgang Preier vom 8.12.2026, 22:48 Uhr.
- **Freigaberecht je Account:** beim Kunden hinterlegt (Merkmal an einem Account, Inhaber hat es bei der Anlage); Seite „Freigaben“ im Firmenkonto zeigt allen Benutzern, wer entscheidet; Änderungen als FREIGABERECHT_GEAENDERT mit Mail an den Inhaber.
- **Kunden-Admin und PPC-Admin sind dem Entscheider gleichgestellt** (PPC-Admin nach persönlicher Vereinbarung mit dem Chef; in der Admin-App mit Admin-Stufe 2; Klausel in R-03). Journal und Mails nennen, wer freigegeben hat.
- Kap. 20 (Rollen: Kunden-Admin, Entscheider als Merkmal statt Rolle „Freigeber“), Kap. 35 (Freigabe-Tabelle und Regeln), Kap. 24 (R-03), Kap. 17 (Woche 19), Szenarien VK-22 bis VK-24 angepasst, neu VK-26 bis VK-28; doppelte Nummer VK-21 aus 1.0.12 behoben.

### 1.0.12 – 2026-12-08

- Wer: Claude (Opus 5.5), nach den Antworten von Wolfgang Preier vom 8.12.2026, 22:31 Uhr, zu SV-01 bis SV-24.
- **SV-01 bis SV-24 bestätigt** (Kap. 35). Präzisierungen:
  - SV-01: keine Gastbestellung, Laufkundschaft wird bewusst in Kauf genommen.
  - SV-07 (OCI-Punchout, cXML): **später**, als Erweiterung X-10 in Kap. 43.
  - SV-11 (Vergleichslisten): nicht in der ersten Fassung; Merkmalsvorlagen und Werte ab Start im Katalog, Anzeige in der nächsten Version (O-66, Kap. 17 Woche 19).
  - SV-16: derzeit ein Lager (Pilgersdorf) und die Distributoren; Umlagerung, Lagerwahl und Inventur je Lager erst mit dem zweiten Lager (Kap. 17 Woche 20, LAG-01, LAG-02, LAG-06 auf C).
  - SV-17 gleich SV-10: Zubehör und Zusatzleistungen im gemeinsamen Block „passt dazu“, vom Admin gepflegt, von der KI vorgeschlagen (Kap. 34, 35).
- **Freigaben im Firmenkonto** dürfen Inhaber, **Firmen-Admin** und benannte Freigeber erteilen; erste Entscheidung gilt, Journal mit Rolle und Benutzer, keine Freigabe der eigenen Bestellung, außer bei nur einem Freigabeberechtigten (Kap. 20 neue Rolle Admin, Kap. 35). Szenarien VK-22 bis VK-25 (in 1.0.13 umnummeriert, VK-21 war schon vergeben).

### 1.0.11 – 2026-12-08

- Wer: Claude (Opus 5.5), nach der Antwort von Wolfgang Preier vom 8.12.2026, 19:43 Uhr („Ich meinte AI Act, nicht DCA.“) und seiner Wahl ShopTest für die Simulatoren.
- **O-89 erledigt:** KI-Verordnung (VO 2024/1689) mit KI-Omnibus (VO 2026/1744) vollständig in **Kap. 44, neuer Abschnitt 8**: Fristen (Art 50 seit 2.8.2026, neue Verbote 2.12.2026, Hochrisiko Anhang III 2.12.2027, Anhang I 2.8.2028), Rollen (PPC ist **Anbieter** und Betreiber der eigenen KI, nachgelagerter Anbieter beim offenen Modell, Händler und Einführer bei Geräten mit KI, Anbieter bei einem „KI-Server“ unter eigenem Namen, Arbeitgeber), Verbote und feste Einsatzregeln (keine KI bei Bonität, Personal, Biometrie, Sicherheitsfunktionen), Pflichten als Anbieter (Hinweis, **maschinenlesbare Kennzeichnung** mit Mail-Kopfzeile, XMP, später C2PA), Hochrisiko-Pflichten freiwillig in vereinfachter Form, kein eigenes GPAI-Modell, Pflichtfeld `ki_funktion` im Katalog, **KI-Akte**, Abläufe **H-11 bis H-14**. Registerzeile und Rollentabelle angepasst; Kap. 34 (Kennzeichnung, Anbieterrolle), Kap. 17 (Woche 18, V-48), Kap. 43 (X-09 Hochrisiko-KI im Sortiment), Szenarien HER-13 bis HER-18, Quelle KI-Omnibus geprüft.
- **O-88 erledigt:** Simulatoren im Repository ShopTest (Kap. 18, 31). Kap. 31: Rückgabecodes an den Simulator angeglichen (doppelte Einreichung fachlich mit DU01 im pain.002, nicht als EBICS-Code), Umsetzungsstand und noch fehlende Teile.

### 1.0.10 – 2026-12-08

- Wer: Claude (Opus 5.5), nach den Antworten und dem Auftrag von Wolfgang Preier vom 8.12.2026, 16:59 Uhr.
- **O-85 entschieden:** PPC ist Hersteller mit allen Pflichten und Rechten. **Neues Kapitel 44** Herstellerpflichten und Produktkonformität: Rollen je Produktgruppe, Register aller bekannten und künftigen EU-Regelungen (CE-Rechtsrahmen, LVD, EMV, RoHS, RED mit DA 2022/30, GPSR, PHG/PLD, CRA, Zwangsarbeit, WEEE/EAG, Batterien mit Batteriepass für USV, REACH/SCIP, POP, Ökodesign Computer/Server/Standby/Netzteile/Telefone, Energielabel, ESPR, Reparatur, EUDR, DSA, DMA, Data Act, Verbraucherrecht, EmpCo, Digital Fairness Act, BaFG, P2B, eIDAS 2.0, KI-VO, NIS2, Entgelttransparenz) mit Umsetzung im Shop; Konformitätsweg Eigenbau; Herstellerakte; Abläufe H-01 bis H-10; Auswirkungen auf alle Bereiche. Ausnahmen für kleine Unternehmen werden geführt, die Pflichten trotzdem erfüllt.
- **Neues Kapitel 45** Verpackungsverordnung (PPWR) vollständig: Rollen, Zeitplan 2026 bis 2040, Stammdaten, Packplatz mit Leerraumprüfung, Mehrwegkisten mit QR, Rücknahme, Registrierung (EDM, LUCID, Bevollmächtigte), Mengenmeldung (PPWR Reporting), Jahresbericht; Abläufe P-01 bis P-10.
- **Neues Kapitel 46** Lieferkette, Sicherheitsnachweise und Meldewege: eingebettete SBOM (`cargo auditable`), CycloneDX, OpenVEX und CSAF-VEX, Dependency Tracking und Feeds mit neuem Dienst `ppc-vuln`, reproduzierbare Builds auf zwei Bauumgebungen, SLSA Build L3, signierte Releases mit Journal als Transparenzprotokoll (ohne PKI), Sicherheitsakte je Release (`ppc-nachweis`), Update-Nachweise, Schwachstellenablauf SW-01 bis SW-08, Vorfallablauf VF-01 bis VF-09 mit allen Melde-Uhren, gemeinsamer Pflichtenkalender.
- **O-86 entschieden:** ein aktiver sedat-Knoten plus Failover; S-07 wird derzeit nicht umgesetzt (Kap. 18, 27, 28, 17).
- **O-87 entschieden:** Stub, virtuelle Bank (EBICS 3.0) und virtueller Paketdienst mit realem Verhalten; Spezifikation in Kap. 31, Szenarien SIM-01 bis SIM-16; Schnittstellen IF-25 (Schwachstellen-Feeds), IF-26 (Meldewege).
- **Neue offene Punkte:** O-88 Ablage der Simulatoren, O-89 Bedeutung von „DCA“, O-90 Pfand für Mehrwegkisten.
- **Zeitplan (Kap. 17):** Modulwochen H1 (Herstellerpflichten und Nachweise) und H2 (Verpackung) vor Stufe 1, Planwert jetzt rund 48 Wochen; Woche 1 mit reproduzierbarem Build, eingebetteter SBOM und SLSA-Herkunft; Vorlaufpunkte V-42 bis V-47; Bedingungen für Start 1 erweitert.
- **Rechtsquellen:** 24 neue EU-Rechtsakte in `recht/quellen.tsv` (jetzt 91), noch herunterzuladen.
- **Szenarien:** HER-01 bis HER-12, PPW-01 bis PPW-12, LKS-01 bis LKS-14, SIM-01 bis SIM-16.
- Verweise in 00, 14, 29, README; Hinweis in `gesamt/erzeugen.sh` auf Kapitel 00 bis 46.

### 1.0.9 – 2026-12-08

- Wer: Claude (Opus 5.5), Auftrag von Wolfgang Preier vom 8.12.2026, 03:38 Uhr: sedat prüfen, den ganzen Plan auf Vollständigkeit und Widersprüche durcharbeiten, neue Informationen aus dem Internet holen.
- **sedat 0.2.10 geprüft (O-61 erledigt, Kap. 28):** 220 Tests grün; S-01 bis S-06 umgesetzt (Limits und Leerlaufgrenze je Route, Upstream-Pools, aktive Gesundheitsprüfung, Wiederholung, Netzfilter, IPv4-in-IPv6 vereinheitlicht). Abweichungen: kein Rate-Limit je Route, keine Gewichte, keine passive Gesundheitsprüfung, kein Austausch zwischen Rechnern (O-86). Verbindliche Regeln für die PPC-Konfiguration (keine Wiederholung schreibender Anfragen, MCP-Strom, Admin-Netzfilter, Webhooks). Kap. 00, 02, 17, 27, Szenarien EIN-07 bis EIN-10.
- **Widersprüche bereinigt:** Redis aus Kap. 02, 04, 05 (neu: Schema `kurz` in PostgreSQL), 14, 16, 27, 31, 33 und den Tests entfernt; Postausgang-Szenario JOU-06 auf `journal.buchen()` umgestellt; „Datenbank immer verfügbar“ (O-58) in 02 und 27 durch das Ausfallmodell ersetzt; „eigener TLS-Eingang je Dienst“ in 00, 01 (F-16), 02 (Grundsatz 2, ADR-03, Adressen) durch sedat als einzigen Eingang ersetzt; „nie Erstattung über Stripe“ in 00 korrigiert; „Digitaler Zwilling“ überall in „Anlagenverzeichnis“ umbenannt; „jede Änderung mit Passkey“ in 13 und 14 durch die Admin-Stufen ersetzt; CSV-Upload (O-84) in ADR-20; Personal, GISA, Leasing in 01; Datenlöschungs-Sätze in 01 (F-38) und R-10 an O-35 angeglichen; F-11c an Kap. 39; Bereitschaftsknoten D2 in 02 und 16; PWA-Reste in 00 und 04.
- **Neue Rechtslage (Internet, 8.12.2026):** VerbRÄG 2026 BGBl I 59/2026 (Widerrufsbutton, neue Informationen zu Reparierbarkeit, Ersatzteilen und umweltfreundlichen Lieferoptionen) in 03 und recht/README; Warenreparaturrichtlinie-Umsetzungsgesetz BGBl I 60/2026 (ab 1.10.2026) in recht/README und V-41; Produkthaftungsgesetz 2026 (Entwurf, geplant ab 9.12.2026, Software als Produkt) als V-40 und O-85; KI-VO Art 50 seit 2.8.2026, auch für den KI-Anruf (Kap. 34); Let's Encrypt ohne Client-Authentifizierung, 64 bzw. 45 Tage Laufzeit (Kap. 14); Windows 11 kann X25519MLKEM768 seit 26.5.2026, standardmäßig aus (Kap. 14, O-13); PostgreSQL 18 mit `ssl_groups` (Kap. 05); keine österreichische B2B-E-Rechnungspflicht, ViDA ab 1.7.2030 (unverändert).
- **Rechtsquellen:** alle 67 Quellen am 8.12.2026 von Wolfgang geladen (MANIFEST.tsv im Drive); recht/README angepasst; O-64 erledigt.
- **Übergang bis 2027:** Bankdateien über George statt EBICS (Kap. 08) und Paketetiketten über das Geschäftskundenportal (Kap. 09) als Vorschlag O-87; Szenarien SEP-10, SEP-11; V-04, V-06, V-08 angepasst.
- **Sicherheit:** Angreifer über das Büro-VPN (Kap. 32, Abschnitt 6) mit eigenem Segment, zweitem Faktor und Audit.
- **Neue offene Punkte:** O-85 Eigenbau-Geräte (Herstellerpflichten), O-86 mehrere aktive sedat-Knoten, O-87 Übergang bis EBICS und Paketschnittstelle. O-22 (mPAY24) auf „später“.

### 1.0.8 – 2026-12-08

- Wer: Claude (Opus 5.5), nach den Antworten von Wolfgang Preier vom 8.12.2026, 02:45 Uhr.
- **O-32 entschieden:** Entsperren des Signierdienstes über Clevis mit Tang-Server, Passphrase als Rückfall (Kap. 06, 18, 32).
- **O-83 entschieden:** Mindestdeckungsbeitrag je Bestellung 5 % des Nettoumsatzes nach allen Vergünstigungen (Kap. 18, 42).
- **O-64 erledigt, O-73:** NISG 2026 und GütbefG von Wolfgang heruntergeladen; offen bleibt die wortgenaue Prüfung V-09.
- **O-61:** Wolfgang baut S-01 bis S-06 selbst ein. sedat `main` 0.2.8 (747deee) geprüft, 163 Bibliothekstests grün: S-02 (Antwortdauer je Pfad) und S-06 (Netzfilter je Pfad) vorhanden, S-01 bis auf Rate-Limit je Route vorhanden; S-03, S-04, S-05, S-07 offen. Fünf Hinweise in Kap. 28 (Körpergrenze gilt auch für Ströme, keine Leerlaufgrenze, IPv4-in-IPv6-Adressen bei `[::]`, HTTP/3 global, Test am echten Proxy fehlt).

### 1.0.7 – 2026-12-08

- Wer: Claude (Opus 5.5), nach den Antworten von Wolfgang Preier vom 8.12.2026, 01:50 Uhr.
- **Domain** `ppcshop.online` (O-29): Platzhalter `<shop>` in allen Kapiteln, Tests und im Rechtsregister ersetzt.
- **Entschieden:** O-02 (Gewicht exakt mit Waage), O-21 (qualifizierter eIDAS-Zeitstempel für das Tagessiegel, V-39), O-28 (GISA: Handelsgewerbe 10457535, IT-Dienstleistungen 10457719), O-30 (Admin nur aus dem Büronetz, Fernzugriff über das VPN des Büros, externes Transportnetz ohne Verbindung zum Admin-Netz), O-63 (eigene externe Server), O-77 (erster Dienstag 20:00), O-81 (D2 anderer Proxmox-Cluster in anderem Raum, doppelte 100-Gbit/s-LWL; D3 außerhalb), O-83 (75 €/h, 0,35 €/km), O-84 (CSV-Upload durch den Kunden in den eigenen Warenkorb).
- **Später:** O-09 (WORM; Zwischenlösung eigener Objektspeicher mit Objektsperre), O-14 und O-15 (2027), O-18, O-33, O-62, O-65, O-66, O-69, O-70, O-71. O-31, O-48, O-52, O-57 gehören zum späteren App-Paket (Kap. 25).
- **O-54:** PPC hat bereits Mitarbeiter; Betriebsvereinbarung bzw. Zustimmung vor der Nutzung der Zustellseite mit Standort (Kap. 09).
- **Vorschläge:** Ticketschnittstelle in beide Richtungen (O-24, Kap. 11); Entsperren des Signierdienstes über Clevis/Tang statt virtuellem TPM, mit Erklärung (O-32, Kap. 06).
- **sedat geprüft (O-61, Kap. 28):** im öffentlichen Stand 0.2.6 vorhanden sind Mehrfachinstanzen, Angriffssperren und geteilte Sperrliste; Upstream-Pools, Gesundheitsprüfung, Limits und Netzfilter je Route sowie Austausch zwischen Rechnern wurden nicht gefunden. Bestätigung durch Wolfgang offen.
- **Rechtsquellen:** Kennungen NISG 2026 (20013065) und GütbefG 1995 (10007643) in `recht/quellen.tsv` korrigiert (O-64, O-73).
- **O-46 entfernt** (betrifft nicht den Shop); Hinweis auf die Website in Kap. 23 entfernt.

### 1.0.6 – 2026-12-07

- Wer: Claude (Opus 5.5), nach den Entscheidungen von Wolfgang Preier vom 7.12.2026, 23:31 Uhr (Entscheidungskarten).
- **O-78 entschieden:** Die Löschregeln aus [39](../docs/39-datenklassen-loeschung.md) gelten. Der alte Text in Kapitel 20 (Aufbewahrung) und 22 (Löschfristen) ist entfallen und verweist nur noch auf Kapitel 39; Kapitel 06 angepasst.
- **O-79 entschieden:** Das Journal wird über die geschützte Funktion `journal.buchen()` in derselben Transaktion geschrieben; Postausgang und synchrone Quittung entfallen (ersetzt E-01 A). Kapitel 00, 02, 04, 05, 06, 15, 16, 17, 27, 33, 40, 41.
- **O-80 entschieden:** kein Redis zum Start. Kapitel 02, 04, 05, 16, 18, 27, 40, 41, README.
- **O-82 entschieden:** Admin-Sicherheit in vier Stufen; die Regel „jede Änderung mit Passkey“ entfällt. Kapitel 00, 13, 18, 32, 41, README.
- Prüfbericht um den Abschnitt „Entscheidungen“ ergänzt. Offen bleiben O-81, O-83, O-84.

### 1.0.5 – 2026-12-07

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (7.12.2026, 23:16 Uhr). Quelle: unabhängige Prüfung der Fassung 1.0.4 durch ChatGPT, übergeben von Wolfgang Preier. Freigabe zum Zusammenführen in `main` durch Wolfgang Preier („merge den gleich in main“).
- **Korrekturfassung:** alle Befunde geprüft und übernommen; Bewertung je Befund im neuen Prüfbericht [`review/shopplan-review-1.0.4-unabhaengig.md`](../review/shopplan-review-1.0.4-unabhaengig.md) (RV-001 bis RV-068). Wo ein Befund eine frühere Entscheidung ändert, steht er als **Empfehlung** mit offener Entscheidung O-78 bis O-84.
- **Neues Kapitel [39](../docs/39-datenklassen-loeschung.md) Datenklassen, Löschung, Aufbewahrung:** drei Klassen (Pflichtaufzeichnungen, Konto und Beziehung, kurzlebige Vorgangsdaten), Fristen je Dokumentart (OSS 10 Jahre), zehn widerspruchsfreie Regeln, Sperre statt Löschung der Zuordnung, lebenslange Akte als Wahl des Kunden, Löschregister gegen Wiederaufleben aus Sicherungen (Vorschlag O-78).
- **Neues Kapitel [40](../docs/40-ausfallmodell-integritaet.md) Ausfallmodell, Idempotenz, Journal-Vertrag:** „PostgreSQL fällt nicht aus“ und „kein Datenverlust“ ersetzt durch Fehlerdomänen und RPO/RTO je Fall; synchroner Bereitschaftsknoten, Schreibstopp, manueller Wechsel mit Abschottung und Generationsnummer; dauerhafte Idempotenz in PostgreSQL; Muster „unklar → abgleichen“; Journal über geschützte Datenbankfunktion (Empfehlung O-79); byte-genauer Hash-Vertrag, Merkle-Baum, Prüfpaket mit lokalem Prüfprogramm, ein Rechnungsdatenmodell.
- **Neues Kapitel [41](../docs/41-architektur-sicherheit-pruefung.md):** modularer Monolith, sedat einziger Eingang, `sedat-kern` als versioniertes Crate, Start ohne Redis (Empfehlung O-80), zwei QR-Referenzarten und Übergabecode, PQC-Tabelle je Schnittstelle, vier Admin-Stufen (Empfehlung O-82), ehrliche Restrisiken, zwölf zusätzliche Sicherheitsmaßnahmen, Betreiberrisiko, unveränderbare Sicherungen, Release-Prüfung nach Bereich, drei Teststufen, Statusfarben Grau und Blau, KI optional mit strukturierter Prüfung, Rechtsnachprüfungen.
- **Neues Kapitel [42](../docs/42-geschaeftsregeln-ablaeufe.md):** Erstattung über Plugins (O-49 erledigt), Deckungsbeitrag kostenloser Zustellung, Aufschlag ≠ Marge, Referenzpreis für ±5 %, Rabattarten und -reihenfolge, eine Beschaffungsregel, Distributor ≠ Lager, Bestellung/Vertrag/Lieferung/Rechnung/Zahlung getrennt, kumulierte Bestellgrenze, Auftragsakte, Aufgabenliste, Mail-Status, GET/POST, Zahlungsrücksprung, Progressive Enhancement, CSV als Entwurf (O-84), „Anlagenverzeichnis“ statt „Digitaler Zwilling“, Liste aller kleinen Korrekturen.
- **Neues Kapitel [43](../docs/43-erweiterungskatalog.md) Erweiterungskatalog** X-01 bis X-08.
- **Zeitplan (17):** Stufen 0–5 nach Abnahmekriterien, Planwert = Modulwochen × 2 (rund 44 Wochen); Rechtsnachprüfungen V-25 bis V-38.
- **Angepasst:** 00, 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 16, 18 (O-49, O-58, O-78 bis O-84), 19, 20, 22, 26, 27, 30, 31, 32, 33, 34, 35, 36, 37, 38, README. Alte Aussagen sind durchgestrichen oder mit „Korrektur 1.0.5“ markiert, damit die Geschichte sichtbar bleibt.
- **Tests:** DSG-01 bis DSG-08, AUS-01 bis AUS-07, HASH-01 bis HASH-03, ZAH-20 bis ZAH-24, PRE-01, PRE-02, ETI-05 bis ETI-07, ADM-20, SIC-01/02/06/09/11, MON-10, KI-13 bis KI-15.
- **Gesamtdokument:** `gesamt/erzeugen.sh` schreibt relative Links auf den Ort `gesamt/` um, prüft alle Links und den Versionsgleichstand (README, Kapitel 00, CHANGELOG) und kennzeichnet das alte Review 0.4.1 als **historisch**. Das alte Review selbst ist unverändert (Version 0.0.4).

### 1.0.4 – 2026-12-07

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (7.12.2026, 22:54 Uhr).
- **Gesamtdokument im Repository:** [`gesamt/shopplan-gesamt.md`](../gesamt/shopplan-gesamt.md) mit allen Teilen in einer Datei (README, Kapitel 00 bis 38, Rechtsregister, Review, CHANGELOG), erzeugt mit `gesamt/erzeugen.sh`; wird bei jeder Fassung neu erzeugt. Inhaltlich keine Änderung am Plan.

### 1.0.3 – 2026-12-07

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (7.12.2026, 22:45 Uhr). Freigabe zum Zusammenführen von 1.0.2 und 1.0.3 in `main` durch Wolfgang Preier.
- **Zustellung (O-72 entschieden):** Die Staffel gilt für **Laufkundschaft** (Aufpreis wie gelesen, auch für Geräte); **Kunden mit Abnahmevertrag** zahlen **keine Zustellkosten**, gleich welcher Aufwand. Kapitel 01, 09, 18, 24, 35; LIE-28 angepasst.
- **Digitaler Zwilling:** Erfassung **bestehender Anlagen und Fremdgeräte** mit Anschaffungsdatum, Quelle und **Wartungsverträgen** im Kundenkonto; ausdrücklicher Hinweis „nur Bericht, keine Updates, diese gesondert angeboten“ auf Abo-Seite, Kasse, R-46 und jedem Bericht. Kapitel 20, 22, 24, 37; DZ-07, DZ-08.
- **KI-Angebots-Konfigurator:** lokale Open-Weight-KI auf eigenem Server, jeweils das aktuell beste freie Reasoning-Modell für Textaufgaben, direkter Zugriff auf den eigenen MCP mit eigenem Profil `ki-konfigurator`; Modellwechsel nur nach Prüfsatz. Kapitel 34, 37; KI-11, KI-12.

### 1.0.2 – 2026-12-07

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (7.12.2026, 20:34 Uhr, „Erste Änderung“).
- **Zahlung zweigeteilt** (ADR-33): Zahlungs-API `ppc-pay` in Rust mit **Plugins je Zahlungsdienstleister** in beliebiger Sprache (Unix-Socket, JSON, versioniert); **zuerst nur Stripe** für Karte, eps, Apple Pay und Google Pay; **mPAY24** (nur SOAP) erst, wenn Stripe läuft und noch Bedarf besteht, voraussichtlich als C#-Plugin (O-48 wieder offen). Kapitel 08, 02, 00, Szenarien ZAH-16 bis ZAH-19.
- **Release-Zyklus** (neues Kapitel [36](../docs/36-release-zyklus-rueckfall.md), ADR-34): Fehler, die den Betrieb verhindern oder behindern, sofort mit Einheiten-Basistests; Gesamttest nur bei Hinweis auf andere Teile; Kleinigkeiten und Erweiterungen höchstens einmal im Monat; Wünsche nach Bedarf. **Rückfall auf die Vorversion** bei jedem Update (Versionsverzeichnisse, „erweitern, dann aufräumen“, vorwärtsverträgliches Journal); Rückfalltest bei jeder Major-Version und auf Wunsch. Kapitel 16, 17, 26, 31, tests/README angepasst; REL-01 bis REL-06.
- **Handy-Apps auf später** (ADR-35): Zustellung und QR-Seiten als **einfache Webseite im Browser** (Passkey als Zusteller-ID, Standort bei geöffneter Seite, Passwortsafe über Passkey-PRF); O-53 neu entschieden; Kapitel 25 bleibt als Planung für später.
- **Servicedienste** (neues Kapitel [37](../docs/37-servicedienste-ideen.md)): „PPC Digitaler Zwilling“ (B2B-Abo, Vorschlag 19 €/Monat, Quartalsbericht PDF/A mit Siegel, Angebotsentwürfe), „Zero-Touch-Nachbestellung“ per QR-Etikett am Gerät oder Regal, KI-Angebots-Konfigurator; R-46, R-47, O-70, O-71.
- **Zustellstaffel** für Kunden ohne eigene Zustellregel: ab 100 € frei bis 30 min, ab 200 € bis 60 min, ab 500 € bis 2,5 h, sonst 50 € je Stunde; Fahrzeit von der Kunden-PLZ nach Pilgersdorf ohne Stau; Anzeige „Meine Zustellregel“ im Kundenkonto; Lesart offen in O-72; LIE-25 bis LIE-29.
- **Mehrere Läger** (neues Kapitel [38](../docs/38-mehrere-laeger-aufwand.md)): Aufwand je Bereich (Eingang bis Qualitätskontrolle), Empfehlung ein eigenes Lager plus Distributoren als externe Läger; LAG-01 bis LAG-06.
- **Recht:** Stand des Abgleichs im [Rechtsregister](../recht/README.md); fehlende Quellen ergänzt (NISG 2026, UrhG § 42b, GütbefG, AZG, ArbVG, AVRAG); neue Pflichten Speichermedienvergütung und Herstellerpflichten bei Bezug aus dem Ausland, AWG bei Entsorgung; **AGB-Vorlagen** von WKO und FEEI in [24](../docs/24-rechtstexte.md); O-73 bis O-77, V-23, V-24.
- **Zeitplan:** Woche 0 bis 21, sechs Startstufen; Start 3 Zustellung und Live-Verfolgung (W17), Start 4 Verkauf und Firmen (W20), Start 5 Servicedienste (W21); Apps und mPAY24 später.

### 1.0.1 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (6.12.2026, 23:52 Uhr). Freigabe zum Zusammenführen in `main` durch Wolfgang Preier; der Plan geht jetzt mehrere Tage in die Prüfung durch Wolfgang Preier und weitere Personen.
- **Version:** von 0.5.5 auf **1.0.1** (1.0.0 nicht vergeben); erste Fassung in `main` seit 0.5.1.
- **Zustellung** (O-20 geklärt): Zustellung durch PPC ab **100 € netto** im **Zustellgebiet** (rund 200 Straßenkilometer oder 2,5 Stunden durchschnittliche Fahrzeit um Pilgersdorf); darunter **ausnahmslos Paket** mit Kosten; **Nahbereich** (30 km oder 30 Minuten) auf Anfrage des Kunden und nach Bestätigung durch den Admin kostenlos, nicht verrechnet und ohne Leistungsnachweis. Drucker, PCs, Laptops, Server nur im Zustellgebiet (O-68 geklärt).
- **Mail-Bestellungen** bleiben Warenkorb-Entwürfe; der Admin wird über jede Mail-Bestellung informiert.
- **Hosting als Dienstleistung** bleibt im Shop; Kalkulation später auf Basis der Kosten des Rechenzentrums in Wolkersdorf (O-62).
- **KI:** bleibt lokal, mit oder ohne GPU (O-65); Programmieren und Gestalten online.
- Szenarien LIE-20 bis LIE-24 und VK-21; Diagramme mit Versionsangabe 1.0.1.

### 0.5.5 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (Entscheidungen vom 6.12.2026, 23:33 Uhr).
- **Sätze** (O-35): PC-Support 105 €/h, Datenlöschung 105 € je Datenträger, Entsorgung ab 10 kg 50 €, alles netto zzgl. USt.
- **Lizenz** (O-44): Apache-2.0 für Code, CC0 1.0 für Dokumentation, CRA-Seite und Rechtshinweise; ShopPlan steht jetzt unter CC0, PPCShop unter Apache-2.0 mit CC0 für Dokumentation.
- **sedat** (O-60): zentraler Eingang; Wolfgang baut sedat zum sicheren n:m-IP-Frontend-Proxy aus (O-61, V-18).
- **Kunden-App** (O-50): SwiftUI und Jetpack Compose, über API bzw. MCP austauschbar.
- **Neue Kapitel:** [34 KI im Shop](../docs/34-ki-lokal.md) (lokales Modell mit ollama, RAG, KI-Suche, Agenten) und [35 Verkaufs- und Firmenfunktionen](../docs/35-verkauf-firmenfunktionen.md) mit allen Entscheidungen zu SV-01 bis SV-24.
- **Zeitplan:** Wochen 22 bis 24 und Start 4 (Verkaufs- und Firmenfunktionen); Grundlagen (Läger, Zusatzleistungen, Staffeln, Kontobestätigung, Ablaufansicht, Servicezeiten) in den Wochen 4, 5, 8 und 9; Vorlaufpunkte V-21, V-22.
- **Neue offene Punkte:** O-65 bis O-69; neue Szenarien KI-01 bis KI-08 und VK-01 bis VK-20; Rechtstexte R-16 bis R-18; Datenschutz um Kontobestätigung, WhatsApp, Angebotsanfrage, KI-Suche und Bewertungen ergänzt.

### 0.5.4 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (Vorgaben vom 6.12.2026, 20:15 Uhr, und „O-26 PPCBuErf ist angelegt“).
- **Neue Kapitel:** [28 Eingang und sedat-Cluster](../docs/28-eingang-sedat-cluster.md) (Bewertung sedat zentral oder getrennt, Empfehlung drei sedat-Instanzen, sedat 0.3 als n:m-Cluster, Routendienst Valhalla), [29 Transparenz und CRA](../docs/29-transparenz-cra.md) (öffentliche Seite ohne Anmeldung, Update-Aufzeichnung, Rechtsquellen nur als Verweis, Lizenzvergleich AGPL/Apache), [30 Lokale Sicherung](../docs/30-lokale-sicherung.md), [31 Schnittstellentests und Risiko](../docs/31-schnittstellentests-risiko.md), [32 Selbstangriff und Sicherheit](../docs/32-selbstangriff-sicherheit.md), [33 Überwachung und Statusseite](../docs/33-ueberwachung-statusseite.md).
- **Entschieden:** O-07 (Defekt-Zuschlag 10 % inkl. USt, USt trägt PPC), O-12 (`tokio-postgres`), O-13 (PQC zuerst, klassischer Rückfall gezählt), O-19 (Pakete nur für Firmen), O-26 (`PPCBuErf` angelegt), O-34 (DYMO LabelWriter 5XL am LAN), O-36 (PDF/A-3b mit eingebetteter E-Rechnung), O-37 (ecosio mit API), O-38 (keine Miete, kein Leasing; O-45 entfällt), O-41 (DigiCert oder GlobalSign), O-51 (installierbare Web-App), O-52 (App regulär, Bestellen nur mit Konto), O-55 (Valhalla), O-57 (Mac mini), O-58 (PostgreSQL ohne automatisches Umschalten), O-59 (`ShopTest`).
- **Sätze:** PC-Support 105 € je Stunde; Datenlöschungspauschale je Datenträger und Entsorgungspauschale ab 10 kg eingeführt, Beträge offen (O-35).
- **E-Rechnung:** eingebettet (Factur-X und ebInterface 6.1), Peppol über ecosio auch für den Bund, Eingangsrechnungen über Peppol; Stand ViDA und österreichische Rechtslage eingearbeitet.
- **Recht:** Rechtsregister um Data Act, Recht auf Reparatur, Ökodesign, NIS-2 und DSA ergänzt (O-64).
- **Neue offene Punkte:** O-60 bis O-64; neue Vorlaufpunkte V-18 bis V-20; neue Szenarien EIN, OFF, SPI, RAU, DRU, ANG, MON, BEL-08; Testebenen 11 (Rauchtest) und 12 (Gesamttest).

### 0.5.3 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (Vorgaben vom 6.12.2026, 15:51 Uhr, und Entscheidung O-53).
- **sedat 0.2.4** setzt Sicherheits-Header und Antwort-Header je Route: O-47 erledigt, `Cache-Control` über sedat.
- **Rechtstexte** sind heruntergeladen (Drive, `recht/texte`).
- **Journal:** Chargennummer oder ersatzweise Eingangsdatum mit Uhrzeit und Lieferant; neue Ereignisse für Eingangskontrolle, Schadensentscheidung, Bestellfreigabe, Kontolöschung, Zustellungsstorno, Rückgabe per Etikett.
- **Wareneingangskontrolle** mit Datum, Uhrzeit, Kontrolleur, Anmerkung; bei Schaden RMA, Entsorgung, abgepreist oder unverändert weiterverkaufen (B-Ware mit gesonderter Zustimmung).
- **Gestehungspreis** = effektiver EK + Zoll + Transport + Paketsteuer; keine Lager- oder internen Kosten.
- **Kundenguthaben** wieder vorhanden, normalerweise Rücküberweisung aufs Bankkonto, nie Erstattung über mPAY24 oder Stripe; **Bestellgrenze** 1.000 € je Kunde mit Freigabe darüber; Karten und eps über mPAY24 (O-48 erledigt).
- **Kontolöschung** auf Wunsch sofort, Zuordnung `customer_ref` gelöscht, Journal bleibt lesbar; nur Pflichtbelege bleiben.
- **Zustellung:** native PPC-App mit Rolle Zusteller (O-53 entschieden), Zusteller-ID mit Geräteschlüssel, Passwortsafe, Zeiterfassung mit GPS, Standort alle 5 Minuten, Live-Verfolgung mit Alarmen, festes QR-Etikett am Paket mit Pinguin-Logo als einzige Etikettenart; Woche 21.
- **Neue Kapitel:** [26 Gesamttest](../docs/26-gesamttest.md) (eigenes Repository `PPCShopTest`), [27 Skalierung n:m](../docs/27-skalierung-nm.md) mit Diagramm 10.

### 0.5.2 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (Vorgaben vom 6.12.2026, 01:37 Uhr).
- **VPN:** jede Art von VPN aus dem Plan entfernt (auch OpenVPN, O-42 entfällt).
- **Kunden-App:** neues Kapitel [25](../docs/25-kunden-app.md), native App für iPhone und Android (Empfehlung SwiftUI und Jetpack Compose mit Rust-Kern, O-50), Bewertung Windows/Mac (Empfehlung installierbare Web-App, O-51), Wochen 17 bis 20, Start 3, Szenarien APP-01 bis APP-09, Vorlaufpunkt V-17.
- **seda:** bleibt unverändert im Stand 0.2.4; Liste S-01 bis S-23 entfällt; Tabelle, was fehlt und wie der Shop damit umgeht; offener Punkt O-47 (HSTS).
- **Zahlung:** Stripe, mPAY24, SEPA-Lastschrift direkt, Direktüberweisung direkt; Gutschriften und Erstattungen nur aufs Bankkonto, kein Kundenguthaben; Zustimmung nach § 14 Abs 1 FAGG bei Kartenzahlung (O-49); Szenarien ZAH-12, ZAH-13, RUE-03/06/07 angepasst.
- Review 0.0.4 mit Vergleich der europäischen Shopsysteme (Abschnitt 11).

### 0.5.1 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (6.12.2026).
- Alle Nennungen der Steuerberatung mit Namen entfernt („Steuerberatung“); das Helpdesk-Produkt heißt jetzt neutral „externes Ticketsystem“.
- O-27 geklärt: Umsatz bis 100.000 € pro Jahr; Folgen für Umsatzsteuer und Barrierefreiheit in 01, 18, 23, 24.
- Diagramme neu erzeugt; Bilder der archivierten Fassung 0.3 entfernt (enthielten den Namen), Bildverweise im Archiv durch Hinweis ersetzt.
- Review auf 0.0.3.

### 0.5.0 – 2026-12-05 (Entwurf zur gemeinsamen Durchsicht)

Neufassung nach dem [Review 0.0.1](../review/shopplan-review.md) und den Entscheidungen von Wolfgang Preier vom 5.12.2026. Versionierung ab jetzt Major.Minor.Patch.

- **Eingang:** sedat nur noch vor seda. APIs und MCP laufen als eigene Dienste mit eigenem TLS-Eingang (`sedat-kern`, Klon der sedat-Bausteine): `ppc-edge` mit Modulen, `ppc-payhook` und `ppc-mcp` getrennt (E-02).
- **Keine eigene PKI, kein VPN:** Let's Encrypt, Passkeys, private Geheimnisse; WireGuard entfällt, OpenVPN mit PQC nur bei Bedarf.
- **Journal:** Postausgang mit synchroner Quittung (E-01), Signierdienst auf eigener VM (E-05), öffentliche Siegel, `ppc-verify` quelloffen.
- **Seiten:** Layout-Vertrag mit askama (E-03), Liquid als spätere gemeinsame Sprache; seda 0.3 ohne Laden bei Bedarf, zwei Prozesse (E-13), Lückenliste S-01 bis S-13.
- **Admin:** WPF strikt über Admin-API und Admin-MCP, jede Änderung per Passkey (E-04).
- **Zustellung:** PWA nur online, Passkey, Übergabe per QR-Code oder Abstellen mit Foto (E-06).
- **Zahlung:** SEPA-Lastschrift und Erstattungen über EBICS, Stripe, EPC-QR mit Rabatt; Rabatte je Zahlart, Artikel, Gruppe und Kunde; Mahnwesen und Sperren. Mollie nur Reserve.
- **Neue Kapitel:** 19 Abos und Hosting, 20 Kundenkonto, 21 Marketing (Newsletter, Alarme, Feeds, Crawler), 22 Datenschutz und Statistik ohne Cookies, 23 Gestaltung, 24 Rechtstexte (R-01 bis R-39).
- **Belege:** PDF/A mit Typst, E-Rechnung (ebInterface, Peppol) ab Start (E-08); EU-OSS.
- **Support:** Tickets im externen Ticketsystem, im Shop nur Stub-Schnittstelle (E-11).
- **Weiteres:** Pakete aus Produkten, Kompatibilitätsprüfung, Lieferprognose, Preisvergleich-Feeds und Marktpreis-Crawler, Datenlöschung und Entsorgung, Mengengerüst, Open Source.
- **Plan:** Woche 0 bis 16 mit drei Startstufen, Vorlaufpunkte V-01 bis V-16, offene Punkte O-01 bis O-46.
- Kapitel 04 heißt jetzt `04-dienste-api-mcp.md` (vorher `04-formulare-bridges.md`).

### 0.4.1 – 2026-12-05

- `recht/herunterladen.ps1`: Abbruch „Datei wird von einem anderen Prozess verwendet“ behoben (Sync-Client von Google Drive sperrt MANIFEST.tsv). Manifest wird jetzt einmal am Ende über eine Temp-Datei geschrieben, gesperrte Zugriffe werden wiederholt, ein Manifestfehler löscht keine Downloads mehr. Läuft mit Windows PowerShell 5.1, vorhandene Dateien werden übersprungen (`-Erneut` lädt neu).
- `recht/herunterladen.sh`: gleiche Logik (Überspringen, `--erneut`, Manifest am Ende).

### 0.4 – 2026-12-05

- **Datenbank und Cache:** PostgreSQL statt Microsoft SQL Server, Redis als Cache (Valkey gleichwertig). Begründung in `docs/05`.
- **Journal-Schutz:** Rollen, Trigger und Event-Trigger, auf PostgreSQL 16 geprüft.
- **Zahlung:** Stripe zusätzlich zu Mollie, gemeinsamer Zahlungsadapter, EPC-QR-Überweisung, Vergleich österreichischer Anbieter.
- **Zustell-App:** PWA statt .NET MAUI (JavaScript ist erlaubt).
- **Support:** Tickets, Mails, Auftrags- und Sendungsverfolgung, optionaler KI-Assistent mit Kennzeichnung.
- **MCP:** `ppc-mcp` (öffentlich) und `ppc-test-mcp` (nur Staging).
- **Tests:** vollständiges Testkonzept, Szenarienkatalog, Testclient, KI-Prüfprompt.
- **Recht:** Rechtsregister mit neuen Pflichten (GPSR, Ladegerät, EmpCo, Widerrufsbutton ab 1.10.2026, CRA, PHG 2026, Paketsteuer nicht anwendbar) und Download-Skripten für die Originaltexte.
- **BMD:** BuErf-Spezifikation mit PDF-Verknüpfung, Entwurf der BuErf-Brücke.
- **Zertifikate:** Umstieg auf Merkle Tree Certificates von Let's Encrypt (2027). sedat-PQC wird von PPC umgesetzt.
- **Plan:** Umsetzung in 12 Modulwochen mit Vorlaufpunkten bei Partnern; Sicherheitsprüfung durch PPC.

### 0.3 – 2026-12-05

Eigenbau mit SQL Server, Valkey, MAUI-Zustell-App (archiviert unter `archiv/`).

### 0.2 – 2026-12-05

Shopware 6 CE mit eigenen Kerndiensten (Google Drive, verworfen).

### 0.1 – 2026-12-04

Odoo mit KI-Hilfsmodul (verworfen).

