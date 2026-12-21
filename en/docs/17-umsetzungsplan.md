> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/17-umsetzungsplan.md)

# 17 Implementation plan

![Implementation plan](../../diagramme/07_umsetzungsplan.png)

Current capacity planning, AI review governance and partner dependencies see [52](52-beratung-terminplan.md) and [54](54-tiefenpruefung-benchmark-ki-plan.md). CRA-Reporting readiness confirmed by Wolfgang Preier on 17.12.2026 as done. Technical sample [P-01](51-abnahme.md) and O-43 separately.

**Distribution releases according to [53](53-vertriebsphasen.md)** · Phase 1 only personally activated direct customers on account. Phase 2 additionally registered companies with invoice, direct transfer, SEPA direct debit and credit card via Stripe. Phase 3 additionally running customers and private customers with direct transfer and SEPA direct debit without online limit as well as card, Klarna and PayPal via Stripe up to and including 1,000 € gross per order. Older references to level 1 mean the closed release from 1a, company functions follow in 1b. Stage 2 corresponds to phase 3.

## Operation

The code is written with AI tools (Cursor, Claude, ChatGPT); programming and designing is done online, the AI in the operation of the shop remains local ([34](34-ki-lokal.md)). A module passes through the **one week** Code, unit and module tests, practical testing for staging and testing for security errors. Compared to 0.4.1, the scope is much larger (contracts, SEPA, OSS, packages, market prices, marketing, receipt templates, seda 0.3). From this **16 module weeks** plus a voting week, plus weeks 17 to 21 for delivery in the browser, AI, company functions and service services. **Mobile app is moved to later** (Divide 7.12.2026, [25](25-kunden-app.md)), their four weeks will only come after start 5 and only if necessary. Because seda remains unchanged, the seda work is eliminated in week 7. Experience value from the review: Buffer is more likely to be one and a half times the amount.

What no AI shortens are answers and approvals from partners. The forward points therefore start immediately.

## Preceding points (from week 0, parallel)

| Nr. | Partners | Was | required for |
|---|---|---|---|
| V-01 | Tax advice | Import model, account plan, tax codes, transfer route, test client (O-01, O-05, O-07) | Week 6, start 0 |
| V-02 | Stripe (Card for companies from Phase 2; Klarna, PayPal from Phase 3) | Identity check, contract, test account; check whether Stripe unlocks for PPC in Austria Klarna and PayPal and which Klarna variants (O-107); feedback, billing and refund | before phase 2 |
| V-03 | ~~mPAY24~~ | no credit cards are required for companies via Stripe (O-108, 16.12.2026); V-02 must therefore be done before phase 2 | – |
| V-04 | Savings bank | EBICS contract (camt.053/054, pain.001, pain.008), INI letter, direct debit terms (O-14); **not more than 2027**, until then file exchange via George (O-87) | 2027 |
| V-05 | WKO | PPWR, retail trade, ARGE mail order, packaging license, § 18 FAGG (O-03, O-04, O-08, O-19, O-23) | Start 1 and 2 |
| V-06 | Package Service | contract and interface (O-15); **Interface only 2027**, up to then business portal (O-87); contract before stage 2 | Contract before stage 2, interface 2027 |
| V-07 | FinancialOnline | Web service users for UID query; prepare OSS registration | Week 9 |
| V-08 | Object Storage | MinIO local, external copy of an EU provider with Object Lock Compliance, seven years. SD-03 and restore to both targets. | before stage 0 |
| V-09 | Legal examination | Drafts from [24](24-rechtstexte.md) The Commission has decided to initiate proceedings against the applicant for annulment of the decision. | Start 1 |
| V-10 | Distributors | Accesses and formats (PPC itself) | Week 4 |
| V-11 | Tax advice | OSS, inventory assessment, document formats (O-39 for OSS) | Week 6, week 11 |
| V-12 | Legal texts | Create drafts (GTC private and company, hosting conditions, AV contract, etc.) | V-09 |
| V-13 | OeNB | Creditor identification number for SEPA direct debit | Week 11 |
| V-14 | E-bill | registration at E-Invoice.gv.at (USP); **ecosio**: Contract, API access, test participants in the Peppol test network (O-37) | Week 3 |
| V-15 | Price portals | Merchant Accounts Geizhals, idealo, Google Merchant Center | Week 14 |
| V-16 | Code-signing | Order OV certificate from DigiCert or GlobalSign (validation of the company takes days to weeks) (O-41) | Week 5 |
| V-17 | Apple, Google | D-U-N-S number, Apple Developer program and Google Play console as organization; buy Mac mini (O-57) | **Later** (with the app) |
| V-18 | sedat (Wolfgang) | Expansion to n:m-IP front-end proxy: **Done** (historically 0.2.10, source level now 0.3.1 according to chapter 28, [28](28-eingang-sedat-cluster.md)); S-07 currently not implemented, an active node plus failover (O-86) | Done |
| V-19 | External provider | small EU VM for status side and samples (O-63) | Week 7 |
| V-20 | Wolfgang Preier | Set up a PC for local backup, `ppc-spiegel` daily, two encrypted external media ([30](30-lokale-sicherung.md)) | Week 1 |
| V-21 | Meta | WhatsApp Business Account and Account Confirmation Number (O-69) | Week 8 |
| V-22 | Hardware | GPU for the AI-VM, if desired (O-65; the AI remains local, with or without GPU) | Week 18 |
| V-23 | Legal examination | The company is a member of the WKO Group. [24](24-rechtstexte.md)), missing legal sources reload (O-64, O-73: **completed 8.12.2026**) | Now, for V-12 |
| V-24 | austro mechana, EDM | Clear storage media remuneration and manufacturer obligations when purchased from abroad (O-74) | Start 1 |

