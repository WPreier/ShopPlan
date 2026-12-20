> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/49-siegeldienste-vertraege.md)

# 49 Seal services: contracts, agreements and own offer

Version 1.0.23 · new on 9.12.2026 (1.0.21), O-102 decided (1.0.22), repository and address specified (1.0.23) according to Wolfgang Preier's specification (9.12.2026, 22:08 h)

The journal's daily seal (Ch. 06) needs three services: **Signing Service** on the signier VM, a **Qualified timestamp** (O-21, V-39) and a **WORK** (O-09, V-08). This chapter defines what PPC requires of each of these services. The definition is from the perspective of PPC. The opposite side is for the time being a simulator in ShopTest, which **Provisionally accepted**: He implements it exactly and tests keep the behavior. This allows the implementation to continue before a provider is selected. A real provider must meet the same points later on, or the adapter in PPCShop is adapted (new version of the contract).

## 1 List

| Nr. | Contract | Counterparty (final) | Opposite (provisional, accepted 9.12.2026) | Technical version |
|---|---|---|---|---|
| SD-01 | Signing service Log v1 | `ppc-signer dienst` on the signier VM (own operation) | `signier-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/signierdienst.md` |
| SD-02 | Time stamp RFC 3161 | qualified trust service providers (V-39) | `tsa-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/zeitstempel.md` |
| SD-03 | WORLD S3 Object Lock | MinIO local and EU copy with Object Lock Compliance, seven years according to Chapter 40 (V-08, O-09) | `worm-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/worm.md` |

Proof of both sides: PPCShop `ci/sim-test.sh` (runs in CI). The test is on the simulator, fetching the time stamp, dropping off in the WORLD and checking everything with `ppc-verify`, a separate written test program with other crypto library. After that he plays three faults: false signature, time stamp with foreign key, forgotten lock. Everyone must be recognized and nothing that is wrong must be saved.

## 2 SD-01 Signing Service (internal agreement)

