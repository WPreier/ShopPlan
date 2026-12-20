> English machine translation for review · Co-author OpenAI Codex · [German source](../../review/shopplan-review.md)

# Review of the shop plan PPCShop

| | |
|---|---|
| **Document** | Review of the shop plan (Repository) `ShopPlan`) |
| **Version** | **0.0.4** |
| **Status** | 5. December 2026 |
| **Assessed plan version** | 0.4.1 of 5.12.2026 (Commit `5d70054`) |
| **Created by** | Claude (Opus 5.5) on behalf of Wolfgang Preier |
| **Status** | Decisions registered; comparison with European shop systems supplemented (for discussion) |

## Amendment protocol

Version scheme: `Major.Minor.Patch`. Each change increases the patch number by one and is entered here with content, person and date. Every change after 0.0.1 will be discussed in advance with Wolfgang Preier.

| Version | Date | Wer | Was |
|---|---|---|---|
| 0.0.1 | 05.12.2026 | Claude (Opus 5.5), commissioned by Wolfgang Preier | First version: examination of completeness, open architectural decisions, technical risks, integration of sedat, seda, M-Con, CurdCMS and tannbru, further ideas, proposal for next steps |
| 0.0.2 | 05.12.2026 | Claude (Opus 5.5), commissioned by Wolfgang Preier (share in the project thread, selection "Plan 0.5.0 + Review 0.0.2) | New Section 10: Wolfgang Preier's decisions on E-01 to E-14 and other requirements (as at 18:23 and 22:11), answers to the information gaps, reference to implementation in Plan 0.5.0. Content unchanged in sections 1 to 9 (as of 0.0.1). |
| 0.0.3 | 06.12.2026 | Claude (Opus 5.5), commissioned by Wolfgang Preier (Commissioned by the project chat, 6.12.2026, 01:22) | Removed all references to the tax advisory with name and the subsequently named helpdesk project; replaced by "tax consulting" or "external ticket system" respectively. Section 10.3: O-27 clarified (up to 100,000 € turnover per year, reply by Wolfgang Preier on 6.12.2026). Otherwise unchanged in content. |
| 0.0.4 | 06.12.2026 | Claude (Opus 5.5), commissioned by Wolfgang Preier (order in thread, 6.12.2026, 01:37 h) | New Section 11: Comparison of the plan with the shop systems used in Europe (functions and processes), list of possible gaps SV-01 to SV-24 with recommendation. Section 10.2 is supplemented by the requirements of 6.12.2026 (no VPN, customer app, seda unchanged, payment methods, refund only to the account). |

---

## 1. Highlights

The plan is for a version 0.4 **unusually thorough**: Right, Journal, BMD handover, cryptography and tests are more elaborate than most shop projects that actually go into operation. The basic direction (statically over seda, dynamics only over bridges, PostgreSQL as the only truth, unchangeable journal) is conclusive and fits your own projects.

Before the start of week 1 some things should be clarified:

1. **The lack of technical data**, especially the volume structure (articles, orders, visitors), the company size and details of the software subscriptions and hosting (section 3.2).
2. **Subscriptions and hosting have no concept of their own.** Recurring invoices, SEPA mandates, termination and provision are missing in the data model and in the schedule (L-01). A tax gap is added: e-services to private customers in EU countries can be covered by the one-stop shop (L-16).
3. **Five architectural decisions should be made before week 1 and two.** The most urgent thing is how ppc-core and ppc-ledger work together in *an* order. The plan promises a joint transaction over two services that do not exist (E-01).
4. **Two assumptions about own projects are not correct:**
   - The shop templates cannot be "these same as in CurdCMS: CurdCMS plans Scriban, the shop askama (E-03).
   - The delivery PWA cannot use an unexportable WebCrypto key as a TLS client certificate, and sedat does not check client certificates (E-06) today.
5. **The own projects are different:**
   - sedat: PQC is ready on a branch, but not yet in `main`.
   - seda: For 0.3, there is much more than just charging when needed.
   - M-Con: can already attach PDF to it.
   - CurdCMS: is still pure planning and therefore must not be on the critical path.
6. **The schedule of 12 module weeks is very ambitious.** I recommend a clear cut for Start 1 and an early internal "Start 0" (order processing, journal, invoice, BuErf without public shop).

Traffic light per area:

| Sector | Evaluation | Short statement |
|---|---|---|
| Business rules Customer, tax, delivery | 🟢 gut | clear rule table; OSS missing for subscriptions |
| Law and mandatory information | 🟢 gut | very complete; original texts not yet matched |
| Journal and regularity | 🟢 gut | strong; write between services open (E-01) |
| BMD handover | 🟢 gut | clean; hangs on the tax advice (V-01) |
| Architecture Rand (sedat, seda, Bridges) | Medium | Gaps between plan and actual status of sedat and seda |
| Product range Subscriptions and Hosting | 🔴 fehlt | no concept, no module |
| B2B functions (company accounts, offers, reminders) | Medium | only indicated |
| Design, navigation, SEO, marketing | 🔴 fehlt | no chapter |
| Operation and costs | Medium | Technology good, figures (costs, RTO, staff) missing |
| Schedule | Medium | Good results, module weeks very scarce |

---

## 2. Basis and procedure

**Read:**
- all 19 chapters in `docs/`
- `README.md` and `CHANGELOG.md`
- the legal register (`recht/README.md`, `quellen.tsv`)
- the BuErf specification and the design of the BuErf bridge
- the test concept with scenario catalog

**Verified repositories (as at 5.12.2026):**

| Repository | Status | Note |
|---|---|---|
| WPreier/ShopPlan | `5d70054`, version 0.4.1 | Subject matter of the review |
| WPreier/PPCShop | only README and LICENSE | No code yet |
| WPreier/sedat | `main` 0.1.43 (`0c09675`, 22.11.); Branch `cursor/pqc-and-dns01-guides` 0.1.47 (`1170133`, 5.12.) | PQC implemented on the branch |
| WPreier/seda | 0.2.3., configuration schema 2 (`64ae78d`, 22.11.) | |
| WPreier/M-Con | 0.1.5 (`2b1f1aa`, 25.11.) | |
| WPreier/CurdCMS | `f46393b`, 4.12., planning phase | private, read |
| WPreier/Tannbru | 0.1.0.3 (`202917c`, 3.12.) | Successor of ppc-contact |

**Identification:**
- **[audited]**: check the code or documentation of the respective repository.
- **[Adoption]**: derived from name or plan, not confirmed in code.
- **[to be checked]**: legal or technical statement that I have not compared against a primary source.

Legal comments in this review are information for clarification with WKO, tax advice or lawyer and no legal advice.

Numbering in this document:

| Prefix | Meaning |
|---|---|
| I | missing information that PPC must provide |
| L | Gaps in the plan (theme without concept) |
| K | Opposition or disagreement |
| E | open architecture decision |
| T | Technical risk or acceptance to be verified |
| P | own project |
| N | Idea or enlargement |

---

## 3. Completeness of the information

### 3.1 What is well covered

- **Customer, tax and delivery rules** as a decision table (Chapter 01). This includes the justification why EU companies do not pick up and do not go abroad.
- **Journal:** Field list, event types, five levels of protection and an honest description of the boundaries (superuser).
- **Mandatory information per product** with data source and publication lock in missing fields.
- **Payment:**
  - Cost comparison and adapter principle
  - only discounts per payment type, no surcharges
  - Status query with the provider instead of trusting in the webhook
- **BuErf:** Package structure, column proposal, test import as acceptance criterion.
- **Test concept:**
  - 10 levels
  - Test clock as part of the architecture
  - Test doubles for all partners
  - `ppc-verify` after each test run
- **Lead points** with partners who start immediately and run parallel.

### 3.2 Missing information that PPC must provide

| Nr. | Information | What it is needed for | How long until |
|---|---|---|---|
| I-01 | **Quantity scale:**<br>• Number of active articles and articles in the feeds<br>• Orders per day (today and destination)<br>• Visitors per day<br>• Share of company/private<br>• average shopping cart | Size of seda budget and VMs, load test (the "200 simultaneous visitors" are currently set, not derived), payment mix, question about seda-Lazy at all (E-13) | Week 1 |
| I-02 | **Company data:**<br>• Legal form<br>• Number of employees and turnover (smallest enterprises yes/no)<br>• Professional qualifications | Exception in the Accessibility Act, Facilitation of packaging (O-04), Legal Notice | before V-05 |
| I-03 | **People and roles:**<br>• who works in the admin app<br>• who is responsible for<br>• Representation<br>• Accessibility in case of disturbances | Rights and four-eye rules in the Admin app, Operations manual, standby | week 7 |
| I-04 | **Stock data:**<br>• existing customers<br>• Personal accounts for tax consultancy<br>• current accounting numbers<br>• outstanding items<br>• existing subscriptions and hosting contracts | Data transfer, number circles without collision, coordination with tax consulting | week 6 |
| I-05 | **Software subscriptions and hosting in detail:**<br>• Products, terms and periods of notice<br>• Settlement rhythm, price adjustment<br>• Provision (manual or automatic)<br>• License key<br>• Role of Malama (reselling or brokering, O-10) | Full subscription module (L-01), tax (L-16), rules of resignation (L-02) | week 3 |
| I-06 | **Appearance and addresses:**<br>• Logo, colours, fonts<br>• Domain of the shop<br>• Sender addresses<br>• Relationship to the existing PPC website (PPCWeb) | Templates, certificates, SPF/DKIM/DMARC, navigation between website and shop | week 4 |
| I-07 | **Budget framework** for running costs: data center, object storage, hardware token, legal review, payment fees, optional qualified time stamp | Selections for O-09, O-21, E-05 and E-12 | before V-08 |
| I-08 | **Own camp:** Are there stock or just procurement on order? Storeplaces? | Incoming goods, inventory, inventory valuation (L-04) | week 3 |
| I-09 | **Bank:** Institute, EBICS contract possible? | V-04, O-14 | immediately |
| I-10 | **Services prices:**<br>• setup, on-site service, hourly rates<br>• Access outside the free zone | Calculation (+ setup) in Chapter 07, offers | week 3 |
| I-11 | **Legal texts:** Are there any terms and conditions, data protection declaration, imprint already? Who rewrites it? V-09 only provides for the test. | Start 1 | before V-09 |
| I-12 | **First distributors:** which two feeds first (week 3), which formats | Week 3 | week 3 |

### 3.3 Gaps in the plan

| Nr. | Subject | What's missing | Importance |
|---|---|---|---|
| L-01 | **Subscription and hosting management** | Contract object with term, extension and termination; recurring invoices; SEPA direct debit mandates (mollie); price adjustment; default and lock; provision and shutdown. There is no scheme (`vertrag`/`abo`), no event types (e.g. B. ABO_BEGONNEN, ABO_BEGONNGERT, ABO_BEGONNGERT) and no module week. Week 10 calls "Abos" only as a keyword. | High |
| L-02 | **Resignation to services and digital content** | For software and hosting, rules other than those applicable to goods apply: Start before expiry of the period only on express request to check pro rata remuneration, lapse in digital content (§§ 10, 16, 18 FAGG). Cash register and mandatory information must be provided. | High |
| L-03 | **Refunding and credit risk** | (B2B according to § 456 UGB, B2C according to § 1000 ABGB) [to be examined]. Criteria for the "clearance for invoice purchase", credit limit per company, optional credit quality information. | Medium |
| L-04 | **Storage and inventory** | Incoming goods is scheduled. There are no warehouses, annual inventory (§§ 191 f. UGB) and inventory valuation as at the reference date for tax consultancy. This can be easily derived from the journal per unit, but it must be described. | Medium |
| L-05 | **Complaints with supplier (RMA)** | Return of defective units to the distributor, its credit or exchange, serial number exchange. There are missing event types such as RUECKSENDUNG_DELIVERY AND DELIVERY GOODS. This directly affects the "Achievements per Unit". | Medium |
| L-06 | **Offer process and configuration** | OFFER_RECOMES exists. There is no validity, acceptance online, conversion to an order, deposit and configuration rules for servers (suitable components). | Medium |
| L-07 | **Company accounts with multiple users** | multiple persons per company, roles (order, share, view only), customer's order number on the invoice, cost points, delivery addresses per location | Medium |
| L-08 | **Design and operation** | No chapter on page structure, navigation, filtering, comparison, mobile display, accessibility target (e.g. B. WCAG 2.2 AA) and Wireframes. Filters over static pages are a separate decision (E-09). | High |
| L-09 | **Findability** | `sitemap.xml`, structured data (schema.org product/offer), canonical URLs, URL schema, redirects to products that are listed | Medium |
| L-10 | **Marketing** | Newsletter (Consent according to § 174 TKG 2021 [to be checked]), promotional codes and vouchers, customer reviews (obligation to indicate whether and how reviews are checked [to be checked]) | Low to medium |
| L-11 | **Data protection documentation** | List of processing activities, examination of data protection impact assessment, list of processors, specific deletion periods per data type, storage of IP addresses in sedat logs | Medium |
| L-12 | **Operating indicators** | Targets for restart time and data loss as numbers, maintenance windows, status page, behavior in case of failure of the Proxmox host, log storage, who operates the mail server and the DNS | Medium |
| L-13 | **Cost overview** | one-off and running costs (VMs, storage, tokens, timestamps, legal review, packaging license, payment fees) | Medium |
| L-14 | **Types of evidence** | Correction of invoices, down payment and final invoice (server projects), partial delivery with partial invoice, invoice layout. The technique of PDF/A production is not specified (E-08). | Medium |
| L-15 | **Disorders in delivery** | Residency, partial delivery, distributor does not deliver, cancellation by PPC with refund, information to the customer | Medium |
| L-16 | **Value added tax on electronic services** | Software subscriptions and hosting **Private customers in other EU countries** are electronically supplied services. From €10,000 EU-wide sales (remote sales and electronic services combined) the tax of the customer country applies to be processed via the one-stop shop (OSS) [to be checked with the tax advice]. The rule table in Chapter 01 only knows 20% AT for private customers. At least, register the country of residence and monitor the threshold, otherwise subscriptions only to customers in AT. | High |
| L-17 | **Chargebacks** | Handling of card and SEPA direct debit returns: deadline, proofs, journal event, settlement | Medium |
| L-18 | **Labels and printing** | Serial number and package labels, delivery note printing at collection, printer on the admin app | Low |

### 3.4 Contradictions and inconsistencies in the repository

| Nr. | Reference | Findings | Proposal |
|---|---|---|---|
| K-01 | `README.md`, `docs/00` | call "Version 0.4 `CHANGELOG.md` leads 0.4.1 | Draw headers to 0.4.1 (only after release) |
| K-02 | `recht/README.md`, last section | refers to "Phase P0-" which has not been available since 0.4 | ==References== week 1 |
| K-03 | `docs/02`, `04`, `11`, README | call ppc-contact from PPCWeb. tannbru is according to its own README the independent successor of this pattern [tested]. | Enter tannbru as contact bridge |
| K-04 | `docs/03` | "Catalogue pages generate ppc-sitegen from **Same templates**“ wie CurdCMS. CurdCMS plans Scriban (C#, runtime), ppc-sitegen askama (Rust, translated during construction). The same files cannot be both. | Decision E-03 |
| K-05 | `docs/02` ADR-10, `docs/13` | "Same stack as CurdCMS: WPF. CurdCMS has not established WPF since ADR-003 (1.12.2026) and plans to use four variants in parallel (WPF, Electron, Tauri, Browser) [tested]. | ADR-10 to justify itself (E-04) |
| K-06 | `docs/02`, `docs/11` | "M-Con: PDF attachments are added. M-Con 0.5.5. already adopts annexes `POST /v1/messages` (Base64, with limits) [tested]. | only templates remain open, see P-03 |
| K-07 | `docs/09`, `docs/14` | The delivery PWA should identify itself with a client certificate at sedat, the key as an unexportable WebCrypto key. Browsers cannot use WebCrypto keys for TLS client authentication. sedat builds its TLS configuration today with `with_no_client_auth()` [audited]. | Decision E-06 |
| K-08 | `docs/14` Hardening point 5 | „Header zentral in sedat: CSP, HSTS …“. sedat setzt heute keine solchen Antwort-Header [geprüft, keine Fundstelle im Code]. | sedat expand or set header in seda and the bridges (P-01) |
| K-09 | `docs/02`, `docs/14` | "sedat is adapted from PPC to PQC | already done on Branch `cursor/pqc-and-dns01-guides` (0.1.47), not yet in `main` [audited] |
| K-10 | `docs/04` Cashier point 5 | ‘Orders generated in **a transaction** ... Journal Event SALE over ppc-ledger. ppc-ledger is its own service with its own database role. There is no joint transaction of two services without an additional mechanism. | Decision E-01 |
| K-11 | Legal register | "From 1.10.2026" is the "Revokement button". To my knowledge, the Directive (EU) 2023/2673 requires the application from 19.6.2026. 1.10.2026 should be the Austrian entry into force [to be examined]. | Confirm in comparison V-09 |

---

## 4. Open architectural decisions

Each decision contains the question, the options, my recommendation and the latest date. The recommendations are proposals for discussion.

### E-01 How do events from ppc-core come into the journal? (week 2, 2012) **urgent**)

**Question:** An order creates order, receipt number and journal event. But only ppc-ledger can write. How do both sides stay the same, even in the event of a crash between two steps?

| Option | Description | Evaluation |
|---|---|---|
| A: Outbox | ppc-core writes in **of** Transaction an event request in `journal_antrag`. ppc-ledger takes over, forgives `seq`, calculates the hash and acknowledges. ppc-core waits synchronously for receipt (Millise customers) before the customer sees the confirmation. | robust, right separation remains, proven pattern |
| B: Protected database function | A function `journal.anhaengen()` with `SECURITY DEFINER` belongs to the role of the journal. ppc-core calls it in its transaction, hash and `seq` are created in the database. | real joint transaction, but hash logic and canonical JSON (RFC 8785) in PL/pgSQL; ppc-ledger would only be Siegler |
| C: ppc-ledger as library in ppc-core | | Cancels the right separation, not recommended |

**Recommendation:** Option A. The receipt number is created in the transaction of ppc-core, the order in the journal assigns ppc-ledger. `ppc-verify` additionally verify that each application is in the journal exactly once. The section in `docs/04` and `docs/06` adapt accordingly.

### E-02 How many programmes on the margins? (week 1)

**Question:** The plan includes individual binaries on Edge-VM: ppc-account, ppc-shop, ppc-payhook, ppc-support, ppc-mcp, ppc-pubd and tannbru. For one person, these are many services, units, certificates and updates.

**Options:**
- (a) as planned, each bridge a binary
- (b) a binary `ppc-edge` with separate modules and each module its own listener and system user via start parameters
- (c) a single binary for everything

**Recommendation:** (b). A common code for exam, rate limit, ALTCHA, session and mTLS to ppc-core, but separate processes for ppc-payhook and ppc-mcp because their attack surface is different.

### E-03 Templates: Work division CurdCMS, ppc-sitegen and Bridges (before week 4)

**Question:** Who creates which HTML pages, in which template language?

| Option | Description |
|---|---|
| A: Layout contract | CurdCMS (or Git until then) provides content pages and a **Frame layout** (Head, foot, navigation, CSS) as HTML with defined placeholders. ppc-sitegen and the bridges fill the placeholders with askama. Template languages remain separate. |
| B: Common maturity language | z. B. Liquid (Scriban can be liquid, Rust has a liquid-crate) or Jinja-like (minijinja). Same files in both worlds, but no more testing when building. |
| C: everything in askama | CurdCMS only edits content (Markdown/HTML sections), no templates for the shop |

**Recommendation:** A, with a small versioned contract (placeholder names, mandatory blocks). This also fits the template/content contract v1.5 in CurdCMS. For Start 1, right and content pages are from Markdown in Git (P-04).

### E-04 Technique of admin application (week 7)

**Question:** Will WPF remain, even though the justification "how CurdCMS" no longer wears (K-05)?

**Reasons for WPF:**
- ML-DSA signature per action with .NET 10
- Key in TPM
- Windows Hello

**Reasons for a web admin behind WireGuard:**
- a web stack with shop and PWA
- No MSIX distribution route
- also runs on the tablet

Browsers can't sign ML-DSA today.

**Recommendation:** WPF and the decision is based on the signature requirement instead of CurdCMS. Build the Admin API so that a web client is possible later.

### E-05 Where are the signature keys? (weeks 1 to 2)

**Question:** "Signing service or hardware token is open. Cost-effective hardware tokens with ML-DSA are currently rare [to be tested].

**Options:**
- (a) HSM and Token with ML-DSA
- (b) own signing service on a separate VM, key sealed by TPM; root CA offline
- (c) Ed25519 in Token, ML-DSA in Signing Service

**Recommendation:** (b) check for start, (a) when suitable tokens are available. It is important that the keys are not on the data VM. All three options meet this.

### E-06 How does a delivery device show up? (before week 8; effects sedat)

**Question:** Client certificate in the browser or signature at application level?

| Option | Description | Evaluation |
|---|---|---|
| A: mTLS | Certificate installed in the operating system, sedat checks it | sedat needs client auth (new); installation and renewal on Android and iOS cumbersome; device lock via locklist |
| B: Passkey plus device key | Registration with passkey. An unexportable WebCrypto key (ECDSA P-256) signs each confirmation, similar to DPop. The public key is released when you set up the Admin app and is lockable there. | in the browser completely feasible, no sedat change, signature per confirmation is even more proof |

**Recommendation:** B. The plan in `docs/09` and `docs/14` anpassen.

### E-07 Registration for the MCP (before week 12)

**Question:** OAuth 2.1 according to MCP specification means: own authorization server with PKCE, client registration, tokens and revocation. This is a small module of its own.

**Recommendation:** To start, only the anonymous MCP tools (search, details, comparison, delivery area). The registered tools will be available after start 2. This saves significantly in week 12.

### E-08 Production of PDF/A (before week 2)

**Question:** What are invoices, delivery notes, confirmations and credit notes as PDF/A?

**Options:**
- (a) Type as Rust library: Templates as text, PDF/A output [to be checked for the specific version]
- (b) a low-level PDF-Crate
- (c) Browser engine (Chromium): great dependence, not recommended

**Recommendation:** (a). PDF/A-3 also opens ZUGFeRD/Factur-X (N-03).

### E-09 Filter and search on static pages (week 4)

**Question:** How does a customer filter for RAM, screen size or price?

**Options:**
- (a) server-side via `/api/suche` with PostgreSQL
- (b) pre-calculated filter pages (number explodes)
- (c) small JSON index per category, filtered in the browser with JavaScript; without JavaScript remains (a)

**Recommendation:** (c) with (a) as relapse. This fits the static approach and keeps the load from ppc-core.

### E-10 subscription bill (before week 10, better before week 3)

**Question:** ==References====External links==*Official website Use Mollie Subscriptions?

**Recommendation:** Even in ppc-core. Account number, journal and BuErf must come from their own system anyway. Mollie only for entry by SEPA direct debit with mandate. Create data model in week 3 (L-01).

### E-11 tickets in your own helpdesk product? (before week 11, O-24)

The principle question is because it decides whether ppc-support will become its own module. There is a helpdesk project in the repository inventory. Whether it is the sold IT Helpdesk product is a [acceptance]. **Recommendation:** Before week 11. Keep ppc-support narrow (ticket, link, mail).

### E-12 hosting topology (with V-08)

**Question:** Are the three VMs running on a Proxmox host or in a cluster? What happens if the host fails? Where does Staging stand? Which WORLD memory (O-09)?

**Recommendation:** A host is sufficient to start when the targets for restart are set in writing and the recovery is tested (L-12).

### E-13 Does Start 1 need seda in Lazy mode at all? (after I-01)

With a few thousand product pages, the pages also fit completely into the memory. Images can run via their own root. **Recommendation:** The set-up decides. If the need is small, the loading will migrate from the critical path if required (see P-02).

### E-14 Structure of the Repository PPCShop (week 1)

**Recommendation:**
- a cargo workspace in the PPCShop repository for all shop services
- separate repositories only for reusable: BuErf bridge (O-26) and possibly `ppc-verify` as a publicly verifiable tool for tax consultancy and audit (N-13)

---

## 5. Technical risks and assumptions to be examined

| Nr. | Adoption in the plan | Assessment |
|---|---|---|
| T-01 | Service certificates with ML-DSA-65 between Rust services (rustls with aws-lc-rs) | Hybrid key exchange is stable in rustls. ML-DSA in certificates and WebPKI is new and partly experimental [to be tested]. Re-deploy ECDSA. The protection of confidentiality depends on the key exchange that is already hybrid. |
| T-02 | Delivery PWA on all devices | `BarcodeDetector` missing in Safari (O-17). iOS can delete IndexedDB after prolonged non-use and has no background synchronization. **Recommendation:** Set Android as default device. |
| T-03 | Merkle Tree Certificates 2027 | Timeline of Let's Encrypt is uncertain. sedat documents itself "waiting". No planning work necessary, just watch. |
| T-04 | Windows TLS with X25519MLKEM768 (O-13) | The WireGuard tunnel with Rose Pass protects anyway. The result is not blocking. |
| T-05 | 12 module weeks including own safety test | The changes to seda (P-02), admin app and PWA alone are more than a week each. Realistically, it is more like double, except the circumference for start 1 is deliberately cut (section 8). |
| T-06 | "A person can build, test, deliver any component | Right as a target. With around 20 components, three languages and its own PKI, the risk of default is the person's biggest operational risk. The Commission will be taking a decision on the following proposals: |
| T-07 | Journal protection against superusers | honest described, approach as in the case of the cash security regulation, conclusive |
| T-08 | Webhooks by Mollie carry only the ID | correctly treated (status query) |

---

## 6. Involvement of own projects

Yes: sedat, seda and M-Con are to be integrated, and the plan already does. CurdCMS **can** tannbru is a new part of this. In particular:

### P-01 sedat: public entrance

**Condition tested:**
- `main` 0.1.43, Branch `cursor/pqc-and-dns01-guides` EC 10-1988, point 2.1.47
- Routing per host and path to multiple upstreams
- optional mTLS for upstream
- Rate limits and IP lock
- PROXY v2 to seda
- ACME with DNS-01 and ARI
- Prometheus, Landlock, seccomp
- HTTP/3 behind Feature Flag
- on the branch: rustls with aws-lc-rs, so X25519MLKEM768 favors, self-test `tls_pq_kx`

| Needs of the shop | Status | Proposal |
|---|---|---|
| Hybrid key exchange | Finished on Branch | Check Branch, merge, deliver as release (week 1) |
| Routing `/api/*` on Bridges, rest on seda | available | Configuration only |
| Security headers (CSP, HSTS, Permission Policy, Referrer Policy) | Missing | small sedat extension "Header per route" or set in seda and bridges; centrally in sedat is cleaner |
| Client certificates | Missing | only necessary with E-06 option A. Option B eliminates this. |
| Long answers for MCP (Streamable HTTP) | [Adoption] Forwarding possible without buffers | test with a test, otherwise time limit per route |
| Own limits per route (webhooks, upload photos) | Global borders, per route [adoption] missing | Check |

### P-02 seda: static pages

**Condition tested:**
- 0.2.3, Schedule 2
- loads all roots completely into the memory at start-up
- multiple sites, admin socket with `status` and `reload`, Reload fail-closed
- PROXY v1/v2 only from permitted peers

There is no ETag in the code, no pre-compressed variants, no manifesto and no landlock protection.

**Evaluation:** "seda 0.3 is more than shop if needed. It shall include at least:
1. Signed manifesto (Ed25519 and ML-DSA-65)
2. Eday and 304
3. Bread and meal
4. Loading with budget, TTL and pinning if required
5. Landlock
6. Prometheus values

**Proposal:** Share in two versions:
- **seda 0.3:** Manifesto with signature, ETag, compression, Landlock. I'm sure the shop needs that.
- **seda 0.4:** Load if needed and budget. Only if the quantity structure requires it (E-13).

So week 4 does not depend on the most elaborate change.

### P-03 M-Con: Mailing

**Condition tested:**
- 0.1.5, Go
- HMAC-API with idepotence, **Annexes already possible**
- Queue in SQLite, archive of the `.eml`
- Webhook mail output with signature (accepted, sent, dead, ...)
- Locklist, optional spam check, SMTP and HTTP providers

| Needs | Status | Proposal |
|---|---|---|
| PDF attachments | available | Check size limit in configuration for PDF/A sizes |
| Templates for transaction emails | Missing | **do not build in M-Con**: Create text and HTML in ppc-core with askama and pass it to the user. M-Con remains simple and reusable, the plan does not need any M-Con change. |
| Proof of delivery (MAIL_ZUGESTELLT) | `content_sha256` in the answer, Webhook `sent` | Hash from the answer and event `sent` Add to the Journal |
| Incoming support emails | not task of M-Con | as planned own small IMAP module |

### P-04 CurdCMS: Templates and content pages

**Condition tested:**
- Planning phase without code, license open
- four technical variants parallel (ADR-003)
- Client server with replication (ADR-007)
- Template/Content Contract v1.5
- Scriban proposed
- The master plan itself calls "Shop" as a function (REQ-18).
- ADR-012 and ADR-013 see sedat, seda, M-Con and tannbru as the preferred delivery.

**Evaluation:** Technically, CurdCMS fits well. It is supposed to create static pages for seda and connect forms via tannbru. However, the shop cannot wait for CurdCMS at any time.

**Proposal:**
1. **For start 1:** Content and right pages as markdown in the repository PPCShop, rendered by ppc-sitegen in the frame layout. Right sides get a version history, which is useful for proof of valid GTC.
2. **Delimitation:** CurdCMS will **none** Shop. "Shop" in the CurdCMS master plan then means: an adapter that delivers content and the frame layout to PPCShop (layout contract from E-03).
3. **Later:** CurdCMS takes care of the content and guide pages. PPCShop is the first real application case and test piece for the content contract.

### P-05 tannbru: Form bridge (new in review)

**Condition tested:** 0.1.0.3, Go. ALTCHA hosted itself, HMAC to M-Con. The pattern was created from the ppc-contact pattern.

**Proposal:**
- Replace ppc-contact with tannbru in plan (K-03).
- For the Rust Bridges, re-create the ALTCHA test as a small common Crate or take the challenge centrally from tannbru.
- The important thing is a common memory of spent tasks (redis `altcha:{nonce}`), so that a problem is not solved in two services.

### P-06 Other projects that could fit

| Project | Possible benefits | Identification |
|---|---|---|
| RathEDIFACT (private) | EDIFACT processing for the distributor interfaces (PRICAT, ORDERS, DESADV, INVOIC) | [Adoption] by name, not read |
| BMDHelp (private) | Knowledge about BMD imports for BuErf and O-25 | [Adoption] by name, not read |
| Helpdesk project (private) | Helpdesk specification; possibly basis or model for the ticket system (E-11) | [tested] only the README |
| PPCWeb | existing website; navigation and design to match the shop (I-06) | [Adoption] |
| MalamaWeb | Linking Malama hosting offers or as products (O-10) | [Adoption] |

If desired, I will look more closely at RathEDIFact and BMDHelp in a next version.

---

## 7. Further comments and ideas

What could make the shop "new" or save costs. Effort: S = days, M = approximately one week, L = more.

| Nr. | Idea | Benefits | Effort |
|---|---|---|---|
| N-01 | **Device file in the customer account:** Each unit has serial number, supplier and warranty period in the journal anyway. The customer sees his devices with warranty and update period and is reminded before expiration. | genuine unique selling point for corporate customers, bridge to service contracts and helpdesk | M |
| N-02 | **Price comparison feeds** (Geizhals, idealo, Google Merchant Center) from ppc-sitegen | at IT hardware in Austria the most important channel for new customers | S |
| N-03 | **E-bill from start:** ZUGFeRD/Factur-X (PDF/A-3 with XML) and ebInterface | B2B customers and contracting authorities; the invoice model is already EN-16931-capable | S to M |
| N-04 | **Workplace packages** for companies (PC, monitor, dock, setup) with reordering | simple purchase, higher shopping cart, fits "selected complete systems" | M |
| N-05 | **Public seals:** Daily seal hashes on a public side (or in a public Git repository) | Transparency as a confidence signal; additional external storage location without costs | S |
| N-06 | **`ppc-verify` as open source** | Tax consultancy and audit can check the test program themselves | S |
| N-07 | **Availability and price alert** by mail (with consent) | Return of interested parties | S |
| N-08 | **Purchase and deletion of data:** Take used equipment with you when it comes to delivery, certified data deletion as a performance | Added value, fits the withdrawal obligation and the delivery app | M |
| N-09 | **Compatibility check** (RAM, Dock, Power Supply) as MCP tool and on the product page | less returns, good reason for AI assistants to use the shop | M |
| N-10 | **Prepare shopping cart via MCP**, conclusion by link in the shop | keeps the rule "Buy only with order button" and makes the MCP useful anyway | S |
| N-11 | **Cookie-free statistics** from the sedat logs | Evaluation without banners and without third parties | S |
| N-12 | **Order interface for large corporate customers** [EDIFACT ORDERS or REST] | Ordering frame customers from their system | M |
| N-13 | **Show savings by the number type** (with transfer you save 8,30 €) | steers to the most favourable number type | S |
| N-14 | **Delivery time forecast** from warehouses and previous delivery times of distributors | honest delivery time according to § 4 FAGG | M |

---

## 8. Schedule and proposed cut

The lead points V-01 to V-10 are well selected and should start immediately as planned. I would add:

- **V-11 Tax consultancy:** OSS for subscriptions (L-16), inventory valuation (L-04), acquisition of legacy data (I-04). Can run with V-01 together.
- **V-12 Create legal texts**, not just check (I-11).

For the module weeks I propose three changes:

1. **Week 0 ‘Decisions':** E-01 to E-06, E-13 and E-14. I-01, I-02, I-05 and I-08. Then plan 0.5.
2. **"Start 0- to week 2- 3:** internal order processing without public shop:
   - Create direct customers in the admin app or via test client
   - Invoice as PDF/A with EPC-QR
   - Journal with seal
   - first BuErf package to the tax consultancy

   This checks the most delicate part (journal, documents, tax advice) with real data months earlier. To do this, you need a minimum admin interface or command line tool before week 7.
3. **Expand Week 3 by the subscription data model** (L-01) and **Relieving Week 12:** Registered MCP tools and AI help after Start 2 (E-07).

---

## 9. Proposed next steps

| Step | Wer | Result |
|---|---|---|
| 1. Review, accept, reject or modify points | Wolfgang Preier, Claude | Review 0.0.2 with decisions |
| 2. I-01 to I-12 provide information as far as available | Wolfgang Preier | Basic data |
| 3. sedat-branch `cursor/pqc-and-dns01-guides` test and merge | ==References== Claude by order | sedat release with PQC |
| 4. Plan 0.5 with E-01, E-03, E-06, L-01, L-16 and the corrections K-01 to K-11 | Claude after release | new plan version |
| 5. Start lead points V-01 to V-12 | Wolfgang Preier | Dates with the tax consultancy, WKO, bank, providers |

---

## 10. Decisions and implementation in plan 0.5.0 (from version 0.0.2)

Sections 1 to 9 show the status of the test from 5.12.2026 and remain unchanged. Here is what Wolfgang Preier decided on 5.12.2026 and where it is implemented in Plan 0.5.0.

### 10.1 Architecture decisions

| Nr. | Decision | Transposition in 0.5.0 |
|---|---|---|
| E-01 | A: Journal about post office output; ppc-core writes the request, ppc-ledger takes over and acknowledges synchronous | [06](../docs/06-journal.md), [04](../docs/04-dienste-api-mcp.md) |
| E-02 | B: a programme `ppc-edge` modules; `ppc-payhook` and `ppc-mcp` Separated | [02](../docs/02-architektur.md), [04](../docs/04-dienste-api-mcp.md) |
| E-03 | A: Layout contract, askama in the shop; later common template language must run in Rust and .NET (liquid) | [03](../docs/03-webseiten-seda.md) |
| E-04 | admin for the time being WPF, strictly via admin API and admin MCP; later merge with CurdCMS possible | [13](../docs/13-administration.md) |
| VPN | WireGuard rejected (elliptic curves only). Since 6.12.2026: **no VPN of any kind**, also no OpenVPN | [14](../docs/14-sicherheit-pqc.md) |
| E-05 | B: own signing service on separate VM; purpose explained (keys separated from the shop, so that a break-in to the shop cannot create valid seals) | [06](../docs/06-journal.md) |
| E-06 | B: Passkey in the terminal device (iPhone, Android) instead of client certificate; delivery PWA is planned | [09](../docs/09-lieferung.md) |
| E-07 | MCP to start only anonymously | [04](../docs/04-dienste-api-mcp.md) |
| E-08 | PDF/A; E-invoice starting from start according to Austrian formats (ebInterface, Peppol), template engine for appealing invoices (Typest) | [12](../docs/12-buchfuehrung-bmd.md) |
| E-09 | A: Search and filter server side; will be extended later | [04](../docs/04-dienste-api-mcp.md) |
| E-10 | Account for subscriptions | [19](../docs/19-abos-hosting.md) |
| E-11 | Tickets in the external ticket system; in the shop and in the MCP only stub interface | [11](../docs/11-support-nachverfolgung.md) |
| E-12 | Data center is a matter of PPC (Proxmox cluster with Ceph, Starlink backup, triple backup); assumed in plan as functioning | [16](../docs/16-betrieb.md) |
| E-13 | seda 0.3 without loading for the time being if necessary | [03](../docs/03-webseiten-seda.md) |
| E-14 | Monorepo workspace | [17](../docs/17-umsetzungsplan.md) |

### 10.2 Further specifications

- No own PKI: only passkeys for people, Let's Encrypt certificates, private secrets.
- MCP and APIs do not run over sedat, but as their own services; the substructure is a local clone of sedat parts (`sedat-kern`).
- Delivery PWA only online, no local data; handover by QR code with signature of the recipient or parking with photo.
- CurdCMS and other projects are not included (except for the external ticket system for tickets).
- Customer account with all activities, purchases, receipts, tickets and devices with serial numbers, at least 7 years ([20]](../docs/20-kundenkonto.md)).
- Price comparison feeds and crawlers for market prices ([21](../docs/21-marketing.md), [07](../docs/07-import-preis.md); Packages of products with automatic pricing; compatibility check.
- Public seals; the whole shop and documentary will be open source.
- Newsletters and alarms with double opt-in, can be ordered at any time without a request; statistics from logs, no cookies except absolutely necessary ([22]](../docs/22-datenschutz.md)).
- Discounts per payment type, item, group and customer are visible everywhere; delivery forecast for product and shopping cart.
- Data erasure and disposal: devices free of charge, PCs after effort.
- Order interface for companies later via a signed MCP (O-31).
- Requirements of 6.12.2026: no VPN of any kind; native customer app for iPhone and Android, Windows/Mac to be rated yet ([25](../docs/25-kunden-app.md)) seda remains in current state without loading if necessary ([03](../docs/03-webseiten-seda.md); Payment via Stripe, mPAY24, SEPA direct debit direct and direct transfer; Credit only directly to the bank account ([08](../docs/08-zahlung.md)).

### 10.3 Answers to the information gaps

Quantities, company data, customer mix (90 % companies), banks (EBICS, start with the savings bank), subscriptions and hosting, payment methods with non-payment lock and EU-OSS are available in [01]](../docs/01-anforderungen.md), [08](../docs/08-zahlung.md) and [19](../docs/19-abos-hosting.md) The The gaps L-01 to L-18 are planned in chapters 07 to 24. O-27 is clear: up to 100,000 € turnover per year (Wolfgang Preier, 6.12.2026).

