# Förderunterlagen: NLnet und FFG

Stand: Plan 1.0.16, 9. Dezember 2026. Antragsteller: Ing. Wolfgang Preier (NLnet: Einzelunternehmen PPC; FFG: Einzelunternehmen oder GmbH nach FFG-Erstgespräch; entschieden O-96).

> **Stand 1.0.24 (10.12.2026): NLnet ist hinfällig.** NLnet nimmt keine Anträge an, bei denen generative KI beim Schreiben oder Entwickeln mitarbeitet [T-46]; hier ist beides der Fall. Die Anträge A, B und C bleiben nur als Archiv. **Entscheidung Wolfgang Preier (10.12.2026, 01:26): nur FLOSS/fund, sonst Eigenfinanzierung.** Umgesetzt mit `funding.json` im Repository ppc-sealservice (Projekte PPC-Seals, PPCShop PQ-Journal, ShopTest-Simulatoren) und Verweisen in den Repositories. Übersicht aller geprüften Programme: [foerderlandschaft.md](foerderlandschaft.md). Die FFG-Projektbeschreibung bleibt als Reserve; die FFG erlaubt KI bei Anträgen ausdrücklich [T-47].

Dieser Ordner enthält die **antragsfertigen Texte** für zwei Förderwege. Er baut auf dem [Förder-Baukasten](../neuheiten/README.md) (N-01 bis N-08) auf und ergänzt, was Gutachter zusätzlich verlangen: **technische Beschreibung, Zusammenhänge der Teile, Arbeitspakete, Abgrenzung zwischen den Anträgen**.

## Die Förderwege im Überblick (Recherche 9.12.2026)

| | NLnet (NGI, EU-Mittel) | FFG Basisprogramm Kleinprojekt (Österreich) |
|---|---|---|
| Programme | **Restack** (offener Internet-Stack; ausdrücklich auch Lieferketten-Sicherheit, Reproduzierbarkeit, vertrauensbildende Technik) und **CodeSupply** (Software-Metadaten: Herkunft, Lizenz, Schwachstellen) [T-40], [T-41] | Kleinprojekt für KMU, themenoffen [T-44] |
| Frist | **3. Jänner 2027, 12:00 MEZ** (nächste Runde danach alle zwei Monate üblich) [T-42] | **laufend** einreichbar [T-44] |
| Höhe | **5.000 bis 50.000 €** für den ersten Antrag; bis 150.000 € je Vorhaben nach erfolgreichen kleineren Projekten [T-43] | bis **60 %** der förderbaren Kosten (Kleinunternehmen 45 %, mit Kooperation bis 60 %), höchstens **90.000 €** Förderung, Laufzeit 1 bis 18 Monate [T-44] |
| Sprache | **Englisch** | Deutsch |
| Bewertung | technische Exzellenz und Machbarkeit 30 %, Relevanz, Wirkung, strategisches Potenzial 40 %, Kosteneffizienz 30 %; Schwelle 5,0 von 7 [T-43] | Qualität des Vorhabens, Eignung, Nutzen und Verwertung; häufigster Ablehnungsgrund: unterschätzte Entwicklungsschwierigkeit (Risiko) [T-45] |
| Pflicht | Ergebnisse unter freier oder Open-Source-Lizenz; **KI-Offenlegung** im Formular (ob und wie generative KI beim Schreiben verwendet wurde) [T-42] | Projektbeschreibung nach FFG-Vorlage (Kapitel 1 bis 7), Kostenplan im eCall [T-45] |
| Ausschluss | Restack: KI-Projekte ausdrücklich nicht im Umfang [T-40] | Doppelförderung derselben Kosten |

## Welcher Teil wohin

