> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/50-cradipa-anbindung.md)

# 50 CRADiPa in the PPCShop: Connection via interfaces instead of double development

Version 1.0.27 · new on 10.12.2026 (1.0.25), coordinated with the Antigravity memo (1.0.26), implementation status (1.0.27), commissioned by Wolfgang Preier (10.12.2026, 01:34): "Check how CRADiPa can be integrated into the PPCShop via interface so that no double development has to take place. In the PPCShop API, MCP and Web interfaces for all tasks that CRADiPa must perform, including seal and seal repository.

Tested status: CRADiPa `main` (Workspace 0.9.0, README v0.10.0, 16 Crates), manual chapter 03 "Software, Module and API Reference", schema `schemas/cce-v0.1.schema.json`. CRADiPa is developed by Wolfgang Preier with antigravity; PPCShop, PPC Seals and ShopTest with Claude. This chapter is the **Proposal by Claude**; The points marked with "Antigravity" are requests to the CRADiPa page and must be confirmed there.

## 1 Principle: who is responsible for what

| System | is responsible for: | is **not** responsible for: |
|---|---|---|
| **PPCShop** | master data (articles, suppliers, parts, devices with serial numbers), orders, shipments and packing space, customers, journal, admin-shares (stages, IT-ticket), manufacturer file as storage (declarations, test reports as PDF/A), registration clocks and sending by Wolfgang | Evaluation of EU rules, product passport, PPWR calculation, EPR sum, feed comparison, ENISA draft |
| **CRADiPa** | Legal rules (Rego, `eu-core`), Product Pass (DPP, QR, GS1 Digital Link), PPWR Art. 24 Empty space and carton selection, EPR sum per country and material, monitoring against CSAF, KEV and Safety Gate, ENISA report design, SD-JWT proof, ZK proof, Federation (GTIN Commons) | Orders, payments, customers, journal |
| **PPC Seals** (`ppc-sealservice`, Kap. 49) | Timeliness and immutability for hashes of all evidence of both systems | Contents |
| **ppcshop seal** (Repositories) | Public storage of day seals and proof lists (mirror on GitHub) | – |

Rule: **What CRADiPa can do, PPCShop does not rebuild.** PPCShop provides the data and shows the results. If CRADiPa is missing something, it will be added there (please be an antigravity), not in the shop.

## 2 What is missing or changes in the plan

| Plan to date | Neu | Page 3 |
|---|---|---|
| Chapter 44(3) Register of all regulations, "Assistant assigns acts to" (H-01), Regulatory Radar (H-08) | CRADiPa standard test `PolicyEvaluator` (`eu-core.rego`), PPC's own rules (e.g. B. Self-made devices, AI-VO §8) as **additional rego package** `ppc.rego`that loads CRADiPa | no own rule engine in the shop |
| Chapter 44(5) Table `produktpass` | DPP data in CCE envelope at CRADiPa; shop holds only reference (GTIN, `gs1_digital_link`, as of ) | Table not applicable |
| Chapter 45 §4 P-02 Carton selection and empty space, §5 Calculations | `POST /api/v1/ppwr/assess` by CRADiPa at the packing place | 3D rule is not applicable |
| Chapter 45 P-06 Quantitative declaration | `POST /api/v1/epr/record` per consignment; `GET /api/v1/epr/summary` per period; Shop only generates the receipt with seal | own sum formation is not necessary |
| Kap. 46 §6 `ppc-vuln` (Feeds, hits) for **Products sold** | `GET /api/v1/monitoring/scan` by CRADiPa | `ppc-vuln` remains only for the **own software** (SPOM of the shop); for this SOVECA is the suitable candidate (same logic as here, own proposal) |
| Chapter 46 §7 SW-04, §8 VF-06 Registration forms | `POST /api/v1/monitoring/enisa-draft` delivers the design with 24 h/72 h/14 d; shop sets the clocks, shows the design, Wolfgang sends off (level 3) | `ppc-nachweis` does not create own ENISA forms |
| 03 Product page Mandatory blocks GPSR, Pass | Web Component `<cradipa-passport>` and `/01/{gtin14}` | own representation is omitted, shop binds a |
| Kap. 44 §5 `modell`, `konformitaet`, `teil`, `geraet`, `registrierung`, `pflicht`, `vorfall` | **Stay in the shop** (CRADiPa does not have a data model); the shop transfers the fields derived from this to CRADiPa (section 4) | unchanged |

