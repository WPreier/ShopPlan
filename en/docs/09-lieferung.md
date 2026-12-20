> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/09-lieferung.md)

# 09 Delivery

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-15, A-16).

## Types of delivery

| Delivery type | Area | Costs | Proof |
|---|---|---|---|
| Service by PPC | Region of delivery (until **2.5 hours** average travel time from the customer's PLZ to Pilgersdorf), **from 100 € net commodity value**; also EU companies abroad after release | Calling out **Transfer stages** (below); **Customers with acceptance agreement 0 €** Not minimum | Signature of the receiver (QR code or device of the delivery) or parking with photo |
| Close area on request | 30 km or 30 minutes, even less than 100 €; only on request by the customer in the cash register ("personal delivery request"), and after confirmation by the admin | 0 €, not charged | as above; no time recording, no proof of performance |
| Pick-up in Pilgersdorf | all (except EU companies) | 0 € | Signature of the pick-up |
| Austria package | outside the delivery area **and without exception every order below 100 € net** (except close-up area on request) | €25 + €10 per kg and package | Label, consignment number, proof of delivery of parcel service |

No packages to EU countries. As consignor, the PPC parcel tax does not apply (threshold of € 100 million); if it is incurred during the purchase, it is part of the production price ([07]](07-import-preis.md)).

## Delivery stages (default 7.12.2026)

Applies to: **Transport**, so all customers **without acceptance contract** (Decision 7.12.2026, O-72).

**Customers with acceptance contract** (fixed customers who have been serving PPC for years): **No delivery costs**, no matter what effort and what travel time, also under 100 € and also for printers, PCs, laptops and servers. In the admin app, this is the delivery rule "Acquisition contract: free" per customer, with contract number and validity; it always takes place during the season. The effort is nevertheless recorded internally (travel time, tour), but not charged. ==References====External links== B. Flat rate) remain possible.

| Value of goods net per delivery | Free delivery up to travel time | about |
|---|---|---|
| less than € 100 | – | **Package** (25 € + 10 €/kg), exception close range on request |
| ab 100 € | **30 minutes** | 50 € per hour journey time over the border |
| ab 200 € | **60 minutes** | 50 € per hour journey time over the border |
| ab 500 € | **2.5 hours** (free house in the entire delivery area) | – |
| over 2,5 hours driving time | – | Package or Offer (devices with set-up, O-68) |

**Travel time:** Average driving time **from the customer's postal code to Pilgersdorf**, easy route, **without traffic jam and time of day**. It is calculated once per postcode with the route service Valhalla (OSM data, without traffic data) from the centre of the postcode area and as **Fixed postcode table** stored; recalculated only when OSM update, changes are communicated to affected customers. The journey time is rounded to a full 5 minutes.

**Over-limit surcharge** (confirmed 7.12.2026, O-72): 50 € net per hour for the single journey time above the limit, calculated per quarter of an hour (EUR 12.50). This also applies to printers, PCs, laptops and servers. Example: 250 € value of goods, postcode with 90 minutes travel time → 30 minutes above the limit → 25 € net.

**Information of the customer:**
1. **Customer account → "My delivery rule**: per delivery address Zip code, travel time, the current season or „Acquisition contract: no delivery costs", and what an order costs from 100, 200 and 500 €. The page is always up to date and is created again every time you change (ZUSTELLREGEL_GEAENDERT, mail to the customer).
2. **Shopping cart and checkout**: concrete delivery costs for the address chosen and the note "still €37 until free delivery".
3. **Product page**: short note with reference to the season; logged in with the value for your own address.
4. **Legal text R-07** (shipping and delivery) includes the season and the calculation of the travel time.

## Delivery page in the browser

**Default (7.12.2026):** All mobile apps are moved to later ([25]](25-kunden-app.md)). The delivery is given **no app**, but a **simple website in the browser** (`konto.ppcshop.online/zustellung`), as well as the pages behind the QR code. The decision O-53 (native app with roll delivery) is therefore repealed.

What a browser can and cannot do determines the scope:

