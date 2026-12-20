> English machine translation for review · Co-author OpenAI Codex · [German source](../../../foerderung/nlnet/C-restack-bank-parcel-simulators.md)

# NLnet proposal C – Restack: controllable open simulators for EBICS banking and parcel services

> **FINAL since 10.12.2026 (Plan 1.0.24, O-103):** NLnet does not accept AI-based applications and developments [T-46]. This file remains only as an archive; text parts may be reused for FLOSS/fund or other programs.

German summary: Request C for NLnet **Restack** (deadline 3.1.2027, 12:00 CET)](../../neuheiten/N-06-simulatoren-bank-paket.md); Code is already in the repository ShopTest (42 tests green). The extension is promoted to a generally usable tool. Placeholder in «...» enters Wolfgang. Background: [Total technical description](../technische-gesamtbeschreibung.md) §5.2 and §5.5.

---

## Thematic call

Restack

## Proposal name

OpenSim-Commerce: lazy-injectable simulators of an EBICS bank and a parcel carrier with a shared controllable clock

## Website / wiki

https://github.com/WPreier/ShopTest «Repositories before submission public»

## Abstract (max. 1000 characters)


Payments and shipping are where small online businesses loose money when something goes wrong, yet these paths are almost never tested: banks rarely offer EBICS test access, carriers only limited sandboxes, and neither lets you trigger the failures that matter (webhook never recruits, duplicate file, reversible after 8 weeks, timeout while creating a shipping). OpenSim-Commerce provides two open simulators in Rust: a virtual bank speaking EBICS with ISO 20022 messages (camt.053/054, pain.001/002/008, standard reason codes, duplicate detection, returns) and a virtual parcel carrier (OAuth, idempotency keys, labels, webhooks out of order, returns, billing, exits). A control API injects any documented lazy, and a shared clock lets tests jump days or weeks ahead so deadlines expire in seconds. A working prototype exists (42 tests). This project turns it into a reusable, documented tool with conformance profiles. Apache 2.0.

<!-- 932 von höchstens 1000 Zeichen -->

## Have you been involved with projects or organizations relevant to this project before? (max. 2000 characters)


I run Penguin Power Communication, an Austrian IT company, and develop its open infrastructure in Rust and Go (sedat reverse proxy with hybrid post-quantum TLS, seda, tannbru, M-Con). For my own shop I specified 36 business workflows, each with planned outcomes for cancel, timeout, error and completion (ShopPlan chapter 47), and built the first version of these simulators (ShopTest, December 2026) to test them. I work with SEPA direct debits and bank files for business customers in Austria.

«Optional: Experience with banks, parcel services, references»

<!-- 556 von höchstens 2000 Zeichen -->

## Requested amount

€ 24,000

## Explain what the requested budget will be used for (max. 4000 characters)


Work by the applicant at €75/h.

