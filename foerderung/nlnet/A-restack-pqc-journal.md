# NLnet proposal A – Restack: tamper-evident business journal with hybrid post-quantum seals

German summary: Antrag A für NLnet **Restack** (Frist 3.1.2027, 12:00 MEZ) zur Neuheit [N-02](../../neuheiten/N-02-journal-pqc-siegel.md). Feld für Feld in der Reihenfolge des Formulars <https://nlnet.nl/propose/> [T-42]; Zeichenzahlen sind unter jedem Feld vermerkt und liegen unter den Grenzen. Platzhalter in «…» trägt Wolfgang ein ([Checkliste](../checkliste-einreichung.md)). Technischer Hintergrund: [Technische Gesamtbeschreibung](../technische-gesamtbeschreibung.md) §5.3.

---

## Thematic call

Restack

## Proposal name

PQ-Journal: same-transaction tamper-evident business journal for PostgreSQL with hybrid Ed25519/ML-DSA seals and offline verification

## Website / wiki

https://github.com/WPreier/ShopPlan (specification, chapters 06 and 40); code repository to be created as `pq-journal` (working title)

## Abstract (max. 1000 characters)


Small businesses must keep books that cannot be altered unnoticed, yet they rely on trusting a vendor's software. Existing tamper-evident databases (e.g. immudb) run as a second system beside the business database, creating gaps between "business data written" and "log written". PQ-Journal makes PostgreSQL itself the tamper-evident store: every business event is appended by a single privileged function in the same transaction as the change, hash-chained, rolled into a daily Merkle tree (RFC 9162) and sealed with two signatures, Ed25519 and ML-DSA-65 (FIPS 204), so seals stay verifiable for the 7–10 years records must be kept. A published byte-exact hash contract (RFC 8785 canonical JSON, test vectors) lets anyone write a verifier. Customers, auditors and courts get per-document Merkle proofs and a free offline verifier (CLI and WebAssembly) that checks one invoice without revealing other data. All results are Apache-2.0, contract and vectors CC0.

<!-- 960 von höchstens 1000 Zeichen -->

## Have you been involved with projects or organisations relevant to this project before? (max. 2000 characters)


I am an Austrian engineer (Ing.) running a small IT company, Penguin Power Communication, since «Jahr». I build and operate servers, networks and hardware for business customers and am the sole developer of the infrastructure this proposal builds on:

- sedat (Rust): a reverse proxy and single public entry point with TLS 1.3 and hybrid post-quantum key exchange X25519MLKEM768, HTTP/2 and HTTP/3, ACME DNS-01 with ARI, per-route limits and upstream pools; version 0.2.10 with 220 passing tests.
- seda (Rust): an in-memory static file server.
- tannbru (Go): contact form with ALTCHA proof-of-work instead of tracking CAPTCHAs.
- M-Con (Go): mail queue with archive.
- ShopTest (Rust): open simulators for an EBICS bank and a parcel service (separate proposal C).

The full design of the system this journal belongs to is public: ShopPlan, a 47-chapter specification with an independent review, covering legal requirements (Austrian Federal Fiscal Code § 131 BAO, Commercial Code § 190 UGB, EU Cyber Resilience Act) and failure handling for 36 business workflows.

«Optional: frühere Projekte, Kunden, Referenzen, GitHub-Profil»

<!-- 1130 von höchstens 2000 Zeichen -->

## Requested amount

€ 30,000

## Explain what the requested budget will be used for (max. 4000 characters)


All work is done by the applicant at an hourly rate of €75. No hardware is requested; existing test servers are used.

| Task | Effort | Cost |
|---|---|---|
| T1 Hash contract v1: byte-exact entry format, domain separators, canonical JSON (RFC 8785), amounts as integer cents, references instead of personal data; test vectors; written spec (CC0) | 40 h | €3,000 |
| T2 PostgreSQL module: owner role, single `SECURITY DEFINER` append function, revoke UPDATE/DELETE, chain checks, tests on PostgreSQL 16–18 | 64 h | €4,800 |
| T3 Daily Merkle tree per RFC 9162, consistency and inclusion proofs, monthly roll-up | 48 h | €3,600 |
| T4 Signer service: separate host, HMAC-authenticated requests, Ed25519 + ML-DSA-65 dual signatures, purpose binding, signing log that is itself sealed, key history and rotation | 72 h | €5,400 |
| T5 WORM export: seals and roots to S3-compatible object storage with Object Lock; public seal page (static) | 32 h | €2,400 |
| T6 Verifier `pq-verify`: independent code base (no shared library except the contract), CLI and WebAssembly build that runs fully in the browser; verifies chain, seals, inclusion proof of a single document | 80 h | €6,000 |
| T7 Interoperability: second verifier implementation of the test vectors in another language «z. B. Go», cross-check in CI | 24 h | €1,800 |
| T8 Documentation, packaging as crates, examples for non-shop use (generic PostgreSQL application), security self-review and fixes after the NGI security audit | 40 h | €3,000 |
| **Total** | **400 h** | **€30,000** |

Milestones (each paid on completion):
1. T1+T2: contract, vectors, PostgreSQL module with tests (€7,800)
2. T3+T4: Merkle proofs and dual-signature signer (€9,000)
3. T5+T6: WORM export and verifier CLI/WASM (€8,400)
4. T7+T8: second implementation, docs, release (€4,800)

Duration: about 6 months, part-time.

<!-- 1879 von höchstens 4000 Zeichen -->

