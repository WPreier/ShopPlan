> English machine translation for review · Co-author OpenAI Codex · [German source](../CHANGELOG.md)

# Amendments

From version 1.0.1 on: Any change, no matter who it comes from (Wolfgang Preier or other examiner), is documented here with Who, What and When and gets the next version number (Patch + 1).

## 1.0.56 – 2026-12-23

Claude on behalf of Wolfgang Preier. SV-14 extended: all living European languages, except Bulgarian and Greek (script), and except Esperanto and Latin (chapter 35). Implemented in PPCShop 0.8.31 with 31 languages, now also in the administration. The AI test prompt is adjusted.

## 1.0.55 – 2026-12-23

Claude on behalf of Wolfgang Preier. SV-14: "only German" is dropped. The new requirement is German, English and all living EU languages with more than one million native speakers, except Greek and Bulgarian (chapter 35). Implemented in PPCShop 0.8.29. The AI test prompt states the new requirement. The historical review is unchanged.

## 1.0.54 – 2026-12-21

Co-author OpenAI Codex. ShopLab 0.8.28 connects personal pricing, address selection, credit and external test stock to invoice test orders. A confirmation and the latest 50 orders are available per contact. Austrian addresses only, no invoicing, mail, payment or dispatch.

## 1.0.53 – 2026-12-21

Co-author OpenAI Codex. ShopLab 0.8.26 supports personal invitations after invoice approval. The administrator confirms the contact and revision with a passkey. The contact registers a discoverable passkey at the shop. Editing or locking the customer invalidates sessions and outstanding invitations. Customer pricing, credit checks and invoice ordering still need to be connected.

## 1.0.52 – 2026-12-21

Co-author OpenAI Codex. Wolfgang Preier decided on 21 December 2026 to launch PPCShop without legacy data. O-40 does not apply to this shop and is not a launch dependency. Future shops may opt into migration. ShopLab 0.8.25 creates direct customers manually with new numbers, contacts, addresses and terms. Test approval for invoice purchases requires a passkey. Account access, order checks and actual invoicing remain separate.

## 1.0.51 – 2026-12-21

Co-author OpenAI Codex. ShopLab 0.8.24 tests AP-14 with synthetic customers, addresses, open items and contract snapshots. Preview shows mappings and balances. Level 3 approves the reviewed package with a passkey. Replaying a package does not duplicate records. O-40, real data, individual pricing, invitations and invoice purchases remain open.

## 1.0.50 – 2026-12-21

Co-author OpenAI Codex. ShopLab 0.8.23 uniquely identifies SKUs by manufacturer, supplier, manufacturer part number and optional batch. Groups inherit public attributes via the primary path and support rule-based memberships. Administrators may opt into a private-PC cookie with two hours of idle time and a twelve-hour hard limit.

## 1.0.49 – 2026-12-21

Co-author OpenAI Codex. PPCShop 0.8.22 introduces a central register of supplier, manufacturer, group, product and customer reference numbers. One primary group determines pricing. Additional memberships and multiple parents enable alternate navigation without duplicating products. AP-14 will add customer records.

## 1.0.48 – 2026-12-21

Co-author OpenAI Codex. ShopLab 0.8.20 adds product editing, master data, CSV mapping, price calculation, history and passkey approval. Only released listings reach the demo store. AP-14 follows with existing customers and invoice payments. O-24 remains open.

## 1.0.47 – 2026-12-21

Co-author OpenAI Codex. ShopLab 0.8.19 adds editable PDF text and styles, live excerpt and full preview, level 3 passkey approval and restoration as a new version. The sample customer supports paper or isolated email, print confirmation and queue monitoring. Production integration and delivery evidence are pending.

## 1.0.46 – 2026-12-21

Co-author OpenAI Codex. Wolfgang Preier confirmed ppcshop.at and rechnung@ppcshop.at. ShopLab uses the protected Sparkasse Baden account for test documents. Domestic Austrian documents omit the BIC. The discount deadline must not exceed the due date. Order confirmations contain no payment instructions, bank details, payment reference or QR code. Reloading the administration page reuses a valid browser session.

## 1.0.45 – 2026-12-21

Co-author OpenAI Codex. Chapter 55 adds the administration roadmap, acceptance criteria and AP-11 lab status.

## 1.0.44 – 2026-12-20

OpenAI Codex. O-24 remains open. Signed health check passed. Ticket lifecycle test deferred.

## 1.0.43 – 2026-12-20

Co-author OpenAI Codex. Interactive administration over SSH or local terminals, PPC customer 02 and SMTP heartbeat.

## 1.0.42 – 2026-12-20

OpenAI Codex. Clarified the access policy, corrected Markdown links and added a language coverage check.

## 1.0.41 – 2026-12-20

Wolfgang Preier and OpenAI Codex. Local console management and WebAuthn binding, lock and escalation. English version as a machine translation for review.

## 1.0.40 – 2026-12-20

Co-author: OpenAI Codex. Shoplab with sample catalog, TLS, database sample and M-Con documented.

## 1.0.39 – 2026-12-17

Wolfgang Preier, co-author: OpenAI Codex. SD-10 and SEAL-01/02 for PPCShop 0.8.7. The former Mumo exclusion is not applicable. Mumo may be used as soon as the app is available in Europe and allowed for the respective use.

## 1.0.38 – 2026-12-17

Wolfgang Preier, co-author: OpenAI Codex. H-2 and O-12 decided. AP-10 started with PPCShop 0.8.6. CSV transfer and samples for each import, reporting ready done, two-stage WORM set and KMBHelp compared against documentation and code.

## 1.0.37 – 2026-12-16

Co-author: OpenAI Codex. Complete check of Claude compared to 1.0.36 and PPCShop. Chapter 56 documents H-1 to N-6, additional findings and clearance limits. ADR-36 as proposal, AP-15 to AP-18, H1/H2, acquisition, BaFG, CRA, service addresses, feedback, meetings, test registers and supplier contracts specified. O-46 as omitted. No open decision-making.

## 1.0.36 – 2026-12-16

Co-author: OpenAI Codex. Notes from Claude compared with PPCShop, ShopTest, M-Con, sedat and seda. Hash contract v1 maintained, evidence deviation documented. Chapter 54 corrected, Chapter 55 supplemented with technical proposal AP-10 and AP-11 to AP-14. Mumo excluded. Test source index limited and ten cases of acceptance added. No change in production.

## 1.0.35 – 2026-12-16

Who: Google Antigravity (Gemini) on behalf of Wolfgang Preier (depth test of ShopPlan 1.0.34 and PPCShop 0.8.4). Was:

