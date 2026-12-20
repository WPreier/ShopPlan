> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/02-architektur.md)

# 02 Architecture

![System architecture](../../diagramme/01_systemarchitektur.png)

## Principles

1. **Static, which can be static.** Catalogue, content and right pages as well as media supplies seda behind sedat.
2. **sedat is the only public entrance** (O-60). All names run over sedat, which distributes by name and path on upstream pools; the services do not have ports accessible from the Internet. `sedat-kern` is a versioned common Crate from the sedat repository for internal TLS connections ([28]](28-eingang-sedat-cluster.md), [41](41-architektur-sicherheit-pruefung.md)).
3. **Core services are never public.** They are only accessible from the internal network.
4. **No own PKI.** Servers are identified with Let's Encrypt certificates, people with passkeys, services with private secrets (HMAC signed requests).
5. **Everything is open source.** Security is based on secrets and keys, not hidden code.

## Components

| Component | Task | Technology | Status |
|---|---|---|---|
| sedat | **Single public entrance** for all names: TLS 1.3 with X25519MLKEM768, h2/h3, ACME DNS-01 with ARI, limits and net filters per route, upstream pools with health check and repeat, attack barriers | Rust | available **0.2.10** (tested 8.12.2026, [28](28-eingang-sedat-cluster.md)) |
| seda | static sides and media from memory | Rust | available 0.2.4., **unchanged** ([03](03-webseiten-seda.md)) |
| `sedat-kern` | **versioned common Crate from the sedat repository** (no local clone, correction 1.0.5): TLS with aws-lc-rs, ACME DNS-01, limits, lock, audit log, Prometheus | Rust-Crate in the PPCShop-Workspace | new (taken from sedat) |
| `ppc-edge` | a program with modules: account, shopping cart, checkout, search, prices/storage, revocation, return, alarms, newsletter, delivery, sign page for recipients | Rust, per module of own lister possible | new |
| `ppc-payhook` | ==References== Notifications of payment service providers; own process, sufficient `ppc-pay` continue | Rust | new |
| `ppc-pay` | **Payment API**: only interface from ppc-core to online payments; talks about Unix socket and JSON with one plugin per payment service provider ([08]](08-zahlung.md)) | Rust | new, specification 7.12.226 |
| Payment plugins | `pay-stripe` for corporate credit cards (phase 2) and card, klarna and PayPal (phase 3); no mPAY24 (O-108), `pay-sim` for tests. Per process own permissions. |
| `ppc-mcp` | public MCP server, anonymous; own process | Rust | new |
| `ppc-pubd` | accepts signed page generations, switches over, triggers seda reload | Rust | new |
| Tannbru | Contact form with ALTCHA, handover to M-Con | Go | available (successor of ppc-contact) |
| M-Con | Mail cue, shipping, .eml archive | Go | available 0.5.5.; no change necessary |
| `ppc-core` | Catalogue, price, parcels, customer, order, contract/abo, receipt, payment, reminder, delivery, return, tax/OSS; admin API, delivery API | Rust | new |
| `ppc-admin-mcp` | MCP access to administration (for the admin app and AI tools in the office) | Rust, part of ppc-core or own process | new |
| `ppc-ledger` | Owner of the journal (Role) `ppc_ledger`Function `journal.buchen()`), Seal, WORM-Storage, Merkle-trees (O-79) | Rust | new |
| `ppc-signer` | Signing service: Ed25519 and ML-DSA-65 for seals, manifestos, BuErf packages, releases | Rust, own VM | new |
| `ppc-verify` | independent examination of journal, seals, documents, views; publicly usable | Rust, separate code | new |
| `ppc-feed-*` | The company is a member of the company. Format | Rust, systemd-Timer | new |
| `ppc-crawl` | Market prices of suppliers, portals, competitors | Rust, systemd-Timer | new |
| Customer app iOS / Android | native surfaces (SwiftUI, Jetpack Comose) over `ppc-app-kern` (Rust, UniFFI); only for `konto.ppcshop.online` (API and/or MCP), thus replaceable ([25]](25-kunden-app.md)) | Swift, Kotlin, Rust | **Later** (Default 7.12.226); Technology decided 6.12.2026 (O-50) |
| `ppc-sitegen` | Catalogue pages, feeds for price comparison, sitemap, signed manifest | Rust | new |
| `ppc-docgen` | PDF/A-3b from templates (invoice, credit, delivery note, confirmation) with **E-bill embedded** (Factur-X/CII and ebInterface 6.1), plus Peppol UBL | Rust, Type as Library | new |
| `ppc-peppol` | Adapter to ecosio: send e-invoices, collect status and receipt invoices ([12](12-buchfuehrung-bmd.md)) | Rust, part of ppc-core | new |
| `ppc-route` | Route service with Valhalla and OSM data Central Europe, only internally, via the interface `RoutePlanner` Exchangeable ([28]](28-eingang-sedat-cluster.md)) | Valhalla (C++), adapter in Rust | new |
| `ppc-probe` | active samples, public status page `status.ppcshop.online` with green/orange/red ([33]](33-ueberwachung-statusseite.md)) | Rust | new |
| `ppc-ki` | only place to visit local AI (ollama): Search with RAG, accompanying texts for offers and releases, read mail orders, mail templates, accessory suggestions ([34]](34-ki-lokal.md)) | Rust; ollama on its own KI-VM with GPU | new |
| `ppc-spiegel` | local backup of all stocks on Wolfgang's PC, independent of GitHub ([30]](30-lokale-sicherung.md)) | PowerShell | new |
| `ppc-bank` | Bank files: chamt.053/054 read in, pain.008 and pain.001 generate; until 2027 file exchange via George, then EBICS (O-14, O-87): kamt.053/054 pick up, pain.008 (last copy) and pain.001 (refunds) submit | Rust | new |
| `ppc-buerf` | BuErf package per month | Rust | new |
| `ppc-stats` | Statistics from logs, without cookies | Rust | new |
| BuErf Bridge | Acceptance and verification of packages next to the BMD server | Rust, own repository **`PPCBuErf`** (launched 6.12.2026, O-26) | Optional |
| PostgreSQL | System of Record | Linux | new |
| Redis | **No takeoff (decided O-80)**; meetings, baskets, tokens in PostgreSQL | Linux | later if necessary |
| PPC Admin | Administration | Windows, WPF, .NET 10 | new |
| Page | Delivery ID with passkey, tours, scan, handover, password safe (passkey-PRF), time recording with GPS, location every 5 minutes with open page ([09]](09-lieferung.md)) | Browser, part of ppc-edge | new, specification 7.12.226 |
| Ticket system | Tickets | existing external product | general ticket interface in both directions with HMAC ([11](11-support-nachverfolgung.md)) |
| `ppc-testclient`, `ppc-test-mcp` | automatic and AI-based tests | Rust | new |

