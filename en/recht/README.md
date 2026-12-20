> English machine translation for review · Co-author OpenAI Codex · [German source](../../recht/README.md)

# Legal basis for PPCShop

Stand: 5. ==References== ==References====External links== This collection assigns each legal source to the functions of the shop. It does not replace legal advice. Before starting, the GTC, the withdrawal policy, the privacy policy and the mandatory information are checked by a specialist (WKO legal service or lawyer).

## Contents of this folder

| File | Contents |
|---|---|
| `README.md` | this overview with all obligations and their implementation |
| `quellen.tsv` | The list of all sources (CELEX or CELEX) can be read by machine. RIS law number) |
| `herunterladen.sh` / `herunterladen.ps1` | invites all texts in German from EUR-Lex and RIS, writes `texte/MANIFEST.tsv` with SHA-256 |
| `texte/` | the original texts downloaded; **Already downloaded** (58 files with `MANIFEST.tsv`), stored in the Drive folder ShopPlan under `recht/texte`, not in the Git |

**Why a script instead of finished files:** The working environment in which this plan was created does not directly reach EUR-Lex and RIS. The script runs on any computer with Internet access. It loads the texts in German and records with hash and call date which version of the planning is based on. For sources with status "check" in `quellen.tsv` The RIS number shall be checked before the first run.

**Re-use:** EU acts of EUR-Lex may continue to be used. Austrian laws and regulations are free of copyright as official works (§ 7 UrhG). The texts may therefore be in the public repository.

## Timeline of the new products that affect the shop

| Date | New | Effect on PPCShop |
|---|---|---|
| 13.12.2024 | Product Safety Regulation (GPSR) applicable | Manufacturer's details, product identification, warnings on each product page |
| 28.12.2024 | Single charger for small devices (smartphones, tablets, keyboards, mice, headsets, etc.) | Pictogram "with/without charger" and charging label |
| 28.06.2025 | Accessibility law applicable | Exception for micro-enterprises in services, but building barriers |
| 20.07.2025 | OS platform disabled, link mandatory no need | **none** Link to the OS platform; AStG notes remain |
| 28.04.2026 | Uniform charger also for laptops | Pictogram, label, purchase option without power supply |
| 02.08.2026 | AI Regulation Art. 50 (Transparency) applicable | Customers need to know when they talk to AI |
| 12.08.2026 | EU Packaging Regulation (PPWR) applicable | Conformity of shipping packages, no parcel shipment to EU countries |
| 11.09.2026 | Reporting obligations of the Cyber Resilience Act | own software: actively report exploited vulnerabilities within 24 hours |
| 27.09.2026 | New information obligations (EmpCo): Guarantee Notice, Shelf-life Guarantee Label, Environmental Statements | Mandatory blocks on the product side and in the cash register |
| 01.10.2026 | Cancellation button (§ 13a FAGG) mandatory in Austria; VGG amendments in force | Revoke contract without registration and in customer account; warranty +1 year after improvement |
| 01.10.2026 | Package tax 2 € per package | **Not affected**, only applies from 100 million € mail order sales |
| 09.12.2026 | New product liability law (software is product) | own software subscriptions; dealer liability if the manufacturer cannot be named |
| 11.12.2027 | Cyber Resilience Act fully applicable | own software: security requirements, SBOM, conformity; dealer requirements for hardware |
| 2027 | Let's Encrypt: Merkle Tree Certificates productive | Switch to post-quantity-secure certificates (sedat and sedat-kern) |
| 12.09.2025 / 12.09.2026 | Data Regulation (Data Act): Information requirements for the sale of connected products; Design requirements for products placed on the market from 12.9.2026 | Mandatory block "Data access" for networked products from manufacturer specifications (O-64 test) |
| 1.10.2026 | Right to repair (RL (EU) 2024/1799), implemented by the Goods Repair Directive Implementation Act (BGBl I 60/2026; KSchG, VGG, VBKG) | Extension of the guarantee by one year if the consumer chooses improvement ([10]](../docs/10-rueckgaben-guthaben.md)); European repair form (30 days binding) if PPC offers repairs; repair obligations only for manufacturers or replacement importers and distributors of certain product groups (V-41) |
| ongoing | Ecodesign Regulation (EU) 2024/1781: Prohibition of destruction of unsold goods shall not apply to micro and small enterprises; digital product passport per product group as soon as delegated acts apply | Product pass link per item |
| ongoing | NIS-2 and Austrian implementation: PPC is not expected to be included as a micro-enterprise (computer centre services only from medium size) | The Commission has also taken the view that the measures in question are not compatible with the common market.](../docs/32-selbstangriff-sicherheit.md) are valid anyway |
| ongoing | Digital Services Act: the shop is not a platform (no foreign dealers), only general obligations for brokerage services are considered | Test O-64 |
| 01.10.2026 | **NISG 2026** (Austrian implementation of NIS-2) in force | PPC is not expected to be included as a micro-enterprise; many corporate clients do, and they pass on obligations to suppliers; basis for the Digital Twin subscription ([37]](../docs/37-servicedienste-ideen.md)) |
| 01.07.2030 | Structured E-bill for intra-Community B2B transactions (Vida) | Invoices to EU companies as EN 16931 (UBL via Peppol, embedded as Factur-X), issue within 10 days, notification in almost real time instead of summary notification; prepared from launch ([12](../docs/12-buchfuehrung-bmd.md)) |