Estimated savings in schedule (Ch. 17): module week H1 halved, PPWR part of level 2 approximately 1 module week, `ppc-vuln` for products 1 module week; new 1 module week "CRADiPa connection" (section 7). Net about 1.5 module weeks less.

## 3 Structure

```
                 Internet (sedat)
                      │
   ppcshop.online ────┼── statische Seiten von ppc-sitegen: Pflichtblöcke, /pass/{gtin}.json, /01/{gtin14}
                      │      (zur Build-Zeit aus CRADiPa erzeugt, kein öffentlicher Weg zu CRADiPa)
   PPCShop (Rust) ────┼── ppc-cradipa (Client, HMAC v1) ──► CRADiPa-Edge (private API, nur intern)
      │   ▲           │
      │   └── Rückruf: GET /api/v1/compliance/katalog  ◄── CRADiPa CatalogSource „ppcshop“
      │
      ├── Journal-Ereignisse COMPLIANCE_*  ─► Tagessiegel ─► PPC-Seals ─► ppcshop-siegel
      └── MCP-Server des Shops: Werkzeuge cradipa_* (weitergereicht, mit Admin-Stufen)
```

* CRADiPa runs as **own service** (`cradipa-edge`, container or systemd unit) on the shop VM, bound to `127.0.0.1` or the internal network. No installation as a library: separate responsibility (Antigravity/Claude), separate releases and CRA-proofs, replaceable.
* **No public way to CRADiPa** (as amended in 1.0.26 after the Antigravity memo): `cradipa-edge` runs in the core network zone (App-VM) next to `ppc-core`, without access to the schemas of the shop. Own data are in the schema `cradipa` with the role `cradipa_app` or in a separate SQLite file. All Public Generates `ppc-sitegen` static at build time.
* CRADiPa: Orders continue (Ch. 40 Relapse). Product pages show the last saved pass from the shop cache with date; Pack space falls on "Select carton manually and measure blank space" and marks the shipment for rebooking; monitoring catches missed runs.

## 4 contracts (continued in Chapter 49)

### SD-04 Product data: PPCShop → CRADiPa

* **Direction Push:** PPCShop sends the CCE envelope for each release or modification of an article (Ch. 07, chap. 44 H-01) `POST /api/v1/products`. **Direction pull to balance:** CRADiPa picks up at night `GET /api/v1/compliance/katalog` from the shop (new shop API, supplies all envelopes with `etag`) so that nothing is lost. Please to Antigravity: `CatalogSource`-Adapter `PpcShopCatalogSource` (as `JsonCatalogAdapter`, with HMAC v1).
* **Illustration Shop → CCE v0.1:**

| CCE field | from the shop |
|---|---|
| `product_identity.gtin`, `name`, `mpn`, `shop_role` | Article `shop_role` from `hersteller.modell.rolle` (manufacturer, trader, importer) |
| `economic_operators.manufacturer`, `eu_responsible_person` | ==References== Manufacturer's strain (Ch. 44 §7 catalogue fields) |
| `cra_digital_security.*` | `modell.rechtsakte`, CE, `konformitaet` (Reference to the statement), support end; `sbom_commitment` = SHA-256 of the SBOM (own construction: from the build, chap. 46; external equipment: from the manufacturer, otherwise empty); `vex_status` from the last evaluation |
| `dpp_physical_circularity.*` | Battery, EPREL, spare parts years, WEEE and countries from `hersteller.registrierung` |
| `ppwr_packaging.*` | `verpackung.artikel_verpackung` with components, dimensions, explanation, sorting instructions |
| `gpsr_safety.warnings` | Warnings per Article |
| `trust_and_proofs.trust_tier` | `1` for manufacturer's test data (admin level 2), otherwise `0` (draft; rule `TRUST-001` Keeps him on yellow) |

