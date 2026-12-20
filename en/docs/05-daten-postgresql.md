> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/05-daten-postgresql.md)

# 05 PostgreSQL

## Why PostgreSQL

For explanatory notes see 0.4 (archive). In short: Open source without borders, mature Rust drivers (O-12 originally planned asynchronously, built with synchronous `postgres` and own migration run, hybrid operation decided on 17.12.2026, see [55](55-technik-phase-1.md);Queries are tested in tests against the real scheme), built-in recovery at any time, proven journal protection over rights and triggers. The integrity of the journal is additional **independent of the database product** Testable ([06](06-journal.md)).

## Version and operation

- Current main version from the official package sources (PGDG), to start **PostgreSQL 18**. Main version change once a year after testing for staging; the rights and function blocks from [06](06-journal.md) (previously tested for 16) are tested every time.
- Connect only from the app VM. **TLS 1.3 with X25519MLKEM768** (OpenSSL 3.5; in PostgreSQL 18 on the parameter `ssl_groups`, z. B. `X25519MLKEM768:X25519`, review of the negotiated procedure in module week 1), server certificate of Let's Encrypt for an internal name under its own domain (DNS-01). Registration with `scram-sha-256`, password per service as systemd-Credential. No VPN, no own PKI.
- Backup: continuous WAL archiving (e.g. pgBackRest), full daily security, quarterly recovery test with `ppc-verify`. The data center provides storage and redundancy ([16]](16-betrieb.md)).
- Extensions: from the core `pgcrypto`, `pg_stat_statements`, `pg_trgm`In addition, `vector` (pgvector, PGDG package) for AI search.

## Schematics and rolls

![Scemas and rolls](../../diagramme/05_datenmodell.png)

| Scheme | Contents | Writing rights |
|---|---|---|
| `katalog` | products, characteristics, categories, article groups, mandatory information, media references, **Packages and Parts Lists**, **Compatibility rules**, assignment to dealer items | ppc_core |
| `einkauf` | Suppliers, feeds, runs, staging, offers, supplier orders, **Delivery Time History**, **Complaints with the supplier** | ppc_core, ppc_feed |
| `markt` | **Market prices** (Source, article, price, shipping, time, URL), Crawl runs | ppc_crawl |
| `preis` | rules, customer conditions, **Payment method discounts per article, group and customer**, **Scale prices from 11 pieces**, proposals, current price (inferred) | ppc_core |
| `kunde` | personal data, accounts, **Companies and company users with roles**, passkeys, MFA, addresses, UID exams, **Proof of residence (OSS)**, **SEPA mandates**, **Lock**, consents | ppc_core |
| `marketing` | **Newsletter and alarm registrations with opt-in detection**, dispatch log, **Vouchers and promotional codes**, **Evaluation** ([35](35-verkauf-firmenfunktionen.md)) | ppc_core |
| `lager` | **Stores, storage locations, external storage locations (distributors), stock per location, reservations, relocations** | ppc_core, ppc_feed |
| `liste` | **Lists of items and orders** with virtual number `<Kundennummer>-L-<n>`, **Budget** The number of employees is the same as the number of employees. Company and month | ppc_core |
| `ki` | Embeddings (**pgvector**), index stands, test set results; no customer data ([34]](34-ki-lokal.md)) | ppc_ki |
| `auftrag` | orders, positions, offers, payments, **Reminders**, returns, tours, packages, shipments, **Certificates of surrender** | ppc_core |
| `vertrag` | **Subscription, hosting and colocation contracts**, positions, maturities, billing plan, usage values, performance restrictions ([19]](19-abos-hosting.md)) | ppc_core |
| `anlage` | **Hosting hardware from PPC and customer colocation devices** (serial number, access, location, contract) | ppc_core |
| `steuer` | **Rates per country with validity**, performance-location rules, OSS threshold | ppc_core |
| `ticket` | Link Customer, Order, Device | ppc_core |
| `aufgabe` | **Open points for admin decisions** with type, reference, deadline, priority, ticket, status (new 1.0.18, [48](48-admin-aufgaben-lager-lieferanten.md)) | ppc_core |
| `beleg` | documents with hash and archive keys, number circles, **Template versions** | ppc_core |
| ~~`postausgang`~~ | (O-79): Journal of `journal.buchen()`, ppc_core only EXECUTE | – |
| `journal` | Events, seals, exports, admin actions | **only ppc_ledger** (INSERT) |
| `sicht` | The following are the main elements of the guarantee: **Equipment file per customer**, **Turnover per country (OSS)** (materialized, re-buildable) | ppc_core |

Rolls:
- **`ppc_core`, `ppc_feed`, `ppc_crawl`, `ppc_ledger`:** Each service has its own login role with the necessary rights.
- **`ppc_verify`:** Just read.
- **`ppc_migrate`:** Owners of the schemes, locked in everyday life (`NOLOGIN`). Each migration unlocks the role temporarily and is written as ADMIN_ACTION in the journal.

**Document numbers:** Invoice numbers come from a counter table with `SELECT … FOR UPDATE`, in the same transaction as the event request.

**Full text search and filter:** `tsvector` with German configuration on titles, manufacturers and features. Filters on characteristics (`jsonb` with GIN index). Results renders ppc-edge server side. The search will be expanded greatly later, the schema has feature definitions per category.

## Short-lived data (excluding redis)

**Decided 7.12.2026 (O-80): to start without Redis.** Everything that was in Redis earlier is in PostgreSQL in the scheme `kurz` ([41](41-architektur-sicherheit-pruefung.md)). Idempotence is permanently considered as a UNIQUE condition in PostgreSQL ([40]](40-ausfallmodell-integritaet.md)), not in a cache. Redis or Valkey only get to it when measurements require it, and then only as cache, never as a source of truth.

**Extensions (1.0.5):** `pg_trgm` (Full text, chap. 34) and `vector` (pgvector, RAG) are shown in the first migration in the diagram `suche` The role of the owner is the `ppc_migration`, ppc-core and ppc-ki only have read rights on `suche`, ppc-ki additionally write the table of embeddings.

| Table `kurz` | Contents | Lifetime | Art |
|---|---|---|---|
| `sitzung` | Session (customer, role, CSRF tokens) | End after passing signal + 2 min or 1 h without life signs, max. 12 h (O-98, [47](47-ablaeufe-rueckfaelle.md) A-03) | `UNLOGGED` (lost when switching to the standby node; customers re-register) |
| `warenkorb` | Shopping Cart of the session, also uploaded by CSV; MCP and mail drafts are as order list "Design" in the schema `liste` | will be deleted with the session (1.0.16) | normal (replicated) |
| Price cache | per process in ppc-core according to O-80, no table | Invalidation via LISTEN/NOTIFY and version check before purchase, empty in case of connection loss | Newly buildable |
| `altcha` | used ALTCHA tasks (jointly for tannbru and ppc-edge) | until expiry | `UNLOGGED` |
| `uebergabecode` | Single code of the signing page for the recipient | 10 minutes, unique (ETI-07) | normal |
| `sperre` | Lock against parallel runs (additional advisory locks) | Duration | normal |

Rate limits per IP and per route makes sedat ([28](28-eingang-sedat-cluster.md); Rate limits per account (registration, order limit) counts ppc-core in PostgreSQL. A cleanup runs out of expired lines every minute.

Co-author: OpenAI Codex
