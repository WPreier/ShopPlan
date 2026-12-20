> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/00-uebersicht.md)

# 00 Overview

Version 1.0.42 · Status 20. December 2026 · replaced 1.0.41

> **1.0.40** · [Shoplab](https://github.com/WPreier/PPCShop/blob/main/docs/shoplab.md) with PPCShop 0.8.8. Level and open decreases in Chapter 56.

> **1.0.39** · Mumo conditionally approved in accordance with Chapter 55. PPCShop 0.8.7 supplements the mock for PPC seals in accordance with Chapter 49.

> **1.0.38** · Decisions Wolfgang Preier in [18](18-offene-punkte.md), AP-10 and CSV in [55](55-technik-phase-1.md), PPCShop 0.8.6.

> **1.0.37** · [56](56-konsistenz.md) summarises the consistency check and still open decisions on PPCShop 0.8.5.

> **1.0.36** · [55](55-technik-phase-1.md) corrects the findings A-04, A-05, A-08 and C-01 from Chapter 54. Choose AP-10 before AP-5 and AP-6. Plan AP-11 to AP-14 for phase 1.

> **1.0.35** · [Deep testing, global benchmark and AI schedule](54-tiefenpruefung-benchmark-ki-plan.md) (Google Antigravity): architectural and operational safety findings (A-01 to A-08), CRA/compliance findings (C-01 to C-06 incl. IBAN backup in revocation button, BaFG separation self-built PC vs. Shop, BattVO 18.02.2027), chapter contradictions, worldwide benchmark (Shopify Plus, Shopware 6, Medusa 2.0, Saleor/commercetools, Adobe/Oro, Digitec/Thomann/Amazon Business, Stripe ACP), solo AI review governance (3-stage gate + cross-model review) and 2-stage schedule; extension catalog X-12 to X-15 ([43](43-erweiterungskatalog.md)), mPAY24-Altlast in [15](15-tests.md) adjusted.

> **Distribution phases** · Phase 1 only personally activated direct customers on account. Phase 2 additionally registered companies with invoice, direct transfer, SEPA direct debit and credit card via Stripe. Phase 3 additionally running customers and private customers with direct transfer and SEPA direct debit without online limit as well as card, Klarna and PayPal via Stripe up to and including 1,000 € gross per order. See [53].](53-vertriebsphasen.md).

