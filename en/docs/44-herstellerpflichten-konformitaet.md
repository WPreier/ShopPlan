> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/44-herstellerpflichten-konformitaet.md)

# 44 Manufacturer obligations and product conformity

> **Neu in 1.0.10 (8.12.2026).** Decision O-85 by Wolfgang Preier (8.12.2026, 16:59): "Yes, I am a manufacturer with all obligations and rights. **all** known EU rules that meet PPC as a manufacturer, distributor, importer, packaging producer, hosting provider and operator and determine for each of them what the shop does for it. The complete packaging regulation is available in [45]](45-ppwr-verpackung.md), supply chain of own software and security evidence in [46](46-lieferkette-sicherheitsnachweise.md). Where older chapters (03, 10, 14, 24, 29) require less, this chapter applies.

> **Ab 1.0.25:** Control check, product pass, PPWR calculation, EPR sum, product monitoring and ENISA design takes over CRADiPa via interfaces; see [50]](50-cradipa-anbindung.md) Section 2, which parts of this chapter are therefore omitted (O-106, Decided 10.12.2026).

## 1 Principle

1. **PPC is manufacturer** for everything that comes into circulation under its own name or brand: self-built PCs, workstations, servers, storage and network devices made of individual parts, packages with changed hardware, own software, software subscriptions, the installable web app and later the mobile apps, packaging with penguin print.
2. **All regulations are incorporated, even if an exception applies to micro or small enterprises.** The system knows the exception (field `ausnahme_aktiv`), but only in the duty calendar as "currently voluntary" and fulfills the duty nevertheless. If the exception is removed (growth, change of law), only the status changes, not the process.
3. **Each obligation has a expiration, a proof and a time limit.** The evidence is in the manufacturer's file (section 5), is sealed in the journal ([06]](06-journal.md)) and is kept for as long as the longest period is required (normally 10 years after the last piece of a model).
4. **Control radar:** New acts, implementing and delegated acts and standards are reviewed quarterly (exit H-08). Each rule in the table below has a date of the last test.

## 2 rolls of PPC per product group

| Product group | Role | Main consequences |
|---|---|---|
| Self-build PC, Workstation, Server, NAS, Firewall device made of individual parts | **Manufacturer** | CE (low voltage, EMC, RoHS, radio module RED), CRA as product with digital elements, GPSR, PHG, EAG-VO, batteries, ecodesign, REACH, serial number, technical documentation |
| Finished equipment of other manufacturers, unchanged | **Dealer** | Checking CE, instructions, labelling, manufacturer specifications (GPSR type 12); mandatory information in the shop (GPSR type 19); withdrawal of EAEC and batteries; notification in case of risk |
| Finished equipment modified by PPC to affect conformity or safety (e.g. Other, including other power supply, radio module, own firmware) | **Manufacturer** (GPSR Art 13, CRA Art 22) | as self-building |
| Upgrade within the manufacturer's specifications (storage, SSD according to manual) | Traders with services | Documentation in the device (section 6), no new conformity |
| Goods directly obtained from countries outside the EU | **Importers** | Name and address on device or packaging, verification of manufacturer's documentation, EAG/battery/packaging as first-time distributor |
| Own software, subscriptions, web app, apps, admin and customer services | **Manufacturer** | CRA, PHG (software is product), accessibility (BaFG) for services to consumers, AI-VO as **Provider and operator** of own AI (section 8) |
| Packaging | **Producers** in the sense of PPWR (shipping, service and transport packaging), **Manufacturer** the packaging with its own imprint | [45](45-ppwr-verpackung.md) |
| Hosting, colocation, customer warehouse with content | **Hosting service** (DSA), **Data processing service** (Data Act) | Reporting and redress procedures, justifications, supplier changes |
| Reviews, questions and answers in the shop | **Hosting service** (DSA) for foreign content | Reporting and redress procedures, justifications ([35](35-verkauf-firmenfunktionen.md)) |
| Shop opposite Google, idealo, miserly necks, app stores | **Commercial user** (P2B-VO, DMA) | Rights to platforms; no gatekeeper obligations |
| Employers | Employers | AI competence (AI-VO Art 4), remuneration transparency, employee data protection (V-30) |

## 3 Registers of all schemes

Columns: Act, applicable from (and future stages), concerned as, obligations, **Implementation in the shop** (module, procedure), stand. "Exception" shows a relief for small companies that still fulfills PPC.

### 3.1 Product safety and conformity