| Function | Implementation in the browser | Difference to the previously planned app |
|---|---|---|
| Notification | **Passkey** on the mobile phone (face ID, fingerprint); passkey identifies the delivery device, **not the device** (Device is registered separately, correction 1.0.5); only shared delivery devices; each mobile phone can be locked individually in the admin app | equal |
| **Transferr ID** | each person has a delivery ID; each delivery action is connected to the passkey confirmation (WebAuthn signature via the data of the action) | instead of own device key serves the **Passkey** as device binding; no own PKI |
| **Password safe for access** | Login data is encrypted on the server. The browser decrypts with a key that is used to decrypt the **Passkey derived** will (WebAuthn extension PRF; Safari starting at iOS 18, Chrome starting at Android 14 with Google password manager, check in week 17). Only what belongs to the current job is shown; each call is logged; nothing is saved after closing. Without PRF support: Share over the server after passkey confirmation, only for the current job. | immediately secure with PRF, otherwise slightly weaker (server sees the plain text short) |
| **Time recording with GPS** | Start and stop on the page; location at each step (start, arrival, transfer, stop) and, **as long as the page is open**, ongoing | No location with locked mobile phone |
| **Location during the journey** | every 5 minutes, **as long as the delivery page is open** (screen remains on with the wake lock function, mobile phone in the holder). If the page is too, the live tracking shows the last known point and the estimate from the tour order. | Background location no longer needed |
| List of tours | from the delivery API; navigation via link to the map app | equal |
| Scanning | QR labels and serial numbers with the camera in the browser (Barcode recognition as WebAssembly from Rust) | equal |
| Photo | Camera, reduced, uploaded immediately, not saved | equal |
| Retention, used equipment, waste batteries, data erasure | own processes with state photos and decision | equal |
| Delivery note PDF | ppc-docgen after confirmation, shipping by M-Con | equal |
| Without network | Note "no connection; no business data in the device | equal |

Different serial numbers block the transfer.

**Labour law and data protection (8.12.2026: PPC already has employees, O-54):** Before employees use the delivery page with location, GPS recording and time recording require an operating agreement or without works council the consent of each employee (§ 96 and § 96a ArbVG, § 10 AVRAG) and information according to Art. 13 GDPR ([22]](22-datenschutz.md), O-54).

## Handover and signature

### The Package Label

Each package gets when packing **a solid QR label** (see "Labels" below). The QR code contains only the address of the package page with an unresolvable package ID, e.g. B. `konto.ppcshop.online/p/7Q4M-K2XD-9RTA`.

| Who scans | What He Can See and Do |
|---|---|
| someone without permission (normal camera) | **Correction 1.0.5:** only PPC contact and note "log in for more" **No customer data** (no name, no address, no weight, no content). Name, address and mandatory information are printed on the shipping label. The package ID is random, revocable, and there is an additional one-time transfer code for the transfer ([41]](41-architektur-sicherheit-pruefung.md)Section 2 |
| **Country**, logged in to the browser with passkey (order ID) | the delivery of this package: handover, cancellation, withdrawal |
| **Country**, logged in to the browser (package belongs to his account) | Confirm receipt, return later |

The code has meaning only together with the passkey of the delivery person or with the account of the recipient. Scanning is done with the normal mobile phone camera; it always opens a website, not an app.

### Variant A: Transfer with the QR code (default)

1. The delivery device scans the QR code on the package (camera or scan on the delivery page).
2. On his cell phone the **Signing page** with delivery address, positions and serial numbers. The recipient signs there with name in letters and signature.
3. **Or:** The recipient scans **itself** The same QR code with his cell phone, log in to the browser and confirm the receipt with his passkey. A delivery phone is not necessary for this.
4. ppc-core stores signature or signature. Passkey confirmation, name, time, location, delivery ID and the hash of the displayed data; UEVERAGE. The delivery note (PDF) is sent to the customer and delivery company.

The same procedure shall apply to: **Packages via a package service** (the recipient confirms when unpacking in the browser), for the **Collection by the customer** in Pilgrim's Village (COLUME_DURCH_KUNDE) and for **Returns** (the customer scans the label on the returning package).

**Re-scan after delivery:** The page reports "This package has already been delivered.
- **Cancel service** (only the delivery and/or delivery agents) PPC, z. B. In case of confusion; on the basis of the reasons; ENTRY_STORNATED, original remains visible in the journal)
- **Return** (Recipient; starts return or return. Resignation, [10]](10-rueckgaben-guthaben.md); PAKET_ZURUECKGEGEBEN)

### Variants B and C (unchanged)

**Variant B: Signature on the delivery device** The first two are the two. The label is not printed on the label, the same signing page, the same proof.

**Variant C: Disconnect.** Only with **Storage permit** the customer (INVESTIGATION_REVENUE). Photo of the goods placed, confirmation with the delivery's pass key; RECORDED. The customer gets an email with a photo immediately.

### Without readable code

If there is no label on the package, it is not available or not readable, the package can be **Customer account in the browser** delivered (received), cancelled or returned. There will also be **The same QR code** for downloading, storing or printing.

**Proof of intra-Community delivery:** For EU companies, only with signature or passkey confirmation of the recipient (A or B), not with parking. The delivery note shall contain delivery address in the other Member State, the consignee's UID and signature.

## Live tracking and alarms