## Obligations and implementation

The column "Implementation" refers to chapter in [`docs/`](../../docs).

### Contract conclusion in the webshop

| Obligation | Basis | Transposition |
|---|---|---|
| Pre-contractual information (essential features, total price gross, delivery costs, delivery time, payment methods, right of withdrawal, warranty, contact) | § 4 FAGG, Art 6 VRRL | Cash register shows all points before ordering button ([04](../docs/04-dienste-api-mcp.md)) |
| New information from 27.9.2026: harmonised notice regarding the legal warranty, manufacturer's label for commercial durability warranty, software updates, repairability, as far as available from the manufacturer | Directive (EU) 2024/825, DVO (EU) 2025/1960, FAGG/KSchG idF VerbRÄG 2026 (BGBl I 59/2026, in force part 27.9., part 1.10.2026) | Mandatory blocks in the product template; fields in the catalogue ([03](../docs/03-webseiten-seda.md), [07](../docs/07-import-preis.md)) |
| Order button clearly labeled | § 8 Abs 2 FAGG | "Ordering payment |
| Input errors can be corrected before sending, confirm access | §§ 9–11 ECG | Summary with "Change, immediate receipt confirmation" |
| Confirmation on permanent medium | § 7 Abs 3 FAGG | PDF/A with GTC, information, form about M-Con; .eml-Hash in the Journal ([11]](../docs/11-support-nachverfolgung.md)) |
| 14 days resignation, model instruction and model form | Sections 11–13 FAGG, Annex I | Legal texts, account, return process ([10](../docs/10-rueckgaben-guthaben.md)) |
| Cancellation button (online withdrawal function) from 1.10.2026 | § 13a FAGG idF VerbRÄG 2026 (BGBl I 59/2026), RL (EU) 2023/2673 | Page "Revoking Contract" `konto.ppcshop.online` without registration, confirmation "Confirm a revocation", immediate confirmation of receipt by mail with date ([04](../docs/04-dienste-api-mcp.md), [10](../docs/10-rueckgaben-guthaben.md)) |
| Reimbursement within 14 days, equal means of payment | § 14 FAGG | Refund only by bank transfer (pain.001 via EBICS), for card/eps with express agreement "Refund to my bank account" (R-41, O-49); balances only by express choice |
| ==References== B. Goods manufactured according to customer specification | § 18 Abs 1 Z 3 FAGG | Packages are sold only to companies (O-19, 6.12.2026), where the FAGG does not apply; individual items for private customers without exception |
| Legal Notice, Disclosure, Business Information | § 5 ECG, § 25 MedienG, § 14 UGB, § 63 WWO | static side from markdown in the repo `inhalte/` ([03](../docs/03-webseiten-seda.md), [24](../docs/24-rechtstexte.md)) |
| Reference to the mediation body (Internet Ombudsperson) and willingness to participate | AStG | Legal notice/GTC; **none** Link to the OS platform |

### Prices, advertising, payment

| Obligation | Basis | Transposition |
|---|---|---|
| Gross prices in Austria | PrAG, price indication-RL | Page generator shows gross; net only for EU companies with UID level 2 in the register |
| Discount only with lowest price of the last 30 days | § 9a PrAG | calculated from Journal (PRICE_RECOMMENDATION) |
| No surcharges for payment methods | § 56 Abs 3 ZaDiG 2018 | Discounts per payment type only ([08](../docs/08-zahlung.md)) |
| No general environmental statements without evidence from 27.9.2026 | UWG idF EmpCo implementation | Text specifications, AI texts are checked for this |
| Geoblocking ban | VO (EU) 2018/302 | No country blockade, equal conditions, delivery only in the delivery area or. Collection |
| Real-time transfer, recipient check | VO (EU) 2024/886 | EPC QR code on invoices and in the cash register ([08](../docs/08-zahlung.md)) |

### Product specifications per article

