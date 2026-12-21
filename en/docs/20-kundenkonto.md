> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/20-kundenkonto.md)

# 20 Customer account, companies and customer file

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-01 to A-03).

## Account types

| Art | Feature | Rules |
|---|---|---|
| Private | No UID | Consumer rules ([01](01-anforderungen.md)) |
| Company | UID audited (level 2) or released by PPC as a company (e.g. B. Without UID: Small business owner, association) | Business rules; net prices first; purchase of invoices after release |
| Direct | Selected by PPC, closed access from phase 1 | Personal invitation and confirmed account for web purchase, alternatively PPC capture without web account. Just a bill. History remains with later company assignment. |

Phase 1 only by personal release, from phase 2 company registration and registration, from phase 3 public private customer registration including running customership. See [53].](53-vertriebsphasen.md). Differences arise only from the rules in the background.

**Order only with confirmed account (SV-01, 6.12.2026):** Private by admin, WhatsApp or AI call; company by admin, WhatsApp or UID. The paths are displayed exactly as follows ([35](35-verkauf-firmenfunktionen.md)).

## Company accounts with multiple users

| Role | May |
|---|---|
| Holder | everything, managing users, payment methods, mandates, permissions; has the right to release itself |
| Admin (customer admin) | Manage users and budgets, delivery addresses; **may release orders, equal to the decision maker** (8.12.2026); no payment methods and no mandates |
| Orderer | Shopping cart, order up to a limit; over release necessary |
| Decision-makers | not a role of its own, but the characteristic **Right of release** to an account (any role other than reader); deposited with the customer and visible to all users of the company on the "Shares" page |
| Accounting | Invoices, supporting documents, open positions, view mandates |
| Readers | Look at everything, don't change anything |

Other company functions:
- several delivery addresses (sites) and billing addresses
- Order number of the customer (PO) and cost office per order, printed on the invoice
- Frame conditions and payment method discounts per company
- Reordering of previous orders and packages
- **Lists of items and orders** with own number `<Kundennummer>-L-<n>` (SV-04)
- **Budget** (0, per employee and month, per company and month) with approval by decision-makers, customer admin or PPC admin (equivalent, SV-05, [35](35-verkauf-firmenfunktionen.md))
- Packing stations as delivery address for parcel shipping (SV-23)
- later: signed MCP ordering interface (O-31)

## Notification

Passkey preferred, alternatively password with TOTP ([04](04-dienste-api-mcp.md)). Each user has his own login data; there are no shared accounts.

## Customer file

Each account can understand everything as long as it exists; documents up to the end of its legal period. **Lifetime** only if the customer chooses the "life-long client file" (correction 1.0.5, [39](39-datenklassen-loeschung.md)):

| Sector | Contents |
|---|---|
| Activities | Logins, changes to account, addresses, users, mandates, consents (who, when, what) |
| Orders | all orders with timeline, positions, prices, discounts |
| Support | Invoices, e-invoices, credits, delivery notes, proof of delivery, reminders, deletion protocols as download |
| Contracts | subscriptions, hosting, colocation with term, notice period, invoices; cancel with one click |
| Equipment | each purchased device and each colocation device with: **Serial number**, date of purchase, supplier (internal), **Article 3**, manufacturer's guarantee, **Update period**, associated tickets and complaints; reminder before the end of the warranty; **Foreign equipment and existing installations** with date of purchase, source (dealer, receipt) and **Maintenance contracts** (provider, performance, duration); additional source support for the installation directory; reorder codes ([37](37-servicedienste-ideen.md)) |
| **My delivery rule** | per delivery address Zip code, travel time to Pilgrim's Village, applicable delivery relays or own delivery rules, costs at 100, 200 and 500 € of goods value; mail with each change ([09](09-lieferung.md)) |
| Reports | Quarterly reports "IT-Security and Update Report" (Abo System Directory) with Seal and Test Link |
| Tickets | List of tickets from the ticket system with status and link |
| Payments | open items, customer balances with movements, mandates, deposited account for remittances, order limit |
| Alerts and newsletters | Active alarms and logins, lock or delete at any time without a request ([21](21-marketing.md)) |
| Data protection | Information as download, deletion request |

The device file is created from the journal (unit, serial number, sale, handover, return) and is a newly buildable view.

## Storage

**Decided 7.12.2026 (O-78, Wolfgang Preier):** The only rules applicable are the data classes and the ten rules of [39](39-datenklassen-loeschung.md). For the customer account, this means:

- The file shows everything as long as the account is in place; documents up to the end of their legal period (7 years, OSS 10 years). Life only if the customer chooses "Lifelong customer records".
- **Delete application** (in the account with passkey or in writing): open orders, contracts, open items and balances are displayed and completed beforehand (credit is transferred back). Account, user, passkeys, addresses, lists, system directory, alarms, delivery rules and bank details (class B) and short-lived data (class C) are deleted immediately. The documents and journal (class A) are: **locked**; the assignment `customer_ref` → Customer remains blocked until the end of the longest period. The customer receives a confirmation with the list of what is deleted and what is blocked by when.
- **Inactive accounts:** after 3 years without registration, order and contract an e-mail, after 60 days as an deletion request; except for acceptance contract.
- Ein **Delete Register** prevents a recovery from a backup from returning a deleted account.

Co-author: OpenAI Codex

## Direct customers · AP-14

Co-author OpenAI Codex. Wolfgang Preier decided on 21 December 2026 to launch PPCShop without legacy data. O-40 does not apply to this shop and is not a launch dependency. Future shops may opt into migration. ShopLab 0.8.25 creates direct customers manually with new numbers, contacts, addresses and terms. Test approval for invoice purchases requires a passkey.

Co-author OpenAI Codex. ShopLab 0.8.26 supports personal invitations after invoice approval. The administrator confirms the contact and revision with a passkey. The contact registers a discoverable passkey at the shop. Editing or locking the customer invalidates sessions and outstanding invitations.

Co-author OpenAI Codex. ShopLab 0.8.28 connects personal pricing, address selection, credit and external test stock to invoice test orders. A confirmation and the latest 50 orders are available per contact. Austrian addresses only, no invoicing, mail, payment or dispatch.

For future shops with a migration only, O-40 must be clarified before the first real data run. The data base and the person responsible for the data are recorded in accordance with Chapter 55, the reference date, the numbering circles and the coordination with the tax advisory. Display the old customer number clearly on the shop ID. The following items are classified separately as open items with value, currency and balance, and current contracts with the next settlement date and the last invoiced period. Excluding double invoicing at the time limit.

First trial run with synthetic data, then controlled transfer of the reference date including interim changes. Clear differences before clearance. No invitation before confirmed identity and voting of the sums. No automatic shipping of old documents. ALT-01 to ALT-03 check termination and restart. See [55].](55-technik-phase-1.md).
