> English machine translation for review · Co-author OpenAI Codex · [German source](../../review/shopplan-review-1.0.4-unabhaengig.md)

# Independent verification of version 1.0.4 and implementation in 1.0.5

Test document with its own numbering **RV-001 ff.** (no collision with the R numbers of the legal texts). Source: Examination of version 1.0.4 by ChatGPT on behalf of Wolfgang Preier, handed over on 7.12.2026 at 23:16. Assessment and implementation: Claude (Opus 5.5), version 1.0.5 of 7.12.2026.

This document is **new** and changes the previous [review 0.4.1](shopplan-review.md) no; that remains unchanged as a historical document (version 0.0.4).

## Overall assessment of the examination

Do not start again, but create a correction version 1.0.5. Evaluation (qualitative): business idea 9, functional function 9, independence 9, security concept 8, documentation 9, **logical consistency 6, economy 5, simplicity of operation 4, realism of schedule 4**, expandability 9 (of 10).

**Review by Claude:** The findings are technically correct. I do not think that the examination is wrong on any point. Where a finding changes an earlier decision by Wolfgang Preier, the implementation as **Recommendation** The decision is open (O-78 to O-84).

## Main findings

| Nr. | Reference | Findings | Evaluation | Transposition in 1.0.5 |
|---|---|---|---|---|
| RV-001 | 08, 10 | "No refund via Stripe/mPAY24-does not contradict § 14 para. 1 FAGG, even anchored in the plugin protocol | Agreed | Plugin command `erstattung_anlegen`, Transfer preferred if agreed, joint reconciliation, balances never required; O-49 done (42 §1, 08, 01 F-11) |
| RV-002 | 05, 27, 32, O-58 | "PostgreSQL does not cover software errors, corruption, migrations, operating errors | Agreed | manual, practiced change with write stop, foreclosure and generation number (40); O-58 replaced |
| RV-003 | 06, 32 | RPO 0 not guaranteed by WAL, chain and seal; "no data loss" not verifiable | Agreed | Impact table, D1–D4 error domain, F1–F6 failure model, confirmation rule with synchronous replication (40); location O-81 |
| RV-004 | 05, 08, 27 | Idempotence in Redis for 24 hours is not enough for payments | Agreed | permanent UNIQUE conditions, pattern "intends → unclear → compare" (40) |
| RV-005 | 06, 20, 22 | Deletion, life-long file and storage contradict each other; pseudonym | approved, **Decision O-78** | three data classes, deadlines per type of document, ten rules, deletion register (39) |
| RV-006 | 09 | QR shows Unannounced Name, Address, Content | Agreed | two reference types, no customer data without registration, transfer code (41 §2, 09) |
| RV-007 | 14 | PQC overestimated: authentication remains classic | Agreed | Table per interface; Let's Encrypt PQC no dependency (41 §3) |
| RV-008 | 09, 35 | Free delivery can push cover far into the minus | agreed (rule remains) | three calculation levels, contribution per customer, task for minus (42 §2); sentences O-83 |
| RV-009 | 13, 14, 32 | Passkey | approved, **Decision O-82** | four admin levels, level 4 with server-bound confirmation, hardware key, second device, 24 h (41 §4) |
| RV-010 | 02, 14, 28 | Old and new entrance architecture mixed; local clone of sedat parts | Agreed | sedat only entrance, no public service ports, `sedat-kern` as versioned Crate (41 §1, 02, 00, README) |
| RV-011 | 17, 26, 31 | Timetable too optimistic | Agreed | Levels according to acceptance criteria, plan value = module weeks × 2 ⇩ 44 weeks (17) |
| RV-012 | 31, 32 | Remaining risks too low | Agreed | Evaluation "disabled/recognised/limited/examination/not reversible" and effect only tested" (41 §5) |
| RV-013 | 06 | Outbox leaves intermediate states | approved, **Decision O-79** | Recommendation: Protected function `journal.buchen()` in the same transaction; otherwise state rules (40) |
| RV-014 | 06 | Hash format not exact | Agreed | Byte-accurate hash contract v1 with test vectors (40) |
| RV-015 | 06 | Merkle tree as a supplement | Agreed | Daily Merkle tree, root in seal (40) |
| RV-016 | 06, 37 | Public exam without uploading | Agreed | Check package with manifest, key history, local test program (40) |
| RV-017 | 12 | OSS 10 years; a accounting data model | Agreed | Time limits per type (39); model `beleg/1` With separate tests (40) |
| RV-018 | 02 | Modular monolith with isolated security services | Agreed | Component table (41 §1) |
| RV-019 | 05 | Redis may be omitted | approved, **Decision O-80** | Recommendation: Start without redis (41 §1, 05) |
| RV-020 | 35, 13 | Order as a linear sequence; many admin masks | Agreed | Order file with partial states, central task list as start page (42 §6–7) |
| RV-021 | 32 | Additional security measures | Agreed | SIC-01 to SIC-12 (41 §6) |
| RV-022 | 16, 32 | Operators as individual risk | Agreed | Out-of-work operation, emergency manual outside RZ, second emergency access (41 §6) |
| RV-023 | 30, 36 | Git mirror no historical backup; config and schema to versions | Agreed | Unchangeable stands, config/schema per version (41 §6) |
| RV-024 | 36 | Release check by version number instead of risk; no DB replay; unknown events | Agreed | The test shall be carried out in accordance with the following conditions: `nur_information` (41 §7, 40, 36) |
| RV-025 | 31 | Simulator does not prove partner behavior | Agreed | Test levels T1–T3 (41 §8) |
| RV-026 | 33 | Status colors; missing activity | Agreed | Grey, blue, sample test procedures, time limits (41 §9) |
| RV-027 | 34 | AI optional, structured audit, RAG, data protection, prompt injection | Agreed | 41 §10 |
| RV-028 | 24, right | Legal verifications | Agreed | Table 41 §11, test points V-25 to V-38 (17) |
| RV-029 | 37 | "Digital Twin" is an installation directory; Status Grey | Agreed | Rename, date and source status (42 §10, 37) |
| RV-030 | total, review | Relative links in the overall document wrong; old review not recognizable as historical | Agreed | `overview/erzeugen.sh` rewrites paths, checks links and versions, marks the old review as historical |

