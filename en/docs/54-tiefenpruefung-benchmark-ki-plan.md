> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/54-tiefenpruefung-benchmark-ki-plan.md)

# 54 Deep Check: Vulnerabilities, Global Benchmark and AI Schedule

Co-author: Google Antigravity (Gemini) · 16.12.2026 · Overall analysis of ShopPlan 1.0.34 (`19edcfb`) and PPCShop 0.8.4 (`7280d42`)

This chapter summarises a complete cross-chapter review of all 54 chapters of ShopPlan and the state of implementation in PPCShop. It is supplemented [51 decrease](51-abnahme.md) and [52 roll samples, automatic total test and dates](52-beratung-terminplan.md) four priorities:

1. **Architecture, security and compliance vulnerabilities** (incl. Chapter oppositions that lead to misimplementation of AI code generation).
2. **Improvements for usability (UX), IT-specialization processes and 1-person operation**.
3. **Global benchmark of leading and emerging shop systems** (EU and global) with specific derivations for PPCShop.
4. **Control and re-alignment of the schedule and schedule** provided: **100% AI coding + 1 solo developer for exam and release**.

> **Note on existing decisions:** ==References====External links==* Official website B. Distribution phases in [53](53-vertriebsphasen.md), O-108 Stripe for all cards, O-80 no redis, O-115 ready to report done on 17.12.2026) remain untouched. Amendments to this are expressly considered as: **Proposal for a Decision** The

---

## 1. Critical vulnerabilities for operational security, security and CRA

### 1.1 Architecture and Database Operation ([05](05-daten-postgresql.md), [06](06-journal.md), [27](27-skalierung-nm.md), [28](28-eingang-sedat-cluster.md), [40](40-ausfallmodell-integritaet.md))

| Nr. | Risk | Specific findings | Recommended solution |
|---|---|---|---|
| **A-01** | **Common write-block** | Migration 0001 serializes the award via a transaction lock. A failure of the cash register under load shall be measured. | AP-10 checks checkout during feed import, reservation and D2 failure. Lock times, throughput, p95/p99 and breakouts report. No separation of the chain without O-109. |
| **A-02** | **D2 failure and unclear commits** | 0.8.6 adds time limits and limited pool. The D2 failure in the ongoing commit remains to be proven separately. | AP-10 from [55](55-technik-phase-1.md) Check before AP-5 and AP-6. In case of unclear result, do not automatically re-replicate or relax the replication. |
| **A-03** | **Webhook in the write stop** | Without permanent receipt, a positive receipt is wrong. | HTTP 503, restart and provider reconciliation according to Chapter 40. Repetitions alone do not guarantee completeness. |
| **A-04** | **Keep Hash contract v1** | Chapter 06 was wrong. Chapter 40, catalog and vectors use cent text. The receipt pen sets four cents of fields as JSON numbers. Table columns outside the hash input can only be checked with additional binding. | No change to integers. Receive existing bytes and vectors. Check the document scheme and the metadata binding per type, see [55](55-technik-phase-1.md). |
| **A-05** | **Stand and load measurement at the entrance** | [sedat 0.2.11](https://github.com/WPreier/sedat/blob/d1f7d41/CHANGELOG.md) In addition, the route was not used. As of 0.3.1 it contains. The active status shall be checked. The media size alone does not represent a memory failure. | Capture version and configuration, check separate limits under load. Measure peak memory and latency, test compression and connection reuse per distance. Only when missing targets are converted. |
| **A-06** | **Job cue without backoff & dead letter cue (DLQ)** | `SELECT ... FOR UPDATE SKIP LOCKED` ([27](27-skalierung-nm.md)) does not cover dependent workers or permanently failing Poison-Pill jobs. | Compulsory columns `attempts`, `max_attempts`, `next_run_at` (Exponential Backoff), `locked_until` (Stuck Job Recovery) and DLQ with visibility to "Open Points" ([48]](48-admin-aufgaben-lager-lieferanten.md)). |
| **A-07** | **Underestimated criticality of `ppc-signer` Cold Standby Condition** | [49](49-siegeldienste-vertraege.md) SD-01 grades `ppc-signer` "Once a day, but once a day,](03-webseiten-seda.md) signed with it every page manifest (every 5 min if price changes). In addition, the procedure for the adoption of the last seal counter on the cold reserve VM is missing. | Manifesto signature decoupled from the daily financial seal (separated key/service or caching). Synchronization and transfer protocol for the cold reserve VM in [49](49-siegeldienste-vertraege.md) The |
| **A-08** | **Check relapse and follow-up separately** | [36](36-release-zyklus-rueckfall.md) and [40](40-ausfallmodell-integritaet.md) protect against incompatible events. The launch is intended. | Unknown types with only marking `nur_information` skip, or lock the launch. Test the compatible compensation version and forward correction. Determine the consistent process reference via partner boundaries separately. |