| Act | shall apply from: | affected as | Obligations | Transposition | Status |
|---|---|---|---|---|---|
| Legal framework CE: Regulation 765/2008, Decision 768/2008, Market Surveillance Regulation 2019/1020 | The following shall apply: | Manufacturer, importer, distributor | Conformity assessment, CE, address, cooperation with authorities; responsible economic operator in the EU (Art 4 Regulation 2019/1020) | Manufacturer's file, expiry H-01 | Checked 8.12.2026 |
| Low voltage Directive 2014/35 (AT: NspGV 2015) | The following shall apply: | Manufacturer | Safety according to EN IEC 62368-1, module A, technical documentation, EU declaration of conformity, CE | H-01; building rules per model family (section 4) | tested |
| EMV-RL 2014/30 (AT: EMVV 2015) | The following shall apply: | Manufacturer | EN 55032, EN 55035, EN IEC 61000-3-2/-3-3; module A | H-01; initial test per family of models in the test laboratory (V-42) | tested |
| RoHS-RL 2011/65 with 2015/863 | The following shall apply: | Manufacturer | Substance limits, explanation of parts suppliers, EN IEC 63000 | Supplier declaration per part (H-05) | tested |
| Radio equipment directive 2014/53 (RED) and delegated Regulation 2022/30 (Cyber safety, EN 18031-1/-2/-3) | (DA since 1.8.2025) | Manufacturer, as soon as WLAN, Bluetooth or mobile phone module is installed | Total device is radio; module certificate alone is not sufficient; cybersecurity requirements | H-01 with RED test path; rule: **only pre-certified modules**, installation according to integration manual; antennas unchanged | tested; observe replacement of the DA by the CRA |
| Product safety Regulation 2023/988 (GPSR) | 13.12.2024 | Manufacturer, dealer, online sales | Risk analysis, technical documentation, type/serial identification, contact details, warnings in German, accident report via Safety Business Gateway, recall with callback display, online mandatory information (Art 19) | Mandatory blocks on the product page (section 7), H-03 Market Observation, H-04 Callback | tested |
| Product liability Directive 2024/2853 (AT: PHG 2026) | 9.12.2026 (time limit for implementation) | Manufacturers of equipment and software | Liability also for software, updates and missing security updates; disclosure of evidence | Manufacturer's file as evidence, update evidence ([46](46-lieferkette-sicherheitsnachweise.md)), insurance (V-45) | V-40 |
| Cyber Resilience Act VO 2024/2847 | Reporting obligations 11.9.2026, all 11.12.2027 | Manufacturers of self-contained equipment **and** own software | Security requirements Annex I, Vulnerability treatment, SBOM, support according to expected use and Art. 13 in accordance with Chapter 51, notification to ENISA/CSIRT (24 h, 72 h, 14 days or 1 month), technical documentation Annex VII, declaration of conformity, CE; due diligence for built-in components of third parties (Art. 13(5)); update availability in accordance with Chapter 51 | [46](46-lieferkette-sicherheitsnachweise.md), transparency page [29](29-transparenz-cra.md); Classification per product (standard, important class I/II; firewall devices are "important" (V-44) | tested |
| Machinery Regulation 2023/1230 | 20.1.2027 | – | does not concern PPC (no machines); for rack lifting equipment o. Ä. re-examine | Control radar | tested, not affected |
| Forced Labour Regulation 2024/3015 | 14.12.2027 | all economic operators | Prohibition of products from forced labour; authorities may order withdrawal | Supplier declaration (H-05), return procedure H-04 | tested |

### 3.2 Environment, substances, withdrawal, recycling

| Act | shall apply from: | affected as | Obligations | Transposition | Status |
|---|---|---|---|---|---|
| Packaging Regulation 2025/40 (PPWR) | 12.8.2026 ff. | Producers, producers, importers, distributors, distributors | in full [45](45-ppwr-verpackung.md) | [45](45-ppwr-verpackung.md) | tested |
| WEEE-RL 2012/19 (AT: AWG 2002, EAG-VO) | The following shall apply: | Producers, importers, distance sales to other countries | Registration in the EDM, participation in a collection and recovery system, quantity declaration, labelling (squeezed tonne, manufacturer's identification), withdrawal 1:1 and 0:1 in distance sales, customer information; for distance sales to consumers in other countries **Authorised representative per country** | H-06 Registrations, quantity declaration from the warehouse, withdrawal in chap. 10 | tested |
| Battery Regulation 2023/1542 | Manufacturer responsibility since 18.8.2025; marking (QR, capacity) from 18.8.2026; removable device batteries from 18.2.2027; battery pass from 18.2.2027 | Manufacturer (CMOS button cells, notebook batteries, **UPS batteries**) | registration, withdrawal, labelling, conformity; **Battery pass** for industrial batteries above 2 kWh (larger UPS systems); due diligence only for large companies | H-06; battery master data per part; UPS over 2 kWh only with manufacturer's pass | tested |
| REACH VO 1907/2006 Art 33, Waste Framework Directive 2008/98 Art 9 (SCIP) | The following shall apply: | Manufacturer, importer, distributor | Information on SVHC above 0,1 % (consumer: within 45 days), SCIP notification to ECHA for products with SVHC | SVHC field per part, response template, SCIP number per model (H-05) | tested |
| POP-VO 2019/1021 | The following shall apply: | Manufacturer | Limits on persistent substances | Supplier's declaration | tested |
| Ecodesign Computers VO 617/2013 | The Commission has announced that the | Manufacturer own building PC | Energy efficiency (TEC), information requirements on the website | Data sheet per model, mandatory block Product page | audited, monitoring revision |
| Ecodesign Server and Data Storage VO 2019/424 | The following shall apply: | Manufacturer Self-building server | Efficiency Power supply, Idle, Operating conditions, **Keep firmware updates available**, disassembly, information | Data sheet, firmware detection ([46](46-lieferkette-sicherheitsnachweise.md)) | tested |
| Ecodesign Standby VO 2023/826 | 9.5.2025 | Manufacturer | Power in off-, standby and networked standby | Measurement per model (V-42) | tested |
| External Power Supplies VO 2019/1782 and VO 2025/2052 (USB-C, logo) | applicable; 2025/2052 from 14.12.2028 | Manufacturer with supplied power supplies | Efficiency, marking, equal-distribution charger | Power supply only from manufacturers with explanation; pictogram "with/without charger" | tested |
| Charger-RL 2022/2380 (radio equipment) | Notebooks since 28.4.2026 | Distributors, manufacturers | USB-C, offer without power supply, pictogram | Article variants with/without power supply, mandatory block | tested |
| Ecodesign and Energy Label Smartphones/Tablets VO 2023/1670, 2023/1669 | 20.6.2025 | Distributors (tablets, telephones) | Energy label with repairability class, EPREL data | Label mandatory block made of EPREL | tested |
| Energy Label Frame VO 2017/1369, Displays 2019/2013 | The following shall apply: | Dealer | Label and Datasheet in the online offer | Label mandatory block | tested |
| ESPR VO 2024/1781 (Digital product passport, prohibition of destruction) | product groups on delegated acts; prohibition of destruction of textiles/shoes from 19.7.2026 (medium from 2030, small excluded) | Manufacturer, distributor | Product passport per product group as soon as delegated; Disclosure of destroyed goods (large companies) | Data model Product passport prepared (section 6), death register voluntary | Monitoring the work plan |
| Repair Directive 2024/1799 (AT: BGBl I 60/2026) | 1.10.2026; repair obligations of manufacturers from 31.7.2027 | Manufacturer and distributor | Repair information, spare parts at fair prices, no obstruction of free workshops, warranty extension in repair | Repair page per model, list of spare parts, chap. 10 | V-41 |
| Deforestation Regulation 2023/1115 (EUDR) with amendment 2025 | Large enterprises 30.12.2026, micro and small enterprises 30.6.2027 | distributors or downstream market participants in paper and wood products (printer paper, labels, wooden furniture for server rooms); **Packaging for another product is excluded**Printed products (Ch. 49) are excluded | downstream market participants and traders need **no own declaration of due diligence**; keep supplier's information (reference numbers) and submit to the authorities | EUDR field per item (CN code, affected yes/no, supplier reference), import test rule ([07]](07-import-preis.md)) (V-46) | Checked 8.12.2026 |

### 3.3 Consumers, digital services, data

| Act | shall apply from: | affected as | Obligations | Transposition | Status |
|---|---|---|---|---|---|
| Digital Services Act VO 2022/2065 | 17.2.2024 | Hosting service (hosting, customer warehouse, reviews, questions) | Contact point (Arts 11, 12), GTC with moderation rules (Art 14), **Reporting and redress procedures** (Art 16), **Reasons** any blocking (Art. 17), criminal reporting (Art. 18); transparency report and platform obligations (Art. 15, 19 et seq.) shall not apply to micro and small enterprises | Reporting form "Report content to any third party content, moderation process in the admin app with justification template, contact point in imprint; **Transparency report nevertheless annually** on `/offen/` | tested |
| Digital Markets Act VO 2022/1925 | The following shall apply: | Commercial user (Google, Apple, Microsoft) | no own obligations; rights: access to data, payment methods in apps, page loading | Ruler radar; for apps ([25](25-kunden-app.md)) Use own payment | checked, not obliged |
| Data Act Regulation 2023/2854 | 12.9.2025; design of networked products from 12.9.2026; **No change fees from 12.1.2027** | Hosting, colocation management, salesperson of connected products | Change of provider (Art. 23 et seq.): contractual clauses, exit plan, data export, deadline 30 days, charges only up to 12.1.2027; information before purchase of connected products (Art. 3 (2)); PCs, servers, tablets are excluded as "content devices", printers and IoT devices are not | Exchange and export in hosting ([19]](19-abos-hosting.md)); Mandatory block ‘Data of this device' for networked products (manufacturer's information, V-47) | V-31 |
| Consumer law: VRRL, Goods purchase directive 2019/771, Digital Content directive 2019/770 (AT: FAGG, VGG; VerbRÄG 2026) | applies; revocation button since 19.6.2026 | Seller, manufacturer of digital services | The Commission shall ensure that: **Updating obligation** for digital services and goods with digital elements (§ 7 VGG) | Update-Instructions ([46](46-lieferkette-sicherheitsnachweise.md)), Kap. 03, 10 | tested |
| EmpCo-RL 2024/825 (AT: VerbRÄG 2026) | 27.9.2026 | Distributors, manufacturers | No general environmental statements without evidence, shelf life and update information, harmonised notification (VO 2025/1960) | Test rule in the catalogue: Environmental statement only with proof; durability label | tested |
| Green Claims Directive | Proposal is suspended (2025) | – | – | Control radar | Watch |
| Digital Fairness Act | Proposal 11.2026, date open | Dealers, subscription providers | expected: ban on dark patterns, simple cancellation of subscriptions, prices without "drip prices", personalization | **already** complied with: cancellation with one click, all prices including all costs from the beginning, no countdown tricks, no pre-checked fields | Watch |
| Accessibility Directive 2019/882 (AT: BaFG) | 28.6.2025 | Provider of e-commerce services; computer manufacturer (hardware with operating system) | WCAG 2.1 AA and EN 301 549, Accessibility Declaration; Check the scope of application per hardware system for universal computers for consumers and associated operating system. Where product proofs and declaration of conformity are applicable before release | Shop according to EN 301 549 ([23]](23-gestaltung.md); Self-build: Accessibility via the operating system and a contrast-format guide (V-28) | V-28 |
| P2B-VO 2019/1150 | The following shall apply: | Commercial user | Rights to price portals | Control radar | tested |
| Geoblocking Regulation 2018/302 | The following shall apply: | Dealer | equal conditions in the EU | Kap. 03 | tested |
| eIDAS 2.0 Regulation 2024/1183 (EUDI Wallet) | Wallets until the end of 2026; mandatory acceptance for regulated industries and very large platforms from the end of 2027 | voluntary | – | Registration and age certification by EUDI Wallet as an extension ([43]](43-erweiterungskatalog.md)) | Watch |
| AI-VO 2024/1689 with AI-Omnibus VO 2026/1744 | Art 4, 5 since 2.2.2025; GPAI since 2.8.2025; Art 50 since 2.8.2026; new prohibitions 2.12.2026; high risk Annex III 2.12.2027, Annex I 2.8.2028 | **Provider and operator** of own AI, dealer and manufacturer of devices with AI, employer | Prohibitions, AI competence, reference to AI and machine-readable labelling, no high-risk uses; exception: Facilitating SMEs | **complete in section 8** (Rolling, rules, AI file, H-11 to H-14), marking ([34]](34-ki-lokal.md)) | Checked 8.12.2026 |
| GDPR, ePrivacy, DSG | The following shall apply: | Responsible | Chapter 39, Incident 72 h ([46]](46-lieferkette-sicherheitsnachweise.md) Section 9) | | tested |
| NIS2-RL 2022/2555 (AT: NISG 2026) | 2026 | RZ and hosting providers; size threshold | V-32; processes from [46](46-lieferkette-sicherheitsnachweise.md) also meet reporting requirements if PPC is affected | V-32 |
| Emergency payment Regulation 2024/886 | Recipient verification since 9.10.2025 | Payers | Kap. 08 | | tested |
| MwSt (OSS), ViDA 2025/516 | applicable; ViDA from 1.7.2030 | Dealer | Kap. 12, 15 | | tested |

