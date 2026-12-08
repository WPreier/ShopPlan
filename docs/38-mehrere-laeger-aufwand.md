# 38 Mehrere Läger an verschiedenen Orten: Aufwand

> **Verbindlich (seit 1.0.5):** Ein Distributor ist **kein Lager**: seine Verfügbarkeit heißt `lieferbar_extern`, zählt nicht als eigener Bestand und wird nicht inventiert ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 4).

**Frage (7.12.2026):** Wie viel Aufwand ist es, mehrere Läger an unterschiedlichen Orten für Teile zu führen und zu verwalten: Eingang, Ausgang, Inventur, Bewertung, Abwertung, Kosten, Versicherung, Transportwege zum Kunden, Qualitätskontrolle?

Die Software kann mehrere Läger bereits (SV-16, [35](35-verkauf-firmenfunktionen.md)). Der Aufwand liegt fast ganz im **Betrieb**, nicht im Programm. Diese Bewertung trennt beides.

## Kurzantwort

| | ein Lager (Pilgersdorf) | je weiteres eigenes Lager |
|---|---|---|
| Software, einmalig | in Woche 4 und 20 enthalten | **2 bis 3 Tage** zusätzlich für Lagerwahl beim Versand, Umlagerung mit Transit, Inventur je Lager, Kosten je Lager |
| Betrieb, laufend | im Alltag enthalten | **rund 4 bis 8 Stunden je Monat** plus Fahrten, **ohne** eigenes Personal am Ort |
| Fixkosten | vorhanden | Miete oder Anteil, Versicherung, Sicherung (Schloss, Alarm), ggf. Netz für Scanner und Etikettendrucker |
| Lohnt sich ab | – | wenn ein **zweites Zustellgebiet** oder **kürzere Fahrzeiten** zu Kunden den Aufwand tragen (grob: regelmäßig mehr als 2 Touren je Woche in die Gegend) oder ein Partner (z. B. RZ Wolkersdorf) ohnehin vor Ort ist |

**Empfehlung:** Zum Start **ein eigenes Lager** in Pilgersdorf, Distributoren als **externe Lagerorte** (ohne eigenen Aufwand) und das Rechenzentrum **Wolkersdorf** höchstens als **Ersatzteil-Depot** für Hosting und Colocation (wenige Teile, keine Verkaufsware). Ein zweites Verkaufslager erst, wenn die Tourenauswertung es rechtfertigt.

## Je Bereich

| Bereich | Was je Lager anfällt | Software | Aufwand je weiterem Lager |
|---|---|---|---|
| **Eingang** | Wareneingang mit Kontrolle (Datum, Uhrzeit, Kontrolleur, Anmerkung), Seriennummern, Etikett | Wareneingang bucht in einen Lagerort; **Etikettendrucker je Lager** (zweiter DYMO 5XL, rund 200 €) oder Druck in Pilgersdorf und Mitnahme | jemand muss vor Ort annehmen; sonst Lieferung nach Pilgersdorf und Umlagerung |
| **Ausgang** | Kommissionieren, Packen, Übergabe an Tour oder Paketdienst | Versand wählt das Lager nach Bestand und Weg zum Kunden; Teillieferung aus zwei Lägern nur mit Zustimmung | Tourenplanung mit Startpunkt je Lager; Paketabholung am zweiten Ort braucht eigenen Vertrag/Abholpunkt |
| **Umlagerung** | Transport zwischen Lägern | Ereignisse UMLAGERUNG_START (Ware „unterwegs“, nicht verkaufbar) und UMLAGERUNG_EINGANG mit Scan | jede Fahrt kostet Zeit; Transit-Bestand muss in der Inventur stimmen |
| **Inventur** | Stichtagsinventur bzw. permanente Inventur je Lager (§ 192 UGB, BAO) | Inventurliste je Lager und Lagerort, Zählung per Scan, Differenzbuchung INVENTUR_DIFFERENZ | je Lager mindestens einmal im Jahr vor Ort zählen: **2 bis 6 Stunden** je Lager bei bis zu 1.000 Artikeln, davon wenige auf Lager |
| **Bewertung** | Gestehungspreis je Einheit (EK + Zoll + Transport + Paketsteuer), Niederstwertprinzip | Bewertung je Einheit aus dem Journal, unabhängig vom Lager; Transportkosten der Umlagerung sind **keine** Anschaffungsnebenkosten des Verkaufs (laut Vorgabe keine internen Kosten im Gestehungspreis) | keine Mehrarbeit |
| **Abwertung** | Ladenhüter, Beschädigung, Preisverfall (Marktpreis aus ppc-crawl) | Bericht „Abwertung“ je Lager: Alter, Marktpreis, Vorschlag; ABWERTUNG mit Freigabe; Klärung mit der Steuerberatung (O-40) | gleich, ein Bericht mehr |
| **Kosten** | Miete, Strom, Versicherung, Fahrten, Zeit | Kostenstelle je Lager für die Steuerberatung (BuErf-Kostenstelle); kein Einfluss auf den Gestehungspreis | Belege je Lager zuordnen |
| **Versicherung** | Inhalt gegen Feuer, Einbruch, Wasser; Transportversicherung für Umlagerung und Zustellung | Bericht „Lagerwert je Ort“ zum Stichtag für die Versicherungssumme | eigener Standort im Vertrag; Einbruchschutz-Auflagen |
| **Transportwege zum Kunden** | Fahrzeit vom Lager statt von Pilgersdorf | Routendienst Valhalla mit mehreren Startpunkten; **die Zustellstaffel bleibt an Pilgersdorf gebunden** (Vorgabe 7.12.2026, [09](09-lieferung.md)), damit der Kunde eine feste Regel hat | keine Änderung für den Kunden |
| **Qualitätskontrolle** | Eingangskontrolle, Lagerbedingungen (Temperatur, Feuchte für Toner und Akkus), Haltbarkeit (Akkus, Toner), Seriennummern | Eingangskontrolle wie in Pilgersdorf; Mindesthaltbarkeit und Ladezustand bei Akkus als Merkmal; Erinnerung je Lager | Kontrollgang **monatlich**; bei Lithium-Akkus Brandschutz und Lagerregeln (Gefahrgut, O-56) |
| **Sicherheit** | Zutritt, Schlüssel, Alarm | Zutritt über den Passwortsafe der Zustell-Seite ([09](09-lieferung.md)); jeder Zugriff protokolliert | Alarmanlage, ggf. Kamera (Datenschutz) |

## Software-Umfang

Bereits geplant (Woche 4 und Woche 20): Läger, Lagerorte, externe Läger, Umlagerung. Für einen echten Mehrlagerbetrieb kommen dazu:
1. Transit-Bestand bei Umlagerung (nicht verkaufbar, aber im Inventurwert).
2. Lagerwahl beim Versand (Regel: Bestand vorhanden → kürzester Weg zum Kunden → wenigste Teillieferungen).
3. Inventur je Lager mit Stichtag und Differenzbuchung.
4. Kostenstelle je Lager im BuErf-Paket.
5. Bericht Lagerwert je Ort für die Versicherung.
6. Startpunkte je Lager im Routendienst.

Zusammen **2 bis 3 Tage**, eingeplant in Woche 20, damit ein zweites Lager jederzeit ohne Programmänderung angelegt werden kann.

## Szenarien

LAG-01 bis LAG-06 in [tests/szenarien.md](../tests/szenarien.md).
