# Förderunterlagen: NLnet und FFG

Stand: Plan 1.0.15, 9. Dezember 2026. Antragsteller: Ing. Wolfgang Preier (Einzelunternehmen PPC bzw. GmbH, je Antrag festzulegen, **O-96**).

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
| N-02 Journal mit hybriden PQC-Siegeln | **Restack** (Antrag A) | – | vertrauensbildende Technik, eigenständig wiederverwendbar |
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
| [technische-gesamtbeschreibung.md](technische-gesamtbeschreibung.md) | **Technische Beschreibung und Zusammenhänge** des Gesamtsystems: Komponenten, Schnittstellen, Datenflüsse, Abhängigkeiten, Sicherheitsmodell, Standards, Reifegrad. Anlage zu allen Anträgen. |
| [nlnet/A-restack-pqc-journal.md](nlnet/A-restack-pqc-journal.md) | NLnet-Antrag A (Englisch), Feld für Feld |
| [nlnet/B-codesupply-embedded-sbom-vex.md](nlnet/B-codesupply-embedded-sbom-vex.md) | NLnet-Antrag B (Englisch) |
| [nlnet/C-restack-bank-parcel-simulators.md](nlnet/C-restack-bank-parcel-simulators.md) | NLnet-Antrag C (Englisch) |
| [ffg/projektbeschreibung-kleinprojekt.md](ffg/projektbeschreibung-kleinprojekt.md) | FFG-Projektbeschreibung nach Vorlage, Kapitel 1 bis 7 |
| [checkliste-einreichung.md](checkliste-einreichung.md) | Was Wolfgang vor dem Einreichen noch eintragen oder entscheiden muss |

Grafik der Zusammenhänge: [23_zusammenhaenge_foerderung](../diagramme/23_zusammenhaenge_foerderung.png).

## Offene Punkte für die Anträge

| Nr. | Frage | Vorschlag |
|---|---|---|
| O-95 | Stundensatz in den Anträgen | 75 €/h (interner Satz aus O-83); NLnet verlangt den Satz im Budgetfeld und fragt in Runde 2 nach der Begründung |
| O-96 | Antragsteller je Programm | NLnet: Einzelunternehmen oder GmbH als „SME“; FFG: die Gesellschaft, die die Entwicklung durchführt und die Kosten trägt; Förderfähigkeit des Einzelunternehmens vorab mit der FFG klären |
| O-97 | Reihenfolge | NLnet A bis C bis 3.1.2027 einreichen; FFG danach, Abgrenzung mit dem Ergebnis von NLnet abstimmen |