| Obligation | Basis | Transposition |
|---|---|---|
| Manufacturer (name, brand, postal and e-mail address), possibly responsible person in the EU, product identifier (type, batch or serial number), illustration, warnings in German | Art 19 GPSR | Required fields in the catalogue, page will not be published without these fields |
| Energy label and product data sheet for monitors, efficiency class in every advertisement | VO (EU) 2017/1369, Del. VO (EU) 2019/2013 | Label graphics and data sheet from EPREL or from the supplier |
| Charger pictogram, charge label (power range, USB PD), purchase option without power supply | RL (EU) 2022/2380 (Radio equipment RL Art 3a, 10, 12) | Variants "with/without power supply", graphics in template |
| Battery notes, withdrawal | Regulation (EU) 2023/1542, Battery Regulation | Text block and withdrawal in the delivery page |
| Requirement for updating goods with digital elements and services (also B2B) | § 7 VGG | Record update period per product; publish update policy with your own software |

### Warranty, liability, withdrawal

| Obligation | Basis | Transposition |
|---|---|---|
| Warranty 2 years, reversal of the burden of proof, from 1.10.2026 +1 year after improvement | VGG §§ 10–13 | Deadlines per unit from the journal; notes in terms of terms and conditions and invoice |
| Product liability; Dealer is liable if he does not mention manufacturer or supplier | PHG, ab 9.12.2026 PHG 2026 (RL 2024/2853) | Journal stores supplier and charge per unit, information possible at any time |
| Retention of electrical waste and waste batteries in distance sales, information in the shop | EAEC Regulation § 5, Battery Ordinance | Note in the shopping cart, return when delivery; check participation in the ARGE mail order |
| Licensing packaging, PPWR conformity | Packaging Regulation 2014, Regulation (EU) 2025/40 | Licensing of shipping packages, packing collection, no packages to EU countries |
| Disposal against flat rate (from 10 kg 50 €) and withdrawal beyond the legal dealer withdrawal: Obligations as waste owner or collector (recordings, if applicable. Permission under § 24a AWG), handover only to authorized collectors/handlers | AWG 2002, EAG-VO | Clearing the demarcation (O-76); handover-proof per device in the journal ([10]](../docs/10-rueckgaben-guthaben.md)) |
| Warranty, contract law in general (goods purchase and digital content directive implemented in the VGG; ABGB for companies and services) | RL (EU) 2019/771, RL (EU) 2019/770, VGG, ABGB §§ 922 ff | GTC R-02/R-03, deadlines per unit from the Journal |
| **Manufacturer obligations when purchased from abroad** (new 1.0.2): who first places electrical appliances, batteries or packaged goods on the market in Austria is considered a manufacturer or manufacturer. Self-importer: registration in EDM, participation in a collection and recovery system, reports | EAEC Regulation, Battery Regulation, Packaging Regulation | per distributor, record whether it is registered in AT; otherwise, obligations for PPC (O-74, [USP]](https://www.usp.gv.at/themen/betrieb-und-umwelt/abfallrecht/weitere-informationen-abfallrecht/abfall-und-produktregelungen/elektroaltgeraete/elektroaltgeraete-hersteller-eigenimporteure-haendler.html)) |
| **Storage media remuneration** (new 1.0.2): who first commercializes storage media (PCs, laptops, hard drives, mobile phones) in Austria, pays to austro mechana; other dealers are liable such as guarantor and payer; report quarterly | § 42b UrhG | for foreign origin, notification and payment by PPC; recovery possible on export and non-private use; field ‘SPV contain yes/no' per supplier (O-74, [WKO]](https://www.wko.at/handel/maschinen-technologie/urheberrecht-festplattenabgabe-speichermedienverguetung)) |

### Tax, supporting documents, storage

| Obligation | Basis | Transposition |
|---|---|---|
| Invoice characteristics, sequential number | § 11 UStG | ppc-core, number in the same transaction as the journal event |
| Unchangeable, timely records | § 131 BAO, § 190 UGB | Journal ([06]](../docs/06-journal.md)) |
| Storage 7 years, scans allowed | § 132 BAO, § 212 UGB | WORLD archive |
| Intra-Community supply | Art 6, 7 Single Market Regulation UStG, Art 28 UStG (UID) | UID level 2, proof of delivery, invoice note, CM |
| Structured E-bill for ig B2B from 1.7.2030 | RL (EU) 2025/516 | EN-16931 already available ([12](../docs/12-buchfuehrung-bmd.md)) |
| Package tax | Package Tax Act | Not applicable (threshold € 100 million) |

### Data, security, AI