The signing service is a dedicated service of PPC. The agreement is valid between the shop (`ppc-ledger`==References==

| Point | Definition |
|---|---|
| Task | signed only seals that connect to the last one without any problems (number, follow number, hash of the predecessor), with Ed25519 and ML-DSA-65 |
| Notification | HMAC-SHA256 per request, secret per client ≥ 32 bytes, time window ±120 s, nonce unique; purpose per client (`journal`, later `beleg`) |
| Repeat | same body provides the same seal (idempotent); condition is written permanently before the answer |
| Inspection of the shop | check each seal with the deposited public key and demand the same body, otherwise discard |
| Key | only encrypted on the disk; unlock when starting with Clevis and two Tang servers, passphrase as relapse (O-32) |
| Availability | once a day (02:15); if the service fails, the next run will follow. Destination: Seal at least 24 hours after the end of the day |
| Key changes | new keys per year or if suspected; old public keys remain in the `ppcshop-siegel/schluessel/` |
| Protocol | every signed request in `protokoll.jsonl` on the VM |

## 3 SD-02 Qualified time stamp (requirements to the provider, V-39)

| Point | Definition |
|---|---|
| Legal basis | qualified electronic time stamp according to eIDAS (Regulation (EU) No 910/2014, Articles 41 and 42) [EU-910]; provider on the EU trust list |
| Protocol | RFC 3161 over HTTPS, `application/timestamp-query`/`-reply`; SHA-256; Nonce; `certReq` |
| PPC test | Hash, None, signature about the signed attributes, certificate with critical use only "timeStamping", valid at time, chain to deposited anchor |
| Quantities | one stamp per day (around 365 a year), tips when catching up after failure |
| Answer time | less than 30 seconds; in case of failure, PPC shall re-trace, the seal itself shall remain valid |
| Storage | Tokens as `siegel-NNNNNN.tsr` in database, WORM and `ppcshop-siegel` |
| Still to be clarified with the provider | Registration (user/password or client certificate), price per stamp or package, trust anchor, cancellation |

## 4 SD-03 WORK Store (Requirements for Memory, V-08)

| Point | Definition |
|---|---|
| Interface | S3 compatible, Signature Version 4, Path style |
| Lock | Object Lock in mode **COMPLIANCE** (the account holder cannot delete either), versioning to |
| Deadline | At least seven years from the date of deposit and until the beginning of the 8th century. Calendar year after the seal year (7 full following years, § 132 BAO) |
| Rights of the shop | writing and reading, **not** delete, no bypass of the lock |
| PPC test | before HEAD (never overwrite), after HEAD (block and time limit checked); checksum SHA-256 |
| Ort | MinIO local and copy to an EU provider in the EU (Ch. 40) |

## 5 proposals: offer seal services themselves

The three services are almost finished. Many small companies have the same problem: they need to keep records unchangeable and verifiable, but they do not have their own solution. This can be an offer of PPC, suitable for hosting and service services (Ch. 19, chap. 37). A sequence is proposed in three stages.

### 5.1 Stage A: ‘PPC seal' as service (proposal, from stage 2 of the shop)

* **Was:** Customers send hashes of their records (cassage journal, invoices, protocols) via a simple interface. PPC forms a seal daily as for its own shop (Merkle-Wurzel, Ed25519 + ML-DSA-65), collects a qualified time stamp from a supplier and places everything in the WORLD. The customer receives a proof (Merkle path) per hash and can use the open test program `ppc-verify` test without PPC.
* **Why it fits:** The data itself does not leave the customer, only Hashes. A time stamp per day covers as many customers as possible, which keeps costs low.
* **Legal framework:** PPC would therefore be **none** qualified trust service providers. The qualified part comes from the time stamp purchased. This is honest and can be described in this way without conformity assessment.
* **Cost (estimate):** about 4 module weeks (clients, interface, proof per hash, billing).

### 5.2 Level B: WORLD archive on own servers

* **Was:** Object-Lock memory on PPC servers as hosting performance (Ch. 19), with the SD-03 check and monthly review report.
* **Effort:** about 3 module weeks after the D4 decrease O-09 (operation, monitoring, second location).

### 5.3 Level C: Qualified Trust Service (for verification only)

The amendment of the eIDAS Regulation by Regulation (EU) 2024/1183 [EU-2024-1183] introduced new qualified services, including: **Qualified electronic archiving** and **qualified electronic registers of operations** (electronic leathers). Implementing Regulations have been published, including (EU) 2025/2531 and 2025/2532 [EU-2025-2531] [EU-2025-2532]. A seal journal like PPC's is very close to such a register. However, it requires conformity assessment by an accredited body, supervision (in Austria the RTR), liability provision and ongoing audits. This is only worth it with many customers. **Proposal:** do not aim at now, but build the technology in such a way that a later application remains possible and take the question with you in a grant application (research, chapter 47 novelties). The implementing regulation which governs the service must be examined before an application is submitted to the text.

### 5.4 Repository

| Repository | Contents | When |
|---|---|---|
| `PPCShop` | The shop remains; the Krates `ppc-siegel`, `ppc-zeitstempel`, `ppc-worm`, `ppc-signer` and `ppc-verify` stay here for now | now |
| `ppcshop-siegel` (public) | Seal of the shop | Investment 9.12.2026 |
| `ppc-sealservice` (new, proposal) | Level A service: clients, interface, evidence; integrates the Krates from PPCShop as a solid-version Git dependency | if level A is decided |
| `ppc-pruefen` (new, proposal, public) | only `ppc-verify` with test vectors, so that customers and examiners can check without the shop code | with level A |
| `ShopTest` | the opposite side for tests, also for the new service | now |

**O-102 decided 9.12.2026, 23:31 (Wolfgang Preier):** If there is no public, free and secure open source service, PPC builds it itself and offers it. Result of the test and construction plan: Section 6.

## 6 PPC seal: examination, decision, construction plan (O-102)

### 6.1 What is already available (as of 9.12.2026)

| Service or software | What it does | Why it's not enough alone |
|---|---|---|
| FreeTSA.org [FREETSA] | free RFC-3161 timestamp on the net | not qualified, operation without contractual commitment, no bundling, no storage |
| Sigstore Timestamp Authority [SIG-TSA] | Open source software (Apache 2.0) for an own RFC-3161 service | only timestamp; not qualified; intended for software signatures |
| Sigstore Rekor (public instance) | public transparency log, freely usable | built for software signatures; no commitment to business records, no retention period under BAO |
| Trillian / Tessera [TRILLIAN] | Blocks for own transparency logs | only blocks, no finished service |
| OpenTimestamps, IETF Draft "Bitcoin-Anchored Temporal Proof" [OTS-DRAFT] | Time proof by anchoring in Bitcoin, free | Proof after hours; legally not a qualified time stamp |

**Result:** No free service connects what PPC needs: bundle many hashes per day (Merkle tree), sign hybrid and quantum-proof (Ed25519 + ML-DSA-65), with a **qualified** eIDAS timestamps provided; **7 years indelible** The Commission has already adopted a proposal for a directive on the approximation of the laws of the Member States relating to the labelling of dangerous substances. So PPC builds this service itself. The free services use PPC **additional** as an independent anchor: Every day seal also goes in recor and to OpenTimestamps. This costs nothing and makes it even harder to replace a seal unnoticed.

### 6.2 What PPC seal does

1. A client sends **only Hashes** (SHA-256) of his records, never the data itself: cash register journal, invoices, contracts, protocols.
2. PPC enters each hash into **Transparency Log** In the open format C2SP tlog-tiles (the same format as Sigstore and Certificate Transparency, so that existing tools and foreign "witnesses" can be checked).
3. Every hour the head of the log (checkpoint) is signed, daily a **Seal** as in the shop: Ed25519 + ML-DSA-65 from the signier VM (own purpose) `dienst`), **Qualified time stamp** (V-39), storage in the **WORM** (SD-03), with recor and opentimestamps.
4. The customer gets a hash each **Proof**: Merkle path, checkpoint, seal, time stamp. The open programme `ppc-verify nachweis` test it without PPC, even in 10 years.
5. A public page shows all checkpoints and seals, as well as `ppcshop-siegel` for the shop.

