> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/07-import-preis.md)

# 07 Catalogue, import, price, packages and market prices

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-13, A-14, A-25, A-26).

![Import and pricing](../../diagramme/06_import_preis.png)

The distributors and their accesses are supported by PPC itself. The plan describes the technical side.

## Import Modules

Each source gets its own Rust-Binary `ppc-feed-<name>` or a format module with configuration. A common Crate provides:
- Retrieve via HTTPS, SFTP and REST
- Read in CSV, XML, JSON and EDIFACT (PRICAT, ORDERS, DESADV, INVOIC)
- Staging, running protocol, lock

| Property | Transposition |
|---|---|
| Schedule | systemd-Timer per feed, up to hourly; `RandomizedDelaySec`, `Persistent=true` |
| Procedure | Retrieve → Archive raw file with hash → Staging → Plausibility → Acquisition |
| Plausibility | Price jump over threshold, missing mandatory fields, negative stock, file significantly smaller than usual: run is stopped, message in the admin app |
| Allocation | EAN, manufacturer's number, dealer's number; AI suggestions only for confirmation |
| Security | own system user, access data as systemd-Credentials, network only to dealer addresses |
| Error | Alarm over M-Con; the old stand is valid until twice the interval, after which the offer is outdated. No flat-rate lock has been decided after two hours. AP-9 requires O-111 |
| Order from the dealer | Supplier orders from ppc-core over the same connection (REST, EDIFACT ORDERS or mail template) |

## Product data for mandatory data

| Field | Source | Obligation to: |
|---|---|---|
| Manufacturer: name, trademark, postal and e-mail address; person responsible in the EU | Manufacturer, distributor | GPSR Art 19 |
| Product ID, illustration, warnings English | Manufacturer | GPSR Art 19 |
| Energy label, product data sheet (monitors) | EPREL, supplier | VO 2019/2013 |
| Power supply yes/no, charging power, USB PD | Manufacturer | RL 2022/2380 |
| Industrial durability guarantee | Manufacturer | RL 2024/825 |
| Update period of the software | Manufacturer | § 7 VGG |
| Battery included, type | Manufacturer | Battery Regulation |
| Weight incl. Packaging, packaging materials | Dealer, measurement | Package price, PPWR |
| Compatibility features (see below) | Manufacturer, admin | Compatibility check |
| Pictures, 3D model, description | Manufacturer, own recordings | Product page |

## Source selection and calculation

Only confirmed, current and available offers count. **Since 1.0.18** first after **Supplier category** (preferred, only if necessary, avoid), only within the category according to date and price; the calculation is based on the supplier that this rule would choose (proposal O-99, [48]](48-admin-aufgaben-lager-lieferanten.md)). **Correction 1.0.5:** Among the sources that comply with the promised delivery date, the lowest effective purchase price wins; none holds the date, the fastest ([42]](42-geschaeftsregeln-ablaeufe.md)Section 4). Without a valid source, the product is "not available at present".

```
Effektiver EK   = EK netto + Zuschläge des Distributors − Rabatte und Boni des Lieferanten
Gestehungspreis = Effektiver EK + Zoll + Transportkosten (Anteil je Einheit) + Paketsteuer bzw. Paketabgabe (falls anfällt)
Listenpreis netto (roh) = Gestehungspreis × (1 + Aufschlag %) ± Produkt-/Gruppenrabatt
Mindestaufschlag: Listenpreis netto ≥ Gestehungspreis × (1 + Mindestaufschlag %)   (Aufschlag ≠ Marge; Marge: VK = Gestehung ÷ (1 − Marge), Kap. 42)
Rundung:        Bruttopreis aufrunden, Form je Artikelgruppe: „…9,90“ (Standard), „…,90“ oder Cent; Netto = Brutto ÷ (1 + anwendbarer Steuersatz), bei 20 % also ÷ 1,20
```

**Decided 10.12.2026 (Wolfgang Preier):** Accessories and other cheap items get their own product group with rounding "...,90" so that e.g. A cable of 3,20 € does not jump to 9,90 €.

**Default (6.12.2026):** The storage costs and internal costs (handling, installation, administration) are: **Not offset or taken into account**. The price of production contains only the four components above; each is individually listed in the journal (ZUGEORDNET). Services such as furnishings are own items with own price.

## Arrival and inspection of goods

Each incoming unit passes through a **Entry of goods** ==References====External links== App with roll stock):

| Step | Contents | Journal |
|---|---|---|
| Receipt of goods | Supplier, delivery note, batch number; missing it, **Date of receipt and time** as replacement batch; serial number scan; attach QR label | WARENEINGANG |
| Control | **Date, time, inspector** (announced person, passkey), result "all right" or "not all right"; if there is a deficiency **Note** and photos (damage, missing accessories, wrong article) | EINGANGSKONTROLLE |
| Decision in the event of damage | one of the five options below, with justification | SCHADEN_ENTSCHEIDUNG |

