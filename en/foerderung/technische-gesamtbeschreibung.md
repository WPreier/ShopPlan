> English machine translation for review · Co-author OpenAI Codex · [German source](../../foerderung/technische-gesamtbeschreibung.md)

# Technical description PPCShop: parts, interfaces and connections

Annex to all applications for funding ([Overview](README.md)). Plan 1.0.16, 9. ==References== Author: Ing. Wolfgang Preier, Penguin Power Communication (PPC), with Claude (AI Assistant, see [Checklist](checkliste-einreichung.md) on AI disclosure).

This document describes the **Whole system** so that an expert understands without the remaining 47 chapters, **what is being built, how the parts are related and which part is to be supported in which application.** For details, each section refers to the relevant chapter of the plan.

## 1. Purpose and framework

PPCShop is a webshop with a commodity economy for an Austrian micro-enterprise that sells IT devices, assembles them itself (manufacturers in the sense of EU rules, [Ch. 44](../docs/44-herstellerpflichten-konformitaet.md)), services and subscriptions and delivers 90% to companies. Volume scaffolding: up to 1,000 items, up to 100 orders a day, up to 100,000 € annual turnover ([Ch. 01]](../docs/01-anforderungen.md)).

Precisely because the operation is small, three guiding principles are applied that shape the whole system:

1. **Checkable instead of trustworthy claims.** Each business incident is in an unchangeable journal with seals, which everyone can check for themselves (N-02).
2. **Each procedure has a planned relapse.** Abortion, time outrun, errors and completion are defined and tested for all 36 processes (N-07, [Ch. 47](../docs/47-ablaeufe-rueckfaelle.md)).
3. **Small separate programs with clear contracts.** Each program has exactly one task, one system user and only the rights it needs ([Ch. 41]](../docs/41-architektur-sicherheit-pruefung.md)).

## 2. System overview in one set per shift

| Shift | What's happening there | Main components |
|---|---|---|
| Entrance | A single program accepts all connections from the Internet, encrypted with TLS 1.3 and hybrid post-quantum key exchange, limited and filtered | `sedat` |
| Delivery | Static pages and media, pre-created and signed | `seda`, `ppc-sitegen`, `ppc-pubd` |
| External services | Everything a customer needs dynamically: account, shopping cart, checkout, search, return, delivery page | `ppc-edge`, `ppc-payhook`, `ppc-mcp`, `tannbru` |
| Core | Business logic: catalog, price, customer, order, contract, receipt, payment, reminder, delivery, tax | `ppc-core` |
| Proof | Unchangeable Journal, Seal, Independent Examination | `ppc-ledger`, `ppc-signer`, `ppc-verify` |
| Partners | Payment service, bank, e-bill, parcel service, distributors | `ppc-pay` with plugins, `ppc-bank`, `ppc-peppol`, `ppc-feed-*` |
| Manufacturer | Manufacturer file, parts list, weak points, packaging, duty calendar | `ppc-vuln`, `ppc-nachweis`, Schemes `hersteller` and `verpackung` |
| Data | A relational system of record with standby copy, with an archive with write lock | PostgreSQL D1/D2/D3, WORLD object memory |
| Test | Simulators for bank and parcel service, test client, AI-based tests | ShopTest (`sim/*`), `ppc-testclient` |

Graph: [Architecture](../../diagramme/01_systemarchitektur.png), [links for promotion](../../diagramme/23_zusammenhaenge_foerderung.png).

## 3. Components and their responsibility

The full table is given in [Ch. 02].](../docs/02-architektur.md). The parts which are important for the applications are: **Border** (which they explicitly do not do).