### 6.3 Construction plan

| Part | Contents | Cost (module weeks) |
|---|---|---|
| D1 Core | Repository `ppc-sealservice` (public, Apache 2.0); log in tlog-tiles format to PostgreSQL + tile files; API `POST /v1/hashes` (up to 1000 per request), `GET /v1/nachweis/{hash}`; Clients with HMAC login like SD-01; uses `ppc-siegel`, `ppc-zeitstempel`, `ppc-worm`, `ppc-signer` from PPCShop via Git with fixed version | 3 |
| D2 Check | `ppc-verify nachweis` and test vectors; own simulators in ShopTest remain the opposite side | 1 |
| D3 Free anchors | Entry of the seal hash in Sigstore Recor; OpenTimestamps; both only additional, failure does not disturb anything | 1 |
| D4 Operation | VM, monitoring, status page, security, witness signatures (Witness) of other logs | 1 |
| D5 Offer | Customer portal, prices, billing via the shop (Abo, chap. 19), service description | 2 |

Order: D1 and D2 start immediately, changing to Level 0 of the shop, because they continue to use the code from Module Week 2; the shop gets its seals later on via the same service. D3 to D5 follow at level 0. Funding: fits exactly NLnet application A (N-02, Journal with hybrid PQC seals); the application is supplemented by PPC seal.

### 6.4 What Wolfgang contributes