### 3.4 Employers and companies (no shop code, but in the duty calendar)

| Act | shall apply from: | Obligation | Transposition |
|---|---|---|---|
| Transparency of fees Directive 2023/970 | 7.6.2026 (implementation) | Salary margin in job advertisements, right of access; reports only from 100 employees | Job Ad Template |
| CSRD/CSDDD (Omnibus 2025) | – | Not affected (size) | Control radar |
| CBAM, Conflict Minerals VO 2017/821 | – | Not affected (thresholds) | Control radar |
| Community law, EC Court of Justice, EC Court of Justice | The following shall apply: | Kap. 17 V-30 | |

**For the abbreviation ‘DCA' (O-89, completed 8.12.2026):** The **AI Act** (CI Regulation). It is now fully incorporated into Section 8. Data Act, Digital Content Directive and Digital Fairness Act remain the same as above.

## 4 self-made devices: conformity

For own PCs and servers, the path "Module A" (internal production control) according to LVD, EMC, RoHS and, with radio module, RED. In the case of CRA, the core function, product class and the permitted procedure are defined in [Article 32 and Annex III].](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/deu) The model is determined by the model. Standard products can regularly use module A. Routers are class I, firewalls are class II, with the corresponding core function. Check the requirements for internal evaluation and an external body required with V-44.