## Addresses

The domain of the shop is **`ppcshop.online`** (Decision 8.12.2026, O-29):

| Address | Service | Contents |
|---|---|---|
| `www.ppcshop.online` | sedat → seda pages | Catalogue, content and right pages, files of the delivery page |
| `medien.ppcshop.online` | sedat → seda media | Pictures, 3D models, data sheets |
| `konto.ppcshop.online` | sedat → ppc-edge | all dynamic pages and APIs (account, shopping cart, checkout, search, revocation, return, alarms, delivery API, signing page) |
| `pay.ppcshop.online` | sedat → ppc-payhook | Webhooks of payment providers |
| `mcp.ppcshop.online` | sedat → ppc-mcp | MCP (Streamable HTTP) |
| `kontakt.ppcshop.online` | sedat → tannbru | Contact form, ALTCHA |
| `admin.ppcshop.online` | sedat (network filter: office network only) → ppc-core Admin API and Admin-MCP | only from the local office network; remote access only via the office VPN to the office network (O-30) |
| `status.ppcshop.online` | sedat → seda on the external status VM | Public status page ([33](33-ueberwachung-statusseite.md)) |

All addresses belong to the same domain and are thus "same-site": The session cookie with `SameSite=Strict` works, forms on `www` Send to `konto`. Each address has its own Let's Encrypt certificate about DNS-01.

## Network zones

| Zone | Computers | Services | Available from |
|---|---|---|---|
| Border | Edge-VM | sedat, seda, ppc-pubd, ppc-edge, ppc-payhook, ppc-mcp, tannbru | Internet only to 443 (TCP and UDP for HTTP/3), and only to sedat |
| Core | App-VM | ppc-core, ppc-admin-mcp, ppc-ledger, ppc-verify, imports, crawlers, ppc-sitegen, ppc-docgen, ppc-bank, ppc-buerf, ppc-stats, M-Con | Edge-VM and office via TLS |
| Signature | Signing VM | ppc-signer | App-VM only |
| Routing | Routing VM | Valhalla (`ppc-route`) | App-VM only |
| KI | AI-VM with GPU | ollama, model, embeddings | only `ppc-ki` on the App-VM |
| External | small VM from another supplier in the EU | ppc sample, status page | Internet on 443 |
| Data | Data VM D1 and VM D2 standby (other room, O-81) | PostgreSQL | App-VM only |
| Archive | WORLD object storage | Documents, Seals, Manifestos | App-VM |
| Office | Pilgrim's Village | Admin PCs, AI runtime, delivery devices (on the Internet) | – |

