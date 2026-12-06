# 10 Rückgaben, Gutschriften, Guthaben und Entsorgung

## Regeln

| Fall | Ablauf | Gutschrift |
|---|---|---|
| Rückgabe ohne Angabe von Gründen | kostenlose Abholung | Verkaufspreis |
| Rückgabe wegen Defekt | kostenlose Abholung | Verkaufspreis + 10 % |
| Abholkosten höher als Einkaufswert | keine Abholung, Entsorgung (siehe unten) | wie oben |
| Rücktritt eines Privatkunden nach FAGG | wie oben, gesetzliche Fristen | Verkaufspreis inkl. ursprünglicher Lieferkosten |
| Rücktritt bei Abo oder Hosting (Privat) | siehe [19](19-abos-hosting.md) | anteilig |

## Rechtliche Leitplanken

1. **Widerrufsbutton:** Ab 1.10.2026 (Verträge ab diesem Tag) gibt es auf jeder Seite im Fuß die Schaltfläche **„Vertrag widerrufen“**. Sie ist **ohne Anmeldung** erreichbar. Das Formular fragt Name, Bestell- oder Vertragsnummer und E-Mail ab und wird mit **„Widerruf bestätigen“** abgeschickt. Die Eingangsbestätigung geht sofort per Mail mit PDF hinaus (§ 13a FAGG). RUECKTRITT_ERKLAERT. Rücktritte per Mail, Telefon oder Brief werden genauso erfasst.
2. **Erstattung:** Spätestens 14 Tage nach Eingang, mit demselben Zahlungsmittel, einschließlich der ursprünglichen Lieferkosten (§ 14 FAGG). Der Betrag wird dem **Kundenguthaben** gutgeschrieben und normalerweise sofort aufs Bankkonto zurücküberwiesen; nie über mPAY24 oder Stripe. Wer mit Karte, Wallet oder eps gezahlt hat, stimmt dem ausdrücklich zu (Ablauf in [08](08-zahlung.md)).
3. **Gewährleistung:** Die Defekt-Gutschrift mit 10 % ist freiwillig. Die gesetzlichen Rechte bleiben unberührt; ab 1.10.2026 verlängert eine Verbesserung die Gewährleistung einmal um ein Jahr (§ 10 Abs 2a VGG).
4. **Ausnahmen vom Rücktritt:** individuell konfigurierte Server ggf. nach § 18 FAGG, nur mit Hinweis vor der Bestellung (O-19).
5. **Guthaben:** verfällt nicht, nie bar, jederzeit kostenlos auszahlbar.

## Ablauf Rückgabe

1. Kunde meldet im Konto oder über den Support an. Erfasst werden Grund, Zustand und Fotos (optional).
2. ppc-core berechnet die Abholkosten und vergleicht sie mit dem Einkaufswert der Einheit aus dem Journal:
   - **Abholung:** Termin in einer Tour oder Paketabholung; RUECKNAHME in der Zustell-App mit Zustandsfotos.
   - **Keine Abholung:** Entsorgungsablauf.
3. Gutschrift über GUTSCHRIFT_ERSTELLT mit eigener Nummer; Verkaufspreis und Defekt-Zuschlag getrennt ausgewiesen.
4. Gutschrift ins Kundenguthaben (GUTHABEN_ZUGANG), danach normalerweise Rücküberweisung aufs Bankkonto (GUTHABEN_AUSZAHLUNG); auf Wunsch bleibt es für den nächsten Kauf stehen.
5. Die zurückgenommene Einheit wird geprüft: wieder verkaufbar (als „geprüfte Rückläufer“ mit Hinweis), Reklamation beim Lieferanten oder Entsorgung.

## Reklamation beim Lieferanten (RMA)

| Schritt | Umsetzung |
|---|---|
| Anlass | Defekt beim Kunden, beim Wareneingang oder bei der Prüfung einer Rücknahme |
| Anmeldung | RMA-Nummer beim Distributor (Portal, Mail oder Schnittstelle), in der Admin-App erfasst |
| Versand | Packstück mit Seriennummer; RUECKSENDUNG_LIEFERANT |
| Ergebnis | Gutschrift (LIEFERANTENGUTSCHRIFT), Tausch (neue Seriennummer, alte bleibt im Journal verknüpft) oder Ablehnung |
| Fristen | Erinnerung in der Admin-App, wenn der Lieferant nicht reagiert |
| Ertrag | Kosten und Gutschriften der Reklamation fließen in den Ertrag je Einheit |

## Datenlöschung und Entsorgung als Leistung

| Leistung | Preis | Nachweis |
|---|---|---|
| Rücknahme und Entsorgung von Elektroaltgeräten und Batterien | kostenlos | Rücknahmeschein; ENTSORGUNG |
| Datenlöschung bei Geräten (Smartphones, Tablets, Datenträger, Peripherie mit Speicher) | kostenlos | Löschprotokoll je Seriennummer (Verfahren, Datum, Person) als PDF/A; DATENLOESCHUNG |
| Datenlöschung bei PCs, Notebooks, Servern, NAS | nach Aufwand (Stundensatz, O-35) | wie oben |
| Physische Vernichtung von Datenträgern auf Wunsch | nach Aufwand | Foto und Protokoll |

Die Rücknahme erfolgt bei Zustellung, bei Abholung in Pilgersdorf oder in einer eigenen Tour. Verfahren der Löschung: Herstellerfunktionen (Secure Erase, Crypto Erase) bzw. Überschreiben nach anerkanntem Standard (O-35).

## Entsorgung ohne Abholung

1. Privatkunden geben Elektrogeräte kostenlos bei einer öffentlichen Sammelstelle ab und bestätigen das im Konto, oder PPC nimmt die Ware bei der nächsten Tour mit.
2. Der Kunde wird aufgefordert, Daten vorher zu löschen; bei Mitnahme durch PPC gilt die Datenlöschung oben.
3. ENTSORGUNG im Journal mit Weg und Nachweis (O-06).

## Rücknahme von Altgeräten und Batterien

Als Versandhändler nimmt PPC Elektroaltgeräte und Altbatterien zurück und informiert darüber im Warenkorb und auf jeder Produktseite (EAG-VO, Batterienverordnung). Ob PPC die ARGE Elektroaltgeräte Versandhandel nutzt, wird mit der WKO geklärt (O-23).

## Kundenguthaben

Das Guthaben ist eine Verbindlichkeit gegenüber dem Kunden. Es ändert sich nur über GUTHABEN_ZUGANG, GUTHABEN_VERWENDUNG und GUTHABEN_AUSZAHLUNG. Im Konto sieht der Kunde Saldo und Bewegungen. Standard ist die Rücküberweisung aufs Bankkonto; in der Kasse kann es als Zahlart verwendet werden, auch kombiniert mit einer zweiten.

## Buchung

Gutschriften haben eigene, fortlaufende Nummern. Wie der 10-%-Zuschlag verbucht wird, legt die Steuerberatung fest (O-07).
