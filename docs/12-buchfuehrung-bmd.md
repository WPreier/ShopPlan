# 12 Buchführung, BMD, Belege, E-Rechnung und OSS

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (A-17, A-27, A-36).

> **Verbindlich (seit 1.0.5):** Aufbewahrung je Dokumentart (OSS-Aufzeichnungen 10 Jahre, [39](39-datenklassen-loeschung.md)). PDF/A, XML-Schema und Rechnungsprofile werden getrennt geprüft, aus einem einzigen Rechnungsdatenmodell `beleg/1` ([40](40-ausfallmodell-integritaet.md)).

## Aufgabenteilung

PPC führt die Grundaufzeichnungen (Journal) und erstellt alle Ausgangsbelege. Steuerberatung übernimmt in BMD NTCS Buchhaltung, Umsatzsteuervoranmeldung, Zusammenfassende Meldung, **OSS-Erklärung** und Abschluss. Kontoauszüge gehen als camt.053 von der Bank an die Steuerberatung; PPC liest sie zusätzlich über EBICS.

![Übergabe an die Steuerberatung](../diagramme/08_bmd_uebergabe.png)

## Belege

| Beleg | Kreis | Besonderheit |
|---|---|---|
| Rechnung | AR | Inland, ig Lieferung, Reverse Charge, OSS |
| Anzahlungsrechnung, Schlussrechnung | AR | Serverprojekte, Pakete mit Einrichtung; Schlussrechnung zieht Anzahlungen ab |
| Teilrechnung | AR | nur bei Firmen, bei Teillieferung |
| Abo- und Vertragsrechnung | AR | Leistungszeitraum je Position ([19](19-abos-hosting.md)) |
| Rechnungskorrektur | GU | Bezug auf Originalrechnung; nie Änderung der Originalrechnung |
| Gutschrift | GU | Rückgabe, Defekt-Zuschlag |
| Mahnung | – | Beleg für Mahnspesen und Zinsen |
| Lieferschein, Übergabenachweis, Löschprotokoll | – | Nachweise |
| Eingangsrechnung | ER | Distributoren, Spesen, Entsorgung, Rechenzentrum |

## Rechnungsvorlagen (PDF/A)

Rechnungen, Gutschriften, Mahnungen, Lieferscheine, Bestätigungen und Angebote erzeugt **`ppc-docgen`** aus **grafisch gestaltbaren Vorlagen**.

| Eigenschaft | Umsetzung |
|---|---|
| Engine | **Typst** als Rust-Bibliothek: Vorlagen als Textdateien mit Layout, Schriften, Logo, Farben, Tabellen, Seitenumbruch, Kopf- und Fußzeilen; Daten als strukturierte Eingabe |
| Ausgabe | **PDF/A-3b** mit eingebetteter E-Rechnung (O-36 entschieden), Schriften eingebettet |
| Gestaltung | Vorlagen liegen im Repository (`vorlagen/belege/`), versioniert; Vorschau in der Admin-App mit Beispieldaten; Freigabe einer neuen Vorlagenversion mit Passkey |
| Pflichtangaben | Prüfung vor dem Erzeugen (§ 11 UStG): fehlt ein Merkmal, entsteht kein Beleg |
| Zusätze | EPC-QR-Code, Zahlart-Rabatt bzw. Skonto, Hinweis Gewährleistung, Leistungszeitraum, Vermerke (ig Lieferung, Reverse Charge, OSS-Land) |
| Nachweis | Hash des PDFs im Journal; Vorlagenversion im Beleg vermerkt |

Co-Autor OpenAI Codex. ShopLab 0.8.19 bietet editierbare PDF-Texte und Gestaltung, Live-Auszug und vollständige Vorschau, Passkey-Freigabe ab Stufe 3 und Wiederherstellung als neue Version. Der Musterkunde unterstützt Papier oder isolierte E-Mail, Druckbestätigung und Statusüberwachung. Produktivanbindung und Zustellnachweise sind offen.

