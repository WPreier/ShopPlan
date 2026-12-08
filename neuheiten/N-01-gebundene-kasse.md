# N-01 Gebundene Kasse mit Prüfkette und Änderungsdialog

Teil des Förder-Baukastens ([Übersicht](README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 47, Abschnitt 6](../docs/47-ablaeufe-rueckfaelle.md).

## 1. Kurzfassung

In einem Online-Shop vergehen zwischen dem Anzeigen der Kasse und dem Klick auf „Zahlungspflichtig bestellen“ oft Minuten, manchmal Stunden. In dieser Zeit ändern sich Preise, Lagerbestände, Aktionen, Budgets und Freigabegrenzen. Die **gebundene Kasse** bindet jede Bestellung an genau die Fassung, die der Kunde gesehen hat (den **Kassenstand** mit Prüfsumme), prüft beim Klick alle Regeln in einer festen **Prüfkette** neu und zeigt jede Abweichung samt allen **Folgen** verständlich an. Der Kunde entscheidet je Position: annehmen, löschen, in eine Bestellliste verschieben, Menge ändern, alles löschen oder ein Angebot anfordern. Danach wird die ganze Kette neu gerechnet, bis nichts mehr offen ist.

## 2. Problem

- **Kleinhändler mit Distributor-Ware** haben viele Preisänderungen: PPC rechnet mit bis zu 10 Preisänderungen je Artikel und Tag ([Kap. 07](../docs/07-import-preis.md)). Bei 1.000 Artikeln sind das bis zu 10.000 Änderungen täglich.
- **Folgeeffekte sind unsichtbar:** Ein *gesunkener* Preis kann den Warenwert unter eine Versandgrenze drücken und den Gesamtbetrag *erhöhen* (bei PPC: unter 100 € Paket statt freier Zustellung). Ein gestiegener Preis kann ein Firmenbudget sprengen und eine Freigabe auslösen.
- **Recht:** Verbraucher müssen unmittelbar vor der Bestellung den Gesamtpreis mit allen Kosten sehen, und der Bestellknopf muss auf die Zahlungspflicht hinweisen (Art. 8 Abs. 2 [EU-VRRL], § 8 [AT-FAGG]). Eine Bestellung zu einem anderen als dem angezeigten Preis ist ein Streitfall.
- **Gleichzeitigkeit:** Zwei Mitarbeiter einer Firma bestellen gleichzeitig gegen dasselbe Monatsbudget; zwei Browserfenster bestellen denselben Warenkorb.

## 3. Stand der Technik

- Verbreitete quelloffene Shopsysteme rechnen den Warenkorb bei jeder Änderung neu. Shopware 6 liefert dabei Probleme als Liste `errors` zusammen mit dem neu berechneten Warenkorb zurück, z. B. für Lagergrenzen oder ungültige Aktionscodes [T-31], [T-32]. Die Hinweise werden einzeln angezeigt; eine Darstellung der **Folgekette** (Preis → Versandart → Kosten → Budget → Freigabe) ist dort nicht beschrieben.
- Zahlungsanbieter begrenzen nur die Lebensdauer der Zahlungsseite (Stripe: 30 Minuten bis 24 Stunden [T-14]); was der Shop davor anzeigt, bleibt Sache des Shops.
- Datenbanken bieten Zeilensperren für gleichzeitige Zugriffe [T-12]; das ist Handwerkszeug, keine fertige Kassenlogik.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Shopsysteme mit an den angezeigten Stand gebundener Bestellung, Prüfsumme, vollständiger Neuprüfung inklusive B2B-Budgets und Lieferanten-Bestellgrenze und Kundendialog je Position mit „in Bestellliste verschieben“) ist uns **keine** quelloffene Umsetzung bekannt, die diese Teile zusammenführt.

## 4. Lösung

