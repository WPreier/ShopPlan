# 23 Gestaltung und Bedienung

## Vorgaben, die noch fehlen

Logo, Farben, Schriften und Bildsprache liefert PPC. Bis dahin entsteht ein schlichtes, gut lesbares Layout, das sich über CSS-Variablen anpassen lässt.

**Belege (bestätigt von Wolfgang Preier am 16.12.2026):** Bis zur Vorgabe von PPC tragen die Belege oben rechts die Wortmarke „PPC“ mit „Penguin Power Communication“, Akzentfarbe Dunkelblau `#1f4e79` und die Schrift Source Sans 3 ([12](12-buchfuehrung-bmd.md), PPCShop `vorlagen/belege/beleg.typ`). Ein Logo ersetzt die Wortmarke, sobald es als Datei vorliegt.

## Seitenaufbau

| Bereich | Inhalt |
|---|---|
| Kopf | Logo, Suche, Kategorien, Pakete, Hosting und Abos, Konto, Warenkorb, Umschalter „Preise netto/brutto“ |
| Fuß | Impressum, AGB, Datenschutz, **Vertrag widerrufen**, Versand und Lieferung, Zahlung und Rabatte, Rücknahme und Entsorgung, Barrierefreiheit, Siegel, Open Source |

## Seiten

| Seite | Inhalt |
|---|---|
| Start | Schwerpunkte (Pakete, aktuelle Systeme, Hosting), Vertrauenselemente (Zustellung durch PPC, öffentliche Siegel) |
| Kategorie | Liste mit Bild, Kerndaten, Preis netto und brutto, Lagerstatus; **keine Lieferprognose** in Listen; Filter und Sortierung serverseitig |
| Suche | Volltext und Filter, serverseitig gerendert |
| Produkt | Bildergalerie (bis 10 Bilder), **3D-Ansicht**, Beschreibung, technische Daten, Pflichtblöcke, Preis netto und brutto, **Rabatte je Zahlart**, **Lieferprognose**, Kompatibilität, Varianten (mit/ohne Netzteil), Alarm setzen, in den Warenkorb |
| Paket | Bestandteile mit Bild und Pflichtangaben, Wahlpositionen, Paketpreis, Ersparnis gegenüber Einzelkauf, Lieferprognose |
| Vergleich | bis vier Produkte nebeneinander |
| Hosting und Abos | Tarife, Laufzeiten, Kündigungsfristen, SLA, Bestellung oder Angebotsanfrage |
| Warenkorb | Positionen, Lieferprognose je Position und gesamt, Kompatibilitätswarnungen, Rabatte je Zahlart, Hinweis auf Rücknahme von Altgeräten |
| Kasse | Adressen, Lieferart, Zahlart mit Rabatt, alle Pflichtinformationen, „Zahlungspflichtig bestellen“ |
| Konto | Kundenakte ([20](20-kundenkonto.md)) |
| Widerruf | Formular ohne Anmeldung |
| Siegel | Liste der öffentlichen Siegel mit Prüfanleitung |

## 3D-Ansicht

GLB-Modell mit einem selbst gehosteten Viewer (`<model-viewer>`). Laden erst auf Klick („3D ansehen“), damit die Seite schnell bleibt. Ohne JavaScript oder WebGL bleiben die Bilder. Auf iPhone optional AR-Ansicht (USDZ), später.

## Preisanzeige

Firmen sehen den Nettopreis groß und den Bruttopreis klein, Privatkunden umgekehrt. Der Umschalter im Kopf merkt sich die Wahl ohne Cookie (in der URL bzw. im lokalen Speicher des Browsers). Für Verbraucher ist der Bruttopreis immer sichtbar (PrAG).

## Barrierefreiheit

Ziel ist **WCAG 2.2 Stufe AA** für Shop, Konto, Kasse und Zustell-Signierseite. Die Rechtsprüfung nach O-27 trennt Dienstleistung und Produkte. Für die Bedienprüfung gilt:
- Bedienung vollständig per Tastatur, sichtbarer Fokus
- Kontraste nach AA, skalierbare Schrift
- Alternativtexte für alle Bilder, Beschreibung statt nur 3D
- Formulare mit Beschriftungen und verständlichen Fehlermeldungen
- keine Zeitlimits außer bei Sicherheit (Sitzung), dann mit Verlängerung
- Erklärung zur Barrierefreiheit im Fuß

Geprüft mit axe-core in jedem Testlauf (BAR-01 ff.) und einmal je Start manuell mit Screenreader.

## Mobil

Alle Seiten responsiv; Kasse und Signierseite zuerst für das Handy gestaltet.

Co-Autor: OpenAI Codex