### Stand der Umsetzung (1.0.30, PPCShop 0.8.0)

Gebaut im Repository PPCShop als Crate `ppc-docgen` (Migration 0009, Doku `docs/belege.md`): Rechnung, Gutschrift, Lieferschein, Auftragsbestätigung, Mahnung und Angebot aus einer Typst-Vorlage (`vorlagen/belege/beleg.typ`) als PDF/A-3b, bei gleichen Daten Byte für Byte gleich. Pflichtangaben nach § 11 UStG werden vor der Nummernvergabe geprüft, ein fehlerhafter Beleg verbraucht keine Nummer. Belege, Dateien und WORM-Vermerke stehen in unveränderlichen Tabellen (`beleg.beleg`, `beleg.datei`, `beleg.archiv`); der SHA-256 des PDFs steht als `doc_sha256` im Journal und damit im Tagessiegel. Die Belegnummern-Kreise sind RE, GU, LS, AU, MA und AN ([08](08-zahlung.md), PPCShop `docs/zahlungsreferenz.md`); „AR“ in den Tabellen dieses Kapitels ist das Buchungssymbol für den BMD-Export.

**Bestätigt von Wolfgang Preier am 16.12.2026 (Auslegungen aus PPCShop 0.8.0):**

1. Gestaltung bis zur Vorgabe von PPC ([23](23-gestaltung.md)): Wortmarke „PPC“ mit „Penguin Power Communication“ statt Logo, Akzentfarbe Dunkelblau `#1f4e79`, Schrift Source Sans 3 (OFL 1.1, eingebettet), Anschriftfeld nach DIN 5008, Fußzeile mit Firmenangaben, Bank und UID.
2. Jede Belegart hat ihr eigenes Ereignis im Journal (RECHNUNG_, GUTSCHRIFT_, LIEFERSCHEIN_, AUFTRAGSBESTAETIGUNG_, MAHNUNG_, ANGEBOT_ERSTELLT) statt eines gemeinsamen.
3. Auftragsbestätigungen zeigen Artikel, Preise und Auftragssumme ohne Zahlungsdaten. Bei offenen Rechnungen und Mahnungen mit Überweisung kann ein EPC-QR-Code vorgesehen werden. Im Test mit echtem Konto bleibt er aus. Skonto endet spätestens am regulären Fälligkeitstag.
4. UID des Empfängers ab 10.000 € brutto Pflicht und immer bei ig. Lieferung und Reverse Charge; steuerfreie Umsätze (Kategorie E) erst mit Befreiungsgrund im Datenmodell.
5. Mahnspesen und Zinsen ohne Umsatzsteuer (Schadenersatz); Mahnstufe 1 heißt „Zahlungserinnerung“, ab Stufe 2 „Mahnung“.
6. Peppol-UBL nur mit Bestellzeichen des Kunden (BuyerReference) und Peppol- oder E-Mail-Endpunkt; UBL wird getrennt erzeugt, eingebettet werden nur CII und ebInterface.
7. Szenarien: siehe unten, BEL-03 bis BEL-05 bleiben die Mail-Szenarien aus `tests/szenarien.md`.
8. `ppc-docgen` und `ppc-core` brauchen Rust 1.92 (Typst 0.15), die anderen Crates 1.88.
9. Beispielbelege mit echten Firmenangaben, aber Beispiel-IBAN und erfundenen Kunden; die echte Bankverbindung kommt aus der Konfiguration.
10. Zwei Meldungen zu `quick-xml` über Typst sind „nicht betroffen“ (keine Literaturverzeichnisse, keine fremden XML-Dateien in Typst), Nachprüfung bis 31.3.2027.

