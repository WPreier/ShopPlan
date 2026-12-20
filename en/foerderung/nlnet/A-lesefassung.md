> English machine translation for review · Co-author OpenAI Codex · [German source](../../../foerderung/nlnet/A-lesefassung.md)

# NLnet request A, version 2: Reading version in German

> **FINAL since 10.12.2026 (Plan 1.0.24, O-103):** NLnet does not accept AI-based applications and developments [T-46]. This file remains only as an archive; text parts may be reused for FLOSS/fund or other programs.

Situation as at 9.12.2026 (Plan 1.0.23). To read it in peace. The English text to be submitted is available in [A-restack-pqc-journal.md](A-restack-pqc-journal.md). Deadline: **3. January 2027, 12:00 CET**, Programme **NGI Zero Restack** [T-40].

## 1 What it is about, in three sentences

Small companies need to keep records unchanged for 7 to 10 years and can only believe that today, not prove it. Our journal makes PostgreSQL forgery-proof and seals it twice daily (classic Ed25519 and quantum-safe ML-DSA-65), with qualified time stamp and indelible storage. The New Service **PPC Seals** (`seals.ppc.at`) opens this for everyone: Customers only send hashes and receive a proof each document, which everyone can check without PPC.

## 2 What's new compared to version 1

| Point | Version 1 (Plan 1.0.15) | Version 2 (now) | Why |
|---|---|---|---|
| Scope | only the journal in the shop | Journal **and** open seal service PPC Seals | Decision O-102 (9.12.2026, 23:31) |
| State of the code | "We are building | Large part **already built** (PPCShop 0.3) | honestly state: NLnet only promotes work that is still to be done |
| Amount | 30.000 € (400 h) | **45.000 € (600 h)** | more size, but below the limit of 50,000 € for the first application [T-43] |
| Repository | ‘pq-journal' (working title) | `ppc-sealservice`, `PPCShop`, `ShopPlan` | exist and are public |
| Formats | own format | open formats of the transparency logs (C2SP tlog-tiles, checkpoints, signed notes) | Reviewers like reuse; foreign tools can read our log |
| New products | Journal in the same transaction, hybrid seals | to this: hybrid signature in signed notes (proposal to C2SP), proofs that hold decades (renewal before weakening of the procedures), anchor in recor and bitcoin | Strengthens "technical excellence" (30% of the evaluation) |

## 3 The Work Packages in German

| Package | Contents | Hours | Amount |
|---|---|---|---|
| T1 | Journal as a package for each PostgreSQL application, not just the shop | 64 | 4.800 € |
| T2 | Test program in the browser (WebAssembly), offline, also on mobile phone | 72 | 5.400 € |
| T3 | Second test program in Go, mutual control in CI | 40 | 3.000 € |
| T4 | Transparency log of service in standard formats, checkpoints with additional ML-DSA signature | 80 | 6.000 € |
| T5 | Service interface: Clients, submit hashes, proof per hash | 64 | 4.800 € |
| T6 | independent anchors (signstore recor, opentimestamps) and foreign witnesses | 56 | 4.200 € |
| T7 | Evidence that lasts decades: Renew time stamps and signatures in time | 64 | 4.800 € |
| T8 | Key: only unlockable via Tang, key history sealed, change and emergency practiced | 48 | 3.600 € |
| T9 | Robustness: Fuzzing of all readers, weekly safety report according to CRA | 56 | 4.200 € |
| T10 | Documentary, Packages, Instructions, Corrections after the NGI security audit | 56 | 4.200 € |
| **Total** | | **600** | **45.000 €** |

Four milestones, each will be paid out after completion; term of service is about 8 months next to the shop.

## 4 What is already built (not requested)

Hash contract v1 with 20 test vectors, journal module in PostgreSQL, daily Merkle seal with Ed25519 + ML-DSA-65, sign service with HMAC, time stamp client (RFC 3161) with full testing, WORM file, independent test program with other crypto library, simulators for all opposite sides, security report, log cores of PPC seals. This shows the experts that the project is feasible and counts as a performance.

## 5 What you need to check or enter

| Nr. | Point |
|---|---|
| 1 | «Year» of the establishment of the company, contact, organization (individual enterprises, O-96) |
| 2 | Whether the sentence to a later **Offer subject to charge** from PPC Seals so fits (it is under "other funding sources"; NLnet requires open results, an operation for payment is allowed as long as software and formats remain free) |
| 3 | Amount 45,000 € and duration 8 months next to the shop: realistic for you? |
| 4 | AI disclosure: Text so okay? |
| 5 | Before sending: check all character numbers (under each field) and the links |

## 6 Demarcation from other applications

B (CodeSupply) concerns SBOM and VEX, C (Restack) the simulators (now also timestamps, WORM, signing service). The FFG application concerns the shop's processes. Each hour belongs to exactly one application (time recording per package, e.g. B. `NLnet-A/T4`).