* Answer: `POST` stores only (201); the CRADiPa traffic light (green, yellow, red) with rule IDs brings the shop to each destination country `GET /api/v1/products/{gtin}?country=..&date=..` and checks that the stored envelope is similar to the sent one (1.0.27, after testing against the real CRADiPa). The shop stores them each. **Red locks the sale** to the countries concerned (Ch. 44 §1). Yellow creates an admin task (Ch. 48).
* Journal: `COMPLIANCE_GEPRUEFT` with article, CCE-Hash, standard level (`eu-core-JJJJ.MM`), traffic light.

### SD-05 Packing space and EPR: PPCShop → CRADiPa

* P-02: `POST /api/v1/ppwr/assess` with carton candidates and sales packaging; result blank space in %; `compliant_art24`, recommended carton. Deviation only with justification (admin level 1), Journal `VERPACKUNG_BEWERTET`.
* After dispatch: `POST /api/v1/epr/record` per consignment (country, material code, mass, type of customer). P-06: `GET /api/v1/epr/summary?period=JJJJ-MM`; The shop makes the receipt (PDF/A, chap. 23) and seals it.
* Please to Antigravity: Type of customer (household/commercial) and withdrawal deduction (P-04) in `EprLedger` supplement, if not yet available; idempotency via a consignment identification.

### SD-06 Monitoring and reporting: PPCShop

* Daily and with new feed entry: PPCShop calls `GET /api/v1/monitoring/scan`. Results are to transactions (SW-01 for products, H-03 market observation).
* In the event of an accident, actively exploited vulnerability and serious safety incident, the following classification is separate ([P-01]:](51-abnahme.md)). In case of serious incident, follow own conclusion one month after incident notification, until contract extension manually. For the actively exploited vulnerability: `POST /api/v1/monitoring/enisa-draft`;The shop sets the alarm clocks (VF-02), shows the design in the admin app, Wolfgang sends off (level 3). Journal `MELDUNG_ENTWURF`, `MELDUNG_ABGESCHICKT`.
* The shop itself determines the serial numbers affected by customers (devices, system directory).

### SD-07 Public pages: Web (static, modified in 1.0.26)

* `ppc-sitegen` asks when creating each product page `GET /api/v1/public/passport/{gtin}` Internally and renders the mandatory blocks (GPSR, battery, support period, packaging) and the DPP-QR-SVG **static with askama**. This works without JavaScript and corresponds to the CSP. **If a mandatory field is missing or the traffic light red, the page will not be published** (Kap. 03).
* `ppc-sitegen` writes additionally `/pass/{gtin}.json` (public projection) and `/01/{gtin14}` (GS1 Digital Link as static page or. JSON) on the same origin.
* Optional `<cradipa-passport>` with `cradipa-wasm` under `/assets/` as an improvement (change countries, check offline). The prerequisite are the findings CR-06 and CR-07 in CRADiPa. sedat sets `'wasm-unsafe-eval'` only on the product pages.
* Nachweise für Firmenkunden (SD-JWT) holt `ppc-edge` in the customer account internally with CRADiPa and issues it as a download.

### SD-08 Seal: CRADiPa proof → PPC seals → ppcshop seal

* Each proof of both systems receives a **Hash in the PPC seal log**: CCE-Hash (SD-04), SBOM-Commitment, SD-JWT-Digest, ZK-evidence-envelope, EPR-month-proof, ENISA-design and message.
* Way 1 (without change to CRADiPa): The shop books the hashes as journal events; the daily seal of the journal (Ch. 06, 49) covers them and is published in **ppcshop seal** ==References==
* Way 2 (proposed by Antigravity in the memo): new port `TransparencySealPort` (`submit_hashes`, `fetch_proof`, `verify_proof`) with adapter `PpcSealServiceProxy` (`POST https://seals.ppc.at/v1/hashes`, Reply Declaration and Checkpoint, chap. 49 API v1). Then CRADiPa enters each proof itself, also for other shops, which use CRADiPa without PPCShop.
* Check: `cradipa-verify` and `ppc-verify` both recognize the evidence of the decision (common format C2SP tlog-tiles / signed-note).