## 11. Comparison with the common shop systems in Europe (starting from version 0.0.4)

### 11.1 Approach

The plan 0.5.2 was compared with the functionality of the systems used in Europe and in the DACH region in particular: **Shopware 6** (market leader in Germany, with B2B Components), **Shopify** (Plus, B2B), **WooCommerce**, **Adobe Commerce/Magento**, **PrestaShop**, **JTL shop with JTL-Wawi**, **plentymarkets**, **OXID eSales**, **Gambio**, **Sylvius** and **Spryker**. The basis is the manufacturer documentation (e.g. For example, the list of Shopware B2B Components) and market overviews; details of individual systems are not tested in operation [acceptance, where not noted otherwise].

Wichtig vorab: Diese Systeme sind auf Endkunden-Massenhandel oder große B2B-Händler ausgelegt. Much of what they have in addition (marketplaces, affiliates, A/B tests, multi-mandants) does not fit with PPC. Conversely, the plan has things that none of these systems can do ex works: unchangeable journal with public seals, unit income per serial number, BuErf transfer, hosting contracts, rent, leasing and colocation, post-quantity secure connections, discount per payment method on each page.

### 11.2 Possible gaps

Column "Bei" refers to systems that have the function ex works or as an official module. Recommendation: **A** = take up before start, **B** = record after start 2, **C** = deliberately omitted.