* **New chapter [54 Deep Check: Vulnerabilities, Global Benchmark and AI Schedule](docs/54-tiefenpruefung-benchmark-ki-plan.md):**
  * **Operational safety & architecture (A-01 to A-08):** Journal/audit separation against global write lock, DB timeouts & D2 emergency script against hanging commits, HTTP 503 for web hooks in write stop, hash contract cleaning (Ch. 06 vs. 40), `seda-medien`-RAM relief & `sedat` By-route rate limit, job cue with backoff/DLQ, decoupling `ppc-signer` Manifesto vs. Daily seal, consistent correction ID & secure Expand/Contract rollback.
  * **Security, CRA & EU compliance (C-01 to C-06):** Secure IBAN entry in unauthenticated revocation button, CRA Art. 14-Reporting obligation (since 11.09.2026) & SD-06-Lücke (`final_incident_1m`), BaFG/EAA separation (own-building PCs not covered by OS by micro-enterprise exception), BattVO date 18.02.2027, 5a/10a firmware & Class I Notified Body risk, missing deadlines in Chapter 39 and R2R/DSA/Omnibus gaps in Chapter 24; complete list of chapter oppositions requiring adjustment.
  * **UX, IT workflows & 1-person operation:** Persistent shopping cart (`kunde_id`), small-package relay / X-04, B2B IT opt-out for on-site setup, automatic non-binding list price offers > €1,000, split payment & close area in chapter 47/48, offline tour buffer in the delivery page, collective sharing/cut-off batching, level 3 original reimbursements, slimming (Valhalla batch instead of permanent VM, `ppc-sealservice` freeze until after phase 2).
  * **Global benchmark:** Structured derivatives from Shopify Plus, Shopware 6, Medusa.js 2.0 (Saga/Durable Execution), Saleor/commercetools (Contract-First OpenAPI→C#), Adobe/OroCommerce, Digitec Galaxus/Thomann/Amazon Business and Agentic Commerce (Stripe ACP + `ppc-mcp`).
  * **AI schedule and schedule (100% AI coding, 1 solo reviewer):** 3-level risk review gate with cross-model review against self-test bias, pre-deploy smoke test also for K1/K2, BattVO fix date 18.02.2027, realistic infrastructure buffer for level 0 and 2-scenario schedule (20 h/week vs. 10-12 h/week).
* **Kap. [52](docs/52-beratung-terminplan.md) & [17](docs/17-umsetzungsplan.md):** Solo AI governance, BattVO milestone and reference to chapter 54 added.
* **Kap. [43](docs/43-erweiterungskatalog.md):** Extensions X-12 (Agentic Commerce / Stripe ACP), X-13 (ESD licenses & CarePacks), X-14 (passes to my devices) & parametric IT filters) and X-15 (B2B pre-exchange & loan devices).
* **Kap. [15](docs/15-tests.md):** Fixed the obsolete mPAY24 entry (O-108).
* **README.md, Kap. [00](docs/00-uebersicht.md) & `gesamt/shopplan-gesamt.md`:** Updated to version 1.0.35 and re-created the entire document.

Co-author: Google Antigravity (Gemini)

## 1.0.34 – 2026-12-16

Who: Claude on behalf of Wolfgang Preier (decision O-108 per card, 16.12.2026, 17:40). What: Companies also pay in phase 2 with credit card via Stripe; mPAY24 is not applicable (O-22, V-03 done), V-02 Stripe is already done before phase 2. Chapter 00, 01, 02, 08, 12, 14, 17, 18, 22, 26, 31, 33, 47, 52, 53, tests KAS-05, ZAH-02, ZAH-12, ZAH-13, PH-08. Company cards without online limit, only cumulative order limit.

## 1.0.33 – 2026-12-16

Who: Claude on behalf of Wolfgang Preier (reply of 16.12.2026, 17:10 to the review of Codex). Was:

* **Private** in phase 3, by direct transfer and SEPA direct debit (CORE) **without online limit**, with card, Klarna and PayPal with 1,000 € gross per order (Ch. 53, 08, 01, 19, book/06; new tests PH-17, PH-18).
* **Credit card instead of Visa only** in phase 2: all card stamps that mPAY24 unlocks for PPC (Ch. 53, 08, 02, 17, 18, 31, tests).
* **Card, Klarna and PayPal run through Stripe** with a plugin `pay-stripe` (Kap. 53, 02, 08, 17, 22, 26, 31, 33). New open points O-107 (Klarna variants and availability via Stripe in AT) and O-108 (maps in phase 2 may also be available via Stripe).
* **Automatic total test instead of manual test protocols** (Ch. 52): each scenario ID has an automatic test, report to Wolfgang only if deviation. `tests/protokoll.mjs` replaced by `tests/abdeckung.mjs` (coverage report on PPCShop and ShopTest).
* **Modellers and Chat Pilot P-05** from chapter 52 as an idea **X-11** in the catalogue of enlargements (Ch. 43), at least after phase 3.
* **CRA-Report P-01** not immediately, but by 11.12.2027 at the latest (Decision Wolfgang, chap. 17, 51, 52).
* Minor deviations fixed: Seal services removed from the schedule January/February 2027 (connection later), chap. 51 to 53 in the chapter overview, state of implementation on PPCShop 0.8.3, old remains "Stripe first" and "no PayPal" removed.

## 1.0.32 – 2026-12-16

Default by Wolfgang Preier. Co-author: OpenAI Codex. Chapter 53 sets three distribution phases and the independent online limit. Access, payments, partners, schedule and test catalog adapted. No productive switching.

## 1.0.31 – 2026-12-16

Co-author: OpenAI Codex on behalf of Wolfgang Preier. Chapters 51 and 52 complement CRA roles, operational risks, international comparison, chat pilot, acceptances and appointments. Chapter 10 and tests aligned to Chapter 42. SD-06 specifies. tests/protocol.mjs creates empty test protocols.

## 1.0.30 – 2026-12-16

- Who: Claude (Opus 5.5), according to Wolfgang Preier's confirmation from 16.12.2026, 00:52 clock ("Please follow up plan, document everything"), all ten interpretations of the documents (PPCShop 0.8.0) and A-ADM-01 to A-ADM-07 (PPCShop 0.7.0) "ok.
- Chapter 12: new section on the state of implementation of the documents (`ppc-docgen`, Migration 0009) with the ten confirmed interpretations; note that the document number circles are RE, GU, LS, AU, MA, AN and "AR- is the BMD booking symbol.
- Chapter 13: New section on the state of implementation of the Admin API (`ppc-admin`, Migration 0010) with A-ADM-01 to A-ADM-07.
- Chapter 17: Week 3 and core of week 5 completed, confirmations from 16.12.2026, work packages AP-0 to AP-3 completed.
- Chapter 06: Event types from PPCShop 0.7.0 and 0.8.0. Chapter 23: Design of documents up to the specification of PPC.

## 1.0.29 – 2026-12-11

- Who: Claude (Opus 5.5), Work Package AP-1, after the release of the work packages and the interpretations from PPCShop 0.6.0 by Wolfgang Preier on 11.12.2026, 23:07 o'clock.
- Chapter 07: State of implementation supplemented by PPCShop 0.6.0; compatibility check with the built rules, characteristics as `jsonb` and rules `kompat-1` in code; Power supply 75 W base load and 20 % reserve confirmed; delivery range x + 2 days confirmed to delivery forecast.
- Chapter 38: new section on the state of implementation (repositories, storage sites, stock, relocation with transit, reservations; open for week 20).
- Chapter 48: §3.1 Warehouse rule only for active sales agents; §3.3 Minimum stock point only if freely + openly ordered below (confirmed), supplier order; §6 `einkauf.bestellung`Number `OP-<Jahr>-<laufend>`, `ticket_status`; §9 State of implementation with deviations (`aufgabe.punkt`, no own table `aufgabe.admin_aktion`).
- Chapter 17: new section "Status of implementation" per module week with reference to the work packages AP-0 to AP-9; week 3 (documents) marked as still open.
- Chapter 06: Event types from PPCShop 0.6.0. Scenario LAG-01: Database test already available.

## 1.0.28 – 2026-12-10

