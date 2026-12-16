# 6 Bezahlen: Karte, Überweisung, Lastschrift, Guthaben, Mahnung

**Das Wichtigste in einem Satz:** PPC bietet mehrere Zahlarten, belohnt günstige Zahlarten mit Rabatt, berührt nie Kartendaten und prüft jede Zahlung beim Zahlungsanbieter nach.

## Die Zahlarten

| Zahlart | Wie es funktioniert | Wer |
|---|---|---|
| **Überweisung** mit QR-Code | Der Shop zeigt einen QR-Code (EPC-QR [T-19]). Die Banking-App liest ihn, alle Daten sind ausgefüllt. | alle |
| **SEPA-Lastschrift** | Der Kunde erlaubt PPC einmal, Geld von seinem Konto abzubuchen (Mandat). Vor jeder Abbuchung kommt eine Vorab-Info. | Abos, Firmen |
| **Auf Rechnung** | Firmen zahlen nach der Lieferung. | freigegebene Firmen |
| **Karte, eps, Apple Pay, Google Pay** | über den Zahlungsanbieter Stripe; der Kunde zahlt auf dessen Seite | alle |
| **Guthaben** | Geld, das PPC dem Kunden schuldet, z. B. nach einer Rückgabe | alle |

Bargeld gibt es nicht. PayPal, Klarna und Karte laufen über Stripe, anfangs bis 1.000 € brutto je Bestellung; Überweisung und Lastschrift ohne diese Grenze. Für Zahlarten darf PPC nur **Rabatte** geben, keine **Aufschläge** (§ 56 Abs 3 [AT-ZADIG]). Deshalb steht zum Beispiel auf der Produktseite: „mit Überweisung 8,30 € günstiger“.

## Warum PPC nie Kartendaten sieht

Bei Kartenzahlung leitet der Shop den Kunden auf die Seite von Stripe. Dort gibt er die Karte ein. PPC bekommt nur die Nachricht „bezahlt“ oder „nicht bezahlt“. Diese Nachricht (**Webhook**) ist digital unterschrieben. Und weil man Nachrichten aus dem Internet nie blind glauben soll, fragt PPC danach bei Stripe **noch einmal nach**.

## Was, wenn …?

| Situation | Was passiert |
|---|---|
| Kunde schließt die Zahlungsseite | Er kann erneut zahlen, die Zahlart wechseln oder die Bestellung zurückziehen. |
| Zahlungsseite bleibt offen | Sie läuft nach 30 Minuten ab (Stripe erlaubt 30 Minuten bis 24 Stunden [T-14]). Die Bestellung wartet 24 Stunden, mit einer Erinnerung nach 2 Stunden, dann erlischt sie. |
| Webhook kommt nie an | Ein Abgleich fragt alle 5 Minuten bei Stripe nach. |
| Webhook kommt doppelt | Die Datenbank kennt jede Nachrichtennummer nur einmal. |
| Vorkasse kommt nicht binnen 3 Werktagen | Das Geld landet im Guthaben. Der Kunde kann neu bestellen oder es zurückbekommen. |
| Zu viel überwiesen | Der Rest wird Guthaben. |
| Lastschrift platzt | Der Kunde wird informiert; nach zwei geplatzten Lastschriften wird nicht mehr abgebucht. |

## Mahnung und Sperre

Wer eine Rechnung nicht bezahlt, bekommt Post in festen Abständen: am **Tag 3** eine freundliche Erinnerung, am **Tag 14** die erste Mahnung, am **Tag 28** die zweite Mahnung mit Ankündigung der Sperre, am **Tag 35** die **Kundensperre**. Gesperrte Kunden können nicht mehr bestellen; bei Abos und Hosting wird die Leistung gesperrt, die **Daten bleiben** aber erhalten. Sobald gezahlt ist, endet die Sperre automatisch.

![Mahnung und Sperre](../diagramme/20_mahnung_sperre.png)

## Merke

- Zahlarten-Rabatte ja, Aufschläge nein.
- Kartendaten berühren PPC nie; jede Online-Zahlung wird beim Anbieter nachgeprüft.
- Zu viel oder zu spät gezahltes Geld wird Guthaben und kann jederzeit ausgezahlt werden.

## Zum Nachdenken

1. Warum ist es sicherer, eine Zahlung beim Anbieter nachzufragen, statt der Nachricht einfach zu glauben?
2. Warum bleiben die Daten bei einer Sperre erhalten?

**Genauer im Plan:** [Kap. 08](../docs/08-zahlung.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-09 bis A-12, A-21), Grafik [Zahlung](../diagramme/17_zahlung_online.png).
