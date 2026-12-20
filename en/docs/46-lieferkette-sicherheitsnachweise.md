> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/46-lieferkette-sicherheitsnachweise.md)

# 46 Supply chain, safety evidence and reporting channels

> **Neu in 1.0.10 (8.12.2026).** Order from Wolfgang Preier (8.12.2026, 16:59): Embedded SBOM Generation, CycloneDX Export, OpenVEX Support, Dependency Tracking, Vulnerability Feed, Signed Releases, Reproducible Builds, SLSA Integration as well as automatic security documentation, SBOM generation, update tracking, vulnerability management, Security Incident Workflow and PPWR Reporting are included in the plan, with location and impact. This chapter is the method of detection for the CRA ([44]](44-herstellerpflichten-konformitaet.md)) and replaces the scattered keywords in 14 (section supply chain), 16, 29 and 30, which continue to apply, as far as they are not more precise here. Without PKI: Signatures with their own keys from ppc-signer (Ed25519 and ML-DSA-65), whose public parts are on `/offen/` and stand in the repository.

> **Ab 1.0.25:** Control check, product pass, PPWR calculation, EPR sum, product monitoring and ENISA design takes over CRADiPa via interfaces; see [50]](50-cradipa-anbindung.md) Section 2, which parts of this chapter are therefore omitted (O-106, Decided 10.12.2026).

## 1 Where Which element belongs

| Element | Ort | Short |
|---|---|---|
| Embedded SBOM Generation | Build (CI script) `bauen.sh`) | `cargo auditable` writes the dependency list to each binary file (section `.dep-v0`), each programme delivered carries its SBOM |
| SBOM production, CycloneDX export | Build and ppc proof | CycloneDX 1.6 JSON per programme (`cargo cyclonedx`), per system image (Debian packages) and per own-build device (hardware piece list and firmware as HBOM); merge to one SBOM per release and per product |
| Reproducible Builds | Build | fixed toolchain (`rust-toolchain.toml`), `Cargo.lock`, `--locked`, `SOURCE_DATE_EPOCH` from the commit, `--remap-path-prefix`, dependencies from `cargo vendor`; **two independent building environments** (Build-VM in RZ and mirror PC, [30](30-lokale-sicherung.md)) must deliver the same hashes, otherwise no release; deviation with `diffoscope` examine |
| SLSA Integration | Build and ppc-signer | Objective **SLSA Build Level 3**: Build in a fresh, isolated VM without access to signature keys; ppc-signer generates the origin (in-to-attestation, SLSA Provenance v1) from commit, toolchain, input and output hashes; source: protected main branch, signed commits; two-person testing is not possible with a developer and is replaced by the local check before rollout ([32](32-selbstangriff-sicherheit.md)) |
| Signed releases | ppc-signer | Release manifest (list of all files with SHA-256 and SHA3-512) with Ed25519 **and** ML-DSA-65 signed; signature, SBOM, VEX and origin are next to the release; the manifesto hash goes into the **Journal** and thus into the seal of the day ([06](06-journal.md)) – the journal is the transparency protocol, a foreign service (signstore/record) is not necessary |
| Dependency tracking | new service `ppc-vuln` | Inventory of all SBOMs of all delivered versions (own software, system images, self-construction devices, devices in the system directory); comparison with the weak-value feeds; result per product and version. Own-built in Rust instead of Dependency-Track (Java), because the stock is small and everything remains in PostgreSQL; Dependency-Track remains a solution |
| Vulnerability Feed | `ppc-vuln` | OSV.dev (includes RustSec, GitHub Advisory, Debian, Go, npm), EU vulnerability database EUVD (ENISA), CVE/NVD, CISA KEV (actively exploited), EPSS (probability); CSAF feeds from the device manufacturers for sold hardware; call hourly, mirror offline |
| OpenVEX Support | `ppc-vuln` and `/offen/` | Each vulnerability and product version a statement: `not_affected` The Commission has not yet adopted a decision on the application of the scheme. B. `vulnerable_code_not_in_execute_path`), `affected`, `fixed`, `under_investigation`; Issue as **OpenVEX** and as **CSAF 2.0 VEX**; signed |
| Automatic security documentation | `ppc-nachweis` | Security file per release (section 4) |
| Update-Revelation | `ppc-nachweis` and customer account | Section 5 |
| Vulnerabilities management | Procedure SW-01 to SW-08 | Section 7 |
| Security Incident Workflow | VF-01 to VF-09 and Admin App | Section 8 |
| PPWR Reporting | [45](45-ppwr-verpackung.md) P-06 | here in the common schedule of duties (section 9) |

