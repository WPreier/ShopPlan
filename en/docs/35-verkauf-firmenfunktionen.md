> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/35-verkauf-firmenfunktionen.md)

# 35 sales and company functions (decisions on SV-01 to SV-24)

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-04 to A-08, A-23, A-24).

> **Binding (since 1.0.5):** CSV: the registered customer loads them into his shopping cart himself (O-84 decided). Each job has a job file with parallel sub-states; the admin app's home page is the central task list ([42](42-geschaeftsregeln-ablaeufe.md)Section 6, 7, 9).

The basis is the comparison with the European shop systems in Review 0.0.4, section 11. Wolfgang Preier decided on 6.12.2026 (23:33) on every point and on **8.12.2026 (22:31) confirmed all points again** (Version 1.0.12). Four clarifications were made: SV-07 will be **Later** implemented, SV-11 **not in the first version, but prepared**, SV-16 **currently a warehouse plus distributors**, SV-17 **follows the same procedure as SV-10**; and: **The company administrator may also grant approvals in the company account**Not just the boss. Precisely on 8.12.2026, 22:48 (version 1.0.13): **Customer admin and PPC admin are treated as the decision maker of the customer when released**; which accounts decide will be stored with the customer and displayed in the customer account. This chapter describes the implementation.

## Overview of decisions

| Nr. | Subject | Decision | Transposition |
|---|---|---|---|
| SV-01 | Guest order | **No**: Purchase only with customer account; each account will be placed before the first order **Confirmed**. Confirmed 8.12.2026: Laufkundeschaft is consciously accepted (low turnover, much effort) | below ‘Account confirmation' |
| SV-02 | Request for quotation from the shopping cart | **yes, even without registration**; local AI agent creates PDF and friendly mail | [34](34-ki-lokal.md) |
| SV-03 | Quick Order | **via API and mail** (KI reads), later phone and WhatsApp with AI; **CSV upload in your own shopping cart on the website** (O-84, 8.12.2026) | bottom |
| SV-04 | Lists of items and orders | **ja**, any number of customers; each list has a virtual article number **`<Kundennummer>-L-<laufende Nummer>`** | bottom |
| SV-05 | Budget and approvals in the company account | **ja**: Budget 0 (each order needs release), budget per employee and month (e.g. € 1,000) or per company and month; release by **Decision-makers** (accounts with deposited release rights), **Customer Admin** or **PPC admin**, all equal (8.12.2026); mail with PDF and AI text to the decision makers | bottom |
| SV-06 | Customer prices, own range | Customer prices **ja**; customized assortment **No** | available ([07](07-import-preis.md)) |
| SV-07 | OCI punchout, cXML | **Later** (8.12.2026): not in the start, intended for later versions; should individual customer connection be needed | Extension X-10 ([43](43-erweiterungskatalog.md)) |
| SV-08 | Vouchers and promotional codes | **ja**: each voucher is a **Virtual Article Number** (credit absolute or in percent); **Action codes** The admin is only centrally attached, they apply to all (e.g. B. `BlackFriday27`, `Muttertag28`: −10% on everything for one day) | bottom |
| SV-09 | Scaled prices | **yes, only from quantities over 10 pieces** | bottom |
| SV-10 | Accessories, "fits to it | **necessarily**: initiated by admin (RAM to PC, paper to printer) and supplemented by AI from the purchase behaviour; **applies equally to additional services** (SV-17) | [34](34-ki-lokal.md) |
| SV-11 | Product comparison | **Comparisons** for PC, laptop, server, NAS, printer; **not in the first version, prepared for the next version** (8.12.2026): Feature templates and values in the catalog from start, display in the next version | Downstairs, O-66 |
| SV-12 | Evaluation | **yes: 1 to 5 penguins** and text evaluations, visible to everyone | bottom |
| SV-13 | Search | **AI-supported with local model** (ollama) and daily updated RAG | [34](34-ki-lokal.md) |
| SV-14 | Languages | **All living European languages, except Bulgarian and Greek (script), and except Esperanto and Latin** (23 December 2026) | below |
| SV-15 | Route business | **No** | – |
| SV-16 | Storage | **currently a warehouse (Pilgersdorf) and distributors** (8.12.2026); the data model can be used as a multiple carrier and storage location, distributors as **External storage locations** | bottom |
| SV-17 | Additional services | **same procedure as SV-10** (8.12.2026): additional services are offered like accessories in the block "fits to it", maintained by the admin and supplemented by the AI; **Additional benefits for each article** (Toner: disposal and installation, printer cleaning ...); **Printers, PCs, laptops, servers only complete with set up and free home delivery on site**, optional additional services | bottom |
| SV-18 | Purchase, payment | **no theme for the shop**, negotiated individually | – |
| SV-19 | Rules for processes | **each sequence is fixed and documented and visible in the admin app**; change itself perhaps later | bottom |
| SV-20 | Mail Templates | **creates the AI**; one does not fit, another is chosen | [34](34-ki-lokal.md) |
| SV-21 | Operating hours | Shop **24 × 7**; personal address **Mon to Fr (working days) 9 a.m. to 5 p.m.**; with AI agent again 24 × 7 | bottom |
| SV-22 | Marketplaces | **No** | – |
| SV-23 | Multiple delivery addresses, packing stations | **Yes, both** | bottom |
| SV-24 | Basic price | **not currently available** | Note below |