| Neuheit | NLnet | FFG | Begründung |
|---|---|---|---|
| N-02 Journal mit hybriden PQC-Siegeln und offener Siegeldienst PPC-Seals (Kap. 49) | **Restack** (Antrag A, Fassung 2: 45.000 €) | – | vertrauensbildende Technik, eigenständig wiederverwendbar |
| N-05 / Kap. 46 eingebettete SBOM, OpenVEX, Update-Nachweise | **CodeSupply** (Antrag B) | – | Software-Metadaten, Herkunft, Schwachstellen |
| N-06 Simulatoren Bank und Paketdienst | **Restack** (Antrag C) | – | offene Standards (ISO 20022, EBICS), Testbarkeit, Interoperabilität |
| N-01 gebundene Kasse | – | **FFG** | Kernentwicklung des Shops, hohes Entwicklungsrisiko |
| N-03 Übergabe mit QR und Passkey | – | **FFG** | wie oben |
| N-04 zweistufige B2B-Freigabe | – | **FFG** | wie oben |
| N-07 Rückfall-Vertrag | – | **FFG** | wie oben |
| N-08 lokale KI | – | FFG (optionales Arbeitspaket) | bei NLnet Restack nicht im Umfang |

**Keine Doppelförderung:** Jede Arbeitsstunde gehört genau einem Antrag. Die NLnet-Anträge betreffen eigenständige, wiederverwendbare Bibliotheken und Werkzeuge; der FFG-Antrag betrifft die Geschäftsabläufe des Shops, die diese Bibliotheken **nutzen**, aber nicht entwickeln. Die Abgrenzung steht in jedem Antrag ausdrücklich.

## Inhalt

| Datei | Zweck |
|---|---|
| [foerderlandschaft.md](foerderlandschaft.md) | **Neu 1.0.24:** geprüfte Förderprogramme weltweit (10.12.2026), Haltung zu KI, Entscheidung |
| [technische-gesamtbeschreibung.md](technische-gesamtbeschreibung.md) | **Technische Beschreibung und Zusammenhänge** des Gesamtsystems: Komponenten, Schnittstellen, Datenflüsse, Abhängigkeiten, Sicherheitsmodell, Standards, Reifegrad. Anlage zu allen Anträgen. |
| [nlnet/A-restack-pqc-journal.md](nlnet/A-restack-pqc-journal.md) | NLnet-Antrag A (Englisch), Feld für Feld; Fassung 2 mit PPC-Seals |
| [nlnet/A-lesefassung.md](nlnet/A-lesefassung.md) | Lesefassung von Antrag A auf Deutsch: Änderungen, Arbeitspakete, was Wolfgang prüfen muss |
| [nlnet/B-codesupply-embedded-sbom-vex.md](nlnet/B-codesupply-embedded-sbom-vex.md) | NLnet-Antrag B (Englisch) |
| [nlnet/C-restack-bank-parcel-simulators.md](nlnet/C-restack-bank-parcel-simulators.md) | NLnet-Antrag C (Englisch) |
| [ffg/projektbeschreibung-kleinprojekt.md](ffg/projektbeschreibung-kleinprojekt.md) | FFG-Projektbeschreibung nach Vorlage, Kapitel 1 bis 7 |
| [checkliste-einreichung.md](checkliste-einreichung.md) | Was Wolfgang vor dem Einreichen noch eintragen oder entscheiden muss |

Grafik der Zusammenhänge: [23_zusammenhaenge_foerderung](../diagramme/23_zusammenhaenge_foerderung.png).

## Entscheidungen für die Anträge (9.12.2026)

| Nr. | Frage | Entscheidung |
|---|---|---|
| O-95 | Stundensatz | **75 €/h** in allen NLnet-Budgets (bei der FFG zählen die tatsächlichen Personalkosten) |
| O-96 | Antragsteller | **frei wählbar**, beide Firmen gehören Wolfgang Preier; NLnet über das Einzelunternehmen, FFG nach Erstgespräch |
| O-97 | Reihenfolge | ~~NLnet A, B, C bis 3.1.2027, danach FFG~~ **ersetzt 10.12.2026 (O-103): kein NLnet, nur FLOSS/fund, sonst Eigenfinanzierung** |
