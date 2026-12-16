# 07 Katalog, Import, Preis, Pakete und Marktpreise

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (A-13, A-14, A-25, A-26).

![Import und Preisfindung](../diagramme/06_import_preis.png)

Die Distributoren und ihre Zugänge betreut PPC selbst. Der Plan beschreibt die technische Seite.

## Importmodule

Jede Quelle bekommt ein eigenes Rust-Binary `ppc-feed-<name>` oder ein Format-Modul mit Konfiguration. Ein gemeinsames Crate stellt bereit:
- Abruf über HTTPS, SFTP und REST
- Einlesen von CSV, XML, JSON und EDIFACT (PRICAT, ORDERS, DESADV, INVOIC)
- Staging, Laufprotokoll, Sperre

| Eigenschaft | Umsetzung |
|---|---|
| Zeitplan | systemd-Timer je Feed, bis stündlich; `RandomizedDelaySec`, `Persistent=true` |
| Ablauf | Abruf → Rohdatei mit Hash archivieren → Staging → Plausibilität → Übernahme |
| Plausibilität | Preissprung über Schwelle, fehlende Pflichtfelder, negativer Lagerstand, Datei deutlich kleiner als üblich: Lauf wird angehalten, Meldung in der Admin-App |
| Zuordnung | EAN, Herstellernummer, Händlernummer; KI-Vorschläge nur zur Bestätigung |
| Sicherheit | eigener Systembenutzer, Zugangsdaten als systemd-Credentials, Netzwerk nur zu den Händleradressen |
| Fehler | Alarm über M-Con; der alte Stand gilt bis zum Doppelten des Intervalls, danach ist das Angebot veraltet. Noch keine pauschale Sperre nach zwei Stunden beschlossen. AP-9 benötigt O-111 |
| Bestellung beim Händler | Lieferantenbestellungen aus ppc-core über dieselbe Anbindung (REST, EDIFACT ORDERS oder Mail-Vorlage) |

## Produktdaten für Pflichtangaben

| Feld | Quelle | Pflicht für |
|---|---|---|
| Hersteller: Name, Marke, Post- und E-Mail-Adresse; verantwortliche Person in der EU | Hersteller, Händler | GPSR Art 19 |
| Produktkennung, Abbildung, Warnhinweise Deutsch | Hersteller | GPSR Art 19 |
| Energieetikett, Produktdatenblatt (Monitore) | EPREL, Lieferant | VO 2019/2013 |
| Netzteil ja/nein, Ladeleistung, USB PD | Hersteller | RL 2022/2380 |
| gewerbliche Haltbarkeitsgarantie | Hersteller | RL 2024/825 |
| Update-Zeitraum der Software | Hersteller | § 7 VGG |
| Batterie enthalten, Art | Hersteller | Batterienverordnung |
| Gewicht inkl. Verpackung, Verpackungsmaterialien | Händler, Messung | Paketpreis, PPWR |
| Kompatibilitätsmerkmale (siehe unten) | Hersteller, Admin | Kompatibilitätsprüfung |
| Bilder, 3D-Modell, Beschreibung | Hersteller, eigene Aufnahmen | Produktseite |

## Quellenauswahl und Kalkulation

Nur bestätigt zugeordnete, aktuelle und lieferbare Angebote zählen. **Seit 1.0.18** zuerst nach **Lieferantenkategorie** (bevorzugt, nur wenn nötig, vermeiden), erst innerhalb der Kategorie nach Termin und Preis; die Kalkulation rechnet mit dem Lieferanten, den diese Regel wählen würde (Vorschlag O-99, [48](48-admin-aufgaben-lager-lieferanten.md)). **Korrektur 1.0.5:** Unter den Quellen, die den zugesagten Liefertermin einhalten, gewinnt der niedrigste effektive Einkaufspreis; hält keine den Termin, die schnellste ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 4). Ohne gültige Quelle ist das Produkt „derzeit nicht bestellbar“.

