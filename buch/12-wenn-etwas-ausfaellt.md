# 12 Wenn etwas ausfällt: Rückfälle für jeden Ablauf

**Das Wichtigste in einem Satz:** Für jeden der 36 Abläufe im Shop ist vorher festgelegt, was bei Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßem Abschluss passiert, und das wird getestet.

## Die vier Ausgänge

| Ausgang | Frage | Grundsatz |
|---|---|---|
| **Abbruch** | Was, wenn der Kunde aufhört? | Was noch nicht verbindlich war, verschwindet; was verbindlich war, wird ausgeglichen (Storno, Gutschrift), nie gelöscht. |
| **Zeitüberschreitung** | Was, wenn niemand reagiert? | Jeder Wartezustand hat eine Frist und eine festgelegte Folge. |
| **Fehler** | Was, wenn etwas kaputtgeht? | Fachliche Fehler erklärt der Shop mit Lösungsweg; technische Fehler halten an, statt Unsinn zu machen. |
| **Abschluss** | Wann ist es fertig? | Wenn alle Teile (Vertrag, Zahlung, Lieferung, Rechnung, Archiv) am Ende sind und alles Reservierte aufgeräumt ist. |

![Rückfall-Muster](../diagramme/15_rueckfall_muster.png)

## Drei Regeln, die alles einfacher machen

1. **Alles darf doppelt passieren, ohne doppelt zu wirken.** Jeder Schritt hat eine Kennung. Kommt er zweimal (Doppelklick, doppelte Nachricht), merkt die Datenbank das und tut nichts Neues.
2. **Nie blind wiederholen.** Wenn PPC bei der Bank oder beim Paketdienst etwas auslöst und keine Antwort kommt, weiß niemand, ob es geklappt hat. Der Zustand heißt dann **„unklar“**. Statt es einfach noch einmal zu machen (und vielleicht doppelt zu zahlen), **fragt** ein Abgleich beim Partner nach. Klärt sich das nicht binnen 24 Stunden, bekommt ein Mensch eine Aufgabe.
3. **Jede Reservierung läuft ab.** Ware, Gutschein, Budget: alles, was für eine Bestellung festgehalten wird, hat ein Ablaufdatum.

Das Prinzip „Ausgleich statt Löschen“ ist in der Informatik seit 1987 unter dem Namen **Saga** bekannt [T-29].

## Wenn die Datenbank Probleme hat

Die Daten liegen in einer Datenbank (**PostgreSQL**) auf zwei Rechnern in **zwei verschiedenen Räumen**: D1 schreibt, D2 schreibt jede Änderung gleichzeitig mit [T-08]. Zusätzlich wird alles laufend in ein Archiv (D3) kopiert.

Kann D2 länger als 60 Sekunden nicht mitschreiben, **stoppt** D1 das Schreiben (Schreibstopp). Lieber kurz nichts speichern als etwas speichern, das beim nächsten Ausfall verloren wäre. Kunden können weiter schauen; wer bestellen will, sieht „Wir speichern gerade nichts. Ihr Warenkorb bleibt erhalten.“ Danach werden alle Fristen um die Dauer des Stopps verlängert, damit niemand Nachteile hat.

![Schreibstopp](../diagramme/22_schreibstopp.png)

## Getestet, nicht nur aufgeschrieben

Für die Rückfälle gibt es eigene Tests (**RF-01 bis RF-20**), zum Beispiel: „Preis sinkt, Warenwert fällt unter 100 €, Gesamtbetrag steigt wegen Paketkosten: Der Kunde muss bestätigen.“ Damit Fristen von Tagen nicht Tage dauern, läuft im Test eine **gesteuerte Uhr** (Kapitel 17).

## Merke

- Vier Ausgänge für jeden Ablauf: Abbruch, Zeitüberschreitung, Fehler, Abschluss.
- Bei Unklarheit nachfragen statt wiederholen.
- Lieber kurz nicht speichern als falsch speichern.

## Zum Nachdenken

1. Du klickst in einer App auf „Bezahlen“, und der Bildschirm friert ein. Was sollte die App tun, wenn du wieder online bist?
2. Warum sind zwei Datenbank-Rechner im selben Raum weniger sicher als in zwei Räumen?

**Genauer im Plan:** [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md), [Neuheit N-07](../neuheiten/N-07-rueckfall-vertrag.md).