## 2 Flow of a build until delivery

1. Commit on the main branch (signed).
2. Build-VM starts fresh from a signed image; dependencies from the Vendor directory, **no Internet** in the Build.
3. Tests: `cargo deny` (licences, sources, known vulnerabilities), `cargo audit`, `cargo vet` for new dependencies, mystery search, tests ([15](15-tests.md)==References==
4. Build with `cargo auditable build --locked --release`; CycloneDX per program.
5. Second build on the mirror PC; compare hashes.
6. `ppc-vuln` the new SBOM checks against all feeds; **open critical or exploited vulnerability without VEX statement blocks the release** (except class K1, if this is fixed, [36](36-release-zyklus-rueckfall.md)).
7. ppc-signer signs manifest and origin (admin level 2 for monthly release, level 3 for main version).
8. `ppc-nachweis` creates the security file; journal event RELEASE_SIGNED with manifesto hash.
9. Publication in `/offen/` ([29](29-transparenz-cra.md)): Manifesto, Signatures, SBOM, VEX, Origin, Security file (public part), Update Record.
10. Rollout checks the signature, relapse as before ([36](36-release-zyklus-rueckfall.md)).

## 3 What a SBOM contains

| Level | Contents | Tool |
|---|---|---|
| Programme | Crates with version, hash, license, origin (crates.io, Git), build target | `cargo auditable`, `cargo cyclonedx` |
| System Image | Debian packages, kernel, PostgreSQL, sedat, seda | `syft` in the build image (tool only, not in the shop) |
| Web Parts | JavaScript libraries of the pages (if available) | List from the Sitegen |
| Self-contained equipment | Parts with manufacturer and part number, firmware (BIOS/UEFI, BMC, SSD, network card) with version; operating system at delivery | Manufacturer's file `geraet` ([44](44-herstellerpflichten-konformitaet.md)) → CycloneDX HBOM |
| External equipment in the system directory | Model and known firmware of the customer | [37](37-servicedienste-ideen.md); only report |

The SBOM is kept for each version, as long as the version is supported, for at least 10 years (CRA).

## 4 security file per release (automatic security documentation)

`ppc-nachweis` creates a file as PDF/A and JSON for each release, signed and in the WORK memory:

| Part | Contents | CRA |
|---|---|---|
| Product description | Purpose, version, support end, classification | Annex VII, point 1 |
| Risk assessment | The threat model (from [32](32-selbstangriff-sicherheit.md)), changes since the previous version | Article 13(2), Annex VII, point 3 |
| Compliance with Annex I | List of requirements with proof (test ID, configuration, chapter) | Annex VII, point 2 |
| SBOM | CycloneDX, Hash | Annex I, Part II, point 1 |
| Vulnerability | VEX status at the time of release | Annex I, Part II |
| Test results | Smoke test, total test, fuzzing, self-attack, dependency tests, reproducible build (both hashes) | Annex VII, point 6 |
| Origin | SLSA-Provenance, Signatures | – |
| Declaration of conformity | from 11.12.2027 per product | Annex V |

## 5 Update-Results

| Subject matter | What Is Devealed | Where visible |
|---|---|---|
| Own services (shop) | every rollout with time, version, manifest hash, result, relapse | Update Record to `/offen/` |
| Installable Web app, later apps | offered version, time, channel; installed version, as far as the app reports it (without personal data, only account connection with logged-in customers) | Customer account |
| Software subscriptions, hosted systems from customers | any security update with time, version, by whom, result | Account, quarterly report |
| Self-contained equipment | Firmware and operating system status at delivery and at any service; Note to the customer with new security firmware | Customer account "My devices", system directory |
| Warranty (§ 7 VGG) and product liability (PHG 2026) | Proof that updates have been provided and the customer has been informed | Journal event UPDATE_CONFORMITY AND CUSTOMER_INFORMED |

Security updates are offered separately from function updates where technically possible and are free of charge (CRA Annex I, Part II, No 8). Each update remains available for at least 10 years or until the end of the support.

## 6 `ppc-vuln` and `ppc-nachweis` (new services)

| Service | Task | Data | Interfaces |
|---|---|---|---|
| `ppc-vuln` | Mirror feeds, read SBOMs, calculate hits (package, version, area), rating (CVSS 4.0, EPSS, KEV), manage VEX, alarms | Scheme `schwachstelle` (feed, contribution, sbom, component, hitter, vex_statement, deadline) | Admin API, Admin MCP (read, VEX draft), alarm on [33](33-ueberwachung-statusseite.md) |
| `ppc-nachweis` | Security file, update proof, registration forms, duty calendar, annual reports | Scheme `nachweis` | ppc-docgen (PDF/A), ppc-signer, Journal |

Both are Rust modules in the Workspace PPCShop, internally, without input from outside.

## 7 Vulnerabilities management

| Nr. | Step | Contents | Deadline |
|---|---|---|---|
| SW-01 | Entrance | Results from `ppc-vuln`, notification of `security.txt`/`SECURITY.md` (encrypted), manufacturer's note, own find | Confirmation of receipt to reporters within 2 working days |
| SW-02 | Evaluation | affected? Accessible code path? Configuration? Severe after CVSS 4.0, use after KEV/EPSS | critical and exploited: immediately; otherwise 2 working days |
| SW-03 | VEX statement | `under_investigation` immediately publish, after evaluation `not_affected` on the grounds of: `affected` | with SW-02 |
| SW-04 | Notification CRA | **Actively exploited vulnerability** in a own product: early warning **24 h**, message **72 h**, Final Report **14 days** after the correction is available, via ENISA's FIU to the competent CSIRT (Austria) | Clock runs from knowledge |
| SW-05 | Fix | Class according to [36](36-release-zyklus-rueckfall.md): critical K1 (immediately, target 72h), high K2 (target 14 days), medium next month release, low according to plan; remedy (configuration, sedat lock) until correction | Objectives per class |
| SW-06 | Information | Customers with affected versions or devices (from update-proofs and manufacturer file) by mail and account; security note CSAF on `/offen/` | with the release |
| SW-07 | Coordinated disclosure | Publication after correction, thanks to notifiers, maximum 90 days blocking period | – |
| SW-08 | Review | The reason, rule in `cargo deny`/Test supplements, threat model updated | 14 days |

For sold **Foreign** Devices are PPC dealers: PPC informs affected customers from the system directory about information from the manufacturers and offers the update as a service ([37]](37-servicedienste-ideen.md)"Only report, updates offered separately". Für **Self-contained equipment** is a PPC manufacturer and must evaluate firmware notes of the parts manufacturers (Art 13 paras 5, 6 CRA).

## 8 Security Incident Workflow

An incident is any event that may affect or affect the confidentiality, integrity or availability of data, services or products.

| Nr. | Step | Contents |
|---|---|---|
| VF-01 | Identify | Alarm from [33](33-ueberwachung-statusseite.md), ppc-verify (chain break), sedat lock, external message, employee |
| VF-02 | Opening an incident | Admin app "Event": date of notification is set; **Start all alarm clocks** (see table below); Journal event PREFALL_ENGINEER |
| VF-03 | Level | Type (attack, data outflow, failure, manipulation, supply chain), affected systems, data, customers; heaviness 1 to 4 |
| VF-04 | Reducing | Emergency operation according to [32](32-selbstangriff-sicherheit.md), write stop after [40](40-ausfallmodell-integritaet.md), lock keys, remove accesses |
| VF-05 | Secure evidence | Logs, Journal Extraction, Memory Images in WORLD, Hashes in the Journal |
| VF-06 | Report | Forms from `ppc-nachweis` pre-filled; submitted by Wolfgang Preier (Level 3); date and content in the journal |
| VF-07 | Inform | affected customers (GDPR Art 34 at high risk), status page, partner (Stripe, bank) |
| VF-08 | Restore | Restart [32]](32-selbstangriff-sicherheit.md), test with ppc-verify |
| VF-09 | Conclusion | Final report, measures, exercise adapted; Incident register |

