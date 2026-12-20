> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/31-schnittstellentests-risiko.md)

# 31 Interface tests without partners, smoke test, risk and safety assessment

> **Binding (since 1.0.5):** Each measure is now evaluated with "prevented / recognized / limited / audit / not reversible / status", a measure only reduces the risk when it is **tested** is. Three test levels per interface: simulation, partner test environment, controlled acceptance ([41]](41-architektur-sicherheit-pruefung.md), Sections 5 and 8).

**Default (6.12.2026):** All external interfaces must also: **Without partner** The test can be tested. Each interface is equipped with a **Detailed and on-going examination of results** tested. Where necessary, manual intervention is allowed to complete the test. It may: **not** that a change in one place has no effect on other places. There must be at least one simplified test whether SEPA, Stripe, Apps, Database, Web, etc. work, or every change runs the complete test cycle.

## Basic rules

1. **Each interface has a simulator** with the same protocol as the real partner. The simulator is in the repository ShopTest, is open source and runs without internet.
2. **Test in both directions:** Starting with this, the simulator checks what the shop sends (schema, mandatory fields, signature, amounts, order). In-depth, the simulator will provide answers, errors and feedback, and the test will check what the shop makes of it (journal, receipt, status, mail).
3. **Recorded reality:** Every real answer from a partner from the test system is stored (without personal data) as a sample. The simulator responds with these patterns; if a partner changes its format, this is noticeable in the weekly partner smoke test.
4. **Errors are part of the test:** each interface at least with time outrun, double delivery, false signature, incomplete response and late feedback.
5. **No change is considered local.** Any change (code, configuration, dependency, database migration, operating system update, sedat or seda version, certificate, partner version) will resolve the **Smoke test of all functions** The Commission has not yet taken any action to ensure that the measures taken are implemented. **Since 1.0.2** If the fault is fixed (K1/K2) it is no longer a lock before delivery, but runs immediately afterwards; in red the relapse follows the pre-version ([36]](36-release-zyklus-rueckfall.md)).

## Two stages

| Stage | When | Contents | Duration (target) | Release |
|---|---|---|---|---|
| **Smoke test** | **after each change**, automatically on staging (for bug fixes K1/K2 after delivery, see [36]](36-release-zyklus-rueckfall.md)), additionally every 5 minutes in production as an active sample ([33](33-ueberwachung-statusseite.md)) | per interface **a** Run back and forth with check (table below), add web, account with passkey, search, shopping cart, write and read database, journal receipt, signage service, mail | under **10 minutes** | Change may remain on staging |
| **Total test** | before each start, month release and conversion, every night, and in case of bug fixes only if reference is made to other parts ([36]](36-release-zyklus-rueckfall.md)) | complete sequence from [26](26-gesamttest.md) with all scenarios | less than 2 hours | Rollout allowed |
| Partner smoke test | weekly and before each start | The same runs against the **Partner test systems**where they exist | less than 30 minutes | Note, no blocking reason; deviation will ticket |

There is no abbreviation ("test the changed only") in the smoke test; it is cheap enough to run always. For fixes the rule from [36] applies since 1.0.2](36-release-zyklus-rueckfall.md): Unit basic tests before delivery, smoke test after delivery.

## Interfaces, simulators and tests

