# BuErf-Übergabepaket an die Steuerberatung (BMD NTCS)

Stand 5.12.2026 · Entwurf zur Abstimmung mit Steuerberatung GmbH

## Ziel

PPCShop übergibt der Steuerberatung monatlich alle Bewegungsdaten samt Beleg-PDFs so, dass die Steuerberatung sie in BMD NTCS in einem Schritt importieren kann:
- Buchungen und Personenkonten
- alle PDFs werden beim Import mit der jeweiligen Buchung verknüpft und landen im Mandantenarchiv

Dafür braucht es keine Sonderlösung. BMD NTCS kann das mit Bordmitteln:
1. **Buchungsimport mit Titelzeile:** Unter *FIBU → Buchen → Import Buchungen* liest BMD eine Textdatei ein. Ihre erste Zeile beschreibt den Satzaufbau, die Spalten werden über ein Importmodell den BMD-Feldern zugeordnet. Empfohlen wird der Import in die Vorerfassung.
2. **Belege beim Import:** Eine Spalte enthält den Dateinamen des PDFs. Liegen die PDFs im selben Ordner wie die Importdatei und ist ein Mandantenarchiv angelegt, übernimmt BMD sie automatisch ins Archiv und verknüpft sie mit der Buchung.
3. **Personenkonten zuerst:** BMD importiert keine Buchungen auf Konten, die es noch nicht gibt. Neue Kunden und Lieferanten kommen deshalb vorher über *Import PK variabel* oder über ein Makro im Importmodell.

Quellen für diese Abläufe: Anleitungen von Drittanbietern, die regelmäßig nach BMD exportieren (domonda, ChillBill, Pleo, finHero), und das BuErf-Handbuch der dvo, das den BMD-Standard beschreibt. Die genaue Feldliste legt die Steuerberatung in ihrem Importmodell fest (offener Punkt O-01).

## Paketaufbau

Ein Paket je Monat, Name `PPCShop_<UID-oder-Mandantennr>_<JJJJ-MM>_v<n>.zip`. Alle Dateien liegen **flach in einem Ordner**, weil BMD die PDFs im Ordner der Importdatei sucht.

| Datei | Inhalt |
|---|---|
| `personenkonten.csv` | neue und geänderte Kunden und Lieferanten (Import PK variabel) |
| `buchungen.csv` | BuErf-Buchungen mit Titelzeile |
| `AR-2026-000123.pdf` … | alle in `buchungen.csv` referenzierten Belege, jeweils genau einmal |
| `kontrollliste.csv` | Anzahl Zeilen, Summen je Buchungssymbol und Steuercode, erste und letzte Belegnummer, Journal-Bereich, Siegelnummer |
| `kontrollliste.pdf` | dieselbe Liste lesbar, mit Unterschriftsfeld für die Übernahme |
| `manifest.json` | SHA-256 aller Dateien, Paketversion, Journal-Siegel, Erzeugungszeitpunkt |
| `manifest.sig` | Signatur über `manifest.json` mit Ed25519 und ML-DSA-65 |

Ein Paket ist unveränderlich. Korrekturen kommen nie als neue Version desselben Monats, sondern als Storno- und Korrekturbuchungen im nächsten Paket. Das Journal-Ereignis EXPORT_BUERF hält den Hash des Pakets fest.

## Dateiformat `buchungen.csv`

| Eigenschaft | Vorgabe (mit der Steuerberatung bestätigen) |
|---|---|
| Kodierung | Windows-1252 (ANSI); UTF-8 nur, wenn das Importmodell es so vorsieht |
| Trennzeichen | Semikolon; Semikolon in Textfeldern wird durch Komma ersetzt |
| Zeilenende | CR LF |
| Dezimalzeichen | Komma, zwei Nachkommastellen, kein Tausendertrennzeichen |
| Datum | `TT.MM.JJJJ` |
| Titelzeile | ja, BMD-Feldnamen in Kleinbuchstaben |
| Buchungstext | höchstens 40 Zeichen (sicherer Wert, bis die Steuerberatung eine längere Grenze bestätigt) |
| Belegdateien | nur `[A-Za-z0-9._-]`, höchstens 60 Zeichen, jahresübergreifend eindeutig |

### Spalten (Vorschlag)