| Reporting obligation | an | Time limits | shall apply if: |
|---|---|---|---|
| DSGVO Art 33 | Data Protection Authority | 72 h | Violation of personal data protection |
| CRA Art 14 Abs 3 | ENISA platform / CSIRT | 24 h Early warning, 72 h Message, 1 month final report | serious incident affecting the safety of a product of its own |
| CRA Art 14 Abs 1 | ENISA platform / CSIRT | 24 h, 72 h, 14 days | Actively exploited vulnerability |
| NISG 2026 | CSIRT/Authority | 24 h, 72 h, 1 month | only if PPC falls within the scope (V-32) |
| GPSR | Safety Business Gateway | Without delay | Accident by a product |
| Stripe | Stripe | by contract | Suspected of card data drain |

## 9 Schedule of duties (jointly for all chapters)

The admin app shows **one** List of all deadlines: notifications according to section 8, quantities declarations packaging ([45]](45-ppwr-verpackung.md), P-06), electrical appliances and batteries ([44](44-herstellerpflichten-konformitaet.md), H-07), OSS Declaration ([12](12-buchfuehrung-bmd.md)), annual reports (DSA transparency report, packaging), control radar, support ends, certificate and key changes, conformity checks. Each deadline has responsible persons, advance (rememberment 14 and 3 days before) and proof. An overdue duty colorises the internal status indicator orange.

