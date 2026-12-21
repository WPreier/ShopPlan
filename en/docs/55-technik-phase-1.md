> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/55-technik-phase-1.md)

# 55 Technology decision before AP-5 and AP-6 and missing work packages of phase 1

Co-author: OpenAI Codex · 16.12.2026 · Examination of Claude's notes

Tested output levels on GitHub under WPreier: ShopPlan b33abf8, PPCShop 19438d7, ShopTest 4688632, M-Con 66e6e14, sedat d1f7d41 and seda 06f97c3. These initial findings are historical. The AP-10 supplement of 17.12.2026 concerns 0.8.6. Which version is productive, is to be determined separately. The payment decision O-108 and the distribution phases from [53](53-vertriebsphasen.md) The

**Decision Wolfgang Preier, 17.12.2026.** Mumo may be used as soon as the app is available in Europe and allowed for the respective use. This applies to development, independent model testing, operation and automatic deviators. Check both requirements before activation.

## AP-10 · Technology before the next modules

**Decided by Wolfgang Preier on 17.12.2026.** H-2 combines asynchronous front pages and visitor requests with a synchronous core for booking, journal and receipts. A fixed pool per process limits the work. Budget connections, including operational and migration reserves, for all entities together. The migration process remains its own. The following table describes the baseline before 0.8.6.

| Findings in PPCShop | Planned step | Automatic acceptance |
|---|---|---|
| Synchronous PostgreSQL client in `crates/ppc-db/src/verbindung.rs`, no DB time limits strictly imposed there | For normal operations Start values for connection setup 5 s, waiting for free connection 2 s, lock wait time 3 s, SQL statement 15 s, idle in transaction 10 s. For migration and exports own limited profile. Check effective values per connection path. | TECH-01 and TECH-02. Simulate suspended connection, occupied connections, lock and D2 loss separately. |
| `ppc-admin/src/main.rs` starts tiny_http, also the sign service uses tiny_http | Continue to use internally. Prove pre AP-6 limited queue and number of simultaneous threads, size and time limits, TLS at the intended input. No database connection during external partner calls. | At the same time, execute slow requests and normal orders. After saturation controlled rejection with 503, after relief recovery without restart. No lost confirmed transactions. |
| `ppc-db/src/migration.rs` Checks number, name and SHA-256 over `migration.protokoll` | Maintain existing run as the only schema path, exclude competing starts, check ADMIN_ACTION and restart. Reserved migrations 0009–0014 remain assigned. New numbers are not assigned until after comparison. | TECH-03. Fresh database, upgrade, rerun, changed checksum, cancel and parallel start. Data and previous journal must be preserved. |

An instruction limit alone does not prove a limited duration of synchronous COMMIT. In addition, monitor the entire call, remove the affected connection from traffic after the deadline and reject further write jobs with exhausted capacity. A Lost Commit Result Remains **Not known**. Before any retry over the same business ID, compare it against the relevant write node. Do not automatically downgrade replication. Emergency operation only according to the procedure from [40](40-ausfallmodell-integritaet.md). No silent switching of the database driver by AI.

**Implementation:** AP-10 measures and compares variants. AP-8 takes over the released DB limits before level 0. The chain remains unchanged until O-109.