Data center, cluster, network and backup are responsible for PPC itself (Proxmox clusters with Ceph, multiple backup, Starlink as management relapse, triple backup locally and removed). The shop still has the default model from [40](40-ausfallmodell-integritaet.md): Failures of single nodes, a room (D1) or the entire data center are described and practiced.

Edge-VM has neither database access nor core services secrets except for its own HMAC keys to ppc-core.

## Decisions

| Nr. | Decision | Reasons |
|---|---|---|
| ADR-01 | Self-building instead of shop software, open source | no dependence; the service is sold |
| ADR-02 | Static pages about sedat and seda | smallest attack surface, fast, cheap |
| ADR-03 | APIs and MCP as own services **behind sedat** as the only entrance (O-60, replaces the previous own TLS entrance per service) | Default; one entrance with limits, network filters and locks per route; services without public ports |
| ADR-04 | `ppc-edge` as a program with modules; `ppc-payhook` and `ppc-mcp` Separated | less operating effort for one person; webhooks and MCP have other attack areas |
| ADR-05 | ppc-core as modular monolith; ppc-ledger, ppc-signer and ppc-verify separated | Simple operation, separate rights to the journal and keys |
| ADR-06 | PostgreSQL as the only database | Open source, best Rust support, PITR |
| ADR-07 | Journal about protected database function in the same transaction (O-79, replaces postal exit), rights separation, hash chain, hybrid seals, WORM copy and public seals | Indefinitely verifiable ([06](06-journal.md)) |
| ADR-08 | No redis to start; if necessary later, only as cache, never source of truth (O-80) | Default; Valkey equivalent |
| ADR-09 | Import modules and Crawler as Rust binaries with systemd timers | No python/PHP, individually interchangeable |
| ADR-10 | Admin as WPF app (.NET 10), strictly separated by admin API and admin MCP | Windows Hello and Passkeys; later merge with CurdCMS remains possible |
| ADR-11 | Service as **simple website in the browser** (Default 7.12.226; the native delivery roll from O-53 is cancelled) | Mobile apps later; location only when page is open, password safe via passkey PRF |
| ADR-12 | All mails via M-Con; text creates ppc-core | M-Con remains unchanged and reusable |
| ADR-13 | Anbieter nach [53](53-vertriebsphasen.md), SEPA through the bank, EPC-QR | Separate distribution phases |
| ADR-14 | Hybrid cryptography in key exchange and seals | 7 years verifiable, protection against later decryption |
| ADR-15 | No own PKI | Default; less operation, Let's Encrypt and Passkeys cover everything |
| ADR-16 | Test clock and test double as part of the architecture | Deadlines and partners are not verifiable otherwise |
| ADR-17 | Layout contract instead of common template files; askama in the shop; liquid as later common template language for Rust and .NET | Testing during construction; way to merge with CurdCMS open |
| ADR-18 | Invoices about Typest templates, e-invoice ebInterface 6.1 | graphically designable, PDF/A, Austrian standard |
| ADR-19 | Tickets in the external ticket system | existing product; no second ticket management |
| ADR-21 | Native customer app for iPhone and Android without any business logic and local business data, **Moved to later** (7.12.2026) | Default; server remains the only truth |
| ADR-22 | seda remains unchanged (0.2.4); missing functions are solved or accepted outside seda | Default |
| ADR-23 | All processes are stateless, work on queues in PostgreSQL, individual services with ladder selection via advisory locks; 1 to m inputs, 1 to n data storage ([27](27-skalierung-nm.md)) | Default; horizontally expandable without additional systems |
| ADR-24 | Total test in own repository, only by public means, before each rollout ([26](26-gesamttest.md)) | Default |
| ADR-25 | Public transparency and CRA-side without registration, contents are free of public service; legal texts only as a reference ([29](29-transparenz-cra.md)) | Default |
| ADR-26 | No part of the system is attached to GitHub alone; complete mirror on Wolfgang's PC ([30]](30-lokale-sicherung.md)) | Default |
| ADR-27 | Each external interface has a simulator; smoke test of all functions after each change ([31](31-schnittstellentests-risiko.md)) | Default |
| ADR-28 | Route service as own internal service, not in sedat ([28](28-eingang-sedat-cluster.md)) | smallest attack surface at the entrance, interchangeable |
| ADR-29 | Public status page outside of your own data center ([33](33-ueberwachung-statusseite.md)) | must go just when the shop fails |
| ADR-30 | Cryptography: first always the strongest (hybrid PQC), classical relapse only where a remote site cannot yet, every relapse is counted ([14]](14-sicherheit-pqc.md)) | Default O-13 |
| ADR-31 | Local AI (ollama) without customer data to third parties; AI does not charge prices and does not act itself ([34]](34-ki-lokal.md)) | Default; Data protection, traceability |
| ADR-32 | Processes as state models in the code, from this sequence view, documentation and tests ([35](35-verkauf-firmenfunktionen.md)) | Standard SV-19 |
| ADR-33 | Payment divided into two: payment API in Rust, plugins per provider in any language via a versioned local protocol ([08](08-zahlung.md)) | Stripe according to O-108, change of provider without change at the core |
| ADR-34 | Release cycle by error class; each update with relapse to the previous version (expand/contract, forward-friendly journal) ([36]](36-release-zyklus-rueckfall.md)) | Default 7.12.226 |
| ADR-35 | Delivery and QR pages only in the browser, no mobile app to start ([09](09-lieferung.md)) | Default 7.12.226 |
| ADR-36 | **Decided 17.12.2026, Wolfgang Preier.** Asynchronous front pages and visitor accesses, synchronous core for booking, journal and receipts. Fixed pool, limited queue and hard time limits for database and services. Migration only via ppc-db. | AP-10, measurement criteria in [56](56-konsistenz.md) |
| ADR-20 | Dismissed: Shopware, Odoo, WooCommerce, Shopify, nopCommerce, MS SQL Server, any kind of VPN in the shop (the office VPN for admin remote access is not part of the shop, O-30), own PKI, offline delivery page, CurdCMS integration, guest order, CSV order by mail (CSV upload to your shopping cart is allowed, O-84), route business, marketplaces, rent and leasing | See versions 0.2 to 0.4.1 and review |

