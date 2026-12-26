# Rechtsgrundlagen für PPCShop

Stand: 5. Dezember 2026, ergänzt 7. Dezember 2026 (Plan 1.0.2). Diese Sammlung ordnet jede Rechtsquelle den Funktionen des Shops zu. Sie ersetzt keine Rechtsberatung. Vor dem Start werden AGB, Rücktrittsbelehrung, Datenschutzerklärung und die Pflichtangaben einmal von einer Fachperson (WKO-Rechtsservice oder Anwalt) geprüft.

## Inhalt dieses Ordners

| Datei | Inhalt |
|---|---|
| `README.md` | diese Übersicht mit allen Pflichten und ihrer Umsetzung |
| `quellen.tsv` | maschinenlesbare Liste aller Quellen (CELEX bzw. RIS-Gesetzesnummer) |
| `herunterladen.sh` / `herunterladen.ps1` | lädt alle Texte auf Deutsch von EUR-Lex und RIS, schreibt `texte/MANIFEST.tsv` mit SHA-256 |
| `texte/` | die heruntergeladenen Originaltexte; **bereits heruntergeladen** (58 Dateien mit `MANIFEST.tsv`), abgelegt im Drive-Ordner ShopPlan unter `legal/texte`, nicht im Git |

**Warum ein Skript statt fertiger Dateien:** Die Arbeitsumgebung, in der dieser Plan entstand, erreicht EUR-Lex und RIS nicht direkt. Das Skript läuft auf jedem Rechner mit Internetzugang. Es lädt die Texte in deutscher Sprache und hält mit Hash und Abrufdatum fest, welche Fassung der Planung zugrunde liegt. Bei Quellen mit Status „prüfen“ in `quellen.tsv` ist die RIS-Gesetzesnummer vor dem ersten Lauf zu kontrollieren.

**Weiterverwendung:** EU-Rechtsakte von EUR-Lex dürfen weiterverwendet werden. Österreichische Gesetze und Verordnungen sind als amtliche Werke urheberrechtlich frei (§ 7 UrhG). Die Texte dürfen daher im öffentlichen Repository liegen.

## Zeitleiste der Neuerungen, die den Shop betreffen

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

## Pflichten und Umsetzung

Die Spalte „Umsetzung“ verweist auf Kapitel in [`docs/`](../docs/).

