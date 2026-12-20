> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/01-anforderungen.md)

# 01 Requirements

## Key data (quantity scaffolding)

Information provided by Wolfgang Preier of 5.12.2026 as ceilings for interpretation:

| Size | Value |
|---|---|
| Article | up to 1,000 |
| Media per article | up to 10 pictures, 1 3D view, detailed description |
| Price changes | for some articles up to 10 per day by distributors |
| Customers and orders | up to 100 customers per day, one complete order with one product |
| Turnover | up to 100,000 € **per year** (declared 6.12.2026, O-27). This means that PPC is above the small business border (turnover tax as previously with UID) and well below €2 million. The micro-enterprises referred to in the BaFG shall be PPC only as long as: **Less than 10 persons** (V-28). The 100 orders per day remain the peak load for design, not the average. |
| Customer mix | about 90% companies, 10% private individuals |
| Staff | Wolfgang Preier (Admin) and **Staff** (confirmed 8.12.2026, O-54); roles and rights per person in the Admin app, employee data protection at delivery (V-30) |

Inferred from this:
- up to 10,000 new pages per day (changes in prices), only the affected page
- Media roughly 4 to 12 GB (images in two sizes as WebP/AVIF, 3D models as GLB)
- Load test: 100 orders in one hour, 50 simultaneous visitors, top points in newsletter shipping

## Enterprises

| Indication | Value |
|---|---|
| Holder | Ing. Wolfgang Preier, sole proprietor of Penguin Power Communication (PPC) |
| Seat | Sportplatzgasse 3, 7441 Pilgrim's Village |
| UID | ATU44653709 |
| Trade authority | Oberpullendorf district team; member of the WK Burgenland |
| Industry | GISA 10457535 Trade and agent trade; GISA 10457719 Automatic data processing and information technology services; both free trade, site Pilgersdorf (O-28 done, extracts in drive) |
| Bank | Sparkasse (George), EBICS from 2027 (O-14), until then file exchange via George (O-87); further EBICS banks: Raiffeisen Burgenland Mitte, Bank Austria |

## Business model

| Sector | Examples | Art |
|---|---|---|
| Complete systems | Mini PCs, Laptops, Convertibles, Macs | Goods, procurement on order |
| Packages | Laptop package, Workplace package, NAS package, Server package | composed of products and services, automatically discounted ([07](07-import-preis.md)) |
| Storage and Server | NAS, server for Proxmox, Hyper-V, backup | Goods, often with equipment |
| Peripheral | Monitors, printers, keyboards, mice, accessories | Product |
| Hosting | Service, colocation (no rent, no leasing) | Recurring contract ([19]](19-abos-hosting.md)) |
| Own software | IT helpdesk, web server, Windows CMS, CMS templates, AI agent hosting | Abo ([19](19-abos-hosting.md)) |
| Services | Installation, on-site service, data erasure, disposal | Hourly or lump sum price |

No items as a marketplace, no cash. Paying methods only according to [53](53-vertriebsphasen.md).

## Private and corporate customers

In the shop, they both see the same thing. However, there are legal and tax differences that the shop automatically applies. An account is sent to the company when a UID is specified and verified or PPC releases it as a company ([20]](20-kundenkonto.md)).

| Subject | Private (consumer) | Company (entrepreneur) |
|---|---|---|
| Resignation 14 days, cancellation button | ja (FAGG) | No |
| Guarantee | mandatory 2 years, not restricted | Restrictable in GTC; Refusal obligation § 377 UGB |
| Price indication | Gross obligation | net allowed; shop shows both |
| Tax payable by EU nationals | AT 20 % for goods (pick-up/delivery in AT); for electronic services, if applicable. Tax payable by the country of residence (OSS) | with UID: tax-free delivery or Reverse charge |
| Interest on late payments | 4 % (§ 1000 ABGB) | 9.2 % points above base interest rate, 40 € flat rate (§§ 456, 458 UGB) |
| Payment on account | No | After release |
| Leasing, rent | Not offered (O-38) | Not offered (O-38) |
| AGB | more stringent control (§ 6 KSchG) | Businesses' AGB |

## Customer, tax and delivery rules

The difference between the quantity of the product and the country concerned is as follows: [53](53-vertriebsphasen.md). For personally activated direct customers, the payment is exclusively made by the direct customer line. The tax and consumer classification remains unchanged.

