> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/15-tests.md)

# 15 tests

The complete test concept is located in the folder [`tests/`](../../tests):

| File | Contents |
|---|---|
| [tests/README.md](../tests/README.md) | Test levels, environments, test doubles, test clock, acceptance rules |
| [tests/scenarios.md](../tests/szenarien.md) | Catalogue of all end-to-end scenarios |
| [test/testclient.md](../tests/testclient.md) | `ppc-testclient` (CLI for CI) and `ppc-test-mcp` (Tools for AI agents) |
| [tests/ki-pruefprompt.md](../tests/ki-pruefprompt.md) | Prompt for AI-based overall review |

![Test setup](../../diagramme/09_testaufbau.png)

## Executive Summary

1. **Each function:** Unit and property tests in each Crate, fuzzing for each parser of foreign data (HTTP in seda and sedat-kern, feeds, Crawler pages, EDIFACT, camt, BuErf, manifestos, ebInterface).
2. **Each API:** Contract tests against the OpenAPI description for ppc-edge, ppc-payhook, admin-API and delivery API.
3. **Each MCP tool:** same contract tests on the MCP protocol, ppc-mcp and admin-MCP.
4. **Each procedure:** End-to-end scenarios `ppc-testclient` against staging. Stripe in test mode, Mails in Mailpit; Bank (EBICS), Feeds, Crawler sources, Package Service, FinancialOnline and Ticket System as Stubs. The test watch covers all deadlines (return, reminder stages, contract durations, opt-in runoff, OSS quadrals).
5. **Like a human being:** Playwright in the browser for shop, account, signing page and delivery page (with virtual WebAuthn authentication for passkeys), FlaUI for the admin app, axe-core for accessibility.
6. **Like an examiner:** A AI agent works with `ppc-test-mcp` and a browser will check the catalog and the legal information.
7. **Integrity:** Tests after each test run `ppc-verify` The Journal.
8. **Evidence:** Each document is generated with sample data, checked for PDF/A (veraPDF) and compared against a reference image; each e-invoice against the ebInterface or ebInterface. UBL Schema and EN-16931 rules.

Neu in 1.0.2: **Release Rules** tests per class of error; and **Relapse test** (Level 13, REL-01 to REL-06, [36](36-release-zyklus-rueckfall.md); payment API with plugins (ZAH-16 to ZAH-19); delivery relay (LIE-25 to LIE-29); service services (DZ-01 to DZ-06, ZT-01 to ZT-05, AI-09, AI-10); multi-stock (LAG-01 to LAG-06); delivery page in the browser instead of app.

New in 0.5.5.: AI test kit and scenarios AI-01 to AI-08 ([34]](34-ki-lokal.md)), sales and company functions from the UK-01 to the UK-20 ([35]](35-verkauf-firmenfunktionen.md)).

Neu in 0.5.4: **Smoke test of all functions after each change** and simulators for each external interface with risk assessment ([31](31-schnittstellentests-risiko.md)); **Self-attack** `ppc-angriff` in each overall test ([32](32-selbstangriff-sicherheit.md)), active samples in production ([33](33-ueberwachung-statusseite.md); Scenarios A, OFF, SPI, RAU, DRU, ANG, MON, BEL-08.

Neu in 0.5.3: **fully automatic total test** with virtual systems before each rollout, see [26](26-gesamttest.md); SKA-01 to SKA-06 scale ([27](27-skalierung-nm.md); Delivery LIE-11 to LIE-18; Arrival LIE-04a; Ordering limit ZAH-14, ZAH-15.

New in 0.5.2: Customer app (APP-01 to APP-09), ~~mPAY24 (ZAH-12, ZAH-13)~~ *(falls with O-108 in 1.0.34; credit cards for companies and privates via Stripe)*, refund to the account (RUE-03, RUE-06, RUE-07; adapted to O-49).

New scenario groups in 0.5.0: contracts (VER), reminders (MAH), SEPA (SEP), OSS (OSS), packages (PAK), compatibility (COM), market prices (MKT), alerts and newsletters (ALA), handover by QR code (LIE-08 to LIE-10), public seals (JOU-05), e-bill (BEL-06, BEL-07).

Co-author: Google Antigravity (Gemini)
