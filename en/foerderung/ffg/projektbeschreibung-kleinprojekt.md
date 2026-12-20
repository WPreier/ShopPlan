> English machine translation for review · Co-author OpenAI Codex · [German source](../../../foerderung/ffg/projektbeschreibung-kleinprojekt.md)

# FFG basic programme Small project: project description (draft)

**Project title:** Relapse-proof business processes for B2B online trading of micro-enterprises (working title "PPCShop processes)
**Applicant:** Individual enterprise Ing. Wolfgang Preier, Penguin Power Communication, or the GmbH, depending on the result of the first interview with the FFG (O-96: freely selectable)
**Duration:** 12 months, beginning «month 2027»
**State:** Plan 1.0.16, 9. ==References== Structure according to the FFG template "Project description Basic program" [T-45]; Programme rules [T-44]. Placeholders in «...» added Wolfgang ([Checklist](../checkliste-einreichung.md)).

Technical background and context: [Technical description](../technische-gesamtbeschreibung.md). Technical basis: [Ch. 47 Processes and relapses](../../docs/47-ablaeufe-rueckfaelle.md) and the novelties [N-01](../../neuheiten/N-01-gebundene-kasse.md), [N-03](../../neuheiten/N-03-uebergabe-qr-passkey.md), [N-04](../../neuheiten/N-04-b2b-freigaben.md), [N-07](../../neuheiten/N-07-rueckfall-vertrag.md), optional [N-08](../../neuheiten/N-08-lokale-ki-gepruefte-werkzeuge.md).

---

## 1. Company description

Penguin Power Communication (PPC) is an IT company located in 7441 Pilgrim's Village (Burgenland) with the trade and commercial agency as well as IT services. PPC sells and builds IT devices (servers, networks), operates services for business customers and offers maintenance and subscriptions. About 90% of customers are companies. PPC employs "number" employees; owner Ing. Wolfgang Preier develops the software himself.

Own inputs used by the project (self-financed, not part of the funding): the incoming service **sedat** (Rust, TLS 1.3 with hybrid post-quantum key exchange, 220 automatic tests), the static server **seda**, the contact form **Tannbru**The mail queue **M-Con**, as well as a public, independently audited plan with 47 chapters (Repository ShopPlan).

«Sales, employees, year of foundation, SME status by EU definition (smallest enterprises)»

## 2. Project description

### 2.1 Objectives

Main objective: A micro-enterprise should be involved in online retailing with corporate clients **all business operations as safely as a large business**, without own IT department. Specifically:

| Objective | Measurement at end of project |
|---|---|
| Z1 No order at a price or condition that the customer has not seen | 0 Deviations in 21 relapse scenarios (RF-01 to RF-21) and in pilot operation |
| Order Z2 corporate customers with budgets and releases without media break | Release in maximum 2 working days (O-91), price from the order button specified (O-93) |
| Z3 Handover of the goods verifiable without own delivery hardware | any delivery with cryptographic confirmation (passkey) in the journal |
| Z4 Each of the 36 processes is scheduled to end: termination, timeout, error or completion | 100% of the automatic test procedures per relapse |
| Z5 pilot operation at PPC | 3 months Real operation with «number» corporate customers |

### 2.2 State of the art

- **Shop systems** (Shopware, WooCommerce, Magento, Shopify) check the shopping cart when ordering and report errors as list [T-31], [T-32]. But they do not show the **Consequences** a change (e.g. For example, a cheaper item presses the order under the limit of free delivery) and does not bind the order to the seen stand.
- **B2B allowances** there are large procurement systems (SAP Ariba, Coupa) with OCI/cXML. For micro-enterprises they are too expensive; shop plugins usually only offer "order waiting for release" without deadlines, price protection or equality of customer and dealer admin.
- **Proof of delivery** deliver parcel services with own hardware; a small dealer with own delivery has only paper.
- **Error handling** In shops, the route to success is usually described; time outruns and unclear answers from payment and parcel partners lead to double bookings or hanging orders. Patterns such as idempotence keys and sagas are known [T-16], [T-29], but not implemented as a complete contract for all processes of a shop.
- Research 9.12.2026: no open source solution known to connect these four parts (details in N-01, N-03, N-04, N-07, respectively §3).

### 2.3 Novelty and protection

| Novelty | Core |
|---|---|
| N-01 Cash registers | Order is only valid for the check-in stand (version + checksum); check chain K-01 to K-20 is recalculated at the click; every deviation including consequences is shown; customer decides per position (accept, delete, in order list, change quantity, offer) |
| N-04 two-stage B2B release | Right of release per account deposited with the customer and visible; customer admin and PPC admin equal to the decision maker; price fixed from the order button; deadlines 14 days customer, 2 working days PPC; **Immediate acceptance** for selected customers on account or SEPA (O-92) |
| N-03 handover with QR and passkey | QR code contains only a random, revocable address; sender and recipient confirm with passkey; confirmation as signature in the journal |
| N-07 Relapse contract | Each sequence has four planned outputs, ten basic rules, time limit run each minute, synchronisation run instead of blind repetition, each relapse a test |

**Protection:** The results are published under Apache 2.0. The competitive advantage of PPC lies in operation, in the lead and in experience, not in patents. "If desired: brand "PPCShop" filing.

### 2.4 Benefits, Environment and Society

- **Customers:** no nasty surprises at the price, understandable approvals, verifiable delivery.
- **PPC:** less manual work in case of errors, fewer defaults on claims (acceptance only after payment or release), basis for growth without additional office staff.
- **Other micro-enterprises:** Transferable, open processes.
- **Environment:** own tours with route planning and electric vehicles bundle deliveries; packaging according to PPWR with carton proposal (own power, [Ch. 45](../../docs/45-ppwr-verpackung.md)).
- **Accessibility:** Change dialog of the cash register according to EN 301 549 / WCAG 2.2 AA.

### 2.5 Risks and solutions

The most common reason for rejection according to the FFG is **Underrated development risk** [T-45]. That's why here:

| Risk | Probability | Impact | Countermeasure |
|---|---|---|---|
| R1 check chain with 20 rules becomes contradictory (one correction triggers the next one) | Medium | High | Rules as pure functions, recalculation to fixed point with upper limit 5 rounds, property tests with random baskets |
| R2 customers do not understand the change dialog | Medium | Medium | Prototype with 5 pilot customers, user test before AP2 end, simple language |
| R3 Passkey-PRF on delivery phones not available everywhere | Medium | Medium | Early check (month 2); relapse: passkey without PRF + device binding |
| R4 partners (payment service, bank, package) behave differently than documented | High | High | Tests against simulators (own input or output) NLnet C), then decrease against real test inputs |
| R5 Legal changes (consumer law, bus) during the term | Medium | Low | Rules as data, quarterly control radar |
| R6 One-person development, developer failure | Medium | High | Plan value = module weeks × 2; full specification public; daily local backup; "represent" |
| R7 Performance at peaks | Low | Medium | Small scale (100 orders/day); load test with 10 times tip |