```
Effektiver EK   = EK netto + Zuschläge des Distributors − Rabatte und Boni des Lieferanten
Gestehungspreis = Effektiver EK + Zoll + Transportkosten (Anteil je Einheit) + Paketsteuer bzw. Paketabgabe (falls anfällt)
Listenpreis netto (roh) = Gestehungspreis × (1 + Aufschlag %) ± Produkt-/Gruppenrabatt
Mindestaufschlag: Listenpreis netto ≥ Gestehungspreis × (1 + Mindestaufschlag %)   (Aufschlag ≠ Marge; Marge: VK = Gestehung ÷ (1 − Marge), Kap. 42)
Rundung:        Bruttopreis aufrunden, Form je Artikelgruppe: „…9,90“ (Standard), „…,90“ oder Cent; Netto = Brutto ÷ (1 + anwendbarer Steuersatz), bei 20 % also ÷ 1,20
```

**Entschieden 10.12.2026 (Wolfgang Preier):** Zubehör und andere günstige Artikel bekommen eine eigene Artikelgruppe mit Rundung „…,90“, damit z. B. ein Kabel um 3,20 € nicht auf 9,90 € springt.

**Vorgabe (6.12.2026):** Lagerkosten und interne Kosten (Handling, Einrichtung, Verwaltung) werden **weder verrechnet noch berücksichtigt**. Der Gestehungspreis enthält nur die vier Bestandteile oben; jeder steht einzeln im Journal (KOSTEN_ZUGEORDNET). Dienstleistungen wie Einrichtung sind eigene Artikel mit eigenem Preis.

## Wareneingang und Eingangskontrolle

Jede eingehende Einheit durchläuft eine **Wareneingangskontrolle** in der Admin-App (bzw. App mit Rolle Lager):

| Schritt | Inhalt | Journal |
|---|---|---|
| Wareneingang | Lieferant, Lieferschein, Chargennummer; fehlt sie, **Eingangsdatum und Uhrzeit** als Ersatzcharge; Seriennummer scannen; QR-Etikett anbringen | WARENEINGANG |
| Kontrolle | **Datum, Uhrzeit, Kontrolleur** (angemeldete Person, Passkey), Ergebnis „in Ordnung“ oder „nicht in Ordnung“; bei Mangel **Anmerkung** und Fotos (Schaden, fehlendes Zubehör, falscher Artikel) | EINGANGSKONTROLLE |
| Entscheidung bei Schaden | eine der fünf Möglichkeiten unten, mit Begründung | SCHADEN_ENTSCHEIDUNG |

| Entscheidung | Ablauf |
|---|---|
| Rücksendung an den Lieferanten mit RMA | RMA-Nummer beim Lieferanten anfordern, Rücksendung, Gutschrift des Lieferanten abwarten (RUECKSENDUNG_LIEFERANT, LIEFERANTENGUTSCHRIFT); Prognose der betroffenen Bestellung neu |
| Entsorgung | Entsorgungsablauf mit Nachweis ([10](10-rueckgaben-guthaben.md)); Datenlöschung, falls ein Datenträger enthalten ist |
| Weiterverkauf abgepreist | eigener Artikel „B-Ware“ mit neuem Preis; der Schaden wird auf der Produktseite, im Warenkorb und auf der Rechnung genau beschrieben |
| Weiterverkauf unverändert mit Schaden | gleicher Preis, Schaden wird wie oben genau beschrieben |
| (kein Schaden) | normal einlagern |

**Recht:** Wird beschädigte Ware an Verbraucher verkauft, muss der Kunde dem Mangel vor dem Kauf **ausdrücklich und gesondert zustimmen** (§ 6 Abs 2 VGG); sonst bestehen Gewährleistungsansprüche. Die Kasse verlangt dafür ein eigenes Häkchen je B-Ware-Position. Der Preis darf nicht als Streichpreis gegen den Neupreis beworben werden, ohne die Regeln des § 9a PrAG einzuhalten.

## Rabatte und Aufschläge

