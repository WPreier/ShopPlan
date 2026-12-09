# 4 Warenkorb und Kasse: Warum der Shop alles zweimal prüft

**Das Wichtigste in einem Satz:** Der Shop bestellt nur genau das, was der Kunde gesehen hat; hat sich inzwischen etwas geändert, zeigt er es mit allen Folgen und lässt den Kunden entscheiden.

## Der Warenkorb ist noch kein Kauf

Was im Warenkorb liegt, ist nur gemerkt. Der Warenkorb gehört zur **Sitzung**: Er lebt, solange man angemeldet und der Browser offen ist, höchstens 12 Stunden, und wird danach gelöscht. Was man länger aufheben oder auf einem anderen Gerät weiterverwenden will, kommt in eine **Bestellliste** im Konto. Bei jedem Öffnen rechnet der Shop die Preise neu, denn Preise ändern sich: PPC bekommt die Preise von Großhändlern, bis zu zehnmal am Tag je Artikel.

Man kann in den Warenkorb legen: Artikel, fertige **Pakete** (z. B. „Arbeitsplatz komplett“, nur für Firmen), ganze **Bestelllisten**, **Gutscheine** und **Aktionscodes**. Firmen können sogar eine Liste als Datei (CSV) hochladen.

## Die Kasse ist der Moment der Wahrheit

In der Kasse wird aus „gemerkt“ ein verbindlicher Kauf. Deshalb prüft der Shop hier **zwanzig Dinge** in einer festen Reihenfolge, die **Prüfkette K-01 bis K-20**. Ein paar Beispiele:

| Prüfung | Frage |
|---|---|
| Konto | Ist der Kunde bestätigt und nicht gesperrt? |
| Artikel | Darf er verkauft werden (kein Rückruf)? |
| Preis | Ist der Preis noch derselbe wie vorhin? |
| Menge und Staffel | Gibt es ab 11 Stück einen günstigeren Preis? Gibt es eine Höchstmenge? |
| Verfügbarkeit | Ist die Ware da, und hält der Liefertermin? |
| Aktionscode, Gutschein | Gilt der Code noch? Ist der Gutschein noch nicht eingelöst? |
| Lieferart und Kosten | Unter 100 € kommt ein Paket (25 € plus 10 € je Kilo), darüber liefert PPC je nach Fahrzeit kostenlos |
| Steuer | Stimmt der Steuersatz für das Lieferland? |
| Budget, Grenze | Reicht das Firmenbudget? Liegt die Bestellung unter der Grenze, die PPC ohne Prüfung liefert? |
| Pflichtinfos | Hat der Kunde AGB und Belehrungen gesehen? |

Warum die feste Reihenfolge? Weil eins zum anderen führt. Ein anderer Preis ändert den Warenwert, der Warenwert die Lieferart, die Lieferart die Lieferkosten, die Kosten den Gesamtbetrag, und der Gesamtbetrag entscheidet, ob eine Freigabe nötig ist.

## Der Kassenstand – ein Foto der Kasse

Wenn die Kasse angezeigt wird, macht der Shop eine Art **Foto** davon: den **Kassenstand**. Er hat eine Nummer und eine **Prüfsumme**, eine Zahl, die sich aus allen angezeigten Werten ergibt. Ändert sich auch nur ein Cent, ändert sich die Prüfsumme.

Klickt der Kunde auf „Zahlungspflichtig bestellen“, rechnet der Shop alles **noch einmal** und vergleicht die Prüfsummen:

- **gleich:** Die Bestellung wird gespeichert.
- **verschieden:** Es wird **nichts** bestellt. Der Kunde sieht, was sich geändert hat.

So bestellt niemand etwas anderes, als er gesehen hat. Das verlangt auch das Gesetz: Kurz vor der Bestellung muss der Gesamtpreis mit allen Kosten klar zu sehen sein, und der Knopf muss sagen, dass man zahlen muss ([AT-FAGG] § 8, [EU-VRRL] Art. 8).

