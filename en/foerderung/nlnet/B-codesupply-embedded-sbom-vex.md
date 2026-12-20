> English machine translation for review · Co-author OpenAI Codex · [German source](../../../foerderung/nlnet/B-codesupply-embedded-sbom-vex.md)

# NLnet proposal B – CodeSupply: supply-chain evidence for micro-manufacturers (embedded SBOM, VEX, update proofs)

> **FINAL since 10.12.2026 (Plan 1.0.24, O-103):** NLnet does not accept AI-based applications and developments [T-46]. This file remains only as an archive; text parts may be reused for FLOSS/fund or other programs.

German summary: Request B for NLnet **CodeSupply** (deadline 3.1.2027, 12:00 CET)](../../neuheiten/N-05-herstellerpflichten-kmu.md) and [Ch. 46](../../docs/46-lieferkette-sicherheitsnachweise.md). Only the **Software metadata part** (lists of items, origin, weaknesses, evidence), not the other manufacturer's file. Placeholder in «...» enters Wolfgang. Background: [Total technical description](../technische-gesamtbeschreibung.md) §5.4.

---

## Thematic call

CodeSupply

## Proposal name

Evidence Kit: from embedded SBOM to signed VEX and CRA security file for small manufacturers of software-bearing products

## Website / wiki

https://github.com/WPreier/ShopPlan (chapter 46); code repository to be created as `evidence-kit` (working title)

## Abstract (max. 1000 characters)


From 11 September 2026 the EU Cyber Resilience Act requires manufacturers to report actively exploited vulnerabilities within 24 hours, and from December 2027 to keep SBOMs and technical files. Large vendors have teams; a one-person company that ships a few hundreds of devices or a Rust service has a folder. Evidence Kit turns existing open tools into one reproducible pipeline: every binary vehicles its dependency list (cargo auditory), CycloneDX 1.6 SBOMs for programs, images and hardware, reproducible builds on two independent builders, SLSA provenance and a release manifest signed with Ed25519 and ML-DSA-65. A daemon matches every shipped SBOM against OSV, EUVD, NVD, CISA KEV, EPSS and CSAF feeds, keeps OpenVEX statements with regulation, and processes the CRA security file and per-device update proofs. Metadata answers "what customer device contains which vulnerable component" in seconds. Apache 2.0; schemas and mappings CC0.

<!-- 942 von höchstens 1000 Zeichen -->

## Have you been involved with projects or organizations relevant to this project before? (max. 2000 characters)


I run Penguin Power Communication, a small Austrian IT company that assembles servers and network devices and operates services for business customers; under EU law this makes it a manufacturer of products with digital elements. I wrote sedat (Rust reverse proxy with hybrid post-quantum TLS, 220 tests), seda, tannbru and M-Con, and designed ShopPlan, a public 47-chapter specification for a shop with full manufacturer obligations (CRA, packaging regulation PPWR, product safety GPSR, batteries and WEEE, AI Act) built into its workflows. The CRA requirements analysed there (Annex I and VII, Art. 13, 14) are the basis of this proposal.

«Optional: references, customers, previous security work»

<!-- 698 von höchstens 2000 Zeichen -->

## Requested amount

€ 36,000

## Explain what the requested budget will be used for (max. 4000 characters)


Work by the applicant at €75/h. A second build machine exists; no hardware requested.

| Task | Iffort | Cost |
|---|---|---|
| T1 Build pipeline: cargo auditory, cargo cyclonedx (CyclonedX 1.6), syft for system images; hardware BOM schema for assembled devices (serial number → firmware → SBOM); one combined product SBOM per delivered device | 72 h | €5,400 |
| T2 Reproducible builds on two independent builders, automatic bit-for-bit comparison, documented deviations | 56 h | €4,200 |
| T3 Provenance: in-to attestations, SLSA Build L3 level for a self-hosted builder; release manifest with all SBOMs and hashes, dual-signed Ed25519 + ML-DSA-65; verifier | 64 h | €4,800 |
| T4 `vuln` daemon: feed readers for OSV, EUVD, NVD, CISA KEV, EPSS, CSAF advisories; normalisation to package URL (purl) and CPE; matching against the SBOM inventory of all shipped versions and devices | 96 h | €7,200 |
| T5 VEX workflow: OpenVEX and CSAF VEX statements (affected, not_affected with regulation, fixed, under_investigation), review queue, publication feed | 56 h | €4,200 |
| T6 Evidence generator: CRA security file per release (Annex VII structure), update proofs per device, draft early-warning and notification texts with deadline times (24 h / 72 h / 14 days) | 72 h | €5,400 |
| T7 Documentation, example project, tests against public sample data, fixes after NGI security review | 64 h | €4,800 |
| **Total** | **480 h** | **€36,000** |