| Spalte | Inhalt | Beispiel |
|---|---|---|
| `satzart` | immer 0 | `0` |
| `konto` | Personenkonto (Kunde oder Lieferant) bzw. Sachkonto | `200123` |
| `gkonto` | Gegenkonto (Erlös, Aufwand, Verrechnung) | `4000` |
| `belegnr` | numerische Belegnummer (ohne Präfix) | `123` |
| `extbelegnr` | vollständige Belegnummer, wird OP-Nummer | `AR-2026-000123` |
| `belegdatum` | Rechnungsdatum | `05.12.2026` |
| `buchdatum` | Leistungs- bzw. Buchungsdatum, falls abweichend | `05.12.2026` |
| `buchsymbol` | Belegkreis | `AR`, `GU`, `ER`, `ST` |
| `buchcode` | Buchungscode; Bedeutung (Soll/Haben bzw. Splittbuchung) laut Importmodell von der Steuerberatung bestätigen | `1` |
| `prozent` | Steuersatz | `20` |
| `steuercode` | BMD-Steuercode | `1` (USt), `2` (VSt), `7` (ig Lieferung) |
| `betrag` | Bruttobetrag | `829,90` |
| `steuer` | Steuerbetrag | `138,32` |
| `text` | Buchungstext | `Mini-PC X1, Kd 200123` |
| `zziel` | Zahlungsziel in Tagen | `14` |
| `skontopz` | Skontosatz | `2,00` |
| `skontotage` | Skontofrist | `7` |
| `uidnr` | UID des Kunden bei ig Lieferung | `SK2020123456` |
| `kost` | Kostenstelle (optional) | `10` |
| `dokument` | Dateiname des PDFs (Spaltenname im Importmodell zuordnen) | `AR-2026-000123.pdf` |

Vorzeichen, Soll/Haben-Kennzeichen und die Aufteilung in mehrere Zeilen bei gemischten Steuersätzen legt die Steuerberatung im Importmodell fest. Der Export ist so gebaut, dass diese Regeln eine Konfiguration sind und kein Programmcode.

### Welche Vorgänge exportiert werden

| Vorgang | Symbol | konto → gkonto (Vorschlag) |
|---|---|---|
| Ausgangsrechnung Inland 20 % | AR | Kunde → Erlöse 20 % |
| Ausgangsrechnung ig Lieferung | AR | Kunde → Erlöse ig Lieferung, Steuercode 7, UID |
| Dienstleistung an EU-Firma (Reverse Charge) | AR | Kunde → Erlöse RC, Steuercode laut Steuerberatung |
| Gutschrift Rückgabe | GU | Kunde ← Erlöse (Storno), Anteil Defekt-Zuschlag laut O-07 |
| Kundenguthaben Zugang, Verwendung, Auszahlung | ST | Kunde ↔ Verbindlichkeit Kundenguthaben ↔ Bank |
| Eingangsrechnung Distributor | ER | Wareneinsatz/Handelsware → Lieferant, Vorsteuer |
| Zahlungsanbieter: Auszahlung, Gebühren | ST/ER | Verrechnungskonto Stripe, Gebührenaufwand |
| Entsorgung, Spesen | ER/ST | laut Kontenplan |

Bankbewegungen bucht die Steuerberatung aus dem camt.053 der Bank. Zahlungsanbieter werden wie ein eigenes Bankkonto geführt (Verrechnungskonto je Anbieter), damit Auszahlung und Bankeingang abgestimmt werden können.

## Ablauf je Monat

1. Monatsabschluss in der Admin-App, Ergebnis:
   - offene Papierbelege ohne Scan blockieren den Abschluss
   - ppc-verify prüft das Journal
2. ppc-buerf erzeugt das Paket, das Tagessiegel und das Ereignis EXPORT_BUERF.
3. Übergabe an die Steuerberatung über die BuErf-Brücke oder den vereinbarten Kanal (BMD Com, SFTP).
4. Die Steuerberatung importiert in die Vorerfassung und gleicht die Kontrollliste ab.
5. Die Steuerberatung oder die Brücke meldet „importiert“ bzw. die Abweichungen zurück. Die Rückmeldung wird als Beleg archiviert.

## Testimport (Abnahmekriterium vor Start 1)

1. Ein Probemonat mit allen Vorgangsarten aus der Tabelle oben, mindestens 30 Buchungen.
2. Import in einen Testmandanten bei der Steuerberatung.
3. Abnahme, wenn
   - Anzahl und Summen der Kontrollliste stimmen
   - alle PDFs im Archiv an der richtigen Buchung hängen
   - Umlaute korrekt sind
   - keine Buchung manuell nachbearbeitet werden musste
