# 08 Zahlung und Forderungen

## Grundsätze

1. Firmen und Direktkunden zahlen nach Freigabe auf Rechnung, per SEPA-Lastschrift oder online. Privatkunden zahlen vor der Lieferung.
2. Kein Bargeld, kein PayPal.
3. Je Zahlart sind nur **Rabatte** erlaubt, keine Aufschläge (§ 56 Abs 3 ZaDiG 2018).
4. Kartendaten berühren PPC nie: Stripe zeigt seine gehostete Zahlungsseite.
5. Alle Zahlarten hängen an einem **Zahlungsadapter** in ppc-core. Anbieter lassen sich je Zahlart umschalten.

## Zahlarten

| Zahlart | Weg | Für | Kosten (Listenpreise, vor Vertrag prüfen) |
|---|---|---|---|
| **Überweisung mit EPC-QR-Code** (auch Echtzeit) | eigenes Konto, Abgleich über EBICS | Rechnung, Vorkasse | nur Kontoführung |
| **SEPA-Lastschrift** mit Mandat (CORE für Privat, B2B für Firmen) | direkt über EBICS (pain.008) | Abos, Hosting, freigegebene Firmen, auf Wunsch Einzelkäufe | Bankspesen je Einzug laut Sparkasse (O-14) |
| **SEPA-Überweisung durch den Kunden** („Direktzahlung“) | wie EPC-QR, ohne QR | alle | wie oben |
| Karte, Apple Pay, Google Pay, eps | **Stripe** | Privat und Firma | Standard-EWR-Karten 1,5 % + 0,25 €; eps laut Angebot |
| Kundenguthaben | intern | alle | keine |
| auf Rechnung | Überweisung oder Lastschrift | freigegebene Firmen und Direktkunden | – |
| Wero | sobald österreichische Banken es anbieten | Privat | offen |

Mollie bleibt im Adapter als mögliche Reserve, wird zum Start aber nicht angebunden. Angebote von mPAY24 und hobex (O-22) bleiben ein Vergleichspunkt.

## Rabatte je Zahlart

| Eigenschaft | Regel |
|---|---|
| Ebenen | Standard je Zahlart, abweichend je Artikelgruppe, je Artikel und je Kunde; spezifischere Ebene gewinnt |
| Form | Prozent oder Betrag, mit Höchstbetrag |
| Anzeige | **überall**: Produktseite („mit Überweisung 8,30 € günstiger“), Paketseite, Warenkorb, Kasse, Angebot, Rechnung (Skonto) |
| Rechnung | Skonto bei Zahlung binnen Frist ist ein Rabatt der Zahlart Überweisung |
| Journal | jeder Rabatt einzeln im Ereignis VERKAUF |
| Kalkulation | Mindestmarge gilt vor dem Zahlart-Rabatt; die Zahlungskostenpauschale berücksichtigt den Mix |

## Ablauf Stripe

1. Die Kasse legt über den Adapter eine Checkout Session an, der Kunde zahlt auf der Seite von Stripe.
2. Stripe meldet per Webhook an `ppc-payhook` (Signatur geprüft).
3. ppc-core fragt den Status bei Stripe nach, bevor ZAHLUNG_EINGEGANGEN entsteht. Doppelte Webhooks verhindert der Idempotenz-Schlüssel.
4. Erstattungen bei Rücktritt über die Refund-API auf das ursprüngliche Zahlungsmittel (§ 14 FAGG).
5. Auszahlungen und Gebühren liest ppc-core täglich. Stripe ist ein eigenes Verrechnungskonto in der Buchhaltung.

## SEPA über EBICS

`ppc-bank` spricht EBICS 3.0 mit der Sparkasse (weitere Banken später). Die EBICS-Schlüssel sind Bankschlüssel und keine eigene PKI. Sie liegen auf der App-VM als verschlüsselte Datei, die Freischaltung erfolgt einmalig über den INI-Brief der Bank (V-04).

| Aufgabe | Nachricht | Takt |
|---|---|---|
| Kontoauszug, Zahlungseingänge | camt.053 (Tag), camt.054 (Einzelavis) | mehrmals täglich |
| Lastschriften einreichen | pain.008 | täglich, mit Vorlauf laut Fälligkeit |
| Erstattungen, Guthaben-Auszahlungen, Lieferantenzahlungen (optional) | pain.001 | täglich; Freigabe in der Admin-App mit Passkey |
| Rücklastschriften | camt.054 bzw. pain.002 | mehrmals täglich |