- Who: Claude (Opus 5.5), according to decision of Wolfgang Preier of 10.12.2026, 22:21 clock ("The rounding is ok. Price jump max. 20% otherwise a manual release must be made.
- Chapter 07. Rounding per article group ("...,90" for accessories); Anomaly = Price 0 or jump over 20% against the current price, always manual release; jump stops only the article; state of implementation PPCShop 0.5.0/0.5.1.
- Chapter 47 A-25: 20 % jump threshold. Chapter 06: Event types from PPCShop 0.5.0. Tests IMP-02 and PRE-01 specified (PRE-01: already the second step +4% is above 5%).

## 1.0.27 – 2026-12-10

- Who: Claude (Opus 5.5), after release and "please continue by Wolfgang Preier (10.12.2026, 02:22 and 02:30).
- Chapter 50: State of implementation (PPCShop 0.4.0 Crate `ppc-cradipa`, Contract version 1, CI vs. real CRADiPa; 0.4.1 SD-08 way 1 with seven journal event types); SD-04 specifies (light from `GET /api/v1/products/{gtin}`), new findings CR-08 (EPR-booking without idemopotence) and CR-09 (PPWR-response without volumes).
- Chapter 06: Types of events from Chapter 50 added.

## 1.0.26 – 2026-12-10

- Who: Claude (Opus 5.5), after voting memo 01 by Antigravity (CRADiPa plan, 10.12.2026), presented by Wolfgang Preier at 01:56.
- Chapter 50: CRADiPa without public road; SD-07 statically over ppc-sitegen (mandatory blocks, `/pass/{gtin}.json`, `/01/{gtin14}`), widget only optional; port `TransparencySealPort` with `PpcSealServiceProxy`; Finds CR-06 (inline styles in widget) and CR-07 (runtime call); memory according to CR-05; storage of seals for at least 10 years.

## 1.0.25 – 2026-12-10

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier from 10.12.2026, 01:34 clock (CRADiPa installed by interface, no double development).
- New chapter 50 "CRADiPa in the PPCShop": Responsibilities, missing parts of the plan from chapters 03, 44, 45, 46, construction as own service, contracts SD-04 to SD-09, findings CR-01 to CR-05 in CRADiPa, division of tasks Claude/Antigravity, order.
- Notes in Kap. 44, 45, 46; O-104 to O-106 by Wolfgang Preier on 10.12.2026, 01:50 as suggested decided; promotion landscape included in the overall document.

## 1.0.24 – 2026-12-10

- Who: Claude (Opus 5.5), after notification and decision of Wolfgang Preier of 10.12.2026, 01:22 and 01:26 (O-103).
- NLnet claims A, B, C marked as obsolete (NLnet AI policy [T-46]); checklist adjusted; O-97 replaced by O-103.
- Neu `foerderung/foerderlandschaft.md`The Commission has also adopted a number of proposals for the establishment of a European Research Area (ERA) in the field of research and technological development.`funding.json` in ppc-sealservice 0.1.1, references in PPCShop 0.3.2 and ShopTest 0.2.1).
- Sources T-46 to T-56; chap. 46 and 49 added.

## 1.0.23 – 2026-12-09

- Who: Claude (Opus 5.5), according to the specifications of Wolfgang Preier from 9.12.2026, 23:42 h.
- Chapter 49: Repository `ppc-sealservice` (instead of proposal) `ppc-siegeldienst`) and address `seals.ppc.at`; W-1 and W-2 completed.
- **NLnet application A, version 2** (`foerderung/nlnet/A-restack-pqc-journal.md`): PQ-Journal and PPC-Seals, already financed code, 10 work packages, 600 h, 45,000 €; new **Reading version in German** (`foerderung/nlnet/A-lesefassung.md`).
- Chapter 29: CRA security report (weekly, after each merge, online on the branch) `sicherheitsberichte`) and audit procedures for all repositories.

## 1.0.22 – 2026-12-09

- Who: Claude (Opus 5.5), according to decision of Wolfgang Preier of 9.12.2026, 23:31 clock (O-102).
- Chapter 49 Section 6 new: Examination of existing free services (FreeTSA, Sigstore TSA and Rekor, Trillian/Tessera, OpenTimestamps), decision for own service "PPC seal", construction plan D1 to D5 (repository) `ppc-siegeldienst`, Log in C2SP tlog-tiles format, proof per hash, free additional anchor), contributions from Wolfgang W-1 to W-6. O-102 done.

## 1.0.21 – 2026-12-09

- Who: Claude (Opus 5.5), according to the specifications of Wolfgang Preier from 9.12.2026, 22:08 o'clock.
- **New Chapter 49 Seal Services:** Contracts SD-01 (signing service, internal agreement), SD-02 (qualified time stamp, requirements for the provider V-39), SD-03 (WORM, requirements V-08); counter-provisional the ShopTest simulators `signier-sim`, `tsa-sim`, `worm-sim` (ShopTest 0.2.0), tested with PPCShop `ci/sim-test.sh`. Proposals to offer seal services themselves (Level A "PPC Seal", Level B WORK Archive, Level C Qualified Service only check) with new repositories; new open point O-102.
- **Kap. 08:** 6 digits, numerical payment reference with ISO 7064 MOD 97-10 verification numbers (example `9382692027000001`), also in the shop FAQ. O-40 added.
- Chapter 17: V-08 and V-39 refer to the Treaties. Chapter 28: sedat 0.2.15 (Security Updates, CI).

## 1.0.20 – 2026-12-09

- Who: Claude (Opus 5.5), according to Wolfgang Preier from 9.12.2026, 14:16 clock ("I from here: insert interface on the side of the ticket system").
- **Chapter 11 Ticket Interface** aligned to the built opposite side: calls with exact fields (`kunde.nummer`/`name`, `kategorie` admin_decision/order/customer, `prioritaet` P1–P4, `bezug`, `fristhinweis`), form of reply with `ticket_id` (`JJ-NNNN`) and status values; `PATCH` with `erledigt`/`hinfaellig`/`offen` (closed remains closed), signature headers `X-PPC-Zeit`/`-Nonce`/`-Signatur`, Webhook bodies and repetition, `GET /health`. Customers' e-mail and phone no longer enter the ticket system, attachments are not available for the time being.
- Chapter 48 Section 2.3: Completion in a `PATCH`-Call; Request or completion without a shop decision will open the ticket again.

## 1.0.19 – 2026-12-09

- Who: Claude (Opus 5.5), according to the specifications of Wolfgang Preier from 9.12.2026, 2:04 p.m.
- O-99, O-100, O-101 accepted.
- **IT ticket:** IT-Ticket-ID is stored with each admin-action (`aufgabe.admin_aktion`, Journal) and everywhere as a link "IT-Ticket <ID>“ angezeigt; nach Erledigung im Shop schließt der Shop das Ticket automatisch als „erledigt“ (neuer Aufruf `PATCH /tickets/{id}` in Kap. 11).
- **Suppliers (Ch. 48, section 5 new, chap. 47 A-13):** Rejection → automatic replacement **and** open point with IT ticket; no response within 24 hours → open point, change only by admin; no supplier → open point, admin decides (despite ordering elsewhere, propose alternative, ask customers, cancel, wait), no automatic cancellation; after 1 working day critical, after 2 working days delay mail to the customer.
- Tests RF-22 and RF-24 to RF-27 adapted, new RF-32 and RF-33; Graph 24 and Book chap. 07 adapted.

## 1.0.18 – 2026-12-09

- Who: Claude (Opus 5.5), according to the specifications of Wolfgang Preier from 9.12.2026, 13:33.
- **O-94 decided:** Article "temporarily not available" as long as the minimum surcharge is below and the price is not released.
- **New chapter [48 admin tasks, minimum stocks and supplier choice](docs/48-admin-aufgaben-lager-lieferanten.md):**
  - Page "Open points" (starting from the admin app, reading the website in the office network, admin MCP) for everything an admin has to decide, with deadline, priority, automatic after deadline and catalog of types; one ticket per point in the IT ticket system (always in the shop decision). New Rule G-11 in chap. 47.
  - Storage rules per item and warehouse: minimum stock (with target stock and reorder proposal) or "externally sufficient" (an approved supplier with inventory > 0); display and K-07 afterwards.
  - Avoid supplier categories preferred, only if necessary (extendable, different from each item); category before price.
  - Rejection by a supplier: automatic change, first in the same category, then in the next worst category; no blind change if the answer is unclear.
  - No longer supplier: Line canceled, customer immediately informed with choice of other product, credit (credit or repayment), invoice/SEPA line or complete order cancel.
  - Data model, tests RF-22 to RF-31, virtual distributor for ShopTest, graphic 24.
- Adapted: Chapter 05 (Schema) `aufgabe`; meeting and cart aligned to 1.0.16/1.0.17), 06 (new events), 07, 11, 13, 17 (weeks 4, 5, 9), 18, 42 (sections 4 and 7), 47 (G-11, A-13, A-26, K-07, tests), `tests/szenarien.md` (RF-09 and RF-12 adjusted to 1.0.15, RF-21 to RF-31), Book chap. 07 and Glossary.
- New open points O-99 (calculation according to selection rule), O-100 (no customer choice within 14 days), O-101 (automatic reorder).

## 1.0.17 – 2026-12-09