| Component | Responsibility | Border | Language | Application |
|---|---|---|---|---|
| `sedat` | single public input; TLS 1.3 with X25519MLKEM768, HTTP/2 and HTTP/3, ACME DNS-01 (Let's Encrypt) with ARI, limits and network filters per route, upstream pools | does not know any business data | Rust | available (own benefit, not supported) |
| `seda` | static files from memory | No logic | Rust | available |
| `ppc-edge` | Customer pages and APIs: account with passkeys, shopping cart, **Cash in hand**, Search, Return, Signing page, Delivery page | never writes directly into the journal; calls `ppc-core` | Rust | FFG |
| `ppc-core` | Business rules, check chain K-01 to K-20, conditions of order, payment, delivery, contract; time-limit run every minute; reconciliation run | no cryptography for seals; no partner protocols | Rust | FFG |
| `ppc-ledger` | Owner of the journal: `journal.buchen()`, Hash chain, Merkle trees, tag seal, WORK shelf | does not decide anything technical | Rust + PostgreSQL | NLnet A |
| `ppc-signer` | Ed25519 and ML-DSA-65; own VM, accessible only from the App-VM | knows no content except hash values | Rust | NLnet A |
| `ppc-verify` / `ppc-pruefen` | independent testing of chain, seals and Merkle-proofs; as program and as browser version (WebAssembly) | own code, does not communicate library `ppc-ledger` except for the Hash Treaty | Rust | NLnet A |
| `ppc-vuln` | Inventory of all parts lists, matching with feeds (OSV, EUVD, NVD, CISA KEV, EPSS, CSAF), VEX statements | does not decide on delivery, creates tasks | Rust | NLnet B |
| `ppc-nachweis` | Security file per release, update proof, drafts of reporting according to Art. 14 CRA | does not send anything to authorities themselves | Rust | NLnet B |
| Build chain | `cargo auditable`, `cargo cyclonedx`, `syft`, reproducible builds, in-to/SLSA origin, signed release manifest | – | Rust, Shell | NLnet B |
| `ppc-pay` + Plugins | single interface to online payments; one plugin process per provider via Unix socket and JSON | no card date touches PPC server | Rust | FFG (output), not NLnet |
| `ppc-bank` | chamt.053/054 read in, create pain.001/008; up to 2027 file over George, then EBICS | – | Rust | FFG (output) |
| ShopTest `sim/ebics`, `sim/paket`, `sim/kern` | virtual EBICS bank and virtual parcel service with error recording and controlled clock | does not replace a decrease with a real partner | Rust | NLnet C |
| `ppc-ki` | only place to local AI (ollama); only reading tools and designs | does not charge prices, does not trade | Rust | Optional FFG (N-08) |

## 4. Interfaces and formats

### 4.1 Internal interfaces

| Von → An | Weg | Format | Protection |
|---|---|---|---|
| sedat → Border services | HTTP/1.1 or h2 in the internal network | – | Network filter, Edge-VM only |
| `ppc-edge` → `ppc-core` | HTTPS in the transport network | JSON, versioned API (`/v1/...`) | Let's Encrypt certificate, private secret per service (no own certification body), rights per call |
| `ppc-core` → PostgreSQL | TCP in the data network | SQL on protected functions | own database roles; `SECURITY DEFINER` |
| `ppc-core` → `ppc-ledger` | **within the same transaction** (`journal.buchen(antrag)`) | Application as JSON under RFC 8785 | Role `ppc_ledger` has the tables; application may only call |
| `ppc-ledger` → `ppc-signer` | HTTPS, App-VM only, HMAC signed request per client | Hash value with purpose, two signatures out; only signed content in expected form | Signing-VM without Internet, each signature logged ([Ch. 06](../docs/06-journal.md)) |
| `ppc-pay` ↔ Plugin | Unix Socket | JSON lines, idempotence keys per intention | own system user per plugin |
| `ppc-core` → `ppc-ki` | HTTP local | MCP tools, reading only or design | Examination of each number in the result |

### 4.2 External interfaces and standards

| Partners | Standard | For what | Chapter |
|---|---|---|---|
| Browser | WebAutn Level 3 / Passkeys, including PRF extension | Login without password, delivery password safe | [20](../docs/20-kundenkonto.md), [09](../docs/09-lieferung.md) |
| Let's Encrypt | ACME (RFC 8555) with DNS-01 and ARI | Certificates for all names | [28](../docs/28-eingang-sedat-cluster.md) |
| Bank | ISO 20022 (camt.053/054, pain.001/002/008), EBICS 3.0 from 2027 | Account statements, direct debit, reimbursement | [08](../docs/08-zahlung.md) |
| Payment service | REST + Webhooks (Stripe for companies and private) | Credit card, card, klarna, PayPal | [08](../docs/08-zahlung.md) |
| E-bill | EN 16931: Peppol UBL via ecosio, Factur-X/CII and ebInterface 6.1 embedded in PDF/A-3b | Invoices to companies and the federal government | [12](../docs/12-buchfuehrung-bmd.md) |
| Package Service | REST with OAuth, Idempotency Key, Webhooks | Shipment, label, status, return | [09](../docs/09-lieferung.md) |
| Distributors | CSV, XML, REST per supplier | Prices and stocks up to 10 times a day | [07](../docs/07-import-preis.md) |
| Tax advice | BuErf package per month (signed) | Transfer to BMD | [12](../docs/12-buchfuehrung-bmd.md) |
| Public | MCP (Streamable HTTP), signed sitemaps and feeds | AI agents, price portals | [04](../docs/04-dienste-api-mcp.md) |
| Safety data | CycloneDX 1.6, OpenVEX, CSAF 2.0, in-toto, SLSA 1.0 | Parts lists and weak points | [46](../docs/46-lieferkette-sicherheitsnachweise.md) |
| Inspector | Hash contract v1, RFC 8785, RFC 9162 (Merkle), FIPS 204 (ML-DSA), RFC 8032 (Ed25519) | Independent review of the journal | [06](../docs/06-journal.md), [40](../docs/40-ausfallmodell-integritaet.md) |

## 5. Data flows

### 5.1 Order (asset by acceptance)

1. Client opens the register. `ppc-core` calculated the **Cash position** (all items, prices, delivery, taxes, releases) and spends it with version and checksum. Valid 30 minutes (O-91).
2. Customer clicks the order button. `ppc-edge` sends the checksum with.
3. `ppc-core` the **Test chain K-01 to K-20** new. If there is a difference (price, inventory, budget, delivery stagger, minimum value), the list of deviations is given. **with all consequences** the customer decides on each line ([Ch. 47 §6];](../docs/47-ablaeufe-rueckfaelle.md)).
4. All right, lay down **one** Database transaction to: order, reservations with expiration time, journal entry `BESTELLUNG_EINGEGANGEN`. From now on, the **Price fixed** (O-93).
5. Continue depending on the customer: online payment (stripe session 30 minutes), advance payment (3 working days), release with the customer and with PPC (2 working days), or **Immediate acceptance** auf Rechnung bzw. SEPA (O-92).
6. Only after payment or release: `AUFTRAG_ANGENOMMEN`, confirmation to the customer.

