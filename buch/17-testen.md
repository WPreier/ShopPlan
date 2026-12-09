# 17 Testen: Wie man Fehler findet, bevor Kunden sie finden

**Das Wichtigste in einem Satz:** PPC testet jeden Ablauf mit festgelegten Szenarien, auch gegen eine virtuelle Bank und einen virtuellen Paketdienst, bei denen man Fehler absichtlich einschalten und die Uhr vorstellen kann.

## Szenarien

Ein **Testszenario** beschreibt eine Situation und das erwartete Ergebnis, z. B. „Zwei Kollegen bestellen gleichzeitig gegen dasselbe Budget – genau einer ohne Freigabe, der zweite mit Firmenfreigabe“. Der Plan enthält Hunderte solcher Szenarien, geordnet nach Bereichen (Verkauf, Zahlung, Zustellung, Journal, Rückfälle …) und nach Wichtigkeit (A, B, C).

## Die virtuelle Bank und der virtuelle Paketdienst

Gegen eine echte Bank kann man schlecht testen, was passiert, wenn sie eine Datei ablehnt, eine Lastschrift platzt oder eine Nachricht doppelt kommt. Deshalb hat PPC im Projekt **ShopTest** zwei Simulatoren gebaut:

- die **virtuelle EBICS-Bank**: Sie spricht wie eine echte Bank (Kontoauszüge, Lastschriften, Überweisungen, Fehlercodes wie im Standard [T-17], [T-18]);
- den **virtuellen Paketdienst**: Anmeldung, Sendungen, Etiketten, Statusmeldungen, Störungen, Retouren, Abrechnung.

Beide haben eine **Steuer-Schnittstelle**: Ein Test kann sagen „jetzt Störung“ oder „stell die Uhr 4 Werktage vor“. So prüft man in Sekunden, ob eine Vorkasse nach 3 Werktagen wirklich erlischt. Am 8.12.2026 liefen 42 automatische Tests fehlerfrei.

## Teststufen

1. **Simulation** (ShopTest),
2. **Testumgebung des Partners** (z. B. Stripe-Testmodus),
3. **kontrollierte Abnahme** mit echtem Geld in kleinen Beträgen.

Vor jedem Start und vor großen Änderungen gibt es einen **Gesamttest** des ganzen Shops.

## Merke

- Fehler werden absichtlich erzeugt, damit man sieht, ob der Shop richtig reagiert.
- Eine gesteuerte Uhr macht aus Tagen Sekunden.

## Zum Nachdenken

1. Welche Fehler einer Bank würdest du testen wollen?
2. Warum reicht es nicht, nur den Fall zu testen, in dem alles klappt?

**Genauer im Plan:** [Kap. 15](../docs/15-tests.md), [Kap. 26](../docs/26-gesamttest.md), [Kap. 31](../docs/31-schnittstellentests-risiko.md), [Szenarien](../tests/szenarien.md), [Neuheit N-06](../neuheiten/N-06-simulatoren-bank-paket.md).