### Vertragsabschluss im Webshop

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Vorvertragliche Informationen (wesentliche Eigenschaften, Gesamtpreis brutto, Lieferkosten, Lieferzeit, Zahlungsarten, Rücktrittsrecht, Gewährleistung, Kontakt) | § 4 FAGG, Art 6 VRRL | Kasse zeigt alle Punkte vor dem Bestellbutton ([04](../docs/04-dienste-api-mcp.md)) |
| Neue Informationen ab 27.9.2026: harmonisierter Hinweis zur gesetzlichen Gewährleistung, Label für gewerbliche Haltbarkeitsgarantie des Herstellers, Software-Aktualisierungen, Reparierbarkeit, soweit vom Hersteller verfügbar | RL (EU) 2024/825, DVO (EU) 2025/1960, FAGG/KSchG idF VerbRÄG 2026 (BGBl I 59/2026, in Kraft teils 27.9., teils 1.10.2026) | Pflichtblöcke im Produkt-Template; Felder im Katalog ([03](../docs/03-webseiten-seda.md), [07](../docs/07-import-preis.md)) |
| Bestellbutton eindeutig beschriftet | § 8 Abs 2 FAGG | „Zahlungspflichtig bestellen“ |
| Eingabefehler vor Absenden korrigierbar, Zugang bestätigen | §§ 9–11 ECG | Zusammenfassung mit „Ändern“, sofortige Eingangsbestätigung |
| Bestätigung auf dauerhaftem Datenträger | § 7 Abs 3 FAGG | PDF/A mit AGB, Belehrung, Formular über M-Con; .eml-Hash im Journal ([11](../docs/11-support-nachverfolgung.md)) |
| Rücktritt 14 Tage, Muster-Belehrung und Muster-Formular | §§ 11–13 FAGG, Anhang I | Rechtstexte, Konto, Rückgabeprozess ([10](../docs/10-rueckgaben-guthaben.md)) |
| Widerrufsbutton (Online-Rücktrittsfunktion) ab 1.10.2026 | § 13a FAGG idF VerbRÄG 2026 (BGBl I 59/2026), RL (EU) 2023/2673 | Seite „Vertrag widerrufen“ auf `konto.ppcshop.at` ohne Anmeldung, Bestätigung „Widerruf bestätigen“, sofortige Eingangsbestätigung per Mail mit Zeitpunkt ([04](../docs/04-dienste-api-mcp.md), [10](../docs/10-rueckgaben-guthaben.md)) |
| Rückzahlung binnen 14 Tagen, gleiches Zahlungsmittel | § 14 FAGG | Erstattung nur per Überweisung (pain.001 über EBICS), bei Karte/eps mit ausdrücklicher Vereinbarung „Erstattung auf mein Bankkonto“ (R-41, O-49); Guthaben nur auf ausdrückliche Wahl |
| Ausnahmen vom Rücktritt, z. B. nach Kundenspezifikation angefertigte Waren | § 18 Abs 1 Z 3 FAGG | Pakete werden nur an Firmen verkauft (O-19, 6.12.2026), dort gilt das FAGG nicht; einzelne Artikel für Privatkunden ohne Ausnahme |
| Impressum, Offenlegung, Geschäftsangaben | § 5 ECG, § 25 MedienG, § 14 UGB, § 63 GewO | statische Seite aus Markdown im Repo `inhalte/` ([03](../docs/03-webseiten-seda.md), [24](../docs/24-rechtstexte.md)) |
| Hinweis auf Schlichtungsstelle (Internet Ombudsstelle) und Teilnahmebereitschaft | AStG | Impressum/AGB; **kein** Link auf die OS-Plattform |

### Preise, Werbung, Zahlung

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Bruttopreise in Österreich | PrAG, Preisangaben-RL | Seitengenerator zeigt brutto; netto nur für EU-Firmen mit UID Stufe 2 in der Kasse |
| Preisermäßigung nur mit niedrigstem Preis der letzten 30 Tage | § 9a PrAG | aus Journal (PREIS_VEROEFFENTLICHT) berechnet |
| Keine Aufschläge für Zahlungsarten | § 56 Abs 3 ZaDiG 2018 | nur Rabatte je Zahlart ([08](../docs/08-zahlung.md)) |
| Keine allgemeinen Umweltaussagen ohne Nachweis ab 27.9.2026 | UWG idF EmpCo-Umsetzung | Textvorgaben, KI-Texte werden darauf geprüft |
| Geoblocking-Verbot | VO (EU) 2018/302 | keine Länderblockade, gleiche Bedingungen, Lieferung nur im Liefergebiet bzw. Abholung |
| Echtzeitüberweisung, Empfängerüberprüfung | VO (EU) 2024/886 | EPC-QR-Code auf Rechnungen und in der Kasse ([08](../docs/08-zahlung.md)) |

### Produktangaben je Artikel

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Hersteller (Name, Marke, Post- und E-Mail-Adresse), ggf. verantwortliche Person in der EU, Produktkennung (Typ, Charge oder Seriennummer), Abbildung, Warnhinweise in Deutsch | Art 19 GPSR | Pflichtfelder im Katalog, Seite wird ohne diese Felder nicht veröffentlicht |
| Energieetikett und Produktdatenblatt bei Monitoren, Effizienzklasse in jeder Werbung | VO (EU) 2017/1369, Del. VO (EU) 2019/2013 | Etikett-Grafik und Datenblatt aus EPREL bzw. vom Lieferanten |
| Ladegerät-Piktogramm, Ladeetikett (Leistungsbereich, USB PD), Kaufoption ohne Netzteil | RL (EU) 2022/2380 (Funkanlagen-RL Art 3a, 10, 12) | Varianten „mit/ohne Netzteil“, Grafiken im Template |
| Batterie-Hinweise, Rücknahme | VO (EU) 2023/1542, Batterienverordnung | Textbaustein und Rücknahme in der Zustellseite |
| Aktualisierungspflicht bei Waren mit digitalen Elementen und digitalen Leistungen (auch B2B) | § 7 VGG | Update-Zeitraum je Produkt erfassen; bei eigener Software Update-Politik veröffentlichen |