| Nr. | Interface | Simulator without partner | Test on basis | Detailed examination | Manual step |
|---|---|---|---|---|---|
| IF-01 | **Stripe** (Apple Pay, Google Pay) | `stripe-sim`: REST like Stripe, Webhooks with real signature over test secret; additionally Stripe test mode | Amount, currency, idempotence key, metadata | Webhook valid, double, falsely signed, too old; payment successful, rejected, 3-D Secure, booking back | Apple Pay on real device once per release |
| IF-02 | Not applicable to O-108 | Number reserved | no call | No active test case | – |
| IF-03 | **Bank / EBICS** (sparkasse) | **virtual bank `ebics-sim`** (Section "Virtual Bank and Virtual Package Service", O-87): EBICS 3.0 with test keys, accepts pain.001/pain.008, delivers camt.053/054, backload letters (pacs.004 reasons); until 2027 also the file path via George | pain files against scheme and rules (IBAN, mandate, maturity, sums) | camt-Comparison: Payment assigned, Partial payment, Overpayment, unknown, Repay | INI letter one time; real bank statement call (HAC/BTD) weekly without order |
| IF-04 | **SEPA direct debit** | as IF-03 | Prior information sent, deadline met | Backload → Mahnstät, Lock | – |
| IF-05 | **Peppol via ecosio** | `peppol-sim`: Interface like the ecosio API, UBL checks against EN 16931 and Peppol BIS 3.0 (schematron) | UBL valide, recipient ID, checksum | Delivery confirmation, rejection (message level response), receipt invoice of a supplier | Test participants in ecosio (V-14) |
| IF-06 | **E-bill to the covenant** | via Peppol (IF-05); additional test with the ebInterface Schema | ebInterface 6.1 and Factur-X valide | Confirmation of delivery | Test upload in USP unique |
| IF-07 | **FinancialOnline / VIES** (UID Level 2) | `uid-sim` with valid, invalid, unreachable UIDs | Request format | Net price only for valid UID | – |
| IF-08 | **Package Service** | **virtual package service `paket-sim`** (Section "Virtual Bank and Virtual Package Service", O-87): Label (PDF 4×6", ZPL), broadcast number, status events, webhooks, returns, error cases | Weight, dimensions, address | Status sequence, lost, return | first real label at the start of the contract |
| IF-09 | **Distributor feeds** | `feed-sim` per format (CSV, XML, EDIFACT, REST, SFTP) | Call-out times, notification | new articles, price change, broken file, empty file, dublette | – |
| IF-10 | **Crawler sources** | stored test pages | `robots.txt` observed, distance maintained | Price detected, page changed → Warning instead of false price | Examination of new sources before release |
| IF-11 | **Mail** (M-Con, SMTP) | M-Con test instance and mailpit according to [55](55-technik-phase-1.md) | HMAC v2, Idempotence, Sender, DKIM, Text, Links, Attachments | Status query, signed events, blocked message, separate delivery confirmation | – |
| IF-12 | **Push** (APNs, FCM) | Push simulator; `simctl push`, emulator | Content without personal data | Token invalid → logged out | Push on real device per release |
| IF-13 | **Ticket system** | Stub and KMBHelp partner access | Handover with stable shop_ref | Ticket number, double message, 409 and follow-up ticket according to RF-30 | – |
| IF-14 | **Tax consultancy / BMD** (BuErf) | BuErf Bridge in Test Mode | Package signed, sums are correct, schema | Bridge test report | Test import at the tax consultancy (V-01) |
| IF-15 | **Let's Encrypt / DNS** | Pebble (Test-ACME) and own test DNA | Enquiries, DNS-01 entries | Certificate, expiration, ARI renewal, error | – |
| IF-16 | **WORLD memory** | MinIO and separate EU test target | Retrieve copy after failure | Version, hash and lock checked, deletion and abbreviation rejected | EU recovery with supplier |
| IF-17 | **Route service** (Valhalla) | Valhalla with test data Burgenland | Request format via `RoutePlanner` | Driving time plausible, failure → relapse estimate | – |
| IF-18 | **Label printers** DYMO LabelWriter 5XL | virtual printer (PNG/PDF), QR is read from the image | Size, resolution 300 dpi, QR content | Printer offline, labels empty → Message in the admin app | Test pressure per release on the real printer |
| IF-19 | **Apps** (iOS, Android, installable Web app) | Simulator, emulator, Playwright | Questions to the `konto` | Registration, purchase, delivery role | Store check not simulable |
| IF-20 | **Web** (`www`, `medien`, `konto`, `pay`, `mcp`, `kontakt`, `admin`, `status`) | Staging | TLS group X25519MLKEM768, header, response codes | Content, page generation, signature | – |
| IF-21 | **Database** | Staging | writing, reading, migration before and back | `journal.buchen()`, Change of ladder, Change to the standby node | – |
| IF-22 | **Signing Service** | Staging | Signature Ed25519 + ML-DSA-65 | ppc-verify confirmed | – |
| IF-23 | **MCP** (public, admin) | Testclient | Tool list, schemas | Answers with source and time | – |
| IF-24 | **Time** (NTS) | Test clock | – | Deviation > 1 s → Alarm | – |
| IF-25 | **Vulnerabilities Feeds** (OSV, EUVD, KEV, EPSS, manufacturer-CSAF) | `feed-sim` with stored feeds and inserted entries | Retrieval times, mirrors | new entry hits a component → hits, alarm, VEX draft ([46](46-lieferkette-sicherheitsnachweise.md)) | – |
| IF-26 | **Reporting routes** (ENISA platform, data protection authority, safety business gateway, packaging and EAG notifications) | File export form; check the mandatory fields and deadlines | Content complete, time limit respected | Confirmation is recorded manually | Always send manually (level 3) |
| IF-27 | Klarna about Stripe | Stripe test mode | Community aid, regional policy, regional policy | Status, double notification, cancellation, refund | Checking the settlement |
| IF-28 | PayPal via Stripe | Stripe test mode | Community aid, regional policy, regional policy | Status, double notification, cancellation, refund | Checking the settlement |
| IF-29 | CRADiPa SD-04 to SD-09 | The test shall be carried out in accordance with the following conditions: | Product, packing space, monitoring, passport, proof and tools according to subcontract | Error, time limit, status and idempotency per partial route | Detection of SD-04 to 07 according to CI, 08 and 09 |
| IF-30 | Time stamp SD-02 | tsa-sim | Request for the designated hash | Signature, hash binding, time, unknown exhibitor and failure | T3 with V-39 before level 0 |

## Virtual bank and virtual parcel service (O-87, new 1.0.10)

**Default (8.12.2026, 16:59):** For EBICS and parcel services, one **Stub**, one **EBICS virtual receiver** and one **virtual package service**, which react as real banks and parcel services; is tested against them. Both are standalone Rust programs (axum, tokio) with their own state in SQLite or memory, a timelapse (simulated clock) and a control API for tests. Storage: **Repository ShopTest** (O-88, decided by Wolfgang Preier on 8.12.2026), Rust-Workspace with `sim-kern`, `ebics-sim` and `paket-sim`.

**Stub** means: the interface in the shop (`ppc-bank` ==References== `ppc-paket`) has an implementation that gives fixed answers without network (for unit tests). **Virtual** means: a service of its own with condition, deadlines and errors as in reality (for module, smoke and overall tests).

### Virtual bank `ebics-sim`

| Sector | Behavior like a real bank |
|---|---|
| Protocol | EBICS 3.0 (H005) via HTTPS, XML with schema verification; job types via BTF (BTU upload, BTD download) with service names SCT, SDD, STM, EOP, REP; with HEV, INI, HIA, HPB, HAA, HTD, HKD, SPR |
| Participants' initialisation | INI and HIA send keys; state "entered to the **Activation via the tax API** (replaces the INI letter); the Bank will reply with `091002 EBICS_INVALID_USER_OR_USER_STATE` |
| Key | A006 (RSA-PSS) for signature, X002/E002 for authentication and encryption; verification of the signature of the order (EU), false signature → `091301` ==References== `091302` |
| Return codes | technical and technical codes as in the EBICS standard: `000000` OK, `011000` re-edit download, `090005 EBICS_NO_DOWNLOAD_DATA_AVAILABLE`, `090004` invalid format of the order data, `091103` Message repeated (Nonce), `091101` unknown transaction; `061099` internal error, time out. **Double submission** (same MsgId) the Bank adopts technical (`000000`) and she has been professionally informed in the `DU01` The Commission has already taken a number of measures to improve the situation. List of codes in `sim/ebics/src/codes.rs`, check against Annex 1 of the EBICS specification before acceptance |
| Transfer pain.001 | Schema test (pain.001.001.09), IBAN test number, BIC optional, sum control, **Double MsgId** is rejected; recipient check (VoP) with hit, hit, no hit; execution closest **TARGET2 business day**, closing date 15:00; real-time transfer immediately |
| Direct debit pain.008 | CORE and B2B, due date, advance (1 business day), audit of B2B's mandate (missing mandate → return MD01), creditor ID |
| Status report pain.002 | per file and per payment: ACCP, ACSC, RJCT with reason (AC01 false IBAN, AC04 account resolved, AM04 coverage, MD01, MS03) |
| Account statements | camt.053 daily after booking cut, camt.052 day on day, camt.054 per booking; current extract number, balances match; download only after receipt (HAC/Quittung) marked as done, otherwise again delivered |
| R-Transactions | Repayable credit (pacs.004) with reasons AC04, AM04, MD06 (opposition within 8 weeks), MD07, SL01; remittal before maturity; refund after opposition appears in the camt.054 |
| Calendar | Weekends, TARGET holidays, Bank holidays Austria; simulated clock for deadline tests (8 weeks in seconds) |
| George transition | same bank as file path: upload pain file, download camt file as provided in O-87 |
| Tax API | Unlock participants, generate incoming payment of a customer (with purpose, partial or overpayment), trigger return debit, turn on errors (time over, 5xx, broken XML), present watch |

### Virtual Package Service `paket-sim`

| Sector | Behavior like a real parcel service |
|---|---|
| Interface | REST/JSON according to the usual model of package services (logging in with API key and OAuth token with expiration time, rate limit with 429) |
| Create consignment | Address check (PLZ/local table Austria, street mandatory, house number; unknown → error with field indication), weight up **31,5 kg**, belt dimensions, dimensions; packing station/package shop as destination; COD rejected; return: consignment number with check number and **Label as PDF (A6/4×6") and ZPL** with barcode (code 128) |
| Cancel | until collection possible, then error |
| End of day | Manifesto/transfer list per day; collection at a time window |
| Status Events | → transferred → in distribution center → delivered → (with name/place of storage) or Delivery attempt → collected in the parcel shop →; exceptions: address wrong, damaged, lost, acceptance denied, return to sender; times according to schedule of simulated clock |
| Webhooks | signed (HMAC), repeat in case of error with withdrawal, **double and late delivery** and false order adjustable |
| Query | Tracking of consignments per number, list of modified consignments |
| Returns | Return label for the customer (PDF, QR code for delivery without printer), own status history |
| Invoice | Monthly settlement as CSV with surcharges (oversize, address correction), for comparison with own data |
| Portal transition | Recording of the broadcast number by hand as in O-87; the simulator can only play "Portal" (label without API) |
| Tax API | trigger events, turn on errors, present clock, deliver delivery photo |

### Implementation status (ShopTest, 8.12.2026)

First version of both simulators in ShopTest (PR 1), 42 tests green, SIM-01 to SIM-16 covered. Still Conscious **not** implemented (addition before week 6): E002 encryption and X002 authentication (keys as `RSAKeyValue` instead of certificate), order types HAA, HTD, HKD, SPR, schema check against the XSD (the readers examine technical), real-time transfer, return reasons MS03, MD07, SL01, pacs.004; the parcel service includes a full zip code list (extract, own list per `PAKETSIM_PLZ_CSV`), QR as image, Webhook delivery via HTTPS. Instead of SQLite, both keep the state in memory.

### Tests against the simulators

Scenarios SIM-01 to SIM-16 in [tests/scenarios.md](../tests/szenarien.md) run in the smoke test (one pass each) and completely in the overall test. The simulators themselves have their own tests against the schemes (pain, camt) and against recorded sample messages from banks (without personal data, basic rule 3).

## Effect of changes

Because nothing is considered local, a table in the repository shop test assigns the interfaces to each component that they **may touch**. It serves only the **Order** in smoke test (first the obvious), **not** to leave. If a test fails, which should be unaffected according to the table, the table is corrected and the case is noted in the review.

## Risk assessment with safety assessment

Evaluation: **Entry** and **Impact** 1 (low) to 5 (very high), risk = occurrence × impact (1–25). **Need for protection** S1 (public) to S4 (money or immutability). **Residual risk** the measures.

| Interface | Need for protection | Main danger | E | A | Risk | Measures | Residual risk |
|---|---|---|---|---|---|---|---|
| Stripe (card, Klarna, PayPal) | S4 | fake payment confirmation; double booking | 3 | 5 | 15 | Signature check, time window, idempotence, check with the provider before shipping | 4 (low) |
| Bank / EBICS | S4 | wrong recipient in case of refund; manipulated file | 2 | 5 | 10 | Refund only on deposited account, release with passkey, limit values, EBICS signature, recipient check (VoP) | 3 |
| SEPA direct debit | S4 | Entry without a mandate | 2 | 4 | 8 | Mandate in the Journal, Preliminary Information, Exam ahead of pain.008 | 2 |
| Peppol/E-bill | S3 | wrong invoice to wrong recipients | 2 | 4 | 8 | Recipient ID from customer file, Schematron verification, delivery confirmation | 2 |
| FinancialOnline / VIES | S3 | Net price excluding valid UID | 2 | 4 | 8 | only with result level 2 in the Journal | 2 |
| Package Service | S2 | wrong address, lost shipment | 3 | 3 | 9 | Address check, status, insurance | 4 |
| Feeds, Crawlers | S2 | wrong price published | 4 | 4 | 16 | Protection rules (minimum surcharge, jump limit), price proposal instead of automatic for outliers | 4 |
| Mail | S2 | Phishing on behalf of PPC | 3 | 3 | 9 | SPF, DKIM, DMARC `p=reject`, no links to sign up in mails | 3 |
| Push | S2 | Personal data in push | 2 | 3 | 6 | only note, content only in the app | 1 |
| BuErf | S3 | Misaccounting | 2 | 4 | 8 | Signature, sum check, test report | 2 |
| Let's Encrypt / DNS | S3 | Certificate expires; DNS captured | 2 | 5 | 10 | ARI, alarm 21 days before, registrar lock, DNSSEC, CAA with `accounturi` | 2 |
| WORM | S4 | Deletion of supporting documents | 1 | 5 | 5 | Compliance mode, own access, monthly extinguishing test | 1 |
| Route service | S1 | Wrong arrival time | 3 | 1 | 3 | Relapse estimate | 1 |
| Printer | S2 | wrong label, printer as inventor in LAN | 2 | 3 | 6 | own network segment, no Internet, firmware up to date | 2 |
| Apps | S3 | fake app, stolen delivery device | 2 | 4 | 8 | Browser session, passkey, revocation in the admin app | 2 |
| Web, MCP | S3 | Attack from the Internet | 5 | 4 | 20 | [32](32-selbstangriff-sicherheit.md), sedat, limits | 5 (medium) |
| Database, journal, signage service | S4 | Manipulation, loss | 1 | 5 | 5 | Right-separation, hash chain, seal, WORM, PITR | 1 |

The highest residual risks (Web/MCP, feeds, payment) are met by most test cases and the most closely monitored.

IF-01 and IF-03 to IF-30 carry equally numbered RAU cases. IF-02 and RAU-02 remain omitted. The Commission has not yet concluded any formal agreement with the United Kingdom. No real reports or payments in smoke test.

Co-author: OpenAI Codex