![Kasse](../diagramme/13_kasse_ablauf.png)

## Wenn sich der Preis ändert

Der Kunde sieht einen Kasten: „Seit Sie die Kasse geöffnet haben, hat sich etwas geändert. Es wurde noch nichts bestellt.“ Darunter für jede betroffene Zeile: alter Preis (durchgestrichen), neuer Preis, Unterschied, Grund und **Folgen**. Er kann:

- **den neuen Preis annehmen,**
- **die Position löschen,**
- **sie in eine Bestellliste verschieben** (dann ist sie nicht weg, sondern für später gemerkt),
- **die Menge ändern,**
- **alles löschen** oder
- **ein Angebot anfordern** (ein Angebot hält den Preis 14 Tage fest).

Nach **jeder** Entscheidung rechnet der Shop die ganze Prüfkette neu, denn auch das Löschen hat Folgen: Fällt der Warenwert unter 100 €, wird aus der kostenlosen Zustellung ein Paket mit Versandkosten.

### Die Falle mit dem billigeren Preis

Ein Beispiel, das man leicht übersieht: Ein Kabel wird **billiger**. Klingt gut. Aber dadurch fällt der Warenwert von 102 € auf 98 €. Unter 100 € schickt PPC ein Paket für 25 € plus 10 € je Kilo. Der **Gesamtbetrag steigt**. Deshalb gilt die Regel: **Wenn irgendeine Zeile oder der Gesamtbetrag steigt, muss der Kunde bestätigen.** Nur wenn alles gleich bleibt oder sinkt, genügt ein Hinweis.

![Preisänderung](../diagramme/14_kasse_preisaenderung.png)

## Zwei Fenster, ein Doppelklick, zwei Kollegen

- **Doppelklick:** Jeder Kassenstand hat einen eindeutigen Schlüssel. Der zweite Klick findet die schon gespeicherte Bestellung, eine zweite entsteht nicht.
- **Zwei Fenster:** Wer zuerst bestellt, gewinnt; das andere Fenster sagt „Dieser Warenkorb wurde soeben bestellt“.
- **Zwei Kollegen, ein Budget:** Die Datenbank sperrt das Budget kurz, während eine Bestellung gespeichert wird. Der zweite Kollege braucht dann eine Freigabe, statt das Budget doppelt zu verbrauchen.

## Was ist mit Reservierungen?

Mit dem Klick auf „Zahlungspflichtig bestellen“ reserviert der Shop Ware, Gutschein, Aktionscode, Budget und Liefertermin. Jede Reservierung hat ein **Ablaufdatum**. Wird die Bestellung nicht bezahlt oder nicht freigegeben, gibt der Shop alles automatisch wieder frei. Ein Programm, der **Fristenlauf**, schaut jede Minute nach.

## Merke

- Der Warenkorb ist unverbindlich; erst die Kasse macht den Kauf verbindlich.
- Der Kassenstand mit Prüfsumme sorgt dafür, dass genau das bestellt wird, was angezeigt wurde.
- Nach jeder Änderung wird alles neu geprüft, weil eins zum anderen führt.

## Zum Nachdenken

1. Rechne nach: Warenwert 98 € netto, Paket 2 kg. Was kostet die Lieferung? (Lösung: 25 € + 2 × 10 € = 45 €.) Und was kostet sie bei 250 € Warenwert und 90 Minuten Fahrzeit? (Lösung: frei bis 60 Minuten, dann 30 Minuten zu 50 € je Stunde = 25 €.)
2. Warum ist „in eine Bestellliste verschieben“ für Firmen oft besser als „löschen“?

**Genauer im Plan:** [Kap. 47, Abschnitt 6](../docs/47-ablaeufe-rueckfaelle.md), [Kap. 42](../docs/42-geschaeftsregeln-ablaeufe.md), [Kap. 09](../docs/09-lieferung.md), [Neuheit N-01](../neuheiten/N-01-gebundene-kasse.md).
