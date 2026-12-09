# 10 Das Gedächtnis des Shops: Journal, Hash und Siegel

**Das Wichtigste in einem Satz:** Jeder Geschäftsvorfall wird in ein Journal geschrieben, das niemand unbemerkt ändern kann, und jeden Tag mit zwei digitalen Siegeln verschlossen.

## Warum ein Journal?

Ein Kaufmann muss seine Geschäfte aufzeichnen, und zwar so, dass man später nicht unbemerkt etwas ändern kann (§ 131 [AT-BAO], § 190 [AT-UGB]). Früher war das ein gebundenes Buch mit Kugelschreiber: Ausradieren sah man. Im Computer kann man alles ändern, ohne Spuren. Deshalb braucht es einen Trick.

## Der Trick: der Hash

Ein **Hash** ist wie ein Fingerabdruck für Daten. Ein Rechenverfahren (bei PPC: SHA-256) macht aus beliebigen Daten eine kurze Zahl. Zwei Eigenschaften sind wichtig:

1. Gleiche Daten ergeben immer denselben Fingerabdruck.
2. Ändert man auch nur ein Zeichen, entsteht ein völlig anderer Fingerabdruck, und man kann nicht absichtlich Daten mit einem bestimmten Fingerabdruck basteln.

## Die Kette

Jeder Eintrag im Journal enthält den Fingerabdruck des **vorigen** Eintrags. Ändert jemand Eintrag 500, passt sein Fingerabdruck nicht mehr zu dem, der in Eintrag 501 gespeichert ist, und die Kette ist sichtbar gebrochen. Wie bei einer Perlenkette, bei der jede Perle mit der vorigen verknotet ist.

## Die Siegel

Jeden Tag fasst der Shop alle Belege des Tages in einem **Merkle-Baum** zusammen: Je zwei Fingerabdrücke werden zu einem neuen zusammengerechnet, dann wieder je zwei, bis oben nur einer übrig bleibt, die **Wurzel** [T-38]. Diese Wurzel wird **gesiegelt**, also digital unterschrieben, und zwar zweimal:

- mit **Ed25519**, einem heute bewährten Verfahren [T-05];
- mit **ML-DSA-65**, einem Verfahren, das auch gegen künftige **Quantencomputer** sicher sein soll [T-02].

Warum zweimal? Wenn eines der beiden Verfahren in Zukunft geknackt wird, hält das andere noch. Belege müssen sieben bis zehn Jahre halten, und niemand weiß genau, wann Quantencomputer stark genug sind.

Das Siegel wird in einem Speicher abgelegt, der nichts löschen lässt (**WORM** = write once, read many), und öffentlich gemacht.

## Selbst nachprüfen

Zu jeder Rechnung bekommt der Kunde ein **Prüfpaket**: die Rechnung, eine signierte Begleitdatei mit dem Weg durch den Merkle-Baum (Merkle-Beweis) und ein Prüfprogramm, das **auf dem eigenen Computer** rechnet. So kann jeder zeigen, dass seine Rechnung zum veröffentlichten Tagesstand gehört, ohne fremde Rechnungen zu sehen.

## Gleiche Transaktion

Ein wichtiges Detail: Der Eintrag ins Journal geschieht **im selben Schritt** wie der Geschäftsvorfall (in derselben Datenbank-**Transaktion**). Entweder beides wird gespeichert oder nichts. Es kann also nie passieren, dass ein Verkauf gespeichert ist, aber im Journal fehlt.

## Merke

- Ein Hash ist ein Fingerabdruck; die Kette der Fingerabdrücke macht Änderungen sichtbar.
- Tägliche Siegel mit zwei Verfahren schützen auch gegen künftige Quantencomputer.
- Jeder Kunde kann seine Rechnung selbst prüfen.

## Zum Nachdenken

1. Warum reicht es nicht, das Journal einfach mit einem Passwort zu schützen?
2. Warum ist es gut, das Siegel öffentlich zu machen?

**Genauer im Plan:** [Kap. 06](../docs/06-journal.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md), Grafik [Journal](../diagramme/06_journal_integritaet.png), [Neuheit N-02](../neuheiten/N-02-journal-pqc-siegel.md).
