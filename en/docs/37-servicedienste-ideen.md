> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/37-servicedienste-ideen.md)

# 37 Service Services: System Directory, Zero Touch Reorder, AI Offer Configurator

> **Binding (since 1.0.5):** The "Digital Twin" is now **‘PPC system directory** (Lifecycle and safety overview); Green/Orange/Red/**Grey** with date and source of the last test ([42]](42-geschaeftsregeln-ablaeufe.md), section 10). The report no longer contains its own hash; it is checked by a separate signed manifesto ([40]](40-ausfallmodell-integritaet.md)). New ideas are in the [Extension catalogue](43-erweiterungskatalog.md).

**Default (7.12.2026):** Three ideas are planned. All three build on existing parts: device file with serial numbers ([20](20-kundenkonto.md)), update periods according to VGG and CRA ([24]](24-rechtstexte.md)), DYMO labels ([09](09-lieferung.md)), packages and storage ([07](07-import-preis.md), [35](35-verkauf-firmenfunktionen.md)), local AI ([34](34-ki-lokal.md)) and request for a quotation (SV-02).

## 1 "PPC system directory": service subscription for corporate customers (previously "Digital twin")

### Performance

A B2B subscription (proposal) **19 € net per month and company**, O-70) for corporate clients. Once in a quarter, the shop automatically generates a **"IT Security and Update Report** as PDF/A for the management and the NIS-2 documentation. It shows which devices of the company still receive security updates and which should be replaced.

**Explicit indication (default 7.12.226)**, on the subscription page, in the cash register, in the terms R-46 and on the first page of each report:

> The Appendix List is **a report**. It shall contain: **no updates** and no maintenance. PPC is happy to provide the insertion of updates, maintenance and replacement **separately** an.

Each report therefore ends with the section "What we can do for you" (update service, maintenance contract, replacement offer) with a link to the request for quotation.

| Part | Contents |
|---|---|
| Equipment inventory | all devices from the device file: purchased by PPC (automatically, with serial number from the journal) and **existing installations and external equipment** (see ‘Recovering inventory facilities') |
| Maintenance contracts | per device: contract available yes/no, provider, duration, end; notice at expiration in the next 90 days |
| Update status per device | **Green**: updates promised for more than 12 months; **Orange**: End of updates over the next 12 months; **Rot**: no more security updates, **Grey**: Unidentified or untested. Show source and check date |
| Source of the update end | Manufacturer's specification for **Support period** (CRA Art 13: Manufacturers must specify it from 11.12.2027; until then from manufacturer pages, data sheets and supplier feeds), update period according to § 7 VGG, operating system life cycle (e.g. B. Windows versions, firmware); any specification with **Source and date** |
| Guarantee, guarantee | End of each device from the journal and manufacturer data |
| Maintenance history | Tickets, repairs, updates by PPC from the Journal |
| Recommendation | each red/orange device a suitable replacement from the range with price from ppc-core; from this a **Draft offer** |
| Executive summary | Number of green/orange/red/grey, cost of recommended replacement, change compared to the previous quarter; short text of local AI (marked, Art 50 AI-VO), all figures from the data, never from AI |

### Inventory of existing assets (default 7.12.2026)

The list of annexes also includes the following: **Installations that already exist at the customer's disposal**, i.e. devices that were not purchased from PPC. The customer account will be sent to: **Other equipment** extended:

| Field | Contents |
|---|---|
| Device | Type (PC, laptop, server, NAS, printer, network, firewall, software/license ...), manufacturer, model, serial number, firmware and/or license. Operating System Version |
| **Date of purchase** | Date (or month/year, if not known) |
| **Source** | where purchased (dealer, manufacturer, takeover, leasing resettlement ...), optionally invoice number and receipt as PDF |
| **Maintenance contract** | yes/no; provider (PPC or third parties), contract number, service (e.g. B. On-site, Next Business Day), start, end, extension; PDF document |
| Guarantee | Manufacturer guarantee or extended warranty with end |
| Location, user | optional, freely selectable (customer's personal data, order processing) |
| Status | In operation, reserve, retired (with date) |

**Method of recording:**
1. The customer himself enters into the account, individually or several devices of the same kind at once.
2. PPC records on-site with the delivery page (serial number by camera, photo of the type plate), if desired as a service after expense (105 €/h).
3. PPC takes over an existing list of customers in the Admin app (separated from the CSV shopping basket according to O-84).

Foreign devices are located in the device file separately from the devices purchased from PPC ("foreign device, customer information"). They are not booking data, do not enter the journal as a sale and are deleted at any time upon request. Changes are logged (GERAET_ERFASST_DURCH_KUNDE, GERAET_GENERAL, GERAET_ENDERED).

### Procedure

1. Quarterly run on the first working day of the quarter (configuration); generates the report with ppc-docgen per subscription customer (typest template, PDF/A-3b).
2. **Seal:** After completion of the PDF, the file has been displayed in a separate signed manifest according to Chapter 40. The report does not contain a hash of its own. O-71 remains open.
3. Report in the customer account under "Reports", mail to the recipients stored in the account (e.g. B. Management), event REPORTS.
4. **Follow-up contracts:** A red/orange device is used **Draft offer**. The Admin app shows all drafts for inspection; only after PPC approval the offer goes to the customer (no automatic order, no automatic mail with price without release). Remembrance of warranty and update end 90 days before.

### Settlement and law

| Point | Definition |
|---|---|
| Contract | Software subscription in the sense of [19](19-abos-hosting.md), only for companies (B2B), monthly announcement at quarter end (proposal), settlement via SEPA-B2B direct debit or invoice |
| Conditions | new legal text **R-46 "Special conditions List of installations"**: report is an information based on the available manufacturer's data, **none** Confirmation of NIS-2 conformity, no liability for incorrect manufacturer information; Customer data (devices registered by the customer) are order processing, if personal data (user names) are included → AVV (R-25) |
| NIS-2 | PPC selbst ist voraussichtlich nicht erfasst (Kleinstunternehmen, [recht/](../recht/README.md)), customers who are under the **NISG 2026** The Commission has been working on the following proposals: The report is a building block for this, not the whole obligation. That's how he's advertised. |
| Data protection | Device data with user or location information are personal data of the customer; processing only for the report; deletion with end of contract plus 90 days, documents remain |

### Effort

Round **one module week** (week 21): Collection of existing equipment and equipment with purchase date, source and maintenance contracts, data fields "End of support" and "Source", quarterly run, typest template, seal and test page, draft proposals. Running effort: maintenance of update ends for external devices; for 1,000 articles and customer devices outside the range estimated 1 to 2 hours a month, partly prepared by local AI (proposal, release by PPC).

## 2 "Zero touch reordering" by QR code on the device or shelf

### Procedure

1. When selling a printer (or if desired for a toner shelf), the Admin app prints an additional **DYMO label 11354** with penguin QR and the text **"Toner empty? Scanning for reordering**.
2. The QR code contains only `www.ppcshop.online/n/<Code>`; the code is not available and belongs to **a device in the device file** (or a shelf with a stored list of items).
3. The customer scans with the normal mobile camera and lands **without app** on the mobile order page with **Preselected suitable consumables** (Toner, drum, ink). The assignment comes from the compatibility table ([07](07-import-preis.md)), if there is original and compatible, the customer chooses.
4. Registration and confirmation with **Passkey** (Face ID, fingerprint); no order without account (SV-01). If the passkey is only stored on the PC, the login via mobile phone QR is via the passkey procedure of the browser (Hybrid).
5. Delivery address, payment method and quantity are from the account or last order; the customer typed "Order with payment obligation" . Mandatory information (§ 4 FAGG, § 9 ECG) is also on the short page.

### Rules

| Point | Definition |
|---|---|
| Who may order | only registered users of the company to which the device belongs, with the right to "order"; **Budget and clearance** apply as usual (SV-05) |
| Scanning strangers | see only "Consumer material for device ..., registration necessary; no customer data |
| Double order | Note if this device has already been ordered in the last 14 days |
| Notification | normal delivery rules ([09](09-lieferung.md)) small quantities below 100 € net as package, with reference to the season |
| Replace Label | lockable in the admin app or account and reprintable (old code will be invalid) |
| Journal | Channel `qr-nachbestellung`, event ACCESS_CODE_CALLS OR _GESPERRT |

### Effort

Round **three days** in week 21: code management, mobile order page (same cash register, slim template), label template. Important: Compatibility table Printer → Consumables (week 15).

## 3 AI-supported "offer configurator"

### Procedure

A company customer writes in the AI search e.g. B. "We need 3 workstations for accounting, 2 monitors each, quiet PCs, including installation in Oberwart next month.

**Model and access (default 7.12.226):** The configurator runs with a **local open-weight AI on your own server** (KI-VM, [34](34-ki-lokal.md)) with access to all necessary data. The **currently best free Reasoning model optimized for text tasks** (open weights, license for commercial use). The model grabs **directly to your own MCP** to: on the tools of `ppc-mcp` (preparing catalogue, packages, shopping cart) and an internal, read-only tool profile for inventory, delivery forecast, delivery rule and additional services. Write it only the shopping cart draft and the request for quotation.

1. Die **local AI** ([34](34-ki-lokal.md)) disassembles the request in demand: quantity, type of package (workstation), features ("leise" → noise from the data sheets), accessories (2 monitors per space), service (construction), place and period.
2. She's calling **only tools of ppc-core** in: Search for features, check for inventory and delivery forecast, check delivery rules for the location (upper waiter is in the delivery area), add additional service "Einrichtung vor Ort" (Einrichtung vor Ort).
3. The result is a **Shopping Cart Draft** with justification per position ("quiet: 22 dB according to data sheet). **Prices, tax and delivery costs are calculated ppc-core**Never the AI.
4. The customer sees the design, can change and click **"Send non-binding PDF offer now**. This is the same procedure as the request for quotation from the shopping cart (SV-02): ppc-docgen creates the PDF, the AI writes the accompanying mail (marked).
5. Without registration possible (such as SV-02, with ALTCHA and quantity limit); order only with account.
6. The appointment request ("next month") is accepted as a request to PPC; a fixed appointment confirms PPC (tour planning).

### Borders and safety

| Point | Rule |
|---|---|
| Hallucination | the AI may only use items from the tool result; ppc-core rejects unknown article numbers |
| Rights over MCP | own MCP profile `ki-konfigurator`: read as above, write only draft and request; no customer data from other customers, no purchase prices, margins or suppliers; each call logs |
| Model change | quarterly check whether a better free Reasoning model is available; change only after passed test set (KI-09, AI-10 and 30 typical requests) as release after [36](36-release-zyklus-rueckfall.md), Relapse to the old model possible at any time |
| Question | AI asks for (at most two questions), otherwise it proposes contact with PPC |
| Abuse | Limitation per session and IP; no output of purchase prices, margins or storage locations |
| Capability | Request, tool calls and design are stored for 90 days (Privacy Policy added, R-06) |
| Identification | "This proposal was compiled by an AI; prices and availability are from our system. |

### Effort

Round **three days** in week 19 (together with SV-02): tool set for AI, test set with 30 typical requests (KI-09, AI-10), surface in AI search.

## Timetable and scenarios

| Week | Contents |
|---|---|
| 19 | AI-offer configurator (with companies and offers) |
| 21 | System directory and zero-touch order → **Start 5** |

Scenarios: DZ-01 to DZ-06, ZT-01 to ZT-05, AI-09 and AI-10 in [tests/scenarios.md](../tests/szenarien.md).

Co-author: OpenAI Codex
