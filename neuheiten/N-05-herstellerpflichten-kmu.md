# N-05 Herstellerpflichten-Werkbank für Kleinstunternehmen

Teil des Förder-Baukastens ([Übersicht](README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 44](../docs/44-herstellerpflichten-konformitaet.md), [45](../docs/45-ppwr-verpackung.md), [46](../docs/46-lieferkette-sicherheitsnachweise.md).

## 1. Kurzfassung

Wer in der EU Geräte zusammenbaut, Software ausliefert oder Waren verpackt versendet, ist **Hersteller** mit vielen Pflichten: Cyberresilienz-Verordnung [EU-CRA], Verpackungsverordnung [EU-PPWR], Produktsicherheit [EU-GPSR], Elektro- und Batterierecht [EU-BATTERIEN], KI-Verordnung [EU-KI] und weitere. Große Firmen haben dafür Abteilungen, Kleinstunternehmen haben einen Ordner. PPCShop baut diese Pflichten als **laufende Abläufe** in den Shop ein: Herstellerakte je Modell, Serienprüfung beim Bau, Pflichtangaben im Katalog, Rückruf-Assistent, eingebettete Stücklisten (SBOM), Schwachstellen- und Vorfallablauf mit Meldefristen, Verpackungsdaten am Packplatz und ein gemeinsamer Pflichtenkalender.

## 2. Problem

- PPC hat am 8.12.2026 entschieden, **alle** bekannten und künftigen EU-Regeln einzubauen, auch wo für kleine Firmen Erleichterungen gelten ([Kap. 44](../docs/44-herstellerpflichten-konformitaet.md)).
- Fristen sind kurz: Eine aktiv ausgenutzte Schwachstelle in einem Produkt mit digitalen Elementen ist binnen **24 Stunden** frühzuwarnen (Art. 14 [EU-CRA], anwendbar ab 11.9.2026; [recht/README.md](../recht/README.md)).
- Die Pflichten überschneiden sich (Seriennummer, Lieferant, Verpackung, Software-Version) und liegen in verschiedenen Systemen.

## 3. Stand der Technik

- Für Stücklisten und Schwachstellen gibt es offene Standards und Werkzeuge: CycloneDX [T-21], OpenVEX [T-22], SLSA [T-23], Reproducible Builds [T-24].
- Für Verpackungs- und Elektromeldungen gibt es Behördenportale und kommerzielle Dienstleister.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Software, die Herstellerpflichten aus CRA, PPWR, GPSR, Batterie- und Elektrorecht und KI-Verordnung als Abläufe eines Shops bzw. einer Warenwirtschaft für Kleinstunternehmen zusammenführt) ist uns **keine** solche Software bekannt; es gibt Einzelwerkzeuge.

## 4. Lösung

| Baustein | Was er tut | Kapitel |
|---|---|---|
| Herstellerakte | je Modell: Rolle, Rechtsakte, technische Unterlagen, Konformitätserklärung, Aufbewahrung 10 Jahre | 44 §5 |
| Abläufe H-01 bis H-14 | Modellfreigabe, Bau mit Serienprüfung, Marktbeobachtung, Rückruf, Lieferantenprüfung, Registrierungen, Mengenmeldungen, Regelungsradar, Support-Ende, KI-Einsatz | 44 §6, §8 |
| Lieferkette | eingebettete SBOM, CycloneDX, OpenVEX, signierte und reproduzierbare Builds, Sicherheitsakte je Release, Update-Nachweise | 46 |
| Schwachstellen SW-01 bis SW-08, Vorfälle VF | mit Fristen 24 h / 72 h / Abschluss, koordinierter Offenlegung | 46 §7, §8 |
| Verpackung P-xx | Packplatz mit Kartonvorschlag und Leerraum, Mehrweg, Mengenmeldung | 45 |
| Pflichtenkalender | alle Fristen aus allen Kapiteln an einem Ort, als Aufgaben in der Admin-App | 46 §9 |
| Wirkung auf den Verkauf | Rückruf sperrt Artikel sofort in allen offenen Kassen (K-02) | 47 §19 |

## 5. Was daran neu ist

1. **Ein Datenmodell** für alle Herstellerpflichten, verbunden mit Seriennummern aus dem unveränderlichen Journal (N-02).
2. Pflichten als **Abläufe mit Fristen und Rückfällen**, nicht als Checklisten.
3. **Wirkung bis in die Kasse**: Sicherheitsereignisse sperren Verkauf sofort.
4. Zuschnitt auf **Kleinstunternehmen** (ein bis wenige Personen).

## 6. Nutzen

Senkt die Hürde für kleine europäische Hersteller und Händler, regelkonform zu bleiben; stärkt die Ziele von [EU-CRA] und [EU-PPWR] gerade dort, wo Ressourcen fehlen.

## 7. Reifegrad und Arbeitspakete

TRL heute **2**, Ziel **6** (Pilotbetrieb bei PPC) [T-30]. Modulwochen H1 und H2 des Plans, Abnahme HER-, PPW- und LKS-Szenarien in [tests/szenarien.md](../tests/szenarien.md).

## 8. Risiken und Grenzen

Rechtsänderungen (z. B. Omnibus-Verfahren) verändern Pflichten laufend; deshalb der vierteljährliche Regelungsradar H-08. Die Werkbank ersetzt keine Rechtsberatung.

## 9. Offenheit

Apache-2.0; Pflichtenregister als maschinenlesbare Tabelle ([recht/quellen.tsv](../recht/quellen.tsv)), CC0.

## 10. Verweise

Kapitel [44](../docs/44-herstellerpflichten-konformitaet.md), [45](../docs/45-ppwr-verpackung.md), [46](../docs/46-lieferkette-sicherheitsnachweise.md). Quellen: [EU-CRA], [EU-PPWR], [EU-GPSR], [EU-BATTERIEN], [EU-KI], [T-21] bis [T-24].
