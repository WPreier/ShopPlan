> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/52-beratung-terminplan.md)

# 52 roll samples, automatic total test and dates

Co-authors: OpenAI Codex (1.0.31), Claude (1.0.33), Google Antigravity (Gemini) (1.0.35) · 16.12.2026 · Proposal for [17](17-umsetzungsplan.md), [51](51-abnahme.md) and [54](54-tiefenpruefung-benchmark-ki-plan.md)

> **Amended 1.0.33 (requirement Wolfgang Preier, 16.12.2026):** The six international role models and the chat pilot P-05 are now as an idea **X-11** in [Extension catalogue](43-erweiterungskatalog.md), at least after phase 3 (public private shop). Test protocols are not completed by hand: The automatic total test ([26]](26-gesamttest.md)) examines all scenarios themselves and reports only deviations.

## Automatic roll samples on staging

All roll samples run **Automatic** in the total test from [26](26-gesamttest.md) (ShopTest): each role has its own Playwright browser profile, test clock, mailbox, bank, parcel and payment simulators. Same test stock for each run. Fictional company A and B, Guest G, supplier L and M, admin with separate steps. Two separate browser profiles, defined test clock, test mailbox, one storage unit, locked alternative, a non-IT article. Each run starts from a known stock. Clean test data and control end balance. Use only approved test clients or previously approved small amounts for real partner samples.

| Role and case | Steps like in everyday life | Deviation and observable evidence |
|---|---|---|
| Interested · CAT-01/02 | Mobile phone, search without account, compare two devices, send question, close browser, open answer | No JavaScript for basic navigation, AI from, link expired. Contact remains available. Screenshot and ticket time, no foreign data. |
| Supplier · P-02 | As L feed supply, read receipt, correct incorrect line, confirm order, offer partial delivery and replacement | M does not see data from L. Double file does not change inventory. Compare file check sum, line number, job and receipt reference. Use the actual file path until the portal. |
| Company customer · P-04 | A creates offer, changes address and sends for release. Authorized opens on the second device, checks difference and orders | Change of company, changed price, parallel purchase of the last piece. Old permit invalid. Compare order version, individual reservation, invoice and booking. |
| Private · RUE-01/09, ZAH-21, P-03 | Pay with card, read confirmation, receive partial delivery, withdraw as guest, check receipt and credit | Mail delay, no IBAN, re-send. An explanation, a reasonable time stamp, a correct payout. Compare browser, test mailbox and provider account. |
| Packing space and delivery · HER-05, ETI-05 | Scan, correct, pack, print label, acknowledge the transfer | Lock after pressure or grid failure before handover. No illegal handover. Check physical label, scanner, packing proof and receiver view. |
| Administrator · AUS-03/04/06, P-01 | Edit open points, check second device release, coordinate restart and recall | Partner answer is missing, old knot returns, Friday night. Exactly one writer, no second payment, documented re-start time and trial receipt. |

Every customer-related path automatically with keyboard operation, focus check, axe-core (check target WCAG 2.2 AA, additional operating samples required), 200 % zoom, small touch viewport, throttled connection, back key and session sequence repeat; error message must be in the affected field in the accessibility tree, entries are retained as far as permitted. The time to completion, mistry and ground for demolition are measured. A human test before phase 3 only checks samples with real screen reader (BaFG). Simulation and true partner confirmation (T3) are shown separately in the report.

### Automatic total test instead of test protocols

**Wolfgang Preier (16.12.2026):** Test protocols are not completed by hand. An automatic test checks everything itself and only reports if something doesn't fit.

1. **The goal for the respective release is an automatic test per scenario.** Each ID from [the catalogue]](../tests/szenarien.md) is in the corresponding test in PPCShop (module and database tests) or ShopTest (total flow, simulators). A PR with new function brings the tests for their IDs with it; missing cases are added to the catalogue before implementation. For every way success, demolition, unauthorized role, repetition, failure and resumption.
2. **Disconnect test references and test results.** `node tests/abdeckung.mjs ../PPCShop ../ShopTest` counts only ID-traces in separate test sources. The 1.0.35 catalogue contains the corrected index 22 of 476 IDs, 19 of which are A-IDs. BEL-08 was only in UBL's product code, ADM-02/03 were parts of A-ADM-02/03, P-01 came from an example generator. With ten additional A-cases in 1.0.36, it is 22 of 486 and 19 of 416. For stands see [55](55-technik-phase-1.md). In 1.0.37 after updating the smoke and safety cases, there are 22 out of 499, 19 out of 429 A cases. A hit, also in a test comment, does not prove a successful execution. Only the CI run is part of the respective ID and build version.
3. **Run.** For each PR the affected tests (CI), every night and before each release the full total test against staging. Result as a machine-readable report with build ID, plan and code commit; evidence without secrets, references instead of customer data.
4. **Report to Wolfgang only if there is a deviation.** Green: no message, only entry on the status page ([33](33-ueberwachung-statusseite.md)). Red or new gap in an active function: a ticket or mail with ID, expected and observed result, screenshot or mail. Log and the causing commit. Errors result in reproducible regression test, correction and rerun.
5. **Human remains only what no test can replace:** Real payments and partner receipts with small amounts (T3), the clearance decision itself and samples before phase 3. Inactive functions are locked on the server side; the lock itself is an automatic test.