## Does the project have other funding sources, both past and present? (max. 1000 characters)


No funding so far; the existing components (sedat, seda, tannbru, M-Con) were self-financed. Two further proposals are submitted to NLnet in this round with strictly separate scope: (B, CodeSupply) embedded SBOM and VEX tooling, (C, Restack) bank and parcel-service simulators. An application to the Austrian Research Promotion Agency (FFG) is planned for the shop's business workflows (checkout, approvals, delivery handover), which use this journal but do not fund its development. Every hour is booked to exactly one project.

<!-- 528 von höchstens 1000 Zeichen -->

## Compare your own project with existing or historical efforts (max. 4000 characters)


- **immudb** (Codenotary, Apache-2.0) is a tamper-evident database with Merkle proofs. It is a separate system: the application writes business data to its database and events to immudb. If one write fails, the two disagree. PQ-Journal puts the journal inside PostgreSQL, in the same transaction, so there is no gap. It also uses no post-quantum signatures.
- **Certificate Transparency / Trillian / Tessera** provide verifiable logs with Merkle trees (RFC 9162). They are built for public, high-volume logs run by large operators, not for books of a single company, and do not bind log entries to business transactions.
- **pgaudit and trigger-based audit tables** record changes but are writable by the database owner and carry no cryptographic seal.
- **Fiscal cash register rules** (Austria's RKSV, Germany's TSE) use signatures per receipt, but are tied to cash sales and to certified hardware or services; they do not cover the full business journal and use classical algorithms only.
- **Blockchain-based notarisation** adds external dependencies, fees and energy use; for a single company a signed Merkle root in WORM storage plus optional qualified time stamps achieves the same evidential value.
- **Post-quantum signatures** (ML-DSA, FIPS 204, August 2024) are standardised, but we found no open-source bookkeeping or shop system that uses them for long-lived business records.

Our research (9 Dec 2026) found no open-source implementation combining: journal in the same transaction as the business change, hash chain, daily Merkle seal, hybrid classical/post-quantum signatures and a customer-side offline verifier with per-document proofs. PQ-Journal fills exactly this gap and is reusable by any PostgreSQL application (ERP, accounting, health records, public registers).

<!-- 1786 von höchstens 4000 Zeichen -->

## What are significant technical challenges you expect to solve during the project? (max. 4000 characters)


1. **Same transaction without becoming a bottleneck.** Every business change must append to one chain. We serialise only the append (advisory lock, short critical section) and measure throughput; the target is small businesses (hundreds of events per hour), but the design must degrade gracefully and document limits.
2. **Byte-exact, future-proof hashing.** JSON canonicalisation (RFC 8785) has edge cases (numbers, Unicode). We avoid floats entirely (integer cents), define a domain-separated header, version the contract and publish test vectors so that independent implementations agree bit for bit.
3. **Privacy and erasure.** GDPR erasure requests must not break the chain. Entries carry references and salted hashes, never personal data in clear; personal data lives in normal tables that can be deleted while the proof of the business event remains.
4. **Dual signatures and key lifecycle.** Both Ed25519 and ML-DSA-65 are mandatory; a seal is valid only if both verify. Keys rotate; the key history is itself sealed so that old seals remain verifiable after rotation or compromise of one algorithm.
5. **Young ML-DSA libraries.** We select a library after review (constant-time behaviour, test vectors from NIST ACVP), wrap it behind a small interface and keep it replaceable.
6. **Separation of powers.** Whoever holds both the database and the signing key could rewrite and re-seal. The signer runs on a separate host, signs only well-formed requests that extend the previous sealed range, and logs every signature.
7. **Verification in the browser.** The verifier must run offline in WebAssembly, small enough to load on a phone, without sending documents anywhere.
8. **Forward compatibility.** Unknown future event types must still be verified, never dropped; older verifier versions must report "unknown type, chain valid" rather than fail.

<!-- 1855 von höchstens 4000 Zeichen -->

## Describe the ecosystem of the project, and how you will engage with relevant actors and promote the outcomes (max. 2000 characters)


Users: small companies and their tax advisers, auditors, developers of open-source ERP and shop software on PostgreSQL, and public bodies that need verifiable registers. The hash contract and test vectors are published under CC0 so others can implement verifiers in any language. We will:

- publish the crates on crates.io and the verifier as a static web page anyone can host;
- write a short guide "adding a tamper-evident journal to your PostgreSQL app";
- present the approach to the PostgreSQL community (mailing list, a talk at a PGConf.EU or FOSDEM devroom) and to Austrian tax advisers via the chamber of commerce network;
- offer the verifier to the PQC migration community as a real-world ML-DSA use case;
- use it in production in PPCShop from day one (a live reference).

<!-- 783 von höchstens 2000 Zeichen -->

## Use of generative AI

«Wahrheitsgemäß ausfüllen. Vorschlag:» Yes. The text of this proposal was drafted with the help of Claude (Anthropic) from the applicant's own German specification and then reviewed and edited by the applicant. The specification itself was written over several weeks in dialogue with Claude and reviewed independently. Code will be written by the applicant with AI coding assistants; all AI-assisted code is reviewed, tested and marked in commit messages. «Prompts: auf Verlangen beilegen, z. B. die Aufträge an Claude vom Dezember 2026.»

## Contact and organisation

«Name, E-Mail, Telefon, Land: Austria. Organisation: Einzelunternehmen Ing. Wolfgang Preier, Penguin Power Communication (O-96). Art: SME/Micro-enterprise.»