| Obligation | Basis | Transposition |
|---|---|---|
| Data protection, information, deletion, AV contracts | DSGVO, DSG | Pseudonym in the Journal, delete workflow, contracts with stripe, delivery services, archive ([22]](../docs/22-datenschutz.md)) |
| Cookies only with consent, except technically necessary | § 165 Abs 3 TKG 2021 | only session cookie, no banner necessary |
| Reporting of active vulnerabilities in own software (24 h / 72 h / completion) since 11.9.2026; full obligations from 11.12.2027 | VO (EU) 2024/2847 (CRA) | Process in [14](../docs/14-sicherheit-pqc.md); SBOM, signed releases |
| Note when interacting with AI | Art 50 KI-VO | Support Assistant is identified ([11](../docs/11-support-nachverfolgung.md)) |
| Accessibility | BaFG | Micro-enterprise exception for services; WCAG-oriented templates |
| Optional: qualified time stamp for tag seals | eIDAS | Additional protection for the journal ([06](../docs/06-journal.md)) |

### Delivery

| Obligation | Basis | Transposition |
|---|---|---|
| Own service as a self-service | Goodwill | Confirmation by WKO (open point) |
| Delivery costs by journey time | § 4 FAGG, PrAG | Delivery relays clearly displayed before ordering, in the customer account per address ([09](../docs/09-lieferung.md)) |
| Time recording and GPS with employees | AZG, §§ 96, 96a ArbVG, § 10 AVRAG, DSGVO | only with the first employee (O-54) |
| No delivery of EU companies by pick-up, parcels only in AT | EC internal market, free movement of goods, free movement of goods | Rules in the cash register ([09](../docs/09-lieferung.md)) |

## How this version came about

Individual provisions from RIS (VGG § 7 and § 10, ZaDiG 2018, EAG-VO, Verpackungsverordnung, BaFG, PrAG, AStG) and the explanations from BMF, USP, Parliament, WKO and specialist law firms were evaluated. The following are used:
- VerbRÄG 2026 with revocation button and EmpCo information requirements
- GPSR Art 19
- Single charger
- Repeal of the ODR Regulation
- PPWR
- CRA reporting obligations
- AI-VO Art 50 with AI-Omnibus
- PHG 2026
- Package tax
- ViDA
- Energy label for displays

The original texts are downloaded (58 files, Drive folder ShopPlan, `recht/texte`). **The comparison of each line above with the downloaded original texts is task in the preliminary point V-09** (see [Implementation plan]](../docs/17-umsetzungsplan.md)), the texts to be written from them are listed in [24 legal texts].](../docs/24-rechtstexte.md). Each change in the plan will be accompanied by this table.

## Balance (7.12.206)

Question by Wolfgang Preier (7.12.2026): Are all the existing legal texts incorporated and taken into account? Missing legal documents?

| Point | Status |
|---|---|
| Texts downloaded | **all 67 sources** from `quellen.tsv` (39 EU acts, 28 Austrian laws and regulations) plus `MANIFEST.tsv` with SHA-256, request by Wolfgang Preier on **8.12.2026** (version of 8.12.2026), in the Drive folder `ShopPlan/recht/texte` |
| The plan takes account of: | **All 67**: each source is assigned to a mandatory and a chapter in the tables above |
| **Neu 1.0.10 (8.12.2026)** | **24 other EU acts** for the manufacturer's obligations (O-85): legal framework CE (765/2008, 768/2008, 2019/1020), low voltage, EMC, RoHS, RED cyber safety 2022/30, REACH, waste framework (SCIP), POP, ecodesign computer, server, standby, power supplies (2019/1782, 2025/2052), smart phones/tablets with energy label, EUDR, DMA, P2B, forced labor, machinery (not affected), pay transparency, eIDAS 2.0; status "checking", **Not yet downloaded**: please `herunterladen.sh` Run again (O-64 new). Assignment to obligations and procedures in the register of [44](../docs/44-herstellerpflichten-konformitaet.md), packaging in [45](../docs/45-ppwr-verpackung.md). `quellen.tsv` now contains 91 entries (63 EU, 28 AT) |
| Word-accurate matching of each line with the original text | **Not yet made**; this is task V-09 (legal review), useful together with the GTC drafts |
| Loaded on 8.12.2026 | Data Act, Right to repair, Ecodesign Regulation, NIS-2 Directive, DSA, NISG 2026 (20013065), Copyright Law, Freight Transport Act (10007643), AZG, ArbVG, AVRAG (O-64 completed) |
| Not yet consolidated in RIS | Product Liability Act 2026 (implementation of Directive 2024/2853; draft in review until 12.11.2026, planned from 9.12.2026): after notification `AT-PHG` reload (V-40) |
| Further clarification | Registration: Online payments and transfers are not likely to be affected; only if each card is collected on site (O-75, tax advice) |
| No laws, but necessary | GTC templates of the WKO and FEEI ([24]](../docs/24-rechtstexte.md)), WKO leaflets on revocation button, EAG-VO and storage media remuneration |

After reloading (`herunterladen.sh` ==References== `.ps1`, "check" code with status "check" in RIS) this table is updated.
