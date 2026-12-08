# N-07 Rückfall-Vertrag für Geschäftsabläufe

Teil des Förder-Baukastens ([Übersicht](README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md).

## 1. Kurzfassung

Software beschreibt meist den Weg, wenn alles klappt. Der **Rückfall-Vertrag** verlangt für **jeden** Geschäftsablauf vier vorab festgelegte Ausgänge: **Abbruch** durch den Kunden, **Zeitüberschreitung**, **Fehler** (fachlich, Partner, technisch) und **ordnungsgemäßer Abschluss**. Dazu kommen zehn Grundregeln (z. B. jeder Schritt wiederholbar, jede Reservierung mit Ablaufdatum, nie blind wiederholen, sondern beim Partner nachfragen) und je Rückfall ein automatischer Test. PPCShop beschreibt so 36 Abläufe von der Registrierung bis zum Monatsabschluss.

## 2. Problem

Unklare Zwischenzustände sind die häufigste Quelle für doppelte Zahlungen, verlorene Bestellungen und blockierte Ware. In kleinen Firmen fällt das erst auf, wenn ein Kunde anruft.

## 3. Stand der Technik

- Das Muster der **Ausgleichsschritte** („Sagas“) ist seit 1987 beschrieben [T-29].
- Zahlungsanbieter bieten **Idempotenzschlüssel** [T-16].
- Workflow-Engines (quelloffen und kommerziell) führen Abläufe aus, schreiben aber nicht vor, welche Rückfälle ein Ablauf haben **muss**.
- **Nach unserer Recherche vom 9.12.2026** ist uns keine quelloffene Shop-Software bekannt, deren Spezifikation für **jeden** Ablauf die vier Rückfallarten mit Fristen, Journal-Ereignissen und Testszenarien verbindlich festlegt.

## 4. Lösung

1. **Begriffe und vier Rückfallarten** (AB, ZU, FE, OK) für alle Abläufe gleich.
2. **Grundregeln G-01 bis G-10**: Idempotenz durch Eindeutigkeit in der Datenbank, Geschäftsdaten und Journal in einer Transaktion, äußere Wirkungen in drei Schritten (`beabsichtigt` → `bestätigt`/`abgelehnt`, sonst `unklar` und Abgleich), Ablaufdatum für jede Reservierung, Sichtbarkeit für den Kunden, Abbruch immer möglich, Verhalten bei Schreibstopp, Neuprüfung vor jedem verbindlichen Schritt, Mensch als letzte Instanz, Mitteilungen als eigener Ablauf.
3. **Zeitgrenzen-Tabelle** an einem Ort.
4. **Katalog A-01 bis A-36** mit Rückfall-Tabelle je Ablauf.
5. **Testszenarien RF-xx** gegen Simulatoren mit gesteuerter Uhr (N-06).

Grafiken: [Rückfall-Muster](../diagramme/15_rueckfall_muster.png), [Übersicht](../diagramme/12_ablaeufe_uebersicht.png).

## 5. Was daran neu ist

1. Rückfälle als **Pflichtteil** jeder Ablaufbeschreibung, nicht als Ausnahmebehandlung im Code.
2. **Einheitliche Sprache** für Kunden, Entwickler, Prüfer und Gutachter.
3. **Verknüpfung** von Ablauf, Frist, Journal-Ereignis, Kundenmitteilung und Test.

## 6. Nutzen

Weniger Fehler im Betrieb, prüfbare Qualität für Förderer und Prüfer, übertragbar als Vorlage auf jede Geschäftssoftware.

## 7. Reifegrad und Arbeitspakete

TRL heute **2** (Spezifikation vollständig), Ziel **7** [T-30]. Umsetzung verteilt über alle Modulwochen; Fristenlauf und Abgleichlauf in Woche 2 und 9.

## 8. Risiken und Grenzen

Ein Katalog muss gepflegt werden; deshalb gilt: Widerspricht ein Kapitel dem Katalog, ist das ein Fehler, der in der nächsten Fassung behoben wird.

## 9. Offenheit

Die Spezifikation (Kap. 47) steht unter CC0 und kann als Vorlage verwendet werden.

## 10. Verweise

Kapitel [47](../docs/47-ablaeufe-rueckfaelle.md), [40](../docs/40-ausfallmodell-integritaet.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md). Quellen: [T-16], [T-29].