## From 1.0.5: levels according to acceptance criteria instead of fixed weeks

The audit of 1.0.4 (RV-011) considers the schedule to be too optimistic. That's right: it's not the code that costs time, but integration, error cases, real partner tests, acceptances by tax consultancy and bank, legal review and maintenance. AI accelerates the writing process, but does not replace any of these decreases.

**Therefore, from 1.0.5:**
1. Die **Module weeks** stay below as **Order and minimum effort**.
2. **Plan value = module weeks × 2** (Integration, fault cases, T2 and T3 test levels from [41](41-architektur-sicherheit-pruefung.md)), the waiting times of the partners. For all 24 module weeks (0 to 21 and H1, H2, since 1.0.10) this results in a **48 weeks** to level 5, with a developer.
3. A step only begins after **Operational release**: The associated processes, legal obligations, safeguards and fault cases are proven to be mastered (deposit criteria below, all scenarios green, recovery practiced).

| Stage | Contents | Acceptance criteria (extract) |
|---|---|---|
| **0 Foundation and internal order processing** | Data model, journal, prices, receipts, BMD, backup and recovery | Hash vectors passed (Ch. 40); test import error-free during tax consulting; switch to D2 and restore from D3 practiced once; delete register replayed (DSG-05) |
| **1a · Phase 1 Direct customers** | Closed webshop, personal release, invoice only, customer file, personal delivery | invoice to BMD, e-bill via ecosio (T3), admin levels 3 and 4, all legal texts necessary for approved customers, return processing and security verification |
| **1b · Phase 2 Companies** | Registration, registration, invoice, direct transfer, SEPA direct debit, credit card via Stripe | Company audit, bank and stripe with payment and return (T3), phase 1 re-examined |
| **2 · Phase 3 public webshop** | Laufkundschaft and private customers, direct transfer, SEPA direct debit, card, Klarna and PayPal via Stripe, limit according to [53](53-vertriebsphasen.md) | Payment and refund per payment method (T3), border tests, withdrawal button, cap. 32 tested, BaFG role clarified, Phases 1 and 2 re-examined |
| **3 Logistics and Automation** | QR labels (two reference types), delivery page, routes, delivery status, supplier imports | DSFA location (V-30); printed label scanned (ETI-05); handover code in three browsers |
| **4 Corporate functions and local AI** | Budget, releases, lists, subscriptions, configurator, assistance | AI test kit with structured test passed; shop runs completely with disabled AI |
| **5 Extended service services** | System directory, reorder, then extension catalog ([43](43-erweiterungskatalog.md)) | Test package with local test program; conditions R-46 published |