### 1.2 Security, CRA and EU compliance ([10]](10-rueckgaben-guthaben.md), [24](24-rechtstexte.md), [39](39-datenklassen-loeschung.md), [44](44-herstellerpflichten-konformitaet.md), [46](46-lieferkette-sicherheitsnachweise.md), [50](50-cradipa-anbindung.md))

| Nr. | Priority | Findings | Specific action |
|---|---|---|---|
| **C-01** | **Clarification** | The public resignation in [10]](10-rueckgaben-guthaben.md) and [47](47-ablaeufe-rueckfaelle.md) A-18 does not contain IBAN. Chapter 08 was misunderstood. An existing diversion is not detected. | Resign immediately without registration. By way of derogation, agree only in the separate authenticated operation. Add unchanged bank details to the test RUE-09. |
| **C-02** | **KRITISCH** | **CRA Art. 14 Reporting obligation (active since 11.09.2026) & Contract gap SD-06:** According to Wolfgang Preier, O-115 has been done since 17.12.2026. Furthermore missing in SD-06 ([50](50-cradipa-anbindung.md)) the 1-month final report for serious incidents (Article 14 (3) CRA), and the 24h early warning period runs without representation even on the weekend. | Inventory of existing product portfolio immediately (O-43: clear separation PDE vs. pure webshop backend/SaaS). SD-06 before 11.12.2027 `final_incident_1m` The |
| **C-03** | **HOCH** | The [exception for micro-enterprises]](https://sozialministeriumservice.gv.at/Marktueberwachung_digitale_Barrierefreiheit/Informationen_fuer_Unternehmen/Ausnahme_Kleinstunternehmen/Ausnahmen-fuer-Kleinstunternehmen.de.html) concerns services. Consumer products covered shall be examined separately. | O-27 open, V-09/V-28 and H-01 before the first offer concerned, also in phase 1. |
| **C-04** | **HOCH** | [Battery Regulation Articles 11, 77 and 96](https://eur-lex.europa.eu/eli/reg/2023/1542/oj/deu) test by category and role. Battery pass applies to LV batteries, industrial batteries over 2 kWh and electric vehicle batteries from 18.02.2027. | Clear the detachability and interchangeability with exceptions separate from the battery pass before the deadline. O-74 and O-76 remain open. |
| **C-05** | **HOCH** | Check the duration of support of the components against their own commitment. According to [CRA Annex III and Art. 32]](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/deu) Routers and firewalls are classified differently with corresponding core function. | Router Class I, Firewalls Class II. Per variant, examine procedures and external evaluation. No flat-rate module A release or fixed five-year acceptance. |
| **C-06** | **MITTEL** | Time limits and legal texts shall be reviewed per product and service. | Supplements to Chapters 24, 39 and 46. Open time decisions and legal examination before release. |

### 1.3 Resolving Chapter Oppositions (prevents AI misimplementation)

When AI agents read individual chapters as specification, legacy loads generate contradictory code. The following conflicts should be corrected before the respective work package:

1. **Journal-Writing:** O-79. The old journal post office is historical. The AP-11 dispatch queue concerns external effects. Function and table owners are deliberately separated in chapter 06.
2. **List of annexes:** Chapters 37 and 42 use four states and the separate signed manifesto.
3. **Feed Ageing:** The complete lock is not decided after two intervals. The proposal in Chapter 56 is waiting for O-111.
4. **Local AI and data protection:** The Commission has also taken steps to improve the quality of the information provided by the Member States. Proof of operation required before use.
5. **Tax:** The formula in Chapter 07 takes into account the applicable rate. The clearance test remains for settlement of receipts per market.
6. **Consistency:** O-98 will be the meeting. The transfer code is valid for 10 minutes. The price cache controls ppc-core in accordance with Chapter 41.
7. **Payment and app claims:** O-108 applies, IF-02 is closed. Check the browser delivery and later apps separately.
8. **Monitoring activity ([31](31-schnittstellentests-risiko.md) vs. [33](33-ueberwachung-statusseite.md)):** Decouple 5-minute intervals from < 10 min duration (light health samples every 2–5 min; deep smoke test hourly; external partner APIs only passively monitor over real error rates instead of 288 test calls/day; `cradipa-edge` and `ppc-ki` ins Monitoring aufnehmen).

---

## 2. Improvements for usability (UX), IT workflows and 1-person operation

### 2.1 Conversion and usability lever (proposals for decisions)

1. **Unreleased alternative to O-98: persistent shopping cart for registered customers ([47]](47-ablaeufe-rueckfaelle.md) A-04, [05](05-daten-postgresql.md)):** Delete shopping cart 2 minutes after tab closure (or after failover by `UNLOGGED`-sessions) contradicts the B2B shopping routine (compose in the morning, order in the afternoon after consultation). *proposal:* shopping cart `kunde_id` Save in a normal table 30 days; prices and availability are recalculated when the checkout is opened anyway (K-03), reservations are only made at the order button.
2. **Market-oriented small-package relay & prefer X-04 ([09](09-lieferung.md), [37](37-servicedienste-ideen.md), [43](43-erweiterungskatalog.md)):** 25 € + 10 €/kg below 100 € net makes accessories and zero-touch toner reorders uneconomical without acceptance contract. *Proposal:* Scaled small package bag (e.g. - up to 2 kg / 5 kg) or collection delivery on the regional delivery day (X-04).
3. **B2B opt-out for on-site facility ([35](35-verkauf-firmenfunktionen.md) SV-17):** Companies with their own IT department (Intune/Autopilot/MDM) often buy standard hardware without on-site setup. *Proposal:* Option " Hardware (own IT) only" for unlocked company accounts.
4. **Instant PDF for non-binding list price offers > €1,000 ([35](35-verkauf-firmenfunktionen.md) SV-02, [37](37-servicedienste-ideen.md)):** Since almost every business PC/server costs > €1,000, the manual release obligation slows down the offer configurator. *Proposal:* Free-of-charge offers for the regular list price (minimum margin met, no special requests) automatically send immediately; admin release only if you wish to discount, special text or > €5,000.
5. **Reduce onboarding friction ([35](35-verkauf-firmenfunktionen.md) SV-01):** For VIES Level 2 deviations (letter "GmbH" vs. "Ges.m.b.H.), accept order "under reservation" instead of blocking the order button. In phase 3 (private) with 3DS2 stripe payment allow account confirmation via the payment proof. Output one-time recovery codes during passkey onboarding.
6. **Missing specialist edge cases close:**
   - **Split payment (customer credit + stripe/transfer)** explicitly in [47](47-ablaeufe-rueckfaelle.md) Model A-05-A-09/A-20 (reservation, 30 min release, refund order).
   - **"Close area on request** ([09](09-lieferung.md)) in test chain K-12–K-15 and task catalog ([48]](48-admin-aufgaben-lager-lieferanten.md)).
   - **Delivery page in the browser ([09](09-lieferung.md)):** Encrypted short-term off-line buffer (only for the current tour) for radio holes/server rooms.
   - **EU B2B subscriptions ([19](19-abos-hosting.md)):** Automatic quarterly UID repeat check for reverse charge; Dunning-Retry + Self-Service payment media changes when the entry fails.
   - **Equipment file ([20](20-kundenkonto.md)):** Automatic +12 month warranty extension after RMA improvement (§ 10 para. 2a VGG); own field `rechnungs_email` for different accounting addresses.

### 2.2 Relieving in 1-person operation (admin efficiency)

1. **Collectable & Collectable Tickets ([48](48-admin-aufgaben-lager-lieferanten.md)):** Instead of generating a single IT ticket for each price release and automatic supplier change: Bulk release in the admin app, daily collection tickets (e.g. B. "Price releases 16.12.2026" and pure info logging in case of successful supplier change within category 1 (without loss of date, margin ≥ 5 %).
2. **Distributor order bundle (cut-off batching):** ==References== The first step is to combine the two components of the system (e.g., at 3:00 p.m. per distributor) (sparting of lower volume surcharges and receipt of goods; immediate orders).
3. **Proposal O-113, not yet released: Level 3 instead of Level 4 when repayment to the original payment source ([13]](13-administration.md), [42](42-geschaeftsregeln-ablaeufe.md)):** Refunds > €1,000 back to the same Stripe payment or original customer IBAN via **Stage 3** (with hardware key) **Stage 4** (24 h + second device) to deviating/new IBANs and own bank data.
4. **Architecture slimming (sparts massively operating and maintenance time):**
   - **Delete Valhalla Routing VM:** Count postcode travel time matrix quarterly as batch job and load as static table in PostgreSQL (spart 1 permanent VM with 32 GB build RAM).
   - **`ppc-sealservice` ([49](49-siegeldienste-vertraege.md)) freeze until after phase 2**to focus the individual developer budget on the productive shop.
   - **Process consolidation:** Internal services as Crates in modular monoliths `ppc-core` (with worker subcommands); hard process boundaries on real safety zones (`sedat`, `ppc-payhook`, `ppc-mcp`, `ppc-signer`).

---

## 3. Global benchmark of leading and emerging shop systems

About the six case studies from Idea X-11 ([43](43-erweiterungskatalog.md)), the comparison with the world's leading and most modern commerce platforms (as of the end of 2026), where PPCShop is already superior (CRA transparency, PQC-TLS, cryptographic journal, local GDPR AI, e-billing from start) and which tried and tested samples should be taken over specifically:

| Platform / Model | Global starch (2025/2026) | Concrete benefit for PPCShop | Classification |
|---|---|---|---|
| **Shopify Plus** (Global SaaS market leader) | **Checkout Extensibility**, **Shopify Flow** (event-driven rules), native **B2B Company Profiles** and **Storefront MCP / Agentic Commerce** | Single B2B/B2C account with clear context change (already in [53](53-vertriebsphasen.md)), configurable release/alarm rules without code deployment, preparation for **Agentic Commerce**. | Partially present; add rule configuration & Agentic bridge |
| **Shopware 6** (DACH/EU standard) | **Rule Builder & Flow Builder**, strong legal certainty of the DACH, **B2B Suite** (offer workflows, cost centres, quick order), data sovereignty | Parametric price/shipping/freedom rules clean data driven instead of hard-coded; fast B2B shopping basket upload (O-84) and divisible company baskets. | High benefit for Phase 2 & Stage 4 |
| **Medusa.js 2.0** (Leading modern OSS framework) | **Durable Execution / Saga Workflow Engine**: Multi-level commerce processes (reserve → payment → ERP/deposit → shipping) with automatic compensation for errors | Turns off the 36 relapses [47](47-ablaeufe-rueckfaelle.md) in Rust structurally maintainable: instead of distributed `if/else`-Error paths defined, idempotent workflow steps with explicit compensation function and state persistence in PostgreSQL. | **Very high architecture lever** (phase 1/2) |
| **Saleor & commercetools** (Global API-first / MACH) | Strictly typed **Contract First APIs**, decoupled event webhooks, multi-warehouse allocation | **OpenAPI code generation** (`utoipa` in Rust → generated C# client for the WPF admin app) to exclude schema drift between AI-generated backend and frontend. | **Insert immediately before AP-6** |
| **Adobe Commerce / OroCommerce** (Enterprise B2B) | Granular **Company hierarchies**, Requisition Lists, **Quota-to-order** with version diff, different accounting contacts | Derogations `rechnungs_email` per company/cost point, shared company basket before release, clear diff view for offer/price changes. | Low effort, high B2B benefits |
| **Digitec Galaxus, Thomann & Amazon Business** (IT/Technology UX benchmarks) | **Parametric facet filters** (RAM, CPU, connectors, immediately available), **Content/Community Trust** (transparent guarantee/return rates), **Self-service RMA tracking**, **Quick Order Pads** | PPCShop has already described the technical characteristics as `jsonb` (`ppc-kompat`) and the customer devices in the device file ([20](20-kundenkonto.md)) → **" Fits to my devices" badge** + parametric filters + early RMA status tracking in the account + **`endoflife.date`-API** for the list of installations. | **Strongest IT all-setting feature** |
| **Agentic Commerce 2026+ (Stripe ACP & MCP)** | Open **Agentic Commerce Protocol (ACP)**-Standard (Stripe + OpenAI, Apache 2.0) with **Shared Payment Tokens (SPT)** for AI-supported purchasing agents | PPCShop already starts **Stripe** (O-108) and **`ppc-mcp`** ([04](04-dienste-api-mcp.md)). A later ACP bridge to `ppc-mcp` + `pay-stripe` makes PPCShop without lock-in future-proof for external purchasing agents (recorded as **X-12** in [43](43-erweiterungskatalog.md)). | Future option after phase 3 (X-12) |

**What PPCShop does NOT consciously do from large systems:** No microservice zoo (Kubernetes, Kafka, Elasticsearch, Redis), no uncontrolled third-party plug-in hell (CRA supply chain risk!), no cloud lock-in and no sharing of customer data with external AI services.

---

## 4. Check the schedule and schedule (100% AI coding, 1 solo reviewer)

### 4.1 The core risk of 100% AI coding with an auditor

The existing plan ([17]](17-umsetzungsplan.md), [52](52-beratung-terminplan.md)), it is recognized that: **are not writing code, but integration, partner acceptance and checking the bottleneck**. However, 100 % AI code generation poses three specific risks that are identified in [52].](52-beratung-terminplan.md) not yet covered:

