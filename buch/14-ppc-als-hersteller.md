# 14 PPC als Hersteller: Pflichten für Geräte und Software

**Das Wichtigste in einem Satz:** Wer Geräte zusammenbaut oder Software ausliefert, ist Hersteller und muss Sicherheit, Dokumentation und Meldungen über die ganze Lebensdauer sicherstellen; PPC baut diese Pflichten als Abläufe in den Shop ein.

## Warum ist PPC Hersteller?

PPC baut zum Beispiel PCs und Server aus Einzelteilen zusammen und entwickelt eigene Software. Damit ist PPC **Hersteller** mit allen Pflichten. Am 8.12.2026 hat Wolfgang Preier entschieden, **alle** bekannten und künftigen EU-Regeln einzubauen, auch dort, wo es für kleine Firmen Erleichterungen gibt.

## Die wichtigsten Regeln (Auswahl)

| Regel | Worum es geht |
|---|---|
| **Cyberresilienz-Verordnung** [EU-CRA] | Geräte und Software mit „digitalen Elementen“ müssen sicher gebaut, mit Updates versorgt und Schwachstellen gemeldet werden; ab 11.9.2026 gelten die Meldepflichten |
| **Produktsicherheit** [EU-GPSR] | Herstellerangaben, Warnhinweise, Rückrufe |
| **Elektro- und Batterierecht** [EU-BATTERIEN], [AT-EAGVO] | Registrierung, Rücknahme, Meldungen |
| **Verpackungsverordnung** [EU-PPWR] | siehe Kapitel 15 |
| **KI-Verordnung** [EU-KI] | siehe Kapitel 16 |
| **Ökodesign** [EU-ESPR] | Energie, Reparierbarkeit, Ersatzteile |

## Was der Shop dafür tut

- **Herstellerakte** je Modell: welche Regeln gelten, technische Unterlagen, Konformitätserklärung (aufbewahrt 10 Jahre).
- **Serienprüfung** beim Bau: jede Teil-Seriennummer wird gescannt und dem Gerät zugeordnet.
- **Stückliste für Software (SBOM):** Jedes Programm trägt eine Liste aller enthaltenen Bausteine im Format CycloneDX [T-21]. Wird in einem Baustein eine Lücke bekannt, sieht PPC sofort, welche Programme betroffen sind.
- **Schwachstellen-Ablauf:** Eingang, Bewertung, Veröffentlichung einer Aussage („betroffen“ oder „nicht betroffen“, OpenVEX [T-22]), Meldung, Behebung, Information der Kunden. Bei einer **aktiv ausgenutzten** Lücke muss binnen **24 Stunden** eine Frühwarnung an die Behörden gehen.
- **Nachvollziehbare Builds:** Programme werden so gebaut, dass jeder aus dem Quellcode genau dasselbe Ergebnis erzeugen kann (Reproducible Builds [T-24]), und sie werden digital signiert.
- **Rückruf-Assistent:** Muss ein Produkt zurückgerufen werden, sperrt der Shop es sofort in allen offenen Kassen und findet über die Seriennummern alle Käufer.
- **Pflichtenkalender:** alle Fristen aus allen Regeln an einem Ort.

## Merke

- Hersteller sein heißt: Verantwortung für die ganze Lebensdauer eines Produkts.
- Eine Stückliste der Software zeigt sofort, wen eine neue Sicherheitslücke betrifft.

## Zum Nachdenken

1. Warum sollte ein Hersteller Sicherheitslücken melden, statt sie still zu beheben?
2. Was hat eine Stückliste für Software mit einer Zutatenliste auf Lebensmitteln gemeinsam?

**Genauer im Plan:** [Kap. 44](../docs/44-herstellerpflichten-konformitaet.md), [Kap. 46](../docs/46-lieferkette-sicherheitsnachweise.md), [Kap. 29](../docs/29-transparenz-cra.md), [Neuheit N-05](../neuheiten/N-05-herstellerpflichten-kmu.md).
