# 10 Rückgaben, Gutschriften, Guthaben und Entsorgung

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (A-18 bis A-20, A-31).

> **Verbindlich (seit 1.0.5):** Erstattung bevorzugt per Überweisung, wenn vereinbart; sonst über den ursprünglichen Zahlungsanbieter. Guthaben nie Voraussetzung. Teilrückgaben rechnen Rabatte anteilig zurück ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 1 und 3).

## Regeln

| Fall | Ablauf | Gutschrift |
|---|---|---|
| Rückgabe ohne Angabe von Gründen | kostenlose Abholung | Verkaufspreis |
| Rückgabe wegen Defekt | kostenlose Abholung | Verkaufspreis + 10 % vom Bruttopreis (inkl. USt, die USt trägt PPC; O-07) |
| Abholkosten höher als Einkaufswert | keine Abholung, Entsorgung (siehe unten) | wie oben |
| Rücktritt eines Privatkunden nach FAGG | wie oben, gesetzliche Fristen | Verkaufspreis und Lieferkosten nach § 14 FAGG |
| Rücktritt bei Abo oder Hosting (Privat) | siehe [19](19-abos-hosting.md) | anteilig |

## Rechtliche Leitplanken

1. **Widerrufsbutton:** Ab 1.10.2026 (Verträge ab diesem Tag) gibt es auf jeder Seite im Fuß die Schaltfläche **„Vertrag widerrufen“**. Sie ist **ohne Anmeldung** erreichbar. Das Formular fragt ausschließlich Name, Bestell- oder Vertragsnummer und E-Mail ab, akzeptiert keine IBAN und ändert keinen Erstattungsweg und wird mit **„Widerruf bestätigen“** abgeschickt. Die Eingangsbestätigung geht sofort per Mail mit PDF hinaus (§ 13a FAGG). RUECKTRITT_ERKLAERT. Rücktritte per Mail, Telefon oder Brief werden genauso erfasst.
2. **Erstattung bei Verbraucherrücktritt:** Unverzüglich, spätestens binnen 14 Tagen ab Eingang, grundsätzlich mit demselben Zahlungsmittel. Nur ausdrücklich vereinbarte kostenfreie Alternative, kein Pflichtguthaben. Beim vollständigen Rücktritt Kosten der günstigsten angebotenen Standardlieferung einbeziehen. Bei Waren zulässiges Zurückbehalten bis Rückerhalt oder Versandnachweis prüfen, sofern PPC die Abholung nicht angeboten hat (§ 14 FAGG).
3. **Gewährleistung:** Die Defekt-Gutschrift mit 10 % ist freiwillig. Die gesetzlichen Rechte bleiben unberührt; ab 1.10.2026 verlängert eine Verbesserung die Gewährleistung einmal um ein Jahr (§ 10 Abs 2a VGG).
4. **Pakete** (Laptop-, Arbeitsplatz-, NAS-, Server-Pakete) gibt es **nur für Firmen** (O-19, 6.12.2026); für Firmen gilt kein gesetzliches Rücktrittsrecht. Privatkunden sehen Pakete nicht als bestellbar.
5. **Guthaben:** verfällt nicht, nie bar, jederzeit kostenlos auszahlbar.

## Ablauf Rückgabe

1. Kunde meldet im Konto oder über den Support an. Erfasst werden Grund, Zustand und Fotos (optional).
2. ppc-core berechnet die Abholkosten und vergleicht sie mit dem Einkaufswert der Einheit aus dem Journal:
   - **Abholung:** Termin in einer Tour oder Paketabholung; RUECKNAHME in der Zustellseite mit Zustandsfotos.
   - **Keine Abholung:** Entsorgungsablauf.
3. Gutschrift über GUTSCHRIFT_ERSTELLT mit eigener Nummer; Verkaufspreis und Defekt-Zuschlag getrennt ausgewiesen.
4. Bei gesetzlichem Rücktritt gilt unmittelbar die Erstattungsregel oben. Bei freiwilliger Gutschrift ins Kundenguthaben (GUTHABEN_ZUGANG), danach normalerweise Rücküberweisung aufs Bankkonto (GUTHABEN_AUSZAHLUNG); auf Wunsch bleibt es für den nächsten Kauf stehen.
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
| Datenlöschung bei PCs, Notebooks, Servern, NAS und einzelnen Datenträgern | **105 € netto je Datenträger** (Datenlöschungspauschale) | wie oben |
| Physische Vernichtung von Datenträgern auf Wunsch | nach Aufwand (105 € netto je Stunde) | Foto und Protokoll |
| Entsorgung tragbarer Großgeräte ab 10 kg | **50 € netto** (Entsorgungspauschale); leichtere Geräte und Batterien kostenlos | Rücknahmeschein |
| PC-Support | **105 € netto je Stunde**; weitere Leistungen nach Vereinbarung | Leistungsnachweis aus der Zeiterfassung |

Alle Sätze sind **netto zuzüglich USt** (Vorgabe 6.12.2026). Privatkunden sehen im Shop den Bruttopreis (126 € bzw. 60 €).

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

Gutschriften haben eigene, fortlaufende Nummern. **Defekt-Zuschlag (O-07, 6.12.2026):** 10 % vom Bruttoverkaufspreis, als Betrag einschließlich USt ausgezahlt; die USt trägt PPC, der Kunde bekommt den vollen Betrag. Auf der Gutschrift steht der Zuschlag getrennt vom Verkaufspreis. Das Erlös- bzw. Aufwandskonto legt die Steuerberatung fest (V-01).

Co-Autor: OpenAI Codex