## 10 Impact on all sectors

| Sector | Impact |
|---|---|
| Repository | PPCShop: Crates `ppc-vuln`, `ppc-nachweis`; Scripts `bauen.sh`, `pruefen-reproduzierbar.sh`List `oeffentlich/vex/`, `oeffentlich/sbom/` |
| CI ([16](16-betrieb.md)) | Build without Internet, two building environments, lock in open critical vulnerability; GitHub actions only as an addition, the release is created on your own build VM |
| Release cycle ([36](36-release-zyklus-rueckfall.md)) | Monthly release needs security file; K1 error may be filed with open file ((be submitted within 24 h)) |
| Journal ([06]](06-journal.md)) | RELEASE_SIGNED, VEX_CHANGED, UPDATE_REPRESENTED, PREFACE_ENVICES, MEETING_REPRESENTATION_REPRESENTED |
| Transparency page ([29](29-transparenz-cra.md)) | SBOM, VEX (OpenVEX, CSAF), Origin, Public part security file, recalls, mandatory reports |
| Safety ([30]](30-lokale-sicherung.md)) | Feeds, SBOMs, files, releases in the mirror; monthly offline build as before |
| Monitoring ([33](33-ueberwachung-statusseite.md)) | Alarm in case of new KEV-result, in case of overdue time, in case of build-distinction |
| Self-attack ([32](32-selbstangriff-sicherheit.md)) | Assault "delivery chain": manipulated dependency, manipulated build image – recognized by second build and `cargo vet` |
| Customer account ([20](20-kundenkonto.md)) | "My devices and programs: version, update status, security messages |
| List of annexes ([37](37-servicedienste-ideen.md)) | Manufacturer-CSAF feeds for third-party devices, report with open safety instructions |
| Tests | Scenarios LKS-01 to LKS-14 |
| Timetable ([17](17-umsetzungsplan.md)) | Basics (reproducible, embedded SBOM, signature, origin) in weeks 1 and 2; `ppc-vuln`, `ppc-nachweis`, Incident-Destination in module week H1; full CRA-obligations from 11.12.2027 |
| Production | (up to 1.0.23: NLnet CodeSupply; since 1.0.24 lapsed, O-103) exactly the content of the NLnet call **CodeSupply** (delivery chain metadata); `ppc-vuln` and `ppc-nachweis` Eligible as independent open source tools (see funding report) |

## Proof of publication

Check for security.txt actual provision, contact path and Expires in the duty calendar. If the file is missing or it expires within 30 days, a task will be created. Document origin and license of newly incorporated components for AI-generated changes, assign license verification and SBOM to the build. No additional scanner is considered active solely due to a planner's consideration.

Co-author: OpenAI Codex
