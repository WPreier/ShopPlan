# 15 Tests

Das vollständige Testkonzept liegt im Ordner [`tests/`](../tests/):

| Datei | Inhalt |
|---|---|
| [tests/README.md](../tests/README.md) | Testebenen, Umgebungen, Testdoppel, Testuhr, Abnahmeregeln |
| [tests/szenarien.md](../tests/szenarien.md) | Katalog aller Ende-zu-Ende-Szenarien |
| [tests/testclient.md](../tests/testclient.md) | `ppc-testclient` (CLI für CI) und `ppc-test-mcp` (Werkzeuge für KI-Agenten) |
| [tests/ki-pruefprompt.md](../tests/ki-pruefprompt.md) | Prompt für die KI-gestützte Gesamtprüfung |

![Testaufbau](../diagramme/09_testaufbau.png)

## Kurzfassung

1. **Jede Funktion:** Einheiten- und Eigenschaftstests in jedem Crate, Fuzzing für jeden Parser von Fremddaten (HTTP in seda und sedat-kern, Feeds, Crawler-Seiten, EDIFACT, camt, BuErf, Manifeste, ebInterface).
2. **Jede API:** Vertragstests gegen die OpenAPI-Beschreibung für ppc-edge, ppc-payhook, Admin-API und Zustell-API.
3. **Jedes MCP-Werkzeug:** dieselben Vertragstests über das MCP-Protokoll, für ppc-mcp und Admin-MCP.
4. **Jeder Ablauf:** Ende-zu-Ende-Szenarien über `ppc-testclient` gegen Staging. Stripe im Testmodus, Mails in Mailpit; Bank (EBICS), Feeds, Crawler-Quellen, Paketdienst, FinanzOnline und Ticketsystem als Stubs. Die Testuhr deckt alle Fristen ab (Rücktritt, Mahnstufen, Vertragslaufzeiten, Opt-in-Ablauf, OSS-Quartale).
5. **Wie ein Mensch:** Playwright im Browser für Shop, Konto, Signierseite und Zustellseite (mit virtuellem WebAuthn-Authenticator für Passkeys), FlaUI für die Admin-App, axe-core für Barrierefreiheit.
6. **Wie ein Prüfer:** Ein KI-Agent arbeitet mit `ppc-test-mcp` und einem Browser den Katalog ab und prüft die Rechtsangaben.
7. **Integrität:** Nach jedem Testlauf prüft `ppc-verify` das Journal.
8. **Belege:** Jede Belegvorlage wird mit Beispieldaten erzeugt, auf PDF/A geprüft (veraPDF) und gegen ein Referenzbild verglichen; jede E-Rechnung gegen das ebInterface- bzw. UBL-Schema und die EN-16931-Regeln.

Neu in 1.0.2: **Release-Regeln** mit Tests je Fehlerklasse und **Rückfalltest** (Ebene 13, REL-01 bis REL-06, [36](36-release-zyklus-rueckfall.md)); Zahlungs-API mit Plugins (ZAH-16 bis ZAH-19); Zustellstaffel (LIE-25 bis LIE-29); Servicedienste (DZ-01 bis DZ-06, ZT-01 bis ZT-05, KI-09, KI-10); Mehrlager (LAG-01 bis LAG-06); Zustellseite im Browser statt App.

Neu in 0.5.5: KI-Prüfsatz und Szenarien KI-01 bis KI-08 ([34](34-ki-lokal.md)), Verkaufs- und Firmenfunktionen VK-01 bis VK-20 ([35](35-verkauf-firmenfunktionen.md)).

Neu in 0.5.4: **Rauchtest aller Funktionen nach jeder Änderung** und Simulatoren für jede externe Schnittstelle mit Risikobewertung ([31](31-schnittstellentests-risiko.md)); **Selbstangriff** `ppc-angriff` in jedem Gesamttest ([32](32-selbstangriff-sicherheit.md)); aktive Proben in der Produktion ([33](33-ueberwachung-statusseite.md)); Szenarien EIN, OFF, SPI, RAU, DRU, ANG, MON, BEL-08.

Neu in 0.5.3: **vollautomatischer Gesamttest** mit virtuellen Systemen vor jedem Rollout, siehe [26](26-gesamttest.md); Skalierung SKA-01 bis SKA-06 ([27](27-skalierung-nm.md)); Zustellung LIE-11 bis LIE-18; Wareneingang LIE-04a; Bestellgrenze ZAH-14, ZAH-15.

Neu in 0.5.2: Kunden-App (APP-01 bis APP-09), ~~mPAY24 (ZAH-12, ZAH-13)~~ *(entfallen mit O-108 in 1.0.34; Kreditkarten für Firmen und Private über Stripe)*, Erstattung aufs Konto (RUE-03, RUE-06, RUE-07; angepasst an O-49).

Neue Szenariogruppen in 0.5.0: Verträge (VER), Mahnwesen (MAH), SEPA (SEP), OSS (OSS), Pakete (PAK), Kompatibilität (KOM), Marktpreise (MKT), Alarme und Newsletter (ALA), Übergabe per QR-Code (LIE-08 bis LIE-10), öffentliche Siegel (JOU-05), E-Rechnung (BEL-06, BEL-07).

Co-Autor: Google Antigravity (Gemini)