| Case | Value added tax | Delivery | Shipping costs | Payment: |
|---|---|---|---|---|
| Private AT, in the delivery area, from 100 € net | 20 % gross | Delivery by PPC or collection | According to delivery team ([09]](09-lieferung.md)): from 100 € free up to 30 min, from 200 € to 60 min, from 500 € to 2.5 h, above 50 €/h | Phase 3 according to Chapter 53 |
| Private AT, less than 100 € net or outside the delivery area | 20 % gross | **Package without exception** or pick up (except close range, see below) | € 25 + € 10 per kg per package | Phase 3 according to Chapter 53 |
| Company AT | 20 % net | like Private AT | like Private AT | Phase 2 after notification according to [53](53-vertriebsphasen.md) |
| Direct customer (personally activated) | like company or private | as above | as above | from phase 1 only invoice, webshop or PPC capture |
| Company EU with UID level 2, in the delivery area, from 100 € net | Tax-free delivery | only PPC delivery, single release | According to delivery stages | Account after release or advance payment |
| EU company, less than 100 € net | not available (no packages to EU countries, no collection) | – | – | – |
| Company EU, service, subscription, hosting | Reverse charge | – | – | Invoice, SEPA direct debit (B2B) |
| Company EU without valid UID | like private customer | like private customer | like private customer | online before delivery |
| EU company, collection | no delivery | Not offered | – | – |
| Private resident in EU countries, goods | 20 % gross | Pick-up or delivery address in AT | as AT | online before delivery |
| Private resident in EU countries, subscription or hosting | Tax on the country of residence via OSS once the threshold has been exceeded ([12](12-buchfuehrung-bmd.md)) | – | – | Phase 3 according to Chapter 53 |

Reasons:
1. **EU companies do not collect**otherwise there is no proof that the goods have left Austria.
2. **No packages to EU countries** because of the packaging obligations (PPWR) per destination country.
3. **Private individuals from abroad are not excluded** (Geoblocking Regulation).
4. **Destination** (default 6.12.2026, O-20 clarified; calculation modified 7.12.2026): addresses with maximum **2.5 hours average travel time from the customer's PLZ to Pilgersdorf without traffic jam** (about 200 km of road), calculated by the route service ([28]](28-eingang-sedat-cluster.md)), a technical list of postal codes generated from this list, which is recalculated every time data is updated.
5. **Delivery by PPC only from 100 € net value of goods.** Small orders of which (rare customers, walkers) go **Invariably as a package** with shipping costs. **Transfer stages** (default 7.12.206) for running customers; **Customers with acceptance contract pay no delivery costs**No matter what the effort. Season: from 100 € free up to 30 minutes travel time, otherwise 50 € per hour; from 200 € to 60 minutes; from 500 € free house up to 2.5 hours. Each customer sees its rule in the customer account ([09](09-lieferung.md)).
6. **Close-by** (maximum 30 km or 30 minutes): **Customer's request** and after **manual confirmation by the admin** PPC also provides small orders **Free** zu. This is a personal, uncalculated grace without proof of performance and without time recording. The sale itself is documented and written in the journal (BAO) like any other.
7. **Printers, PCs, laptops and servers** there is only on site with the installation and delivery, i.e. only in the delivery area; outside the shop leads to the request for quotation (O-68 clarified). The delivery costs follow for running customers here also the season; with acceptance contract free (O-72 decided).

## Functional requirements

