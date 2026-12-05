# 12 Buchführung und Übergabe an KMB (BMD)

## Aufgabenteilung

PPC führt die Grundaufzeichnungen (Journal) und erstellt alle Ausgangsbelege. KMB Steuerberatung GmbH übernimmt in BMD NTCS:
- Buchhaltung
- Umsatzsteuervoranmeldung
- Zusammenfassende Meldung
- Abschluss

Kontoauszüge gehen als camt.053 direkt von der Bank an KMB.

![Übergabe an KMB](../diagramme/08_bmd_uebergabe.png)

## BuErf-Paket

Die vollständige Spezifikation steht in [bmd/buerf-spezifikation.md](../bmd/buerf-spezifikation.md). Kurz:

1. Ein Paket je Monat mit folgendem Inhalt:
   - `personenkonten.csv` und `buchungen.csv` (BuErf, Titelzeile, Semikolon, Dezimalkomma)
   - alle Beleg-PDFs **flach im selben Ordner**
   - Kontrollliste, Manifest mit SHA-256, Signatur (Ed25519 + ML-DSA-65)
2. BMD NTCS importiert über *FIBU → Buchen → Import Buchungen* (empfohlen: Vorerfassung). Die Spalte mit dem Dateinamen ordnet jedes PDF beim Import der Buchung zu und legt es im Mandantenarchiv ab.
3. Neue Personenkonten werden vorher über *Import PK variabel* eingelesen oder per Makro im Importmodell angelegt.
4. Ein exportierter Monat ist festgeschrieben. Korrekturen kommen als Storno- und Korrekturbuchungen im nächsten Paket.
5. EXPORT_BUERF im Journal mit Paket-Hash. Die Empfangsquittung kommt als BUERF_QUITTUNG ins Journal.

## BuErf-Brücke (optional, eigenes Projekt)

Für den Import selbst braucht es keine Sonderlösung. Die Brücke sichert, was rund um den Import fehlt:
- gesicherte Annahme mit signierter Quittung
- sofortige Prüfung gegen das Importprofil, die Konten und die Kontrollliste
- Duplikatsperre
- Status bis „importiert“

Sie läuft auf oder neben dem BMD-Server und ist für weitere Mandanten und Quellen nutzbar. Entwurf: [bmd/bruecke/README.md](../bmd/bruecke/README.md). Vorschlag: eigenes Repository `BuErfBridge`.

## Was exportiert wird

| Vorgang | Belegkreis |
|---|---|
| Ausgangsrechnungen (Inland 20 %, ig Lieferung, Reverse Charge für Dienstleistungen an EU-Firmen) | AR |
| Gutschriften (Rückgabe, Defekt-Zuschlag) | GU |
| Guthabenbewegungen | ST |
| Eingangsrechnungen der Distributoren, Spesen, Entsorgung | ER |
| Zahlungsanbieter: Zahlungen, Gebühren, Auszahlungen (je Anbieter ein Verrechnungskonto) | ST/ER |

## Abstimmung mit KMB (vor dem ersten Export)

| Punkt | Inhalt |
|---|---|
| Importmodell | Spaltennamen, Kodierung (Windows-1252 oder UTF-8), Soll/Haben-Konvention, Textlänge |
| Kontenplan | Erlöse 20 %, ig Lieferung, Reverse Charge, Wareneinsatz, Zahlungsanbieter, Kundenguthaben, Kulanz, Entsorgung |
| Steuercodes | Inland, ig Lieferung, Reverse Charge, Vorsteuer |
| Buchungssymbole | AR, GU, ER, ST oder die Kürzel von KMB |
| Personenkonten | Nummernkreise, Import PK variabel oder Makro |
| Mandantenarchiv | angelegt, Standardperson für Belege ohne Personenkonto |
| Übergabeweg | Brücke, BMD Com oder SFTP |
| Defekt-Zuschlag | Buchung und Umsatzsteuer (O-07) |
| Papieroriginale | Vernichtung nach Scan zulässig? (O-05) |

Ein fehlerfreier Testimport eines Probemonats ist Voraussetzung für Start 1.

## Zusammenfassende Meldung und E-Rechnung

Für jede steuerfreie innergemeinschaftliche Lieferung liefert ppc-core je Meldezeitraum UID und Betrag. Die Rechnung trägt den Vermerk „steuerfreie innergemeinschaftliche Lieferung“ und die UIDs beider Seiten.

Ab 1.7.2030 sind Rechnungen an Unternehmer in anderen Mitgliedstaaten strukturierte E-Rechnungen nach EN 16931 mit Meldung an die Finanzverwaltung (ViDA, RL 2025/516). Das Rechnungsmodell in ppc-core enthält deshalb schon jetzt alle EN-16931-Felder und kann UBL erzeugen. ebInterface bzw. Peppol für öffentliche Auftraggeber ist damit ebenfalls möglich.