| Ebene | Rabatt | Aufschlag | Umsetzung |
|---|---|---|---|
| Produkt | ja | ja | Kalkulationsregel |
| Artikelgruppe | ja | ja | Kalkulationsregel |
| Kunde (auch je Artikel oder Gruppe) | ja | ja | Kundenkondition |
| Zahlart, je Produkt, Artikelgruppe oder Kunde | ja | **nein** (§ 56 Abs 3 ZaDiG 2018) | [08](08-zahlung.md) |
| Aktion | ja | – | Streichpreis nur mit 30-Tage-Tiefstpreis (§ 9a PrAG) |

Reihenfolge bei mehreren Rabatten: Produkt → Gruppe → Kunde → Aktion → Zahlart. Der höchste Kundenrabatt gewinnt, Rabatte derselben Ebene addieren sich nicht. Die Mindestaufschlag gilt vor dem Zahlart-Rabatt. Gewährleistungsrisiko und Zahlungskosten werden nicht als Kosten gerechnet, sondern sind im Aufschlag enthalten.

## Schutzregeln

Ein neuer Preis wird automatisch veröffentlicht, wenn er innerhalb von ±5 % **gegenüber dem zuletzt manuell freigegebenen Referenzpreis** liegt (Korrektur 1.0.5), die Mindestaufschlag erfüllt und keine Anomalie vorliegt. **Anomalie** (seit 1.0.28): Preis 0 oder ein **Sprung von mehr als 20 %** gegenüber dem aktuell veröffentlichten Preis, nach oben wie nach unten; ein solcher Preis braucht **immer die manuelle Freigabe** (entschieden von Wolfgang Preier am 10.12.2026). Ein Sprung hält nur den betroffenen Artikel an, nicht den ganzen Feed-Lauf; ganz verworfen wird ein Lauf bei Fehlern in der Datei (Abschnitt „Importmodule“). Sonst entsteht ein Vorschlag zur Freigabe in der Admin-App. Jede Veröffentlichung erzeugt PREIS_VEROEFFENTLICHT, leert den Preis-Cache und erzeugt die betroffenen Seiten neu. Bei bis zu 10 Änderungen je Tag und Artikel bündelt ppc-pubd die Veröffentlichung ([03](03-webseiten-seda.md)).

**Stand der Umsetzung (1.0.28):** PPCShop 0.5.0 enthält Kalkulation, Rundung, Rabattreihenfolge, Staffel, 30-Tage-Tiefstpreis, Schutzregel, Lieferantenwahl (Crate `ppc-preis`), Katalog mit bis zu 10 Bildern und einer 3D-Ansicht, Preislisten als CSV mit Format je Lieferant und Freigabe mit Admin-Stufe 3 (Crate `ppc-katalog`, Migration 0007, Doku `docs/katalog-preis.md` im Repository PPCShop); 0.5.1 setzt die Sprungschwelle auf 20 %. **Seit 0.6.0 (1.0.29):** Kompatibilitätsmerkmale und Regel-Engine (Crate `ppc-kompat`), Art des Artikels (Ware, Dienstleistung, Abo, Paket), Ware nur mit Lagerregel veröffentlichbar ([48](48-admin-aufgaben-lager-lieferanten.md) §3.1), offener Punkt „Preisfreigabe“ zu jedem Preisvorschlag (A-26), Läger und Verfügbarkeit K-07 (Crate `ppc-lager`, Migration 0008, Doku `docs/lager-kompat.md` im Repository PPCShop). Offen: Abruf über HTTPS/SFTP (wartet auf V-10), XML und EDIFACT PRICAT, Lieferzeit-Historie, virtueller Distributor in ShopTest (Arbeitspaket AP-9).

## Pakete

Ein Paket ist ein eigener Artikel aus einer **Stückliste** vorhandener Produkte und Dienstleistungen. Typen: **Laptop-Paket, Arbeitsplatz-Paket, NAS-Paket, Server-Paket**. Erstellt werden sie in der Admin-App.

