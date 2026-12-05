# 07 Import, Preis- und Produktfindung

![Import und Preisfindung](../diagramme/06_import_preis.png)

Die Distributoren und ihre Zugänge betreut PPC selbst. Der Plan beschreibt nur die technische Seite.

## Importmodule

Jede Quelle bekommt ein eigenes Rust-Binary `ppc-feed-<name>` oder ein Format-Modul mit Konfiguration. Ein gemeinsames Crate stellt bereit:
- Abruf über HTTPS, SFTP und REST
- Einlesen von CSV, XML, JSON und EDIFACT (PRICAT, ORDERS, DESADV, INVOIC)
- Staging, Laufprotokoll, Sperre

| Eigenschaft | Umsetzung |
|---|---|
| Zeitplan | systemd-Timer je Feed (stündlich, täglich, wöchentlich), `RandomizedDelaySec`, `Persistent=true` |
| Ablauf | Abruf → Rohdatei mit Hash archivieren → Staging → Plausibilität → Übernahme |
| Plausibilität | Preissprung über Schwelle, fehlende Pflichtfelder, negativer Lagerstand, Datei deutlich kleiner als üblich: Lauf wird angehalten, Meldung in der Admin-App |
| Zuordnung | EAN, Herstellernummer, Händlernummer; KI-Vorschläge nur als eigener Datensatz zur Bestätigung |
| Sicherheit | eigener Systembenutzer, Zugangsdaten als systemd-Credentials, Netzwerk nur zu den Händleradressen |
| Fehler | Alarm über M-Con; der alte Stand gilt bis zum Doppelten des Intervalls, danach ist das Angebot veraltet |
| Bestellung beim Händler | Lieferantenbestellungen aus ppc-core über dieselbe Anbindung (REST, EDIFACT ORDERS oder Mail-Vorlage) |

## Produktdaten für Pflichtangaben

Für jedes Produkt werden neben Preis und Technik auch die Rechtsdaten gepflegt. Sie kommen aus Herstellerdaten, Händler-Feed oder EPREL bzw. werden in der Admin-App ergänzt:

| Feld | Quelle | Pflicht für |
|---|---|---|
| Hersteller: Name, Marke, Post- und E-Mail-Adresse; verantwortliche Person in der EU | Hersteller, Händler | GPSR Art 19 |
| Produktkennung (Typ, Modell), Abbildung, Warnhinweise Deutsch | Hersteller | GPSR Art 19 |
| Energieetikett, Produktdatenblatt (Monitore) | EPREL, Lieferant | VO 2019/2013 |
| Netzteil im Lieferumfang ja/nein, Ladeleistung min./max., USB PD | Hersteller | RL 2022/2380 |
| gewerbliche Haltbarkeitsgarantie (Dauer, ganze Ware) | Hersteller | RL 2024/825 |
| Update-Zeitraum der Software | Hersteller | § 7 VGG, RL 2024/825 |
| Batterie enthalten, Art | Hersteller | Batterieverordnung |
| Gewicht inkl. Verpackung, Verpackungsmaterialien | Händler, Messung | Paketpreis, PPWR-Erfassung |

## Quellenauswahl und Kalkulation

Nur bestätigt zugeordnete, aktuelle und lieferbare Angebote zählen. Es gewinnt der niedrigste effektive Einkaufspreis, bei Gleichstand die kürzere Lieferzeit. Ohne gültige Quelle ist das Produkt „derzeit nicht bestellbar“.

```
Effektiver EK   = EK netto + Zuschläge des Distributors
Gestehungspreis = Effektiver EK + Frachtanteil + Handling + Einrichtung
                + Effektiver EK × (Gewährleistungsrücklage % + Zahlungskostenpauschale %)
Listenpreis netto (roh) = Gestehungspreis × (1 + Aufschlag %) ± Produktrabatt/-aufschlag
Mindestmarge:   Listenpreis netto ≥ Gestehungspreis × (1 + Mindestmarge %)
Rundung:        Bruttopreis auf „…9,90“ aufrunden, Netto = Brutto ÷ 1,20
```

Die Zahlungskostenpauschale richtet sich nach dem Zahlungsmix aus Kapitel [08](08-zahlung.md). Die echten Kosten einer verkauften Einheit stehen getrennt im Journal.

## Rabatte und Aufschläge

| Ebene | Rabatt | Aufschlag | Umsetzung |
|---|---|---|---|
| Produkt | ja | ja | Kalkulationsregel |
| Kunde | ja | ja | Kundenkondition, Kasse, `/api/preise` |
| Zahlungsart | ja | **nein** (§ 56 Abs 3 ZaDiG 2018) | z. B. Rabatt für EPC-QR-Überweisung; Skonto auf Rechnung |
| Aktion | ja | – | Streichpreis nur mit 30-Tage-Tiefstpreis (§ 9a PrAG) |

## Schutzregeln

Ein neuer Preis wird automatisch veröffentlicht, wenn drei Bedingungen erfüllt sind:
- Die Änderung liegt innerhalb von ±5 %.
- Die Mindestmarge ist erfüllt.
- Es gibt keine Anomalie.

Sonst entsteht ein Vorschlag zur Freigabe in der Admin-App. Jede Veröffentlichung erzeugt PREIS_VEROEFFENTLICHT. Danach wird der Preis-Cache in Redis geleert und die betroffenen Seiten werden neu erzeugt.

## KI-Hilfsfunktionen

Die KI läuft lokal im Büro und übernimmt:
- Zuordnung von Händlerartikeln
- Erkennung von Anomalien
- Kandidatenlisten für Komplettsysteme
- Konfigurationsvorschläge für Server
- Textentwürfe ohne Umweltaussagen ohne Nachweis

Die KI entscheidet nie über Preise, Belege oder Rechtstexte. Sie bekommt keine Personendaten und hat keinen Schreibzugriff.
