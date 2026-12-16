# Testkonzept PPCShop

Der Index erkennt eigenständige Testdateien und Testverzeichnisse, auch Verweise in Kommentaren. Rust-Inline-Tests werden nur mit einer eigenen Kommentarzeile `// Szenario ID` direkt vor dem Testattribut erkannt. Prüfskripte im Verzeichnis ci werden ebenfalls durchsucht. Als Pfad den tatsächlichen Checkout angeben, beispielsweise ../ShopTest oder ../shoptest. Ganze IDs sind erforderlich, Bereiche werden im Quelltext nicht aufgefächert. JSON-Schlüssel `referenziert` ersetzt `automatisiert`. Exit 1 bedeutet fehlende A-Verweise. Ein erfolgreicher Indexlauf ersetzt keinen CI-Testbericht. Regression mit `node tests/abdeckung.test.mjs`.

Stand 5.12.2026

Ziel: **Jede Funktion, jede API und jedes MCP-Werkzeug wird automatisch geprüft**, vom einzelnen Rechenschritt bis zum vollständigen Ablauf Suche → Kauf → Zahlung → Zustellung → Rückgabe → Gutschrift → Buchhaltungsexport. Zusätzlich prüft ein KI-Agent den Shop wie ein Kunde und wie ein Prüfer und meldet Abweichungen. Die externe Sicherheitsprüfung führt PPC selbst durch. Die automatischen Tests liefern ihr die Grundlage.

## Dateien

| Datei | Inhalt |
|---|---|
| `README.md` | dieses Konzept |
| [`szenarien.md`](szenarien.md) | Katalog aller Ende-zu-Ende-Szenarien mit IDs, Erwartung und Rechtsbezug |
| [`abdeckung.mjs`](abdeckung.mjs) | Testquellen-Index für PPCShop und ShopTest, keine Aussage zum Testerfolg (`node tests/abdeckung.mjs ../PPCShop ../ShopTest --nur-fehlend`); ersetzt die Handprotokolle (Vorgabe 16.12.2026) |
| [`testclient.md`](testclient.md) | Entwurf von `ppc-testclient` (CLI) und `ppc-test-mcp` (Werkzeuge für KI-Agenten) |
| [`ki-pruefprompt.md`](ki-pruefprompt.md) | Prompt, mit dem ein KI-Agent alle Aspekte des Shops prüft |

## Testebenen