| Step | Contents | Proof |
|---|---|---|
| Set Model Family | Housing, power supply, motherboard family, cooling, radio module; variants (CPU, memory, SSD) within fixed limits | Model sheet |
| Building rules | only CE-marked parts with explanation; power supply with own LVD/EMV declaration; no change to the power supply; cable routing, grounding, shielding according to housing manufacturer | Construction instructions per family |
| Initial test | EMC measurement and safety test per family of models in a test laboratory (radiation, immunity, harmonics, leakage current) (V-42) | Test report |
| Series test | per device: visual inspection, protective ladder test (grade I device), functional test, load test 2 h, firmware level | Test report per serial number |
| Risk analysis | GPSR and LVD: hazards (current, heat, battery, edges, noise), measures, warnings | Risk analysis per family |
| Cybersecurity | CRA Appendix I: secure default setting (BIOS password, Secure boot on, no default passwords, BMC access only with own password per device), update path for firmware, vulnerability handling, device-SPOM | [46](46-lieferkette-sicherheitsnachweise.md) |
| Documents | technical documentation, EU declaration of conformity (one common for all legal acts), instructions and safety information in German, support period | Manufacturer's file |
| Identification | CE, type, serial number, manufacturer with address and contact (type plate), WEEE-tonne, battery information | Label made from ppc-docgen |