| Eigenschaft | Regel |
|---|---|
| Stückliste | Produkte, Mengen, Dienstleistungen (z. B. Einrichtung 2 h), Wahlpositionen (z. B. Monitor A oder B) |
| Preis | automatisch: Summe der Verkaufspreise der Bestandteile ± Paketrabatt bzw. -aufschlag; Mindestaufschlag über das ganze Paket; Neuberechnung bei jeder Preisänderung eines Bestandteils |
| Verfügbarkeit | das Paket ist bestellbar, wenn alle Pflichtbestandteile bestellbar sind |
| Lieferprognose | spätester Bestandteil plus Einrichtungszeit |
| Pflichtangaben | aus den Bestandteilen übernommen, auf der Paketseite je Bestandteil |
| Journal | jede Einheit bleibt mit eigener Seriennummer, eigenen Kosten und eigenem Lieferanten erfasst; der Paketpreis wird nach Verkaufswert auf die Bestandteile aufgeteilt |
| Kundenkreis und Rücktritt | **Pakete nur für Firmen** (O-19, 6.12.2026); für Firmen kein gesetzliches Rücktrittsrecht, Rückgabe nur laut AGB für Unternehmer |

## Kompatibilitätsprüfung

| Stufe | Inhalt |
|---|---|
| Start | Regeln aus Merkmalen: Sockel, Speichertyp und -takt, Formfaktor, Anschlüsse (USB-C, Thunderbolt, DisplayPort), Netzteilleistung, Laufwerksschächte, Betriebssystem. Ergebnis „passt“, „passt nicht“ oder „unbekannt“ mit Begründung. |
| Anzeige | Produktseite (passende Produkte), Warenkorb (Warnung bei Konflikt), Paket-Editor, MCP-Werkzeug `kompatibilitaet_pruefen` |
| Später | KI-Abfrage in natürlicher Sprache. Die KI schlägt vor, die Regel-Engine entscheidet. Antworten werden als „KI-Vorschlag“ gekennzeichnet. |

**Stand der Umsetzung (1.0.29, PPCShop 0.6.0):** Crate `ppc-kompat` mit Merkmalsvorlagen für 14 Kategorien (CPU, Mainboard, Arbeitsspeicher, Gehäuse, Netzteil, Grafikkarte, SSD, Festplatte, Notebook, PC, Monitor, Dockingstation, Peripherie, Software; SV-11). Die Merkmale stehen je Artikel als `jsonb` in `katalog.artikel.merkmale` (GIN-Index) und werden gegen die Vorlage geprüft. Die Regeln selbst stehen im Code und nicht in der Datenbank (Regelwerk `kompat-1`), damit sie getestet, versioniert und im Release signiert sind; Kap. [05](05-daten-postgresql.md) „Kompatibilitätsregeln im Schema `katalog`“ ist so zu lesen, dass dort die Merkmale liegen.

| Regel | „passt nicht“, wenn |
|---|---|
| Sockel | CPU und Mainboard verschiedene Sockel haben |
| Speichertyp, -bauform | der Typ nicht unterstützt wird (KOM-01) oder DIMM und SO-DIMM gemischt werden |
| Speichertakt | nie; ein zu hoher Takt ergibt nur den Hinweis „läuft mit höchstens …“ |
| Steckplätze, Höchstspeicher | mehr Module als Steckplätze oder mehr GB als erlaubt |
| Formfaktor, Grafikkartenlänge | das Gehäuse das Mainboard oder die Karte nicht aufnimmt |
| Netzteil | die Leistung unter dem Bedarf von CPU und Grafikkarten **plus 75 W Grundlast** liegt; unter **20 % Reserve** „passt“ mit Hinweis „reicht knapp“ |
| Laufwerke | mehr Laufwerke (2,5″, 3,5″, M.2) als Plätze |
| Anschlüsse | kein passender Anschluss da ist; Thunderbolt gilt auch als USB-C, eine neuere Thunderbolt-Version auch als ältere |
| Betriebssystem | das Betriebssystem nicht unterstützt wird |

Fehlt ein Merkmal, heißt das Ergebnis „unbekannt“, nie „passt“; das Gesamtergebnis ist der schlechteste Befund; ohne verbindende Regel gibt es keinen Befund. Warenkorb und Paket-Editor warnen nur bei „passt nicht“; Produktseite und Zubehörvorschlag (KOM-02) bieten nur Artikel an, die **sicher** passen.