- Who: Claude (Opus 5.5), according to the specifications of Wolfgang Preier from 9.12.2026, 02:17 o'clock.
- **O-98 decided (end of session):** Farewell signal (`pagehide` + `sendBeacon`) and no subsequent request within 2 min completed session and shopping cart; without signal the session ends after 1 h without life signs; maximum 12 h. Chapter 47 (Time limits, A-03, Cashier), Chapter 18, Book chapter 03 with explanation why the server does not see the closing directly.

## 1.0.16 – 2026-12-09

- Who: Claude (Opus 5.5), according to the answers of Wolfgang Preier from 9.12.2026, 01:59 o'clock.
- **Session and shopping cart (O-91 specified):** The shopping cart belongs to the session and is deleted with it. The session ends when the server detects its end (session cookie without expiry date, life signs every 5 min, end after 15 min without life signs, proposal O-98) or at the latest after 12 h. Note before expiration and when logging out: "Remove cart as order list? Mail and MCP drafts land as order list "Design" in the account. Amended: chap. 47 (Time limits, A-03, A-04, cash register), chap. 34, 35, book chap. 02, 03, 04.
- ARA note confirmed as a note on packaging disposal.
- **Promotion:** O-95 decided (75 €/h), O-96 decided (applicant freely selectable; NLnet about the sole proprietorship, FFG after initial interview), O-97 decided (NLnet A, B, C to 3.1.2027, afterwards FFG). Placeholders in the applications and in the checklist adjusted.
- New open point O-98 (life sign limit 15 min).

## 1.0.15 – 2026-12-09

- Who: Claude (Opus 5.5), according to Wolfgang Preier's guidelines of 9.12.2026, 01:04 (time limits, acceptance, price fixing, funding documents for NLnet and FFG).
- **O-91 decided (time limits):** Session while active, maximum 12 hours; cash level 30 min; Stripe 30 min; online order 24 h; prepayment 3 working days (remember after 2); PPC release 2 working days (necessary), return 30 working days, maximum 7 weeks; delivery 2 attempts. Built in in chap. 47 (time limits, A-06, A-07, tests RF-09), graphics 16 and 18, N-04, N-06, book chap. 03, 05, 06, 17.
- **O-92 decided:** Acceptance only after payment or release. Neu: **Immediate acceptance** per customer (set by PPC admin level 3, event CUSTOMER REGULATORY_GENERAL): normal order process with confirmation of GTC, ARA note and electronic delivery, then immediate automatic acceptance on invoice or SEPA collection; K-19 is not applicable for these customers. New test RF-21, new node in chart 16.
- **O-93 decided:** Price is fixed with the order button and does not change until release (Ch. 47 A-07, RF-12, Graph 18, N-04, Book chap. 05).
- **New folder [foerderdung/](foerderung/README.md):**
  - [Total technical description](foerderung/technische-gesamtbeschreibung.md): Layers, components with borders, internal and external interfaces with standards, data flows (order, partner call, journal and seal, release and supply chain, simulator test), dependency matrix N-01 to N-08, network, security model, technology and licenses, TRL, delimitation of financing.
  - Three NLnet applications in English, field for field with checked character limits: [A Restack, Journal with PQC Seals](foerderung/nlnet/A-restack-pqc-journal.md) (€30,000), [B CodeSupply, SBOM/VEX/Reference](foerderung/nlnet/B-codesupply-embedded-sbom-vex.md) (36,000 €), [C Restack, bank and parcel simulators](foerderung/nlnet/C-restack-bank-parcel-simulators.md) (24.000 €).
  - [FFG Project Description Small Project](foerderung/ffg/projektbeschreibung-kleinprojekt.md) after presentation, Chapters 1 to 7 with objectives, state of the art, risks, bar plan, work packages AP1 to AP7.
  - [Checklist for submission](foerderung/checkliste-einreichung.md); Graph [23](../diagramme/23_zusammenhaenge_foerderung.png).
- Sources T-40 to T-45 (NLnet Restack, CodeSupply, Form, Guide; FFG Small Project, Template).
- New outstanding points: O-94 (Article temporarily not available, A-26), O-95 (Hourly application), O-96 (Applicant), O-97 (Order).
- `gesamt/erzeugen.sh` Takes `foerderung/` In the general document.

## 1.0.14 – 2026-12-09

- Who: Claude (Opus 5.5), after the order of Wolfgang Preier from 9.12.2026, 00:10 h (view of all documents and graphics, relapses for each process, workflow catalogue with graphics, declaration "as for a school class", parts for EU funding applications, novelties as a separate category, e-book, sources).
- **Inspection and cleaning:**
  - All graphics 01 to 11 redrawn (as of 1.0.3 removed: Redis, Post Office, TLS per service, passkey per change, "Digital Gemini", S-07).
  - Chapter 05 now reads "Data: PostgreSQL `05-daten-postgresql.md`==References==
  - Chapter 04: Section ‘Input over sedat, blocks from `sedat-kern`“ und „Muster jedes Dienstes hinter sedat“.
  - The notes "Correction 1.0.5 and "Stand 1.0.9" in 18 chapters are now called "Committal (since ...)"; Bodies tested, no contradictions found. Chapters 19 and 30, adjusted in terms of language.
  - Redis is only mentioned as a decisive waiver (O-80) and in the historical review.
- **New chapter [47 Processes and relapses](docs/47-ablaeufe-rueckfaelle.md):**
  - Terms, four types of relapse (abruption, time outage, error, proper completion), G-01 to G-10 principles, table of all time limits.
  - Catalogue A-01 to A-36 with relapse table per sequence.
  - **Cash register (A-05) in detail:** Cashstand with version and checksum, check chain K-01 to K-20 (account, item, price, offer, quantity, season, availability, mandatory additional service, promotional code, voucher, minimum DB, delivery relay, delivery area, delivery costs, date, tax, payment method, company budget, PPC order limit, mandatory information).
  - Change of price in the cash register: Change box with consequences; customer can accept, delete position, move to order list, change quantity, delete everything or request quotation; then complete check chain new. Rule "each line counts" (price reduction can increase the total amount via the delivery relay).
  - Order accepted only after payment or. Release (Proposal O-92); Release: Company release before PPC release, price protection up to +5% EC (Proposal O-93).
  - Graphics 12 to 22 (overview, cash register, price change, relapse patterns, order states, payment, approvals, return and refund, reminder and lock, subscription, write stop).
  - Test scenarios RF-01 to RF-20 in [tests/scenarios.md](tests/szenarien.md).
  - References to Chapter 47 in Chapters 07, 08, 09, 10, 12, 19, 20, 35, 40, 42; Chapter 17 week 9 added.
- **New open points** O-91 (time limits), O-92 (acceptance only after payment or acceptance). The Commission has also taken a number of measures to ensure that the aid is compatible with the common market.
- **New document category [New features](neuheiten/README.md) (Construction kit):** N-01 bound cash register, N-02 Journal with hybrid post-quantum seals, N-03 handover with data-free QR and passkey, N-04 two-stage B2B clearance, N-05 manufacturer duty work bench, N-06 simulators bank and parcel service, N-07 relapse contract, N-08 local AI with verified tools. Each document can be presented individually, with state of the art (research 9.12.2026), TRL, work packages, risks and license.
- **New book version ["PPCShop simply explained"](buch/README.md):** 20 chapters and glossary, each function explained for a school class, with "Merke" and questions; instruction for the e-book with Pandoc.
- **New [source directory](quellen/README.md):** all sources of law `recht/quellen.tsv` with links to EUR-Lex and RIS, 39 technical sources (NIST FIPS 203/204, IETF-RFCs, W3C WebAuthn, PostgreSQL, Stripe, EBICS, ISO 20022, EPC-QR, Peppol, CycloneDX, OpenVEX, SLSA, Reproducible Builds, MCP, TRL and others), rules for new sources.
- Chapter 06: new types of events from chapter 47 added to the list of types (including: BESTELLUNG_ZURUECKGEZOGEN, BESTELLUNG_ERLOSCHEN, ZAHLUNG_ABGELAUFEN, ERSTATTUNG_AUSGEFUEHRT); vorhandene Namen wiederverwendet (KUNDE_ENTSPERRT, RUECKBUCHUNG_KARTE, PREIS_VEROEFFENTLICHT).
- `gesamt/erzeugen.sh` records novelties, books and source indexes in the complete document.