## 5 Manufacturer file (data model)

The manufacturer's file is a separate scheme `hersteller` in PostgreSQL. Documents are stored as PDF/A in the object memory, their hashes in the journal.

| Table | Contents |
|---|---|
| `modell` | Model family, role (manufacturer, distributor, importer), legal acts (list), conformity, status (design, tested, released, blocked, expired), date first and last placing on the market, support end |
| `konformitaet` | Declaration (PDF/A, version, date, signature with admin level 3), technical documentation (proofs), test reports, standards applied with issue |
| `teil` | Part, Manufacturer, Part Number, CE Declaration, RoHS, REACH-SVHC, Battery, Radio Module Certificate, Supplier, EUDR, Forced Labor Declaration |
| `geraet` | Serial number, model, parts list with serial numbers of parts, firmware stands (BIOS, BMC, SSD, NIC), test protocol, customer, delivery date, location (from the system directory, [37]](37-servicedienste-ideen.md)) |
| `registrierung` | Type (EAG, batteries, packaging, SCIP, EPREL, ENISA reporting platform), country, number, valid from/to, authorised representative |
| `pflicht` | Act, Article, Obligation, Time limit, Exemption (yes/no, voluntary), Expiration, Responsible person, Final examination |
| `vorfall` | Complaints, accidents, reports to authorities, recalls, timestamps per deadline |
| `produktpass` | prepared for the digital product pass according to ESPR and the battery pass: identification, data carrier (QR), public and restricted fields |

## 6 Procedures

| Nr. | Procedure | Trigger | Steps | Deadline |
|---|---|---|---|---|
| H-01 | Release model including separate BaFG test for consumer products (O-27, V-28) | new model family or substantial change | Role determine, assign legal acts (assistant in the admin app from the mandatory table), parts with explanations, initial examination, risk analysis, documents, declaration of conformity, support period, release with admin level 3, seal in the journal; only then can the model be ordered in the shop | before the first sale |
| H-02 | Build and deliver equipment | Mission | Serial number, parts list with part serial numbers scan, serial testing, firmware update and stand save, type plate print, declaration of conformity and instructions enclosed (paper or QR, GPSR only allows digitally additional) | Per unit |
| H-03 | Market observation | Complaint, return with error, notification of a customer or authority, Safety Gate | Detection, assessment (risk level according to Safety-Gate method), detection of accumulation (same part, same batch), measure | ongoing; list of complaints |
| H-04 | Accident, withdrawal, recall | serious risk or accident | Safety Business Gateway notification **Without delay**; Identify customers per serial number, callback message (GPSR Art 36), mail and letter to all concerned, remedy (repair, exchange, refund), callback page on `/offen/` | Without delay |
| H-05 | Checking suppliers and parts | new part, new supplier, annual | CE, RoHS, REACH, battery, radio, EUDR, forced labour, packaging declaration (PPWR), validity; part without proof can not be included in a model | Before use |
| H-06 | Registrations | Start, new country in distance sales, annual | EDM (EAG, batteries, packaging), collection and recovery system, agents in other countries, SCIP, EPREL (if PPC becomes supplier with energy label), ENISA reporting platform | before the first sale to the country |
| H-07 | Quantitative declarations | Quarter/year | Electrical appliances, batteries, packaging ([45](45-ppwr-verpackung.md)) from sale, withdrawal, stock; export per system | by time limits of the system |
| H-08 | Control radar | quarterly and, if indicated, | EUR-Lex and RIS for all identifiers in `recht/quellen.tsv` consult (new version, new delegated act), list of new standards; changes as tickets; mandatory update table | quarterly |
| H-09 | Storage | ongoing | technical documentation and explanations 10 years after the last piece (CRA: 10 years or support period, the longer); WORM | 10 years and over |
| H-10 | Support End | 12 and 3 months before end | inform customers, update page; updates remain available for 10 years | CRA Art 13 |