Charts: [Cash](../../diagramme/13_kasse_ablauf.png)[Price change](../../diagramme/14_kasse_preisaenderung.png)[States](../../diagramme/16_bestellung_zustaende.png).

### 5.2 Payment with partner (model for each external call)

```
beabsichtigt ──Aufruf──► bestätigt
     │                    ▲
     │ keine Antwort      │ Abgleich findet Vorgang
     ▼                    │
   unklar ──Abgleichlauf──┴──► abgelehnt
```

An external call is first called as **Purpose** with Idempotence key noted in the journal, then executed. If no answer, **not blind repeated**The synchronisation process asks the partner about the stand. The same pattern applies to bank, parcel service, e-bill and distributors ([Ch. 40])](../docs/40-ausfallmodell-integritaet.md)[Graphic relapse pattern](../../diagramme/15_rueckfall_muster.png)). This is exactly the pattern that the simulators (NLnet C) check.

### 5.3 Journal and Seal (NLnet A)

1. Any technical change calls `journal.buchen(antrag)` in their transaction. The entry contains type, time, useful data (canonical, amounts in cents, personal data only as a reference) and the hash of the predecessor.
2. Daily (and with each month's export) `ppc-ledger` the Merkle tree (RFC 9162) over all entries of the previous day and leaves the root of the tree `ppc-signer` with Ed25519 **and** ML-DSA-65.
3. Seal, root and key history go to the WORM memory (object lock for the retention period, [Ch. 39](../docs/39-datenklassen-loeschung.md)) and the public audit page.
4. For each document, a **Test package** are generated: receipt, Merkle proof, seal. `ppc-pruefen` Check it offline.

Graphic: [Journal integrity]](../../diagramme/06_journal_integritaet.png).