## 3. Work and schedule

### 3.1 Bar chart (months 1 to 12)

| AP | Title | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| AP1 | Project management, exploitation | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ |
| AP2 | Relapse contract: time-limit, reconciliation, conditions (N-07) | ■ | ■ | ■ | | | | | | | | | |
| AP3 | Binding cash register and check chain (N-01) | | ■ | ■ | ■ | ■ | | | | | | | |
| AP4 | B2B approvals and immediate acceptance (N-04) | | | | | ■ | ■ | ■ | | | | | |
| AP5 | Handover with QR and passkey (N-03) | | | | | | | ■ | ■ | ■ | | | |
| AP6 | Integration, relapse tests RF-01 to RF-21, pilot operation | | | | ■ | | | | | ■ | ■ | ■ | ■ |
| AP7 | optional: local AI with tested tools (N-08) | | | | | | | | | | ■ | ■ | |

### 3.2 Work packages in detail

| AP | Contents | Result (milestone) | Hours |
|---|---|---|---|
| AP1 | Planning, time recording per AP, delimitation to NLnet, reports, publication | Interim and final report | 80 |
| AP2 | State model of all 36 processes, time schedule (each minute), reconciliation process for unclear partner responses, reservations with expiration time, write stop | M1 (month 3): all time limits from O-91 automatically effective, RF-07 to RF-10 green | 240 |
| AP3 | Cashstand with version and checksum, check chain K-01 to K-20, change dialog with consequences, order list, order in one transaction, price fixing | M2 (month 5): RF-01 to RF-06 and RF-17 green, user test with 5 customers | 360 |
| AP4 | Right of release per account, budgets, customer and PPC clearance, deadlines and reminders, immediate acceptance, equality of admins | M3 (month 7): RF-09, RF-12, RF-21 green, corporate pilot | 240 |
| AP5 | QR label with random address, package page, recipient signage page, delivery page with passkey, journal entry | M4 (month 9): delivery in real tour | 200 |
| AP6 | Total integration, Simulator tests, Accessibility, Load test, Pilot operation 3 months, Troubleshooting | M5 (month 12): pilot report, decrease Z1 to Z5 | 320 |
| AP7 | optional: AI-accompanying texts for releases and offers, numerical verification of the result | M6 (month 11): Test set passed | 120 |
| | **Total** (excluding AP7: 1.440) | | **1.560** |