Szenarien: BEL-01 (50 parallele Rechnungen lückenlos), BEL-02 (PDF/A, Pflichtangaben, WORM, Hash) und BEL-06 (eingebettete E-Rechnung, Inhalt gleich dem PDF) sind als Tests gebaut, die CI prüft mit veraPDF, XML-Schema und Schematron EN 16931. Für BEL-07/BEL-08 gibt es die Vorstufe (UBL erzeugt, gegen Peppol BIS 3 geprüft). Offen: Versand per Mail (M-Con) mit BEL-03 bis BEL-05, Adapter `ppc-peppol` zu ecosio, Produktivanbindung der in ShopLab getesteten Vorlagenfreigabe, Anzahlungs-, Teil-, Schluss- und Abo-Rechnungen, Nummernformat mit der Steuerberatung (O-40).

## E-Rechnung (ab Start, eingebettet)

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

### Peppol über ecosio (O-37)

| Punkt | Festlegung |
|---|---|
| Anbieter | **ecosio** (österreichischer Peppol-Zugangspunkt) |
| Anbindung | **Adapter `ppc-peppol`** in ppc-core über die API von ecosio: Rechnung senden, Zustell- und Fehlerstatus abholen (Message Level Response), Eingangsrechnungen abholen, Teilnehmer im Peppol-Verzeichnis nachschlagen. Genaue API-Beschreibung, Testzugang und Kosten kommen mit dem Angebot (V-14). |
| Austauschbar | Rust-Trait `PeppolZugang`; ein anderer Zugangspunkt braucht nur einen neuen Adapter |
| Journal | ERECHNUNG_UEBERMITTELT, ERECHNUNG_ZUGESTELLT, ERECHNUNG_ABGELEHNT, EINGANGSRECHNUNG_EMPFANGEN mit Hash der XML |
| Test ohne Partner | `peppol-sim` mit derselben Schnittstelle ([31](31-schnittstellentests-risiko.md), IF-05) |

Das Rechnungsmodell in ppc-core enthält alle Felder von EN 16931. ebInterface, Factur-X (CII) und UBL entstehen aus demselben Modell.

### Alle bekannten Vorschriften ab Start

Grundlage ist das Rechtsregister in [recht/README.md](../recht/README.md). Jede Pflicht dort hat eine Umsetzung im Plan **und** ein Testszenario; Pflichten mit späterem Stichtag (ViDA 2030, CRA 11.12.2027) werden trotzdem ab Start erfüllt, soweit das technisch möglich ist. In 0.5.4 ergänzt: Daten-Verordnung (Data Act), Recht auf Reparatur, Ökodesign-Verordnung, NIS-2 (Prüfung, ob PPC betroffen ist), Digital Services Act (Prüfung).

## BuErf-Paket

Die Spezifikation steht in [bmd/buerf-spezifikation.md](../bmd/buerf-spezifikation.md). Kurz:

1. Ein Paket je Monat: `personenkonten.csv`, `buchungen.csv`, alle Beleg-PDFs flach im selben Ordner, Kontrollliste, Manifest mit SHA-256, Signatur (über ppc-signer).
2. BMD NTCS importiert über *FIBU → Buchen → Import Buchungen* (Vorerfassung); die Dateinamen-Spalte verknüpft die PDFs.
3. Neue Personenkonten vorher über *Import PK variabel*.
4. Ein exportierter Monat ist festgeschrieben. Korrekturen im nächsten Paket.
5. EXPORT_BUERF mit Paket-Hash, BUERF_QUITTUNG bei Rückmeldung.

Die optionale **BuErf-Brücke** bleibt ein eigenes Projekt ([bmd/bruecke](../bmd/bruecke/README.md)).

## Was exportiert wird

| Vorgang | Belegkreis |
|---|---|
| Ausgangsrechnungen (Inland, ig Lieferung, Reverse Charge, OSS je Land) | AR |
| Gutschriften, Rechnungskorrekturen | GU |
| Guthabenbewegungen (Zugang, Verwendung, Auszahlung) | ST |
| Eingangsrechnungen, Spesen, Entsorgung | ER |
| Je Anbieter getrennte Zahlungen, Gebühren, Erstattungen und Auszahlungen (Verrechnungskonto, BMD-Symbole mit V-01 klären) | ST/ER |
| SEPA-Lastschriften und Rücklastschriften | aus camt.053 der Bank (Steuerberatung) |
| Hosting-Hardware: Zugang, Abgang (Anlagevermögen) | Liste für die Steuerberatung |

