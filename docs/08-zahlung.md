# 08 Zahlung und Forderungen

## Grundsätze

1. Firmen und Direktkunden zahlen nach Freigabe auf Rechnung, per SEPA-Lastschrift oder online. Privatkunden zahlen vor der Lieferung.
2. Kein Bargeld, kein PayPal, kein Kundenguthaben.
3. Je Zahlart sind nur **Rabatte** erlaubt, keine Aufschläge (§ 56 Abs 3 ZaDiG 2018).
4. Kartendaten berühren PPC nie: Stripe und mPAY24 zeigen ihre gehosteten Zahlungsseiten.
5. Alle Zahlarten hängen an einem **Zahlungsadapter** in ppc-core. Anbieter lassen sich je Zahlart umschalten.

## Zahlarten (Vorgabe 6.12.2026)

| Zahlart | Weg | Für | Kosten (Listenpreise, vor Vertrag prüfen) |
|---|---|---|---|
| **Direktüberweisung** mit EPC-QR-Code (auch Echtzeitüberweisung) | direkt auf das eigene Konto, Abgleich über EBICS | Vorkasse, Rechnung | nur Kontoführung |
| **SEPA-Lastschrift** mit Mandat (CORE für Privat, B2B für Firmen) | direkt über EBICS (pain.008), ohne Zahlungsdienstleister | Abos, Hosting, freigegebene Firmen, auf Wunsch Einzelkäufe | Bankspesen je Einzug laut Sparkasse (O-14) |
| auf Rechnung | Direktüberweisung oder Lastschrift | freigegebene Firmen und Direktkunden | – |
| Karte, Apple Pay, Google Pay | **Stripe** | Privat und Firma | Standard-EWR-Karten 1,5 % + 0,25 € |
| eps, Karte, Wero (sobald verfügbar) | **mPAY24** (Unzer Austria) | Privat und Firma | laut Angebot (O-22) |

Welche Zahlart über welchen Anbieter läuft, ist eine Einstellung im Zahlungsadapter. Vorschlag zum Start: Karten und Wallets über Stripe, **eps über mPAY24** (österreichisches Verfahren, österreichischer Anbieter), mPAY24 zusätzlich als Ausweichweg für Karten (O-48). Mollie, PayPal, Kauf auf Raten und ein **Kundenguthaben gibt es nicht**.

### mPAY24

- Anbieter: mPAY24 GmbH, heute Teil von Unzer (Dokumentation „Unzer Austria (mPAY24)“). Unterstützt laut Dokumentation Visa, Mastercard, Maestro, eps, Lastschrift, Wero und weitere Verfahren.
- Anbindung: Weiterleitung auf die mPAY24-Zahlungsseite (PayPage) als ganze Seite, kein iframe. Die Schnittstelle ist SOAP-basiert; ppc-core bekommt dafür einen eigenen kleinen Client in Rust (Aufwand in Woche 12 eingeplant).
- Bestätigung: Benachrichtigung an `ppc-payhook`, danach eigene Statusabfrage bei mPAY24, wie bei Stripe.
- Kartendaten berühren PPC auch hier nie.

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
4. Erstattungen laufen nicht über Stripe, sondern als Überweisung auf das Konto des Kunden (siehe unten). Die Refund-API bleibt nur für den gesetzlichen Ausnahmefall.
5. Auszahlungen und Gebühren liest ppc-core täglich. Stripe ist ein eigenes Verrechnungskonto in der Buchhaltung.

## SEPA über EBICS

`ppc-bank` spricht EBICS 3.0 mit der Sparkasse (weitere Banken später). Die EBICS-Schlüssel sind Bankschlüssel und keine eigene PKI. Sie liegen auf der App-VM als verschlüsselte Datei, die Freischaltung erfolgt einmalig über den INI-Brief der Bank (V-04).

| Aufgabe | Nachricht | Takt |
|---|---|---|
| Kontoauszug, Zahlungseingänge | camt.053 (Tag), camt.054 (Einzelavis) | mehrmals täglich |
| Lastschriften einreichen | pain.008 | täglich, mit Vorlauf laut Fälligkeit |
| Erstattungen und Gutschriften, Lieferantenzahlungen (optional) | pain.001 | täglich; Freigabe in der Admin-App mit Passkey |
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
| Karten-Rückbuchung (Stripe Dispute bzw. Chargeback über mPAY24) | Belege (Bestellung, Übergabenachweis, Mails) aus dem Journal automatisch zusammenstellen und in der Admin-App einreichen; Frist überwachen; RUECKBUCHUNG_KARTE |

## Erstattungen und Auszahlungen

**Vorgabe (6.12.2026): Gutschriften und Erstattungen gehen nur direkt auf das Bankkonto des Kunden** (SEPA-Überweisung über pain.001, Freigabe mit Passkey in der Admin-App). Es gibt kein Kundenguthaben und keine Erstattung über Stripe oder mPAY24.

| Fall | Umsetzung |
|---|---|
| Kunde hat per Überweisung oder Lastschrift gezahlt | Rückzahlung auf das Konto, von dem bzw. auf das gezahlt wurde; gleiches Zahlungsmittel, § 14 FAGG erfüllt |
| Firmenkunde, gleich welche Zahlart | Rückzahlung auf das im Konto hinterlegte Firmenkonto |
| **Privatkunde hat mit Karte, Wallet oder eps gezahlt** | § 14 Abs 1 FAGG verlangt dasselbe Zahlungsmittel, außer es wird **ausdrücklich etwas anderes vereinbart** und dem Kunden entstehen keine Kosten. Deshalb: Bei der Rücktrittserklärung bzw. beim Rückgabeantrag gibt der Kunde seine IBAN an und bestätigt ausdrücklich „Erstattung auf mein Bankkonto“. Die Zustimmung wird mit Zeitpunkt gespeichert (ERSTATTUNGSWEG_VEREINBART). Stimmt er nicht zu, muss PPC über den Zahlungsanbieter zurückzahlen; dieser Ausnahmeweg bleibt technisch vorhanden (O-49). |
| Frist | Rücktritt: spätestens 14 Tage nach Eingang der Erklärung (§ 14 FAGG); sonst laut AGB |
| IBAN-Prüfung | Name und IBAN werden vor der Auszahlung geprüft (Empfängerüberprüfung „Verification of Payee“ der Bank, sofern über EBICS verfügbar) |


## Sicherheit

1. Stripe-Schlüssel (Restricted Keys), mPAY24-Zugangsdaten und EBICS-Schlüssel nur auf der App-VM als systemd-Credentials bzw. verschlüsselte Dateien.
2. Webhook-Eingang nur über `ppc-payhook`; Signatur- und Statusprüfung.
3. Getrennte Testkonten (Stripe-Testmodus, mPAY24-Testsystem, EBICS-Testzugang bzw. Simulator) für Staging.
