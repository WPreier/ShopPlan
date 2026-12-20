> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/33-ueberwachung-statusseite.md)

# 33 Functional monitoring with active samples and public status page

> **Binding (since 1.0.5):** Status colors additionally **Grey** (unknown, missing or outdated) and **Blue** (planned maintenance). Missing activity is not an error; `ppc-probe` creates own test operations. Each sample has time limit and overlap protection ([41](41-architektur-sicherheit-pruefung.md)Section 9).

**Mission (6.12.2026):** A plan for permanent functional monitoring with **active samples** and display of the overall function of all systems with **Green / Orange / Red** on a dashboard that **any** The Commission has already made a proposal.

## Structure

| Part | Task |
|---|---|
| **`ppc-probe`** (Rust) | executes the samples, writes results with timestamp, calculates the state per function |
| **Sample locations** | (1) in the data center (see internal services), (2) **outside** on a small VM from another supplier in the EU, (3) in the office of Pilgersdorf. Public red will only become a function when **two locations** see the error (no false alarms caused by a disturbed line). |
| **Status page `status.ppcshop.online`** | static sides, produced by ppc sample, delivered by sedat and seda on the **External** VM so that it can be reached even in the event of a data center failure; copy in addition to the data center |
| **Internal dashboard** | All individual samples with measured values in the Admin app (Prometheus data) |
| **Alarms** | via M-Con to Wolfgang and as a web push in the browser; if the data center fails, the external VM sends via its own mail path |

## What Is Shown to the Public

| Function (public) | Green | Orange | Rot |
|---|---|---|---|
| View the shop (`www`, `medien`) | Page and image in < 1 s | langsam (> 2 s) or a node missing | Not accessible |
| Search and Filter | Answer < 1 s | Slow | Error |
| Log in and account | Sample account logs in | Slow | Error |
| Order | Sample order to order overview | Delayed releases | Error |
| The way you unlock (tripe with card, klarna, PayPal) | Connection and test call ok | slow, provider reports fault | not possible |
| Apple Pay, Google Pay (Stripe) | as above | as above | as above |
| Bank transfer and direct debit (bank) | Final statement < 26 h, EBICS erreichbar | Abruf verspätet | EBICS seit > 2 days disturbed |
| Invoices and e-bill | Receipt produced, Peppol (ecosio) reachable | Peppol delayed | Production of documents disturbed |
| Delivery and tracking of consignments | delivery API, route service ok | Route service in case of relapse | Disordered delivery API |
| Page | Delivery API ok, test login with virtual passkey | Slow | impaired |
| MCP | Tool list and query ok | Slow | Error |
| Contact form | Test message arrives in the mailbox | Mail delayed | Error |
| Revocation (revoking contract) | Form accessible and sample sending in test mode | – | not attainable (legally critical) |
| Journal and Seal | last receipt < 1 min, day seal published | Seal delayed | Chain faulty |

**Total state** at the top of the page: green if all is green; orange if at least one function is orange; red if at least one function is red. To this end: the last 90 days per function, availability in percent, current and past faults with short description, planned maintenance.

**Not publicly:** internal computer names, addresses, version details of individual nodes, measured values that facilitate attacks. Without cookies, without registration, additionally as JSON and Atom feed. License CC0 as [29](29-transparenz-cra.md).

## Internal samples ( admin app only)

| Sector | Sample | Timer |
|---|---|---|
| Entrance | Each sedat node: `/ready`, TLS Group, certificate residual period, share of classic defaults | 1 min |
| Services | Each node of ppc-edge, ppc-core, ppc-payhook, ppc-mcp: `/ready` | 30 s |
| Database | Writing and reading a sample line, replication delay, WAL archive up to date | 1 min |
| Journal | failed `journal.buchen()`-calls, test booking of the sample, ppc-verify of the last hour | 1 min / 1 h |
| Signing Service | Test signature and test | 5 min |
| WORM | Write, read, delete object must fail | daily |
| Security | Age of last backup, last recovery test | daily |
| Local backup | Age of last reflection ([30](30-lokale-sicherung.md)) | daily |
| Mail | Circular: M-Con sends, sample mailbox receives | 15 min |
| Partners | Stripe, ecosio, parcel service, FinancialOnline: Accessibility and a reading test call | 5 min |
| Bank | EBICS call-up without order | daily |
| Feeds, Crawlers | Last successful run per source | Per barrel |
| Route service | Test route Pilgrimsdorf → Oberpullendorf | 5 min |
| Printer | DYMO LabelWriter 5XL accessible (from the office) | 15 min |
| Time | NTS deviation | 5 min |
| seda | Memory, generation, hash error | 1 min |
| Smoke test | the complete smoke test from [31](31-schnittstellentests-risiko.md) against production, as far as reading or with sample account | 5 min |

## Sample account and sample order

A customer account "Sample with a passkey only for ppc-probe. Sample orders run until order overview, **not** until payment; they do not create a journal event and do not appear in any statistics. The account can't order anything (limit 0 €) and is marked as a sample in the admin app.

## Transposition

| Week | Contents |
|---|---|
| 1 | ppc sample basic structure, internal samples for database and journal |
| 7 | external VM; `status.ppcshop.online`, public functions "View shop |
| 8 to 13 | each new function gets its sample in the same module |
| 16 | Evaluation 90 days, atomic feed, alarm paths tested (data center from → external message) |

Scenarios: MON-01 to MON-06 in [tests/scenarios.md](../tests/szenarien.md).

Co-author: OpenAI Codex
