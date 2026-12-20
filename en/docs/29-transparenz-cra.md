> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/29-transparenz-cra.md)

# 29 Public Transparency and CRA page, license

**Default (6.12.2026):** There is a dedicated page for the Cyber Resilience Act that everyone can see. All this information is open source and public, without limitation and **without notification** and the This also applies to all legally relevant texts (where only as **Reference to origin**), for all other markings and product seals and for the **Complete update recording**The same is true of GitHub.

## Place and form

| Point | Definition |
|---|---|
| Address | `www.ppcshop.online/offen/` (statically via sedat-web and seda), link "Openness and security" in the foot of each page and in the app |
| Registration, cookies | none |
| Source | List `oeffentlich/` in the repository PPCShop; ppc-sitegen creates the pages with each release |
| GitHub | The same content is in the repository and is readable there without logging in; additionally in the local backup ([30]](30-lokale-sicherung.md)) |
| Content license | **CC0 1.0** (public limited liability), indicated on each page (O-44) |
| Machine readable | each list additionally as JSON; update recording additionally as atom feed |
| Signature | each version of the page is part of the signed page generation; the manifesto with Ed25519 and ML-DSA-65 is available |

## Contents

| Sector | Contents | Source |
|---|---|---|
| **Manufacturer** | Name, address, contact for security messages, UID; role of PPC as manufacturer of its own software and hardware dealer | Legal notice |
| **Products with digital elements** | List of all your own software products (shop services, installable web app, later PPC app iOS/Android, admin app, software subscriptions) with version, purpose, **Support period** (date until which security updates are guaranteed) | `oeffentlich/produkte.toml` |
| **Report vulnerabilities** | Reporting path, encryption of the message (public key), response times, rules of coordinated disclosure, thanks | `SECURITY.md`, `/.well-known/security.txt` (RFC 9116) |
| **Safety instructions** | any fixed vulnerability with date, affected versions, severity, remedy; machine readable as CSAF 2.0 | `oeffentlich/hinweise/` |
| **SBOM** | Each release and product is signed as CycloneDX (JSON), plus VEX (OpenVEX, CSAF), SLSA origin and public part of the security file ([46]](46-lieferkette-sicherheitsnachweise.md)) | CI, `ppc-nachweis` |
| **Update Record** | **any** Release of each product: date and time, version, changes, security relevance, checksum, signature, link to the Git stand; and any change in the configuration of the production that affects customers (e.g. The first is the TLS group, which is a group of TLS groups. | `CHANGELOG.md` per component, release protocol of ppc-pubd |
| **Conformity** | as soon as necessary (from 11.12.2027): EU declaration of conformity per product, reference to technical documentation | `oeffentlich/konformitaet/` |
| **Labelling and seals** | what every label in the shop means (CE, WEEE-Tonne, battery, energy label, charger pictogram, shelf life label), which seals PPC (journal tag seal, quality label), how to check it (ppc-verify) | `oeffentlich/kennzeichnung.md` |
| **Journal seal** | all public day seals with test instructions ([06](06-journal.md)) | ppc-ledger |
| **Legal basis** | **only references**: Short name, location, link to the original source (EUR-Lex with CELEX, RIS with legal number), state of call, SHA-256 of the retrieved text; no copy of the texts | `recht/quellen.tsv`, `texte/MANIFEST.tsv` |
| **Own legal texts** | GTC, withdrawal notice, privacy policy etc. are in public in the shop anyway; here with all previous versions and date | `inhalte/recht/` |
| **Cryptography** | the method used per compound, the proportion of classical relapsed compounds (from [14]](14-sicherheit-pqc.md)), public signature key | Key figures |
| **Operating condition** | Link to the status page ([33](33-ueberwachung-statusseite.md)) | – |

**Never in public:** Secrets, access data, internal addresses and computer names, personal data, contents of open (not yet fixed) vulnerabilities until coordinated publication.

## Safety report and audit (since 1.0.23)