## 7 Impact on all sectors

| Sector | Impact |
|---|---|
| Catalogue ([07](07-import-preis.md)) | new mandatory fields per product: role, manufacturer with address and contact, person responsible in the EU, type/series, warnings, CE, energy label/EPREL, repairability, spare parts, support period, data-act-information, SVHC, EUDR, battery, power supply; **Articles without complete mandatory fields are not available** |
| Product page ([03](03-webseiten-seda.md)) | Mandatory blocks: GPSR Art 19 (manufacturer, contact, image, identifier, warning), energy label, repair, support period, declaration of conformity for download, recall notice |
| Stock and receipt of goods | Serial numbers of parts, identification check at the entrance, lock-out warehouse for recall goods |
| Workshop | Site with test equipment (protective conductor, insulation), test protocol in the admin app |
| Customer account | Devices with serial number, documents, support end, security messages, recalls |
| Withdrawal ([10](10-rueckgaben-guthaben.md)) | EAG and battery withdrawal, packaging withdrawal |
| Journal ([06]](06-journal.md)) | Events MODEL_FREE, GERAET_BAUT, RUECKRUF_BONN, MEND_SHORT, KI_INSTALLATION_FREE |
| Transparency page ([29](29-transparenz-cra.md)) | Declarations of conformity, recalls, transparency report DSA |
| Admin app | Manufacturer file, duty calendar (all deadlines of all chapters in a list), recall assistant |
| Tests | Scenarios HER-01 to HER-18 ([tests]](../tests/szenarien.md)) |
| Timetable ([17](17-umsetzungsplan.md)) | new module week H1 before level 1; lead points V-42 to V-47 |
| Costs | Test laboratory per model family (indicative value 2,000 to 6,000 €, request a quote), memberships in collection and recycling systems, product liability insurance |

## 8 CI Regulation in full (O-89)

> **Neu in 1.0.11 (8.12.2026).** Wolfgang Preier, 8.12.2026, 19:43: "I meant AI Act, not DCA. **Providers** of own AI, as **Operator**, as **Distributors and manufacturers** of devices with AI and as **Employers**. Date of expiry of the period laid down in the AI-Omnibus Regulation 2026/1744 (Official Journal 24.7.2026, in force 27.7.2026); check with the text before start 1 (V-48).

### 8.1 Time limits

| Part of the AI-VO | shall apply from: | Concerns PPC |
|---|---|---|
| Prohibited practices (Art 5), AI competence (Art 4) | 2.2.2025 | yes: test for every AI operation (H-11), training (H-14) |
| New bans by bus: AI for non-conciliative intimate images and representations of child abuse (Art. 5 (1) ba, bb) | 2.12.2026 | Image functions of your own AI (no planned) and AI tools in the hosting offer: Lock rule and DSA run |
| All-purpose AI models (GPAI, Art. 51 to 56) | 2.8.2025; Commission supervision since 2.8.2026 | only if PPC places a model on the market itself or substantially changes (8.4) |
| Transparency obligations (Art 50) | 2.8.2026 (not moved) | yes, from the first day of the shop: reference to AI, machine-readable identification of generated content. The transitional period up to 2.12.2026 applies only to systems which were already on the market before 2.8.2026, i.e. not for PPC |
| High risk as defined in Annex III (own-account schemes) | **2.12.2027** (previously 2.8.2026) | No, because excluded (8.3); test remains in H-11 |
| High risk as defined in Annex I (AI as a safety component in products under EU product law) | **2.8.2028** (previously 2.8.2027) | only for self-made devices with AI safety function (8.5) |
| Facilitating SMEs and small midcaps (simplified technical documentation Art 11, simplified quality management Art 63, lower fine ceilings Art 99) | by bus | "Exceptions are kept in the sense of Section 1, point 2: but the full documents are still produced |
| Real laboratories of Member States | 2.8.2027 | voluntary; notice in the regulatory radar |

### 8.2 Roles of PPC according to the AI-VO