The hourly values follow the plan: Module weeks × 2 ([Ch. 17]](../../docs/17-umsetzungsplan.md)).

## 4. Resources

### 4.1 Staff

| Person | Role | Share | Hours |
|---|---|---|---|
| Ing. Wolfgang Preier | Project management, architecture, development | «%» | «1.200» |
| "Employees" | Tests, pilot operation, delivery | «%» | «360» |

### 4.2 Partners and third parties

No cooperation partners in the narrow sense (small project without cooperation: funding rate for small enterprises 45%). For example, for the user test, the quota increases to up to 60% [T-44].» Third party services: «Accessibility testing externally, approx. ... €».

### 4.3 Equipment

Available: Proxmox clusters at two locations, test servers, development computers, delivery vehicles. New (proportional): «Test phones for delivery devices, hardware keys».

### 4.4 Production and follow-up costs

Operation by end of project from own resources: server available, running costs "... €/year" (domains, object storage, payment service fees).

### 4.5 Financing

| Type of cost | Amount |
|---|---|
| Staff «according to FFG cost guide: salary or salary Employer's wage + overheads | «…» |
| Costs of materials and materials | «…» |
| Third-party costs | «…» |
| **Total cost** | «…» |
| requested support (45%, maximum 90,000 €) | «…» |
| Own resources | «…» |

Note: Counting at the FFG **Actual** Personnel costs according to cost guide, not the set-off rate of 75 €/h from O-83. The rules governing the wage of entrepreneurs apply to an individual enterprise; **Clear in advance with the FFG (O-96)**.

## 5. Economic potential

| Subject | Contents |
|---|---|
| Market | B2B IT trade and services in Austria and neighbouring countries; customers are mainly small and medium-sized companies "add market figures" |
| Competition | large mail order with fully automatic shop, but without consultation and self-construction; local IT dealer with advice, but without B2B functions |
| Target group and USP | Business clients, the advice **and** want a reliable online channel: fixed prices, releases, verifiable delivery, invoice as e-invoice |
| Price | Market prices with minimum premium and minimum cover 5 % (O-83) |
| Article | Ceiling Planning 100,000 € turnover/year, up to 100 orders/day "complement target per year" |
| Marketing | Existing customers, price portals, newsletters ([Ch. 21](../../docs/21-marketing.md)) |
| Exploitation of the open results | Release under Apache 2.0; "Furnishing and operation" service for micro-enterprises other than possible second pillar |

## 6. Business strategy and economic aspects

- **R&D strategy:** PPC develops its core software itself and open source (sedat, seda, ShopPlan). The project is the next step from the plan to real operation.
- **Value added in Austria:** Development, operation and delivery in Burgenland; data center in Austria.
- **Social aspects:** Time recording and location of the delivery agents only on the open side, with information according to ArbVG/AVRAG; no behavioral control.
- **Gender and diversity:** «Information on team and equal opportunities»; barrier-free surface.
- **Without support:** The processes would be developed gradually alongside the daily business, with a delay of "about 1 to 2 years", and probably without complete relapse tests and without publication.

## 7. Supplements to the cost plan

- **Demarcation to NLnet:** Journal with seals (NLnet A), supply chain tracking (NLnet B) and simulators (NLnet C) are **not** Part of this application; this project **uses** They. Each hour is assigned exactly to one application; the time recording is carried out by the AP-Kürzel and the application ([Technical description §11]](../technische-gesamtbeschreibung.md)).
- **Own benefits before start of project** (sedat, seda, plan) are not eligible and not included.
- «In detail, justify the costs involved.»

## Sources

[T-16], [T-29], [T-31], [T-32], [T-44], [T-45] in [source directory]](../../quellen/README.md).