Milestones:
1. T1+T2 SBOM and reproducible builds (€9,600)
2. T3 provenance and signed manifest (€4,800)
3. T4+T5 vulnerability matching and VEX (€11,400)
4. T6+T7 evidence generator, docs, release (€10,200)

Duration about 7 months.

<!-- 1689 von höchstens 4000 Zeichen -->

## Does the project have other funding sources, both past and present? (max. 1000 characters)


None so far. Parallel NLnet proposals with separate scope: (A) tamper-evident journal with post-quantum seals, (C) bank and parcel simulators. Evidence Kit only uses A's signer interface; if A is not funded, a plain signing tool is used. A planned FFG application covers shop business workflows only (checkout, approximations, delivery), not this tooling. Each hour is booked to accurately one project.

<!-- 394 von höchstens 1000 Zeichen -->

## Compare your own project with existing or historical effects (max. 4000 characters)


Evidence Kit does not reinvent the building blocks; it connects them for a user group they do not serve today.

- **CycloneDX, SPDX, syft, cargo cyclonedx, cargo auditory** production SBOMs. They stop at the file; nobody tracks which SBOM is on which customer's device.
- **OWASP Dependency Track** consumptions SBOMs and matches vulnerabilitiies. It is a Java server aimed at organizations with security teams; it does not handle hardware BOMs per serial number, reproducible-build checks, CRA evidence or update proofs per device.
- **OSV scanner, Grype** scan single artefacts on demand, without inventory or VEX history.
- **Sigstore / cosign, in-toto, SLSA tooling** provide signing and provenance, but really on external transparency services; for a manufacturer that must keep evidence for 10 years, local dual signatures (classical + post-quantum) and an own sealed journal are more robust.
- **Commercial CRA compliance platforms** (several appeared in 2025–2026) are SaaS, closed, priced for mid-size firms.

Our research (9 Dec 2026) found no open-source tool that links hardware serial numbers, embedded SBOMs, reproducible builds, VEX and generated CRA evidence in one data model sized for a micro-enterprise. Evidence Kit is designed so that any small manufacturer with a Rust or Linux-image product can run it on one machine.

<!-- 1331 von höchstens 4000 Zeichen -->

## What are significant technical challenges you expect to solve during the project? (max. 4000 characters)


1. **Identity of components across feeds.** OSV uses ecosystems and purl, NVD uses CPE, EUVD and CSAF have their own product trees. Wrong mapping means false silence. We build and publish (CC0) a mapping table with tests and report unmapped components explicitly as "unknown", never as "not affected".
2. **Hardware plus software per serial number.** A delivered server has firmware, to OS image and our services. We model a product SBOM as a composition of referred SBOMs with hashes, so a later firmware update creates a new, verifiable composition for that device.
3. **Reproducibility in practice.** Timestamps, paths and left order break bit-for-bit builds. We pin toolchains, normalise paths and document every residual difference instead of hiding it.
4. **VEX quality.** "Not affected" must carry a regulation (code not present, not reachable, mitigated). We provide a review queue and keep the history so that an auditor sees who decided what and when.
5. **Deadlines.** CRA Art. 14 requires an early warning within 24 hours of awareness. The daemon must raise the clock from the first matching KEV entry, survival restarts and never loose a timer.
6. **Long-term verifiability.** Evidence must be checked for 10 years; we sign manifests with Ed25519 and ML-DSA-65 and store the key history.
7. **Small footprint.** Everything must run on a single small server with daily feed updates and stay understandable for a one-person team.

<!-- 1447 von höchstens 4000 Zeichen -->

## Description the ecosystem of the project, and how you will engage with relevant actors and promote the outcomes (max. 2000 characters)


Target users: micro and small manufacturers, integraters and open-source maintainers who become CRA "manufacturers" or must support them. We will contribute mapping fixes upstream to the CycloneDX, OpenVEX and OSV projects, publish example pipelines for Rust and Debian-based images, write a guide "CRA evidence on one machine", present it to the Austrian chamber of commerce IT section and at FOSDEM (SPOM/supply-chain devroom), and run it in production at PPC as a live reference with public VEX feeds.

<!-- 504 von höchstens 2000 Zeichen -->

## Use of generative AI

«Truly fill out as requested in A.» Yes; this text was drawn with Claude (Anthropic) from the applicable's German specification and reviewed by the applicable. AI-assisted code will be reviewed, tested and branded.

## Contact and organization

«as application A»