| Mission | Role | Reasons |
|---|---|---|
| `ppc-ki`: AI search with answer, quotation configurator, mail drafts, evaluation of purchase behavior, later phone and WhatsApp ([34]](34-ki-lokal.md)) | **Providers** (Article 3(3)) and **Operator** (Art 3 Nr 4) | PPC develops the AI system from an open model and puts it into operation under its own name. The fact that the model comes from another does not change that. |
| The model is a model of the model. B. Qwen) on ollama | **downstream supplier** (Art 3 Nr 68), **not** Model Provider | PPC uses the model unchanged or only with small adaptation. If it is further trained with considerable computing effort (Commission's benchmark: more than one third of the initial training effort), PPC becomes a provider of a GPAI model, which is excluded (8.4) |
| Online AI tools for programming and designing | **Operator** | without customer data ([34](34-ki-lokal.md), Principle 1); AI competence, licensing and provenance testing of the code produced ([46]](46-lieferkette-sicherheitsnachweise.md)) |
| Devices from other manufacturers with AI functions (AI PCs, cameras, printers, software with assistant) | **Dealer** (Art 3 Nr 7) | Trader obligations under Art 24 apply only to high-risk AI. For all others: Apply manufacturer information about AI to the product page (required field `ki_funktion` with text of the manufacturer) |
| AI software or devices directly from outside the EU | **Importers** (Art 3 Nr 6) | only relevant for high risk AI (Art. 23); otherwise like traders. High risk AI is not introduced directly (sort rule) |
| Self-build device or package with pre-installed AI under PPC name (e.g. B. "AI-Server" with ollama and model) | **Providers** the AI system; the model **Dealer** | PPC puts the system on the market under its own name. The model remains that of the model provider (enclosed license, model card, copyright strategy of the provider) |
| Hosting and colocation on which customers operate their own AI | **No role** under the AI-VO | Obligations lie with the customer; for illegal content the DSA-discharge applies |
| Employers | **Operator** | No AI for recruitment, assessment, monitoring or division of tasks of employees (8.3); information of employees before each AI operation at the workplace (Art. 26(7) mutatis mutandis, even if not high risk) |

### 8.3 Prohibitions and high risk: fixed product range and operating rules

To ensure that PPC does not become a high-risk provider for its own AI, these rules apply. Every exception needs a decision by Wolfgang Preier and a new run of H-11.

1. **No prohibited practice (Art. 5):** no subliminal or manipulative influence, no use of age, disability or distress, no assessment of persons according to social behaviour, no emotion recognition at work, no biometric categorization, no creation of intimate images or abuse representations. Specifically in the shop: no AI-controlled countdown or scarcity texts, no price or text adaptation after recognized mood or vulnerability.
2. **No creditworthiness check or creditworthiness assessment of natural persons with AI (Annex III, point 5(b).** Choose payment methods, customer lock-up for non-payment, payment destination and limits **Fixed rules** in ppc-core ([42](42-geschaeftsregeln-ablaeufe.md)), never the AI. The detection of fraud would be excluded, but it is also made with firm rules.
3. **No AI in human resources (Annex III, point 4):** no selection of applications, no performance evaluation, no assignment of tasks according to personal behaviour.
4. **No biometric detection (Annex III 1):** No facial recognition at pickup or office; ID check is done by a person.
5. **No AI in critical infrastructure security functions (Annex III, point 2)** in the data center: power shutdown, cooling, access are controlled by fixed rules and people. AI may report abnormalities, but not switch.
6. **Document classification according to Art 6 (3):** For each AI operation, the AI file states why it is not covered by Annex III. If an application under Annex III is found to be not highly rigid, PPC would have to be registered in the EU database before the application (Article 49(2)). That's not planned.

### 8.4 Obligations as provider and operator of the own AI

| Obligation | Legal basis | Transposition |
|---|---|---|
| Note that you speak or write with an AI | Art 50 Abs 1 | AI search: Note about each answer ("Answer of an AI, information without guarantee; prices and availability from the shop"). Phone and WhatsApp: first sentence. AI call to confirm the account: first sentence ([34]](34-ki-lokal.md)). |
| **Machine-readable marking** generated texts, images and sounds | Art 50 Abs 2 | Mails: Header `X-KI-Erzeugt: ppc-ki/<Modell>/<Version>` and visible notice; PDF offers: XMP metadata (`ppc:kiErzeugt`, model, version, date) and footer; images and sound (later): C2PA origin and watermarks according to the Commission's Code of Conduct on Labelling. The exception is ‘supporting processing without substantial change' (e.g. B. Spelling) is not used to keep the rule simple. |
| Published AI texts on questions of public interest | Art 50 Abs 4 | Advisor and blog: AI drafts are always checked and released by a human being editorially (except for Art 50 Abs 4 subabs 2); nevertheless, note "made with AI support" . |
| Deceptively real pictures, sounds, videos (deepcakes) | Art 50 Abs 4 | The following are not provided for: B. Product video with AI voice): visible marking |
| AI competence of employees | Art 4 (by bus: promotion instead of guaranteed status) | Training register in the admin app, annual training and every new AI application (H-14); PPC continues to train as it was originally designed |
| Technical documentation and instructions for use | Art 11, 13 (high risk only) | voluntary in simplified form: **AI-File** (8.6) |
| Logging | Art 12, 19 (high risk only) | voluntary: `ppc-ki` logged task, model, version, test set status, runtime, result check (without personal data in plain text), 6 months |
| Human supervision | Art 14 (high risk only) | principle 3 in [34]](34-ki-lokal.md): AI never acts itself |
| Accuracy, robustness, cybersecurity | Art 15 (high risk only) | Test kit before each model change, number check, protection against prompt injection ([41]](41-architektur-sicherheit-pruefung.md), Section 10); AI components in SBOM and vulnerability ([46]](46-lieferkette-sicherheitsnachweise.md)) |
| Serious incident | Art 73 (high risk only) | In the meantime, the VF-01 ff. was the first to be reported as a VF-01 ff. B. Wrong commitment to customers, data flow through prompt injection |
| Data protection | GDPR; Art. 10 para. 5 AI-VO (sensitive data only to avoid distortions) | No sensitive data in RAG or prompts; data protection impact assessment for mail evaluation ([41](41-architektur-sicherheit-pruefung.md)) |
| No GPAI model | Art 53 | Fine tuning only with little effort (LoRA, prompt, RAG); effort per run in the AI file; no passing on changed model weights to customers. Should this ever be planned: technical documentation, copyright strategy and summary of training data according to Art 53, before H-11. |

