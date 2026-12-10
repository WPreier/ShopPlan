# NLnet proposal C – Restack: controllable open simulators for EBICS banking and parcel services

> **HINFÄLLIG seit 10.12.2026 (Plan 1.0.24, O-103):** NLnet nimmt keine KI-gestützten Anträge und Entwicklungen an [T-46]. Diese Datei bleibt nur als Archiv; Textteile dürfen für FLOSS/fund oder andere Programme weiterverwendet werden.

German summary: Antrag C für NLnet **Restack** (Frist 3.1.2027, 12:00 MEZ) zu [N-06](../../neuheiten/N-06-simulatoren-bank-paket.md); Code liegt bereits im Repository ShopTest (42 Tests grün). Gefördert wird der Ausbau zu einem allgemein nutzbaren Werkzeug. Platzhalter in «…» trägt Wolfgang ein. Hintergrund: [Technische Gesamtbeschreibung](../technische-gesamtbeschreibung.md) §5.2 und §5.5.

---

## Thematic call

Restack

## Proposal name

OpenSim-Commerce: fault-injectable simulators of an EBICS bank and a parcel carrier with a shared controllable clock

## Website / wiki

https://github.com/WPreier/ShopTest «Repository vor Einreichung öffentlich stellen»

## Abstract (max. 1000 characters)


Payments and shipping are where small online businesses lose money when something goes wrong, yet these paths are almost never tested: banks rarely offer EBICS test access, carriers only limited sandboxes, and neither lets you trigger the failures that matter (webhook never arrives, duplicate file, reversal after 8 weeks, timeout while creating a shipment). OpenSim-Commerce provides two open simulators in Rust: a virtual bank speaking EBICS with ISO 20022 messages (camt.053/054, pain.001/002/008, standard reason codes, duplicate detection, returns) and a virtual parcel carrier (OAuth, idempotency keys, labels, webhooks out of order, returns, billing, outages). A control API injects any documented fault, and a shared clock lets tests jump days or weeks ahead so deadlines expire in seconds. A working prototype exists (42 tests). This project turns it into a reusable, documented tool with conformance profiles. Apache-2.0.

<!-- 932 von höchstens 1000 Zeichen -->

## Have you been involved with projects or organisations relevant to this project before? (max. 2000 characters)


I run Penguin Power Communication, an Austrian IT company, and develop its open infrastructure in Rust and Go (sedat reverse proxy with hybrid post-quantum TLS, seda, tannbru, M-Con). For my own shop I specified 36 business workflows, each with planned outcomes for cancel, timeout, error and completion (ShopPlan chapter 47), and built the first version of these simulators (ShopTest, December 2026) to test them. I work with SEPA direct debits and bank files for business customers in Austria.

«Optional: Erfahrung mit Banken, Paketdiensten, Referenzen»

<!-- 556 von höchstens 2000 Zeichen -->

## Requested amount

€ 24,000

## Explain what the requested budget will be used for (max. 4000 characters)


Work by the applicant at €75/h.