**Predicate Wolfgang Preier, 9.12.2026, 23:42:** For all systems and repositories, a security audit and a regular security report as required by the CRA must be prepared and stored online. This always includes documentation and versioning.

| Point | Transposition |
|---|---|
| Safety report | `ci/sicherheitsbericht.sh` in PPCShop and ppc-sealservice: components, vulnerabilities (RustSec), unmaintained and withdrawn packages, licenses, mystery search, own reviews (`sicherheit/bewertungen.toml`, such as VEX); traffic light GRÜN/ORANGE/ROT with deadlines |
| Rhythm | once weekly (Monday), after each merge in `main`by hand |
| Online | Branch `sicherheitsberichte` in the respective repository (`aktuell.md`, History `berichte/JJJJ/`, Markdown + JSON); later on, additional to `/offen/` |
| Audit | Procedure and test list according to CRA Annex I in `docs/sicherheitsaudit.md`; Results in `sicherheit/audits/`; before each stage, before releases with security, at least annually |
| Other repositories | ShopTest and sedat get the same report (sedat: decision at Wolfgang because he builds sedat himself) |

## Vulnerability (CRA)

| Step | Deadline | Transposition |
|---|---|---|
| Message coming in | – | Ticket internal, confirmation of receipt within 2 working days |
| Actively exploited? | Check immediately | if yes: **Early warning within 24 hours** to the ENISA reporting platform, **Notification within 72 hours**, Final report within 14 days of correction |
| Correction | by severity | Release with notice; customers with affected products receive an email |
| Publication | after correction | Safety information `/offen/`, CSAF, Update Record |

## License: AGPL-3.0 or Apache-2.0 (O-44)

Both repositories (ShopPlan, PPCShop) were under the responsibility of the **Unlicense** (public domain). sedat and seda are listed under "MIT or Apache 2.0"

| Question | **AGPL-3.0** | **Apache-2.0** |
|---|---|---|
| Art | strong copyleft, also over the net | generous |
| Can a competitor take and operate the shop? | Yes, but **who changes it and offers users over the network, must publish its modified code** | yes, also changed and **without** to disclose the code |
| Can anyone make a closed product out of it? | No | ja |
| Patents | Patent license included | explicit patent licence, expires in patent proceedings |
| "PPC" brand, penguin logo | not regulated (branding law applies) | express **none** Trademark rights (section 6) |
| Liability and warranty | excluded | excluded |
| Compatible with the Rust libraries (mostly MIT/Apache) | Yes (allowed) | Yes, same license family |
| Apple App Store and Google Play | **problematic**: the store conditions are considered incompatible with GPL/AGPL as soon as third party contributions are included in the code; as long as PPC is the sole author, an exception is made | Non-problematic |
| Contributions from third parties | each contribution remains AGPL; subsequent license change needs all contributors | simple; no queries |
| Impact on corporate clients | Some legal departments prohibit AGPL software | generally accepted |
| Close to today's Unlicense | far away | close (exempt, with disclaimer and patent clause) |

**My recommendation: Apache 2.0 for code, CC0 for documentation, plan, CRA page and public data.** Reasons:
1. PPC sells the **Services**Not the software. Apache 2.0 does not harm this model.
2. The PPC app (later) must be in both stores. AGPL creates a permanent legal risk there.
3. Apache 2.0 does not explicitly protect the name and logo: a replica must not appear as "PPC".
4. It fits to sedat, seda and the Rust libraries and is the smallest step away from today's Unlicense, but excludes liability and patent dispute cleanly.

AGPL would only be the better choice if Wolfgang wanted to prevent a host from changing the shop and offering it closed as a service of his own.

**Decided 6.12.2026 (O-44): Apache 2.0 for code, CC0 1.0 for documentation, CRA page and legal notes.** Implemented: PPCShop has `LICENSE` (Apache 2.0) and `LICENSES/CC0-1.0.txt` with assignment in README; ShopPlan (pure documentation) is under CC0 1.0.

Scenarios: OFF-01 to OFF-05 in [tests/scenarios.md](../tests/szenarien.md).