## Schedule for a releasing person

The following initial calendar is based on the scenarios in Chapter 54 and the dependencies from [55]](55-technik-phase-1.md) Page 364 AP-10 is AP-5 and AP-6. The older dates are comparative.

Acceptance from 04.01.2027 per week 20 hours by Wolfgang for examination and approval. Of which 8 hours of technical and technical inspection, 6 hours of inspection of deviation reports and real partner samples, 2 hours of partner, 4 hours of reserve. AI writes code, migrations, tests, documentation and relapse instructions. Maximum one risky PR in decrease, another in preparation. The target values are calculated after four weeks on the basis of actual cases and rework.

| Period | Scope of delivery and dependence | Decision at the end |
|---|---|---|
| 16.–31.12.2026 | V-01/02/04/09/10/14/28/39/44 start, O-43 check, report readiness done (O-115), partner appointments clarify | Open Legal Issues Terminated |
| 04.01.–26.02.2027 · 8 weeks | AP-10 before AP-5 and AP-6, AP-4 separately, prepare AP-11, prepare AP-7. Test client, TLS, restoration parallel (seal service connection later, specification 10.12.2026) | Internal run with order, ticket, receipt, bank reconciliation and D3 sample |
| 01.03.–09.04. · 6 weeks | Finalize AP-7, schedule AP-8/9, AP-11, preliminary AP-12 to AP-16 and H1/H2. BuErf after O-01/O-25, Staging, D2 change | Level 0 only with BMD import and restart |
| 12.04.-18.06.2027 · 10 weeks | Complete AP-12 to AP-17, H1 and H2 before AP-18. Closed AT-Webshop, invitations, invoice and bank reconciliation, ecosio, resignation, proofreading and support | Initial target 18.06.2027 overtaken. New corridor July and July October according to Chapter 54, depending on decrease 1a |
| 21.06.–24.09.2027 · 14 weeks | Company registration, registration, invoice, direct transfer, SEPA and credit card via Stripe | **Phase 2 on 24.09.2027** after approval 1b |
| 27.09.–19.11.2027 · 8 weeks | Prepare dispatch automation and recall, CRA files, technical repeat sample P-01 with representation and verification of all active variants | Missing file blocks the tenders concerned before 11.12.2027. Activate Level 3 only after Level 2. |
| 22.11.–31.12. · 6 weeks | Buffer for rework, partner, restricted holiday operation and CRA day | No new countries during open duty cases |
| 03.01.–10.03.2028 · 10 weeks | Traveling customers and private, wire transfer, SEPA-CORE, card, Klarna and PayPal via stripe, gross limit, accessibility, refund and security acceptance | **Phase 3 on 10.03.2028** After release 2. Then step 3 after logistics sample. |
| 13.03.–05.05.2028 · 8 weeks | Unlock company budgets, subscriptions, configurator and local assistance individually | Level 4 only after shutdown sample |
| 08.05.–30.06.2028 · 8 weeks | Installations, reorders and service package. Other EU countries individually according to P-04 | Stage 5 according to test package and service conditions |

78 calendar weeks including six weeks reserve compared to the previous 48 module plan week reference value. No promised delivery date. The public launch is expected to take place for ten additional weeks. For 16 hours per working week, the total number of hours per working week is 896 in 56 working weeks plus six buffer weeks. The capacity-linked duration doubles with only ten hours per week and the same reserve ratio. External waiting time additionally calculate as far as it hits the critical path. Legal appointments remain fixed.

The previous capacity sample for manual initial samples (approximately 150 hours) is omitted with the automatic total test. The dates of this table are taken from the acceptance of manual acceptance and are recalculated after the first four weeks of automatic runs (end of January 2027). Every Friday, the coverage report shows how many A-cases of the next phase are still missing; when overflowing, first move comfort functions.

### Supplement 1.0.35 · Control with 100% AI coding and a person checking

The in-depth examination of this schedule and schedule in [54 Section 4]](54-tiefenpruefung-benchmark-ki-plan.md) contains the following proposals under O-112. The legal deadlines are independent of this:

1. **Three-stage risk review gate against self-audit bias:** As code and tests are written by AI, standard PRs (Level B) undergo an independent cross-model review; security and financial-critical PRs (Level C: `SECURITY DEFINER`, crypto, payment, Auth/Admin levels, migrations, CRA-Meldeweg) go individually through Wolfgang's depth examination.
2. **Additional fixed dates and infrastructure buffers:** Der **BattVO Day 18.02.2027** (Removability / battery pass) and CRA Scope (O-43) are fixed in the lead Q1 2027. Because of open week 1/2 infrastructure in `PPCShop/docs/stufe-0.md` (Staging, D2, WORK, TSA) is realistically to schedule +3 weeks of buffers for level 0 (end of April 2027 at 20 h/week); a second scenario for **10–12 h/week** in the current IT everyday life is listed in [54 Section 4.4](54-tiefenpruefung-benchmark-ki-plan.md).
3. **Contract and Hotfix protection:** OpenAPI→C# code generation against Rust/WPF drift and a mandatory pre-deploy smoke test (< 2 min) also for K1/K2 hotfixes before any productive rollout.