**Mandate:**
- Gläubiger-Identifikationsnummer von PPC (bei der OeNB beantragen, V-13).
- Mandat online im Konto (CORE) mit Mandatsreferenz, Datum, IBAN, Name; MANDAT_ERTEILT. B2B-Mandate muss der Kunde zusätzlich seiner Bank bestätigen.
- Vorabinformation (Pre-Notification) mit Betrag und Datum per Mail, Frist laut AGB (z. B. 2 Tage statt 14).
- Widerruf jederzeit im Konto; MANDAT_WIDERRUFEN.

## Ablauf Überweisung

1. Rechnung und Kasse zeigen einen EPC-QR-Code mit IBAN, Betrag und Verwendungszweck (Rechnungsnummer mit Prüfziffer).
2. ppc-core gleicht camt-Eingänge über die Referenz ab, sonst über Betrag und Name als Vorschlag.
3. Skonto wird akzeptiert, wenn die Frist eingehalten ist, sonst bleibt eine Restforderung.
4. Bei Vorkasse gibt der Zahlungseingang die Lieferung frei.

## Mahnwesen

| Stufe | Zeitpunkt (Vorschlag) | Inhalt | Kosten |
|---|---|---|---|
| Zahlungserinnerung | 3 Tage nach Fälligkeit | freundlich, EPC-QR | keine |
| 1. Mahnung | 14 Tage nach Fälligkeit | Frist 7 Tage | Firmen: 40 € Pauschale (§ 458 UGB) |
| 2. Mahnung mit Sperrankündigung | 28 Tage nach Fälligkeit | Hinweis auf Sperre und Leistungssperre | Verzugszinsen |
| Sperre | 35 Tage nach Fälligkeit | siehe unten | – |
| Übergabe an Inkasso oder Anwalt | Entscheidung in der Admin-App | – | – |

Verzugszinsen: Firmen 9,2 %-Punkte über dem Basiszinssatz (§ 456 UGB), Privat 4 % (§ 1000 ABGB). Alle Fristen sind Einstellungen. Jede Mahnung ist ein Beleg (PDF/A) und erzeugt MAHNUNG_ERSTELLT.

## Kundensperre bei Nichtzahlung

| Sperre | Wirkung |
|---|---|
| Rechnungskauf gesperrt | neue Bestellungen nur gegen Vorkasse oder Karte |
| Bestellsperre | keine neuen Bestellungen; Konto, Belege und Widerruf bleiben erreichbar |
| Leistungssperre (Abo, Hosting) | Dienst wird nach Vorankündigung (Frist laut Vertrag, z. B. 7 Tage) gesperrt; Daten bleiben erhalten; Colocation: Zugang und Netz gesperrt, Strom bleibt ([19](19-abos-hosting.md)) |

Sperren setzt ppc-core automatisch nach Regel oder PPC manuell; jede Sperre und Entsperrung ist ein Journal-Ereignis mit Grund. Nach Zahlungseingang wird automatisch entsperrt.

## Rückbuchungen

| Fall | Ablauf |
|---|---|
| Rücklastschrift (SEPA) | Rechnung wieder offen, Bankspesen als Forderung (bei Verschulden), Mail an Kunden, Mandat wird nach zwei Rücklastschriften gesperrt; RUECKLASTSCHRIFT |
| Karten-Rückbuchung (Stripe Dispute) | Belege (Bestellung, Übergabenachweis, Mails) aus dem Journal automatisch zusammenstellen und in der Admin-App einreichen; Frist überwachen; RUECKBUCHUNG_KARTE |

## Erstattungen und Auszahlungen

- Rücktritt: binnen 14 Tagen auf das ursprüngliche Zahlungsmittel (Stripe-Refund oder SEPA-Überweisung über pain.001).
- Guthaben-Auszahlung: SEPA-Überweisung, Freigabe mit Passkey in der Admin-App.

## Sicherheit

1. Stripe-Schlüssel (Restricted Keys) und EBICS-Schlüssel nur auf der App-VM als systemd-Credentials bzw. verschlüsselte Dateien.
2. Webhook-Eingang nur über `ppc-payhook`; Signatur- und Statusprüfung.
3. Getrennte Testkonten (Stripe-Testmodus, EBICS-Testzugang bzw. Simulator) für Staging.