| Ebene | Was | Werkzeug | Wann |
|---|---|---|---|
| 1 Einheit | Funktionen, Kalkulation, Steuerlogik, Rundung, Hash-Kette, Parser | `cargo test`, `proptest` (Eigenschaftstests), xUnit für .NET | jeder Commit |
| 2 Fuzzing | alle Parser für Fremdeingaben: HTTP in seda, BuErf, camt.053, EDIFACT, Feeds, Manifeste | `cargo-fuzz` | nächtlich |
| 3 Modul | ein Dienst mit echter Datenbank: PostgreSQL, Mailpit als Container | `testcontainers` (Rust) | jeder Commit |
| 4 Vertrag | jede API gegen ihre OpenAPI-Beschreibung, positiv und negativ (falsche Typen, fehlende Felder, zu große Werte) | `ppc-testclient contract` | jeder Commit |
| 5 Ende-zu-Ende API | alle Szenarien über HTTP gegen Staging | `ppc-testclient run` | nach jeder Auslieferung auf Staging |
| 6 Ende-zu-Ende Oberfläche | Browser (Shop, Zustellseite), Windows-App | Playwright (JavaScript), FlaUI (C#) | nach jeder Auslieferung auf Staging |
| 7 Barrierefreiheit | jede Seitenvorlage | axe-core über Playwright | nach jeder Template-Änderung |
| 8 Last | 200 gleichzeitige Besucher, 20 gleichzeitige Bestellungen, seda-Speicherbudget | `goose` (Rust) | vor jedem Start und monatlich |
| 9 KI-Prüfung | erkundendes Testen aller Szenarien, Rechtsprüfung der Seiten | KI-Agent mit `ppc-test-mcp` und Browser | wöchentlich und vor jedem Start |
| 10 Sicherheit | Selbstangriff `ppc-angriff` (automatisch) und Angriffstag je Angreifer (von Hand), [32](../docs/32-selbstangriff-sicherheit.md) | ShopTest, `testssl.sh`, `nuclei`, `ffuf`; Grundlage: Ebenen 2, 4, 5 | automatisch in jedem Gesamttest; von Hand vierteljährlich |
| 11 Rauchtest | IF-01 und IF-03 bis IF-30 je nach Vertrag mit Simulator, Testinstanz oder synthetischer Probe, [31](../docs/31-schnittstellentests-risiko.md) | ShopTest | **nach jeder Änderung**, unter 10 Minuten; in der Produktion alle 5 Minuten als Probe |
| 12 Gesamttest | kompletter Ablauf mit virtuellen Systemen, [26](../docs/26-gesamttest.md) | ShopTest | vor Start, Monats-Release und Umbau, jede Nacht; bei Fehlerbehebungen nur bei Hinweis auf andere Teile |
| 13 Rückfalltest | Update und Rückfall auf die Vorversion, [36](../docs/36-release-zyklus-rueckfall.md) | ShopTest | bei jeder Major-Version und auf Wunsch des Entwicklers |

## Testumgebungen

| Umgebung | Zweck | Besonderheiten |
|---|---|---|
| lokal | Entwicklung | Container für PostgreSQL, Mailpit; Zahlungsanbieter als Stub |
| Staging | alle automatischen Tests, KI-Prüfung | eigene VMs, Daten anonymisiert; Stripe-**Testmodus**, Simulator-Plugin `pay-sim`, Karte, Klarna und PayPal im Stripe-Testmodus, EBICS-Testzugang bzw. EBICS-Simulator; Testuhr aktiv |
| Produktion | Betrieb | nur lesende Prüfungen (Erreichbarkeit, Zertifikat, Siegel vorhanden); **keine** Testkäufe |

## Testdoppel für externe Partner

| Partner | Ersatz in Tests |
|---|---|
| Stripe | Testmodus mit Testkarten und Test-Webhooks; offline `stripe-mock` |
| EBICS | Simulator mit pain.001/pain.008-Annahme und camt.053/054-Ausgabe aus Testdaten; später Testzugang der Sparkasse |
| Bank (camt.053/054) | `ppc-testclient camt` erzeugt Kontoauszüge zu offenen Rechnungen |
| Distributoren | Feed-Simulator mit Preis- und Lagerdateien, auch fehlerhaften |
| FinanzOnline / VIES | Stub mit gültigen, ungültigen und nicht erreichbaren UIDs |
| Paketdienst | Stub für Etikett und Sendungsverfolgung |
| Mailserver | Mailpit: fängt alle Mails ab, API zum Auslesen |
| Steuerberatung / BMD | BuErf-Brücke im Prüfmodus; zusätzlich ein echter Testimport bei der Steuerberatung vor Start 1 |

## Testuhr

Viele Regeln hängen an Fristen:
- Rücktritt 14 Tage, Erstattung 14 Tage
- Skontofrist
- Gewährleistung
- seda-TTL
- Preis-Tiefststand 30 Tage
- Feed-Veraltung

Alle Dienste beziehen die Zeit über eine Schnittstelle `Uhr`. In Staging-Builds (Cargo-Feature `testuhr`) kann `ppc-test-mcp` die Uhr vorstellen. **In Produktions-Builds ist das Feature nicht enthalten**, das prüft die CI über `cargo tree`. Das Journal speichert in Staging zusätzlich die echte Zeit, damit Siegel gültig bleiben.

## Abnahmeregeln

1. Kein Commit ohne grüne Ebenen 1, 3 und 4.
2. Keine Auslieferung nach Produktion ohne grüne Ebenen 5 bis 7 und 10 bis 12 auf Staging, **außer Fehlerbehebungen K1/K2**: dort genügen die Einheiten-Basistests; Ebene 11 läuft direkt nach der Auslieferung, Ebene 12 nur bei Hinweis auf andere Teile ([36](../docs/36-release-zyklus-rueckfall.md)). Jede Änderung, gleich wie klein, löst Ebene 11 aus; keine Änderung gilt als lokal.
3. Kein Start (1 oder 2) ohne die Ebenen 8 bis 10, ohne fehlerfreien BMD-Testimport und ohne alle Szenarien mit Priorität A.
4. Jeder gefundene Fehler bekommt zuerst einen Test, der ihn zeigt, dann die Korrektur.
5. Nach jedem Testlauf prüft `ppc-verify` das Journal der Testumgebung. Ein Testlauf, der das Journal beschädigt, ist rot, auch wenn alle anderen Prüfungen grün sind.

## Messgrößen

- Abdeckung je Rust-Crate über `cargo llvm-cov`. Ziel: 80 % für ppc-core, 95 % für Kalkulation, Steuer, Journal und Belegnummern.
- Anteil der Szenarien aus `szenarien.md`, die automatisch laufen. Ziel: 100 % der Priorität A, 90 % insgesamt.
- Zeit vom Fehlerbericht der KI-Prüfung bis zum reproduzierenden Test.

Co-Autor: OpenAI Codex
