# 13 Rechnungen, Buchhaltung und Steuern

**Das Wichtigste in einem Satz:** Der Shop erstellt Rechnungen als PDF und als elektronische Rechnung, ändert nie eine bestehende Rechnung und übergibt jeden Monat ein geprüftes Paket an die Steuerberatung.

## Die Rechnung

Jede Rechnung entsteht aus **einem** Datenmodell und wird in mehreren Formen ausgegeben: als **PDF/A** (ein PDF, das sich auch in Jahrzehnten noch gleich öffnen lässt) und als **E-Rechnung** (strukturierte Daten, die die Buchhaltungssoftware des Kunden direkt lesen kann). E-Rechnungen an Firmen gehen über das europäische **Peppol**-Netz [T-20].

Eine Rechnung wird **nie geändert**. Ist ein Fehler drin, gibt es eine **Gutschrift** (Storno) und eine neue Rechnung. Beide stehen im Journal. So sieht man später immer, was passiert ist.

## Umsatzsteuer und OSS

Verkauft PPC an Privatpersonen in anderen EU-Ländern bestimmte Leistungen, gilt die Umsatzsteuer des Kundenlandes. Damit PPC sich nicht in jedem Land anmelden muss, gibt es den **One-Stop-Shop (OSS)**: eine Meldung in Österreich für alle Länder ([EU-MWST]). Die Aufzeichnungen dafür werden 10 Jahre aufbewahrt.

Firmenkunden mit gültiger UID in einem anderen EU-Land bekommen eine Rechnung ohne österreichische Umsatzsteuer (die Steuer zahlt der Kunde im eigenen Land); dafür prüft der Shop die UID.

## Der Monatsabschluss

Jeden Monat erstellt der Shop ein **BuErf-Paket** für die Steuerberatung: alle Belege, Buchungen, offenen Posten und die Abstimmung mit Bank und Stripe. Geht die Abstimmung nicht auf (z. B. eine Zahlung bei Stripe, die im Shop fehlt), wird **nicht** exportiert, sondern zuerst geklärt. Erinnerungen kommen am 5. und am 10. des Folgemonats, denn die Umsatzsteuer-Voranmeldung ist am 15. des übernächsten Monats fällig.

## Inventur

Einmal im Jahr wird gezählt. Differenzen dürfen nur mit Begründung und erhöhter Admin-Stufe korrigiert werden.

## Merke

- Rechnungen werden nie geändert, nur storniert und neu ausgestellt.
- Kein Export an die Steuerberatung, solange etwas nicht zusammenpasst.

## Zum Nachdenken

1. Warum ist es besser, eine Rechnung zu stornieren, statt sie zu ändern?
2. Welche Vorteile hat eine elektronische Rechnung gegenüber einem PDF?

**Genauer im Plan:** [Kap. 12](../docs/12-buchfuehrung-bmd.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md) (Rechnungsdatenmodell), Grafik [Übergabe an die Steuerberatung](../diagramme/08_bmd_uebergabe.png).
