# N-08 Lokale, optionale KI mit geprüften Werkzeugen

Teil des Förder-Baukastens ([Übersicht](README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 34](../docs/34-ki-lokal.md), [Kap. 44, Abschnitt 8](../docs/44-herstellerpflichten-konformitaet.md).

## 1. Kurzfassung

PPCShop nutzt ein **lokal betriebenes** offenes Sprachmodell für Suche, Angebotstexte und Hilfen. Die KI ist **optional**: Fällt sie aus, läuft alles weiter. Sie **rechnet keine Preise**, **trifft keine Zusagen** und **handelt nicht selbst**: Preise, Bestände und Termine kommen aus der Geschäftslogik; jede Zahl im KI-Text wird nach dem Erzeugen gegen die übergebenen Daten geprüft, sonst gilt die Standardvorlage. Zugriff auf Shop-Daten erfolgt über das Model Context Protocol [T-25] mit Werkzeugen, die nur lesen oder Entwürfe anlegen. Kunden erfahren immer, wenn sie mit einer KI sprechen (Art. 50 [EU-KI]).

## 2. Problem

Kleine Händler wollen KI nutzen, ohne Kundendaten an Dritte zu geben, ohne erfundene Preise zu riskieren und ohne Pflichten aus der KI-Verordnung zu verletzen.

## 3. Stand der Technik

Lokale Modelle und Laufzeiten sind verfügbar (z. B. ollama, MIT-Lizenz); Vektorsuche in PostgreSQL mit pgvector; MCP als offener Standard für Werkzeuge [T-25]. **Nach unserer Recherche vom 9.12.2026** ist uns keine quelloffene Shop-Software bekannt, die KI-Texte systematisch auf **nicht gedeckte Zahlen** prüft und KI-Ergebnisse nur als strukturierte, von der Geschäftslogik geprüfte Entwürfe zulässt.

## 4. Lösung

1. KI-VM im eigenen Rechenzentrum, nur intern erreichbar; Dienst `ppc-ki` als einzige Stelle mit Modellzugang.
2. **Zahlenprüfung** jedes KI-Textes gegen die übergebenen Daten.
3. **Strukturierte Ergebnisse** (Artikel-IDs, Mengen) statt freier Texte für alles, was zu Bestellungen oder Angeboten führt; ppc-core prüft.
4. **Fremde Texte sind Daten** (Schutz gegen Prompt-Injection), keine Schreibwerkzeuge, keine Geheimnisse.
5. **Prüfsatz** vor jedem Modellwechsel; altes Modell bleibt als Rückfall.
6. Pflichten nach [EU-KI]: Kennzeichnung, KI-Kompetenz, Abläufe H-11 bis H-14.

## 5. Was daran neu ist

1. **Zahlenprüfung** als feste Schranke für KI-Texte im Handel.
2. KI ausschließlich als **Entwurfs-Werkzeug** mit Rückfall auf Vorlagen.
3. Verbindung von KI-Betrieb und **KI-Verordnungs-Abläufen** im selben System.

## 6. Nutzen

Vertrauenswürdige KI im Kleinhandel, datensparsam und rechtskonform; Vorlage für andere KMU.

## 7. Reifegrad und Arbeitspakete

TRL heute **3**, Ziel **6** [T-30]. Woche 18 (lokale KI) und 19 (Angebots-Konfigurator) des Plans.

## 8. Risiken und Grenzen

Ohne GPU ist die KI langsam (Kap. 34); Modellqualität auf Deutsch schwankt; die Zahlenprüfung verhindert falsche Zahlen, nicht ungeschickte Formulierungen.

## 9. Offenheit

Apache-2.0; Prüfsatz und Vorlagen CC0.

## 10. Verweise

Kapitel [34](../docs/34-ki-lokal.md), [04](../docs/04-dienste-api-mcp.md), [44](../docs/44-herstellerpflichten-konformitaet.md). Quellen: [EU-KI], [T-25].