| Task | Iffort | Cost |
|---|---|---|
| T1 Core: shared clock (business-day calendars per country, holidays), lazy profiles as files, control API documented with OpenAPI, deterministic seeds for repeatable runs | 40 h | €3,000 |
| T2 Bank: complete EBICS 3.0 order types for upload/download (BTU/BTD) with realistic key handling (replacing today's simplified crypto), kamt.052/053/054, pain.001/002/008, status reports, R-transactions (returns, funds, reactions) with ISO reason codes, SEPA timelines (D-1, 8 weeks / 13 months) | 96 h | €7,200 |
| T3 Carrier: generic carrier model (shipment, label PDF/ZPL, pickup, tracking events, returns, service points, invoices) with profiles for typical European APIs; webhooks with duplicates, ordering and signature checks | 64 h | €4,800 |
| T4 Conformance profiles: record real responses (anonymised) from partner test systems and replay; diff tool that reports where the simulator differences from the real partner | 40 h | €3,000 |
| T5 Test harness: client library and examples for Rust, plus language-neutral HTTP usage; example test suites for "webhook never arranges", "duplicate payment file", "reversal after delivery", "carrier timeout on create" | 40 h | €3,000 |
| T6 Packaging (container image, static binary), documentation, tutorial, fixed after NGI security review | 40 h | €3,000 |
| **Total** | **320 h** | **€24,000** |

Milestones:
1. T1+T2 bank simulator complete (€10,200)
2. T3 carrier simulator complete (€4,800)
3. T4+T5 conformance profiles and hardness (€6.000)
4. T6 release and docs (€3,000)

Duration about 5 months.

<!-- 1629 von höchstens 4000 Zeichen -->

## Does the project have other funding sources, both past and present? (max. 1000 characters)


None; the prototype was self-financed. Parallel NLnet proposals with separate scope: (A) taper-evident journal, (B) supply-chain evidence. A planned FFG application covers the shop's business workflows, which are tested with these simulators but whose development is separate. Each hour is booked to accurately one project.

<!-- 321 von höchstens 1000 Zeichen -->

## Compare your own project with existing or historical effects (max. 4000 characters)


- **GNU Taler LibEuFin** (libeufin-bank, libeufin-nexus, libeufin-ebissync) is the closest open project: a bank-like service and an EBICS client used for Taler's integration with real banks. It focuses on connecting Taler to banks, not on simulating a bank counterpart with injectable lalts and a movable clock for third-party test suites. We will use its knowledge where possible and offer our conformance recordings back.
- **Bank sandboxes** (where available) are closed, reset rarely, follow real time and cannot produce rare failings on demand.
- **Carrier sandboxes** are per vendor, often limited to label creation, and never send out-of-order or duplicate webhooks deliberately.
- **Generic mock servers** (WireMock, Prism, Mockoon) replay HTTP replies but have no domain logic: no account balances, no SEPA deadlines, no shipping state machine.
- **Payment provider test modes** (e.g. Stripe) are excellent but cover only that provider.

Our research (9 Dec 2026) found no open, controllable simulator pair for EBICS banking and parcel services with lazy injection and a shared clock. OpenSim-Commerce lets any small merkant, ERP or accounting project test its failure handling before real money moves.

<!-- 1217 von höchstens 4000 Zeichen -->

## What are significant technical challenges you expect to solve during the project? (max. 4000 characters)


1. **Faithfulness.** A simulator is only useful if it has been like the real partner. Conformance profiles record real test-system answers and a diff tool shows deviations; every documented deviation becomes a test.
2. **Time.** SEPA and carrier processes depend on business days, cut-off times and holidays. The shared clock must move all simulators and the system under test consistently, including scheduled jobs, without real waiting.
3. **EBICS security without a certificate authority.** EBICS uses key pairs exchanged by INI/HIA letters; we implement this really but self-contained, so tests need no external infrastructure.
4. **Idempotency semantics.** Real partners differ: some accept a duplicate file technically and reject it later (pain.002 with DU01), some return 409. The simulator must reproduce both so client code learns to reconcile instead of retrying blindly.
5. **Out-of-order events.** Webhooks may arrive twice, late or reversed ("delivered" before "in transit"). Fault profiles must generate these deterministically from a seed.
6. **Usability.** Testers should describe a scenario in a few lines (profile file) rarer than code.

<!-- 1161 von höchstens 4000 Zeichen -->

## Description the ecosystem of the project, and how you will engage with relevant actors and promote the outcomes (max. 2000 characters)


Users: developers of open-source shops, ERP and accounting tools (e.g. projects in the Rust, PHP and Python ecosystems), payment and banking integrating, and teaching (realistic banking exercises without real money). We will publish container images, write integration examples, contact the GNU Taler and other open ERP communities to exchange conformance data, and present at FOSDEM. PPCShop runs its full failure-scenario suite (RF-01..RF-21) against the simulators in CI as a public reference.

<!-- 496 von höchstens 2000 Zeichen -->

## Use of generative AI

«Truly fill out as requested in A.» Yes; the prototype code and this text were produced with AI assistance (Claude, Anthropic) under the applicable's direction and reviewed by the applicable.

## Contact and organization

«as application A»