## Smaller disagreements

All agreed; correction per line in [Ch. 42, section 11](../docs/42-geschaeftsregeln-ablaeufe.md).

| Nr. | Reference | Findings |
|---|---|---|
| RV-031 | 01, 19, O-38 | Rent/leasing in old requirements |
| RV-032 | 03 | static side with old price |
| RV-033 | 03, 23 | "without JavaScript" against passkeys/payment |
| RV-034 | 04 | SameSite=Strict when withdrawing payment |
| RV-035 | 04, 05 | GET-Links to be modified |
| RV-036 | 05, 34, 35 | pgvector/pg_trgm not in the schema |
| RV-037 | 05, 09 | Two QR reference types mixed |
| RV-038 | 06 | Hash format (see RV-014) |
| RV-039 | 06 | Sale before conclusion of contract |
| RV-040 | 07 | Surcharge = margin |
| RV-041 | 07, 09 | cheaper against fastest distributor |
| RV-042 | 08 | 1,000 € per cart instead of cumulated |
| RV-043 | 08 | Payment confirmation = receipt of money |
| RV-044 | 09 | Passkey as device ID |
| RV-045 | 09 | Print control only on the image |
| RV-046 | 11 | SMTP `sent` as delivered |
| RV-047 | 12 | 7 years for everything |
| RV-048 | 12 | PDF/A = E-bill |
| RV-049 | 17 | Week 0 calls old plan version |
| RV-050 | 22 | GPS without DSFA |
| RV-051 | 26 | Total test before each rollout against cap. 36 |
| RV-052 | 26 | Apps in the Overall Test |
| RV-053 | 30 | Git mirror as fuse |
| RV-054 | 33 | Samples without overlap protection |
| RV-055 | 34 | AI without personal data, but reads emails |
| RV-056 | 35 | CSV not eligible (**O-84**) |
| RV-057 | 36 | Relapse test by version number |
| RV-058 | 37 | Report contains own hash |
| RV-059 | 38 | Distributor as a warehouse |
| RV-060 | 07, 08 | Price logic: ±5 % against reference price, discount order and types, minimum gross margin, tax rates, offers, partial deliveries ([42](../docs/42-geschaeftsregeln-ablaeufe.md) §3) |

## New ideas

In the [Extensions catalogue](../docs/43-erweiterungskatalog.md) Taken over, not in the launch.

| Nr. | Idea | Catalogue |
|---|---|---|
| RV-061 | Product and security card | X-01 |
| RV-062 | Callback Assistant | X-02 |
| RV-063 | IT investment planning | X-03 |
| RV-064 | Destination | X-04 |
| RV-065 | Virtual Customer Storage | X-05 |
| RV-066 | Customer file for the take-away | X-06 |
| RV-067 | Configuration pass | X-07 |
| RV-068 | Business simulator | X-08 |

## Open decisions from this audit

| Nr. | Question | Recommendation |
|---|---|---|
| O-78 | Delete rules (Ch. 39) | release |
| O-79 | Journal Writing | Protected database function |
| O-80 | Redis to start | omitting |
| O-81 | Locations D2/D3 | other host and storage; archive outside the RZ |
| O-82 | Admin security | Four stages |
| O-83 | hourly rate, km rate, minimum gross margin | 105 €/h, 0,50 €/km, 5 % |
| O-84 | CSV import as a design | allow |

## Decisions (paragraph 1.0.6)

On 7.12.2026 at 23:31 Wolfgang Preier decided: O-78 deletion rules like Chapter 39, O-79 Journal about protected database function, O-80 no redis for start, O-82 four admin levels. Open are O-81, O-83 and O-84.

## Test limits

The audit was a text and specification check of the entire document 1.0.4 (according to the examiner without diagrams, source code, SQL and complete legal sources). The legal statements in 1.0.5 are planning assumptions; they are confirmed by tax advice and legal audit with V-25 to V-38.
