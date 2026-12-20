> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/56-konsistenz.md)

# 56 Consistency check and open decisions before starting direct customers

Co-author: OpenAI Codex · 17.12.2026 · ShopPlan 1.0.38 and PPCShop 0.8.6

## Recommendation for next release

First check O-12 in load test, parallel O-40 and clarify the external partner accesses. The first direct customer needs a working invitation, invoice, shipping confirmation, delivery and correction. A generated PDF or a passed component test alone is not enough.

The basis was the complete examination of Claude zu b33abf8 and 19438d7. Comparison against ShopPlan 8f45a6a and PPCShop 19438d7 including corrections from [55](55-technik-phase-1.md). [17](17-umsetzungsplan.md) describes the dependencies, [18](18-offene-punkte.md) is the decision register. Active sales rules are set out in [53](53-vertriebsphasen.md). Historical reviews, book texts, diagrams and funding documents serve as context and do not give any newer releases.

## High priority

| Findings | Correction and required proof |
|---|---|
| H-1 · Hash contract | Chapter 06/40/54/55 Cent as text for new useful data. The document writer uses four numbers. HSH-01 must check old and new schema versions. No new generation of old hashes. |
| H-2 · Technology | ADR-36 decided on 17.12.2026. Asynchronous web path with limited synchronous core for booking, journal and receipts. The measurement serves to dimension. |
| H-3 · Database | AP-10 delivers the comparison, AP-8 implements confirmed time limits. O-109 remains open. The global lock alone does not prove a deadlock or the need for a second journal. |
| H-4 · Completeness | AP-11 to AP-14 from Chapter 55, AP-15 to AP-18 from Chapter 17. H1 and H2 before AP-18 and before stage 1a. A-ADM-07 and R-35 in AP-12. Older date 18.06.2027 is not a promise of release. |
| H-5 · Mail | [Treaty IF-11]](https://github.com/WPreier/PPCShop/blob/main/docs/schnittstellen/m-con.md) and RAU-11 add AP-12. Real configuration, receiver return channel and final sample are still open. Mailpit is SMTP target behind M-Con. |
| H-6 · Acquisition | AP-14 and ALT-01 to ALT-03 take into account customer numbers, open items and contractual status. CSV and dummy export are decided. Source, field assignment, data level and number circles remain open under O-40. |

### Comparison for ADR-36

Same data set and same hardware for both variants. 200 simultaneous visitors and 20 parallel orders from the load profile in tests/README.md. In addition, switch a feed import, a documented journal lock and failure of D2 separately. Log every variant of throughput, p95/p99, waiting times, memory, number of busy threads and DB connections, errors and restart times. Check completeness by the subject state and journal ID. No release for double orders, missing confirmed booking or unlimited waiting period. Before comparing latency budget and maximum allowable DB connections to the available infrastructure. No fictitious measurement results.

## Medium priority

| Findings | Balance after adjustment |
|---|---|
| M-1 | O-98 remains significant. Shopping Cart ends with Session. A seven-day link calls for a draft. A permanently stored basket would be a change of its own. KORB-01. |
| M-2 | IF-02 and RAU-02 are eliminated. IF-25/26 and IF-29/30 have their own smoke tests. IF-29 must separate SD-04 to SD-09. The existing CRADiPa-CI for SD-04 to 07 does not automatically occupy SD-08/09. |
| M-3 | SIC-03/04/05/07/08/10/12 added. Attention with SIC-03: In PPCShop, VORGANG_ACTIONS currently contains only four admin access processes. The technical payment account change follows in AP-6. The 15-minute release does not replace a full test of SIC-10. |
| M-4 | Script detects test references, explicit Rust inline markers and named CI test scripts. JSON runs out of code. GitHub reports WPreier/ShopTest. Pass local path with actual capitalization. No derivation of success rate from comments. |
| M-5 | AUS-08 checks HTTP 503 without permanently secured input, deduplication and subsequent synchronization. If the repeat window has expired, no order shall remain open. |
| M-6 | O-110 with bank. Do not activate company direct debit until release. CORE for private customers from phase 3 is independent of this. |
| M-7 | O-111 before AP-9. Proposal to warn of hourly feed from six hours onwards, from 24 hours to block the affected external inventory. Own confirmed inventory remains available. For longer intervals, weekends and re-release after valid retrieval agree supplier rule. No definition by AI. |
| M-8 | O-27 newly opened, V-09/V-28 and H-01 before the first concerned offer. The [exception for micro-enterprises]](https://sozialministeriumservice.gv.at/Marktueberwachung_digitale_Barrierefreiheit/Informationen_fuer_Unternehmen/Ausnahme_Kleinstunternehmen/Ausnahmen-fuer-Kleinstunternehmen.de.html) for services, no test of [products in the scope of the BaFG]](https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40254362/NOR40254362.pdf). |
| M-9 | O-43 immediately start for already distributed variants, first documented classification proposed by 31.12.2026. O-115 according to Wolfgang Preier on 17.12.2026. [Arts. 14 and 69 CRA](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/deu) and [beginning of the reporting period 11.09.2026](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting) are independent of the later technical automation. An internal risk decision does not postpone a legal deadline. |
| M-10 | O-112 separates additional review, client generation, short test and X-12 to X-15 from already decided requirements. Mumo may be used as soon as the app is available in Europe and allowed for the respective use. No release of these proposals by inclusion in the plan alone. |
| M-11 | Continued level 4 for refunds over €1,000. Level 3 for the original source is just a suggestion. O-113 before AP-6. The payment limit of the private fund and the release of a refund are two different examinations. |

## Further findings

| Findings | Result |
|---|---|
| N-1 | PPCShop 0.8.5 is responsible for the documentation level c37ebfa. Historical commits remain unchanged. [Drive backup 1.0.35](https://drive.google.com/drive/folders/1etGAW_WnIVTdWpjYlIMIRZkf-OhOu8aM) with six bundle parts and PPCShop bundle was already available. |
| N-2 | ADR-33, Chapter 32 and IF-02 adapted to O-108. No active mPAY24 integration. |
| N-3 | sedat 0.3.1 is the tested reference level, no statement about the installed version. Old version notes are origin data. |
| N-4 | Addresses in Chapter 16. Media metric port and partner endpoints must be configured before commissioning. |
| N-5 | O-114 open. Previous login with passkey or password and TOTP remains, as long as no closer access is decided. |
| N-6 | O-46 according to historical CHANGE , consciously removed. Now as if you're not reserved. |

**Additional found:** RF-30 had expected impossible reopening on a final closed ticket. Chapter 11, 48 and test catalog now distinguish pre-notice and final conclusion. KMBHelp confirms the feedback in the code for missing. Chapter 05 uses the same ten minutes as ETI-07 for the transfer code. Chapter 07 avoids a rigid 20 percent return. Chapters 22 and 39 distinguish local customer requests and technical AI data. Chapter 37 has four device states and a separate manifesto. Chapters 44 and 54 separate routers and firewalls according to CRA core function. The ten reverse scripts 0001–0010 contain termination conditions. This static determination does not replace relapse testing.

## Unanswered points by jurisdiction

| How long until | Responsible and necessary proof |
|---|---|
| Before Level 0 | Tax consulting O-01/O-25 Test import and feedback. Wolfgang O-09/V-08 effective D4 solution according to Chapter 40 with MinIO and EU copy tested. V-39 real time stamp. TLS for admin and signing service, D2 change and D3 rebuild. |
| Prior to the affected function in phase 1 | O-24 common ticket test, V-10 supplier access, O-40 data source and number circles, O-27/V-28 consumer products, O-18 memory under reload, O-35 deletion procedure, V-14 Peppol. O-43 and O-115 due to old products regardless of the start of the shop. |
| Tax advice | O-05 Original paper, O-39 OSS, O-40, O-67 vouchers, O-75 payment methods and cash check. |
| WKO and legal examination | O-03/04 Packaging, O-06/76 Disposal, O-08 Home traffic, O-23/74 Electrical appliances and foreign purchase, O-43 CRA. No flat-rate country clearance. |
| Before enlargement | O-14/110 Bank, O-15/56 Parceldienst, O-90 Pfand, O-107 actually unlocked Klarna variants and PayPal, O-54/V-30 before site operation. |
| Subsequent options | O-31 signed company order, O-33 market price sources, O-65/66 local AI and comparisons, O-69 WhatsApp, O-70/71 service price and seal. |

## Extent and limits

Machine matching of the versioned markdown documents, DOT sources, TXT and TSV files in both repositories. References to files are checked locally for existence. The relevant chapters, contracts, tests, migrations and code paths were developed in depth. Image content, external websites, historical packages and promotional texts were not individually newly accepted. The plan/workpackage.md file was not available in the two main branches checked. Chapters 17, 55 and 56 therefore form the verifiable reference.

Repeatable with `node tests/konsistenz.mjs ../PPCShop` from ShopPlan. The test will check, among other things, the reference of all SQL event types in Chapter 06, IF/RAU assignment, SIC references and number gaps in the O-register. `node tests/abdeckung.test.mjs` Checks the index. The previous run in 1.0.37 against PPCShop and ShopTest 4688632 found 22 of 499 IDs in test sources, including 19 of 429 A cases. These figures are not a statement of the number of tests passed. No productive reports, payments, customer imports or partner acceptances carried out.

## AP-10 · Measurement from 17.12.2026

[CI run to PPCShop 015fb1d](https://github.com/WPreier/PPCShop/actions/runs/49954831210). Reproducible with ci/db-test.sh, test webpath_compare. 200 simulated read processes for two milliseconds and 20 parallel ORDER_EINGEGANGEN on a fresh PostgreSQL database. Start together. Comparison with eight divided places, then asynchronous readers outside the core pool. Each variant has exactly 20 different confirmed IDs with full compliance in the journal and valid hash chain.

| PostgreSQL and variant | Total ms | p95 ms | p99 ms | p95 to booking start ms |
|---|---:|---:|---:|---:|
| 16 common | 582 | 427 | 574 | 412 |
| 16 hybrid | 440 | 247 | 421 | 313 |
| 18 together | 546 | 440 | 502 | 433 |
| 18 hybrid | 437 | 239 | 417 | 307 |

The 16 waiting places in the [first load attempt with correct ID-matching](https://github.com/WPreier/PPCShop/actions/runs/49954570142/job/153974466696) were able to reject individual orders at the start. Now 20 waiting places take the whole bump, at most eight threads execute orders. The overload test separates rejected work from the unclear outcome after work starts. A second migration run fails under a controlled lock and can start again after Rollback.

Individual measurements in CI system without HTTP frontend, shopping cart, payment or real visitors. The mixing value p95 is not a checkout latency. The test uses direct test connections. TLS and effective server deadlines are checked separately. Open acceptance of section "Comparing for ADR-36" including D2 interruption, feed load, real occupancy and resource measurement remains. No decision to distribute journals.

Updated index with PPCShop 015fb1d and ShopTest 4688632. 24 of 501 scenarios referenced in test sources, 21 of which are 431 A cases. The structural test in tests/consistenz.mjs also controls the ten CSV patterns, their linking, field number and synthetic customer values. Complete import sequences have not yet been proven.

## Shoplab · 20.12.2026 · PPCShop 0.8.8

SeDat delivers six sample articles on Seda. The browser test checks search, filter, sorting, quantities, invoice preview and completion at 390 and 1366 pixels width. The check from the workplace via the public IP and the internal port does not replace a test from a foreign network. No order data, no invoice and no mail will be generated when the contract is concluded.

PostgreSQL 18 is connected via a private socket. Ten migrations and restoration in the same cluster were examined. M-Con only accepts correctly signed test jobs with X-MCon Signature version 2 and discards the test mail. Admin and M-Con remain internal. Open steps are the protected passkey interface, the real order process and the external backup sample. Renew certificate before 20.03.2027, Webhook reset.
