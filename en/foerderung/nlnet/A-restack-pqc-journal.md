> English machine translation for review · Co-author OpenAI Codex · [German source](../../../foerderung/nlnet/A-restack-pqc-journal.md)

# NLnet proposal A – Restack: PQ-Journal and PPC-Seals, tamper-evident business records with hybrid post-quantum seals

> **FINAL since 10.12.2026 (Plan 1.0.24, O-103):** NLnet does not accept AI-based applications and developments [T-46]. This file remains only as an archive; text parts may be reused for FLOSS/fund or other programs.

German summary: Request A for NLnet **Restack** (deadline 3.1.2027, 12:00 CET), **Version 2 of 9.12.2026** (Plan 1.0.23). New compared to version 1: the open seal service **PPC Seals** (`seals.ppc.at`, Repository `ppc-sealservice`, Decision O-102), the state of the code already financed (PPCShop 0.3, will be **not** The Commission has also proposed a budget of **45.000 €** (600 h × 75 €) instead of 30,000 €. Field field in the order of the form <https://nlnet.nl/propose/> [T-42]; character numbers are under each field. Placeholders in «...» enter Wolfgang ([Checklist](../checkliste-einreichung.md)). Reading version with explanation in German: [A-lesefassung.md](A-lesefassung.md).

---

## Thematic call

Restack

## Proposal name

PQ-Journal and PPC-Seals: tamper-evident business records with hybrid post-quantum seals, transparency-log proofs and offline verification

## Website / wiki

https://github.com/WPreier/ppc-sealservice (seal service, Apache 2.0) · https://github.com/WPreier/PPCShop (journal, signer, verifier, Apache 2.0) · https://github.com/WPreier/ShopPlan (specification, CC0)

## Abstract (max. 1000 characters)

Small businesses must keep records that cannot be aged unnoticed for 7–10 years, yet must trust their vendor's software. PQ-Journal makes PostgreSQL itself tamper-evident: each business event is applied in the same transaction, hash-chained, rolled into a Merkle tree (RFC 9162) and sealed daily with Ed25519 and ML-DSA-65 (FIPS 204), plus a qualified RFC 3161 timestamp and WORK storage. PPC-Seals opens this to anyone: clients submit only SHA-256 hashes, the service logs them in a public C2SP tlog-tiles transparency log, signs checkpoints with hybrid keys, anchors daily seals in Sigstore Recor and OpenTimestamps, and returns a per-hash proof bundle. A free offline verifier (CLI, WebAssembly, second implementation in Go) checks a single invoice without the vendor and without revealing other data. The core already runs; the grant generalises it, opens the service and makes proofs last decade. Apache 2.0, specs CC0.

<!-- 929 von höchstens 1000 Zeichen -->

## Have you been involved with projects or organizations relevant to this project before? (max. 2000 characters)

I am an Austrian engineer (Ing.) running a small IT company, Penguin Power Communication, since «Year». I build and operate servers, networks and hardware for business customers and am the developer of the infrastructure this proposal builds on:

- PPCShop (Rust, Apache 2.0, version 0.3): already contain, self-financed, the hash contract v1 with 20 test vectors, the PostgreSQL journal module, daily Merkle deals with Ed25519 + ML-DSA-65, a separate signer service with HMAC-authenticated requests, an RFC 3161 timestamp client with full token validation, WORLD export via S3 Object Lock, and an independent verifier written against a different crypto library. CI runs every test, a weekly security report and reproducible builds.
- ShopTest (Rust): open simulators for a bank (EBICS), a parcel service, a timestamp authority, WORK storage and the signer, so every interface is tested without partners (proposal C).
- ppc-sealservice: the new open seal service; its log rate already passes the Certificate Transparency test vectors.
- sedat (Rust): reverse proxy with TLS 1.3 and hybrid key exchange X25519MLKEM768, HTTP/3, ACME; seda, tannbru, M-Con.

The full design is public: ShopPlan, a 49-chapter specification with legal requirements (§ 131 BAO, § 190 UGB, EU Cyber Resilience Act, eIDAS) and fail handling for 36 business workflows.

<!-- 1346 von höchstens 2000 Zeichen -->

## Requested amount

€ 45,000

## Explain what the requested budget will be used for (max. 4000 characters)

All work is done by the applicant at €75 per hour. No hardware is requested. Already finished, self-financed work (see above) is not part of this request; the grant payments for generalisation, the open service and long-term verifiability.

| Task | Iffort | Cost |
|---|---|---|
| T1 PQ-Journal as a reusable package for any PostgreSQL application (not only the shop): SQL module, Rust craters, PostgreSQL 16-18, migration guide | 64 h | €4,800 |
| T2 Verifier in WebAssembly: checks a proof bundle fully in the browser, offline, phone-sized | 72 h | €5,400 |
| T3 Second verifier implementation in Go (hash contract, Merkle proofs, both signatures, RFC 3161), cross-checked in CI | 40 h | €3,000 |
| T4 Transparency log for the service: C2SP tlog-tiles storage, checkpoints as C2SP signed notes with an added ML-DSA-65 signature line; written proposal for hybrid signatures in signed notes | 80 h | €6,000 |
| T5 Service API: tenants, idempotent hash submission, per-hash proof bundle format `ppc-proof/1` (spec CC0), rate limits | 64 h | €4,800 |
| T6 Independent anchors and witnesses: Sigstore Recor, OpenTimestamps, compatibility with existing tlog witnesses (cosignatures) | 56 h | €4,200 |
| T7 Proofs that last: renewal of timestamps and signatures before algorithms weaken (evidence records in the spirit of RFC 4998), documented re-sealing | 64 h | €4,800 |
| T8 Key lifecycle: signer keys unlocked only via Clevis/Tang, sealed key history, rotation and compacte drills | 48 h | €3,600 |
| T9 Robustness: fuzzing of all parsers (checkpoints, tiles, timestamp tokens, proof bundles), weekly security report per CRA Annex I | 56 h | €4,200 |
| T10 Documentation, packaging, guides for developers and auditors, fixes after the NGI security audit | 56 h | €4,200 |
| **Total** | **600 h** | **€45,000** |

Milestones (paid on completion):
1. T1+T4: reusable journal package, transparency log with hybrid checkpoints (€10,800)
2. T5+T6: open service API, proof bundles, recor/opentimestamps anchors (€9,000)
3. T2+T3+T9: WebAssembly and Go verifiers, fuzzing, security reports (€12,600)
4. T7+T8+T10: long-term renewal, key lifecycle, documentation, release (€12,600)

Duration: about 8 months, part-time.

<!-- 2208 von höchstens 4000 Zeichen -->

## Does the project have other funding sources, both past and present? (max. 1000 characters)

No funding so far; everything existing (PPCShop journal and seals, ShopTest, sedat) was self-financed. Two further proposals go to NLnet in this round with separate scope: (B, CodeSupply) embedded SBOM and VEX tools, (C, Restack) bank, parcel and trust service simulators. An application to the Austrian Research Promotion Agency (FFG) is planned for the shop's business workflows, which use this journal but do not fund it. The seal service may later be offered commercially to small businesses; the software stays Apache 2.0 and the public log stays free to read and verify. Every hour is booked to accurately one project.

<!-- 623 von höchstens 1000 Zeichen -->

## Compare your own project with existing or historical effects (max. 4000 characters)

- **immudb** (Apache-2.0) is a tamper-evident database beside the business database; the two can disagree after a failed write. PQ-Journal apps inside PostgreSQL, in the same transaction. immudb uses no post-quantum signatures.
- **Certificate Transparency, Trillian, Tessera, Sigstore Rekor** provide verifiable Merkle logs and tooling (C2SP tlog-tiles, checkpoints, witnesses). They are built for software and certificate transparency, not for business records with legal retention periods, and sign with classic algorithms only. PPC-Seals uses their open formats instead of inventing new ones, so existing tools and knowledgees can read our log, and add hybrid ML-DSA signatures, qualified timestamps and WORK retention.
- **Free timestamp services** (e.g. FreeTSA) give RFC 3161 tokens without guarantees; **OpenTimestamps** choirs in Bitcoin but has no legal status as a qualified timestamp. We use both children only as extra choirs beside a qualified eIDAS timestamp.
- **Fiscal cash register rules** (Austria's RKSV, Germany's TSE) sign receipts with certified hardware or services, classic algorithms only, and cover cash sales, not the whole business journal.
- **pgaudit and trigger audit tables** are written by the database owner and carry no cryptographic seal.
- **Blockchain notarisation** Adds fees and external dependencies; a signed Merkle root in WORK storage plus public anchors gives the same evidential value for one company.

Our research (9 Dec 2026) found no open-source system combining: journal in the same transaction, hash chain, daily Merkle seal, hybrid classic/post-quantum signatures, qualified timestamp, WORK retention, a public transparency log in standard formats, and an offline per-document verifier. PQ-Journal and PPC-Seals fill accurately this gap for any PostgreSQL application (ERP, accounting, health records, public registers) and, through the service, for businesses that have no own infrastructure.

<!-- 1954 von höchstens 4000 Zeichen -->

## What are significant technical challenges you expect to solve during the project? (max. 4000 characters)

1. **Same transaction without a bottleneck.** Only the append is serialised (short critical section); limits are measured and documented.
2. **Byte-exact hashing for decades.** Integer cents instead of floats, RFC 8785 canonical JSON, domain separators, versioned contract and test vectors so that Rust, Go and WebAssembly agree bit for bit.
3. **Hybrid signatures in standard formats.** C2SP signed notes define classic key types; we add an ML-DSA-65 line that older verifiers ignore safely, and document it as a proposal to the C2SP community.
4. **Proofs that outlive algorithms.** A seal from 2027 must still convince a court in 2037. We new timestamps and signatures over existing proofs before algorithms weaken (evidence-record approach) and keep the history verifiable.
5. **Privacy.** The service receives only hashes; tenants are separated in the leaf format; we recommend sold hashes so short documents cannot be guessed. GDPR uncertainty in the journal never breaks the chain because personal data stays outside it.
6. **Separation of powers.** Signing keys live on a separate host, unlocked only through Tang servers; the signer accepts only seals that extended the previous range and logs every signature. Public checkpoints, witnesses and external anchors make a silent write by the operator detectable.
7. **Young post-quantum libraries.** Seals are produced with AWS-LC and verified with RustCrypto and Go's standard library; agreement fails the build.
8. **Verification without the vendor.** The WebAssembly verifier must run offline on a phone and never upload documents.

<!-- 1595 von höchstens 4000 Zeichen -->

## Description the ecosystem of the project, and how you will engage with relevant actors and promote the outcomes (max. 2000 characters)

Users: small companies and their tax advisors, auditors, developers of open-source ERP and shop software on PostgreSQL, operators of public registers, and the transparency-log community. We want:

- publish craters, the Go module and the WebAssembly verifier as a static page anyone can host;
- run PPC-Seals at seals.ppc.at with a public log readable by standard tlog tools, and invite independent witnesses;
- proposal hybrid ML-DSA signatures for signed notes to C2SP and share results with Sigstore and the PQC migration community;
- write guides "tamper-evident journal for your PostgreSQL app" and "verifying a seal as an auditor";
- present at FOSDEM or PGConf.EU and to Austrian tax advisors via the chamber of commerce;
- use everything in production in PPCShop from day one.

<!-- 782 von höchstens 2000 Zeichen -->

## Use of generative AI

«Truly fill out. Proposal:» Yes. The text of this proposal was drawn with the help of Claude (Anthropic) from the applicant's own German specification and then reviewed and edited by the applicant. The specification and the existing code were written in dialogue with Claude; all AI-assisted code is reviewed, tested, marked in commit messages (co-author line) and checked by CI and an independent verifier. «Prompts: be accompanied by, e.g. The order to Claude from December 2026.»

## Contact and organization

«Name, e-mail, telephone, country: Austria. Organisation: Individual enterprise Ing. Wolfgang Preier, Penguin Power Communication (O-96). Art: SME/Micro-enterprise.»
