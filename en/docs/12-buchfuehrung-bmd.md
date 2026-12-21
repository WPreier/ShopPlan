> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/12-buchfuehrung-bmd.md)

# 12 Accounting, BMD, supporting documents, e-bill and OSS

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-17, A-27, A-36).

> **Binding (since 1.0.5):** Storage per document type (OSS records 10 years, [39](39-datenklassen-loeschung.md)). PDF/A, XML schema and invoice profiles are checked separately, from a single accounting data model `beleg/1` ([40](40-ausfallmodell-integritaet.md)).

## Tasks sharing

PPC keeps the basic records (journal) and creates all the original documents. Tax consulting takes over in BMD NTCS accounting, VAT advance registration, summary notification, **OSS declaration** and completion. Account statements are sent from the bank to tax consultancy as chamt.053; PPC also reads them via EBICS.

![Transfer to the tax consultancy](../../diagramme/08_bmd_uebergabe.png)

## Support

| Evidence | Circle | Special feature |
|---|---|---|
| Invoice | AR | Domestic, ig Delivery, Reverse Charge, OSS |
| Advance payment account, final invoice | AR | Server projects, packages with setup; final invoice deducts down payments |
| Partial calculation | AR | only for companies, partial delivery |
| Subscription and contract accounting | AR | Performance period per item ([19](19-abos-hosting.md)) |
| Correction of accounts | GU | Reference to original invoice; never change the original invoice |
| Credit | GU | Return, defect surcharge |
| Warning | – | Evidence of money and interest |
| Delivery note, proof of delivery, deletion protocol | – | Evidence |
| Invoice | ER | Distributors, expenses, disposal, data center |

## Invoice templates (PDF/A)

Invoices, credits, reminders, delivery notes, confirmations and offers generated **`ppc-docgen`** from **graphically designed templates**.

| Property | Transposition |
|---|---|
| Engine | **Type** as Rust library: templates as text files with layout, fonts, logo, colors, tables, page break, headers and footers; data as structured input |
| Issue | **PDF/A-3b** with embedded e-bill (O-36 decided), fonts embedded |
| Design | Templates are in the repository (`vorlagen/belege/`), versioned; preview in the admin app with sample data; release of a new template version with passkey |
| Mandatory | Test before creating (§ 11 VATG): missing a feature, no proof |
| Supplements | The number of the code is the number of the code. Discount, Note Warranty, Performance Period, Notes (if delivery, reverse charge, OSS country) |
| Proof | Hash of the PDF in the Journal; template version noted in the document |

Co-author OpenAI Codex. ShopLab 0.8.19 adds editable PDF text and styles, live excerpt and full preview, level 3 passkey approval and restoration as a new version. The sample customer supports paper or isolated email, print confirmation and queue monitoring. Production integration and delivery evidence are pending.

### State of implementation (1.0.30, PPCShop 0.8.0)

