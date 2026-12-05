# 10 Rückgaben, Gutschriften und Kundenguthaben

## Regeln

| Fall | Ablauf | Gutschrift |
|---|---|---|
| Rückgabe ohne Angabe von Gründen | kostenlose Abholung | Verkaufspreis |
| Rückgabe wegen Defekt | kostenlose Abholung | Verkaufspreis + 10 % |
| Abholkosten höher als Einkaufswert | keine Abholung, Entsorgung (siehe unten) | wie oben |
| Rücktritt eines Privatkunden nach FAGG | wie oben, gesetzliche Fristen | Verkaufspreis inkl. ursprünglicher Lieferkosten |

## Rechtliche Leitplanken

1. **Widerrufsbutton:** Ab 1.10.2026 bietet das Kundenkonto eine Online-Rücktrittsfunktion (§ 13a FAGG). Sie bestätigt den Eingang sofort mit Datum und Uhrzeit auf einem dauerhaften Datenträger (Mail mit PDF) und erzeugt RUECKTRITT_ERKLAERT. Rücktritte per Mail, Telefon oder Formular werden genauso erfasst.
2. **Erstattung:** Spätestens 14 Tage nach Eingang des Rücktritts, mit demselben Zahlungsmittel, einschließlich der ursprünglichen Lieferkosten (§ 14 FAGG). Ein Guthaben entsteht nur auf ausdrückliche Wahl des Kunden. Die Wahl wird mit Zeitpunkt gespeichert.
3. **Gewährleistung:** Die Defekt-Gutschrift mit 10 % ist ein freiwilliges Angebot. Die gesetzlichen Rechte bleiben unberührt:
   - Verbesserung, Austausch, Preisminderung, Auflösung
   - ab 1.10.2026 verlängert eine Verbesserung die Gewährleistung einmal um ein Jahr (§ 10 Abs 2a VGG)
4. **Ausnahmen vom Rücktritt:** Bei nach Kundenspezifikation angefertigter Ware (z. B. individuell konfigurierter Server) kann § 18 FAGG greifen. Der Shop weist darauf vor der Bestellung hin, wenn die Prüfung das bestätigt (O-19).
5. **Guthaben:** verfällt nicht, ist jederzeit kostenlos auszahlbar, nie bar.

## Ablauf Rückgabe

1. Kunde meldet im Konto, per MCP oder über den Support an. Erfasst werden Grund, Zustand und Fotos (optional).
2. ppc-core berechnet die Abholkosten (Tour oder Paketdienst) und vergleicht sie mit dem Einkaufswert der Einheit aus dem Journal:
   - **Abholung:** Termin in einer Tour oder Paketabholung; RUECKNAHME in der Zustell-App mit Zustandsfotos.
   - **Keine Abholung:** Entsorgungsablauf.
3. Gutschrift über GUTSCHRIFT_ERSTELLT mit eigener Nummer. Die Anteile Verkaufspreis und Defekt-Zuschlag werden getrennt ausgewiesen.
4. Auszahlung auf das ursprüngliche Zahlungsmittel oder Guthaben nach Wahl, bei Rücktritt nach den Regeln oben.

## Entsorgung ohne Abholung

1. Privatkunden geben Elektrogeräte kostenlos bei einer öffentlichen Sammelstelle ab und bestätigen das im Konto. Alternativ nimmt PPC die Ware bei der nächsten Tour in der Nähe mit.
2. Der Kunde wird aufgefordert, Daten vorher zu löschen. Bei Mitnahme durch PPC wird die Datenlöschung dokumentiert.
3. ENTSORGUNG im Journal mit Weg und Nachweis. Der genaue Ablauf ist offen (O-06).

## Rücknahme von Altgeräten und Batterien

Als Versandhändler nimmt PPC Elektroaltgeräte und Altbatterien zurück und informiert darüber im Warenkorb (EAG-VO, Batterienverordnung). Die Rücknahme erfolgt bei der Zustellung über die Zustell-App. Ob PPC zusätzlich die ARGE Elektroaltgeräte Versandhandel nutzt, wird mit der WKO geklärt (O-23).

## Kundenguthaben

Das Guthaben ist eine Verbindlichkeit gegenüber dem Kunden. Es ändert sich nur über die Ereignisse GUTHABEN_ZUGANG, GUTHABEN_VERWENDUNG und GUTHABEN_AUSZAHLUNG. Im Konto sieht der Kunde Saldo und Bewegungen. In der Kasse ist „Kundenguthaben“ eine eigene Zahlart, auch in Kombination mit einer zweiten Zahlart für den Rest.

## Buchung

Gutschriften haben eigene, fortlaufende Nummern. Wie der 10-%-Zuschlag verbucht und steuerlich behandelt wird, legt KMB fest (O-07).