## 1.0.13 – 2026-12-08

- Who: Claude (Opus 5.5), according to the specification of Wolfgang Preier from 8.12.2026, 22:48 h.
- **Per account:** The customer is stored (featured in an account, owner has it in the installation); page "Dismissals" in the company account shows all users who decides; changes as RELEASE RIGHT_ENTERED by email to the owner.
- **Customer admin and PPC admin are equal to the decision maker** (PPC admin by personal agreement with the boss; in the admin app with admin level 2; clause in R-03). Journal and emails call who released.
- Chapter 20 (Roles: Customer Admin, Decision-makers as a feature instead of a role "Freelance"), Chapter 35 (Freelance Table and Rules), Chapter 24 (R-03), Chapter 17 (week 19), scenarios VK-22 to VK-24 adjusted, new VK-26 to VK-28; double number VK-21 from 1.0.12 fixed.

## 1.0.12 – 2026-12-08

- Who: Claude (Opus 5.5), according to the answers of Wolfgang Preier from 8.12.2026, 22:31 h, to SV-01 to SV-24.
- **SV-01 to SV-24 confirmed** (Kap. 35). More precise:
  - SV-01: no guest order, running customer is consciously accepted.
  - SV-07 (OCI-Punchout, cXML): **Later**, as extension X-10 in chap. 43.
  - SV-11 (Comparative lists): not in the first version; feature templates and values starting from the start in the catalog, display in the next version (O-66, chap. 17 week 19).
  - SV-16: currently one warehouse (Pilgersdorf) and the distributors; relocation, selection and inventory of each warehouse only with the second warehouse (Ch. 17 Week 20, LAG-01, LAG-02, LAG-06 on C).
  - SV-17 equals SV-10: Accessories and additional services in the common block "fits with it, maintained by admin, proposed by AI (Ch. 34, 35).
- **Released in the company account** holders: **Company admin** and give designated freebies; first decision applies, Journal with role and user, no release of own order, except for one authorized release (Ch. 20 new role Admin, chap. 35). Scenarios VK-22 to VK-25 (renumbered in 1.0.13, VK-21 was already in use).

## 1.0.11 – 2026-12-08