| Nr. | Contribution | For what |
|---|---|---|
| W-1 | Public Repository `WPreier/ppc-siegeldienst` create (this session may only be private) | D1 |
| W-2 | ~~Set address~~ **Done at 9.12.2026, 23:42:** `seals.ppc.at` | D1, D4 |
| W-3 | Select trusted service provider for the qualified time stamp and conclude contract (V-39); need: one stamp per day for shop and service together | D1 |
| W-4 | Provide VM for service and space in object storage with Object Lock (O-09) | D4 |
| W-5 | Legal advice: Service description and terms and conditions, liability, advertising statements (no "qualified trust service"), order processing is not necessary because only hashes arrive | D5 |
| W-6 | Prices and first test customers (own hosting customers) | D5 |

## 7 Versions of Chapter 49

* 1.0.21: Contracts SD-01 to SD-03, suggestions.
* 1.0.22: O-102 decided, examination of existing services, construction plan PPC seal, contributions W-1 to W-6.
* 1.0.23: Repository `ppc-sealservice` (0.1.0 with log core `seal-log`) and address `seals.ppc.at`; English name "PPC Seals" in NLnet application A (version 2); each repository receives documentaries, versioning, CHANGELOG and a weekly security report according to CRA (chapter 29).
* 1.0.24: NLnet lapsed (O-103); PPC Seals is financed by itself, Promotion Manifesto `funding.json` for FLOSS/fund in the repository ppc-sealservice (0.1.1).

## Sources

* [EU-910] Regulation (EU) No 910/2014 (eIDAS), consolidated version: https://eur-lex.europa.eu/eli/reg/2014/910
* [EU-2024-1183] Regulation (EU) 2024/1183 amending the eIDAS Regulation, consolidated in the text above (as amended by 20.5.2024): https://eur-lex.europa.eu/eli/reg/2014/910/2024-05-20/eng
* [EU-2025-2531] Implementing Regulation (EU) 2025/2531: https://eur-lex.europa.eu/eli/reg_impl/2025/2531/oj
* [EU-2025-2532] Implementing Regulation (EU) 2025/2532: https://eur-lex.europa.eu/eli/reg_impl/2025/2532/oj
* RFC 3161 Time-Stamp Protocol: https://www.rfc-editor.org/rfc/rfc3161
* [FREEETSA] FreeTSA.org: https://freetsa.org/
* [SIG-TSA] Sigstore Timestamp Authority: https://github.com/sigstore/timestamp-authority ; Sigstore "Trusted Time": https://blog.sigstore.dev/trusted-time/
* [TRILLIAN] Trillian: https://github.com/google/trillian
* [OTS-DRAFT] IETF draft draft-fassbender-scitt-time-anchor (Bitcoin-Anchored Temporal Proof): https://datatracker.ietf.org/doc/draft-fassbender-scitt-time-anchor/
* ISO 7064 MOD 97-10 as with the IBAN (payment reference): PPCShop `docs/zahlungsreferenz.md`

Co-author: OpenAI Codex

## SD-10 · Internal access to PPC Seals · 17.12.2026

[Adapter and test instruction in PPCShop 0.8.7](https://github.com/WPreier/PPCShop/blob/main/docs/schnittstellen/README.md) [API v1 of the seal service](https://github.com/WPreier/ppc-sealservice/blob/main/docs/api.md). This update updates the proposal on D1. The external service is still in development. SD-01 signed locally, SD-10 should submit a hash to the separate transparency log in the future. A receipt of acceptance does not fulfil a CRA reporting obligation and does not replace any WORM or time stamp.

For Shoplab use only the isolated test. The internal interface does not require a publicly accessible end point. GET /v1/healthy checks the readiness. POST /v1/hashes provides the assignment to log and index. GET /v1/evidence/{hash} can first give 425. Each signed attempt uses a new None. The shop holds evidence up to cryptographic verification separately from confirmed seals.

Prepare your own test client and secure key storage before connecting to seas.ppc.at. HTTPS transport, limited repeats in AP-11, client separation, detection check including both signatures and a shared partner sample are open. No automatic real activation due to configuration errors or failure of the mock.
