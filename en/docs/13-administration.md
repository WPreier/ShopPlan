> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/13-administration.md)

# 13 Administration (Windows app)

## Decision of 20.12.2026 · Co-author OpenAI Codex

Access management is restricted to the local server console. This decision supersedes the earlier level 3 and 4 web approvals for accounts and passkeys. The browser may bind a passkey only with a single-use code issued by the console. The CLI rejects SSH sessions. Three consecutive failed sign-ins trigger a ten-minute lock. The tenth lock requires manual intervention and queues an email and a helpdesk ticket. See the [operator guide](https://github.com/WPreier/PPCShop/blob/main/en/docs/console.md). The old access management workflow below is historical. Other business approvals remain separate.

## Structure

The admin app is a Windows application in WPF, C#, .NET 10 LTS, MVVM. She's **strictly separated from the core**: She speaks **only** with the admin API and the admin MCP from ppc-core. There are no database access data and no business logic on the workstation, only representation and input.

This separation keeps two paths open:
- AI tools in the office can use the same functions via the Admin-MCP.
- Admin app and CurdCMS can later grow together to form a product without changing the core. The template language will then be liquid ([03](03-webseiten-seda.md)).

| Sector | Functions |
|---|---|
| **Open points** (Home page, since 1.0.18) | everything an admin has to decide: open orders and releases, price approvals, minimum stocks below, supplier problems, payments, deadlines, obligations; per point deadline, priority, buttons for decision and link to the ticket in the IT ticket system ([48](48-admin-aufgaben-lager-lieferanten.md)) |
| Catalogue | Products, characteristics, categories, article groups, images, 3D models, mandatory information, compatibility features, assignment to dealer items, re-create pages, review "publicable" |
| Packages | Package Editor: Parts list of products and services, Choices, Automatic price, Compatibility check, Preview |
| Procurement | **Suppliers with category** (preferably, only if necessary, avoid; different from each article), **Storage rules per item and stock** (minimum stock or "externally sufficient"), reorder suggestions, feeds, running protocols, supplier orders with order attempts, receipt of goods with serial numbers and label printing on the DYMO LabelWriter 5XL on the LAN ([09](09-lieferung.md)), complaints with the supplier |
| Prices | rules, suggestions, customer conditions, **Payment method discounts per item, group, customer**Actions, **Market prices with a course** |
| Customers | Accounts, companies and company users, clearance for invoice purchase, credit limit, UID checks, SEPA mandates, blocking, direct customers, GDPR requests |
| Contracts | Orders, offers, invoices, open items, discount, **Reminds**, Payment reconciliation (camt, stripe), Rebooking |
| Contracts | subscriptions, hosting, colocation: create, change, renew, cancel, lock; billing run; hosting hardware and colocation devices |
| Delivery | Planning and releasing tours, blocking delivery accounts and passkeys, packages, delivery failures |
| Returns | Cancellations, collection, data deletion, disposal, credits, balances, remittances |
| Support | List of linked tickets in the ticket system, registration of revocations and warranty cases from tickets |
| Marketing | Write and send newsletters (only to confirmed recipients), alerts, feeds |
| Support | Archive, templates with preview and release, paper exceptions |
| Journal | read only: events per unit, charge, process, contract; result of ppc-verify; seal; cancellation as own action |
| Accounting | Monthly closure, BuErf package, OSS records, inventory, status of the bridge |
| Statistics | Visits, search terms, turnover, yield per unit ([21](21-marketing.md)) |
| Operation | Service status, feed and Crawler alarms, seal, certificate sequences, seda memory |

## Security

1. Connection to `admin.ppcshop.online` over TLS 1.3 with X25519MLKEM768. Accessible **only from the local office network** (O-30, 8.12.2026). From the outside, only via the office VPN directly into the office network; that is the office infrastructure, not the shop. External accesses run via an Internet transport network without connection to the admin network. No certificates of their own.
2. Registration with **Passkey** (Windows Hello or FIDO2 key) via the WebAuthn interface of Windows.
3. **Decides 7.12.2026 (O-82, Wolfgang Preier):** The following shall apply: **four admin levels** from [41](41-architektur-sicherheit-pruefung.md)Section 4. Level 1 (read) and Level 2 (ordinary changes, audit and ADMIN_ACTION in the journal) without re-confirmation; Level 3 (price release, cancellation, invoice, refund up to €1,000) with re-passkey confirmation or release session up to 15 min; Level 4 (bank connection, payout accounts, refund over €1,000, key, admin access, mass deletion) with server-bound transaction confirmation, second device control, non-synchronizable hardware key and 24 h waiting time. The former rule "any changing action with passkey confirmed" is omitted.
4. Critical actions require a justification and, once there are several persons, a second person:
   - Price release outside the protection rule
   - Cancellation
   - Retransfer of funds
   - Order release above the order limit
   - Release for invoice purchase, credit limit
   - Locking and unlocking
   - Release of a document
5. Roles for later employees: administration, delivery, accounting (read only), technology.
6. Distribution as MSIX package, signed with a **OV Code Signing Certificate from DigiCert or GlobalSign** (Decision 6.12.2026, O-41). The key is based on the rules of the CA/Browser Forum on a hardware token or in the cloud HSM of the provider (DigiCert KeyLocker or. GlobalSign Cloud signature), never as a file. The duration is limited (maximum about 15 months), hence annual change in the operations manual. The release is signed on the build machine during the release construction; additionally ppc-signer signs the release manifest. Build by PowerShell. This is no contradiction to "no own PKI: The certificate comes from a public body.

## State of implementation (1.0.30, PPCShop 0.7.0)

Built in the repository PPCShop as Crate `ppc-admin` (Migration 0010, document `docs/admin-api.md`): Passkey registration with own WebAuthn check on AWS-LC, the four admin levels, sessions, steps of level 4 with second device and 24 h waiting time, access only from the office network, machine access only reading.

**Confirmed by Wolfgang Preier on 16.12.2026 (interpretations A-ADM-01 to A-ADM-07):**

1. A-ADM-01: First access via the server console (`ppc-admin einrichten`, confirmation `server_konsole`), only as long as no valid passkey exists.
2. A-ADM-02: own WebAuthn test instead `webauthn-rs`The key is called the "Flag BE" = 0, but it is not yet checked against FIDO MDS3.
3. A-ADM-03: Deadlines: Meeting maximum 12 hours, Challenge 5 min, individual confirmation 5 min, confirm process within 1 h and then executable for 7 days, setup code 24 h, lock after 5 attempts to fail in 15 min.
4. A-ADM-04: Lock account and revoke passkey are level 3, unlock is level 4.
5. A-ADM-05: Confirm any Level 4 account with hardware key, including the one that creates, as long as there is only one person (point 4 above).
6. A-ADM-06: TLS 1.3 with X25519MLKEM768 `ppc-admin` is not yet built; the service listens to the server via HTTP `127.0.0.1:8095`. Before level 0 necessary.
7. A-ADM-07: The mail to the second address at level 4 is only sent as `admin.mitteilung` until there is mail delivery.

Open: TLS before the service, MDS3 check, partition endpoints (AP-6), admin MCP, the Windows app itself.

## Admin-MCP

The Admin MCP offers the same functions as the Admin API as MCP tools, with the same login and confirmation per admin level ([41](41-architektur-sicherheit-pruefung.md), O-82). Reading tools (reports, search, status) may use AI assistants in the office without confirmation, never changing without passkey.

## Tests

The admin app is tested via FlaUI. The same processes are in `ppc-test-mcp` as tool `admin_aktion` available (with test passkey on staging).
