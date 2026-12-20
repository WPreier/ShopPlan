> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/36-release-zyklus-rueckfall.md)

# 36 release cycle, error classes and relapse to the previous version

> **Binding (since 1.0.5):** The minimum test shall be based on the following: **area**, not according to the version number; also instant fixes to price, payment, registration, journal, scheme or cryptography need more than unit tests. Relapse test after risk. After a software relapse, **never** an older database backup was installed. Unknown events may only skip an older version if they are `nur_information` The For each version, configuration and schema version are stored ([41](41-architektur-sicherheit-pruefung.md)Sections 6 and 7; [40](40-ausfallmodell-integritaet.md)).

**Default (7.12.2026):** Errors that prevent or hinder operation are immediately corrected. Unimportant errors (tip errors and the like) and extensions come at most once a month. Wishes and changes as required, probably rare. In case of troubleshooting, the area affected shall determine the additional tests. The basic tests alone are not sufficient in the above critical areas.

These rules replace the previous rules for delivery "total test before each rollout" and "smoky test after each change as a barrier"[26].](26-gesamttest.md), [31](31-schnittstellentests-risiko.md)). The smoke test continues to run automatically, but is no longer a lock when troubleshooting (see below).

## Error classes and bar

| Class | Examples | Timer | Version number | Mandatory tests before delivery |
|---|---|---|---|---|
| **K1 Operation prevented** | Cashier is not working, payment is not being booked, journal is stocking, pages are not accessible, security gap | **immediately**, also at night and on weekends | Patch + 1 (e.g. B. 1.4.2 → 1.4.3) | Basic tests plus minimum test of the area concerned |
| **K2 Operation disabled** | a payment method fails, incorrect delivery forecast, admin function incorrect, mail missing | **Without delay**, at the latest on the next working day | Patch + 1 | Basic tests plus minimum test of the area concerned |
| **K3 not important** | Typing errors, representation, formulation, little beauty | collected in the **Monthly release** | ==References== B. 1.4.3 → 1.5.0) | Monthly release test (see below) |
| **E Enlargement** | new function, new field, new report | collected in the **Monthly release**, not more than once a month | Minor + 1 | Monthly release test |
| **W desire, change** | changed rule, new payment method, new plugin, conversion | **as required**, expected to be rare | Minor + 1, if the interfaces or data model are broken **Major + 1** | Overall test; additional relapse test for Major |

Who determines the class: Wolfgang Preier or the developer when creating the ticket; in case of doubt the higher class. A vulnerability is always K1 and triggers the CRA run ([14]](14-sicherheit-pqc.md), [29](29-transparenz-cra.md)).

The month release has a fixed date: **first Tuesday of the month, 20:00 o'clock** (Decision 8.12.2026, O-77). If nothing happens, he's out of his mind. A K1/K2-Fix always enters the next month release.

## Tests per class

| Test | K1, K2 (defects) | K3, E (monthly release) | W (Wish, conversion) | Major |
|---|---|---|---|---|
| Unit basic tests of the revised Crates (`cargo test -p …`) | **Obligation** | Obligation | Obligation | Obligation |
| all unit and property tests of the workspace | If the fix touches a common Crate (e.g. B. `ppc-model`, `sedat-kern`) | Obligation | Obligation | Obligation |
| Smoke test of all functions ([31](31-schnittstellentests-risiko.md)) | running **after** automatic delivery as a sample; no lock | Obligation before extradition | Obligation | Obligation |
| Total test with virtual systems ([26](26-gesamttest.md)) | **only**if the basic tests or the smoke test indicate other parts | Obligation | Obligation | Obligation |
| Relapse test (downgrade, see below) | No | No | on request of the developer | **Obligation** |
| Self-attack `ppc-angriff` | No | once in a quarter in a month release | Obligation | Obligation |

"Note on other parts" means: a test outside the modified Crates fails, a migration is necessary, an interface (API, MCP, journal event, plugin protocol) changes, or the smoke test reports red after delivery. Then the fix is immediately withdrawn (return) and delivered again after a total test.

## Relapse to the pre-version

Each system update must be able to go back to the previous version. This concerns programs, configuration, database and pages.

| Part | How the relapse remains possible |
|---|---|
| **Programmes** | Each version is signed under `/opt/ppc/<dienst>/<version>/`; active is a reference `current`. Die **last three versions** Stay on every VM. Relapse = Revert link + Restart (under one minute per service). |
| **Configuration** | versiones in the repository, each version having its own file; `--validate` before switching |
| **Database** | Rule **"Extend, then clean up** (expand/contract): a version may only be used **Add** (new tables, columns with default value, new indices). Remove, rename or change of meaning only in a **later** Version if the previous version no longer needs the old field. This will continue the pre-version with the new schema. Each migration has additionally a verified **Backscript**. |
| **Before any migration** | Proxmox snapshot of the database VM and `pg_dump` the schema concerned; the WAL archive is running anyway ([27](27-skalierung-nm.md)) |
| **Journal** | Original bytes received unchanged. After relapse, only explicitly as `nur_information` skip marked unknown types. In the event of unknown technical effect refuse to start and use compatible compensation version ([40](40-ausfallmodell-integritaet.md)). No destructive reverse migration in the running operation. |
| **Pages** | ppc-sitegen generates generations; seda can switch back to the previous generation (already provided, [03](03-webseiten-seda.md)) |
| **Plugins** (Payment, inter alia) | own version number; the plugin protocol is versioned, the payment API always speaks the current and previous protocol version ([08]](08-zahlung.md)) |
| **Admin app** | MSIX/ClickOnce with the preversion as a relapse; the admin API remains a version backwards compatible |
| **Operating System Updates** | Proxmox snapshot per VM before the update; relapse = play snapshot (not for the database VM when running, there only program parts) |

**Limit:** Data that has been generated after the update will remain after a relapse (no replay of the database) because invoice numbers, payments and journal may not be lost. Replaying a database snapshot is only the last way out of the emergency plan ([32]](32-selbstangriff-sicherheit.md)) and then requires a comparison with the journal and bank.

## Relapse test

| When | Was |
|---|---|
| for each **Major upgrade** (mandatory) and **on request of the developer** | in the Total Test Setup (Repository ShopTest): Install preversion, generate test data, update to the new version, test runs, then **back to the previous version**"Smoker test, `ppc-verify` on journal and post office, matching of the numbering circles |
| Result | Log in ShopTest and on the transparency page ("Update Record", [29](29-transparenz-cra.md)) |
| Decrease | Pre-version continues without errors with the new data; no gap in journal and number circles; scenarios REL-01 to REL-06 green |

## Troubleshooting procedure (K1/K2)

1. Ticket with class, error image, affected service.
2. Fix in your own branch, minimum risk-based tests green, release signed (patch + 1, CHANGELOG entry with who/what/when).
3. Delivery to production with the script per service ([16]](16-betrieb.md)), the previous version is still in progress.
4. Smoke test is automatic; active samples and status page show the result ([33](33-ueberwachung-statusseite.md)).
5. Red or reference to other parts → immediate relapse, then total test, then re-delivery.
6. Entry in the update record of the transparency page.

## Version numbers of the shop

The software (PPCShop) counts its own versions **Major.Minor.Patch**, separate from the version of this plan. Major = breakup of interfaces or data model, minor = month release or wish, patch = troubleshooting K1/K2.

## Scenarios

REL-01 to REL-06 in [tests/scenarios.md](../tests/szenarien.md).

Co-author: OpenAI Codex