### 5.4 Release and supply chain (NLnet B)

1. Source code with blocked dependencies (`Cargo.lock`) is **two separate build environments** The binary files must be bit-equivalent.
2. `cargo auditable` embeds the dependency list into each binary file (section `.dep-v0`); `cargo cyclonedx` and `syft` create CycloneDX unit lists for programs and system images; with a hardware unit list for self-made devices.
3. The origin (in-to, SLSA Build L3) and all the parts lists go into **Release Manifesto**, signed with Ed25519 and ML-DSA-65; the hash of the manifesto goes to the journal (connection to A).
4. `ppc-vuln` reads the feeds daily, compares with all delivered parts lists and writes VEX statements (affected, not affected with justification, fixed).
5. `ppc-nachweis` creates the security file (CRA Annex VII) per release and the update proof for each device at the customer. If the vulnerability is actively exploited, the 24-hour clock (Article 14 CRA) will start as a task in the duty calendar.

Details: [Ch. 46](../docs/46-lieferkette-sicherheitsnachweise.md).

### 5.5 Simulator test (NLnet C)

1. Test starts shop, `sim/ebics` and `sim/paket` with common clock from `sim/kern`.
2. Test switches an error on via the control API (e.g. ==References====External links==* Official website
3. The test introduces the clock (e.g. 3 business days for the advance payment) and checks that the shop takes the planned relapse (scenarios RF-01 to RF-21, [tests/scenarios.md](../tests/szenarien.md)).

## 6. Dependencies between components and innovations

How the eight novelties build up on each other. **X** = needs, **(x)** = used if available.

| needs → | N-01 Cash register | N-02 Journal | N-03 Transfer | N-04 Approvals | N-05 Manufacturer | N-06 Simulators | N-07 Relapse | N-08 KI |
|---|---|---|---|---|---|---|---|---|
| **N-01 Cash registers** | – | X | | X | (x) Call-back lock | X for testing | X | |
| **N-02 Journal** | | – | | | | | X Events | |
| **N-03 Transfer** | | X | – | | | (x) Package status | X | |
| **N-04 Approvals** | X | X | | – | | | X | (x) Accompanying text |
| **N-05 Manufacturer** | | X serial numbers | | | – | | X | |
| **N-06 Simulators** | | | | | | – | X Relapses as a test target | |
| **N-07 Relapse contract** | | X | | | | X | – | |
| **N-08 local AI** | | (x) | | | | | X | – |

**The following shall be read for the promotion:** N-02 (journal), N-05-Ch. 46 (delivery chain) and N-06 (simulators) are: **Foundation blocks**: You have no dependence on the shop and are useful for any other application. Therefore, they go to NLnet as independent open source libraries. N-01, N-03, N-04 and N-07 are **Applications**which use these foundations; they constitute the FFG application.

## 7. Operation and network

| Zone | Computers | Who can enter? |
|---|---|---|
| Border | Edge-VM: sedat, seda, edge services | Internet only port 443 (TCP/UDP) to sedat |
| Core | App-VM: ppc-core, ppc-ledger, imports, receipts, bank | Edge-VM and office only |
| Signature | Signing VM: ppc-signer | App-VM only; no Internet |
| Data | D1 active, D2 readiness in other room (double fiber), D3 fuse | App-VM only |
| Archive | WORLD object memory with object lock on external servers | App-VM only |
| KI | AI-VM with ollama | only `ppc-ki` |
| External | Status VM with other EU providers | Internet |
| Administration | only local office network or office VPN | Admins with hardware key |

All VMs run on Proxmox, the hard drives are encrypted and are unlocked by Clevis/Tang when started, with manual passphrase as relapse ([Ch. 06](../docs/06-journal.md), O-32). Graphics: [Net and cryptography](../../diagramme/04_netz_krypto.png)[Initial](../../diagramme/11_eingang.png).

## 8. Safety model

- **No password for people:** Customers, delivery companies and admins register with passkeys; admins additionally with hardware keys and admin levels 1 to 3.
- **No own PKI:** People use Passkeys, Server Certificates from Let's Encrypt, services among themselves private secrets. Signature keys (no certificates) are only on the signing VM.
- **Post-quantities prepared:** Key Exchange Hybrid (X25519MLKEM768) in input, signatures hybrid (Ed25519 + ML-DSA-65) for seals and releases ([Ch. 14]](../docs/14-sicherheit-pqc.md)).
- **Separate rights:** each program of its own system users and its own database role; the journal can only be described via one function and never changed.
- **Write stop instead of data loss:** if the journal or archive fails, the shop no longer accepts orders, shows this clearly and remains legible ([graphics write stop]](../../diagramme/22_schreibstopp.png)).
- **Self-attack:** Regular attack tests against the test environment ([Ch. 32](../docs/32-selbstangriff-sicherheit.md)).