### 8.5 Devices and software with AI in the assortment

1. **Mandatory field `ki_funktion`** Each article (no, assistant, detection, creates content, security function) with the manufacturer's indication. The product page shows the block "KI in this product" with the manufacturer's text and a link to the user manual.
2. **High risk AI is not included in the range** (z. B. The software for selecting applicants, for access control with facial recognition, for credit rating). If Wolfgang Preier wants to do so later: Check dealer obligations under Art 24 (CE according to AI-VO, EU declaration of conformity, instructions for use; do not offer if you have any doubts; inform authorities) as extension X-09 in [43](43-erweiterungskatalog.md).
3. **Self-contained equipment:** Hat ein Eigenbau-Gerät eine KI-Funktion, die eine Sicherheitsfunktion erfüllt (z. B. AI-controlled shutdown in case of overheating) and the device is subject to an act from Annex I with examination by a notified body, the AI is high risk **2.8.2028** and PPC as a product manufacturer their supplier (Art. 25 (3)). Rule: Self-build devices do not get AI security function; security functions remain firmly programmed. Radios (RED) with AI remain outside of Article 6 (1) without a notified body.
4. **"KI-Server" under PPC name** (Hardware with preinstalled local model): PPC is the provider of the system. Supplements: reference to AI interaction and marking (Art 50), model card and license of the model provider, instructions for use with limits of the model, reference to the obligations of the customer as operator. Entry in the AI file per model family (H-01 and H-11).

### 8.6 AI file (data model)

Part of the manufacturer's file (section 5), sealed in the Journal ([06](06-journal.md)), 10 years after the end of the operation:

| Field | Contents |
|---|---|
| `ki_system` | Name, purpose, role of PPC (provider, operator, distributor), user groups |
| `modell` | Name, version, checksum weights, license, model provider, model card, GPAI yes/no |
| `anpassung` | Type (Prompt, RAG, LoRA), data sources, estimated computing effort |
| `einstufung` | Test type 5, Annex III (per point), Annex I, result, justification, date, examiner |
| `transparenz` | Note texts, labelling procedures (headline, XMP, C2PA), sample H-12 |
| `pruefsatz` | Version, result per model change |
| `vorfaelle` | References to VF cases with category AI |
| `schulung` | Reference to the training register |

### 8.7 Procedures

| Nr. | Procedure | Trigger | Steps | Deadline |
|---|---|---|---|---|
| H-11 | Check AI use | new AI use, model change, new product range with AI, new legal status | Determine the role (8.2), check Art 5, check Annex III and Annex I (8.3, 8.5), define Art 50 obligations, data protection, test kit, create AI file, release with Admin Level 3 | before use |
| H-12 | Checking the marking | monthly | Sample of 20 AI issues (mail, PDF, search): Note visible, header and XMP available; Ticket error | monthly |
| H-13 | AI errors or abuse | Customer or employee report, test kit fails, suspicion of prompt injection | Disable task (return to default template, [34](34-ki-lokal.md) Principle 5), incident according to VF-01 ff., cause, test kit supplement, inform customers if a false statement arrived at him | Without delay |
| H-14 | AI competence | Entry, annual, new AI use | Training (limits of the model, labelling, no customer data in online AI, prompt injection), proof in the training register | annual |

Co-author: OpenAI Codex