| Decision | Procedure |
|---|---|
| Return to supplier with RMA | Request RMA number from the supplier, wait for return, credit from the supplier (REFERENCE_SENDING, DELIVERY GOODS); forecast of the relevant order new |
| Disposal | Disposal procedure with proof ([10](10-rueckgaben-guthaben.md)); Data deletion if a data carrier is included |
| Reselling off | own article "B-Ware" with new price; the damage is described in detail on the product page, in the shopping cart and on the invoice |
| Resale unchanged with damage | same price, damage is described as above |
| (no harm) | Normal storage |

**Right:** If damaged goods are sold to consumers, the customer must be aware of the defect before the purchase **expressly and separately agree** (§ 6 para. 2 VGG); otherwise warranty claims exist. The cashier requires a check mark for each B-good position. The price may not be advertised as a strike price against the new price without complying with the rules of § 9a PrAG.

## Discounts and surcharges

| Level | Discount | Addition | Transposition |
|---|---|---|---|
| Product | ja | ja | Calculation rule |
| Article group | ja | ja | Calculation rule |
| Customer (also per item or group) | ja | ja | Customer condition |
| Payment method, per product, product group or customer | ja | **No** (§ 56 Abs 3 ZaDiG 2018) | [08](08-zahlung.md) |
| Action | ja | – | The price of the counter is only 30 days low (§ 9a PrAG) |

Order for multiple discounts: Product → Group → Customer → Action → Pay method. The highest customer discount wins, discounts of the same level do not add up. The minimum premium shall be before the payment method discount. Guarantee risk and payment costs are not counted as costs but are included in the surcharge.

## Protection rules

A new price will be automatically published if it is within ±5 % **compared to the last manually released reference price** is (correction 1.0.5), the minimum surcharge is met and no anomaly is present. **Anomaly** (since 1.0.28): price 0 or a **Jump of more than 20 %** compared to the price currently published, up and down; such a price needs **Always the manual release** (Decided by Wolfgang Preier on 10.12.2026). A jump only stops the affected article, not the whole feed run; a run is completely discarded in case of errors in the file (section "Import Modules"). Otherwise, a proposal for release is made in the admin app. Each publication creates PRICE_EXCLAIMER, emptys the price cache and re-creates the pages concerned. For up to 10 changes per day and article, ppc-pubd bundles the publication ([03](03-webseiten-seda.md)).

**Implementation status (1.0.28):** PPCShop 0.5.0 contains calculation, rounding, discount order, season, 30-day low price, protection rule, supplier choice (Crate `ppc-preis`), catalog with up to 10 images and a 3D view, price lists as CSV with format per supplier and release with admin level 3 (Crate) `ppc-katalog`, Migration 0007, Documentary document `docs/katalog-preis.md` in the repository PPCShop); 0.5.1 sets the jump threshold to 20%. **Since 0.6.0 (1.0.29):** Compatibility features and control engine (Crate) `ppc-kompat`), type of article (goods, service, subscription, package), goods can only be published with stock rule ([48]](48-admin-aufgaben-lager-lieferanten.md) §3.1), open point "Price release" for any price proposal (A-26), bar and availability K-07 (Crate `ppc-lager`, Migration 0008, Documentary document `docs/lager-kompat.md` The PPCShop repository). Open: Retrieving via HTTPS/SFTP (waits for V-10), XML and EDIFACT PRICAT, delivery time history, virtual distributor in ShopTest (work package AP-9).

## Packages

A package is a separate article from a **List of parts** existing products and services. Types: **Laptop package, Workplace package, NAS package, Server package**. They are created in the admin app.

| Property | Rule |
|---|---|
| List of parts | Products, quantities, services (e.g. B. ==References====External links== B. Monitor A or B) |
| Price | Automatic: sum of the sales prices of the components ± package discount or surcharge; minimum surcharge over the whole package; recalculation at each price change of a component |
| Availability | the package is ordered when all mandatory components are ordered |
| Supply forecast | Latest component plus setup time |
| Mandatory | taken from the components, on the package side per component |
| Journal | each unit remains recorded with its own serial number, costs and supplier; the package price is divided by the components according to the value of the sale |
| Customer circle and resignation | **Packages for companies only** (O-19, 6.12.2026); for companies no legal right of withdrawal, return only according to the GTC for entrepreneurs |

## Compatibility check