## 9. Technology and licences

| Sector | Election | License of own results |
|---|---|---|
| Programming language | Rust for all new services; Go only in existing parts (Tannbru, M-Con); C#/.NET 10 for the Windows admin app | – |
| Database | PostgreSQL 18 (current main version, [Ch. 05](../docs/05-daten-postgresql.md)) | – |
| Cryptography | aws-lc-rs (TLS, ML-KEM), libraries for Ed25519 and ML-DSA after selection and examination in module week 2 | – |
| Support | Type as library, PDF/A-3b | – |
| Routing | Valhalla with OSM data | – |
| KI | ollama, open model, local | – |
| **Own code** | | **Apache-2.0** |
| **Contracts, test vectors, obligations tables, documentation** | | **CC0** ==References== CC BY 4.0 for texts |

No python and no PHP in the shop (PPC default). All the building blocks of NLnet applications are as **own Crates with own documentation** published, not only as part of PPCShop.

## 10. Maturity (TRL according to [T-30])

| Block | today | Objective after funding | Evidence today |
|---|---|---|---|
| sedat (input) | 7 | – | 0.2.10, 220 tests green, own performance |
| N-02 Journal | 3 | 7 | Hash contract, data model, test vectors specified |
| N-05 / Chapter 46 Supply chain | 2 | 7 | Procedure defined, tools selected |
| N-06 Simulators | 4 | 7 | ShopTest, 42 tests green (SIM-01 to SIM-16) |
| N-01 Cash register | 2 | 7 | Specification K-01 to K-20, RF scenarios |
| N-03 Transfer | 2 | 7 | Specification, data protection concept |
| N-04 Approvals | 2 | 7 | Specification with decisions O-91 to O-93 |
| N-07 Relapse contract | 2 | 7 | 36 complete procedures described |
| N-08 local AI | 3 | 6 | Tool list, check rules |

## 11. Who delivers what (delimitation)

| Performance | Source of funding |
|---|---|
| sedat, seda, tannbru, M-Con | Own service PPC, already provided |
| Journal library, signer, test program, hash contract | NLnet A |
| supply chain tools; `ppc-vuln`, `ppc-nachweis` (core) | NLnet B |
| Simulators bank and package, control API, clock | NLnet C |
| Business processes Cash register, clearance, handover, relapses, their integration and pilot operation | FFG |
| Manufacturer file, packaging, duty calendar (technical) | Own benefit or subsequent application |
| Operation, hardware, legal advice, marketing | Own benefit |

Each working hour is recorded in the time recording book **a** Work package associated with an application ([Checklist](checkliste-einreichung.md)).

## 12. Sources

Standards and tools in the [source directory]](../quellen/README.md)The following are the following: [T-01] to [T-03] (NIST PQC), [T-05] (Ed25519), [T-11] (PostgreSQL), [T-13], [T-38] (Merkle/Transparency), [T-17], [T-18] (EBICS, ISO 20022), [T-21] to [T-24] (CyclonedX, OpenVEX, SLSA, Reproducible Builds), [T-25] (MCP), [T-30] (TRL), [T-39] (RFC 8785), [T-40] to [T-45] (Funding programmes).
