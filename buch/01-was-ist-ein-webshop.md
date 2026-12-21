# 1 Was ist ein Webshop, und warum baut PPC einen eigenen?

**Das Wichtigste in einem Satz:** Ein Webshop ist ein Geschäft im Internet; PPC baut einen eigenen, weil er Firmenkunden, Gesetze und Sicherheit besser berücksichtigen soll als ein gemieteter.

## Ein Geschäft, das nie zusperrt

Ein Webshop ist ein Geschäft, das man mit dem Handy oder Computer besucht. Statt Regalen gibt es **Seiten**: eine Seite je Produkt mit Bildern, Beschreibung und Preis. Statt einer Kassa gibt es eine **Kasse** auf dem Bildschirm, und statt eines Verkäufers gibt es Programme, die rechnen, prüfen und Nachrichten schicken.

Hinter den Seiten arbeiten viele Teile zusammen. Man kann sie sich wie Abteilungen eines Betriebs vorstellen:

| Abteilung im echten Laden | Teil im Webshop | Name bei PPC |
|---|---|---|
| Eingangstür mit Türsteher | Eingang, der alle Besucher annimmt und verteilt | **sedat** |
| Schaufenster und Regale | Programm, das fertige Seiten und Bilder ausliefert | **seda** |
| Verkauf und Buchhaltung | „Gehirn“ mit allen Regeln | **ppc-core** |
| Aktenschrank | Datenbank | **PostgreSQL** |
| Kassabuch, das niemand radieren kann | Journal mit Siegeln | **Journal**, ppc-ledger, ppc-signer |
| Briefträger | Mail-Versand | **M-Con** |

## Warum nicht einfach einen fertigen Shop mieten?

Fertige Shops sind für viele Händler gut. PPC hat aber besondere Wünsche:

1. **Firmenkunden:** 90 von 100 Kunden sind Firmen. Dort bestellt oft eine Mitarbeiterin, aber der Chef muss zustimmen. Das soll der Shop können (Kapitel 5).
2. **Ehrlichkeit:** Wenn sich ein Preis ändert, während der Kunde einkauft, soll er das sehen und selbst entscheiden (Kapitel 4).
3. **Beweisbarkeit:** Auch in zehn Jahren soll man zeigen können, wer wann was gekauft hat, ohne dass jemand etwas nachträglich ändern konnte (Kapitel 10).
4. **Datenschutz:** Kundendaten bleiben im eigenen Rechenzentrum, auch die künstliche Intelligenz läuft dort (Kapitel 16).
5. **Hersteller-Pflichten:** PPC baut auch selbst Geräte zusammen und ist damit Hersteller. Neue EU-Gesetze verlangen dafür viel Dokumentation (Kapitel 14).

## Wie groß ist der Shop?

Klein, aber ernst gemeint. PPC plant mit bis zu **1.000 Artikeln** (je bis zu 10 Bildern und einer 3D-Ansicht), bis zu **100 Bestellungen am Tag** als Spitze und bis zu **100.000 € Umsatz im Jahr**. Die Preise kommen von **Distributoren** (Großhändlern) und können sich bis zu zehnmal am Tag ändern.

Die Adresse des Shops ist **ppcshop.at**.

## Merke

- Ein Webshop besteht aus vielen Programmen, die wie Abteilungen zusammenarbeiten.
- PPC baut einen eigenen Shop, weil Firmenkunden, Ehrlichkeit bei Preisen, Beweisbarkeit und Datenschutz besonders wichtig sind.

## Zum Nachdenken

1. Welche Abteilungen eines echten Geschäfts fallen dir noch ein, und wo wären sie im Webshop?
2. Warum könnte es für eine Firma wichtig sein, dass nicht jeder Mitarbeiter alles bestellen darf?

**Genauer im Plan:** [Kap. 00 Übersicht](../docs/00-uebersicht.md), [Kap. 01 Anforderungen](../docs/01-anforderungen.md), [Kap. 02 Architektur](../docs/02-architektur.md), Grafik [Systemarchitektur](../diagramme/01_systemarchitektur.png).

<!-- Co-author: OpenAI Codex -->