## Umsatzsteuer und EU-OSS

| Thema | Umsetzung |
|---|---|
| Leistungsort | Regel je Leistungsart (Ware, Montage, Dienstleistung, elektronische Dienstleistung, Vermietung beweglicher Sachen, Colocation) und Kundenart; als Tabelle in Schema `steuer`, nicht im Code |
| Elektronische Dienstleistungen an Privat im EU-Ausland | bis 10.000 € EU-weit im Vor- und laufenden Jahr: AT 20 %; darüber Steuer des Wohnsitzlandes über OSS |
| Schwellenwert | laufende Summe in `sicht`; Warnung bei 80 %, OSS_SCHWELLE_ERREICHT bei Überschreiten; ab dann automatisch Steuer des Wohnsitzlandes |
| Wohnsitznachweis | zwei sich nicht widersprechende Nachweise (Rechnungsadresse, Bankland des Mandats bzw. Kartenland, IP-Land) gespeichert |
| Steuersätze | Tabelle je Land und Steuersatzart mit Gültigkeit; Pflege in der Admin-App; Quelle: EU-Datenbank TEDB (O-39) |
| Meldedaten | Quartalsweise Aufstellung je Land und Satz für die Steuerberatung; OSS_MELDEDATEN_ERSTELLT |
| Zukunft | OSS wird erweitert (ViDA); die Regeltabelle erlaubt neue Fälle ohne Codeänderung |

## Zusammenfassende Meldung

Für jede steuerfreie ig Lieferung und jede Reverse-Charge-Leistung an EU-Firmen liefert ppc-core je Meldezeitraum UID und Betrag. Die Rechnung trägt die Vermerke und beide UIDs.

## Inventur und Bestandsbewertung

| Thema | Umsetzung |
|---|---|
| Bestand | aus dem Journal je Einheit (Seriennummer, Lagerort, Einstandskosten) |
| Lagerorte | Pilgersdorf, unterwegs (Tour), beim Lieferanten (RMA), beim Kunden (Mietgerät) |
| Stichtagsinventur | zum Bilanzstichtag Zählliste aus der Admin-App, Scan der Seriennummern; Abweichungen als KORREKTUR mit Begründung; INVENTUR (§§ 191 f. UGB) |
| Bewertung | Einstandskosten je Einheit; Abwertung für Rückläufer und veraltete Ware nach Regel mit der Steuerberatung (V-11) |
| Übergabe | Inventurliste mit Bewertung als PDF/A und CSV an die Steuerberatung |

## Abstimmung mit der Steuerberatung (vor dem ersten Export)

| Punkt | Inhalt |
|---|---|
| Importmodell | Spaltennamen, Kodierung, Soll/Haben-Konvention, Textlänge |
| Kontenplan | Erlöse 20 %, ig Lieferung, Reverse Charge, OSS je Land, Wareneinsatz, Hosting, Colocation, Zahlungsanbieter (Stripe mit Karte, Klarna, PayPal), Kundenguthaben, Kulanz, Entsorgung, Mahnspesen, Verzugszinsen |
| Steuercodes | Inland, ig Lieferung, Reverse Charge, OSS, Vorsteuer |
| Buchungssymbole | AR, GU, ER, ST oder die Kürzel von der Steuerberatung |
| Personenkonten | Nummernkreise, Übernahme bestehender Kunden (O-40) |
| Mandantenarchiv | angelegt |
| Übergabeweg | Brücke, BMD Com oder SFTP |
| Defekt-Zuschlag | 10 % vom Bruttopreis, USt trägt PPC (O-07 entschieden); nur noch Konto festlegen |
| Papieroriginale | Vernichtung nach Scan zulässig? (O-05) |
| OSS | Registrierung, Meldeweg (O-39) |

Ein fehlerfreier Testimport eines Probemonats ist Voraussetzung für Start 1.

Co-Autor: OpenAI Codex