| Stage | Contents |
|---|---|
| Start | Features: Socket, memory type and clock, form factor, ports (USB-C, Thunderbolt, DisplayPort), power supply, drive bays, operating system. Result "fits", "does not fit" or "unknown", with justification. |
| Display | Product page (suitable products), Shopping Cart (warning in case of conflict), Package Editor, MCP tool `kompatibilitaet_pruefen` |
| Later | AI query in natural language. The AI proposes that the rule engine decides. Answers are marked as "AI proposal". |

**State of implementation (1.0.29, PPCShop 0.6.0):** Crate `ppc-kompat` with feature templates for 14 categories (CPU, motherboard, memory, housing, power supply, graphics card, SSD, hard disk, notebook, PC, monitor, docking station, peripherals, software; SV-11). The characteristics are as follows: `jsonb` in `katalog.artikel.merkmale` (GIN index) and are checked against the submission. The rules themselves are in the code and not in the database (rules `kompat-1`), so they are tested, versioned and signed in the release; chap. [05](05-daten-postgresql.md) "Compatibility rules in the scheme `katalog`“ ist so zu lesen, dass dort die Merkmale liegen.

| Rule | ‘Does not fit' if: |
|---|---|
| Base | CPU and motherboard have different sockets |
| Storage type, type of design | the type is not supported (COM-01) or DIMM and SO-DIMM are mixed |
| Memory clock | never; a too high clock only gives the hint "runs with maximum ... |
| Slots, maximum memory | more modules than slots or more GB than allowed |
| Form factor, graphics card length | the case does not take the motherboard or card |
| Power supply | the performance under the requirements of CPU and graphics cards **plus 75 W base load** is located; **20 % reserve** "Fits with a hint "just a little bit" |
| Drives | More drives (2,5′′, 3,5′′, M.2) than places |
| Connections | there is no suitable connection; Thunderbolt is also considered as USB-C, a newer Thunderbolt version also as older |
| Operating system | the operating system is not supported |

If a feature is missing, the result is "unknown", never "fits"; the overall result is the worst result; without a connecting rule there is no finding. Cart and package editor warn only when "does not adjust"; product page and accessory proposal (COM-02) offer only articles that **Safe** fit.

**Confirmed by Wolfgang Preier on 11.12.2026:** Base load 75 W and reserve 20% on the power supply.

## Supply forecast

From stock and delivery time per source, the measured delivery time history per distributor (order to receipt of goods), holidays, tour plan or. Package duration and setup time **expected delivery date** with span. It is shown on the product page (if you choose), in the shopping cart and in the checkout, not in overviews and search lists. Differences between forecast and real delivery flow back into the history.

**Transition to the delivery forecast (confirmed by Wolfgang Preier on 11.12.2026):** Until the forecast comes with week 9, the availability (K-07, [48]](48-admin-aufgaben-lager-lieferanten.md) §3.2) the range "available in x to y days" with x = reported delivery time of the selected supplier and **y = x + 2 days** (PPCShop 0.6.0).

## Market prices (crawlers)

`ppc-crawl` Collects comparison prices and displays them in the admin app, e.g. ==References====External links==* Official website

| Property | Transposition |
|---|---|
| Sources | Suppliers, price comparison portals, selected competitors; one configuration entry per source |
| Allocation | via EAN and manufacturer's number, otherwise manually |
| Saved | Source, provider, price gross, shipping costs, availability, time, URL |
| Timer | adjustable per source, standard daily; random delay |
| Display | Admin app: market price column, course, distance to own price; note if undercutting above threshold |
| Effect on prices | no automatic price change; only proposals (protection rules apply) |
| Rules | only publicly available pages, no registration; `robots.txt` Check the terms of use per source (O-33); prefer official interfaces or feeds; low query rate, unique identifier in the user agent; no personal data |

## Offers

| Step | Transposition |
|---|---|
| Request | Form in the shop, mail, telephone or from a package |
| Creation | Admin app: Positions, packages, services, validity, payment terms, down payment; OFFER_REQUEST |
| Dispatch | PDF/A via M-Con with link to accept |
| Adoption | online in the customer account (order button with all mandatory information) or in writing, then PPC records |
| Conversion | Offer → Order; for server projects down payment and final invoice ([12](12-buchfuehrung-bmd.md)) |

## AI Help Functions

The AI runs locally in the office and takes over assignment of dealer items, detection of anomalies, candidate lists for packages, configuration suggestions, compatibility suggestions and text drafts without environmental statements without proof. It never decides on prices, documents or legal texts, gets no personal data and has no write access.

Co-author: OpenAI Codex

The net list price is the calculation. The display form for the rounded final price shall be per market. Recalculate amounts with the tax decision of Chapter 12 and the same model of supporting evidence. No Austrian VAT is applied for reverse charge. The tax rate, rounding difference and bid revision are to be recorded when purchased.
