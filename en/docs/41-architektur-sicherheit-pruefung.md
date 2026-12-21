> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/41-architektur-sicherheit-pruefung.md)

# 41 Architecture, safety and testing (corrections 1.0.5)

## Decision of 20.12.2026 · Co-author OpenAI Codex

Administrators manage access interactively on the server, locally or through an SSH terminal. An authorized switch to the service account is required. The browser may bind a passkey only with a single-use code issued by the console. Three consecutive failed sign-ins trigger a ten-minute lock. The tenth lock requires manual intervention and queues an email and a helpdesk ticket. See the [operator guide](https://github.com/WPreier/PPCShop/blob/main/en/docs/console.md). Previous web approvals for accounts and passkeys are historical. Other business approvals remain separate.

New in 1.0.5 (test RV-006 to RV-012, RV-018 to RV-030). Where earlier chapters say otherwise, this chapter applies. The authorities concerned in the old chapters refer here.

## 1. Target architecture: modular monolith with isolated security services

Ein **Software module** is not the same as a **Network Service**. The Rust workspace may have 30 clearly separated modules without running 30 processes with own ports. The Commission has also proposed a new approach to the question of the **Permission limit** ==References==

| Component | Roll from 1.0.5 |
|---|---|
| sedat | Independent: **Single public entrance** (TLS, routing, limits, security headers), n:m (O-60) |
| seda | standalone: static sides and media |
| M-Con | standalone: mail delivery |
| ppc-core | **central modular core business** (catalogue, prices, order, account, stock, delivery, subscriptions, invoice) |
| ppc-ledger | Owner of the journal on `journal.buchen()` (O-79); Seal, WORM shelf, Merkle trees |
| ppc-edge | **thin adapter** for account, shopping cart, cashier; no own business rules |
| ppc-sitegen, ppc-pubd | Background processes of the same workspace (worker), no own port |
| ppc-docgen | Library module; execution in an isolated worker (type with limited rights) |
| ppc-payhook | Small isolated receipt of payment |
| ppc-pay | common interface to payment plugins |
| ppc-mcp | Independent permission limit |
| ppc-signer | own VM, unchanged |
| ppc-verify | independent, own repository module without dependence on ppc-core |
| ppc-ki | independent, internal, **Optional** |
| ppc sample | Independent monitoring |

**Entrance (RV-010):** The former rule "every service itself is terminated by TLS" (Ch. 02, Principle 2). Since O-60 sedat is the only entrance. The services behind it **no ports accessible from the Internet**; they only listen on the internal network and check the HMAC signature of each request. `sedat-kern` is **No local clone**, but a **versioned common Rust-Crate** from the sedat repository (Git-Tag, SemVer, `cargo-deny`, security reports on `cargo-audit`). A security correction comes with a version jump into all services.

**Redis (decided 7.12.2026, O-80):** To start **Without Redis**. PostgreSQL takes over meetings, baskets, short-lived tokens, ALTCHA-Nonces, background orders and lockouts (tables with expiration time, clean-up every minute; meetings as `UNLOGGED`-Table). IP and route limits set sedat, account limits set ppc-core according to O-86. The price cache keeps ppc-core in memory and emptys it over `LISTEN/NOTIFY`. Redis or Valkey will not come before a measurement shows an advantage. This saves a service with its own configuration, backup and failure handling.

## 2. QR codes: two reference types (RV-006)

An unresolvable code is **No application**. A photographed QR code must never give access to personal data.

| Reference | Wo | Validity | Visible without login | With permission |
|---|---|---|---|---|
| **Label reference** (`/p/…` Package, `/g/…` equipment, `/n/…` Reordered) | fixed to package, device, shelf | permanent, **random (128 bit), revocable at any time**; new label if revoked | **only** Product information (model, manual, safety instructions), PPC contact, note "register for more"; **none** Names, addresses, weights, content, serial numbers | Deliverer: delivery; customer: file, return, reorder; only what his role may be |
| **Transfer code** | only arises when the delivery is handed over to the delivery page | **unique, 10 minutes**, bound to exactly this service | – | The beneficiary thus confirms the acquisition (signature or passkey) |

Name and delivery address are still in the **Clear text on the printed shipping label** (the delivery agent needs this without a mobile phone), but **not** behind the QR code. Mandatory instructions such as lithium batteries are also printed on the package.

**Pressure control:** In addition to the image check of the created label, Wolfgang scans once a week and after each change of roll or printer **actually printed** Label with a mobile phone (ETI-05 scenario).

**Passkey is not a device ID:** Passkeys can be synchronized via devices (iCloud, Google). The delivery ID is the user; the device is registered separately (device name, first login, lockability). For rolls that need real device binding (level 4 below), a **Unsynchronous hardware key**.

## 3. PQC: what is really protected where (RV-007)

The hybrid TLS group X25519MLKEM768 protects the **Key exchange**. Die **Authentication** About Let's Encrypt certificates remains classic (ECDSA/RSA). This is fine today because a later quantum computer can no longer falsify past authentication; the confidentiality of recorded connections is protected by ML-KEM.

| Interface | Key exchange | Authentication Server | Authentication Client | Data | Signature |
|---|---|---|---|---|---|
| Browser → sedat | X25519MLKEM768, relapse X25519 (classic) | Let's Encrypt (classic) | Passkey (classic, ECDSA/EDSA) | AES-256-GCM / ChaCha20 | – |
| sedat → Services | X25519MLKEM768 | Let's Encrypt (classic) | HMAC-SHA-256 per request | AES-256-GCM | – |
| Services → PostgreSQL | X25519MLKEM768 (OpenSSL 3.5), relapse X25519 to changeover | Let's Encrypt (classic) | Scram-sha-256 | AES-256-GCM | – |
| Admin PC → Admin API | hybrid preferred, X25519 as relapse (Windows) | Let's Encrypt (classic) | ==References== Hardware Keys | AES-256-GCM | Transaction confirmation (Level 4) |
| Stripe, ecosio, banks | as offered by the partner (usually classic) | Partner certificate | API key, EBICS key | TLS of the partner | EBICS signature (classic) |
| Seals, manifestos, releases | – | – | – | – | **Ed25519 + ML-DSA-65, both must be valid** |
| WORM, fuses | – | – | – | AES-256 | Hash chain |

A connection in the **classic relapse** is not a PQC connection; the status page and the measured values are counted separately. A future PQC certificate from Let's Encrypt is **No dependency** the project and has no appointment in the plan.

## 4. Admin security in four stages (RV-009, decided O-82)

The default "any change confirmed with passkey" is replaced (decisive 7.12.2026 by Wolfgang Preier, O-82):

| Stage | Actions | Protection |
|---|---|---|
| 1 | Read, search, navigation | Passkey, idle 30 min, ShopLab private PC opt-in 120 min, maximum 12 h |
| 2 | Master data, texts, images, ordinary changes | Role rights, any change in the audit protocol and as ADMIN_ACTION in the journal |
| 3 | price release outside the protection rule, cancellation, invoice, credit, refund up to 1,000 € | **Re-passkey confirmation** or a **Release session** Not more than 15 minutes |
| 4 | PPC bank details, withdrawal accounts, refund over 1,000 €, key, new admin access, mass cancellation | **Transaction confirmation:** The server sets the process invariably (e.g. B. The number of the order number (the amount, currency, amount, IBAN) is the result of the WebAuthn Challenge and shows it on a **second device** (mobile browser) for control; confirmation with **Hardware Keys** (FIDO2, not synchronisable); **Execution after 24 h waiting period** with mail to a second address; the confirmation applies only to this very process |

An adopted admin PC can try to confirm a process other than the one shown. Therefore, level 4 shows the process on a second device, and the waiting time allows the termination. **Temporary admin rights:** Levels 3 and 4 are active only after explicit activation and fall back after 15 minutes.

## 5. RV-012

From 1.0.5 onwards, each measure in Chapters 31 and 32 shall be subject to:

| Column | Question |
|---|---|
| Prevents | What concrete threat is prevented? |
| Recognizes | What threat can only be identified? |
| Limited | What are the consequences of this? |
| Test | How is efficacy tested (scenario number)? |
| Not reversible | What damage remains, anyway? |
| Status | planned / implemented / **tested** |

**A measure will only reduce the evaluation once its status has been "tested".** Until then, the evaluation "without bulwark" applies. The values "with bulge" in chapter 32 are target values, not actual values.

| Event | Rest after all measures | Not reversible |
|---|---|---|
| Hypervisor or Proxmox cluster adopted | E 1, **A 5** | Data outflow of all customer data |
| Error in the payment logic | E 2, A 4 | Double payouts until recognition in sync |
| Signature key stolen | E 1, A 4 | fake seals until revocation; trust |
| incorrect migration | E 2, A 4 | Downtime; correction necessary |
| Data outflow | E 2, **A 5** | **can not be undone by backup**; Reporting obligation Art 33 GDPR within 72 h |
| Failure of the operator over several days | E 3, A 3 | missed deadlines if nothing is prepared |

## 6. Additional security measures

| Measure | Reasons | Priority | Scenario |
|---|---|---|---|
| automatic lock of other orders in case of integrity errors (write stop, chap. 40) | no new faulty operations | Very high | SIC-01 |
| daily independent reconciliation bank | finds unnoticed deviations | Very high | SIC-02 |
| Separate release for changes to payment accounts (Level 4) | no easy redirection of money | Very high | SIC-03 |
| Key change and restoration test annually | Seals remain verifiable in the long term | Very high | SIC-04 |
| Secure outside the RZ administration domain (D3) | No joint compromise | Very high | SIC-05 |
| Relapse protection for signed releases: the updater only accepts an older version with separate, signed relapse release | old, validly signed version can be vulnerable | High | SIC-06 |
| outbound connections per service only to a list of permitted targets | less data flow and SSRF | High | SIC-07 |
| strict verification of all supplier data (XML, CSV, PDF, images, feeds): size, scheme, recode image, do not execute PDF | foreign data are not trustworthy | High | SIC-08 |
| Permission for **any** Customer resource (deposit, device, order), automatically checked with two test customers | no access to strangers | High | SIC-09 |
| temporary admin rights (section 4) | limited meetings | High | SIC-10 |
| **Emergency Manual** on paper and on an encrypted data carrier **outside the RZ** | must be available in case of total failure | High | SIC-11 |
| **second emergency access** (Conscient person, sealed envelope with hardware key and instruction, e.g. (See also the Explanatory Notes to the CCC Nomenclature, heading No. | Dependence on a person | High | SIC-12 |

**The operator as a risk:** If Wolfgang is not available for several days, the system must: **do not sell**, but stay safe: Payment receipts are saved; withdrawals receive an automatic receipt confirmation, and the 14-day deadline will be published as a warning to Wolfgang from day 7 and from day 10 on the emergency access; incoming mails will be answered ("Receipt confirmed, answer followed"), integrity will be further checked. A "Holiday/Absentee" button closes the checkout for new orders with notice.

**Unchangeable fuses (complement to Chapter 30):** `git clone --mirror` also takes over deletions and rewritten references. Therefore, additional **daily incremental, deduplicated fuses with unchangeable stands** (z. B. restic or Borg with only-append mode, object lock at the target), also for Git LFS files, release artifacts, build tools (rust toolchain, dependencies over `cargo vendor`) and configurations. Each of the three available versions will be **Configuration and Database Schema Version** ==References==

## 7. Releases: Check by type of change (RV-024)

Supplements to chapter 36. A single line can be more dangerous than a major version. The minimum test shall be based on the following: **area**, not according to the version number; also an instant fix (K1/K2) passes through it:

| Touched area | Minimum check before delivery |
|---|---|
| Text, CSS, typing errors | Build and display check |
| Search | Unit and interface tests |
| Price calculation, discounts | full calculation and regression tests |
| Payment: | Payment **and reimbursement procedures** against simulator |
| Registration, rights | Safety and authorisation tests |
| Journal | Integrity, restart and **Relapse test** |
| Database Schema | Migration before and back with a copy of the real stock |
| Cryptography Library | Compatibility and safety tests, check old seals |

**Relapse test after risk:** It runs on every change to journal, scheme, payment or cryptography, in addition to any major version and on request. The CI recognizes the area at the changed paths.

## 8. Three test stages for external interfaces (RV-025)

A simulator proves its own processing, not the behavior of the real partner.

| Stage | Was | When |
|---|---|---|
| T1 simulation | `stripe-sim`, EBICS simulator, virtual passkey, M-Con simulator | for each change |
| T2 Partner test environment | Stripe test mode, EBICS test access by Sparkasse, ecosio test, real browsers (Chrome, Safari, Firefox, Edge) with real passkeys | before each start and when changing the interface |
| T3 controlled decrease | small real payment and refund, real transfer of 1 €, a real e-invoice to the tax consultancy | before each start, then annually |

## 9. Monitoring and status side (RV-026)

| Color | Meaning |
|---|---|
| Green | Function checked and available |
| Orange | Limited operation |
| Rot | Function not available |
| **Grey** | Condition unknown: Test missing or older than its double interval |
| **Blue** | planned maintenance (previously announced) |

Monitoring distinguishes: **Lack of activity** from **Failed processing**: No journal receipt without new order is no error. Therefore, write `ppc-probe` even regularly an order for a test in the sample client and expects their receipt. Each sample has a **Time limit** under their interval and a **Protection of overlaps** (if the previous one is still running, the new one is skipped and counted as gray).

## 10. Local AI: optional, never requirement (RV-027)

| Task | Transposition |
|---|---|
| Prices, taxes, discounts | deterministic Rust code in ppc-core |
| Compatibility | structured product features and fixed rules; AI only as explanation |
| Delivery time | Rules and Routing |
| Invoices | Fixed data model (Ch. 40) and type |
| Standard Mails | versioned templates; AI text only as a suggestion |
| Search | Full text (`pg_trgm`) **and** AI; if the AI fails, the full text search remains |
| incoming order emails | AI as **Author of the draft** |
| Offers, configurator | AI proposal, mandatory calculation by ppc-core |
| Data sheets | AI with source, release by Wolfgang |
| Customer advice | AI with limited tool rights |

**Structured test:** An AI response leading to an order or offer consists of: **verified article IDs, quantities and rules**ppc-core checks compatibility, availability and price itself; it is not enough that all numbers come from the database (two correct prices may be exchanged).

**RAG:** Only changed content is re-embedded (content hash per product and document). Prices, stocks, discounts and customer data are available **never** in vector memory; the AI queries it via MCP tools.

**Data protection model:** Local doesn't mean no duty. AI processes customer emails and requests (personal data). Therefore: Processing only on your own server, protocols 90 days (Ch. 39, class C), no use for training, entry in the processing directory (Ch. 22). **Prompt injection:** Incoming texts are considered data; AI has only read and draft rights; nothing becomes effective without review by ppc-core or Wolfgang.

## 11. Legal verifications (RV-028)

An entry in the legal register does not prove that the requirement is implemented in the code. There is therefore a test point V-25 to V-38 (Ch. 17) with test case for each topic:

| Subject | Test requirements |
|---|---|
| DSGVO | pseudonymous data remain personal; storage according to purpose (Ch. 39) |
| FAGG | Repayment, deadlines, services, digital content, return costs separately |
| Value added tax | the UID alone does not decide on tax exemption or business status (test on VIES, plausibility, proof) |
| OSS | **10 years** Storage; location of service; threshold €10,000 for distance sales and electronic services in common |
| BaFG | Derogation for micro-enterprises and role in covered products |
| CRA | **Per product**: Is PPC a manufacturer, distributor, importer or operator only? Reporting obligations for actively exploited vulnerabilities separately; do not apply to internal shop services at a flat rate |
| Data Act | Switching and portability obligations for hosting services |
| DSA | Hosting separately from own sales of goods |
| NISG 2026 / NIS-2 | all RZ and IT services, not only the shop |
| Disposal | Obligation to withdraw from the dealer and to take over waste for consideration separately |
| GPS | Proportionality, DSFA, employee data protection |
| Password safe | Liability, retention, access to third-party access data, contract |
| Newsletter, reviews | Legal basis also for valuation requests (§ 174 TKG 2021) |
| Guarantee | The following are the following: 10 % in case of defect) delimit from legal claims |
| Licences | **only own** Texts under CC0; foreign product images, manufacturer documents and GTC templates retain their license and are marked |

Co-author: OpenAI Codex