### SD-09 MCP: AI tools

* The shop's MCP server (O-50) is sufficient for CRADiPa tools `cradipa_validate_gtin`, `cradipa_evaluate_product`, `cradipa_assess_ppwr_carton`, `cradipa_generate_dpp_qr` continue, **Reading only** and the admin level of the caller. Writing calls (save product, book EPR) are not available via MCP; they only run via SD-04/SD-05.
* Additional shop tools `ppc_artikel_compliance` (light and rules of an article) and `ppc_meldung_status`.

### Common rules for SD-04 to SD-09

* Authentication internally: **HMAC v1 like SD-01** (Header Client ID, timestamp, None, signature via method, path, body hash), separate keys per direction; additional binding to `127.0.0.1` or internal network. Please to Antigravity: Test in `cradipa-edge` for all non-public paths.
* Idempotency over `Idempotency-Key`; Time limit 5 s (packing 2 s), 3 repetitions with waiting time.
* Versioning: Path `/api/v1`, Schema version in envelope (`envelope_version`; the shop checks at start `GET /health` to minimum version.
* Tests: CI from PPCShop builds **the real CRADiPa** from the public repository (fixed commit, checksum) and plays SD-04 through to SD-08, including malfunctions (service off, time out, wrong signature). A simulator in ShopTest is not necessary because CRADiPa is open and locally runable.

## 5 Security and error points in CRADiPa (indicative message of 9.12.2026)

| Nr. | Findings (tested 10.12.2026) | Weight | Proposal |
|---|---|---|---|
| CR-01 | Private Paths of `cradipa-edge` (Write products, book CSV import, EPR, generate CC proof, monitor, MCP proxy) **no authentication**; Protection only by binding to `127.0.0.1` | high, as soon as not only local | HMAC v1 or mTLS for all non-public paths; refuse to start if `CRADIPA_BIND` is not local and no key set |
| CR-02 | Without `CRADIPA_ISSUER_SEED_HEX` uses `cradipa-edge` one **fixed development key** for SD-JWT | High in production | Switch "Production: no start without key; key from signer VM/KMS |
| CR-03 | Evidence only with: **Ed25519**, no post-quantum signature | medium (PPC O-13: PQC first) | hybrid Ed25519 + ML-DSA-65 as `ppc-siegel` (AWS-LC), or signature via the SD-01 signing service |
| CR-04 | Version inconsistent: Workspace `0.9.0`, README `v0.10.0` | Low | Maintain version in one place, check in `cargo xtask check` |
| CR-05 | Storage SQLite/JSON next to PostgreSQL 18 of the shop | Low | own scheme `cradipa` with roll `cradipa_app` (Proposal of the memo) or own SQLite file with daily backup in WORM; no access to other schemas |
| CR-06 | `<cradipa-passport>` Sets styles inline (`<style>` in Shadow Root), which blocks the CSP `style-src 'self'` | Medium | Styles from `/assets/cradipa-passport.css` load or `adoptedStyleSheets` |
| CR-07 | Widget calls `api-base` at term (passport and test by POST), but CRADiPa is not public | Medium | Data from `/pass/{gtin}.json` The same origin, test only on: `cradipa-wasm` |
| CR-08 | `POST /api/v1/epr/record` rated `Idempotency-Key` not from: twice sent returns double mass (referred to 10.12.2026) | medium (wrong EPR message) | Idempotence on consignment identification in the `EprLedger`; until then, the shop never repeats EPR bookings and books in case of failure |
| CR-09 | Answer given by `/api/v1/ppwr/assess` with `empty_space_pct` and `compliant_art24`, without volumes | Low | Supply carton and product volumes so that the proof can be calculated |

Answer to Antigravity with all points: `CRADiPa-Plan/docs/integration/02-antwort-claude-zur-abstimmung.md` (Drive), copy in the project files. Storage of seals for at least 10 years (CRA), not 7. The shop will not use CRADiPa productively until CR-01 and CR-02 are fixed.

## 5a Implementation status (1.0.27)

| Was | Wo | Status |
|---|---|---|
| Contract SD-04 to SD-09 | PPCShop `docs/schnittstellen/cradipa.md` (paragraph 2) | Valid (O-105); copy for antigravity in drive folder CRADiPa plan/docs/integration |
| Crate `ppc-cradipa` (CCE v0.1, illustration, client HMAC v1, relapse, catalog API) | PCCShop 0.4.0 | ready, 5 CCE reference vectors loss-free |
| Test against real CRADiPa | `ci/cradipa-test.sh`, CI-Job `cradipa`, Commit 245668c | green |
| SD-08 Way 1: Evidence in the Journal | PCCShop 0.4.1, Migration 0006, `ppc_cradipa::journal` | Ready: `COMPLIANCE_GEPRUEFT`, `VERPACKUNG_BEWERTET`, `EPR_GEBUCHT`, `EPR_MONATSBELEG`, `MELDUNG_ENTWURF`, `MELDUNG_ABGESCHICKT`, `NACHWEIS_ERFASST` (all information only; file hash bound in canonical payload when document is received, `doc_sha256` (in addition as a reference) |
| Shop API, Packplace, Reporting Watches, MCP | PPCShop | with the steps specified in section 7 |
| CR-01, CR-02, CR-08 | CRADiPa (Antigravity) | open; productive only after |

## 6 Division of tasks

| Wer | Task | Repository |
|---|---|---|
| Claude | Crate `ppc-cradipa` (Client SD-04 to SD-07, HMAC v1, relapse cache), shop API `GET /api/v1/compliance/katalog`, CCE figure with tests against the 5 CCE reference vectors, journal events `COMPLIANCE_*`, MCP forwarding, integration `<cradipa-passport>`, CI race against real CRADiPa | PPCShop |
| Claude | Rego package `ppc.rego` (PCC own rules: self-construction, AI-VO, manufacturer's obligations from chapter 44) as a contribution to CRADiPa | Proposal as PR to CRADiPa after release |
| Antigravity | CR-01 (SD-01 middleware), CR-02 (before production), CR-03, CR-04, CR-06, CR-07; `PpcShopCatalogSource`; `TransparencySealPort`/`PpcSealServiceProxy`; EPR Supplements (SD-05) | CRADiPa |
| both | Contract file `docs/schnittstellen/cradipa.md` in PPCShop, same version in CRADiPa manual; any new version on both sides | PPCShop, CRADiPa |
| Wolfgang | Decisions O-104 to O-106 | – |

## 7 Order

1. Agreement (this chapter) with Antigravity; fix CR-01 and CR-02 in CRADiPa.
2. PPCShop: `ppc-cradipa` with SD-04 and SD-07 (Level 1, according to catalog chap. 07), CI vs. CRADiPa.
3. SD-05 with the packing space (level 2), SD-06 with the incident run (level 2).
4. SD-08 Way 1 immediately with the Journal; Way 2 as soon as PPC Seals D1 runs.
5. SD-09 with the MCP server of the shop.

## 8 Decisions

| Nr. | Question | Proposal |
|---|---|---|
| O-104 | CRADiPa as its own service next to the shop or as a library in the shop | **Decided 10.12.2026: own service** (Section 3) |
| O-105 | Where is the valid contract? | **Decided 10.12.2026:** in PPCShop `docs/schnittstellen/cradipa.md`"CRADiPa refers to this |
| O-106 | Substitute parts of Chapters 44 to 46 to CRADiPa according to section 2 | **Decided 10.12.2026: yes**, as shown in the table |

## 9 versions of this chapter

* 1.0.25: new (test, SD-04 to SD-09 contracts, CR-01 to CR-05 findings, task division).
* 1.0.26: tuned with the Antigravity Memo 01: CRADiPa all internal, SD-07 static over ppc-sitegen, `TransparencySealPort`, CR-06 and CR-07 findings, memory according to CR-05.
* 1.0.27: State of implementation (section 5a), SD-04 traffic light on `GET`, CR-08 and CR-09 findings.

Co-author: OpenAI Codex