| Point | Transposition |
|---|---|
| Location | during the delivery journey every 5 minutes from the opened delivery page; is considered to be the location of all packages of the tour; is the page to, last point and estimate |
| Display | Card in the account in the browser, only for the recipient of the respective package and only during the journey |
| Estimated arrival | from location, order of tour and travel time; journey times from own route service **Valhalla** with locally hosted OSM data for Central Europe, connected via the exchangeable interface `RoutePlanner` (O-55 decided that [28](28-eingang-sedat-cluster.md)) |
| **Alarms** | The customer places them in the account, e.g. B. „**15 minutes before the package is at my house**“ oder „**30 minutes before it is at xyz**==References== B. Office); notification by mail or web push (with consent) |
| Protection of the carrier | no location before the start of the journey and after the last delivery; customers will only see the location when their package is on tour |
| Storage | Location points 30 days, then only time of handover |

## Tour planning

ppc-core forms tours per day, according to the postal code area and time window from open deliveries. The admin app shows them for release. In the morning, each customer receives an e-mail with the time window.

## Austria package

1. **Weight** including packaging per package, **exact** weighted with own balance (O-02 decided).
2. **Label and consignment number** via the interface of the parcel service (O-15, from 2027). **Until then (Proposal O-87):** Create a label in the package service business portal, record the shipment number in the admin app (checking the format per package service); the shipment status is displayed up to the interface via the link of the package service.
3. **PAKET_VERSANDT** into the journal with package ID, content with serial numbers, packaging materials and weight, parcel service and consignment number.
4. **Shipping packages** are licensed (O-04).
5. **Shipment status** is regularly queried and displayed in the account.

## Disorders in delivery

| Case | Procedure |
|---|---|
| Distributor returns later | new forecast, mail to customers with new appointment; with more than 14 days delay offer to the free cancellation |
| Distributor Cannot Deliver | other search source (price equals, margin drops); otherwise cancellation by PPC with immediate refund, mail to customers |
| Partial delivery | only with the consent of the customer or according to the GTC for companies; partial invoice only for companies |
| Residue | Position remains open, timeline in the account shows the status |
| Goods damaged arrived | Receipt of goods is refused, complaint with supplier ([10](10-rueckgaben-guthaben.md)), new forecast |

## Labels

**Default (6.12.2026):** There are **only one type of label**: a **QR code** with the **Penguin logo in the middle**, retraceable and well adhered.

| Use | The QR code leads to |
|---|---|
| Unit (at the time of receipt of goods on equipment or packaging) | of the **Article page** of this unit (`www.ppcshop.online/a/…` with units ID); the owner sees registered additional serial number, warranty, tickets |
| Package (when packing) | of the **Package Page** (see above) |

| Property | Definition |
|---|---|
| Printer | **DYMO® LabelWriterTM 5XL** (Decision 6.12.2026, O-34), 300 dpi, labels up to 104 mm wide, **directly on the LAN** (Ethernet) **Storage entrance**, currently at the business address in Pilgersdorf |
| Labels | only **Original Dymo LabelWriter Labels** (the 5XL recognizes size and type via automatic label recognition and prints only with it) |
| Unit label | **DYMO 11354** (57 × 32 mm, **Retreadable**): QR code 28 × 28 mm with penguin logo on the left, right ID in plain text and short name of the article |
| Package label | same label 11354 (a type of label in the printer, no roll change); larger removable original labels are tested with the samples |
| Package service shipping label | on the same printer: DYMO shipping label 104 × 159 mm (4 × 6 inches), PDF from the interface of the parcel service; change the roll or provide a second 5XL (decision by package quantity) |
| Code | QR code with error correction H (30%) so that the logo in the middle (up to 20% of the area) does not disturb readability |
| Drivers and software | **Windows Driver from DYMO** set up on admin PCs, printers as network printer (TCP/IP) with fixed address; the **Admin app** (WPF) draws the label itself in 300 dpi (QR, logo, text) and prints via the normal Windows print interface (`System.Printing`) the paper format of the label inlaid; **DYMO Connect** is only needed for firmware updates and maintenance. No Linux driver is necessary, because only the admin app prints. |
| Test | after printing, the admin app reads back the content of the label from its own print image (same QR content); printer status (offline, labels empty) appears in the admin app |
| Network | Printers in their own network segment of devices, accessible only from admin PCs, without Internet access ([32]](32-selbstangriff-sicherheit.md)); Firmware status in the operating manual |
| Testing Material | Check adhesion and detachability of 11354 for cardboard, foil and case in week 10 |

**Limit:** Package services require it **own shipping label** with her barcode. In the case of parcel shipping, the label of the parcel service is therefore also attached to the package. The PPC label is not working. The following shall be used for the purposes of this Regulation: B. Lithium battery characters) must also be visible as a separate character when sending a parcel; they can not only be represented by the QR code (O-56).

## Legally open

| Point | Clarification |
|---|---|
| Wholesale trade with own delivery abroad (goods and services) | WKO (O-08) |
| PPPR obligations for own delivery to EU companies | WKO (O-03) |