1. **Self-examination bias ("AI verifies own AI"):** If the same AI agent writes code *and* tests and Wolfgang only receives a report in red tests (`abnahme.md`==References====External links== The system is not visible in green CI, but in the case of a green CI.
2. **Review fatigue & bottle neck:** AI generates thousands of lines of Rust/SQL/C# in a few hours. A single developer with 20 h/week cannot evenly test this amount – without risk classification critical errors slip through or the backlog stops the progress.
3. **Multi-Agent & Cross-Language Drift:** In parallel work of several AI systems (PPCShop in Rust/C#, CRADiPa, ShopTest) and missing code generation for contracts (Rust](50-cradipa-anbindung.md) gezeigt haben).

### 4.2 Proposal for AI examination · O-112 open

1. **Three-stage risk review gate:**
   - **Level A (CI-Gate, sample):** Documentation, texts, formatting, pure test extensions without productive code.
   - **Stage B (cross-model review + deviation report):** Standard CRUD, templates, feed parser, catalog views. **Second independent AI model** examines PR against specification, security and edge cases; Wolfgang only checks the open findings and the test result.
   - **Stage C (compulsory depth review Wolfgang + Cross model + contract test):** `SECURITY DEFINER`-SQL, migration, crypto/signing service/journal, payment/refund/BMD, Auth/passkeys/admin levels, `sedat`- Rules, CRA signage. Maximum **a** Stage C-PR in decrease at the same time.
2. **Contract-First vs. AI-Drift:** OpenAPI Schema from `ppc-core` (`utoipa`) automatically generates the C# admin client; SQL queries run mandatory in CI against real PostgreSQL 18 using the technology confirmed in AP-10; bidirectional contract tests with CRADiPa run on each PR.
3. **Pre-deploy smoke test also for K1/K2-hotfixes:** No AI-generated hotfix may be used only with isolated Crate Unit tests in production ([36]](36-release-zyklus-rueckfall.md) (see section 4.2.1.2). An automatic smoke test (< 2 min with PostgreSQL + simulators) is mandatory *before* the rollout, because misbooking cannot be undone in the append-only journal.
4. **Hard PR size limit:** Limit AI PRs to max. ~400–600 modified productive lines (without generated code/tests), each exactly bound to a work package and specific scenario IDs.

### 4.3 Critical examination of the schedule from [52](52-beratung-terminplan.md)

The 78 calendar weeks in [52](52-beratung-terminplan.md) (January 2027 – June 2028) are methodologically sound but wise **Four specific weaknesses** on:

1. **Covered residue in level 0 (`PPCShop/docs/stufe-0.md`):** In week 1–2, central operating bases are still open (staging, D2 readiness nodes, `sedat-kern`, `ppc-probe`, SLSA/signed releases, real WORK O-09, real TSA V-39, migrations as `ADMIN_AKTION`). At the same time, only **8 weeks (04.01.–26.02.2027)** AP-4, AP-5, AP-6, AP-7 *plus* infrastructure to be done. **Evaluation:** Only durable at 20 h/week if WORM (O-09), tax advice (O-01) and infrastructure are immediately decoupled – otherwise step 0 will slide by 4-6 weeks.
2. **Lack of fixed statutory deadlines in the timeline:** Der **BattVO Day 18.02.2027** (Removability / battery pass) is missing completely; the already active **CRA reporting obligation (since 11.09.2026)** must be clarified as explicit Scope test (O-43) in January 2027.
3. **Capacity realism (20 h vs. 10–12 h/week):** In the ongoing daily business of an IT individual company, 20 h/week for 18 months without break-ins (customer emergencies, annual financial statements, holidays) are very ambitious. As early as phase 1 (June 2027), the current shop operation eats 3–5 h/week of the test time.
4. **Saving potential through focus (10–14 weeks of profit):** By (a) freezing of: `ppc-sealservice` until after phase 2, (b) strike the Valhalla-Duration VM, (c) cross-model review (semi-routine review time at stage B PRs) and (d) automatic total test (spart ~150 h hand protocols) the critical path can be stabilized.

### 4.4 Recommended readjusted target corridor (2 scenarios)

| Milestone | Content & Hard Requirements | Scenario A: **20 h/week** (optimized with cross-model review & focus) | Scenario B: **10–12 h/week** (realistic IT everyday) |
|---|---|---|---|
| **M0 · Prelude & right-scope** | O-01 (BMD), O-09 (WORM with EU copy), O-43 (CRA-Scope), V-02 (Stripe), V-14 (ecosio), **BattVO test (day of issue 18.02.2027)** | **O-43 immediately, batteries before 18.02.2027**, rest until 28.02. | **Same technical periods** |
| **M1 · Level 0 (Internal)** | AP-10 before AP-5 and AP-6, AP-4 to AP-9, AP-11 and test runs AP-12 to AP-14 according to [55](55-technik-phase-1.md), Staging, D2-Failover, D3-Restore + DSG-05, BMD test import error-free, queue, OpenAPI→C# only after O-112 | **End of April 2027** *(instead of 09.04. – +3 W. realistic infrastructure buffer)* | **End of June 2027** |
| **M2 · Phase 1 (direct customer AT)** | AP-12 to AP-18 and H1/H2 accepted, closed webshop, invitation, invoice, e-bill/ecosio, bank balance, return, CRADiPa blocker CR-01/02/08 fixed | **July 2027** *(instead of 18.06.)* | **October 2027** |
| **M3 · CRA full compliance & Phase 2 (company)** | company registration, invoice/transfer/SEPA/Stripe card, **CRA files + technical sample P-01 with representation + SD-06 complete BEFORE 11.12.2027** | **November 2027** *(target before 11.12.2027)* | **CRA gate up to 30.11.2027 fix**; Phase 2, if applicable. **Q1 2028** |
| **M4 · Phase 3 (public shop)** | Private customers, Stripe (Card/Klarna/PayPal ≤ 1,000 €), Bank Transfer/SEPA, withdrawal button (secure IBAN!), BaFG check, self-attack Cape 32 | **March 2028** | **Q3 2028** |
| **M5 · Level 3–5 (logistics, local AI, services)** | Delivery page (with tour-offline buffer), local AI-RAG, company budgets/abos, installation directory (`endoflife.date`), Zero Touch, Extension Catalog | **Q2–Q3 2028** | **Q4 2028 – Q1 2029** |

**Control rule (Friday check):** Every Friday, exactly three key figures are measured: (1) successfully executed A cases according to CI per build, test source references separately, (2) average human review time per PR (target: < 45 min at level B, < 3 h at level C) and (3) post-work rate due to AI errors. If the post-work rate exceeds 25% or if more than 2 PRs remain in decline, the AI generation will be paused until the backlog is removed and the cause is anchored as an automatic contract test.

---

## 5. Prioritized decision list for Wolfgang Preier

1. **Immediately (security & right):** C-01 (Separation of withdrawal and account data), C-02 (O-43 CRA portfolio schedule + SD-06), C-03 (BaFG separation of own building PC vs. The Commission has also proposed that the Commission should be consulted on the following proposals:
2. **Before stage 0:** Check AP-10 and AP-8, restart, HTTP 503, hash contract v1 and AP-11. ==References====External links==* Official website O-112.
3. **Before Phase 1/2 (Enlargement & UX):** Delete Valhalla-VM (batch table), `ppc-sealservice` Freeze until after phase 2, persistent shopping cart, collect/cut-off batching and release Level 3 original refund.
4. **Differentiation (phase 2/3 & stage 4):** Parametric IT filter + " Fits to my devices, tiered small package tray (X-04 prefer), automatic list price offers > 1,000 €, `endoflife.date`-Connection.

Co-author: Google Antigravity (Gemini)

Co-author: OpenAI Codex
