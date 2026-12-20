> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/26-gesamttest.md)

# 26 Fully automatic complete test with virtual systems

> **Binding (since 1.0.5):** When the full overall test is required, the test is based on Chapter 36 and the test is based on the range ([41]](41-architektur-sicherheit-pruefung.md), Section 7); before each start, it remains mandatory. Tests of mobile apps rest until the apps are built. External interfaces in addition in the test stages T2 and T3.

**Default (6.12.2026):** All programs and apps must: **fully automatic in its entirety** The complete process with a virtual customer, admin, product, package and a virtual payment, as if they were real. The surfaces, Android and iPhone app are also tested on virtual systems. If there is no virtual test system for one part, the test is **suspended and documented**Until there is one, or PPC programs and checks one itself. **Each rollout of each change must pass the overall test at least once successfully.**

This chapter supplements [15 tests].](15-tests.md) (Test levels, scenario catalog) around the overall sequence and the virtual systems.

## Own project and own repository

**Created (6.12.2026, O-59):** own repository **`ShopTest`** and own project for it.

| Reason | Declaration |
|---|---|
| Independence | The test must not depend on the code checked; it only speaks about the public way (browser, apps, APIs, mail, bank files) with the shop |
| own simulators | EBICS bank, distributor feeds, parcel service, ticket system and virtual camera are their own small programs with own tests |
| own clock | The overall test is triggered every time the shop changes, but is independently developed and versioned |
| Open Source | like the shop; others can use it as a sample |

I can create the repository privately if you wish; you set up the corresponding project.

## What "virtual" means here

| ==References== System | Virtual implementation | Available? |
|---|---|---|
| **Customer in the browser** | Playwright with Chromium, Firefox and WebKit; passkey via the virtual WebAuthn authenticator | ja |
| **Switch in the browser on your mobile phone** | Playwright with iPhone and iPhone profile. Android, virtual passkey with PRF, location as played route via geolocation control, camera with a QR image | ja |
| **Customer in the Android app (later)** | Android emulator (KVM), UI tests with espresso or other UI Automator; location via emulator control as played route; camera over the virtual scene of the emulator with a recorded QR image | Yes; passkeys in the emulator [to be checked in week 17] |
| **Customer in the iPhone app (later)** | iOS simulator on a Mac, UI tests with XCUITest; location via `simctl location`; Push over `simctl push` | ja; **the simulator has no camera** (Add QR image to test build via a test access); passkeys in simulator [to be checked] |
| **Admin** | Admin API and Admin MCP directly; the WPF interface via UI Automation (FlaUI) on a Windows VM; passkey confirmation via a test authenticator | Yes; Windows Hello in test replaced by test passkey |
| **Product** | Feed simulator of a distributor with test items, price changes, errors | Build your own |
| **Package** | Package Service Simulator (label, shipment number, status); label printer as virtual printer, which places PNG and PDF; the QR label is read from the image | Build your own |
| **Payment:** | Stripe test mode, simulator plugin `pay-sim`, Card, Klarna and PayPal in Stripe test mode, **EBICS Simulator** (accepts pain.001 and pain.008, produces chamt.053/054 and credit debits) | Test systems of the suppliers yes; build EBICS simulator itself |
| **Mail** | Mailpit as mailbox, check text, links and PDF attachments | ja |
| **Time** | Test clock in staging (deadlines, reminders, subscriptions) | Yes (plan) |
| **Tax advice** | BuErf Bridge in Test Mode | Yes (plan) |
| **FinancialOnline (UID)**, **E-Rechnung.gv.at**, **Peppol** | ==References== Test environments of the sites | Stub itself; test environments [to be tested] |
| **Ticket system** | Stub with the same interface | Build your own |
| **Route planner** | own test data set (Burgenland) | ja |

## The overall sequence

A run starts with an empty, freshly mounted staging environment and ends with a report.

1. **Structure:** Build staging from the stand to be tested; start simulators; test clock on a fixed day.
2. **Product:** Feed simulator delivers new articles; import, calculation (conception price with customs, transport, parcel tax), publication; check pages in seda.
3. **Incoming goods:** virtual admin books the entrance, control with a damage, decision B-Ware.
4. **Customers:** Phase 1 invited direct customer in the browser, phase 2 company with two users, phase 3 running customer and private customer. Check access per phase, mobile browsers before native apps.
5. **Buy:** Check each allowed payment route and a forbidden way per phase via UI and API. Check invoice over 1,000 € with customer release and hard online limit without exception separately according to PH-01 to PH-16.
6. **Delivery:** Packing package, printing and reading QR label; delivery journey with played GPS route; customer receives the alarm "15 minutes"; handover once with signature on the delivery phone, once by scanning the customer, once parking with photo; parcel shipment via the parcel service simulator.
7. **After:** Withdrawal via the withdrawal button, balances and remittance; defect with RMA; reminder with lock; subscription extension.
8. **Conclusion:** Monthly graduation, BuErf package, inspection through the bridge; Journal with ppc-verify; public seal.
9. **Deleted:** a customer deletes his account; Journal remains verifiable and cannot be assigned.
10. **Report:** any scenario with ID, result, receipts (screenshots, request IDs, mail IDs); runtime.

## Rules

| Rule | Contents |
|---|---|
| Release | No start, month release or conversion without a completely successful overall run for exactly this stand; the release in the admin app refers to the report. Fixed errors (K1/K2) only need it if you have a reference to other parts ([36]](36-release-zyklus-rueckfall.md)). |
| Tests suspended | If a virtual system is missing, the test is **suspended** The Commission has been working on this subject since the end of the year. Tests suspended appear in each report above. |
| No Disable | A failed test must not be switched off to get a release. |
| Same IDs | The overall test uses the scenario IDs from [tests/scenarios.md](../tests/szenarien.md). |
| Duration | Target: less than 2 hours for one run; the individual processes run parallel on several emulators. |
| Data | only invented test data; never real customer data |

## What is needed

| Needs | Solution |
|---|---|
| iPhone Simulator | **Mac mini** (Buyed by PPC, O-57 decided), in the data center or office, only for build and test; accessible from the test manager via SSH with key |
| Android emulator | Linux-VM with nested virtualization (KVM) in the Proxmox cluster |
| WPF surface | Windows VM |
| Control | a test leader (`ppc-testlauf`, Rust) in the repository `ShopTest`, the staging builds up, the processes start parallel and the report writes |
| Trigger | every month release and conversion candidate, every night, relapse test for major versions ([36]](36-release-zyklus-rueckfall.md)) |

## Schedule

| Week | Contents |
|---|---|
| 1 | Repository `ShopTest`, Test ladder, Mailpit, Test clock, Browser run with virtual passkey |
| 2 to 16 | each module week complements its part of the overall workflow; simulators (feed, EBICS, parcel service, ticket system) are created during the week of the respective module |
| 17 to 21 | Android emulator and iOS simulator, GPS routes, virtual camera |

This means that the overall test runs from Start 0 for everything that is already available and grows with it.

Co-author: OpenAI Codex