**Detection level PPCShop 0.8.6** · [AP-10](https://github.com/WPreier/PPCShop/blob/main/docs/ap10.md). Tokyo handover, eight core threads and 20 waiting places as starting values. Maximum two seconds until start of operation and 30 seconds until the answer. PostgreSQL startup options and HTTP limits including five seconds connection setup. No free release for blocked threads. Check DNS, TLS relapse, multiple hosts and D2 loss under total clock. Load and error reports, migration sample and Wolfgang's release of the operating limits are required for AP-5 and AP-6. AP-4 can be specified independently.

## Hash contract v1 remains unchanged

[Chapter 40](40-ausfallmodell-integritaet.md) determines the bytes. Count internally in whole cents. For new canonical useful data, spend amounts as decimal cent strings without currency and thousands of separation. Example for 129,90 € is `"12990"`. A change of the JSON type changes the bytes and thus the hash. Never reserialize, supplement or rewrite existing events.

* Catalogue: `crates/ppc-katalog/src/db.rs` used `cent_text`. The 20 fixed vectors from `journal/vektoren-v1.json` remain unchanged.
* Exception: `crates/ppc-docgen/src/ablage.rs` sets the fields for the document event with schema version 1 `netto_cent`, `steuer_cent`, `brutto_cent` and `zahlbar_cent` directly from the i64-sums in JSON. These are numbers. Inventory actual saved variants per type before correction. Test old readers and examiners with original bytes. Provide compatible readers, type registers and new utility data schema version for new receipt events, then change the writer. The hash-brake v1 remains the same.
* `crates/ppc-journal/src/hash.rs` and `migrationen/0001_journal.sql` hashen the defined header including business reference and the canonical utility data. Additional table columns are not protected by their existence alone. Determine the data in the data for each type. ==References== B. File hashes in `dateien` The Deviating redundant columns by comparison. Missing bonds for new events will supplement. Changes to the binary header require a change of contract.
* HSH-01 complements regression. Old stocks remain verifiable from the stored bytes. The 20 reference cases, an old sample and a new sample are separate evidence.

## Four work packages until direct customer start

| Package | Prerequisite and task | Release criterion |
|---|---|---|
| **AP-11 · Queue** | After AP-10. Business change, journal and external shipping order in a PostgreSQL transaction. Unique key per purpose and revision. Worker takes over briefly with lock and temporary processing right, sends outside the transaction. | JOB-01/02. Repetitions with increasing distance, test limit, next appointment, error reason and expiration time. Unclear shipping first. Persistent error in "Open points" log, re-release. No second journal writing. |
| **AP-12 · Mail via M-Con** | After AP-11 and document core AP-2. Send confirmation, invoice, correction and withdrawal with appropriate template and attachments. Papierausnahme getrennt führen. | BEL-03 to BEL-05 and MAIL-01. Support version, attachment, recipient assignment, status and mailhash vote. Errors are visible and receptive. |
| **AP-13 · Peppol via ecosio** | AP-2, AP-11, V-14. Set test participants and contract version. Connect Validated UBL file, subscriber ID, document ID, hash, and external message ID. Deduplicate the input invoice and pass it to BuErf. | BEL-07/08 and PEP-01. The Commission has also taken the view that the Commission should be able to take the necessary steps to ensure that the measures taken are compatible with the common market. If answer is missing, check status. Test net receipt and agreed T3 acceptance before release. UBL alone is not enough. |
| **AP-14 · Direct customers** | Create new records after AP-5. Register a new number, contacts, addresses and terms. | Before AP-6 check duplicates, blocks and invoice approval. ALT-01 to ALT-03 only for future shops with legacy imports. |

Import first without shipping and rehearsing bookings. Stop with differences clearance. Correct items already booked by way of comprehensible counter-entry. Existing customer accounts and receipts remain. Cancelling before release only discards the isolated import batch.

### Interface contract for AP-12

The basis is the [M-Con-API 0.2.8](https://github.com/WPreier/M-Con/blob/66e6e14/docs/API.md). M-Con has its own delivery queue. PPCShop is responsible for the order until the confirmed transfer and then follows the status. No competing automatic re-dispatch.

1. `POST /v1/messages` with approved sender, recipient, subject, text and optional HTML. Annexes with `filename`, `content_type` and `content_base64`. Check sizes, receivers and receipt revision before the row. Only references and hashes in the journal, content of shipping according to chapter 39.
2. HMAC v2 after the linked API with `X-MCon-Key`, `X-MCon-Timestamp`, `X-MCon-Nonce` and `X-MCon-Signature`. Per attempt, new nonce and signature. When repetitive identical body and same `Idempotency-Key`. New revision gets new keys. Contract test checks the exactly signed bytes against M-Con.
3. HTTP 202 with `received` means entrance. Bei `blocked` Create task. Reconcil HTTP 200 when retrieving the original request, stop at 409 and check conflict. `id`, `content_sha256` and where appropriate: `deduped` The Commission's proposal is not a good one. No shipping proof by HTTP success alone.
4. Signed Webhook v2 for `accepted`, `sent`, `blocked`, `dead` and `cancelled` Idepotent. In the case of gaps per `GET /v1/messages/{id}` - Check. Late notifications shall not reset the confirmed status. `sent` The transfer to the dispatch route is documented. MAIL_ZUGESTELLT only with separate proof of the recipient server. Without this service will remain unconfirmed.

## Dates and financial statements

M0 includes technology release and partner access. M1 requires the queue, verified receipt paths and a manual customer creation test. Before M2, H1, H2 and AP-12 to AP-18 must be completed completely, including partner acceptances. Guidance for Wolfgang's additional test at 16 scheduled hours per week: AP-10 eight hours, AP-11 eight, AP-12 six, AP-13 eight, AP-14 ten. 40 hours or two and a half weeks, unless already included in the buffer. The following shall be reported separately: The scenarios remain conditional in July and October 2027 from Chapter 54.

Automatic final run: imported direct customer → Invitation → Invoice purchase → Submission and mail → Peppol for matching receiver → Balance bank and BuErf → Correction. Repeat with termination after external acceptance. No double invoice, no double transmission, no double claim. Just report deviations. No manual protocol.

## CSV and dummy export for each import

[Purposes v1 in PPCShop](https://github.com/WPreier/PPCShop/tree/main/docs/vorlagen) include customers, addresses, articles, suppliers, price lists, inventory, inventory, open items, contracts and payments. Currently the existing price list parser checks its sample. The other files are specifications for import development.

Co-author OpenAI Codex. Wolfgang Preier decided on 21 December 2026 to launch PPCShop without legacy data. O-40 does not apply to this shop and is not a launch dependency. Future shops may opt into migration. ShopLab 0.8.25 creates direct customers manually with new numbers, contacts, addresses and terms. Test approval for invoice purchases requires a passkey.

Co-author OpenAI Codex. ShopLab 0.8.26 supports personal invitations after invoice approval. The administrator confirms the contact and revision with a passkey. The contact registers a discoverable passkey at the shop. Editing or locking the customer invalidates sessions and outstanding invitations.

Co-author OpenAI Codex. ShopLab 0.8.28 connects personal pricing, address selection, credit and external test stock to invoice test orders. A confirmation and the latest 50 orders are available per contact. Austrian addresses only, no invoicing, mail, payment or dispatch.

1. In the respective import dialog before uploading "Download Patterns" offer. Select profile and version. From the exact schema of the importer a file with header and synthetic line and only the head if desired. No real data. New interfaces and supplier profiles also require a pattern in real input format including XML and other standard formats.
2. Users read the pattern into their source program, assign field names and export data. CSV v1 uses UTF-8 with optional BOM when reading, semicolon, double quotes and double internal quotes. Identifiers as text, date YYYY-MM-DD, amounts in cents as sequence of digits, exceptions as EK in profile named. Never reinterpret empty fields silently to zero.
3. Preview without change. Save assignment per source and version. Check mandatory fields, type, double headings, unknown columns, duplicates and table formulas. Output error with line and field. Do not derive mandates, accesses or credit clearances from a pattern. Lock pattern identifiers and unchanged pattern file for real run.
4. Match released batch via source ID, version state and checksum. Load existing customers before dependent data. Inventory as a census for difference check, no second inventory book. No silent partial imports if repeated, cancelled or changed field list. Deduction per profile with samples in test operation, umlauts, leading zeros, embedded separator, mandatory field errors and double run. Missing pattern blocks release.

### Administration roadmap from 21 December 2026

Co-author OpenAI Codex. Estimates include review by a single developer. They are planning ranges, not delivery commitments. Wolfgang authorizes production use separately after each step. Chapter 17 dependencies and M1 and M2 release criteria still apply.

| Step | Scope | Acceptance evidence | Working days |
|---|---|---|---:|
| 1 · AP-11 | Transactional outbox, status view and manual release. Product drafts use a local test receiver. | JOB-01/02 with rollback, lost acknowledgement and competing workers. No duplicate effect. | 2–3 |
| 2 · AP-12 | M-Con confirmations, invoices, corrections and withdrawals. Bind recipients and attachments to document revisions. | Simulate failure, reconcile delivery and verify evidence. The SMTP heartbeat does not test M-Con. | 2–3 |
| 3 · Master data | Manufacturers, groups, products, variants, images, PDFs, suppliers, prices and margins. | Purchasing imports a price list, an operator checks margin and price, customers see approved items only. | 4–6 |
| 4 · AP-14 | Manual customer entry, terms, pricing and duplicate checks. | AP-5, then test approval before AP-6. | 3–5 |
| 5 · Stock | Inventory, reservations, back orders and expiry. | Two customers compete for the last item. Only one reservation succeeds. | 3–5 |
| 6 · Direct customers | Order, shipment, invoice, withdrawal, correction and open balances. | Approved accounts on invoice terms only. No public sign-up or online payment. | 5–8 |
| 7 · AP-13 | Peppol via ecosio for incoming and outgoing invoices. | Verify PEP-01 and BEL-07/08 in the test network, including rejection and recovery. | 3–5 |
| 8 · Role acceptance | Customer, prospect, supplier, warehouse, accounting and administrator. | Record browser steps, expected and actual results, journal references, recovery and open findings. | 5–7 |

Allow 27–42 working days for these steps excluding partner delays, credentials and business decisions. This is not a launch date. Build the dashboard as order, revenue and task data become available. Verify service status, certificate expiry and searchable activity and error logs before operational acceptance. Test all views in German and English, light and dark, on narrow and wide screens. O-24 remains deferred.

PPCShop 0.8.14 implements AP-11 for a local receiver. Real recipients still require their own adapters and reconciliation tests. [Operator guide](https://github.com/WPreier/PPCShop/blob/main/en/docs/ap11.md).