1. **Kassenstand:** Jede angezeigte Kasse ist eine nummerierte Fassung mit Prüfsumme über alle Zeilen, Kosten, Steuern, Rabatte und Prüfergebnisse. Sie gilt 30 Minuten.
2. **Prüfkette K-01 bis K-20** in fester Reihenfolge: Konto, Artikel, Preis, Angebotspreis, Menge, Staffel, Verfügbarkeit, Pflicht-Zusatzleistung, Aktionscode, Gutschein, Mindestdeckungsbeitrag, Zustellstaffel, Zustellgebiet, Lieferkosten, Termin, Steuer, Zahlart, Firmenbudget, Lieferanten-Bestellgrenze, Pflichtinformationen. Jeder Schritt liefert *in Ordnung*, *Hinweis*, *Bestätigung nötig*, *Hindernis* oder *Umleitung (Freigabe)*.
3. **Regel „jede Zeile zählt“:** Steigt irgendeine Kostenzeile oder der Gesamtbetrag, braucht es eine Bestätigung, auch wenn der Auslöser eine Preissenkung war.
4. **Änderungsdialog:** alter und neuer Wert, Unterschied, Grund, Folgen in Klartext; Möglichkeiten je Position und für alles.
5. **Ganze Kette neu** nach jeder Entscheidung; ein Kreislauf ist ausgeschlossen, weil die Kette nur vorwärts rechnet.
6. **Bestellen in einer Transaktion:** Kette neu mit Zeilensperren auf Budget, Grenze, Gutscheine, Bestand; Prüfsumme vergleichen; nur bei Gleichheit entsteht die Bestellung mit Reservierungen (jede mit Ablaufzeit) und Journal-Ereignis. Die Zahlungsseite entsteht erst danach.
7. **Abbruch und Zeit:** Abbruch hinterlässt nichts; abgelaufene Kassenstände werden neu berechnet; Doppelklick und zweites Fenster erzeugen keine zweite Bestellung.

Grafiken: [Kasse](../diagramme/13_kasse_ablauf.png), [Preisänderung](../diagramme/14_kasse_preisaenderung.png).

## 5. Was daran neu ist

1. Bindung der Bestellung an eine **Prüfsumme des angezeigten Kassenstands** statt an den Warenkorb.
2. **Folgekette** als Teil der Anzeige: der Kunde sieht nicht nur „Preis geändert“, sondern was dadurch mit Versand, Steuer, Budget und Freigabe passiert.
3. Regel **„jede Zeile zählt“** statt „Preis gesunken = gut“.
4. **„In Bestellliste verschieben“** als gleichwertige Antwort auf eine Preisänderung (Kauf aufschieben, ohne den Bedarf zu verlieren).
5. **B2B-Budgets und Lieferanten-Bestellgrenze in derselben Prüfkette** wie Verbraucherpflichten, mit Zeilensperren gegen Doppelverbrauch.

## 6. Nutzen

- **Kunden:** keine Überraschungen, weniger Abbrüche aus Misstrauen, klare Entscheidungen.
- **Händler:** keine Streitfälle über Preise, weniger Stornos, keine Verluste durch veraltete Preise.
- **Andere Kleinstunternehmen:** die Prüfkette ist als Bibliothek wiederverwendbar; die Regeln sind Daten, nicht fest verdrahtet.
- **Europa:** praktische Umsetzung der Verbraucherinformation nach [EU-VRRL] und der Preisangaben nach [EU-OMNIBUS] (niedrigster Preis der letzten 30 Tage bei Ermäßigungen, [AT-PRAG] § 9a).

## 7. Reifegrad und Arbeitspakete

TRL heute **2** (Konzept beschrieben), Ziel **7** (im Echtbetrieb bei PPC erprobt) [T-30].

| Arbeitspaket | Aufwand (Schätzung) | Abnahme |
|---|---|---|
| Kassenstand, Prüfsumme, Bestellen in einer Transaktion | 1 Woche (in Woche 9 des Plans) | RF-06, RF-17 |
| Prüfkette K-01 bis K-20 als Regelbibliothek | 1,5 Wochen | Szenarien VK, RF-01 bis RF-05 |
| Änderungsdialog und Bestellliste | 0,5 Wochen | RF-01 bis RF-04, Barrierefreiheit |
| Fristenlauf und Reservierungen | 0,5 Wochen | RF-07 |

## 8. Risiken und Grenzen

- Mehr Hinweise können Kunden auch nerven; deshalb unterscheidet die Kette streng zwischen Hinweis und Bestätigung.
- Die Neuprüfung kostet Rechenzeit; bei 100 Bestellungen am Tag (Mengengerüst, [Kap. 01](../docs/01-anforderungen.md)) ist das unkritisch, für große Shops wäre ein Leistungstest nötig.

## 9. Offenheit

Apache-2.0. Regelbibliothek in Rust ohne Abhängigkeit von PPC-Daten; Schnittstelle: Warenkorb rein, Kassenstand mit Ergebnissen raus.

## 10. Verweise

Kapitel [42](../docs/42-geschaeftsregeln-ablaeufe.md), [47](../docs/47-ablaeufe-rueckfaelle.md), [08](../docs/08-zahlung.md), [09](../docs/09-lieferung.md), [35](../docs/35-verkauf-firmenfunktionen.md). Quellen: [EU-VRRL], [AT-FAGG], [EU-OMNIBUS], [AT-PRAG], [T-12], [T-14], [T-31], [T-32] im [Quellenverzeichnis](../quellen/README.md).