| ID | Requirements |
|---|---|
| F-01 | Each product has several sources of supply with purchase price, stock, delivery time and conditions. |
| F-02 | Prices and storage levels are automatically updated up to hourly per product. |
| F-03 | The source of supply is a price of production, which is the price of the sale price (addition is not margin, [42](42-geschaeftsregeln-ablaeufe.md)). |
| F-04 | Discounts and surcharges per product, product group and customer; discounts per payment method only, also per product, product group and customer. |
| F-05 | Each transaction of a product is stored with batch (or date of receipt + supplier), all costs, proceeds, expenses and discounts chronologically and invariably. |
| F-06 | The application cannot change or delete journal values. |
| F-07 | Each paper receipt has a PDF; paper only exceptionally, immediately scanned and assigned. |
| F-08 | Each delivery, collection and withdrawal shall be confirmed electronically: signature of the recipient via QR code or the delivery device of the delivery agent, or parking with photo and confirmation of the delivery agent. |
| F-09 | Returns are collected free of charge; if the collection costs exceed the purchase value, they are credited and disposed of without collection. |
| F-10 | Credit without giving reasons to the selling price, in case of defect selling price + 10 %. |
| F-11 | Refunds are preferred by bank transfer to the bank account if permitted and agreed; otherwise via the original payment provider. Any payment plugin can refund. Customer credit is an offer, never a prerequisite for legal repayments ([42](42-geschaeftsregeln-ablaeufe.md)). |
| F-11a | Order limit per customer (standard € 1,000), **Cumulated** about open orders, open demands and new shopping cart; about release by PPC. |
| F-11b | Arrival control with date, time, controller and note; decision in case of damage. |
| F-11c | Deletion of the customer account at any time on request according to the rules of [39]](39-datenklassen-loeschung.md): Delete Class B and C immediately, block compulsory documents (Class A) until the end of the deadline. |
| F-12 | Monthly handover of all movements with all PDFs to the tax consultancy as BuErf package. |
| F-13 | All customer accounts with two-factor login or passkey. |
| F-14 | Package delivery only within Austria; each package with content, materials and weight in the journal. |
| F-15 | Websites static about seda. |
| F-16 | Dynamics only via own services behind sedat as the only public entrance (O-60); no secrets and no business logic in the browser. |
| F-17 | Administration as a Windows app that only works via Admin API and Admin-MCP. |
| F-18 | Import modules and Crawler as Linux binaries in Rust; no Python, no PHP. |
| F-19 | All connections with hybrid, post-quantity secure key exchange; seal hybrid signed. |
| F-20 | Phase 1 only personally activated direct customers on account. Phase 2 additionally registered companies with invoice, direct transfer, SEPA direct debit and credit card via Stripe. Phase 3 additionally running customers and private customers with direct transfer and SEPA direct debit without online limit as well as card, Klarna and PayPal via Stripe up to and including 1,000 € gross per order. The relevant factor is [53].](53-vertriebsphasen.md). |
| F-20a | Hard online limit for card, Klarna and PayPal via Stripe in addition to F-11a, no exception by customer release; direct transfer and SEPA direct debit without online limit. |
| F-21 | Tickets in the external ticket system, linked to customer, order and device; tracking of shipments and orders in the account. |
| F-22 | MCP interface (anonymous) for search, product information, comparison, delivery area, compatibility and preparation of a shopping cart. |
| F-23 | Each function, API and MCP tool is automatically testable. |
| F-24 | All mandatory information per product is generated from product data; no publication without mandatory fields. |
| F-25 | Subscriptions and hosting (service, colocation; no rent, no leasing) with contract, recurring invoice, renewal, termination and service blocking. |
| F-26 | SEPA mandates (CORE and B2B), SEPA direct debit, refunds by SEPA transfer. |
| F-27 | Ordering with steps, default interest and customer lock-off in case of non-payment. |
| F-28 | EU-OSS: place of benefit, country of residence tax rate, threshold, reporting data. |
| F-29 | Invoice, credit, delivery note and confirmation as PDF/A from graphically designed templates; invoice additionally as e-invoice (ebInterface 6.1, Peppol). |
| F-30 | Create packages from existing products in the admin app, automatically get them off-priced. |
| F-31 | Compatibility check on product page and in shopping cart. |
| F-32 | Delivery time forecast for product selection and in the shopping cart, not in overviews. |
| F-33 | Issue price comparison feeds; record market prices of suppliers, portals and competitors and show them in the admin app. |
| F-34 | Newsletter, price and availability alerts with double opt-in, lockable and erasureable in the account at any time without query. |
| F-35 | Customer file: all activities, purchases, receipts, tickets, contracts and devices with serial numbers, as long as the account exists and receipts until the end of their legal period; **Life only at customer's choice** ([39](39-datenklassen-loeschung.md)). |
| F-36 | Public seal of the journal. |
| F-37 | Statistics exclusively from server logs, no cookies except technically necessary. |
| F-38 | Data erasure and disposal as a service with deletion proof: mobile phones, tablets and peripherals free of charge; PCs, notebooks, servers, NAS 105 € net per data carrier; disposal from 10 kg 50 € net (O-35, [10]](10-rueckgaben-guthaben.md)). |
| F-39 | Complete code and documentation released as open source. |

## Non-functional requirements

| Sector | Requirements |
|---|---|
| Regularity | §§ 131, 132 BAO: complete, correct, timely, unchangeable, kept per document type (7 years, OSS 10 years, [39](39-datenklassen-loeschung.md)) |
| Testability | Independent public audit programme |
| Data protection | Personal data separated from the journal, deletion concept ([22]](22-datenschutz.md)), only necessary cookies |
| Memory | seda never exceeds its budget; validation refuses to exceed its content |
| Availability | Failure of import, crawler, price service or AI does not stop the sale; database see default model [40](40-ausfallmodell-integritaet.md) |
| Independence | each third party component replaceable; payment provider via adapter |
| Testability | Test clock, test double for all partners, no test functions in production builds |
| Maintenance | a person can build, test, deliver any component |
| Openness | no secrets, customer data or access data in the repository; anything else public |
| Accessibility | WCAG 2.2 AA as a target ([23]](23-gestaltung.md)) to examine BaFG per service and product according to O-27, V-09 and V-28 before the first tender concerned |

Co-author: OpenAI Codex
