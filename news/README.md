# Neuheiten: Verfahren für Förderanträge (Förder-Baukasten)

Stand: Plan 1.0.14, 9. Dezember 2026. Verantwortlich: Ing. Wolfgang Preier, Penguin Power Communication (PPC), Pilgersdorf.

## Wozu dieser Ordner da ist

Der Plan für PPCShop ist groß (47 Kapitel). Ein Förderantrag braucht aber meist nur einen Teil davon, und Gutachter wollen schnell sehen: **Was ist hier neu? Was gibt es noch nicht als Open Source? Was bringt es anderen?**

Deshalb sind die Verfahren, die es nach unserer Recherche **so nicht als Open Source gibt**, hier als **eigene, in sich geschlossene Dokumente** herausgelöst. Jedes Dokument

- lässt sich **allein** vorlegen (es erklärt seine Begriffe selbst und verweist nur zur Vertiefung auf Kapitel des Plans);
- folgt **demselben Aufbau** (unten), damit Gutachter mehrere Dokumente leicht vergleichen können;
- nennt den **Stand der Technik mit Quellen** ([Quellenverzeichnis](../sources/README.md)) und sagt ehrlich, was es schon gibt;
- schätzt den **Reifegrad (TRL)** nach der Definition der Europäischen Kommission [T-30] und den **Aufwand** in Modulwochen aus [Kap. 17](../docs/17-umsetzungsplan.md);
- nennt die **Lizenz**: Der Code von PPCShop steht unter Apache-2.0, die Dokumentation unter CC0 (Repository PPCShop), ShopPlan ist öffentlich.

**Wichtig für die Wortwahl:** Aussagen wie „gibt es nicht als Open Source“ sind immer als **„nach unserer Recherche vom <Datum> nicht bekannt“** formuliert und nennen, wonach gesucht wurde. So bleibt der Antrag ehrlich, auch wenn morgen jemand etwas Ähnliches veröffentlicht.

## Die Neuheiten im Überblick

| Nr. | Verfahren | Kurz gesagt | Kapitel im Plan | TRL heute → Ziel |
|---|---|---|---|---|
| [N-01](N-01-gebundene-kasse.md) | **Gebundene Kasse mit Prüfkette und Änderungsdialog** | Der Kunde bestellt genau das, was er gesehen hat; jede Änderung seit dem Anzeigen wird erklärt, mit allen Folgen | 47 (A-05), 42 | 2 → 7 |
| [N-02](N-02-journal-pqc-siegel.md) | **Geschäftsjournal in derselben Transaktion mit hybriden Post-Quanten-Siegeln** | Jeder Geschäftsvorfall ist nachträglich unveränderbar und auch gegen künftige Quantenrechner geschützt nachweisbar | 06, 40 | 3 → 7 |
| [N-03](N-03-uebergabe-qr-passkey.md) | **Übergabe mit QR-Code ohne Personendaten und Passkey-Bestätigung im Browser** | Lieferung ohne App, ohne Datenleck am Paket, mit fälschungssicherem Nachweis | 09, 41 | 2 → 7 |
| [N-04](N-04-b2b-freigaben.md) | **Zweistufige B2B-Freigabe: Freigaberecht je Account und kumulierte Lieferanten-Bestellgrenze** | Firmen steuern, wer was bestellen darf; der Händler begrenzt sein Risiko; beides in einem Ablauf mit Fristen | 35, 08, 47 (A-07, A-08) | 2 → 7 |
| [N-05](N-05-herstellerpflichten-kmu.md) | **Herstellerpflichten-Werkbank für Kleinstunternehmen** | CRA, Verpackungsverordnung, KI-Verordnung, Produktsicherheit als laufende Abläufe im Shop statt als Papier | 44, 45, 46 | 2 → 6 |
| [N-06](N-06-simulatoren-bank-paket.md) | **Realistische Simulatoren für EBICS-Bank und Paketdienst mit gesteuerter Uhr** | Zahlungs- und Versandfehler gefahrlos testen, Fristen von Wochen in Sekunden | 31, ShopTest | 4 → 7 |
| [N-07](N-07-rueckfall-vertrag.md) | **Rückfall-Vertrag für Geschäftsabläufe** | Jeder Ablauf hat Abbruch, Zeitüberschreitung, Fehler und Abschluss vorab festgelegt, prüfbar und getestet | 47, 40 | 2 → 7 |
| [N-08](N-08-lokale-ki-gepruefte-werkzeuge.md) | **Lokale, optionale KI mit geprüften Werkzeugen** | KI hilft beim Verkauf, ohne Kundendaten abzugeben, ohne Preise zu erfinden und ohne selbst zu handeln | 34, 04 | 3 → 6 |

## Wie man einen Antrag zusammenstellt

| Förderziel (Beispiele) | passende Dokumente | dazu aus dem Plan |
|---|---|---|
| Quelloffene Infrastruktur, Vertrauen, Sicherheit (z. B. NLnet NGI Zero [T-36]) | N-02, N-06, N-07 | Kap. 06, 40, 41, 46 |
| Digitalisierung von Kleinstunternehmen, E-Commerce | N-01, N-04, N-03 | Kap. 00, 35, 42, 47 |
| Cybersicherheit und Regelkonformität (CRA, NIS-2) | N-05, N-02 | Kap. 44, 46 |
| Kreislaufwirtschaft, Verpackung | N-05 | Kap. 45 |
| Vertrauenswürdige KI | N-08 | Kap. 34, 44 (Abschnitt 8) |

Für jeden Antrag empfohlen: das jeweilige N-Dokument, die [Übersicht (Kap. 00)](../docs/00-uebersicht.md), das [Quellenverzeichnis](../sources/README.md) und, wenn Gutachter das Ganze sehen wollen, das [Gesamtdokument](../overview/shopplan-gesamt.md). Für Leser ohne Fachwissen gibt es die Buchfassung [„Einfach erklärt“](../book/README.md).

## Aufbau jedes Neuheiten-Dokuments

1. **Kurzfassung** (fünf Sätze, auch für Nicht-Fachleute)
2. **Problem** (wer hat es, wie oft, was kostet es)
3. **Stand der Technik** (was es gibt, mit Quellen; was fehlt)
4. **Lösung** (wie es funktioniert, Schritt für Schritt)
5. **Was daran neu ist** (in nummerierten Punkten, einzeln prüfbar)
6. **Nutzen** (für PPC, für andere Kleinstunternehmen, für Kunden, für Europa)
7. **Reifegrad und Arbeitspakete** (TRL heute und Ziel, Modulwochen, Abnahmekriterien)
8. **Risiken und Grenzen**
9. **Offenheit** (Lizenz, Wiederverwendbarkeit, Schnittstellen)
10. **Verweise** (Kapitel des Plans, Quellen)
