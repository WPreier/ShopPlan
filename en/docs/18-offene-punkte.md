> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/18-offene-punkte.md)

# 18 Open points

| Nr. | Subject | Clarification with | Preface |
|---|---|---|---|
| O-01 | BuErf import model, account plan, tax codes, transfer route | Tax advice | V-01 |
| O-02 | Package weight **Decided 8.12.2026:** exact, including packaging, weighed with your own scales | – | Done |
| O-03 | PPPR obligations for own delivery to EU companies | WKO | V-05 |
| O-04 | Licensing of shipping packages, facilitations | WKO, collection system | V-05 |
| O-05 | Destroy the original paper after the scan? | Tax advice | V-01 |
| O-06 | Disposal procedure without collection | Internally, WKO | – |
| O-07 | ~~Booking and VAT of the 10% surcharge~~~ **Decided 6.12.2026:** 10% of gross price incl. VAT, VAT carries PPC; tax consultancy only sets the account | Tax advice (account) | V-01 |
| O-08 | Wholesale trade in own deliveries abroad | WKO | V-05 |
| O-09 | **Architecture decided 17.12.2026.** MinIO local plus EU copy with Object Lock Compliance for seven years. The offerers, region, contract and D4 acceptance are open in accordance with Chapter 40. | Wolfgang | before stage 0 |
| O-12 | **Decided 17.12.2026.** H-2 hybrid according to ADR-36. AP-10 checks the borders, the own migration course remains. | Wolfgang Preier | decided |
| O-13 | ~~Windows TLS hybrid? ~~~ **Decided 6.12.2026:** first always PQC, relapse to classically built and counted until all remote sites are switched ([14](14-sicherheit-pqc.md)), test of the Windows page in week 1. **As of 1.0.9:** Windows 11 24H2/25H2 can be used as X25519MLKEM768 since 26.5.2026, but must be enabled by group policy (Ch. 14) | Test Week 1 | – |
| O-14 | EBICS at the savings bank: types of order, costs per direct debit; **organized Wolfgang Preier 2027** | Wolfgang Preier | 2027 |
| O-15 | Package service and interface; **organized Wolfgang Preier 2027** | Wolfgang Preier | 2027 |
| O-18 | Edge VM memory after measuring the real media size; **Later** (8.12.2026) | Measurement | Later |
| O-19 | ~~Return exception for packages~~ **Decided 6.12.2026:** Packages only for companies, but no right of withdrawal | – | Done |
| O-20 | ~~„200 km“: Luftlinie oder Straße~~ **clarified 6.12.2026:** approximately 200 km of road or 2.5 hours average journey time; delivery from 100 € net; local area 30 km or 30 minutes on request | – | Done |
| O-21 | Qualified time stamp **decided 8.12.2026: yes**, as with a cash register: Daily seal additionally with qualified eIDAS timestamp of a trust service provider (V-39) | – | Done |
| O-22 | ~~mPAY24 contract ~~~ **not applicable 16.12.2026** (O-108: Credit cards via Stripe) | – | Done |
| O-23 | ARGE Electrical equipment Distributive trades | WKO | V-05 |
| O-24 | **Open, deferred at Wolfgang’s request on 20 December 2026.** KMBHelp, PPC (02). Signed health check from ShopLab passed (HTTP 200). No test ticket created. Wait for explicit approval before testing creation, retry without duplication, retrieval, comment, status and webhook, closure and reconciliation under chapter 11. | Wolfgang | before stage 1 |
| O-25 | BMD: Import trigger? - Is it feedback machine? Bridge on the BMD server? | BMD, tax consultancy | V-01 |
| O-26 | ~~Own repository for the BuErf bridge~~ **Done at 6.12.2026:** Repository `PPCBuErf` created | – | Done |
| O-27 | **Legal review open.** The Commission has confirmed that the turnover is confirmed per year. The Commission has also taken a number of steps to ensure that the Commission's proposals are implemented in a way that is consistent with the objectives of the Single Act. | Wolfgang, V-09/V-28 | before first relevant offer |
| O-28 | ~~GISA-Auszug~~ **Decided 8.12.2026:** Extracts are in the Drive (ShopPlan/right/texts). Two free trades at the Pilgersdorf site: **Trade and agents** (GISA number 10457535) and **Automatic data processing and information technology services** (GISA number 10457719). Rental is not necessary (no rent, O-38). Disposal against flat rate stays with O-76 | – | Done |
| O-29 | ~~Domain~~ **Decided 8.12.2026:** `ppcshop.online`; sub-addresses as in the plan (`www.`, `konto.`, `medien.`, `pay.`, `mcp.`, `admin.`, `offen.` …) | – | Done |
| O-30 | ~~Accessibility admin~~ **Decided 8.12.2026:** `admin.ppcshop.online` from the **Local office network**. Remote access only via the office VPN directly to the office network (office infrastructure, not part of the shop). External accesses run via a **Internet transport network without connection to the admin network** | – | Done |
| O-31 | Signed MCP ordering interface for companies: **8.12.2026: Contents of the later app package** (Kap. 25) | Wolfgang Preier | later, with the app |
| O-32 | Unlocking the signage service **Decided 8.12.2026:** Clevis with Tang server in the admin network (two Tang servers, both rooms), passphrase manually as a relapse; no virtual TPM (Ch. 06) | Wolfgang Preier | Done |
| O-33 | Market price sources: terms of use and `robots.txt` per source; **Later** (8.12.2026) | Internally, if any. Attorney | Later |
| O-34 | Label printers **decided 6.12.2026: DYMO LabelWriter 5XL** at LAN at the entrance to the warehouse in Pilgersdorf, original Dymo labels (11354 removable); check the adhesion of the samples in week 10 | internal | Week 10 |
| O-35 | -Sitters **Decided 6.12.2026:** PC-Support 105 €/h, data deletion 105 € per data carrier, disposal from 10 kg 50 €, all net plus. VAT; open only the extinguishing standard (procedure) | internal | Week 13 |
| O-36 | ~~PDF/A level, embedded or separated e-invoice~~ **Decided 6.12.2026:** PDF/A-3b with embedded factur-X (CII) and ebInterface 6.1 | – | Done |
| O-37 | ~~Peppol access point ~~ **Decided 6.12.2026: ecosio** with API connection; open only offer, API description, test access | ecosio | V-14 |
| O-38 | Renting and leasing **Decided 6.12.2026:** Rent and leasing are not offered | – | Done |
| O-39 | OSS: Registration, reporting, source of tax rates | Tax advice | V-11 |
| O-40 | Acquisition of existing customers by CSV with dummy export per import (17.12.2026), number circles, open items, current contracts. **9.12.2026:** 6 digits and numerical payment reference set (Ch. 08); confirmation by tax advice open | Tax consultancy, internal | V-11 |
| O-41 | ♪ Code signing ♪ **decided 6.12.2026: DigiCert or GlobalSign** (OV certificate, key on tokens and keys on tokens) Cloud-HSM); Provider by offer | internal | V-16 |
| O-42 | no VPN, default 6.12.2026) | – | – |
| O-43 | CRA scope per own product, software, reference path and already distributed variant. Check inventory risk immediately, date proposed for documented initial classification. | Wolfgang, WKO, V-09 | Start immediately, target 31.12.2026 |
| O-44 | ~~Open source license~~~ **Decisive 6.12.2026: Apache 2.0 for code, CC0 for documentation, CRA page and legal notices**; License files created | – | Done |
| O-45 | No leasing of companies (no leasing, O-38) | – | – |
| O-46 | Not applicable according to CHANGELOG, the other website and not the shop concerned. Number's locked. | – | Not applicable |
| O-47 | ~~HSTS and security headers for `www` and `medien`~~ **completed 6.12.2026**: sedat 0.2.1 to 0.2.4. | – | Done |
| O-48 | **Order decided 16.12.2026** according to [53](53-vertriebsphasen.md). Supplemented 16.12.2026 evening: card, klarna and PayPal via Stripe; private also bank transfer and SEPA. | Wolfgang Preier | Done |
| O-49 | Resignation after payment of the card without consent to transfer **Done 1.0.5:** Refund then via the original provider; each plugin can refund ([42](42-geschaeftsregeln-ablaeufe.md)); formulation of the agreement R-41 remains in the review | Legal examination | V-09 |
| O-50 | ~~Technology of the customer app~~~ **decided 6.12.2026: SwiftUI and Jetpack Comose**, connected via API or API. MCP and thus replaceable | – | Done |
| O-51 | ~~Windows and Mac~~ **decided 6.12.2026: installable web app** | – | Done |
| O-52 | ~Apple rules~~ **Decided 6.12.2026:** App regular in both stores; no order without an account, otherwise everything can be used; only complete subscriptions and hosting on the web. **8.12.2026: Contents of the later app package** | Apple (V-17 test) | later, with the app |
| O-53 | ~~Draw functions native or PWA~~ **new decision 7.12.2026: simple website in the browser**; Mobile app later (the decision of 6.12. for the native app is repealed) | – | Done |
| O-54 | GPS and time recording for employees: **8.12.2026: there are already employees.** Company agreement or written consent of each employee (§ 96a ArbVG, § 10 AVRAG) and information according to Art. 13 GDPR **before** the first use of the delivery page with location | Wolfgang Preier, Legal Examination | before stage 3 |
| O-55 | Route planner **Decided 6.12.2026: Valhalla** as own internal service, OSM data Central Europe local, interface `RoutePlanner` ([28](28-eingang-sedat-cluster.md)) | internal | Week 17 |
| O-56 | Package shipment: own label of the parcel service and dangerous label (lithium batteries) next to the QR label | Package Service, WKO | V-06 |
| O-57 | ~~Mac for the iOS simulator~~ **decided 6.12.2026: Mac mini**; **8.12.2026: Contents of the later app package** | Wolfgang Preier | later, with the app |
| O-58 | PostgreSQL does not fail **new 1.0.5:** Assumption is not applicable; failure model with synchronous standby node, write stop and manual change ([40](40-ausfallmodell-integritaet.md)); see location O-81 | – | replaced |
| O-59 | ~~Repository for the overall test~~ **Done at 6.12.2026:** Repository `ShopTest` created | – | Done |
| O-60 | ~~Eingang~~ **Decided 6.12.2026:** sedat becomes central entrance; Wolfgang expands sedat to secure n:m IP frontend proxy ([28](28-eingang-sedat-cluster.md)) | – | Done |
| O-61 | ~~sedat-extension to n:m-proxy~~ **Done at 8.12.2026:** tested at the time 0.2.10, current reference level 0.3.1, 220 tests green; S-01 to S-06 implemented, deviations and rules for the PPC configuration in chapter 28; rest see O-86 | Wolfgang Preier | Done |
| O-62 | ~~Hosting as a service~~ **clarified 6.12.2026:** stays in the shop; calculation **Later** | Wolfgang Preier | Later |
| O-63 | ~~Externe VM~~ **Decided 8.12.2026:** available, PPC has its own external server; status page and samples run there | – | Done |
| O-64 | Recharge new sources of law **Done at 8.12.2026:** Corrections (NISG 2026: 20013065, GütbefG 1995: 10007643), texts downloaded by Wolfgang (Drive ShopPlan/recht/texts) | Wolfgang Preier (script) | Done |
| O-65 | AI-VM: the AI remains local, with or without GPU; **Later** (8.12.2026) | internal | Later |
| O-66 | Comparisons: **not in the first version, prepared for the next version** (8.12.2026, 22:31); data from the start in the catalogue, design of the display still voting | Wolfgang Preier | Next version |
| O-67 | Vouchers: Multipurpose or One-purpose voucher, booking and VAT | Tax advice | V-01 |
| O-68 | ~~Devices with delivery on site~~ **clarified 6.12.2026:** only in the delivery area, outside by offer | – | Done |
| O-69 | WhatsApp Business Platform: **Comes later** (8.12.2026); until then account confirmation via admin, AI call or UID | internal, legal review | Later |
| O-70 | List of installations: price (proposal 19 € net per month and company), duration; **Later** (8.12.2026) | Wolfgang Preier | Later |
| O-71 | Seal of the quarterly report: own seal or additional qualified eIDAS seal; **Later** (8.12.2026) | Wolfgang Preier | Later |
| O-72 | - I'm not gonna be able to do that. **Decided 7.12.2026:** The standard is valid for running customers (up to 50 €/h on the simple journey time over the border, each quarter hour, including equipment); **Customers with acceptance contract pay no delivery costs**, no matter what effort | – | Done |
| O-73 | Lack of legal sources: NISG 2026 and GütbefG **downloaded 8.12.2026** (see O-64); only the exact word test V-09 remains open | internal, legal review | V-09 |
| O-74 | Purchase of distributors abroad: storage media remuneration (austro mechana) and manufacturer obligations under the EAG-VO, battery and packaging regulations (EDM) | WKO, tax consultancy | V-24, level 1 |
| O-75 | Cash register obligation: confirm that online payments, bank transfer and direct debit are not cash transactions and are not collected on site | Tax advice | V-01 |
| O-76 | Disposal against flat rate: obligations under AWG (waste collector, records, permission), delimitation to free dealer withdrawal under EAG-VO | WKO | Stage 1 |
| O-77 | Date of the month release **Decided 8.12.2026:** first Tuesday of the month, 20:00 o'clock | – | Done |
| O-78 | Release the deletion rules **Decided 7.12.2026:** Rules from [39](39-datenklassen-loeschung.md) shall apply: | – | Done |
| O-79 | Journal writing **Decided 7.12.2026:** Protected PostgreSQL function `journal.buchen()` in the same transaction; Outbox is deleted (replaced E-01 A) | – | Done |
| O-80 | ~~Redis to start ~~ **Decided 7.12.2026:** No redis; meetings, baskets, tokens, lock-ups in PostgreSQL | – | Done |
| O-81 | ~~Fault domains~~ **Decided 8.12.2026:** D2 = standby node on a **other Proxmox clusters in another room**, connected via a double, fail-safe 100-Gbit/s-LWL line; D3 = Administration domain **outside** | – | Done |
| O-82 | ~Admin security ~~ **Decided 7.12.2026:** four stages; **8.12.2026: Hardware keys are procured** | Wolfgang Preier | Week 3 |
| O-83 | -Sitters **Decided 8.12.2026:** Internal hourly rate **75 €** (will change), km rate **0,35 €** (electrical vehicles); minimum gross margin per order **5 %** net turnover according to all benefits | Wolfgang Preier | Done |
| O-84 | ~~CSV~~ **Decided 8.12.2026:** CSV is not accepted tested; the logged in customer loads a CSV file **even on the website in its shopping cart** up. No CSV by mail. What lands in the shopping cart, the customer sees and checks before ordering | – | Done |
| O-85 | Home or finished equipment **Decided 8.12.2026:** PPC is **Manufacturers with all obligations and rights**; all known and future EU regulations will be incorporated, even where exceptions apply to small businesses (CRA, GPSR, PHG, CE, RED, EAG, batteries, ecodesign, REACH, EUDR, DSA, DMA, Data Act and others): [44](44-herstellerpflichten-konformitaet.md); PPWR complete with all processes: [45](45-ppwr-verpackung.md); Supply chain and safety evidence: [46](46-lieferkette-sicherheitsnachweise.md) | – | Done |
| O-86 | ~~sedat with several active nodes~~ **Decided 8.12.2026:** an active sedat node plus failover (ready-to-use in the other room, VRRP); more if needed later. **S-07 is not currently being implemented**Because it would require a global load balancer. Rate limits per account counts ppc-core in PostgreSQL | – | Done |
| O-87 | ~~Transition to EBICS and package interface~~ **Decided 8.12.2026:** for EBICS and parcel service **Stub**, a **virtual bank** (EBICS receiver) and a **virtual package service**which react like real; is tested against these ([31](31-schnittstellentests-risiko.md)). The file path via George and the package portal remains provided as a transition until 2027 (proposal from 1.0.9) | – | Done |
| O-88 | The simulators' storage **decided 8.12.2026: Repository ShopTest** (Rust workspace) `sim/`, [31](31-schnittstellentests-risiko.md)) | – | Done |
| O-89 | ~~„DCA“~~ **clarified 8.12.2026, 19:43: was meant the AI Act.** AI Regulation in full in [44](44-herstellerpflichten-konformitaet.md)Section 8 (1.0.11) | – | Done |
| O-90 | **New 1.0.10: Deposit for reusable crates** for running customers (proposal 10 € per box, corporate customers with contract without deposit) ([45](45-ppwr-verpackung.md), P-03) | Wolfgang Preier | Stage 3 |
| O-91 | Time limits of the processes **Decided 9.12.2026, 01:04:** Session active, maximum 12 hours; cash level 30 min; stripe 30 min; online order 24 h; prepayment 3 working days; PPC release 2 working days; return 30 working days (maximum 7 weeks); delivery 2 attempts ([47](47-ablaeufe-rueckfaelle.md)) | – | Done |
| O-92 | ==References====External links== Release~~ **Decided 9.12.2026:** yes; customers with **Immediate acceptance** (Immediate automatic acceptance on account or SEPA collection after confirmation of GTC, ARA note, electronic delivery) ([47](47-ablaeufe-rueckfaelle.md), A-06) | – | Done |
| O-93 | ~~Price protection during clearance~~ **Decided 9.12.2026:** Price is fixed with the order button and does not change until release ([47](47-ablaeufe-rueckfaelle.md), A-07) | – | Done |
| O-94 | ~~Article temporarily not available~~~ **Decided 9.12.2026, 13:33:** Yes; page "Open points" with ticket for all admin decisions, stock rules per item, supplier categories and automatic replacement choice ([48](48-admin-aufgaben-lager-lieferanten.md)) | – | Done |
| O-95 | ~~hour rate in NLnet applications~~~ **decided 9.12.2026: 75 €/h** ([referred to as](../foerderung/README.md)) | – | Done |
| O-96 | Applicants per funding programme **Decided 9.12.2026:** The two companies belong to Wolfgang Preier. Proposal: NLnet via the individual company (there is and is running PPCShop); FFG via the company that is eligible according to the initial interview and bears development and costs ([Checklist](../foerderung/checkliste-einreichung.md)) | – | Done |
| O-97 | Order of applications **Decided 9.12.2026:** NLnet A, B, C to 3.1.2027, then FFG; **replaced by O-103** | – | Done |
| O-98 | Recognize the end of the session **Decided 9.12.2026, 02:17:** Farewell signal when leaving the page and no follow-up request within 2 min → end; without signal end after **1 h** without life signs; maximum 12 h ([47](47-ablaeufe-rueckfaelle.md), A-03) | – | Done |
| O-99 | ~~Calculation with the supplier that the selection rule would choose with categories~~ **decided 9.12.2026, 14:04: accepted** ([48](48-admin-aufgaben-lager-lieferanten.md)) | – | Done |
| O-100 | ~~Customer does not choose within 14 days: line remains cancelled, repayment (company on request credit)~~~ **decided 9.12.2026, 14:04: accepted** ([48](48-admin-aufgaben-lager-lieferanten.md)) | – | Done |
| O-101 | ~~no automatic reorder at minimum stock to start, later on turn on each item~~ **decided 9.12.2026, 14:04: accepted** ([48](48-admin-aufgaben-lager-lieferanten.md)) | – | Done |
| O-102 | Offer seal services themselves **Decided 9.12.2026, 23:31:** There is no free, secure open source service, builds and operates PPC itself ("PPC seal", [49](49-siegeldienste-vertraege.md) Section 6); contributions W-1 to W-6 | – | Done |
| O-103 | Support after NLnet has been abolished **Decided 10.12.2026, 01:26:** only FLOSS/fund (`funding.json`), otherwise own financing; NLnet lapsed due to AI policy ([foerderung/foerderlandschaft.md](../foerderung/foerderlandschaft.md)) | – | Done |
| O-104 | ~~CRADiPa as own service or library~~~ **Decided 10.12.2026, 01:50 (Wolfgang Preier):** ([50])](50-cradipa-anbindung.md)) | – | Done |
| O-105 | ~~Ablage des Vertrags PPCShop ↔ CRADiPa~~ **Decided 10.12.2026, 01:50 (Wolfgang Preier):** PPCShop `docs/schnittstellen/cradipa.md`"CRADiPa refers to this | – | Done |
| O-106 | Part of Chapters 44 to 46 to CRADiPa **Decided 10.12.2026, 01:50 (Wolfgang Preier):** yes, as in [50](50-cradipa-anbindung.md) Section 2 | – | Done |
| O-107 | Which Klarna variants (immediately, 30 days, installments) and whether PayPal releases Stripe for PPC in Austria? The purchase of a mortgage was previously excluded; PPC does not bear credit risk at Klarna ([53](53-vertriebsphasen.md)) | Wolfgang Preier, V-02 | before phase 3 |
| O-108 | ~~Credit cards in phase 2 via mPAY24 or Stripe~~ **decided 16.12.2026, 17:40 (Wolfgang Preier): also company cards about Stripe**, a card provider for all phases, no mPAY24 | – | Done |
| O-109 | Review Journal-Lock only after AP-10 load measurement. Until then, a necklace. | Wolfgang | before changing the writing path |
| O-110 | SEPA company procedures B2B, CORE or both. Check the contract and bank confirmation. No activation without a decision. | Wolfgang, Bank | before phase 2 |
| O-111 | Feed aging and blocking according to supplier. Proposal Chapter 56. | Wolfgang | before AP-9 |
| O-112 | Additional model review, OpenAPI generation, short pre-check and release or discard X-12 to X-15 individually. | Wolfgang | Before introduction |
| O-113 | Over €1,000 repayment on original source continues to be level 4. Exception level 3 only as a proposal. | Wolfgang | before AP-6 |
| O-114 | Just passkeys for customers in phase 1? Until the amendment, Chapter 20 shall apply. | Wolfgang | before AP-16 |
| O-115 | **CRA reporting ready.** Decision Wolfgang Preier of 17.12.2026 replaces the postponement of 16.12.2026. No evidence of a single report or a passing technical sample. O-43 and SD-06 separately. | Wolfgang Preier | Done |

Not applicable compared to 0.4.1: O-10 (hosting at Malama, the data center itself provides PPC), O-11, O-16, O-17 (barcode detection, now embedded library).

Co-author: OpenAI Codex
