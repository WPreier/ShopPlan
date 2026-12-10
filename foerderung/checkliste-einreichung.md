# Checkliste vor dem Einreichen

> **Ab 1.0.24 (10.12.2026) gelten Abschnitt 1 und 2 nicht mehr:** NLnet ist hinfällig (O-103, [README](README.md)). Für FLOSS/fund ist nur noch zu tun: Manifest-URL `https://github.com/WPreier/ppc-sealservice/blob/main/funding.json` im Verzeichnis von FLOSS/fund eintragen (dir.floss.fund/submit) und E-Mail-Adresse im Manifest prüfen.

Stand Plan 1.0.16, 9. Dezember 2026. Was Wolfgang vor dem Absenden der Anträge noch **selbst** entscheiden, eintragen oder erledigen muss. Übersicht: [README](README.md).

## 1. Entscheidungen

| Nr. | Frage | Vorschlag | erledigt |
|---|---|---|---|
| O-95 | Stundensatz in den NLnet-Anträgen | 75 €/h (interner Satz O-83); NLnet fragt in Runde 2 nach der Begründung | ☑ entschieden 9.12.2026 |
| O-96 | Antragsteller: Einzelunternehmen oder GmbH | frei wählbar. NLnet: Einzelunternehmen („SME“); FFG: vorher telefonisch klären, ob das Einzelunternehmen förderfähig ist und wie der Unternehmerlohn angesetzt wird | ☑ entschieden 9.12.2026 |
| O-97 | Reihenfolge | NLnet A, B, C bis **3.1.2027, 12:00 MEZ**; FFG danach | ☑ entschieden 9.12.2026 |
| – | Alle drei NLnet-Anträge einreichen oder nur einen? | alle drei, weil getrennt bewertet; jeder steht für sich | ☐ |
| – | Arbeitstitel der neuen Repositories (`pq-journal`, `evidence-kit`, OpenSim-Commerce) | übernehmen oder eigene Namen | ☐ |

## 2. NLnet (je Antrag A, B, C)

1. ☐ **Sicherheitstoken** anfordern: leere Mail an `token-request@nlnet.nl`; das Token kommt per Mail und gehört ins Formular [T-42].
2. ☐ Formular <https://nlnet.nl/propose/> öffnen, **Thematic call** wählen (A und C: Restack, B: CodeSupply).
3. ☐ Felder aus der jeweiligen Datei kopieren: [A](nlnet/A-restack-pqc-journal.md), [B](nlnet/B-codesupply-embedded-sbom-vex.md), [C](nlnet/C-restack-bank-parcel-simulators.md). Die Zeichenzahl steht unter jedem Feld.
4. ☐ Alle Platzhalter «…» ersetzen (Gründungsjahr, Referenzen, Kontakt, Organisationsart).
5. ☐ **KI-Offenlegung wahrheitsgemäß** ausfüllen: Die Texte wurden mit Claude (Anthropic) aus dem eigenen Plan entworfen und von Wolfgang geprüft. NLnet fragt ob, wie und mit welchen Prompts generative KI verwendet wurde (bis 8.000 Zeichen) und ob der Code KI-Code enthält [T-42].
6. ☐ Für Antrag C: Repository **ShopTest öffentlich** stellen (oder Link zu einem öffentlichen Spiegel).
7. ☐ Bestätigungsmail von NLnet aufbewahren.

## 3. FFG Kleinprojekt

1. ☐ Erstgespräch mit der FFG (Basisprogramm) zu O-96 und zur Abgrenzung mit NLnet [T-44].
2. ☐ eCall-Zugang anlegen.
3. ☐ [Projektbeschreibung](ffg/projektbeschreibung-kleinprojekt.md) in die FFG-Vorlage [T-45] übertragen; Platzhalter füllen (Mitarbeiter, Umsatz, Marktzahlen, Personalkosten nach Kostenleitfaden).
4. ☐ Kostenplan im eCall: Personal nach **tatsächlichen** Kosten, nicht 75 €/h.
5. ☐ Abgrenzungssatz zu NLnet stehen lassen; bei Zusage von NLnet die Zusage beilegen.
6. ☐ Optional Kooperationspartner (Hochschule) für höhere Quote.

## 4. Während der Projekte

- ☐ **Zeiterfassung je Arbeitspaket und Antrag** (z. B. `NLnet-A/T3`, `FFG/AP4`), damit keine Stunde doppelt gefördert wird.
- ☐ Meilensteine mit Link auf Commit oder Release belegen (NLnet zahlt je Meilenstein).
- ☐ Ergebnisse unter Apache-2.0 bzw. CC0 veröffentlichen.

## 5. Anlagen, die allen Anträgen helfen

- [Technische Gesamtbeschreibung](technische-gesamtbeschreibung.md) (Deutsch; bei Bedarf Übersetzung für NLnet)
- Grafik [Zusammenhänge](../diagramme/23_zusammenhaenge_foerderung.png)
- Neuheiten [N-01 bis N-08](../neuheiten/README.md)
- Quellen: [Quellenverzeichnis](../quellen/README.md)