| Task | Effort | Cost |
|---|---|---|
| T1 Core: shared clock (business-day calendars per country, holidays), fault profiles as files, control API documented with OpenAPI, deterministic seeds for repeatable runs | 40 h | €3,000 |
| T2 Bank: complete EBICS 3.0 order types for upload/download (BTU/BTD) with realistic key handling (replacing today's simplified crypto), camt.052/053/054, pain.001/002/008, status reports, R-transactions (returns, refunds, rejects) with ISO reason codes, SEPA timelines (D-1, 8 weeks / 13 months) | 96 h | €7,200 |
| T3 Carrier: generic carrier model (shipment, label PDF/ZPL, pickup, tracking events, returns, service points, invoices) with profiles for typical European APIs; webhooks with duplicates, reordering and signature checks | 64 h | €4,800 |
| T4 Conformance profiles: record real responses (anonymised) from partner test systems and replay; diff tool that reports where the simulator differs from the real partner | 40 h | €3,000 |
| T5 Test harness: client library and examples for Rust, plus language-neutral HTTP usage; example test suites for "webhook never arrives", "duplicate payment file", "reversal after delivery", "carrier timeout on create" | 40 h | €3,000 |
| T6 Packaging (container image, static binary), documentation, tutorial, fixes after NGI security review | 40 h | €3,000 |
| **Total** | **320 h** | **€24,000** |

Milestones:
1. T1+T2 bank simulator complete (€10,200)
2. T3 carrier simulator complete (€4,800)
3. T4+T5 conformance profiles and harness (€6,000)
4. T6 release and docs (€3,000)

Duration about 5 months.

<!-- 1629 von höchstens 4000 Zeichen -->

## Does the project have other funding sources, both past and present? (max. 1000 characters)


None; the prototype was self-financed. Parallel NLnet proposals with separate scope: (A) tamper-evident journal, (B) supply-chain evidence. A planned FFG application covers the shop's business workflows, which are tested with these simulators but whose development is separate. Each hour is booked to exactly one project.

<!-- 321 von höchstens 1000 Zeichen -->

## Compare your own project with existing or historical efforts (max. 4000 characters)


- **GNU Taler LibEuFin** (libeufin-bank, libeufin-nexus, libeufin-ebisync) is the closest open project: a bank-like service and an EBICS client used for Taler's integration with real banks. It focuses on connecting Taler to banks, not on simulating a bank counterpart with injectable faults and a movable clock for third-party test suites. We will reuse its knowledge where possible and offer our conformance recordings back.
- **Bank sandboxes** (where available) are closed, reset rarely, follow real time and cannot produce rare failures on demand.
- **Carrier sandboxes** are per vendor, often limited to label creation, and never send out-of-order or duplicate webhooks deliberately.
- **Generic mock servers** (WireMock, Prism, Mockoon) replay HTTP responses but have no domain logic: no account balances, no SEPA deadlines, no shipment state machine.
- **Payment provider test modes** (e.g. Stripe) are excellent but cover only that provider.

Our research (9 Dec 2026) found no open, controllable simulator pair for EBICS banking and parcel services with fault injection and a shared clock. OpenSim-Commerce lets any small merchant, ERP or accounting project test its failure handling before real money moves.

<!-- 1217 von höchstens 4000 Zeichen -->

## What are significant technical challenges you expect to solve during the project? (max. 4000 characters)


1. **Faithfulness.** A simulator is only useful if it behaves like the real partner. Conformance profiles record real test-system answers and a diff tool shows deviations; every documented deviation becomes a test.
2. **Time.** SEPA and carrier processes depend on business days, cut-off times and holidays. The shared clock must move all simulators and the system under test consistently, including scheduled jobs, without real waiting.
3. **EBICS security without a certificate authority.** EBICS uses key pairs exchanged by INI/HIA letters; we implement this realistically but self-contained, so tests need no external infrastructure.
4. **Idempotency semantics.** Real partners differ: some accept a duplicate file technically and reject it later (pain.002 with DU01), some return 409. The simulator must reproduce both so client code learns to reconcile instead of retrying blindly.
5. **Out-of-order events.** Webhooks may arrive twice, late or reversed ("delivered" before "in transit"). Fault profiles must generate these deterministically from a seed.
6. **Usability.** Testers should describe a scenario in a few lines (profile file) rather than code.

<!-- 1161 von höchstens 4000 Zeichen -->

## Describe the ecosystem of the project, and how you will engage with relevant actors and promote the outcomes (max. 2000 characters)


Users: developers of open-source shops, ERP and accounting tools (e.g. projects in the Rust, PHP and Python ecosystems), payment and banking integrators, and teaching (realistic banking exercises without real money). We will publish container images, write integration examples, contact the GNU Taler and other open ERP communities to exchange conformance data, and present at FOSDEM. PPCShop runs its full failure-scenario suite (RF-01..RF-21) against the simulators in CI as a public reference.

<!-- 496 von höchstens 2000 Zeichen -->

## Use of generative AI

«Wahrheitsgemäß ausfüllen, wie in Antrag A.» Yes; the prototype code and this text were produced with AI assistance (Claude, Anthropic) under the applicant's direction and reviewed by the applicant.

## Contact and organisation

«wie Antrag A»
