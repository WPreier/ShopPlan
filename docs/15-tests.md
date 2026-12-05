# 15 Tests

Das vollständige Testkonzept liegt im Ordner [`tests/`](../tests/):

| Datei | Inhalt |
|---|---|
| [tests/README.md](../tests/README.md) | Testebenen, Umgebungen, Testdoppel, Testuhr, Abnahmeregeln |
| [tests/szenarien.md](../tests/szenarien.md) | Katalog aller Ende-zu-Ende-Szenarien (Suche, Konto, Kasse, Zahlung, Belege, Lieferung, Rückgabe, Support, Import, Journal, BuErf, Sicherheit, MCP, Recht, Barrierefreiheit) |
| [tests/testclient.md](../tests/testclient.md) | `ppc-testclient` (CLI für CI) und `ppc-test-mcp` (Werkzeuge für KI-Agenten) |
| [tests/ki-pruefprompt.md](../tests/ki-pruefprompt.md) | Prompt für die KI-gestützte Gesamtprüfung |

![Testaufbau](../diagramme/09_testaufbau.png)

## Kurzfassung

1. **Jede Funktion:** Einheitentests und Eigenschaftstests in jedem Crate. Fuzzing für jeden Parser von Fremddaten.
2. **Jede API:** Vertragstests gegen die OpenAPI-Beschreibung, positiv und negativ, für alle Bridges, die Admin-API und die Zustell-API.
3. **Jedes MCP-Werkzeug:** dieselben Vertragstests über das MCP-Protokoll, dazu die Szenarien MCP-01 und MCP-02.
4. **Jeder Ablauf:** Ende-zu-Ende-Szenarien über `ppc-testclient` gegen Staging. Stripe und Mollie laufen im Testmodus, Mails landen in Mailpit, Bank, Feeds, Paketdienst und FinanzOnline sind als Stubs angebunden. Die Testuhr deckt alle Fristen ab.
5. **Wie ein Mensch:** Playwright im Browser für Shop und Zustell-PWA, FlaUI für die Admin-App, axe-core für Barrierefreiheit.
6. **Wie ein Prüfer:** Ein KI-Agent arbeitet mit `ppc-test-mcp` und einem Browser den Katalog ab, testet erkundend, prüft die Rechtsangaben und liefert einen Bericht mit Belegen.
7. **Integrität:** Nach jedem Testlauf prüft `ppc-verify` das Journal.
8. **Sicherheit:** Die eigene externe Prüfung von PPC baut auf den Ebenen 2, 4 und 5 auf.