### Gewährleistung, Haftung, Rücknahme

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

### Steuer, Belege, Aufbewahrung

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Rechnungsmerkmale, fortlaufende Nummer | § 11 UStG | ppc-core, Nummer in derselben Transaktion wie das Journal-Ereignis |
| Unveränderbare, zeitfolgerichtige Aufzeichnungen | § 131 BAO, § 190 UGB | Journal ([06](../docs/06-journal.md)) |
| Aufbewahrung 7 Jahre, Scans zulässig | § 132 BAO, § 212 UGB | WORM-Archiv |
| Innergemeinschaftliche Lieferung | Art 6, 7 Binnenmarktregelung UStG, Art 28 UStG (UID) | UID Stufe 2, Zustellnachweis, Rechnungsvermerk, ZM |
| Strukturierte E-Rechnung für ig B2B ab 1.7.2030 | RL (EU) 2025/516 | Rechnungsmodell schon jetzt EN-16931-fähig ([12](../docs/12-buchfuehrung-bmd.md)) |
| Paketsteuer | Paketsteuergesetz | nicht anwendbar (Schwelle 100 Mio. €) |

### Daten, Sicherheit, KI

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Datenschutz, Auskunft, Löschung, AV-Verträge | DSGVO, DSG | Pseudonym im Journal, Lösch-Workflow, Verträge mit Stripe, Zustelldiensten, Archiv ([22](../docs/22-datenschutz.md)) |
| Cookies nur mit Einwilligung, außer technisch notwendig | § 165 Abs 3 TKG 2021 | nur Sitzungscookie, kein Banner nötig |
| Meldung aktiv ausgenutzter Schwachstellen in eigener Software (24 h / 72 h / Abschluss) seit 11.9.2026; volle Pflichten ab 11.12.2027 | VO (EU) 2024/2847 (CRA) | Prozess in [14](../docs/14-sicherheit-pqc.md); SBOM, signierte Releases |
| Hinweis bei Interaktion mit KI | Art 50 KI-VO | Support-Assistent kennzeichnet sich ([11](../docs/11-support-nachverfolgung.md)) |
| Barrierefreiheit | BaFG | Kleinstunternehmen-Ausnahme bei Dienstleistungen; WCAG-orientierte Templates |
| Optional: qualifizierter Zeitstempel für Tagessiegel | eIDAS | Zusatzschutz für das Journal ([06](../docs/06-journal.md)) |

### Lieferung

| Pflicht | Grundlage | Umsetzung |
|---|---|---|
| Eigene Zustellung als Werkverkehr | GütbefG | Bestätigung durch WKO (offener Punkt) |
| Zustellkosten nach Fahrzeit | § 4 FAGG, PrAG | Zustellstaffel vor der Bestellung klar angezeigt, im Kundenkonto je Adresse ([09](../docs/09-lieferung.md)) |
| Zeiterfassung und GPS bei Mitarbeitern | AZG, §§ 96, 96a ArbVG, § 10 AVRAG, DSGVO | erst mit dem ersten Mitarbeiter (O-54) |
| Keine Belieferung von EU-Firmen per Abholung, Pakete nur in AT | Unternehmensentscheidung, PPWR, UStG | Regeln in der Kasse ([09](../docs/09-lieferung.md)) |

## Wie diese Fassung entstanden ist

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