- Who: Claude (Opus 5.5), according to Wolfgang Preier's answer of 8.12.2026, 7:43 pm ("I meant AI Act, not DCA.), and his choice ShopTest for the simulators.
- **O-89 completed:** AI Regulation (Regulation 2024/1689) with AI-omnibus (Regulation 2026/1744) in its entirety in **Chapter 44, new section 8**: time limits (Art 50 since 2.8.2026, new prohibitions 2.12.2026, high risk Annex III 2.12.2027, Annex I 2.8.2028), rolls (PPC is **Providers** and operators of their own AI, downstream provider of the open model, trader and importer of devices with AI, provider of an "AI server" under their own name, employer, prohibitions and fixed rules of operation (no AI for credit, personnel, biometry, security functions), obligations as provider (Note, **Machine-readable marking** with mail header, XMP, later C2PA), high risk obligations voluntarily in simplified form, no own GPAI model, mandatory field `ki_funktion` in the catalogue, **AI-File**, Procedures **H-11 to H-14**. The list of the products is adjusted to the list of products and the roll table; Chapter 34 (marking, supplier role), Chapter 17 (week 18, V-48), Chapter 43 (X-09 high risk AI in the assortment), scenarios HER-13 to HER-18, source AI-Omnibus tested.
- **O-88 completed:** Simulators in the repository ShopTest (Ch. 18, 31). Cap. 31: Return codes aligned to the simulator (double submission technical with DU01 in pain.002, not as EBICS code), implementation status and still missing parts.

## 1.0.10 – 2026-12-08

- Who: Claude (Opus 5.5), according to the answers and the order of Wolfgang Preier from 8.12.2026, 16:59.
- **O-85 decided:** PPC is a manufacturer with all obligations and rights. **New Chapter 44** Manufacturer's obligations and product conformity: roles per product group, register of all known and future EU regulations (CE legal framework, LVD, EMC, RoHS, RED with DA 2022/30, GPSR, PHG/PLD, CRA, forced labor, WEEE/EAG, batteries with battery pass for UPS, REACH/SCIP, POP, ecodesign computer/server/standby/power supplies/phones, energy label, ESPR, repair, EUDR, DSA, DMA, Data Act, consumer law, EmpCo, Digital Fairness Act, BaFG, P2B, eIDAS 2.0, AI-VO, NIS2, charging transparency) with implementation in the shop; conformity path of own construction; manufacturer's file; processes H-01 to H-10; impact on all areas. Exceptions are made to small businesses, but the obligations are still fulfilled.
- **New Chapter 45** Packaging Regulation (PPWR) complete: rolls, schedule 2026 to 2040, master data, empty space check pack space, reusable boxes with QR, withdrawal, registration (EDM, LUCID, authorised agents), quantity report (PPWR reporting), annual report; processes P-01 to P-10.
- **New Chapter 46** Supply chain, security evidence and reporting channels: embedded SBOM (`cargo auditable`), CycloneDX, OpenVEX and CSAF-VEX, Dependency Tracking and Feeds with new service `ppc-vuln`, reproducible builds on two building environments, SLSA Build L3, signed releases with journal as transparency protocol (without PKI), security file per release (`ppc-nachweis`), update tracking, vulnerability sequence SW-01 to SW-08, incident sequence VF-01 to VF-09 with all reporting clocks, common duty calendar.
- **O-86 decided:** an active sedat knot plus failover; S-07 is not currently being implemented (Ch. 18, 27, 28, 17).
- **O-87 decided:** Stub, virtual bank (EBICS 3.0) and virtual parcel service with real behavior; specification in chapter 31, scenarios SIM-01 to SIM-16; interfaces IF-25 (weakness feeds), IF-26 (melde paths).
- **New open points:** O-88 Simulators, O-89 Meaning of "DCA" O-90 deposit for reusable crates.
- **Schedule (Ch. 17):** Module weeks H1 (manufacturer's obligations and evidence) and H2 (packaging) before level 1, plan value now around 48 weeks; Week 1 with reproducible build, embedded SBOM and SLSA origin; Precursors V-42 to V-47; conditions for start 1 extended.
- **Legal sources:** 24 new EU acts in `recht/quellen.tsv` (now 91), still to download.
- **Scenarios:** HER-01 to HER-12, PPW-01 to PPW-12, LKS-01 to LKS-14, SIM-01 to SIM-16.
- References in 00, 14, 29, README; note in `gesamt/erzeugen.sh` Chapters 00 to 46.

## 1.0.9 – 2026-12-08

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier from 8.12.2026, 03:38: sedat check, work through the whole plan for completeness and contradictions, get new information from the Internet.
- **sedat 0.2.10 tested (O-61 completed, chap. 28):** 220 tests green; S-01 to S-06 implemented (limits and idle limit per route, upstream pools, active health check, repeat, network filter, IPv4-in-IPv6 unified). Deviations: no rate limit per route, no weights, no passive health check, no exchange between computers (O-86). Mandatory rules for the PPC configuration (no re-write requests, MCP current, admin network filters, web hooks). Chapter 00, 02, 17, 27, Scenarios A-07 to A-10.
- **Inconsistencies corrected:** Redis from chap. 02, 04, 05 (new: scheme) `kurz` in PostgreSQL), 14, 16, 27, 31, 33 and the tests removed; post-exit scenario JOU-06 on `journal.buchen()` ‘Database always available' (O-58) replaced by the default model in 02 and 27; ‘own TLS input per service' replaced by sedat as the only input; ‘never refund via Stripe' corrected in 00; ‘digital twin' renamed everywhere in ‘plant directory'; ‘any change with Passkey' replaced in 13 and 14 by Admin levels; CSV upload (O-84) in ADR-20; personnel, GISA, leasing in 01; data deletion rates in 01 (F-38) and R-10 compared to O-35; F-11c to Chapter 39; standby node D2 in 02 and 16; PWA rest in 00 and 04.
- **New legal situation (Internet, 8.12.2026):** VerbRÄG 2026 BGBl I 59/2026 (revoking button, new information on repairability, spare parts and environmentally friendly delivery options) in 03 and right/README; Goods repair directive implementation law BGBl I 60/2026 (from 1.10.2026) in right/README and V-41; Product Liability Act 2026 (draft, planned from 9.12.2026, software as product) as V-40 and O-85; KI-VO Art 50 since 2.8.2026, also for the AI call (Ch. 34); Let's Encrypt without client authentication, 64 and 45 days duration (Ch. 14); Windows 11 can X25519MLKEM768, standard from 26.5.2026, (Ch. 14, O-13); PostgresQL 18 with `ssl_groups` (Ch. 05); no Austrian B2B-E account obligation, VIDA from 1.7.2030 (unchanged).
- **Legal sources:** all 67 sources loaded by Wolfgang on 8.12.2026 (MANIFEST.tsv in drive); right/README adapted; O-64 completed.
- **Transition to 2027:** Bank files about George instead of EBICS (Ch. 08) and package labels via the business portal (Ch. 09) as proposal O-87; Scenarios SEP-10, SEP-11; V-04, V-06, V-08 adapted.
- **Security:** Assault over the office VPN (Ch. 32, Section 6) with its own segment, second factor and audit.
- **New open points:** O-85 self-build devices (manufacturer's obligations), O-86 several active sedat nodes, O-87 transition to EBICS and package interface. O-22 (mPAY24) on "later"

## 1.0.8 – 2026-12-08

- Who: Claude (Opus 5.5), according to the answers of Wolfgang Preier from 8.12.2026, 02:45 o'clock.
- **O-32 decided:** Unlock the signing service via Clevis with Tang server, passphrase as relapse (Ch. 06, 18, 32).
- **O-83 decided:** Minimum gross margin per order 5 % of net turnover according to all benefits (Ch. 18, 42).
- **O-64 done, O-73:** NISG 2026 and GütbefG downloaded by Wolfgang; the exact word test V-09 remains open.
- **O-61:** Wolfgang installs S-01 to S-06 himself. sedat `main` 0.2.8 (747deee) tested, 163 library tests green: S-02 (response duration per path) and S-06 (net filter per path) available, S-01 except rate limit per route available; S-03, S-04, S-05, S-07 open. Five references in chapter 28 (body limit also applies to currents, no idle limit, IPv4-in-IPv6 addresses for `[::]`, HTTP/3 global, test for real proxy missing).

## 1.0.7 – 2026-12-08

- Who: Claude (Opus 5.5), according to the answers of Wolfgang Preier from 8.12.2026, 01:50 o'clock.
- **Domain** `ppcshop.at` (O-29): wildcard `<shop>` replaced in all chapters, tests and in the legal register.
- **Decides:** O-02 (weight exactly with scale), O-21 (qualified eIDAS time stamp for the day seal, V-39), O-28 (GISA: commercial trade 10457535, IT services 10457719), O-30 (admin only from the office network, remote access via the office VPN, external transport network without connection to the admin network), O-63 (own external server), O-77 (first Tuesday 20:00), O-81 (D2 other Proxmox clusters in other room, double 100-Gbit/s-LWL; D3 outside), O-83 (75 €/h, 0.35 €/km), O-84 (CSV upload by the customer in their own shopping cart).
- **Later:** O-09 (WORM; intermediate solution of own object memory with object lock), O-14 and O-15 (2027), O-18, O-33, O-62, O-65, O-66, O-69, O-70, O-71. O-31, O-48, O-52, O-57 are part of the later app package (Ch. 25).
- **O-54:** PPC already has employees; operating agreement or contract. Consent prior to use of the delivery page with location (Ch. 09).
- **Proposals:** Ticket interface in both directions (O-24, chap. 11); unlock the signing service via Clevis/Tang instead of virtual TPM, with explanation (O-32, chap. 06).
- **(O-61, chap. 28):** In the public stand 0.2.6 multiple instances, attack barriers and shared locklists are available; upstream pools, health check, limits and network filters per route as well as exchange between computers were not found. Confirmation by Wolfgang open.
- **Legal sources:** NISG 2026 (20013065) and GütbefG 1995 (10007643) in `recht/quellen.tsv` corrected (O-64, O-73).
- **O-46 removed** (does not concern the shop); reference to the website in chapter 23 removed.

## 1.0.6 – 2026-12-07

- Who: Claude (Opus 5.5), according to the decisions of Wolfgang Preier of 7.12.2026, 23:31 clock (decision cards).
- **O-78 decided:** The extinguishing rules from [39](docs/39-datenklassen-loeschung.md) The The old text in Chapters 20 (storage) and 22 (delete periods) is omitted and refers only to Chapter 39; Chapter 06 is adapted.
- **O-79 decided:** The journal is protected by the `journal.buchen()` written in the same transaction; no postal exit and synchronous receipt (replaces E-01 A). Chapters 00, 02, 04, 05, 06, 15, 16, 17, 27, 33, 40, 41.
- **O-80 decided:** No redis to take off. Chapter 02, 04, 05, 16, 18, 27, 40, 41, README.
- **O-82 decided:** Admin security in four levels; the rule "any change with passkey" is omitted. Chapter 00, 13, 18, 32, 41, README.
- The test report is supplemented by the section ‘Decisions'. O-81, O-83, O-84 remain open.

## 1.0.5 – 2026-12-07

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (7.12.2026, 23:16 hrs). Source: independent examination of version 1.0.4 by ChatGPT, handed over by Wolfgang Preier. Release to merge in `main` ==References====External links==
- **Correction:** All findings reviewed and accepted; assessment per finding in the new test report [`review/shopplan-review-1.0.4-unabhaengig.md`](review/shopplan-review-1.0.4-unabhaengig.md) (RV-001 to RV-068). Where a finding changes an earlier decision, it is considered as **Recommendation** with open decision O-78 to O-84.
- **New chapter [39](docs/39-datenklassen-loeschung.md) Data classes, deletion, storage:** three classes (mandatory records, account and relationship, short-lived process data), deadlines per document type (OSS 10 years), ten non-conformity rules, blocking instead of deletion of assignment, life-long file as choice of customer, deletion register against resurgence from backups (proposal O-78).
- **New chapter [40](docs/40-ausfallmodell-integritaet.md) Failure model, idemopotence, journal contract:** ‘PostgreSQL does not fail and ‘no data loss' is replaced by error domains and RPO/RTO per case; synchronous standby node, write stop, manual switch with foreclosure and generation number; permanent Idempotence in PostgreSQL; pattern ‘unclear → match'; journal on protected database function (Recommendation O-79); byte-accurate hash contract, Merkle tree, test package with local test program, a billing data model.
- **New chapter [41](docs/41-architektur-sicherheit-pruefung.md):** modular monolith, sedat single entrance, `sedat-kern` versioned Crate, start without redis (Recommendation O-80), two QR reference types and transfer code, PQC table per interface, four admin levels (Recommendation O-82), honest residual risks, twelve additional security measures, operator risk, unchangeable fuses, release check by area, three test levels, status colors grey and blue, AI optional with structured audit, legal checks.
- **New chapter [42](docs/42-geschaeftsregeln-ablaeufe.md):** Refund via plugins (O-49 completed), cover fee free delivery, surcharge
- **New chapter [43](docs/43-erweiterungskatalog.md) Extension catalogue** X-01 to X-08.
- **Schedule (17):** Levels 0–5 according to acceptance criteria, plan value = module weeks × 2 (approximately 44 weeks); legal verifications V-25 to V-38.
- **Adapted:** 00, 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 16, 18 (O-49, O-58, O-78 to O-84), 19, 20, 22, 26, 27, 30, 31, 32, 33, 34, 35, 36, 37, 38, README. Old statements are crossed out or marked with "Correction 1.0.5" so that history remains visible.
- **Tests:** DSG-01 to DSG-08, FROM-01 to AUS-07, HASH-01 to HASH-03, ZAH-20 to ZAH-24, PRE-01, PRE-02, ETI-05 to ETI-07, ADM-20, SIC-01/02/06/09/11, MON-10, AI-13 to KI-15.
- **General document:** `gesamt/erzeugen.sh` writes relative links to the place `gesamt/` um, checks all links and the version equation (README, Chapter 00, CHANGELOG) and identifies the old review 0.4.1 as **historical**. The old review itself is unchanged (version 0.0.4).

## 1.0.4 – 2026-12-07

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (7.12.2026, 22:54 h).
- **Total document in the repository:** [`gesamt/shopplan-gesamt.md`](gesamt/shopplan-gesamt.md) with all parts in a file (README, chapters 00 to 38, legal register, review, CHANGELOG), created with `gesamt/erzeugen.sh`; is created with each version. No change in the content of the plan.

## 1.0.3 – 2026-12-07

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (7.12.2026, 10:45 p.m.). Release to merge 1.0.2 and 1.0.3 in `main` ==References==
- **Service (O-72 decided):** The season is valid for **Transport** (price as read, also for devices); **Customers with acceptance contract** pay **No delivery costs**No matter what the effort. Chapter 01, 09, 18, 24, 35; LIE-28 adapted.
- **Digital twin:** Coverage **Existing installations and external equipment** with date of purchase, source and **Maintenance contracts** in the customer account; express notice "only report, no updates, these separately offered" on subscription page, cash register, R-46 and each report. Chapter 20, 22, 24, 37; DZ-07, DZ-08.
- **AI offer configurator:** local open-weight AI on your own server, each one the best free Reasoning model for text tasks, direct access to your own MCP with your own profile `ki-konfigurator`; Model change only according to test kit. Chapter 34, 37; CI-11, CI-12.

## 1.0.2 – 2026-12-07

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (7.12.2026, 8:34 p.m., "First Change").
- **Payment in twos** (ADR-33): Payment API `ppc-pay` in Rust with **Plugins per payment service provider** in any language (Unix socket, JSON, versioned); **first only stripe** for map, eps, Apple Pay and Google Pay; **mPAY24** (only SOAP) only when Stripe is running and still needed, probably as a C# plugin (O-48 open again). Chapter 08, 02, 00, Scenarios ZAH-16 to ZAH-19.
- **Release cycle** (new chapter [36](docs/36-release-zyklus-rueckfall.md), ADR-34): Errors that prevent or hinder operation immediately with unit base tests; total test only if reference is made to other parts; small items and extensions not more than once a month; as required. **Relapse to the pre-version** every update (version directories, "expand, then clean up", forward-friendly journal); relapse test for every major version and on request. Chapter 16, 17, 26, 31, tests/README adjusted; REL-01 to REL-06.
- **Mobile apps to later** (ADR-35): Service and QR pages as **simple website in the browser** (Passkey as delivery ID, location on open page, password safe via passkey PRF); O-53 re-decisive; Chapter 25 remains as planning for later.
- **Services** (new chapter [37](docs/37-servicedienste-ideen.md)): "PPC Digital Twin" (B2B subscription, proposal 19 €/month, quarterly report PDF/A with seal, draft offer), "Zero Touch reorder" via QR label on the device or shelf, AI offer configurator; R-46, R-47, O-70, O-71.
- **Transfer stages** for customers without their own delivery rules: from 100 € free up to 30 min, from 200 € to 60 min, from 500 € to 2.5 h, otherwise 50 € per hour; travel time from the customer's place of business to Pilgrimsdorf without traffic jam; display "My delivery rule" in the customer account; read open in O-72; LIE-25 to LIE-29.
- **Several carriers** (new chapter [38](docs/38-mehrere-laeger-aufwand.md)): effort per range (input to quality control), recommendation of own warehouse plus distributors as external carriers; LAG-01 to LAG-06.
- **Right:** State of reconciliation in the [Rechtsregister](recht/README.md); missing sources added (NISG 2026, UrhG § 42b, GütbefG, AZG, ArbVG, AVRAG); new obligations for storage media remuneration and manufacturer obligations when purchased from abroad, AWG when disposed of; **GTC templates** by WKO and FEEI in [24](docs/24-rechtstexte.md)==References====External links==
- **Schedule:** Week 0 to 21, six start stages; Start 3 delivery and live tracking (W17), Start 4 sales and companies (W20), Start 5 service services (W21); Apps and mPAY24 later.

## 1.0.1 – 2026-12-06

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (6.12.2026, 23:52 h). Release to merge in `main` by Wolfgang Preier; the plan now goes into the examination by Wolfgang Preier and other persons for several days.
- **Version:** from 0.5.5. to **1.0.1** (n.a.); first version in `main` since 0.5.1.
- **Notification** (O-20 clarified): PPC delivery **100 € net** im **Destination** (approximately 200 km of road or 2.5 hours average journey time around Pilgrimssdorf); of which: **Package without exception** with costs; **Close-by** (30 km or 30 minutes) free of charge, not charged and without proof of performance upon request of the customer and after confirmation by the admin. Printers, PCs, laptops, servers only in the delivery area (O-68 clarified).
- **Mail Orders** remain shopping cart drafts; the admin is informed about every mail order.
- **Hosting as a service** Stays in the shop; calculation later based on the cost of the data center in Wolkersdorf (O-62).
- **KI:** stays local, with or without GPU (O-65); programming and designing online.
- Scenarios LIE-20 to LIE-24 and VK-21; diagrams with version 1.0.1.

## 0.5.5 – 2026-12-06

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (decisions of 6.12.2026, 23:33 o'clock).
- **Rates:** (O-35): PC support 105 €/h, data deletion 105 € per data carrier, disposal from 10 kg 50 €, all net plus. USt.
- **Licence** (O-44): Apache 2.0 for code, CC0 1.0 for documentation, CRA page and legal notes; ShopPlan is now available under CC0, PPCShop under Apache 2.0 with CC0 for documentation.
- **sedat** (O-60): central entrance; Wolfgang expands sedat to secure n:m IP frontend proxy (O-61, V-18).
- **Customer app** (O-50): SwiftUI and Jetpack Comose, via API and/or Jetpack Comose. MCP interchangeable.
- **New chapters:** [34 AI in the shop](docs/34-ki-lokal.md) (local model with ollama, RAG, AI search, agents) and [35 sales and company functions](docs/35-verkauf-firmenfunktionen.md) with all decisions to SV-01 to SV-24.
- **Schedule:** Weeks 22 to 24 and Start 4 (sales and company functions); basics (sellers, additional services, relays, account confirmation, expiration view, service times) in Weeks 4, 5, 8 and 9; preliminary points V-21, V-22.
- **New open points:** O-65 to O-69; new scenarios AI-01 to AI-08 and UK-01 to UK-20; legal texts R-16 to R-18; data protection supplemented by account confirmation, WhatsApp, request for quotation, AI search and reviews.

## 0.5.4 – 2026-12-06

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (defaults of 6.12.2026, 8:15 p.m., and "O-26 PPCBuErf is created).
- **New chapters:** [28 Entrance and sedat cluster](docs/28-eingang-sedat-cluster.md) (evaluation sedat centrally or separately, recommendation three sedat instances, sedat 0.3 as n:m cluster, route service Valhalla), [29 transparency and CRA](docs/29-transparenz-cra.md) (public page without registration, update record, legal sources only as reference, license comparison AGPL/Apache), [30 Local backup](docs/30-lokale-sicherung.md), [31 Interface tests and risk](docs/31-schnittstellentests-risiko.md), [32 Self-attack and security](docs/32-selbstangriff-sicherheit.md), [33 Monitoring and status page](docs/33-ueberwachung-statusseite.md).
- **Decides:** O-07 (defect supplement 10 % incl. (USt, VAT is PPC), O-12 (`tokio-postgres`), O-13 (PQC first, classic relapse counted), O-19 (packages only for companies), O-26 (`PPCBuErf` O-34 (DYMO LabelWriter 5XL on LAN), O-36 (PDF/A-3b with embedded e-bill), O-37 (ecosio with API), O-38 (no rent, no leasing; O-45 is not applicable), O-41 (DigiCert or GlobalSign), O-51 (installable web app), O-52 (app regular, ordering only with account), O-55 (Valhalla), O-57 (Mac mini), O-58 (PostgreSQL without automatic switching), O-59 (`ShopTest`).
- **Rates:** PC support 105 € per hour; data erasure fee per data carrier and disposal fee from 10 kg introduced, amounts open (O-35).
- **E-bill:** embedded (Factur-X and ebInterface 6.1), Peppol via ecosio also for the federal government, input calculations via Peppol; Stand Vida and Austrian legal situation incorporated.
- **Right:** Legal Register with Data Act, right to repair, ecodesign, NIS-2 and DSA added (O-64).
- **New open points:** O-60 to O-64; new lead points V-18 to V-20; new scenarios EIN, OFF, SPI, RAU, DRU, ANG, MON, BEL-08; test levels 11 (smoking test) and 12 (total test).

## 0.5.3 – 2026-12-06

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (defaults of 6.12.2026, 15:51 o'clock, and decision O-53).
- **sedat 0.2.4.** sets security header and response header per route: O-47 done, `Cache-Control` on sedat.
- **Legal texts** are downloaded (Drive, `recht/texte`).
- **Journal:** Charge number or replacement date of receipt with time and supplier; new events for receipt control, damage decision, order release, account cancellation, delivery cancellation, return by label.
- **Entry of goods** with date, time, controller, note; in case of damage RMA, disposal, resold or resold unchanged (B-goods with separate consent).
- **Price of production** = effective EC + customs + transport + parcel tax; no storage or internal costs.
- **Client credit** re-exist, normally re-transfer to the bank account, never refund via mPAY24 or Stripe; **Ordering limit** 1,000 € per customer with release over it; cards and eps over mPAY24 (O-48 done).
- **Account deletion** on request immediately, assignment `customer_ref` deleted, journal remains legible; only mandatory documents remain.
- **Service:** native PPC app with roll delivery device (O-53 decided), delivery ID with device key, password safe, time recording with GPS, location every 5 minutes, live tracking with alarms, fixed QR label on the package with penguin logo as the only label type; week 21.
- **New chapters:** [26 Total test](docs/26-gesamttest.md) (own repository) `PPCShopTest`), [27 scaling n:m](docs/27-skalierung-nm.md) with diagram 10.

## 0.5.2 – 2026-12-06

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (defaults of 6.12.2026, 01:37 o'clock).
- **VPN:** removes any kind of VPN from the plan (also OpenVPN, O-42 is not applicable).
- **Customer app:** New Chapter [25](docs/25-kunden-app.md), native app for iPhone and Android (recommendation SwiftUI and Jetpack Comose with Rust core, O-50), evaluation Windows/Mac (recommendation installable Web app, O-51), weeks 17 to 20, start 3, scenarios APP-01 to APP-09, preliminary point V-17.
- **seda:** The table remains unchanged at 0.2.4.; list S-01 to S-23 is omitted; table of what is missing and how the shop handles it; open point O-47 (HSTS).
- **Payment:** Stripe, mPAY24, SEPA direct debit, direct transfer; credit and refund only to the bank account, no customer credit; consent according to § 14 para. 1 FAGG for card payment (O-49); scenarios ZAH-12, ZAH-13, RUE-03/06/07 adapted.
- Review 0.0.4 with comparison of European shop systems (section 11).

## 0.5.1 – 2026-12-06

- Who: Claude (Opus 5.5), commissioned by Wolfgang Preier (6.12.2026).
- All names of tax advice with name removed ("tax advice"), the helpdesk product is now neutrally called "external ticket system".
- O-27 clarified: turnover up to 100,000 € per year; consequences for VAT and accessibility in 01, 18, 23, 24.
- Creates new diagrams; Removes images of the archived version 0.3 (renamed), replaces image references in the archive with a hint.
- Review to 0.0.3.

## 0.5.0 – 2026-12-05 (draft for common review)

Recast after [review 0.01.](review/shopplan-review.md) and the decisions of Wolfgang Preier of 5.12.2026. Versioning from now Major.Minor.Patch.

- **Input:** sedat only before seda. APIs and MCPs run as their own services with their own TLS input (`sedat-kern`"Clon of sedat blocks"): `ppc-edge` with modules, `ppc-payhook` and `ppc-mcp` separated (E-02).
- **No own PKI, no VPN:** Let's Encrypt, Passkeys, Private Secrets; WireGuard is eliminated, OpenVPN with PQC is only available if needed.
- **Journal:** The postal service with synchronous receipt (E-01), registration service on its own VM (E-05), public seal, `ppc-verify` Open source.
- **Pages:** Layout contract with askama (E-03), liquid as later common language; seda 0.3 without loading if necessary, two processes (E-13), gap list S-01 to S-13.
- **Admin:** WPF strictly via admin API and admin MCP, each change by passkey (E-04).
- **Service:** PWA only online, passkey, handover by QR code or parking with photo (E-06).
- **Payment:** SEPA direct debit and refunds via EBICS, Stripe, EPC-QR with discount; discounts per payment method, item, group and customer; reminders and blockings. Mollie just reserve.
- **New chapters:** 19 subscriptions and hosting, 20 customer accounts, 21 marketing (newsletters, alarms, feeds, crawlers), 22 data protection and statistics without cookies, 23 design, 24 legal texts (R-01 to R-39).
- **Evidence:** PDF/A with Typest, E-bill (ebInterface, Peppol) starting at start (E-08); EU-OSS.
- **Support:** Tickets in the external ticket system, in the shop only stub interface (E-11).
- **Other:** Packages from products, compatibility check, delivery forecast, price comparison feeds and market price crawler, data deletion and disposal, quantity scaffolding, open source.
- **Plan:** Week 0 to 16 with three starting stages, lead points V-01 to V-16, open points O-01 to O-46.
- Chapter 04 means now `04-dienste-api-mcp.md` (previously `04-formulare-bridges.md`).

## 0.4.1 – 2026-12-05

- `recht/herunterladen.ps1`: Abort "File is used by another process" (Sync client of Google Drive locks MANIFEST.tsv). Manifesto is now written once at the end of a Temp file, blocked accesses are repeated, a manifest error deletes no downloads. Runs with Windows PowerShell 5.1, skipping existing files (`-Erneut` Recharges).
- `recht/herunterladen.sh`: same logic (over jump, `--erneut`==References==

## 0.4 – 2026-12-05

- **Database and cache:** PostgreSQL instead of Microsoft SQL Server, Redis as cache (Valkey equivalent). Reasons in `docs/05`.
- **Journal protection:** Rolls, triggers and event triggers, checked for PostgreSQL 16.
- **Payment:** Stripe in addition to Mollie, common payment adapter, EPC QR transfer, comparison of Austrian providers.
- **Delivery app:** PWA instead of .NET MAUI (JavaScript is allowed).
- **Support:** Tickets, mails, order and shipment tracking, optional AI assistant with identification.
- **MCP:** `ppc-mcp` (public) and `ppc-test-mcp` (Staging only).
- **Tests:** complete test concept, scenario catalog, test client, AI test prompt.
- **Right:** Legal register with new obligations (GPSR, charger, EmpCo, revocation button from 1.10.2026, CRA, PHG 2026, package tax not applicable) and download scripts for the original texts.
- **BMD:** BuErf specification with PDF-linking, design of the BuErf bridge.
- **Certificates:** Switch to Merkle Tree Certificates from Let's Encrypt (2027). sedat-PQC is implemented by PPC.
- **Plan:** Implementation in 12 module weeks with preliminary points for partners; safety test by PPC.

## 0.3 – 2026-12-05

Self-built with SQL Server, Valkey, MAUI delivery app (archived under `archiv/`).

## 0.2 – 2026-12-05

Shopware 6 CE with its own core services (Google Drive, discarded).

## 0.1 – 2026-12-04

Odoo with AI aid module (pronounced).