> **1.0.33** · Private payments are also made by bank transfer and SEPA direct debit without online limit; credit cards in phase 2 via Stripe (1.0.34, O-108); card, Klarna and PayPal via Stripe; automatic total test instead of hand protocols ([52](52-beratung-terminplan.md); role models and chat pilot as idea X-11 ([43](43-erweiterungskatalog.md)).

> **1.0.31** · [Operational test](51-abnahme.md) and [timetable with automatic roll samples](52-beratung-terminplan.md) The decision.

> **Version 1.0.30 (16.12.2026), plan at PPCShop 0.8.1:** Kap. [12](12-buchfuehrung-bmd.md) Number of documents produced (`ppc-docgen`, PDF/A-3b, ebInterface 6.1 and Factur-X embedded, Peppol-UBL), chap. [13](13-administration.md) Admin API core built (`ppc-admin`), Kap. [17](17-umsetzungsplan.md) Week 3 and core of week 5 ready, chap. [06](06-journal.md) New types of events, chap. [23](23-gestaltung.md) Design of the documents. Wolfgang's confirmation of 16.12.2026 registered: ten interpretations of the documents and A-ADM-01 to A-ADM-07.
>

> **Version 1.0.29 (11.12.2026), plan at PPCShop 0.6.0:** Kap. [07](07-import-preis.md) Compatibility check with rules and features, chap. [38](38-mehrere-laeger-aufwand.md) Warehouse parts, chap. [48](48-admin-aufgaben-lager-lieferanten.md) §2/§3 Open points and rules of storage, chap. [17](17-umsetzungsplan.md) Status per module week (week 3 documents still open), chap. [06](06-journal.md) new event types. Wolfgang's confirmation of 11.12.2026 registered: Power supply 75 W/20 %, delivery range x + 2 days, minimum bearing point only if freely + ordered is below.
>
> **Version 1.0.28 (10.12.2026), Catalogue and prices:** Kap. [07](07-import-preis.md) with Wolfgang's decisions of 10.12.2026: price jump over 20 % always manual release, rounding per article group ("...,90" for accessories); state of implementation in PPCShop 0.5.0/0.5.1; tests IMP-02 and PRE-01 specified.
>
> **Version 1.0.27 (10.12.2026), implementation started:** Kap. [50](50-cradipa-anbindung.md) with the stand in PPCShop 0.4.0/0.4.1 (Crate `ppc-cradipa`Treaty `docs/schnittstellen/cradipa.md`", test against real CRADiPa, evidence in the journal) and the new findings CR-08 and CR-09.

> **Version 1.0.26 (10.12.2026), vote with anti-gravity:** Kap. [50](50-cradipa-anbindung.md) according to the memo of Antigravity: CRADiPa all internal, mandatory blocks and product pass static over ppc-sitegen, port `TransparencySealPort` on PPC seals, new findings CR-06 and CR-07 (Widget and CSP).
>
> **Version 1.0.25 (10.12.2026), CRADiPa connection:** New chapter [50](50-cradipa-anbindung.md): CRADiPa takes over control, product pass, PPWR empty space, EPR sum, monitoring and ENISA draft; PPCShop delivers data via API, MCP and Web; seal via PPC seals and ppcshop seals. Findings CR-01 to CR-05 at Antigravity, O-104 to O-106 decided (own service, contract in PPCShop, parts from chap. 44 to 46 to CRADiPa).
>
> **Version 1.0.24 (10.12.2026), promotion new:** NLnet lapsed because of AI policy; decision O-103: only FLOSS/fund with `funding.json`, otherwise own financing ([Funding landscape](../foerderung/foerderlandschaft.md)).
>
> **Version 1.0.23 (9.12.2026), PPC seals and safety reports:** Repository `ppc-sealservice` created (0.1.0, log core), address `seals.ppc.at` ([49](49-siegeldienste-vertraege.md)). NLnet-application A version 2 with PPC seals, 45,000 €, plus a [reading version in German](../foerderung/nlnet/A-lesefassung.md). CRA safety report weekly and online, audit procedures ([29](29-transparenz-cra.md)).
>
> **Version 1.0.22 (9.12.2026), PPC seal:** O-102 decided: No free service is provided by bundling, hybrid PQC seal, qualified timestamp and WORLD, so PPC is building the service "PPC seal" itself ([49](49-siegeldienste-vertraege.md) Section 6: Examination, Construction Plan D1 to D5, contributions W-1 to W-6). Free services (Signstore Rekor, OpenTimestamps) serve as additional anchors.
>
> **Version 1.0.21 (9.12.2026), Seal Services and Payment Reference:** New chapter [49](49-siegeldienste-vertraege.md): Contracts SD-01 signing service, SD-02 qualified time stamp, SD-03 WORK, provisionally accepted by the ShopTest simulators; suggestions to offer such services themselves (O-102). Chapter 08: 6-digit and numerical payment reference with MOD-97 verification numbers. Chapter 28: sedat 0.2.15.
>
> **Version 1.0.20 (9.12.2026), ticket interface built:** The other side of the IT ticket system is implemented; chapter 11 now describes the actual calls, signature, status values and web hooks. Customer contact details do not enter the ticket system.
>
> **Version 1.0.19 (9.12.2026), Admin decides on supplier problems:** O-99 to O-101 accepted. IT-Ticket-ID for every admin-action with link, ticket is automatically closed after completion in the shop. Rejection by a supplier, no response within 24 hours and "no more supplier" are submitted to the admin; in case of "no more supplier" the admin decides (where else to order, alternative, customer ask, cancel, wait).
>
> **Version 1.0.18 (9.12.2026), admin tasks, warehouses, suppliers:** O-94 decided. New chapter [48](48-admin-aufgaben-lager-lieferanten.md): Page "Open points" with ticket for each admin decision (G-11 rule), stock rule per item and warehouse, supplier categories with automatic change when rejected, "no supplier more" with immediate customer notification and choice options. New open points O-99 to O-101. Chapter 05 Session and shopping cart adjusted to 1.0.16/1.0.17.
>
> **Version 1.0.17 (9.12.2026), end of meeting:** O-98 decided: farewell signal when leaving the page plus 2 min without subsequent request ends the session; without signal after 1 h without life signs; maximum 12 h.
>
> **Version 1.0.16 (9.12.2026), session and shopping cart, funding decisions:** The shopping cart belongs to the session and is deleted with it (unsubscribe, then 15 min, since O-98 an hour without life signs, at most 12 h); order lists remain in the account. ARA note = packaging disposal confirmed. O-95 (75 €/h), O-96 (applicant freely selectable), O-97 (NLnet before FFG) decided; new O-98 (life sign limit).
>
> **Version 1.0.15 (9.12.2026), decisions and supporting documents:** Time limits set O-91 (session active for a maximum of 12 hours; cash and stripe 30 min; online order 24 hours; advance payment 3 working days; PPC release 2 working days; return 30 working days, maximum of 7 weeks; delivery 2 attempts). O-92: Acceptance only after payment or release, customers with **Immediate acceptance** on account or SEPA. O-93: Price from the order button. New folder [Promotional documents](../foerderung/README.md) with a technical description, three NLnet applications and a FFG project description; Figure 23; open points O-94 to O-97.
>
> **Version 1.0.14 (9.12.2026), review, processes, novelties, book:** All chapters and graphics are reviewed (graphics at current status, no redis, post-exit or S-07-reste; correction notes are incorporated as binding rules). New chapter [47 Processes and relapses](47-ablaeufe-rueckfaelle.md): Catalogue of all 36 processes with demolition, time out, error and proper completion, cash register with cash register and check chain K-01 to K-20, price change in cash register with all possibilities of the customer, graphics 12 to 22, test scenarios RF-01 to RF-20, new open points O-91 to O-93. New document categories: [New features (support kit)](../neuheiten/README.md), [Book version "simply explained"](../buch/README.md), [Source directory](../quellen/README.md).

> **Version 1.0.13 (8.12.2026), right of release:** The customer's accounts will be deposited with the customer and displayed in the customer account; customer admin and PPC admin will be treated as the decision maker when released ([35](35-verkauf-firmenfunktionen.md), [20](20-kundenkonto.md)).

> **Version 1.0.12 (8.12.2026), sales functions confirmed:** Wolfgang Preier has confirmed SV-01 to SV-24 ([35](35-verkauf-firmenfunktionen.md)). New: releases in the company account also by the company admin; OCI punchout and cXML (SV-07) later than X-10; comparison (SV-11) in the next version, data from start; currently a warehouse plus distributors (SV-16); additional services in the same process as accessories (SV-17 = SV-10).

> **Version 1.0.11 (8.12.2026), AI Regulation in its entirety:** O-89 was clarified (meaning the AI Act). PPC is **Provider and operator** of own AI; roles, prohibitions, fixed rules of operation (no AI in credit quality, personnel, biometry, safety functions), machine-readable marking, AI files and processes H-11 to H-14 in [44](44-herstellerpflichten-konformitaet.md)Section 8. O-88 decided: Simulators in the repository ShopTest ([31](31-schnittstellentests-risiko.md)The Commission has also been able to assess the impact of the measures on the environment.

> **Version 1.0.10 (8.12.2026), PPC as manufacturer:** Decisive O-85 (PPC is manufacturer with all obligations), O-86 (an active sedat node plus failover, S-07 currently not), O-87 (stub, virtual bank and virtual parcel service). New chapters [44 Manufacturer obligations and product conformity](44-herstellerpflichten-konformitaet.md) (all EU regulations with procedures), [45 Packaging Regulation complete](45-ppwr-verpackung.md) and [46 Supply chain, safety evidence and reporting channels](46-lieferkette-sicherheitsnachweise.md) (SBOM, VEX, reproducible builds, SLSA, signed releases, vulnerabilities, incidents, update tracking). Simulators in [31](31-schnittstellentests-risiko.md). Two new module weeks H1, H2 before stage 1.
>
> **Version 1.0.9 (8.12.2026), review of completeness and freedom of objection:** sedat 0.2.10 tested (S-01 to S-06 implemented, configuration rules, [28](28-eingang-sedat-cluster.md)). The Commission has also been involved in the preparation of the new Commission communication on the future of the European Union. `journal.buchen()`, sedat as the only receipt, refund, system directory, admin levels, employee, data deletion). New legal situation incorporated: VerbRÄG 2026 (BGBl I 59/2026), right to repair (BGBl I 60/2026), product liability new (PHG 2026), KI-VO Art 50, Let's Encrypt 2027/2028, Windows-PQC. New open points O-85 (own-building devices), O-86 (several active sedat nodes), O-87 (transition to EBICS and package interface).
>
> **Version 1.0.8 (8.12.2026):** Determined: Unlocking the signing service via Clevis/Tang (O-32), minimum contribution of 5 % (O-83). Legal texts NISG 2026 and GütbefG loaded (O-64). sedat 0.2.8 checked: S-02 and S-06 available, S-01 except for rate limit per route (O-61, [28](28-eingang-sedat-cluster.md)).
>
> **Version 1.0.7 (8.12.2026):** Domain **`ppcshop.online`** (O-29). Further answers from Wolfgang Preier to 31 open points registered ([18](18-offene-punkte.md)): u. a. Standby nodes in other room (O-81), admin only from the office network (O-30), monthly release first Tuesday 20:00 (O-77), qualified time stamp (O-21), sets 75 €/h and 0.35 €/km (O-83), CSV upload to cart (O-84), proposal ticket interface (O-24) and unlocking the signing service (O-32), testing sedat 0.2.6 (O-61).

> **Correction 1.0.5:** An independent test of 1.0.4 ([Test report])](../review/shopplan-review-1.0.4-unabhaengig.md)==References== New mandatory chapters: [39 data classes and deletion](39-datenklassen-loeschung.md), [40 default model and journal contract](40-ausfallmodell-integritaet.md), [41 Architecture, safety, testing](41-architektur-sicherheit-pruefung.md), [42 Rules of business](42-geschaeftsregeln-ablaeufe.md), [43 Extension catalogue](43-erweiterungskatalog.md). Where older chapters differ, they apply. Decided in 1.0.6: O-78 (deletion rules), O-79 (journal on protected database function), O-80 (no redis), O-82 (four admin levels); O-81, O-83, O-84 on 8.12.2026.

## What it's about

PPCShop is the webshop of PPC (single enterprise Ing. Wolfgang Preier, Pilgrim's Village). Customers are about 90% companies and 10% private individuals, especially in Eastern Austria. The shop runs in German and according to Austrian law. The following are offered:
- selected complete systems and **Packages** (Laptop, Workplace, NAS and Server packages)
- Peripherals and printers
- **Hosting** as service and as colocation (customer provides the hardware); rental and leasing are not offered
- In the **Software subscriptions**
- Services: establishment, **Data erasure and disposal**

PPC builds the shop **Total** and publish it **complete as open source**, with description and documentation. The service is sold, not the software.

## The structure in a paragraph

**sedat** delivers over **seda** The static sides. **sedat is the only public entrance** (O-60) and distributed by name and path on upstream pools with health exams ([28](28-eingang-sedat-cluster.md)). Everything Dynamic Is Over **own services behind sedat**: `ppc-edge` (account, shopping cart, cashier, search, revocation, delivery), `ppc-payhook` (payment webhooks) and `ppc-mcp` (MCP for AI assistants). These services use the library `sedat-kern` for internal TLS connections (X25519MLKEM768). The **Core services in Rust** with **PostgreSQL** as the only source of truth (no Redis, O-80; synchronous standby node, [40](40-ausfallmodell-integritaet.md)). Ins **Unchanged Journal** is only used via the protected function `journal.buchen()` written in the same transaction (O-79), a separate **Signing Service** Seal it, seal it, seal it **public** ==References== **M-Con** Sends all the emails. The payment methods are based on [53](53-vertriebsphasen.md). Invoices are generated as **PDF/A with a template engine** and as **E-bill (ebInterface)**. Monthly **BuErf package** to the **Tax advice (BMD)**. The management of the **Windows app (WPF)**that only talks about API and MCP with the core. Tickets run via a **external ticket system** with general interface ([11](11-support-nachverfolgung.md)).

![System architecture](../../diagramme/01_systemarchitektur.png)

## What has changed compared to 0.4.1

The basis is the [Review 0.01.](../review/shopplan-review.md) and the decisions of Wolfgang Preier of 5.12.2026.

| Subject | 0.4.1 | 0.5.0 | Reason |
|---|---|---|---|
| Input for APIs and MCP | on sedat | **sedat as the only entrance** (O-60); services without public ports, `sedat-kern` as versioned Crate (correction 1.0.5) | Default |
| Bridges | One program per bridge | **a programme `ppc-edge` With modules**, `ppc-payhook` and `ppc-mcp` Separated | Review E-02 |
| Journal Writing | "a transaction via ppc-ledger | **Protected database function `journal.buchen()` in the same transaction** (exit not applicable) | O-79, 7.12.2026 |
| Signature key | Signing service or tokens | **own signing service `ppc-signer`** on own VM | Review E-05 |
| Own PKI, mTLS | Root-CA, intermediate CA, service and device certificates | **Not applicable**: Let's Encrypt certificates, passkeys for people, private secrets between services | Default |
| VPN | WireGuard with Rose Pass | **no VPN in the shop**; TLS 1.3 with X25519MLKEM768. Remote access to administration only via the office VPN to the office network (O-30); this belongs to the office infrastructure, not to the shop | Default |
| Templates | "These templates like CurdCMS | **Layout contract**, askama in the shop, liquid as later common language | Review E-03; CurdCMS not included |
| Admin | WPF "like CurdCMS" | **WPF, strictly separated by admin API and admin MCP**; four admin levels, critical actions with transaction confirmation (decisive O-82) | O-82, 7.12.2026 |
| Page | PWA with offline operation and certificate of equipment | **Website in the browser, only online, without local data**; Application by passkey; handover by **QR code** and signature of the consignee; or **Place with photo** | Default |
| seda | 0.3 with charging if necessary | **seda unchanged (0.2.4)**, without loading if necessary and without extensions; two seda instances (pages below `www.ppcshop.online`, Media `medien.ppcshop.online`), everything in memory, Edge-VM about 32 GB (see [03](03-webseiten-seda.md)) | Review E-13, quantity scaffolding |
| Payment: | Stripe + Mollie | Phase 1 only personally activated direct customers on account. Phase 2 additionally registered companies with invoice, direct transfer, SEPA direct debit and credit card via Stripe. Phase 3 additionally running customers and private customers with direct transfer and SEPA direct debit without online limit as well as card, Klarna and PayPal via Stripe up to and including 1,000 € gross per order. | Default 16.12.2026 |
| Number-type discounts | per number type | **per payment type, article, article group and customer**, displayed everywhere | Default |
| Mahmouding, lockdown | Not planned | **Refunds, default interest, customer lock, performance lock** | Default |
| Subscriptions and hosting | Keywords | **Chapter [19](19-abos-hosting.md)**: Hosting as service, colocation, subscriptions | Default |
| Value added tax | only AT | **EU-OSS planned** | Default |
| Support | own ppc support | **Tickets in the external ticket system**; in the shop only link and stub interface | Review E-11 |
| Invoice | PDF/A | **PDF/A-3b from a graphical template engine with embedded e-bill** (Factur-X and ebInterface 6.1) from start, Peppol over **ecosio** for EU and Federal Government | Default 6.12.2026 |
| Packages | Not planned | **Packages from products, automatically priced** | Default |
| Market prices | Not planned | **Price comparison feeds** and **Market price trawlers** | Default |
| Total test | Test client and scenarios | **fully automatic total test** with virtual systems before each rollout, own repository ([26](26-gesamttest.md)) | Default 6.12.2026 |
| Scale | one knot per layer | **1 to m inputs, 1 to n data storage**, standalone, head dialing, queues in PostgreSQL ([27](27-skalierung-nm.md)) | Default 6.12.2026 |
| Receipt of goods | Serial number | **Entry control** with date, time, controller, note; decision in case of damage | Default 6.12.2026 |
| Notification | Page | **simple website in the browser** 1.0.2; previously native app: delivery ID with passkey, password safe, time recording with GPS, location every 5 minutes with open page, fixed QR label on the package | Default 7.12.226 |
| Customer app | Not planned | **Mobile apps moved to later** (1.0.2; Planning in [25](25-kunden-app.md) Windows/Mac: installable web app (determine); order only with account | Default 7.12.226 |
| Customer account | Orders, receipts | **Customer file**: activities, purchases, receipts, tickets, serial number devices; life-long on customer's choice ([39](39-datenklassen-loeschung.md)) | Default, correction 1.0.5 |
| Marketing | Not planned | **Newsletter and alarms with double opt-in** | Default |
| Delivery time | Data from feed | **Forecast** with product selection and in the shopping cart | Default |
| Compatibility | Not planned | **Compatibility check** online, later via AI | Default |
| MCP | Tools logged in | **anonymous**; Preparing shopping cart; Ticket-Stub; Order interface later signed | Review E-07, default |
| Seal | WORK and Tax Advice | additional **public** | Default |
| Licence | Open | **Apache 2.0 for code, CC0 for documentation, CRA page and legal notices** (O-44) | Default 6.12.2026 |
| Entrance | sedat only for websites | **sedat central entrance**, developed by Wolfgang to the n:m-IP frontend proxy ([28](28-eingang-sedat-cluster.md), O-60) | Default 6.12.2026 |
| KI | – | **local model about ollama** for search, offers, share emails, mail orders, mail templates, accessory suggestions ([34](34-ki-lokal.md)) | Default 6.12.2026 |
| Sales and Companies | – | Account confirmation, request for quotation without registration, lists, budgets, vouchers, seasons from 11 pieces, reviews with penguins, multiple carriers, additional services ([35](35-verkauf-firmenfunktionen.md)) | Default 6.12.2026 |
| Openness, CRA | Note in the Security Chapter | **Public transparency and CRA side** without registration, content is public-free ([29](29-transparenz-cra.md)) | Default 6.12.2026 |
| Independence of GitHub | – | **full local mirror** on Wolfgang's PC ([30](30-lokale-sicherung.md)) | Default 6.12.2026 |
| Interface tests | Test double | **Simulator per interface**, smoke test of all functions after each change, risk assessment ([31](31-schnittstellentests-risiko.md)) | Default 6.12.2026 |
| Security | Safety test before start | **Self-attack** and evaluation per attacker with bulwarks; emergency operation 1 h, restart 24 h, tested failure model ([40](40-ausfallmodell-integritaet.md)) ([32](32-selbstangriff-sicherheit.md)) | Order 6.12.2026 |
| Monitoring | Prometheus, alarms | **Active samples** and **Public status page** Green/Orange/Red ([33](33-ueberwachung-statusseite.md)) | Order 6.12.2026 |
| Hosting | Rent, leasing, colocation | **no rent, no leasing** | Default 6.12.2026 |
| Packages | for all | **For companies only** | Default 6.12.2026 |
| Label printers | Open | **DYMO LabelWriter 5XL** am LAN | Default 6.12.2026 |
| Route planner | Open | **Valhalla** as own internal service | Default 6.12.2026 |
| Cancellation button | in the customer account | **Accessible without registration** | § 13a FAGG (WKO note) |
| Online payment | a payment adapter | Payment API with plugins according to [53](53-vertriebsphasen.md) | Default 16.12.2026 |
| Delivery | Total test before each rollout | **Error classes**: Operating errors immediately with basic tests, small items and extensions in the monthly release, **Relapse to the pre-version** for each update ([36](36-release-zyklus-rueckfall.md)) | Default 7.12.226 |
| Delivery costs | from 100 € free | Runnership: **Season** after travel time from customer place: 100 € → 30 min, 200 € → 60 min, 500 € → 2.5 h free, otherwise 50 €/h; **Purchase agreement: no delivery costs**; Display in the customer account | Default 7.12.226 |
| Services | – | **List of annexes** (previously "Digital Twin"), **Zero Touch Reorder**, **AI offer configurator** ([37](37-servicedienste-ideen.md)) | Default 7.12.226 |

## Documents

| Chapter | Contents |
|---|---|
| [01 Requirements](01-anforderungen.md) | Key data, customer types, rules, functional and non-functional requirements |
| [02 Architecture](02-architektur.md) | Components, addresses, zones, decisions |
| [03 Websites and seda](03-webseiten-seda.md) | Page generation, layout contract, media, seda 0.2.4. and what is missing, mandatory information |
| [04 Services, APIs and MCP](04-dienste-api-mcp.md) | ppc-edge, ppc-payhook, ppc-mcp, endpoints, meetings, cash register |
| [05 PostgreSQL](05-daten-postgresql.md) | Schematics, rolls, short-lived data without redis |
| [06 Journal](06-journal.md) | Writing path via protected function, hash chain, signage service, public seal |
| [07 Catalogue, price, packages](07-import-preis.md) | Import, calculation, packages, compatibility, market prices, delivery forecast |
| [08 Payment and receivables](08-zahlung.md) | Payment methods, discounts, SEPA via EBICS, reminders, lockdowns, return bookings |
| [09 Delivery](09-lieferung.md) | delivery, delivery relay, delivery page in the browser, QR label on the package, live tracking, time recording, password safe, package, delivery malfunctions |
| [10] Returns, credits, disposal](10-rueckgaben-guthaben.md) | Resignation, credit, customer credit with remittance, complaint with supplier, data deletion |
| [11 Support, Mails, Tracking](11-support-nachverfolgung.md) | Ticket system, mails, timeline |
| [12 Accounting, BMD, E-bill, OSS](12-buchfuehrung-bmd.md) | BuErf, invoice templates, ebInterface, OSS, inventory |
| [13 Administration](13-administration.md) | Windows app, admin API, admin MCP |
| [14 Security and PQC](14-sicherheit-pqc.md) | Encryption, authentication without PKI, hardening, CRA |
| [15 tests](15-tests.md) | Test concept |
| [16 Holding](16-betrieb.md) | Data center, delivery, monitoring, logs, costs |
| [17 Implementation plan](17-umsetzungsplan.md) | Module weeks, progress points |
| [18 Points open](18-offene-punkte.md) | Questions to the tax consultancy, WKO, partners and internal |
| [19 subscriptions and hosting](19-abos-hosting.md) | Contracts, hosting, colocation, billing |
| [20 Customer account and companies](20-kundenkonto.md) | Private and company, company users, customer file |
| [21 Marketing and discovery](21-marketing.md) | Newsletter, alerts, price comparison, SEO, statistics |
| [22 Data protection](22-datenschutz.md) | Processing directory, deletion periods, order processing |
| [23 Design and operation](23-gestaltung.md) | Page structure, product page, 3D, accessibility |
| [24 Legal texts](24-rechtstexte.md) | all the texts the shop needs |
| [25 PPC app (later)](25-kunden-app.md) | native app for iPhone and Android, moved to later; review Windows/Mac |
| [26 Total test](26-gesamttest.md) | fully automatic test of the entire process with virtual customer, admin, product, package and payment; own repository |
| [27 Scale n:m](27-skalierung-nm.md) | 1 to m inputs with 1 to n data storage and services; communication, control, queues |
| [28 Entrance and sedat cluster](28-eingang-sedat-cluster.md) | sedat as the only entrance, stand 0.2.10 with pools, health checks and limits per route, configuration rules, route service Valhalla |
| [29 Transparency and CRA](29-transparenz-cra.md) | public site without registration, update record, SBOM, seal, legal references; license comparison |
| [30 Local backup](30-lokale-sicherung.md) | Mirror of all stocks on the PC, build without Internet, procedure for blocking by GitHub |
| [31 Interface tests and risk](31-schnittstellentests-risiko.md) | Simulator per interface, smoke test, risk and safety assessment |
| [32 Self-attack and security](32-selbstangriff-sicherheit.md) | Assessment per attacker, bulwark, emergency operation, restart, attack plan |
| [33 Monitoring and status page](33-ueberwachung-statusseite.md) | active samples, public status page green/orange/red |
| [34 AI in the shop](34-ki-lokal.md) | local model, RAG, AI search, agent for offers, releases, mail orders |
| [35 Sales and functions of the company](35-verkauf-firmenfunktionen.md) | Decisions SV-01 to SV-24 and their implementation |
| [36 Release cycle and relapse](36-release-zyklus-rueckfall.md) | Error classes, monthly release, tests per class, relapse to the previous version, relapse test |
| [37 Service services](37-servicedienste-ideen.md) | System directory (B2B subscription with quarterly report), zero-touch order via QR, AI offer configurator |
| [38 Several carriers](38-mehrere-laeger-aufwand.md) | Extent for carriers in several locations: entrance to quality control |
| [39 Data classes, deletion, storage](39-datenklassen-loeschung.md) | three data classes, deadlines per document type, ten rules, deletion register (new 1.0.5) |
| [40 default model and journal contract](40-ausfallmodell-integritaet.md) | Error domains, RPO/RTO per case, write stop, manual change, idempotence, hash contract, Merkle, check package, invoice data model (new 1.0.5) |
| [41 Architecture, safety, testing](41-architektur-sicherheit-pruefung.md) | modular monolith, sedat input, no redis, QR references, PQC per interface, admin levels, residual risks, release testing, test levels, status colors, AI, legal examinations (new 1.0.5) |
| [42 Rules and procedures](42-geschaeftsregeln-ablaeufe.md) | Refund, economy, prices and discounts, procurement, order file, task list, mail status, correction list (new 1.0.5) |
| [43 Extension catalogue](43-erweiterungskatalog.md) | Ideas after start: product ID, recall, investment planning, delivery, customer warehouse, configuration passport, business simulator (new 1.0.5) |
| [44 Obligations of manufacturers and product conformity](44-herstellerpflichten-konformitaet.md) | Roles per product group, register of all EU regulations with implementation, conformity path of own construction, manufacturer file, processes H-01 to H-10 (new 1.0.10); AI regulation complete with AI file, H-11 to H-14 (1.0.11) |
| [45 Packaging Regulation (PPWR) complete](45-ppwr-verpackung.md) | Roles, schedule up to 2040, master data, empty space, reusable, registration, quantity reporting, processes P-01 to P-10 (new 1.0.10) |
| [46 Supply chain, safety evidence, reporting channels](46-lieferkette-sicherheitsnachweise.md) | embedded SBOM, CycloneDX, OpenVEX, feeds, `ppc-vuln`, reproducible builds, SLSA, signed releases, security file, update tracking, vulnerability and incident sequence, duty calendar (new 1.0.10) |
| [47 Procedures and relapses](47-ablaeufe-rueckfaelle.md) | Catalogue of all 36 processes A-01 to A-36 with cancellation, time out, errors and proper completion; Cash register with cash register and check chain K-01 to K-20; price change in cash register; graphics 12 to 22 (new 1.0.14) |
| [48 admin tasks, minimum stock, supplier choice](48-admin-aufgaben-lager-lieferanten.md) | Page "Open points" with ticket for each admin decision; stock rules per item and warehouse (minimum stock or "externally sufficient"), supplier categories preferred, only if necessary, avoid; automatic supplier change; "no supplier more" with customer notification; tests RF-22 to RF-31 (new 1.0.18) |
| [49 Seal services: contracts and own offer](49-siegeldienste-vertraege.md) | Contracts SD-01 Signing Service, SD-02 qualified timestamp (V-39), SD-03 WORK (V-08), provisionally accepted by the ShopTest simulators; proposals for own seal services and repositories (O-102) (new 1.0.21) |
| [50 CRADiPa in PPCShop](50-cradipa-anbindung.md) | Connection of CRADiPa via interfaces instead of double development: responsibilities, missing parts, contracts SD-04 to SD-09 (product data, packing space/EPR, monitoring, web, seal, MCP), findings CR-01 to CR-05 (new 1.0.25) |
| [51 decrease](51-abnahme.md) | From the finished module to the demonstrably operated shop: findings according to release risk, CRA rolls per product type, samples P-01 to P-04 (1.0.31) |
| [52 Role samples, automatic total test and appointments](52-beratung-terminplan.md) | automatic roll samples on staging, coverage report instead of hand logs, appointment proposal (1.0.31, modified 1.0.33) |
| [53 Distribution phases](53-vertriebsphasen.md) | three phases: direct customers on account, companies, public private shop; payment methods and online limit per phase (1.0.32, supplemented 1.0.33) |
| [54 Deep Check, Benchmark and AI Schedule](54-tiefenpruefung-benchmark-ki-plan.md) | Cross-chapter vulnerability analysis (architecture, security, CRA, contradictions), UX/Admin lever, world benchmark of leading shop systems, solo-AI review governance and 2-scenario schedule (1.0.35) |
| [Right](../recht/README.md) | Legal register |
| [BMD](../bmd/buerf-spezifikation.md) | BuErf specification and [bridge](../bmd/bruecke/README.md) |

Co-authors: OpenAI Codex, Google Antigravity (Gemini)

## Decision of 20.12.2026 · Co-author OpenAI Codex

Access management is restricted to the local server console. This decision supersedes the earlier level 3 and 4 web approvals for accounts and passkeys. The browser may bind a passkey only with a single-use code issued by the console. The CLI rejects SSH sessions. Three consecutive failed sign-ins trigger a ten-minute lock. The tenth lock requires manual intervention and queues an email and a helpdesk ticket. See the [operator guide](https://github.com/WPreier/PPCShop/blob/main/en/docs/console.md). The old access management workflow below is historical. Other business approvals remain separate.