| Nr. | Function | Bei | In the plan | Recommendation |
|---|---|---|---|---|
| SV-01 | **Guest order** without customer account | all | missing; purchase requires an account | **A** for private customers: fewer cancellations; in Germany the data protection conference requires a guest order; in Austria there is no such requirement [to be checked] |
| SV-02 | **Request for quotation from the shopping cart** by the customer | Shopware B2B, Adobe Commerce B2B, Shopify B2B | Offers only from PPC from the admin app | **A**: fits 90% corporate clients and server projects |
| SV-03 | **Quick Order** via article number or CSV file | Shopware B2B, Adobe Commerce, JTL | Missing | **B** |
| SV-04 | **Lists of items and order lists** (also shared per company) | all | "Order again" available, lists are missing | **A**: low effort, important for companies |
| SV-05 | **Release and budget** in the company account (employee ordered, boss free) | Shopware B2B, Adobe Commerce B2B, Spryker | Ordering and "seeing" roles, no release | **B** |
| SV-06 | **Customer item numbers** and customized assortment | Shopware B2B, Adobe Commerce, Sana | Customer prices yes, assortment and own numbers no | **B** |
| SV-07 | **OCI punchout or cXML** for procurement systems of large corporate customers | Adobe Commerce, Spryker, Shopware (extension) | missing; signed MCP is planned (O-31) | **B**when a customer requests it |
| SV-08 | **Vouchers and promotional codes** (Amount, percentage, free shipping, duration, unique) | all | Missing | **A** simple form; Attention: No customer credit, vouchers only as discount in the purchase |
| SV-09 | **Scaled prices** by quantity | all | Discount per item, group, customer; no quantity scale | **A**: usual for accessories and consumables |
| SV-10 | **Cross-selling and accessories** (( fits to this, "often bought together") | all | Compatibility available; display of accessories on the product page not described | **A** as accessories from compatibility; "often bought together **C** (needs analysis of the purchase behaviour) |
| SV-11 | **Product comparison** (2 to 4 products side by side) | Shopware, JTL, PrestaShop, Gambio | Missing | **B**: useful for laptops and monitors; purely statically possible |
| SV-12 | **Customer reviews** | all | Missing | **C** Start: Since EmpCo it is necessary to specify whether and how the authenticity is checked; low benefit for 100 orders per day |
| SV-13 | **Search with typing tolerance and synonyms** (Notebook) | Shopware, Shopify, Adobe Commerce (mostly with additional service) | server-side search (E-09), tolerance not described | **A**: PostgreSQL full text with `pg_trgm` and synonym list is enough |
| SV-14 | **English language version** | all | only German | **B**: useful for EU companies and OSS customers; legal texts then bilingual |
| SV-15 | **Route business** (distributor delivers directly to the customer) | JTL-Wawi, plentymarkets | missing; each product passes through PPC | **B** as option per order for parcel customers over 200 km; serial number then comes from the delivery avis (DESADV) instead of from your own scan |
| SV-16 | **Stock, minimum stock, reorder proposal** | JTL-Wawi, plentymarkets, Shopware | Stock levels from feeds, receipt of goods, inventory; no minimum stock | **B** for fast-drivers (cable, toner) |
| SV-17 | **Service referred to in Article** when purchasing (establishment, data transfer, warranty extension, on-site establishment) | Shopware, JTL (as an additional article) | Packages with setup time; freely selectable additional power is missing | **A**: this is the actual business of PPC ("the service is sold") |
| SV-18 | **Purchase and payment** Of waste | ==References== B. Other, including: | Return and disposal yes, purchase no | **C** to start |
| SV-19 | **Rules for processes** (if order is paid, then mail and supplier order ...) | Shopware Flow Builder, plentymarkets Event actions | Processes fixed in the code of ppc-core | **B**: first programmed firmly; a simple set of rules is worth it as soon as additional employees come in |
| SV-20 | **Edit mail templates in the admin app** | all | Texts in ppc-core | **B** |
| SV-21 | **Maintenance mode and operating leave** (Note, delivery forecast postponed, orders still possible) | all | Holidays in the forecast; absence of company leave | **A**: PPC is a person; vacation must control forecast and guidance |
| SV-22 | **Marketplaces** (Amazon, eBay, cheap-sell-buying button) | JTL, plentymarkets, Shopware | missing; only price comparison feeds | **C**: "the service is sold" |
| SV-23 | **Multiple delivery addresses and packing stations** | all | Delivery address yes; several per company via customer file; Packstation not described | **A** multiple addresses; Packstation **C** (delivery and serial number delivery) |
| SV-24 | **Basic price** (price per meter, litre, pieces for packages) | all in DACH | Missing | **A**where cables and consumables are sold by quantity (PrAG) [to be verified] |

### 11.3 Processes that are solved differently with other systems

| Procedure | Common with others | In the plan | Evaluation |
|---|---|---|---|
| Shop and goods management | separate: shop (shopware, JTL shop) plus merchandise management (JTL-Wawi, plentymarkets) with comparison | **a** System (ppc-core) with Journal | Plan is better for one person: no matching, no double master data |
| Payment: | Payment Provider Refunds Automatically | Refund only by bank transfer to the account | Conscientiously so (default); needs the express consent in case of card payment (O-49) |
| Account | account optional, guest usual | Account obligation | See SV-01 |
| Pages | Dynamically from Database with Cache | static over seda | Plan is safer and faster; price changes are visible at most every 5 minutes, but customer prices are dynamic |
| Accounting | The data are not available. BMD export as additional module | BuErf package with checklist and seal | The plan is more thorough |
| Subscriptions | Additional module or external service (Stripe Billing) | own billing with SEPA directly | Plan fits better with hosting, rental, leasing |
| Returns | Return portal with label | Pick-up by PPC or disposal | fits delivery in the vicinity; for parcel customers a return label is missing for self printing (complement to SV-23, **A**) |
| App | mostly Web app or third-party app builder | native app with Rust core | more elaborate, but without foreign dependence |

### 11.4 Recommendation

For start (start 1 and 2) record: **SV-01, SV-02, SV-04, SV-08, SV-09, SV-10 (accessories), SV-13, SV-17, SV-21, SV-23 (several addresses), SV-24** and the return label. This costs according to estimate **about 2 module weeks** in addition. The B-points belong in a development plan after start 2. The C-points stay out.

Only after your decision the points are included in the plan (then version 0.5.3).

## Annex A: Assignment of findings to plan chapters

| Chapter | Findings |
|---|---|
| 01 Requirements | I-01, I-02, L-07, L-16 |
| 02 Architecture | K-03, K-05, E-02, E-14, P-01 to P-06 |
| 03 Websites and seda | K-04, E-03, E-09, E-13, L-08, L-09, P-02 |
| 04 Forms, Bridges, MCP | K-10, E-01, E-07, P-05 |
| 05 PostgreSQL and Redis | L-01 (Schema), L-04 |
| 06 Journal | E-01, L-05, N-05, N-06 |
| 07 Import and price | I-10, I-12, L-05, L-06 |
| 08 Payment | E-10, L-17, N-13 |
| 09 Delivery | K-07, E-06, T-02, L-15, L-18 |
| 10 returns | L-02, L-05 |
| 11 Support | K-06, E-11, P-03 |
| 12 Accounting | L-04, L-14, L-16, N-03 |
| 13 Administration | K-05, E-04, I-03 |
| 14 Security | K-07, K-08, K-09, E-05, T-01, T-03, T-04 |
| 16 Operation | E-12, L-11, L-12, L-13, T-06 |
| 17 Implementation plan | T-05, Section 8 |
| Right | K-02, K-11, L-02, L-10, L-11 |
