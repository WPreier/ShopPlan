> English machine translation for review · Co-author OpenAI Codex · [German source](../../tests/README.md)

# Test concept PPCShop

The index recognizes independent test files and test directories, including references in comments. Rust inline tests are only used with a separate comment line `// Szenario ID` recognized directly before the test attribute. Check scripts in the directory ci are also searched. Specify the actual checkout as a path, for example ../ShopTest or ../shoptest. Whole IDs are required, areas are not fanned in the source code. JSON key `referenziert` replaced `automatisiert`. Exit 1 means missing A-way. A successful index run does not replace a CI test report. Regression with `node tests/abdeckung.test.mjs`.

Situation at 5.12.2026

Objective: **Every function, API and MCP tool is automatically checked**, from the individual calculation step to the complete process Search → Purchase → Payment → Delivery → Return → Credit → Accounting export. In addition, an AI agent checks the shop like a customer and like an inspector and reports deviations. The external security check is performed by PPC itself. The automatic tests provide her with the basis.

## Files

| File | Contents |
|---|---|
| `README.md` | This concept |
| [`szenarien.md`](szenarien.md) | Catalogue of all end-to-end scenarios with IDs, expectations and legal references |
| [`abdeckung.mjs`](../../tests/abdeckung.mjs) | Test source index for PPCShop and ShopTest, no statement on test success (`node tests/abdeckung.mjs ../PPCShop ../ShopTest --nur-fehlend`), replaces the manual protocols (requirement 16.12.2026) |
| [`testclient.md`](testclient.md) | Draft `ppc-testclient` (CLI) and `ppc-test-mcp` (Tools for AI agents) |
| [`ki-pruefprompt.md`](ki-pruefprompt.md) | Promptly, with which an AI agent checks all aspects of the shop |

## Test levels

| Level | Was | Tool | When |
|---|---|---|---|
| 1 unit | Functions, calculation, control logic, rounding, hash chain, parser | `cargo test`, `proptest` (property tests), xUnit for .NET | each commit |
| 2 Fuzzing | all parser for external input: HTTP in seda, BuErf, camt.053, EDIFACT, Feeds, Manifestos | `cargo-fuzz` | nightly |
| 3 module | a service with real database: PostgreSQL, Mailpit as container | `testcontainers` (Rust) | each commit |
| 4 Contract | each API against its OpenAPI description, positive and negative (wrong types, missing fields, too large values) | `ppc-testclient contract` | each commit |
| 5 End-to-End API | all scenarios over HTTP against staging | `ppc-testclient run` | after each delivery on staging |
| 6 End-to-end surface | Browser (shop, delivery page), Windows app | Playwright (JavaScript), FlaUI (C#) | after each delivery on staging |
| 7 Accessibility | any page template | axe-core via Playwright | after each template change |
| 8 Load | 200 simultaneous visitors, 20 simultaneous orders, seda memory budget | `goose` (Rust) | before each start and monthly |
| 9 AI test | exploring testing of all scenarios, legal review of the pages | AI agent with `ppc-test-mcp` and Browser | weekly and before each start |
| 10 Security | Self-attack `ppc-angriff` (automatic) and attack day per attacker (by hand), [32](../docs/32-selbstangriff-sicherheit.md) | ShopTest, `testssl.sh`, `nuclei`, `ffuf`; Basis: Levels 2, 4, 5 | automatically in each overall test; by hand quarterly |
| 11 Smoke test | IF-01 and IF-03 to IF-30 depending on the contract with simulator, test instance or synthetic sample [31](../docs/31-schnittstellentests-risiko.md) | ShopTest | **after each change**, under 10 minutes; in production every 5 minutes as sample |
| 12 Total test | complete sequence with virtual systems, [26](../docs/26-gesamttest.md) | ShopTest | before start, month release and conversion, every night; for bug fixes only if reference to other parts |
| 13 Relapse test | Update and relapse to the pre-version, [36](../docs/36-release-zyklus-rueckfall.md) | ShopTest | for every major version and at the request of the developer |

## Test environments

| Environment | Purpose | Special features |
|---|---|---|
| local | Development | Container for PostgreSQL, Mailpit; Payment Provider as Stub |
| Staging | all automatic tests, AI test | own VMs, data anonymized; stripe-**Test Mode**, Simulator plugin `pay-sim`, Karte, Klarna und PayPal im Stripe-Testmodus, EBICS-Testzugang bzw. EBICS simulator; test clock active |
| Production | Operation | only reading tests (accessibility, certificate, seal available); **none** Test purchases |

## Test double for external partners

| Partners | Replacement in tests |
|---|---|
| Stripe | Test mode with test cards and test web hooks; offline `stripe-mock` |
| EBICS | Simulator with pain.001/pain.008 acceptance and camt.053/054 output from test data; later access to the Sparkasse test |
| Bank (camt.053/054) | `ppc-testclient camt` generates statements of accounts for open invoices |
| Distributors | Feed simulator with price and storage files, also faulty |
| FinancialOnline / VIES | Stub with valid, invalid and unreachable UIDs |
| Package Service | Label and tracking stub |
| Mail Server | Mailpit: intercepts all mails, API to read |
| Tax consultancy / BMD | BuErf bridge in test mode; additionally a real test import at the tax consulting before start 1 |

## Test clock

Many rules depend on deadlines:
- 14 days, refund 14 days
- Discount period
- Guarantee
- seda-TTL
- Price low level 30 days
- Feed obsolescence

All services receive time via an interface `Uhr`. In Staging-Builds (Cargo-Feature `testuhr`) may: `ppc-test-mcp` The clock. **The feature is not included in production builds**The CI shall review the `cargo tree`. The journal additionally stores the real time in staging so that seals remain valid.

## Acceptance rules

1. No commit without green levels 1, 3 and 4.
2. No delivery after production without green levels 5 to 7 and 10 to 12 on staging, **except for bug fixes K1/K2**: the basic unit tests are sufficient; level 11 runs immediately after delivery, level 12 only if reference is made to other parts ([36]](../docs/36-release-zyklus-rueckfall.md)). Each change, as small as it is, triggers level 11; no change is considered local.
3. No start (1 or 2) without levels 8 to 10, no error-free BMD test import and no all scenarios with priority A.
4. Every error found gets a test first, which shows it, then the correction.
5. Tests after each test run `ppc-verify` the journal of the test environment. A test run that damages the journal is red, even if all other tests are green.

## Measurements

- Cover per Rust-Crate over `cargo llvm-cov`. Objective: 80% for ppc-core, 95% for calculation, tax, journal and document numbers.
- Percentage of scenarios from `szenarien.md`which run automatically. Objective: 100% of priority A, 90% total.
- Time from the AI test error report to the reproducing test.

Co-author: OpenAI Codex
