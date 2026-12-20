> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/30-lokale-sicherung.md)

# 30 Local backup independent of GitHub

> **Binding (since 1.0.5):** `git clone --mirror` alone is not a historical backup (he takes over deletions). In addition, incremental, deduplicated backups with unchangeable stands, including Git-LFS, releases, build tools and configurations ([41]](41-architektur-sicherheit-pruefung.md)Section 6).

**Default (6.12.2026):** GitHub can terminate and block access to the entire system unilaterally without warning. Therefore, the complete software status, planning documents, additional documents, legal texts, programs, scripts, images and videos are **locally on the personal PC** saved by Wolfgang and saved separately manually.

## What Is Mirrored

| Stock | Origin | Form on the PC |
|---|---|---|
| all repositories (ShopPlan, PPCShop, ShopTest, PPCBuErf, sedat, seda, tannbru, M-Con) | GitHub | `git clone --mirror`: **Complete history**, all branches and tags; additional daily unchangeable stands (see above) |
| Issues, Pull Requests, Files releases, Wiki | GitHub-API | JSON export and release files per repository |
| Foreign dependencies | Crates.io, NuGet, Maven/Gradle, Swift packages | `cargo vendor` each release, NuGet and Gradle cache, Swift packages as source archive: **the build succeeds without Internet** |
| Programmes | Release Builds | signed binaries, MSIX, app packages (APK/AAB, IPA archive), SBOM, checksum |
| Planning documents, supplementary documents | Drive Folder ShopPlan and PPCShop | Drive files as original and as export (Google Docs as .docx and .md) |
| Legal texts | `recht/texte` (EUR-Lex, RIS) | Files with `MANIFEST.tsv` |
| Pictures, 3D-models, videos | Media originals | Folder `medien/` with checksum list |
| Tools | Rust Toolchain, .NET SDK, Type, Valhalla image | Installation packages in fixed version |
| Configuration of production | Private operational repository | **Encrypted only** (see below) |

## Procedure

| Step | Transposition |
|---|---|
| Tool | PowerShell script `ppc-spiegel.ps1` in the repository PPCShop (`werkzeuge/`) runs daily and at the touch of a button |
| Objective | a separate folder on the PC, e.g. B. `D:\PPC-Spiegel\` with subfolders per inventory |
| Git | `git remote update` in each mirror; new repositories from a list in `spiegel.toml` |
| Drive | via Google Drive for the desktop (local copy) or rclone; then checksum list |
| Protocol | `spiegel.log` with date, time, inventory, result, number of files, checksum of list |
| Test | monthly: from the mirror **without Internet** build a release and compare it with the published checksum (reproducible build) |
| Separate fuse | manually by Wolfgang on external data carriers (at least two, one outside) |
| Warning | if the daily reflection fails or if it is older than 3 days, the status page internally reports orange ([33]](33-ueberwachung-statusseite.md)) |

## Protection

| Point | Definition |
|---|---|
| PC | BitLocker with TPM and PIN; mirror folder readable only for Wolfgang's account |
| External media | encrypted (BitLocker To Go or VeraCrypt), keys stored separately |
| Contents | Code, plan and legal texts are public anyway. The only confidential is the configuration of the production, media with people and access data; they are only encrypted in the mirror (age file or data). (including a password safe) |
| Secrets | Keys of ppc-signer and login data **not** in the mirror, but separated as in [16](16-betrieb.md) |

## If GitHub is locked

| Step | Duration |
|---|---|
| Mirror as a new source: on a separate Git server (e.g. B. Forgejo as VM in its own data center) or with another provider (e.g. B. Create Codeberg) and upload all mirrors | Hours |
| CI from the mirror: Build scripts also run locally; they don't depend on GitHub actions | immediately |
| Publication: the transparency page ([29](29-transparenz-cra.md)) and the releases are already on your own server | immediately |
| Customize references: link to the repository in Shop, App and `security.txt` | 1 Tag |

**Usually from week 1:** No part of the system shall only work via GitHub. The CI steps are scripts in the repository, GitHub Actions only calls them. No production service loads some GitHub at runtime.

Scenarios: SPI-01 to SPI-03 in [tests/scenarios.md](../tests/szenarien.md).