Die Originaltexte sind heruntergeladen (58 Dateien, Drive-Ordner ShopPlan, `legal/texte`). **Der Abgleich jeder Zeile oben mit den heruntergeladenen Originaltexten ist Aufgabe im Vorlaufpunkt V-09** (siehe [Umsetzungsplan](../docs/17-umsetzungsplan.md)); die daraus zu schreibenden Texte stehen in [24 Rechtstexte](../docs/24-rechtstexte.md). Bei jeder Planänderung wird diese Tabelle mitgeführt.

## Stand des Abgleichs (7.12.2026)

Frage von Wolfgang Preier (7.12.2026): Sind alle vorliegenden Rechtstexte eingebaut und berücksichtigt? Fehlen Rechtsunterlagen?

| Punkt | Stand |
|---|---|
| Heruntergeladene Texte | **alle 67 Quellen** aus `quellen.tsv` (39 EU-Rechtsakte, 28 österreichische Gesetze und Verordnungen) plus `MANIFEST.tsv` mit SHA-256, Abruf von Wolfgang Preier am **8.12.2026** (Fassung vom 8.12.2026), im Drive-Ordner `ShopPlan/legal/texte` |
| Im Plan berücksichtigt | **alle 67**: jede Quelle ist in den Tabellen oben einer Pflicht und einem Kapitel zugeordnet |
| **Neu 1.0.10 (8.12.2026)** | **24 weitere EU-Rechtsakte** für die Herstellerpflichten (O-85): Rechtsrahmen CE (765/2008, 768/2008, 2019/1020), Niederspannung, EMV, RoHS, RED-Cybersicherheit 2022/30, REACH, Abfallrahmen (SCIP), POP, Ökodesign Computer, Server, Standby, Netzteile (2019/1782, 2025/2052), Smartphones/Tablets mit Energielabel, EUDR, DMA, P2B, Zwangsarbeit, Maschinen (nicht betroffen), Entgelttransparenz, eIDAS 2.0; Status „prüfen“, **noch nicht heruntergeladen**: bitte `herunterladen.sh` erneut laufen lassen (O-64 neu). Zuordnung zu Pflichten und Abläufen im Register von [44](../docs/44-herstellerpflichten-konformitaet.md), Verpackung in [45](../docs/45-ppwr-verpackung.md). `quellen.tsv` enthält jetzt 91 Einträge (63 EU, 28 AT) |
| Wortgenauer Abgleich jeder Zeile mit dem Originaltext | **noch nicht gemacht**; das ist Aufgabe V-09 (Rechtsprüfung), sinnvoll zusammen mit den AGB-Entwürfen |
| Nachgeladen am 8.12.2026 | Data Act, Recht auf Reparatur, Ökodesign-Verordnung, NIS-2-Richtlinie, DSA, NISG 2026 (20013065), Urheberrechtsgesetz, Güterbeförderungsgesetz (10007643), AZG, ArbVG, AVRAG (O-64 erledigt) |
| Noch nicht im RIS konsolidiert | Produkthaftungsgesetz 2026 (Umsetzung RL 2024/2853; Entwurf in Begutachtung bis 12.11.2026, geplant ab 9.12.2026): nach Kundmachung `AT-PHG` neu laden (V-40) |
| Weiter zu klären | Registrierkassenpflicht: Online-Zahlungen und Überweisungen sind voraussichtlich nicht betroffen; nur falls je Karte vor Ort kassiert würde (O-75, Steuerberatung) |
| Keine Gesetze, aber nötig | AGB-Vorlagen der WKO und des FEEI ([24](../docs/24-rechtstexte.md)), WKO-Merkblätter zu Widerrufsbutton, EAG-VO und Speichermedienvergütung |

Nach dem Nachladen (`herunterladen.sh` bzw. `.ps1`, Kennungen mit Status „prüfen“ vorher im RIS kontrollieren) wird diese Tabelle aktualisiert.

<!-- Co-author: OpenAI Codex -->
