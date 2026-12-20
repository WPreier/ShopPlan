> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/N-02-journal-pqc-siegel.md)

# N-02 Business journal in the same transaction with hybrid post-quantum seals

Part of the conveyor kit ([Overview](README.md)). Plan 1.0.14, 9.12.2026. Deepening: [Ch. 06](../docs/06-journal.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md).

## 1. Executive Summary

Any transaction of a small business (receipt of goods, sale, invoice, payment, return) will be **in the same database transaction** as the process itself was written in an unchangeable journal. The entries are linked to SHA-256, are grouped daily into a Merkle tree and are combined with **two signatures** Sealed: a classic (Ed25519) and one that also withstands future quantum computers (ML-DSA-65 according to FIPS 204). Customers, tax auditors and evaluators can use a open source test program **local** verify that a document belongs to the published daily status without seeing any other data.

## 2. Problem

- Accounting and tax regulations require that records are not modified in such a way that the original content is no longer detectable (§ 131 [AT-BAO], § 190 [AT-UGB]). Small companies usually only fulfil this by trusting in a provider's software.
- Two storage locations (business data here, protocol there) create intermediate states: process stored, protocol missing – or vice versa.
- Signatures that are being made today must be documented **7 to 10 years** (storage, OSS 10 years, [Ch. 39](../docs/39-datenklassen-loeschung.md)). NIST has published the first post-quantum standards in 2024 [T-01], [T-02], [T-03], because classical methods are at long risk.

## 3. State of the art

- **Manipulation-evident databases** ==References== ==References====External links== They are a **In the** System next to the business database, so again two locations.
- **Transparency logs** Merkle trees have been proven since Certificate Transparency [T-13], [T-38].
- **PostgreSQL** provides protected functions with rights separation (`SECURITY DEFINER`) [T-11].
- **Post-quantum signatures** are standardized (ML-DSA, FIPS 204 [T-02]); we do not know their use in documents from small companies.
- **According to our research of 9.12.2026** (sought: open source shop or commodity management systems with journal in the same transaction, hash chain, daily Merkle seal, hybrid Ed25519/ML DSA signature and local customer testing program) is available to us **none** Implementation known as the "linking" of these parts.

## 4. Solution

1. `journal.buchen(antrag)` is the only writing place, property of the role `ppc_ledger`; The application may only be called, not changed or deleted.
2. Same transaction: fails the journal, fails the process. There is no exit and no intermediate states.
3. **Hash Treaty** Version 1: precisely defined byte sequence with domain separator, user data canonically according to RFC 8785 [T-39], amounts as whole cent, no personal data in plain text; test vectors in the repository.
4. **Day seal:** Merkle root over all documents of the day, signed with Ed25519 [T-05] **and** ML-DSA-65 [T-02], stored in a WORM memory with object lock and made public.
5. **Test package** to each document: original, separate signed manifest with Merkle proof, key history, test program `ppc-pruefen` (Program and browser version that calculates locally).
6. Forward compatibility: unknown newer events are checked, never discarded; relapse to older program versions without breakage of the chain.

Graphic: [Protection of the Journal]](../../diagramme/06_journal_integritaet.png).

## 5. What's new about it

1. Unchangeable **in** the business database; and **in the same transaction**, without second system.
2. **Hybrid Seals** (classic + post-quantities) for commercial documents of a micro-enterprise.
3. **Merkle proof per document** for customers: verifiable without disclosure of external data.
4. Ein **published hash contract** with test vectors, so that third parties can write their own test programs.

## 6. Benefits

- **Tax verification and court:** verifiable immutability rather than trust.
- **Customers:** verifiable accounts and reports.
- **Other micro-enterprises:** transferable to each PostgreSQL application; the sample does not need a special database.
- **Europe:** practical testing of post-quantum signatures in the everyday life of small companies.

## 7. Level of maturity and work packages

TRL today **3** (contract, data model, test vectors established), objective **7** [T-30].

| Work package | Effort | Decrease |
|---|---|---|
| `journal.buchen()`, roles, hash contract, test vectors | Week 2 of the plan | JOU scenarios, test vectors in three programs equal |
| ppc-signer (Ed25519 + ML-DSA-65), tag seal, WORM | Week 2 | Seal verifiable with independent library |
| Merkle evidence and `ppc-pruefen` (Program + browser) | 1 week | Customer checks an invoice offline |

## 8. Risks and limits

- The Journal Proves **Unchanged**, not **Correctness** the input.
- Libraries for ML-DSA are young; selection and testing in week 2; key changes are provided in the contract (key history).
- A qualified time stamp (O-21) is additionally planned and costs constantly.

## 9. Openness

Apache 2.0; Hash contract and test vectors CC0. `ppc-pruefen` is consciously usable without dependence on the shop.

## 10. References

Chapter [06](../docs/06-journal.md), [40](../docs/40-ausfallmodell-integritaet.md), [14](../docs/14-sicherheit-pqc.md), [41](../docs/41-architektur-sicherheit-pruefung.md). Sources: [AT-BAO], [AT-UGB], [T-01], [T-02], [T-03], [T-05], [T-11], [T-13], [T-33], [T-38], [T-39].