Built in the repository PPCShop as Crate `ppc-docgen` (Migration 0009, document `docs/belege.md`: invoice, credit, delivery note, order confirmation, reminder and offer from a Typest template (`vorlagen/belege/beleg.typ`) as PDF/A-3b, with the same data byte for byte equal. Mandatory information according to § 11 UStG are checked before the number assignment, a faulty document does not consume a number. The documents, files and WORM notes are in unchangeable tables (`beleg.beleg`, `beleg.datei`, `beleg.archiv`), the SHA-256 of the PDF is available as `doc_sha256` in the journal and thus in the daily seal. The document numbers are RE, GU, LS, AU, MA and AN ([08](08-zahlung.md), PPCShop `docs/zahlungsreferenz.md`), "AR" in the tables of this chapter is the booking symbol for BMD export.

**Confirmed by Wolfgang Preier on 16.12.2026 (designs from PPCShop 0.8.0):**

1. Design up to PPC default ([23](23-gestaltung.md)): Word mark "PPC" with "Penguin Power Communication" instead of logo, accent color dark blue `#1f4e79`, font source Sans 3 (OFL 1.1, embedded), address field according to DIN 5008, footer with company details, bank and UID.
2. Each type of document has its own event in the journal (ACCOUNT_, GUTSCHRIFT_, DELIVERY CREATION_, ORDER_, REFERENCE_, OFFER_ REFERRED) instead of a common one.
3. Order confirmations show items, prices and the order total without payment information. Open invoices and reminders for bank transfers may include an EPC QR code. Tests with the real account omit it. Early payment discounts expire no later than the regular due date.
4. UID of the recipient from 10,000 € gross obligation and always at ig. Delivery and reverse charge; duty-free sales (category E) only with a reason for exemption in the data model.
5. The first step is "payment reminder", from level 2 "remind".
6. Peppol-UBL only with order mark of the customer (BuyerReference) and Peppol or e-mail endpoint; UBL is created separately, embedded only CII and ebInterface.
7. Scenarios: see below, BEL-03 to BEL-05 the mail scenarios remain out `tests/szenarien.md`.
8. `ppc-docgen` and `ppc-core` Rust 1.92 (type 0.15), the other Crates 1.88.
9. Example documents with real company details, but example IBAN and invented customers; the real bank connection comes from the configuration.
10. Two notifications concerning: `quick-xml` about Typest are "not affected" (no bibliographies, no foreign XML files in Typest), review until 31.3.2027.

Scenarios: BEL-01 (50 parallel invoices complete), BEL-02 (PDF/A, mandatory information, WORM, Hash) and BEL-06 (embedded e-bill, content equal to PDF) are built as tests, the CI checks with veraPDF, XML Schema and Schematron EN 16931. For BEL-07/BEL-08 there is the preliminary stage (UBL produced, tested against Peppol BIS 3). Open: Mail (M-Con) with BEL-03 to BEL-05, adapter `ppc-peppol` to ecosio, production integration of ShopLab template approval, down payment, partial, closing and subscription invoices, number format with tax advice (O-40).

## E-invoice (from start, embedded)

**Default (6.12.2026):** E-bill is **embedded**. The webshop will be fulfilling all the legal measures, regulations and laws that are known today, including those that will become mandatory only later on.

Status of the legal situation (examined 6.12.2026): Austria has a **No domestic B2B requirement yet** to the structured e-bill; the legislator is waiting. A PDF invoice is an electronic invoice if the recipient agrees (§ 11 UStG). The structured e-billing to the **Federal Government** (E-Invoice.gv.at). Mit **ViDA** (RL (EU) 2025/516) shall apply from: **1.7.2030** for intra-Community B2B transactions: structured invoice according to EN 16931 issued within 10 days; **Reporting in near real time** instead of summary notification; consent of the recipient is no longer necessary. The plan is already building this up so that only the notification is activated in 2030.

| Part | Definition |
|---|---|
| **Any invoice** | **PDF/A-3b** with **embedded** XML files (O-36 decided): `factur-x.xml` (CII, EN 16931 profile, readable by recipients throughout the EU) and `ebinterface.xml` (ebInterface 6.1, Austrian standard), both as associated files (`AFRelationship=Alternative`) |
| Check before dispatch | veraPDF (PDF/A-3b), Schematron EN 16931 and Factur-X, ebInterface Schema; missing something, no evidence |
| Companies in AT | PDF/A-3 with embedded XML via mail and account; if desired, additional via Peppol |
| Federal Government, Länder, contracting authorities | **Peppol BIS Billing 3.0 (UBL)** on **ecosio**; E-Inknung.gv.at accepts Peppol. Relapse: upload ebInterface in USP |
| Companies in the EU | Peppol BIS Billing 3.0 (UBL) via ecosio if the receiver is in the Peppol directory; otherwise PDF/A-3 with embedded XML |
| Private customers | PDF/A-3 (the embedded XML does not disturb) |
| ViDA ab 1.7.2030 | Data model already contains all fields of the digital message; reporting path is planned as soon as Austria sets it |
| Incoming invoices | Suppliers can send via Peppol to PPC; ecosio delivers it via the API to ppc-core, from there to the BuErf package |

### Peppol via ecosio (O-37)

| Point | Definition |
|---|---|
| Providers | **ecosio** (Austrian Peppol access point) |
| Connection | **Adapter `ppc-peppol`** in ppc-core via the ecosio API: send invoice, pick up delivery and error status (message level response), pick up receipt invoices, check participants in the Peppol directory. Accurate API description, test access and costs come with the offer (V-14). |
| Exchangeable | Rustic trait `PeppolZugang`; another access point only needs a new adapter |
| Journal | ACCOUNTS_PROFIED, ACCOUNTS_REFERRED, ACCOUNTS_REFERRED, INTRODUCTION_RECOMMENDATIONS WITH A hash of XML |
| Test without partner | `peppol-sim` with the same interface ([31](31-schnittstellentests-risiko.md), IF-05) |

The calculation model in ppc-core contains all fields of EN 16931. ebInterface, Factur-X (CII) and UBL are created from the same model.

### All known rules from start

The basis is the legal register in [recht/README.md](../recht/README.md). Each obligation there has a implementation in plan **and** a test scenario; obligations with a later deadline (ViDA 2030, CRA 11.12.2027) are nevertheless fulfilled from the start, as far as this is technically possible. In 0.5.4 added: Data Regulation (Data Act), Right to repair, Ecodesign Regulation, NIS-2 (Check whether PPC is affected), Digital Services Act (Check).

## BuErf package

The specification is in [bmd/buerf-specification.md](../bmd/buerf-spezifikation.md). In short:

1. One package per month: `personenkonten.csv`, `buchungen.csv`, all document PDFs flat in the same folder, control list, manifest with SHA-256, signature (via ppc-signer).
2. BMD NTCS imports via *FIBU → Book → Import bookings* (pre-recording); the file name column links the PDFs.
3. New personal accounts before via *Import PK variable*.
4. A month exported is fixed. Corrections in the next package.
5. EXPORT_BUERF with package hash, BUERF_QUIETAGE on feedback.

The optional **BuErf Bridge** remains a project of its own ([bmd/bruecke](../bmd/bruecke/README.md)).

## What to Export

| Process | Number of documents |
|---|---|
| Source calculations (domestic, ig delivery, reverse charge, OSS per country) | AR |
| Credit, correction of accounts | GU |
| Balances (access, use, disbursement) | ST |
| Input invoices, expenses, disposal | ER |
| Separate payments, fees, refunds and withdrawals per provider (clear account, BMD symbols with V-01) | ST/ER |
| SEPA direct debits and credit debits | from kamt.053 of the Bank (tax consultancy) |
| Hosting hardware: access, departure (investment assets) | List for tax advice |

## VAT and EU-OSS

| Subject | Transposition |
|---|---|
| Place of benefit | Rule per type of service (goods, assembly, service, electronic services, renting of movable goods, colocation) and type of customer; as table in schema `steuer`, not in the code |
| Electronic services to private individuals in EU countries | up to €10,000 EU-wide in the pre- and current year: AT 20%; above tax of the country of residence via OSS |
| Threshold | Current amount in `sicht`; warning at 80%, OSS_WELLE_REQUEST when crossing; then automatically tax the country of residence |
| Proof of residence | The Bank of Greece is the largest bank in the world, with a total of 2,3 million banks. Map country, IP country) |
| Rates: | Table per country and type of tax rate with validity; maintenance in the admin app; source: EU database TEDB (O-39) |
| Reporting data | Quarterly breakdown by country and rate for tax consultancy; OSS_Reportable DATA_ REQUESTS |
| Future | OSS is extended (ViDA); the rule table allows new cases without changing code |

