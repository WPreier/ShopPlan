> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/43-erweiterungskatalog.md)

# 43 Extension catalogue

X-12 to X-15 are proposals from Chapter 54. Order and execution are under O-112.

New in 1.0.5 (test RV-061 to RV-068). Ideas that **not** The first two are in the race. Every idea comes into the implementation plan only when Wolfgang releases it and the start stage 5 is reduced. Existing service services (plant directory, zero-touch reorder, AI configurator) remain in chapter 37.

| Nr. | Idea | Benefits | Builds | Total expenditure (grob) |
|---|---|---|---|---|
| X-01 | **Digital product and security card** per sold device: serial number, purchase, manufacturer, warranty, update period, accessories, documentation, service history; machine readable (JSON, signed), available via the device label with permission | Client and technician have everything in one place; basis for CRA information | Equipment file, label reference (Ch. 41) | 1–2 weeks |
| X-02 | **Callback Assistant**: Match affected models, batches, serial numbers with sold devices and communicate customers | Product safety (GPSR), fast response | Journal (Charge, serial number, supplier) | 1 week |
| X-03 | **IT investment planning** for corporate customers: expected replacement requirements for 12, 24, 36 months from the installation directory | Client plans budget; PPC sees future demand | List of annexes | 1 week |
| X-04 | **Destination**: cheaper or free collection delivery on the next regular delivery day of the region | less journeys, better profitability (Ch. 42) | Delivery stages, route planning | 1 week |
| X-05 | **Virtual Customer Storage**: agreed minimum stock (toner, spare parts, standard equipment) for contract customers; reordering only as a proposal, later according to framework contract | Contractual customers' commitment | Camp, Zero Touch | 2 weeks |
| X-06 | **Verifiable customer file to take away**: complete file of equipment and documents as signed export package | Independence of the customer from PPC | Test package (Ch. 40) | Included in the start (Ch. 39 rule 5); expansion 0.5 weeks |
| X-07 | **Configuration pass** for servers and workstations: hardware actually delivered, firmware, operating system, agreed configuration, versioned | reliable maintenance and expansion | Equipment file, on-site installation | 1–2 weeks |
| X-08 | **Business simulator**: calculate new price, discount, delivery and procurement rules against anonymised historical transactions; before release, it shows affected customers, sales, cover contributions | prevents unexpected losses due to changes in rules | Journal, anonymised data (Ch. 39 Rule 8), calculation levels (Ch. 42) | 2 weeks |
| X-09 | **High-risk AI in the range** (new 1.0.11): dealer/seller Importer obligations under Art 23, 24 AI-VO (CE according to AI-VO, declaration of conformity, instructions for use and registration check, storage, notification to supplier and authority) | assortment with access, personnel or credit quality software | Manufacturer's file, AI file ([44](44-herstellerpflichten-konformitaet.md) Section 8), H-11 | 1 week |
| X-10 | **OCI punchout and cXML** (SV-07, "later", default 8.12.2026): Order corporate customers from their own purchasing system (SAP, Coupa, etc.); Shop as punchout catalog, shopping cart back to the shopping system, order via cXML or OCI | large corporate customers with purchasing system | Company account, shares, API (O-31) | 2–3 weeks per standard, connection per customer 1–3 days |
| X-11 | **Ideas from international role models and chat consulting** (Codex, 1.0.31): QR to tasks, response suggestions, comparison dialogue, consulting room, B2B share chains, return view, chat pilot P-05; **Not less than after phase 3** (default 16.12.2026), section below |
| X-12 | **Agentic Commerce (Stripe ACP + `ppc-mcp`)** (1.0.35, [54](54-tiefenpruefung-benchmark-ki-plan.md)): Open bridge between `ppc-mcp` and the Agentic Commerce Protocol (ACP, Apache 2.0) with Stripe Shared Payment Tokens for external AI purchase agents without price/compliance loss of control | Future security for AI-supported purchasing from 2027+ | `ppc-mcp`, `pay-stripe` (O-108) | 1–2 weeks |
| X-13 | **ESD Software Licenses & Manufacturer CarePacks** (1.0.35, [54](54-tiefenpruefung-benchmark-ki-plan.md)): Digital license key pool with secure key display, §-18 FAGG retrieval protocol, expiration reminder and assignment of manufacturer warranty extensions (3J/5J NBD, Keep Your Drive) to serial number | High margin without logistics costs; closes gap in IT range | Equipment file ([20](20-kundenkonto.md)), catalogue | 1–2 weeks |
| X-14 | **" Fits to my devices" badge & parametric IT filters** (1.0.35, [54](54-tiefenpruefung-benchmark-ki-plan.md): Category-specific facet filters (RAM, CPU, connectors, bearing level) out `jsonb`-Features and automatic matching of accessories/toner/docks with your own device file | Strong IT all-setting feature modeled after Digitec/Thomann | `ppc-kompat` ([07](07-import-preis.md)), device file ([20](20-kundenkonto.md)) | 1–2 weeks |
| X-15 | **B2B advance exchange & loan equipment at RMA** (1.0.35, [54](54-tiefenpruefung-benchmark-ki-plan.md)): Immediate dispatch of a replacement or loan device for B2B defect with automatic serial number tracking in device file and system directory | Minimizes downtime for business customers; strengthens service retention | Camp, RMA ([10](10-rueckgaben-guthaben.md)), instrument file | 1 week |

## X-11 ideas from international role models and chat consultation (after the private shop)

> Proposed by OpenAI Codex in ShopPlan 1.0.31 as chapter 52; **Default Wolfgang Preier 16.12.2026: on the list of ideas, at least after phase 3** (public private shop, [53](53-vertriebsphasen.md)). Not planned, not a work package.

### Six role models and the limits of transmission

Selection of internationally established shops and platforms according to the appropriate procedure. No ranking or market share statement. Sources prove the respective function. The derivations for PPC are own proposals.

| Model | Observation | PPC sample and decision |
|---|---|---|
| China · [Tencent Weixin](https://www.tencent.com/products/weixin-mini-programs/) | Small applications accessible via search and QR | On offer and delivery note QR to a concrete task. Open on the mobile phone without an app. A photo of the code alone may not disclose an order. |
| North America · [Shopify Inbox](https://changelog.shopify.com/posts/suggested-replies-are-live-for-eligible-merchants-in-inbox-powered-by-shopify-magic) | Response suggestions in the dealer dialog | Local design with sources and status, human being corrects and sends. Measure how often price, date or product statement need to be corrected. |
| USA · [Amazon Rufus](https://www.aboutamazon.com/news/retail/amazon-rufus-ai-assistant-personalized-shopping-features) | Dialogue-oriented purchasing advice | "Two 4K monitors on this notebook? Keep missing data visible. No promise of model knowledge. |
| Germany · [Shopware Digital Sales Rooms](https://docs.shopware.com/en/shopware-6/extensions/digital-sales-rooms/) | Guided presentation with appointment | For larger PC projects consultation appointment with common piece list and marked changes. To start asynchronously, so that an employee can handle several requests. |
| International · [Adobe Commerce B2B](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/purchase-orders/account-dashboard-approval-rules) | Per company structure and rule | Company purchasers applied, beneficiaries saw difference and approved. Modified SKU, quantity, address or sum requires re-examination. No self-release on mandatory separation. |
| Latin America · [Mercado Libre](https://developers.mercadolibre.com.ar/es_ar/pagos/gestionar-devoluciones) | Return data with own tracking | Return, check and cash flow with each of its own time in the account. Customer also looks after parcel arrival, who still has to act. |

### P-05 · Chat as access to the existing process

**At the earliest after phase 3.** In addition to the comparison "Question to offer these articles". The guest selects the articles and technical information he gives. No automatic access to history or orders. Before sending, preview and display response time. Outside office hours honest asynchronous request with receipt number. AP-4 passes a pseudonymous reference to the ticket service [11](11-support-nachverfolgung.md). If the receipt is not received, the request remains in the local queue and the customer sees the entrance. A second attempt does not create a second ticket.

**Adviser.** Worklist by deadline and risk, with responsible, last message, open question and next appointment. When taking over automatic answers to this case pause. Answer includes comparable maps with gross price, delivery windows, support end, compatibility reason and source. Review before transfer to the cash register. Explain and confirm changes individually. Order, payment, cancellation and cancellation remain directly accessible. Mark the cancellation statement in conversation immediately for processing and secure original receipt.

**Limits.** Account details only after registration and examination of affiliation with each call. Short-lived, revocable and limited to released article data. No personal data in QR. No card date, passkey, one-time code or password in the chat request. Annexes in the pilot. Separately secure business declarations. Treat discussion by purpose and extinguishing class from chapter 39, also test deletion run in ticket service and search index. No training usage as standard. External Messenger only after own data protection and contract verification.

**Local AI from level 4.** First, check 50 anonymized consultation cases in the background, including ten insoluble, ten with conflicting data and five without permission. Completes the 200 search and 50 mail cases from [34](34-ki-lokal.md). Before first interaction clearly identify as AI and offer a change to a human being ([Art. 50 AI-VO]](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)). Only reading tools with a narrow context. Core provides values, model formulated. Without a suitable source question. If you fail, please continue to use the form, filter and ticket.

**Decision after four weeks pilot.** Compare with previous four weeks, identify case numbers. Target at least 20% less active processing time per solved case, no higher reopening rate within seven days, no foreign data, unconfirmed actions or invented price/compatibility commitments. In less than 30 comparable cases, prolong the duration of treatment. In case of a critical error, turn off bot, pass a conversation to people and check affected cases.

**Recommended order:** X-08 (protects from errors in your own rules), X-14 (high IT benefits on existing data), X-02, X-01, X-04 (preferably for small packages/zero touch), and for demand.

Co-author: Google Antigravity (Gemini)

Co-author: OpenAI Codex