The old start numbers 0 to 5 correspond to these steps. The weekly data "after week ..." below are minimum values.

## Legal verifications (new in 1.0.5)

| Nr. | Subject([41](41-architektur-sicherheit-pruefung.md)(see Section 11) | required for |
|---|---|---|
| V-25 | Time limits per type of document and deletion rules ([39](39-datenklassen-loeschung.md)) with tax advice | Level 0 |
| V-26 | FAGG: Refund, return costs, services ([42](42-geschaeftsregeln-ablaeufe.md)) | Level 2 |
| V-27 | VAT: UID test, OSS performance location and threshold | Stage 1 |
| V-28 | Check BaFG for shop service and products separately with V-09 | before the first concerned offer, if applicable. Phase 1 |
| V-29 | CRA per product: manufacturer, distributor, importer, operator | Level 2 |
| V-30 | DSFA location of delivery, employee data protection | Stage 3 |
| V-31 | Data Act and DSA for hosting | before hosting in the shop |
| V-32 | NISG 2026 for RZ and IT services | Stage 1 |
| V-33 | Disposal: Refund obligation against a chargeable takeover | Level 2 |
| V-34 | Password safe: contract, liability | Stage 3 |
| V-35 | Assessment requests and advertising emails (§ 174 TKG 2021) | Stage 4 |
| V-36 | voluntary credits against guarantee | Level 2 |
| V-37 | Licenses: CC0 for own texts only | immediately |
| V-38 | Taxable vouchers and credits | Stage 4 |
| V-39 | qualified eIDAS timestamp for the tag seal: Choose trust service provider, contract (O-21); requirements as contract SD-02 ([49](49-siegeldienste-vertraege.md)), provisionally accepted by the simulator `tsa-sim` | Level 0 |
| V-40 | Product liability new (PHG 2026 according to RL 2024/2853; assessment up to 12.11.2026, planned from 9.12.2026; status in RIS check): own software and subscriptions are considered as product, PPC is manufacturer for this; self-construction devices (O-85); insurance check | Stage 1 |
| V-41 | Right to repair (BGBl I 60/2026, from 1.10.2026): Extension of warranty by one year in case of improvement (Ch. 10), obligations as a dealer if the manufacturer is outside the EU and no importer is present (repair prices published) | Level 2 |
| V-42 | Test laboratory: EMC and safety testing per family of models of self-made devices, list of standards, offer ([44](44-herstellerpflichten-konformitaet.md)) | before the first self-construction sale |
| V-43 | Registrations: EDM (electrical appliances, batteries, packaging), collection and recovery systems, LUCID (Germany), authorised representative for other countries ([44](44-herstellerpflichten-konformitaet.md), [45](45-ppwr-verpackung.md)) | Stage 1 |
| V-44 | CRA: classification per own product and self-made device (standard, important class I/II), access to ENISA reporting platform, CSIRT ([46](46-lieferkette-sicherheitsnachweise.md)) | Stage 1, full obligations 11.12.2027 |
| V-45 | Product liability and callback costs insurance as manufacturer (devices and software) | Stage 1 |
| V-46 | EUDR: determining the articles (paper, wood) concerned, collecting information from suppliers | 30.6.2027 |
| V-47 | Data Act: Information from manufacturers of connected products (printers, IoT) for the product page | Level 2 |
| V-48 | AI-VO: to align wording according to AI-Omnibus Regulation 2026/1744 (Arts 4, 50, deadlines), Commission Code of Conduct on the labelling of AI-produced content, AI-Files for `ppc-ki` (H-11), first training (H-14) ([44](44-herstellerpflichten-konformitaet.md) Section 8) | before the first AI operation, at the latest level 1 |

**Note (8.12.2026):** EBICS at Sparkasse (O-14) and Parceldienst (O-15) organizes Wolfgang Preier 2027. SEPA direct debit and parcel shipments therefore come no earlier than 2027; until then, transfer, stripe and own delivery.

## Module weeks

| Week | Module | Contents | Decrease |
|---|---|---|---|
| 0 | Vote | Check current plan version (number only in README), clarify open points O-28 ff., release | Plan released |
| 1 | Foundation | Repositories (Workspace, `ShopTest`, `PPCBuErf`), mirror on PC (`ppc-spiegel`), smoke test framework with first simulators, `ppc-probe` with internal samples, CI steps as scripts independent of GitHub, transparency page `/offen/` (basic structure, `security.txt`), rules for scaling (stateless, idempotence, queues, ladder selection), overall test framework, **Delivery with version directories and relapse, migration rule "expand, then clean up", forward-friendly journal events** ([36](36-release-zyklus-rueckfall.md)), license, CI (cargo-deny, mystery search, **reproducible build on two building environments, embedded SBOM with `cargo auditable`, CycloneDX, SLSA origin, signed release manifest**, [46](46-lieferkette-sicherheitsnachweise.md)), `sedat-kern` Take over from sedat, Let's Encrypt DNS-01 for all names, PostgreSQL with TLS (PQC) and standby nodes, reels, staging; Test Windows-TLS (O-13) | Handshake X25519MLKEM768 at all inputs and database; JOU-01 |
| 2 | Journal | Protected function `journal.buchen()`, ppc-ledger, ppc-signer, ppc-verify, tag seal, WORM, public seals, number circles | JOU-01 to JOU-05 |
| 3 | Support | ppc-docgen with Typest templates (invoice, credit, delivery note, confirmation, reminder, offer), PDF/A, ebInterface 6.1, UBL; mails via M-Con. **Stand 1.0.30: built in PPCShop 0.8.0**, mails and Peppol transmission open | BEL-01 to BEL-07 |
| 4 | Catalogue, import, price | Schemas, mandatory information, article groups, two feeds, assignment, calculation, discounts incl. the payment method, the rules of protection, compatibility features, the history of delivery times; **Stores, storage locations, distributors as external storage locations** (SV-16), **Additional services per Article Group** (SV-17), scaled prices from 11 pieces (SV-09) Since 1.0.18: Supplier categories, stock rules per article, selection rule, virtual distributor in ShopTest ([48](48-admin-aufgaben-lager-lieferanten.md)). **As of 1.0.29:** Core built (PPCShop 0.5.0 to 0.6.0), rest see below. | IMP-01 to IMP-03, COM-01; 20 products calculated |
| 5 | Admin app basic structure | Admin API, Admin MCP, passkey registration and confirmation, catalog, prices, customers, invoice orders, read journal; **Process view** from the state models (SV-19) Since 1.0.18: Start page „Open points" with ticket ([48](48-admin-aufgaben-lager-lieferanten.md)). | ADM-01 to ADM-03 |
| 6 | Accountancy, bank | ppc-buerf, test import at tax consultancy, ppc-bank (camt reconciliation), open items, discount, tax rule table, OSS basis | BUE-01 to BUE-03, ZAH-07 to ZAH-09 → **Start 0: internal order processing** (Direct customers, invoice, e-bill, journal, BuErf) |
| 7 | Pages | set up seda 0.2.4. (two instances), external status VM and `status.ppcshop.at`, ppc-sitegen, ppc-pubd, layout contract, product and package template with mandatory blocks, media (images, 3D), content from markdown | CAT-01 to CAT-09, SED-01 to SED-05 |
| 8 | Account | ppc-edge with sedat-kern or behind sedat-services (O-60), passkeys, companies and company users, customer file, revocation without registration, GDPR, ALTCHA; **Account confirmation** (Admin, WhatsApp, UID; AI call later), several delivery addresses and packing stations (SV-01, SV-23) | KON-01 to KON-12, SEC-02, SEC-03 |
| 9 | Cash | Shopping cart, checkout, mandatory information, payment method discounts, delivery forecast, compatibility warning, UID level 2, order button, confirmation; devices only complete with on-site setup and delivery (SV-17), service hours and operating holidays (SV-21); **Cashstand with checksum, check chain K-01 to K-20, change dialog, time schedule and reservations with expiration time** ([47](47-ablaeufe-rueckfaelle.md)) Since 1.0.18: Supplier change when rejected, "no supplier more than with customer notification (RF-22 to RF-31). | KAS-01 to KAS-16, RUE-01 |
| 10 | Delivery | delivery API, package page and QR label with penguin, **Delivery page in the browser** (Basic functions), signing page, **Delivery relay with zip-code travel time table and display in the account**, parking with photo, tours, delivery disruptions, goods receipt control | LIE-01 to LIE-05, LIE-08 to LIE-10 → **Start 1a: Direct customers only on account** |
| 11 | Contracts | subscriptions, hosting, colocation, billing run, SEPA mandates, pain.008, credit debits, reminders, customer and performance lock | VER-01 to VER-08, SEP-01 to SEP-04, MAH-01 to MAH-04 |
| 12 | Online payment | 12a before phase 2 · ppc-pay, pay-stripe for corporate credit cards, payhook and simulator. 12b before phase 3 · in the same plugin card, Klarna and PayPal for private, hard gross limit, bank transfer and SEPA-CORE for private. Balance, refunds under Chapter 42 and return payments. | ZAH and PH per payment method |
| 13 | Returns, Support | Revocation-Ablauf, Refund, Disposal, Data erasure, Credit with payout, RMA, Ticket System-Stub, Timeline | RUE-01 to RUE-10, SUP-01 to SUP-03, LIE-07 → **Start 2: Private customers online** |
| 14 | Marketing | Newsletter and alarms with double opt-in, price comparison feeds, sitemap, structured data, ppc-stats; installable web app for Windows and Mac (O-51) | ALA-01 to ALA-06, MKT-01 |
| 15 | Packages, market prices | Package editor complete, automatic pricing, ppc-crawl with first sources, market prices in the admin app, compatibility in shop and package editor | PAK-01 to PAK-04, MKT-02, MKT-03, COM-02 |
| H1 | Manufacturer's obligations and evidence (new 1.0.10, **week 10**) | Manufacturer's file (schema) `hersteller`), model approval H-01, construction and series testing H-02, mandatory fields and mandatory blocks in the catalog, recall assistant, control radar, **Obligation calendar**; `ppc-vuln` (Feeds, SBOM stock, VEX), `ppc-nachweis` (security file, update evidence, registration forms), incident sequence ([44](44-herstellerpflichten-konformitaet.md), [46](46-lieferkette-sicherheitsnachweise.md)) | HER-01 to HER-12, LKS-01 to LKS-14 |
| H2 | Packaging (PPWR) (new 1.0.10, **week 10**) | Scheme `verpackung`, Packing place with box proposal and empty space, reusable boxes with QR, withdrawal, registrations, quantity report, annual report ([45](45-ppwr-verpackung.md)) | PPW-01 to PPW-12 |
| 16 | Package, MCP, overall check | first full attack day per attacker and restart exercise with stopwatch ([32](32-selbstangriff-sicherheit.md); load test with two edge and app nodes (SKA-01 to SKA-06), parcel service, ppc-mcp (anonymous, shopping cart preparation, ticket stub), OSS reporting data, inventory, load test, total AI check, own security check | LIE-06, MCP-01 to MCP-03, OSS-01 to OSS-03, all A-scenarios green |
| 17 | Delivery in the browser | Passkey delivery ID, location every 5 minutes with open page (Wake Lock), live tracking with alarms, route service Valhalla with OSM data Central Europe (Routing-VM), password safe with passkey PRF, time recording with GPS and take over in invoices | LIE-11 to LIE-18 → **Start 3: Delivery and live tracking** |
| 18 | Local AI | AI-VM (with or without GPU), ollama, model selection with test kit, `ppc-ki`, pgvector, daily RAG, **AI search** next to the classic search, mail templates via AI (SV-13, SV-20); **AI-VO (1.0.11): AI file and classification H-11, Note and machine-readable marking (mail header, XMP), sample H-12, switch off in case of error H-13** | CI-01 to CI-05, HER-13 to HER-18 |
| 19 | Companies and offers | **Request for quotation from the shopping cart without registration** with PDF and AI mail, **AI offer configurator** ([37](37-servicedienste-ideen.md)), **Lists of items and orders** numbered, **Budget and clearance** (debit right deposited per account and displayed in the account; decision makers, customer admin and PPC admin are treated as equals), **Mail Order** via AI as shopping cart design (SV-02 to SV-05); comparison list (SV-11) only data, display in the next version | UK-01 to UK-10, CI-06 to AI-10 |
| 20 | Sales aids | **Vouchers and promotional codes**, **Reviews with 1 to 5 penguins**, **Accessories and additional services in the common block "fits to it"** (Admin and AI, SV-10 = SV-17), stock report and devaluation for one warehouse; stock selection and inventory per warehouse only with the second warehouse (transit transfer with transit has been built since PPCShop 0.6.0) ([38](38-mehrere-laeger-aufwand.md)) (SV-08, SV-10, SV-12, SV-16, SV-17) | VK-11 to VK-28, LAG-03 to LAG-05 (LAG-01, LAG-02, LAG-06 only with the second camp) → **Start 4: Sales and company functions** |
| 21 | Services | **List of annexes** (Device capture by the customer, source support, quarterly report PDF/A with seal and test page, draft offer), **Zero Touch Reorder** (codes, mobile order page, label) ([37](37-servicedienste-ideen.md)) | DZ-01 to DZ-06, ZT-01 to ZT-05 → **Start 5: Service services** |
| Later | Mobile apps | iPhone and Android app according to [25](25-kunden-app.md), about 4 weeks, only if necessary | APP-01 to APP-09 |

**Start 0** (after week 6: Direct customers are registered in the admin app, invoices and e-invoices come out of the system, the journal runs with seals, the first BuErf month goes to tax advice. No public store.

**Start 1a** (after week 10) requires: test import at tax consultation error-free, legal texts checked, packaging license clarified, **Module weeks H1 and H2 completed, registrations valid (V-43), self-built models approved according to H-01 (V-42)**.

**Start 1b** according to modules 11 and 12a, the company examination and all four types of company are required. **Start 2** after 12b and 13 phase 3 opens only after payment, return processing and border samples for card, klarna and PayPal. Appropriate parts from module 13 for withdrawal, support and corrections should be preferred before the first sale concerned.

**Every start, every month release and every conversion** requires a complete successful overall test ([26](26-gesamttest.md)). **Bug fixes** follow the risk-based minimum assessment set out in Chapter 36. Each update allows the relapse to the preversion ([36](36-release-zyklus-rueckfall.md)). Before start 0, the relapse is tested once (REL-01 to REL-06).

**Start 3** (after week 17) requires: Passkey-PRF checked on the delivery phone, information on location and time recording (R-44) published.

**Start 4** (after week 20) requires: AI-VM runs (with or without GPU, O-65), AI test set passed, rules for reviews and vouchers published (R-16, R-17), voucher booking clarified with tax advice (O-67).

**Start 5** (after week 21) requires: conditions Appendix list (R-46) published, check page for seals publicly, price of subscription fixed (O-70).

Weeks 18 to 21 can be pulled before week 17 if sales functions are more important than live tracking.

If the forward points are delayed, only the starting dates will be shifted.

## State of implementation (1.0.37, PPCShop 0.8.5, 16.12.2026)

The PPCShop repository is built and the stand per week runs there `docs/stufe-0.md`. The order differs: Week 4 was built before week 3, the core of week 5 (Admin API) parallel to week 3.

| Week | Status | built (PPCShop version) | Open |
|---|---|---|---|
| 1 Foundation | partly | Workspace, hash contract v1, `ppc-verify`, `journal.buchen()` (0.1.0); TLS with X25519MLKEM768 to database (0.1.1, needs PostgreSQL 18 with OpenSSL 3.5); CI steps as scripts, cargo-deny, mystery search, reproducible build; CRA security report weekly (0.3.1) | `sedat-kern` with the first service, `ppc-probe`, delivery with version directories and relapse, smoke test against all simulators, SLSA origin and signed release manifest (work package AP-8), test Windows-TLS (O-13); **later according to Wolfgang Preier (9.12.2026):** Let's Encrypt DNS-01, Staging, Standby node D2 |
| 2 Journal | Core finished | `ppc-ledger`, `ppc-signer` (also as service, SD-01), tag seal Ed25519 + ML-DSA-65 (0.2.0), seal page and daily timer (0.2.1), number circles and payment reference MOD 97 (`ppc-beleg`, 0.3.0), time stamps RFC 3161 (SD-02) and WORLD (SD-03) against the ShopTest simulators (0.3.0) | Migrations as ADMIN_ACTION (AP-8), real suppliers TSA (V-39) and WORM (O-09), number format, page `/siegel/` with sedat (week 7) |
| 3 Support documents | Core finished | `ppc-docgen`: six types of documents as PDF/A-3b from Typest, ebInterface 6.1 and Factur-X embedded, Peppol-UBL separated, EPC-QR, mandatory information, unchangeable storage with hash in the journal and WORLD, CI with veraPDF and Schematron; BEL-01, BEL-02, BEL-06 (0.8.0, AP-2, [12](12-buchfuehrung-bmd.md)) | Mails via M-Con (BEL-03 to BEL-05), `ppc-peppol` to ecosio (BEL-07, BEL-08), production integration of the ShopLab template editor, down payment, partial and subscription invoices |
| 4 Catalogue, import, price | Core finished | `ppc-preis`, `ppc-katalog` with `ppc-feed` (CSV), protection rule 20 % (0.5.0/0.5.1); `ppc-kompat` (KOM-01, KOM-02), `ppc-lager` with K-07, storage rule, minimum storage and LAG-01, `ppc-aufgabe` "Open points" (0.6.0, [07](07-import-preis.md), [38](38-mehrere-laeger-aufwand.md), [48](48-admin-aufgaben-lager-lieferanten.md)) | Retrieve via HTTPS/SFTP (waits for V-10), XML and PRICAT, delivery time history, virtual distributor (AP-9) |
| 5 Admin app | Core finished | `ppc-admin`: Passkey registration, four admin levels, meetings, stage 4, office network only (0.7.0, AP-3, [13](13-administration.md)) | TLS before service, MDS3 check, partition endpoints (AP-6), ticket client (AP-4), admin MCP, Windows app |
| 6 Accountancy, bank | Open | – | `ppc-bank` (AP-7); `ppc-buerf` waiting for O-01/O-25; customers and orders on account as data model in advance (AP-5) |

Since 0.8.1 only maintenance: 0.8.2 CI-Job receipts about Google mirrors of Maven Central; 0.8.3 documentary (delivery orders converted to automatic test and distribution phases); 0.8.4 documentary (company credit cards via Stripe), 0.8.5 documentation reconciliation and contract IF-11. Test sources and actual test runs are evaluated separately ([52](52-beratung-terminplan.md)).

Already built outside the weeks: CRADiPa connection SD-04, SD-07, SD-08 (`ppc-cradipa`, 0.4.0/0.4.1, [50](50-cradipa-anbindung.md)).

**Confirmed by Wolfgang Preier on 11.12.2026 (designs from PPCShop 0.6.0):** Power supply test with 75 W base load and 20 % reserve ([07](07-import-preis.md); delivery range x + 2 days to delivery forecast in week 9 ([07](07-import-preis.md)), open point ‘Minimum stock' was only below the minimum stock if freely + openly ordered ([48](48-admin-aufgaben-lager-lieferanten.md) §3.3). Released on the same day: the AP-0 to AP-9 work packages for the next steps, one pull request per package; migration numbers 0009 to 0014 are fixed to the packages.

**Confirmed by Wolfgang Preier on 16.12.2026:** all ten interpretations of the documents from PPCShop 0.8.0 ([12](12-buchfuehrung-bmd.md), [23](23-gestaltung.md)) and the A-ADM-01 to A-ADM-07 interpretations of the Admin API from 0.7.0 ([13](13-administration.md)). Work packages: AP-0, AP-1, AP-2 and AP-3 completed; then next AP-5 and AP-4.

## Addendum 1.0.36 · Order before phase 1

First, the decided hybrid operation in AP-10 according to [55](55-technik-phase-1.md) The Then AP-5 and then AP-6. AP-4 separately. AP-11 (queue) precedes AP-12 (M-Con) and AP-13 (Peppol). AP-14 (existing customers) builds on AP-5. No Phase 1 release without successful final sample including re-settlement and partner proofs.

Co-author OpenAI Codex. Wolfgang Preier decided on 21 December 2026 to launch PPCShop without legacy data. O-40 does not apply to this shop and is not a launch dependency. Future shops may opt into migration. ShopLab 0.8.25 creates direct customers manually with new numbers, contacts, addresses and terms. Test approval for invoice purchases requires a passkey.

Co-author OpenAI Codex. ShopLab 0.8.26 supports personal invitations after invoice approval. The administrator confirms the contact and revision with a passkey. The contact registers a discoverable passkey at the shop. Editing or locking the customer invalidates sessions and outstanding invitations.

Co-author OpenAI Codex. ShopLab 0.8.28 connects personal pricing, address selection, credit and external test stock to invoice test orders. A confirmation and the latest 50 orders are available per contact. Austrian addresses only, no invoicing, mail, payment or dispatch.

Co-author OpenAI Codex. ShopLab 0.8.23 uniquely identifies SKUs by manufacturer, supplier, manufacturer part number and optional batch. Groups inherit public attributes via the primary path and support rule-based memberships. Administrators may opt into a private-PC cookie with two hours of idle time and a twelve-hour hard limit.

Co-author OpenAI Codex. PPCShop 0.8.22 introduces a central register of supplier, manufacturer, group, product and customer reference numbers. One primary group determines pricing. Additional memberships and multiple parents enable alternate navigation without duplicating products. AP-14 will add customer records.

Co-author OpenAI Codex. ShopLab 0.8.20 adds product editing, master data, CSV mapping, price calculation, history and passkey approval. Only released listings reach the demo store. AP-14 follows with existing customers and invoice payments. O-24 remains open.

Co-authors: OpenAI Codex, Google Antigravity (Gemini)

## Work packages before the first web job

AP-10 is the technical proof before AP-5 and AP-6. The DB time limits from the experiment go into AP-8, the supplier aging in AP-9. The numbers indicate work packages and no fixed execution order. [55](55-technik-phase-1.md) and [56](56-konsistenz.md) regulate dependencies and decreases.

| Package | Scope | Prerequisite and test |
|---|---|---|
| AP-15 · Web | Module 7, Pages, Product Obligations, Status and Media | released item data, CAT and SED |
| AP-16 · Account | Module 8, Invitation, Confirmation, Locking and Restore | AP-5/6, AP-12/14, KON and PH-01 to 04 |
| AP-17 · Cash register | Module 9, Meeting cart, invoice, reservation, cancellation, message | AP-15/16, AP-11/12, KAS, RUE, invoice also for disabled payment plugins |
| AP-18 · Delivery | Module 10, incoming goods, packing space, handover, relapse and re-dispatch | H1 and H2 previously decreased, AP-17, LIE and finals Chapter 55 |

AP-12 also includes A-ADM-07 (second address) and the confirmations from R-35. Technical and contractual evidence remains separate. Phase start only with full partner proofs, even with early delivery.
