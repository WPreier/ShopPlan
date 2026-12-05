# 08 Zahlung

## Grundsätze

1. Firmen und Direktkunden zahlen auf Rechnung (nach Freigabe) mit Skonto bei Sofortzahlung. Privatkunden zahlen online vor der Lieferung.
2. Kein Bargeld, kein PayPal.
3. Je Zahlungsart sind nur **Rabatte** erlaubt, keine Aufschläge (§ 56 Abs 3 ZaDiG 2018).
4. Kartendaten berühren PPC nie: Stripe und Mollie zeigen ihre eigene, gehostete Zahlungsseite.
5. Alle Anbieter hängen an einem **Zahlungsadapter** in ppc-core. Ein Anbieter lässt sich je Zahlart umschalten, ohne die Kasse zu ändern.

## Zahlarten

| Zahlart | Anbieter | Für | Kosten (Listenpreise, Stand Dezember 2026, vor Vertrag prüfen) |
|---|---|---|---|
| Überweisung per **EPC-QR-Code** (auch als Echtzeitüberweisung) | eigene Bank | Rechnung und Vorkasse | nur Kontoführung; Echtzeitüberweisungen dürfen nicht mehr kosten als normale (VO 2024/886) |
| Karte, Apple Pay, Google Pay | **Stripe** | Privat und Firma | Standard-EWR-Karten 1,5 % + 0,25 €; Premium- und Firmenkarten, Nicht-EWR teurer |
| eps-Überweisung | Stripe oder Mollie | Privat | laut Drittquellen um 1,5–1,6 % + 0,25 €; Angebot einholen |
| Karte, eps, SEPA-Lastschrift | **Mollie** | Privat und Firma; SEPA-Lastschrift für Software-Abos | EWR-Verbraucherkarten 1,80 % + 0,25 €, Firmenkarten 2,90 % + 0,25 € |
| Kundenguthaben | intern | alle | keine |
| Wero | über Stripe/Mollie oder Bank, sobald in Österreich verfügbar | Privat | offen; österreichische Banken treten 2026 der EPI bei |

### Rechenbeispiel

| Warenkorb | EPC-QR | Stripe Karte (EWR Standard) | Mollie Karte (EWR Verbraucher) |
|---|---|---|---|
| 100 € | ≈ 0 € | 1,75 € | 2,05 € |
| 829,90 € (Mini-PC) | ≈ 0 € | 12,70 € | 15,19 € |
| 2.500 € (Server) | ≈ 0 € | 37,75 € | 45,25 € |

Bei IT-Hardware mit hohen Warenkörben sind prozentuale Gebühren der größte Kostenblock. Daher:
- **EPC-QR-Überweisung** steht in der Kasse an erster Stelle. Sie darf mit einem **Rabatt** belohnt werden, etwa 1 %. Bei 829,90 € kostet dieser Rabatt 8,30 €, die Kartenzahlung über Stripe 12,70 €.
- Karten und eps bleiben als bequeme Alternative.
- Die Gebühren je Zahlart fließen in die Zahlungskostenpauschale der Kalkulation ([07](07-import-preis.md)) und als ZAHLUNGSGEBUEHR je Verkauf ins Journal.

### Österreichische Anbieter

Geprüft wurden Anbieter, die in Österreich sitzen oder dort verbreitet sind, mit Blick auf kleine Umsätze und niedrige Kosten:

| Anbieter | Art | Einschätzung |
|---|---|---|
| eps (alle österreichischen Banken, betrieben über PSA Payment Services Austria) | Online-Überweisung | wichtigste lokale Zahlart, ohne Chargeback-Risiko; Anbindung nur über einen Zahlungsdienstleister (Stripe, Mollie, hobex, mPAY24 u. a.) |
| hobex (Salzburg) | Komplettanbieter Online und Terminal | Online-Starter laut Bankaktion 2024: 1,99 % Flat, 69 € Einrichtung, Wallee-Lizenz 60 €/Jahr; für hohe Warenkörbe teurer als Stripe; Angebot einholen |
| mPAY24 (Wien) | Zahlungsplattform | Abrechnung nach Transaktionen statt prozentual, für hohe Warenkörbe interessant; Preise auf Anfrage |
| DIMOCO Payment Services (Wien) | von der FMA lizenzierter Zahlungsdienstleister | Preise auf Anfrage |
| Bluecode (Wien) | Mobile Payment | vor allem Kassa; für den Webshop derzeit nachrangig |
| cashpresso | Ratenkauf | nicht nötig (Firmen auf Rechnung, Privat online) |
| Wero über PSA | Konto-zu-Konto-Zahlung | beobachten; Erste Bank und Raiffeisen sind 2026 der EPI beigetreten |

**Empfehlung:**
1. **Start:** EPC-QR-Überweisung mit Rabatt, Stripe für Karten, Wallets und eps, Mollie als zweiter Anbieter für SEPA-Lastschrift bei Software-Abos und als Ausfallreserve.
2. **Angebote einholen** bei mPAY24 und hobex (O-22). Ein Pauschalbetrag je Transaktion ist bei IT-Warenkörben deutlich günstiger als ein Prozentsatz. Der Adapter macht einen späteren Wechsel einfach.
3. **Wero** aufnehmen, sobald es österreichische Banken anbieten.

## Ablauf Online-Zahlung

1. Die Kasse legt über den Adapter eine Zahlung an. Stripe nutzt eine Checkout Session bzw. einen Payment Intent, Mollie einen Payment. Der Kunde wird auf die gehostete Seite geleitet.
2. Der Anbieter meldet per Webhook an `ppc-payhook`:
   - Stripe-Webhooks tragen eine Signatur, die geprüft wird.
   - Mollie-Webhooks enthalten nur die Zahlungs-ID.
3. In beiden Fällen fragt ppc-core den Status selbst beim Anbieter ab, bevor ZAHLUNG_EINGEGANGEN entsteht. Doppelte Webhooks verhindert der Idempotenz-Schlüssel.
4. Erstattungen bei Rücktritt laufen über die Refund-API auf das ursprüngliche Zahlungsmittel (§ 14 FAGG).
5. Abrechnungen (Payouts, Gebühren) liest ppc-core täglich. Jeder Anbieter ist in der Buchhaltung ein eigenes Verrechnungskonto ([12](12-buchfuehrung-bmd.md)).

## Ablauf Überweisung (Rechnung und Vorkasse)

1. Rechnung und Kasse zeigen einen EPC-QR-Code („GiroCode“) mit IBAN, Betrag und Verwendungszweck. Der Verwendungszweck ist die Rechnungsnummer mit Prüfziffer.
2. Zahlungseingänge kommen als camt.053 (Tagesauszug) bzw. camt.054 (Einzelavis) von der Bank. Der Weg ist offen (O-14): EBICS, Download im Online-Banking oder Weiterleitung.
3. ppc-core gleicht über die Referenz ab:
   - Ist die Skontofrist eingehalten, wird der Skonto akzeptiert.
   - Sonst bleibt eine Restforderung offen.
4. Bei Vorkasse gibt der Zahlungseingang die Lieferung frei.

## Sicherheit

1. API-Schlüssel nur in systemd-Credentials auf der App-VM, mit eingeschränkten Rechten (Restricted Keys bei Stripe).
2. Webhook-Endpunkte nur über sedat; Rate-Limit; Signaturprüfung bei Stripe; Statusabfrage bei beiden.
3. Getrennte Konten bzw. Testmodus für Staging. Produktionsschlüssel kommen nie nach Staging.