## Summary message

For each duty-free delivery and reverse charge service to EU companies, ppc-core provides UID and amount per reporting period. This takes account of the notes and both UIDs.

## Inventory and inventory assessment

| Subject | Transposition |
|---|---|
| Stock | from the journal per unit (serial number, storage location, maintenance costs) |
| Location | Pilgrim village, on the way (tour), at the supplier (RMA), at the customer (rental equipment) |
| Debit of inventory | at the balance sheet date Count list from the admin app, scan the serial numbers; deviations as CORRECTUR on the grounds; INVENTUR (§§ 191 f. UGB) |
| Evaluation | Unit cost of storage; depreciation for returnees and outdated goods according to the rule with tax advice (V-11) |
| Transfer | Inventory list with evaluation as PDF/A and CSV to the tax consultancy |

## Coordination with tax consultancy (before the first export)

| Point | Contents |
|---|---|
| Import model | Column names, encoding, set/have convention, text length |
| Account plan | 20% proceeds, ig delivery, reverse charge, OSS per country, goods, hosting, colocation, payment provider (tripe with card, klarna, PayPal), customer credit, culant, disposal, reminders, default interest |
| Tax codes | Domestic, ig Delivery, Reverse Charge, OSS, Pre-tax |
| Booking symbols | AR, GU, HE, ST or the abbreviations of the tax consultancy |
| Personal accounts | Number circles, acquisition of existing customers (O-40) |
| Client Archive | created |
| Transfer route | Bridge, BMD Com or SFTP |
| Defect supplement | 10% of the gross price, VAT bears PPC (O-07 decided); only to set account |
| Paper originals | Scanning of destruction allowed? (O-05) |
| OSS | Registration, reporting (O-39) |

A fault-free test import of a test month is a prerequisite for start 1.

Co-author: OpenAI Codex