## Programming languages

| Sector | Language |
|---|---|
| all server services, imports, crawlers, test programs, test client | Rust |
| M-Con, tannbru (existing) | Go |
| Admin app | C# (.NET 10) |
| Shop pages, delivery page, browser tests | HTML, CSS, JavaScript without framework |
| Operation, delivery | Shell, PowerShell |
| Templates | askama (pages, mails), typest (stocking) |

Not used: Python, PHP.

## Interfaces to the outside

| Partners | Weg | Transposition |
|---|---|---|
| Distributors | HTTPS, SFTP, REST, EDIFACT | ppc-feed-* |
| Price portals, competitors | HTTPS (public sites, official interfaces preferred) | ppc-crawl ([07](07-import-preis.md)) |
| Price comparison (Geizhals, idealo, Google Merchant) | Feed files | ppc-sitegen |
| Stripe | REST API, Webhook | Plugin `pay-stripe`, ppc-pay, ppc-payhook |
| Stripe with card (from phase 2), Klarna and PayPal (phase 3) | REST, Webhooks, Status query | Plugin `pay-stripe`, ppc-pay, ppc-payhook |
| Bank (Sparkasse, later more) | EBICS 3.0: chamt.053/054, pain.001, pain.008 | ppc-bank |
| FinancialOnline / VIES | Web service / REST | UID Level 2, OSS reporting |
| Package Service AT | REST | Label, tracking (O-15) |
| Label printers | DYMO LabelWriter 5XL at LAN in Pilgrimsdorf, Windows driver | Admin app ([09](09-lieferung.md)) |
| Tax consultancy / BMD | BuErf package | ppc-buerf |
| Ticket system | REST (Stub) | ppc-core ([11](11-support-nachverfolgung.md)) |
| E-bill | PDF/A-3 with embedded XML via mail; Peppol via **ecosio** (API); E-bill.gv.at via Peppol | ppc-docgen, ppc-peppol |
| Route service | Internally, Valhalla | ppc route |
| Push | APNs, FCM | ppc-edge |
| WhatsApp | WhatsApp Business Platform (account confirmation, later AI agent) | ppc-core (O-69) |
| Mail Server | SMTP | M-Con |
| WORLD memory | S3 API with Object Lock | ppc-core, ppc-ledger |
| Let's Encrypt | ACME DNS-01 | sedat, sedat core |
| Time | NTS | chrony |

Co-author: OpenAI Codex
