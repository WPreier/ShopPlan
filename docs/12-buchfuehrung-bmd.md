# 12 Buchführung, BMD, Belege, E-Rechnung und OSS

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
| Ausgabe | PDF/A (Stufe nach Prüfung PDF/A-2b oder -3b, O-36), Schriften eingebettet |
| Gestaltung | Vorlagen liegen im Repository (`vorlagen/belege/`), versioniert; Vorschau in der Admin-App mit Beispieldaten; Freigabe einer neuen Vorlagenversion mit Passkey |
| Pflichtangaben | Prüfung vor dem Erzeugen (§ 11 UStG): fehlt ein Merkmal, entsteht kein Beleg |
| Zusätze | EPC-QR-Code, Zahlart-Rabatt bzw. Skonto, Hinweis Gewährleistung, Leistungszeitraum, Vermerke (ig Lieferung, Reverse Charge, OSS-Land) |
| Nachweis | Hash des PDFs im Journal; Vorlagenversion im Beleg vermerkt |

## E-Rechnung (ab Start)

In Österreich gilt anderes als in Deutschland: Es gibt **keine allgemeine B2B-Pflicht zur strukturierten E-Rechnung**. Eine PDF-Rechnung ist eine elektronische Rechnung, wenn der Empfänger zustimmt (§ 11 UStG). Strukturierte E-Rechnungen sind Pflicht an den **Bund** (über E-Rechnung.gv.at) und ab 1.7.2030 für innergemeinschaftliche B2B-Umsätze (ViDA). Der österreichische Standard ist **ebInterface**, nicht ZUGFeRD oder XRechnung.

| Empfänger | Format | Weg |
|---|---|---|
| Firmen in AT (auf Wunsch) | **ebInterface 6.1** (XML) zusätzlich zum PDF/A | Mail-Anhang, Download im Konto |
| Bund, Länder, öffentliche Auftraggeber | ebInterface 6.1 oder Peppol BIS Billing 3.0 (UBL) | E-Rechnung.gv.at (Upload/Webservice) bzw. Peppol |
| Firmen in der EU | Peppol BIS Billing 3.0 (UBL, EN 16931) | Peppol (Zugangspunkt O-37), ab 2030 Pflicht |
| Privatkunden | PDF/A | Mail, Konto |

Das Rechnungsmodell in ppc-core enthält alle Felder von EN 16931. ebInterface (ab 5.0 EN-16931-konform) und UBL werden aus demselben Modell erzeugt und gegen das jeweilige Schema geprüft. Ob das PDF die XML zusätzlich eingebettet trägt (PDF/A-3), entscheidet die Prüfung O-36.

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
| Stripe: Zahlungen, Gebühren, Auszahlungen (Verrechnungskonto) | ST/ER |
| SEPA-Lastschriften und Rücklastschriften | aus camt.053 der Bank (Steuerberatung) |
| Mietgeräte: Zugang, Abgang (Anlagevermögen) | Liste für die Steuerberatung, O-38 |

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
| Bewertung | Einstandskosten je Einheit; Abwertung für Rückläufer und veraltete Ware nach Regel mit der Steuerberatung (O-38) |
| Übergabe | Inventurliste mit Bewertung als PDF/A und CSV an die Steuerberatung |

## Abstimmung mit der Steuerberatung (vor dem ersten Export)

| Punkt | Inhalt |
|---|---|
| Importmodell | Spaltennamen, Kodierung, Soll/Haben-Konvention, Textlänge |
| Kontenplan | Erlöse 20 %, ig Lieferung, Reverse Charge, OSS je Land, Wareneinsatz, Miete, Leasing, Colocation, Zahlungsanbieter (Stripe, mPAY24), Kundenguthaben, Kulanz, Entsorgung, Mahnspesen, Verzugszinsen |
| Steuercodes | Inland, ig Lieferung, Reverse Charge, OSS, Vorsteuer |
| Buchungssymbole | AR, GU, ER, ST oder die Kürzel von der Steuerberatung |
| Personenkonten | Nummernkreise, Übernahme bestehender Kunden (O-40) |
| Mandantenarchiv | angelegt |
| Übergabeweg | Brücke, BMD Com oder SFTP |
| Defekt-Zuschlag | Buchung und Umsatzsteuer (O-07) |
| Papieroriginale | Vernichtung nach Scan zulässig? (O-05) |
| Mietgeräte, Leasing | Anlagenbuchhaltung, Leasingart (O-38) |
| OSS | Registrierung, Meldeweg (O-39) |

Ein fehlerfreier Testimport eines Probemonats ist Voraussetzung für Start 1.