## Account confirmation (SV-01)

Only who has an account can order **and** The Commission has confirmed that the View, search, create lists and request offers goes without confirmation.

| Type of customer | Ways of confirmation (one is sufficient) |
|---|---|
| **Private** | (1) **manually by an admin** (z. (e.g. after recall), (2) **via WhatsApp** (Customer sends an displayed code to the WhatsApp number of PPC; the number must match the given phone number) (3) **by AI call** (later: the AI agent calls the specified number, calls itself as AI and has a code confirmed) |
| **Company** | (1) **manually by an admin**, (2) **via WhatsApp** as above, (3) **with UID**: valid UID in level 2 with appropriate name and address |

**Display:** These are exactly the ways to register, in the account ("Your account has not yet been confirmed. That's how it goes: ... Until confirmation, the order button shows the reason instead of "Order with payment obligation".

Journal: CONTO_BESTATE with way (ADMIN, WHATSAPP, AI_ANRUF, UID), time and admin of the person.

## Request for quotation from the shopping cart (SV-02)

1. "Request a quote" button in the shopping cart, **without registration**: Name, company (optional), mail, telephone (optional), note; ALTCHA against abuse; maximum 3 requests per mail address and day.
2. ppc-core generates the offer with number, positions, prices (for unknown customers the public prices), validity (proposal 14 days, "without obligation"), and the additional services; ppc-docgen the PDF/A.
3. ppc-ki writes the accompanying mail ([34](34-ki-lokal.md)), M-Con shipped.
4. Acceptance via a link: without an account, it leads to registration; after confirmation (SV-01) the offer is ready as a shopping cart.
5. Offers over 1,000 € and offers with notes go before shipping to the release of the admin app.

Journal: ANGEBOT_ANGEFRAGT, ANGEBOT_ERSTELLT, ANGEBOT_ANGENOMMEN, ANGEBOT_ABGELAUFEN.

## Quick Order (SV-03)

| Weg | Procedure | Security |
|---|---|---|
| **API** | signed order interface for companies (O-31), via MCP or REST | Keys per company, releases as in the account |
| **Mail** | Customer sends item numbers and quantities `bestellung@ppcshop.at`; ppc-ki reads, ppc-core lays **only one draft (order list "draft")** in the account; the customer receives a link and orders after registration with passkey; **the admin is informed about every mail order** | Mail alone never triggers an order (senders are counterfeit); unknown senders get only one note |
| Telephone, WhatsApp | later with AI agent, same rule: only design, order in account | – |
| **CSV (8.12.2026, O-84)** | the registered customer loads a CSV file (item number, quantity) **even on the website in its shopping cart** high; no CSV by mail; the customer sees the shopping cart and orders as usual | the file is not considered as checked; only article number and quantity are read, size and number of lines limited, no formulas |

## Lists of items and orders (SV-04)

| Point | Definition |
|---|---|
| Number | any number of lists per customer (for companies per user and shared for the company) |
| Number | Virtual Article Number **`<Kundennummer>-L-<laufende Nummer>`**, z. B. `K10042-L-3` |
| Use | change whole list in the shopping cart, individual positions, quantities; the number can also be in an email or API order |
| Prices | always current from ppc-core, not frozen |
| Journal | only when ordering (lists themselves are not business incidents) |

## Budget and clearance (SV-05)

| Budget type | Effect |
|---|---|
| **Budget 0** | each user's order needs a release |
| **per employee and month** (z. B. 1.000 €) | Orders up to the rest of the monthly budget go through immediately |
| **per company and month** | common pot of all buyers |
| Order limit 1.000 € per shopping cart ([08](08-zahlung.md)) | the limit of **PPC** and needs the release by PPC |

**Release (default 8.12.2026, 22:48, version 1.0.13):**

| Wer | may release | Basis |
|---|---|---|
| **Decision-makers** of the customer | ja | Account with the feature **Right of release**, deposited with the customer; the owner has it at the installation, other accounts receive it from the owner or from the PPC admin |
| **Customer Admin** | Yes, equal to the decision maker | Role admin in the company account ([20](20-kundenkonto.md)) Customer admins are rarely the decision-makers, but may release |
| **PPC admin** | Yes, equal to the decision maker | personal agreement with the boss of the customer; clause in the terms and conditions for entrepreneurs (R-03, [24](24-rechtstexte.md); Release in the admin app with admin level 2, audit entry |
| Orderer, accounting, reader | No | – |

1. **Visible in the customer account:** The page "Dismissals" in the company account shows, **which accounts have the right to share** (Name, role, since when, entered by), and the firm note: "All customer admins and PPCs can also place shares on the order. Any change to the release right is a journal event (RELEASE RIGHT_ENDERED) and goes as an email to the owner.
2. **Notification:** The mail with PDF of the order and friendly AI text goes to the **Decision-makers**; Customer admins only get them if they set this in the account. PPC admins see open releases of their customers in the admin app's task list.
3. **Decision:** The link after registration with Passkey (customer) or in the admin app (PPC) will be used to release the application, which is rejected on the grounds. The first decision is valid, the others see it immediately.
4. **Can be understood:** The journal notes that: **who** The Commission has decided (user and type: decision-makers, customer admin, PPC admin). The order and the mail to orderers and decision-makers show it in plain language, e.g. ==References====External links==* Official website
5. **Order:** Anyone who orders himself cannot release his own order unless he is the only authorized person of the company. If a PPC admin orders on behalf of the customer, another authorized person releases.
6. **Deadlines:** Reminder after 2 working days; after 14 days the request for cancellation. Journal: REQUEST FOR COMPLETED, RELEASE_RELEASE, RELEASE_RELEASE_RELEASE, RELEASE_RELEASE (separate from ORDER RELEASE_* of the PPC order limit which only grants PPC).

## Vouchers and promotional codes (SV-08)

| Art | Definition |
|---|---|
| **Voucher** | own virtual item number; value **Total** (z. € 50) or **%**; redeemable in the shopping cart as credit position |
| **Action code** | The name of the company is the name of the company. B. `BlackFriday27` −10 % on everything, valid on one day; terms (period, excluded items such as vouchers and additional services, minimum value) per code |
| Combinability | maximum one promotional code per order; vouchers in addition |
| Price indication | who advertises with a discount ("−10% on everything), must be considered as a reference to the **lowest price of the last 30 days** The cash register calculates the amount of the cash from the Journal. |
| Value added tax | The most common value vouchers sold are: **Multipurpose vouchers** (Does not need to be redeemed until the deposit is made); discount vouchers are a discount. Vote with the tax consultation (V-01, O-67) |
| Journal | GUTSCHEIN_AUSGEGEBEN, GUTSCHEIN_EINGELOEST, AKTIONSCODE_ANGELEGT |

## Scaled prices (SV-09)

Only season **from quantities above 10 pieces** (z. For example, from 11, from 25, from 50), per article or article group. The product page shows the season only for articles that have one. Payment method discounts and customer prices also work according to the fixed order in [07](07-import-preis.md).

## Comparisons (SV-11): prepared, display in the next version

**First version:** Features templates (point 1) and values (point 2) are part of the catalogue from week 4 onwards, so that the data are collected from the beginning. **Next version:** Display (point 3), after tuning the design (O-66).

1. Each article group (PC, laptop, server, NAS, printer) has a **Feature template** The number of the units is the number of units. B. Processor, RAM, memory, screen, weight, ports, warranty, energy consumption).
2. The values come from the catalog features (feed, data sheet); missing values are maintained by the admin in a table view of the admin app.
3. Display: static comparison page per group (all current models as table) and selection of 2 to 4 articles for direct comparison, without cookies (selection in the address of the page).

## Assessments (SV-12)

| Point | Definition |
|---|---|
| Form | **1 to 5 penguins** and optional text; average and distribution on the product page; all texts visible to everyone |
| Who may | only customers who have the article **purchased and received** have (from the Journal); invitation by mail 14 days after delivery |
| Authenticity | Since the EmpCo implementation, the shop must indicate: **whether and how** he checks the authenticity: Note "Only buyers of this item can evaluate "at any valuation ("verified purchase) |
| Publication | **all** Reviews, including negative; deleted only illegal (insulting, personal data, advertising) according to fixed rules that are public ([24](24-rechtstexte.md)), no reviews purchased, no consideration |
| Answer | PPC can reply publicly |
| Name | First name and initial letter or "company customer"; customer chooses |
| Journal | ASSESSMENT_ASSESSMENT_REFERRED (reasonably) |

## Stores, Stores, Availability (SV-16)

| Definition | Meaning |
|---|---|
| **Storage** | Location with address: **currently exactly one (Pilgersdorf)**, confirmed 8.12.2026; further legible. Relocation with transit, choice of warehouse during shipping and inventory per warehouse are only built with the second warehouse (2 to 3 days, [38](38-mehrere-laeger-aufwand.md)) |
| **Location** | Place in the camp (shelf, compartment), optional |
| **External storage** | any **Distributor** is an external warehouse location; inventory and delivery time come from its feed |
| Availability | per item: own stock per stock, reserved, free; external stock per distributor with delivery time; the delivery forecast ([07](07-import-preis.md)) takes the fastest source |
| Relocation | between Lägeren with scan; Journal ENVIRONMENT |
| Serial number | each unit has exactly one place of storage; goods are booked in one place of storage |

## Additional services (SV-17)

**Same procedure as accessories (SV-10, specification 8.12.2026):** The two types of accessories and additional services are: **Supplement**. The admin will install them per article group or article, the AI will propose more from the purchase behavior (only as a proposal in the admin app, [34](34-ki-lokal.md)), and the product page, the shopping cart and the offers both show in the same block "fits to it". Mandatory services (point 2) appear as included and not selectable.

1. Any article may: **Additional services** have maintained per article group with exceptions per article. Examples: toner → installation, disposal of empty cartridge, printer cleaning; monitor → installation, calibration; network → setup; paper → none.
2. **Printers, PCs, laptops and servers are only available completely**: Establishment and **On-site delivery** are not selectable; the facility is included in the price, the delivery costs follow since 7.12.2026 for running customers of the **Transfer stages**; Customers with acceptance contract do not pay any delivery costs ([09](09-lieferung.md), O-72). The company is also known as the "S.A. B. Data transfer, training, old device with take, data deletion).
3. Additional services are positions with own item number, price net plus. VAT (hour rate 105 € or flat rate), appear on the invoice and are proven by the time recording of the delivery page.
4. "On site is delivery by PPC itself. These equipment is therefore only available in the delivery area (about 200 km of road or 2.5 hours of journey time, [01](01-anforderungen.md)), the shop leads to the request for quotation (O-68 clarified).

## Making processes visible (SV-19)

Each process (order, payment, release, delivery, withdrawal, return, reminder, subscription, offer ...) is in the code as **State Model** (States, transitions, triggers, mails, journal events). From this a description arise during construction:
- the expiration view in the admin app (diagram and list of steps),
- the documentation in the repository,
- test cases for all transitions.

This will never allow documentation to deviate from the code. Change by the admin is not planned for the time being.

## Languages (SV-14)

Decision by Wolfgang Preier of 23 December 2026, extended the same day: all living European languages, except Bulgarian and Greek because of the script, and except Esperanto and Latin. 31 languages are in place: the 22 official languages of the EU in Latin script, plus Norwegian, Icelandic, Luxembourgish, Albanian, Bosnian, Serbian (Latin script), Turkish, Catalan and Galician.

Languages in other scripts (for example Ukrainian, Macedonian) and smaller regional languages (for example Basque, Welsh) are not included. Leaving out the smaller regional languages is an assumption, and they can be added.

| Area | Status PPCShop 0.8.31 |
|---|---|
| Test shop, seal page, administration | translated into all 31 languages |
| Program messages, documents with e-invoice | German and English |

Native speakers must review the translations before sales start in a language. Journal, hash contract and seals are not translated. Details and scope: [Languages in the PPCShop repository](https://github.com/WPreier/PPCShop/blob/main/en/docs/sprachen.md).

## Operating hours (SV-21)

| Point | Definition |
|---|---|
| Shop | 24 hours, 7 days |
| Personal | Monday to Friday on working days, 9 am to 5 pm; display in the foot of each page and in the app ("Now accessible" or "from Monday 9 am") |
| Outside | AI search answers questions; requests are accepted as tickets; from telephone and WhatsApp agent 24 × 7 |
| Company leave | Enter the admin app; postpone delivery forecast and show a note; orders remain possible |

## Delivery addresses and packing stations (SV-23)

Any number of delivery addresses per account (for companies per location). **Packing stations and pick-up points** are as delivery address for **Package delivery** possible. They are not selectable for items with installation and delivery on site (SV-17) and for handover with signature.

## Basic price (SV-24)

No basic price at present. Note: If goods are sold by length or quantity (e.g. B. Cable as a piece of meter, toner in packages with different contents), the price award law requires the basic price. The catalogue field is provided; the page template shows it as soon as it is maintained.

Scenarios: UK-01 to UK-20 in [tests/scenarios.md](../tests/szenarien.md).
