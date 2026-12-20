> English machine translation for review · Co-author OpenAI Codex · [German source](../../foerderung/README.md)

# Support documents: NLnet and FFG

As of: Plan 1.0.16, 9. ==References== Applicant: Ing. Wolfgang Preier (NLnet: sole proprietorship PPC; FFG: sole proprietorship or GmbH after FFG initial interview; decided O-96).

> **As of 1.0.24 (10.12.2026): NLnet is obsolete.** NLnet does not accept applications involving generic AI in writing or development [T-46], both of which are the case. Applications A, B and C remain only as archives. **Decision Wolfgang Preier (10.12.2026, 01:26): only FLOSS/fund, otherwise self-financing.** Moved with `funding.json` in the repository ppc-sealservice (projects PPC-Seals, PPCShop PQ-Journal, ShopTest-Simulators) and references to the repositories. Overview of all the programmes tested: [foerderlandschaft.md](foerderlandschaft.md). The FFG project description remains as a reserve; the FFG explicitly allows AI for applications [T-47].

This folder contains the **texts completed by the application** for two conveyor routes. It builds on the [Förder-Baukasten]](../neuheiten/README.md) (N-01 to N-08) and adds what evaluators additionally require: **technical description, relation of parts, work packages, demarcation between applications**.

## Overview of the routes (Research 9.12.2026)

| | NLnet (NCI, EU funds) | FFG basic programme small project (Austria) |
|---|---|---|
| Programmes | **Restack** (open Internet stack; explicitly also supply chain security, reproducibility, confidence building technology) and **CodeSupply** (Software metadata: origin, license, vulnerabilities) [T-40], [T-41] | Small project for SMEs, open to the topic [T-44] |
| Deadline | **3. January 2027, 12:00 CET** (next round, usual every two months) [T-42] | **ongoing** Applicable [T-44] |
| Height | **5,000 to 50,000 €** for the first application; up to € 150,000 per project according to successful smaller projects [T-43] | Until **60 %** the eligible costs (small enterprise 45 %, with cooperation up to 60 %), not more than: **90.000 €** Funding, duration 1 to 18 months [T-44] |
| Language | **English** | German |
| Evaluation | Technical excellence and feasibility 30 %, relevance, impact, strategic potential 40 %, cost efficiency 30 %; threshold 5.0 out of 7 [T-43] | Quality of the project, suitability, benefit and exploitation; most frequent reason for refusal: underrated development difficulty (risk) [T-45] |
| Obligation | Results under free or open source license; **AI disclosure** in the form (whether and how generative AI was used in writing) [T-42] | Project description according to FFG template (Chapters 1 to 7), cost plan in the eCall [T-45] |
| Exclusion | Restack: AI projects expressly not in scope [T-40] | Double funding of the same cost |

## Which part to go

| Novelty | NLnet | FFG | Reasons |
|---|---|---|---|
| N-02 Journal with hybrid PQC seals and open seal service PPC seals (Ch. 49) | **Restack** (Appendix A, version 2: €45,000) | – | confidence-building technology, reusable independently |
| N-05 / chap. 46 embedded SBOM, OpenVEX, update tracking | **CodeSupply** (application B) | – | Software metadata, origin, vulnerabilities |
| N-06 Simulators Bank and parcel service | **Restack** (application C) | – | open standards (ISO 20022, EBICS), testability, interoperability |
| N-01 Cash registers | – | **FFG** | Core development of the shop, high development risk |
| N-03 handover with QR and passkey | – | **FFG** | as above |
| N-04 two-stage B2B release | – | **FFG** | as above |
| N-07 Relapse contract | – | **FFG** | as above |
| N-08 local AI | – | FFG (optional work package) | for NLnet Restack not in volume |

**No double funding:** Every working hour is exactly one request. The NLnet applications concern standalone reusable libraries and tools; the FFG application concerns the business processes of the shop which these libraries are used to perform. **use**But not develop. The demarcation is expressly stated in each application.

## Contents

| File | Purpose |
|---|---|
| [foerderlandschaft.md](foerderlandschaft.md) | **Neu 1.0.24:** audited funding programmes worldwide (10.12.2026), attitude to AI, decision |
| [total technical description.md](technische-gesamtbeschreibung.md) | **Technical description and context** of the overall system: components, interfaces, data flows, dependencies, security model, standards, maturity. Annex to all applications. |
| [nlnet/A-restack-pqc-journal.md](nlnet/A-restack-pqc-journal.md) | NLnet application A (English), field field; version 2 with PPC seals |
| [nlnet/A-reading version.md](nlnet/A-lesefassung.md) | Reading version of application A in German: changes, work packages, what Wolfgang must check |
| [nlnet/B-codesupply-embedded-sbom-vex.md](nlnet/B-codesupply-embedded-sbom-vex.md) | NLnet application B (English) |
| [nlnet/C-restack-bank-parcel-simulators.md](nlnet/C-restack-bank-parcel-simulators.md) | NLnet application C (English) |
| [ffg/project description-smallproject.md](ffg/projektbeschreibung-kleinprojekt.md) | FFG project description after template, chapters 1 to 7 |
| [checklist submission.md](checkliste-einreichung.md) | What Wolfgang must enter or decide before submitting the application |

Graphic of the connections: [23_response_response](../../diagramme/23_zusammenhaenge_foerderung.png).

## Decisions on applications (9.12.2026)

| Nr. | Question | Decision |
|---|---|---|
| O-95 | Hourly rate | **75 €/h** In all NLnet budgets (the FFG includes actual personnel costs) |
| O-96 | Applicant | **Freely selectable**Both companies are owned by Wolfgang Preier; NLnet via the sole proprietorship, FFG after initial consultation |
| O-97 | Order | ~NLnet A, B, C to 3.1.2027, afterwards FFG~~ **replaced 10.12.2026 (O-103): no NLnet, only FLOSS/fund, otherwise own financing** |