**Bestätigt von Wolfgang Preier am 11.12.2026:** Grundlast 75 W und Reserve 20 % beim Netzteil.

## Lieferprognose

Aus Lagerstand und Lieferzeit je Quelle, der gemessenen Lieferzeit-Historie je Distributor (Bestellung bis Wareneingang), Feiertagen, Tourenplan bzw. Paketlaufzeit und Einrichtungszeit entsteht ein **voraussichtliches Lieferdatum** mit Spanne. Angezeigt wird es auf der Produktseite (bei Auswahl), im Warenkorb und in der Kasse, nicht in Übersichten und Suchlisten. Abweichungen zwischen Prognose und echter Lieferung fließen in die Historie zurück.

**Übergang bis zur Lieferprognose (bestätigt von Wolfgang Preier am 11.12.2026):** Bis die Prognose mit Woche 9 kommt, zeigt die Verfügbarkeit (K-07, [48](48-admin-aufgaben-lager-lieferanten.md) §3.2) die Spanne „Lieferbar in x bis y Tagen“ mit x = gemeldete Lieferzeit des gewählten Lieferanten und **y = x + 2 Tage** (PPCShop 0.6.0).

## Marktpreise (Crawler)

`ppc-crawl` sammelt Vergleichspreise und zeigt sie in der Admin-App, z. B. „Geizhals, 21.08.2027 16:00, mylemon, 28,90 €“.

| Eigenschaft | Umsetzung |
|---|---|
| Quellen | Lieferanten, Preisvergleichsportale, ausgewählte Mitbewerber; je Quelle ein Konfigurationseintrag |
| Zuordnung | über EAN und Herstellernummer, sonst manuell |
| Gespeichert | Quelle, Anbieter, Preis brutto, Versandkosten, Lieferbarkeit, Zeitpunkt, URL |
| Takt | einstellbar je Quelle, Standard täglich; zufällige Verzögerung |
| Anzeige | Admin-App: Marktpreis-Spalte, Verlauf, Abstand zum eigenen Preis; Hinweis bei Unterbietung über Schwelle |
| Wirkung auf Preise | keine automatische Preisänderung; nur Vorschläge (Schutzregeln gelten) |
| Regeln | nur öffentlich zugängliche Seiten, keine Anmeldung; `robots.txt` und Nutzungsbedingungen je Quelle prüfen (O-33); offizielle Schnittstellen oder Feeds bevorzugen; niedrige Abfragerate, eindeutige Kennung im User-Agent; keine Personendaten |

## Angebote

| Schritt | Umsetzung |
|---|---|
| Anfrage | Formular im Shop, Mail, Telefon oder aus einem Paket heraus |
| Erstellung | Admin-App: Positionen, Pakete, Dienstleistungen, Gültigkeit, Zahlungsbedingungen, Anzahlung; ANGEBOT_ERSTELLT |
| Versand | PDF/A über M-Con mit Link zur Annahme |
| Annahme | online im Kundenkonto (Bestellbutton mit allen Pflichtinformationen) oder schriftlich, dann erfasst PPC |
| Umwandlung | Angebot → Auftrag; bei Serverprojekten Anzahlungsrechnung und Schlussrechnung ([12](12-buchfuehrung-bmd.md)) |

## KI-Hilfsfunktionen

Die KI läuft lokal im Büro und übernimmt Zuordnung von Händlerartikeln, Erkennung von Anomalien, Kandidatenlisten für Pakete, Konfigurationsvorschläge, Kompatibilitätsvorschläge und Textentwürfe ohne Umweltaussagen ohne Nachweis. Sie entscheidet nie über Preise, Belege oder Rechtstexte, bekommt keine Personendaten und hat keinen Schreibzugriff.

Co-Autor: OpenAI Codex

Der Nettolistenpreis führt die Kalkulation. Die Anzeigeform für den gerundeten Endpreis gilt je Markt. Beträge mit der Steuerentscheidung aus Kapitel 12 und demselben Belegmodell rückrechnen. Bei Reverse Charge keine österreichische Umsatzsteuer aufschlagen. Steuersatz, Rundungsdifferenz und Angebotsrevision bei Kauf festhalten.
