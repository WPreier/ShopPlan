> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/48-admin-aufgaben-lager-lieferanten.md)

# 48 admin tasks, minimum stock and supplier choice

Version 1.0.19 · new on 9. December 2026 · Specifications Wolfgang Preier from 9.12.2026, 13:33 and 14:04 o'clock. Supplemented [42](42-geschaeftsregeln-ablaeufe.md) (Sections 4 and 7), [47](47-ablaeufe-rueckfaelle.md) (A-06, A-13, A-26), [07](07-import-preis.md), [11](11-support-nachverfolgung.md) and [13](13-administration.md). Graph: [24 Supplier choice]](../../diagramme/24_lieferantenwahl.png).

> **Binding (since 1.0.18):** Where this chapter and earlier chapters differ, this chapter applies. This is particularly true of the procurement rule in Chapter 42, Section 4: **Supplier category** Come on, now **before** The price.

## 1. What it's about

Three requirements of 9.12.2026 are linked:

1. **Everything the admin has to decide is in one place**: on the page "Open Points" of the Admin app, and additionally as a ticket in the IT ticket system.
2. **Each item has a stock rule**: a minimum stock level per warehouse, or the indication that it is sufficient if an approved supplier has stock.
3. **Suppliers have categories** (preferably, only if necessary, avoid). Orders are ordered in this order. If a supplier refuses, the shop automatically selects the next one and submits the rejection to the admin. No response within 24 hours and "no more supplier" is also submitted to the admin by the shop; "no more supplier" is decided by the admin (since 1.0.19).

Terms: **Supplier** here is called every distributor or dealer, with whom PPC buys. **Approved** is a supplier of an item if the assignment of dealer item is confirmed ([07]](07-import-preis.md)) and the supplier is not blocked.

## 2. Page "Open Points" (Admin Tasks)

### 2.1 Principle

The start page of the admin app ([13](13-administration.md), [42](42-geschaeftsregeln-ablaeufe.md) Section 7) **"Open points**. Each process that requires an admin's decision or action automatically creates an entry there. No process must wait for an admin without an open point. This is a new basic rule applicable to all operations in Chapter 47 (**G-11**).

The same list is available as a website `admin.ppcshop.online/offene-punkte` ==References== Office VPN, O-30) and the Admin MCP (read only; decide only with passkey).

### 2.2 Content of an open point

| Field | Contents |
|---|---|
| Number | `OP-<Jahr>-<laufend>`, clearly |
| Typ | from the catalogue in 2.4 |
| Reference | Order, order line, items, warehouse, supplier, customer, contract, release (with link) |
| What it's about | one set, generated from the sequence |
| What to do | The possible decisions as buttons (e.g. "Reject, "" Reject, "Reorder, "" Release, " " |
| Deadline | Time to decide when and what happens automatically after that |
| Priority | normal, urgent (deadline in less than 1 working day or customer waiting), critical (legal deadline, security) |
| Admin Level | which stage the decision needs ([41]](41-architektur-sicherheit-pruefung.md)) |
| IT ticket | **IT Ticket ID** from the IT ticket system, displayed as a link "IT-Ticket &lt; ID&gt; |
| Status | The following are the reasons for the failure of the decision: B. Customer canceled himself) |

There are **Not more than one open point per type and reference**. The same situation occurs again (e.g. B. The existing point is updated, not a second one.

### 2.3 Ticket in the IT ticket system

Each open point creates via the ticket interface ([11](11-support-nachverfolgung.md)) a ticket:

- `POST /tickets` with `shop_ref` = number of the open point (idempotence: no double ticket), category "admin decision", priority as above, reference, deadline and link to the admin page. Personal data only as far as necessary (customer number instead of name, where possible).
- The answer is the following: **IT Ticket ID**. The shop stores them at the open point **and every admin action**, which belongs to this point (Table `aufgabe.admin_aktion`, in the Journal in the field `ticket_id` ==References== AUFGABE_ABGESCHLOSSEN). Anywhere where the action is displayed (open points, order file, customer file, history, journal view), a link is provided **"IT Ticket &lt; ID&gt;** into the ticket system.
- If the point changes (deadline, priority), the shop writes a comment in the ticket.
- **If the activity is done in the shop admin, the shop notices the conclusion** and identifies it as **Done**, with decision, admin and time as final comment (in a call `PATCH /tickets/{id}` with status `erledigt` and `kommentar`, Kap. 11). If the point is "delayed", the conclusion is also noted (command `hinfaellig`, Answer `erledigt`), with the reason. If the ticket system reports a request (`ticket.antwort`) or a conclusion without a decision in the shop, the open point remains open and the ticket will be sent to `offen` open again as long as it is not closed for good; otherwise the shop will create a new ticket.
- The number of admin actions is not an open point. The admin app asks "Create IT ticket?" and the standard yes from admin level 2.
- **The decision is always made in the shop**Because only there admin level, passkey and journal grab. If someone closes the ticket in the ticket system without deciding in the shop, the open point remains open and the shop opens the ticket again with the note "Decision in the shop is missing".
- If the ticket system is not accessible, the point is still immediately on the page; the ticket is handed over from the queue (Ch. 11, failure).

### 2.4 Catalogue of types

| Typ | Trigger | Possible decisions | Time limit and automatic |
|---|---|---|---|
| **Order waiting for PPC release** | A-08 | free, refuse, offer instead of order | 2 working days, "Purgent" after 1; after that the order expires (O-91) |
| **Company release overdue** (Note only) | A-07, 10 days without decision at the customer's | Customers remember nothing to do | Order expires after 14 days |
| **Open order without progress** | Order accepted, but not ordered or picked after 2 working days | Clear cause, choose supplier | re-evaluated daily |
| **Cancellation request** | A-06 "AB after acceptance" for ordered goods | Cancel at supplier, reject warehousing | 1 working day |
| **Price release** | A-26 | Release price, decline | 24 h; article until then "temporarily not available" if the minimum surcharge is below (**O-94 decided**) |
| **Minimum stocks below** | Section 3 | Reorder (quantity, supplier proposed), change minimum stock, ignore by date | immediately visible; "Principally" if the free stock is 0 |
| **Supplier has rejected** | Section 5.1 | Confirm replacement, choose other suppliers, cancel replacement, lock supplier | 1 working day; replacement order is already running |
| **No longer a supplier** | Section 5.4 | order elsewhere, propose alternative, ask, cancel, wait | 1 working day, then critical; **none** automatic cancellation |
| **Supplier does not respond** | A-13, **24 hours** without confirmation | Confirm the result of the comparison, consider it rejected (then substitute), ask | urgent |
| **Delivery overdue** | A-14 | ask the supplier, inform the customer | daily |
| **Avoiding to "avoid"** | Section 4: Ordering would only be sent to a supplier of the category "avoid" | Note; is ordered automatically (default) | – |
| Payments | Uncertain Payment, Deviation of Payment, Rebooking (A-09 to A-12) | to be allocated, to be reimbursed | per sequence |
| Return | Revocation with errors, RMA, refund failed (A-18 to A-20, A-31) | per sequence | Legal deadlines |
| Product | Input deviation, transport damage, double serial number, inventory difference (A-14, A-36) | per sequence | – |
| Obligations | Compulsory calendar, weak points SW, incidents VF, recall ([44](44-herstellerpflichten-konformitaet.md), [46](46-lieferkette-sicherheitsnachweise.md)) | per sequence | ==References== For example, 24 h (critical) |
| Operation | Feed error, Seal, Integrity alert, Write stop, Release | per sequence | – |

The catalog is specified in the code as a list; the table here and the help in the admin app are created from it. A new process that needs an admin is only finished when it has a type in this catalog (deposit criterion).

### 2.5 Relapses of the page itself

| Relapse | What happens |
|---|---|
| AB | An admin takes over a point ("in work") and returns it: status open again, note. |
| ZU | The time limit expires: the automatic system specified in the type (e.g. B. ==References== If there is no automatic, the priority is "intrusive" and Wolfgang gets an email. |
| FE | Ticket system not accessible: queue (2.3). Admin app not available: website or admin-MCP. |
| OK | Decision with passkey, event in the journal with IT ticket ID, ticket automatically closed and marked as done. |

Journal: TASKS AND TASKS (type, reference, decision, duration). The reaction rate is the same as the response rate. B. For reporting periods after [46]:](46-lieferkette-sicherheitsnachweise.md)).

## 3. Storage rules per article

### 3.1 Two species

Every stockable item gets **Per warehouse** a storage rule (schema) `lager`Table `artikel_lagerregel`):

| Art | Meaning | Required fields |
|---|---|---|
| **Minimum storage** | PPC keeps the article in stock itself. If the **Free stock** (stock minus reservations and fixed assignments) under the minimum stock level, the open point "minimum stock" was created. | Minimum stock levels (≥ 1), target stock for reordering, packaging unit |
| **Externally sufficient** | PPC does not have its own stock. It is sufficient to: **at least one approved supplier** a warehouse position > 0. | – (minimum bearing level 0) |

A new article is just **Available** ([13](13-administration.md)), if for each **Active sales warehouses** a stock rule is entered (a pure spare part depot with `verkauf = false` does not need any; as implemented in PPCShop 0.6.0). There is currently a camp (SV-16); other carriers get their own rule ([38]](38-mehrere-laeger-aufwand.md)). Services, subscriptions and packages have no stock rules; packages inherit the availability of their components.

### 3.2 What the customer sees (availability, K-07)

| Situation | Display | Available |
|---|---|---|
| Free own holdings > 0 | "In stock" with quantities up to 10, over "more than 10 | ja |
| Own inventory 0, an approved supplier > 0 | "Available in x to y days" (Prognosis, [07](07-import-preis.md)) | ja |
| Own inventory 0, all approved suppliers 0 or without current notification (older than 48 h, A-25) | "Currently not available", button "Notify if available" | No |
| Article locked (recall, price release pending, O-94) | "Temporarily not available | No |

The check chain in the cash register (K-07 Availability, [47](47-ablaeufe-rueckfaelle.md)) expects this table to be exactly the same.

### 3.3 Reordering proposal

At the point "Minimum bearings went down", the shop proposes:

- **Quantity** = target stock − free inventory − already open supplier orders, rounded up to the packaging unit.
- **Supplier** in the order in section 4.

The admin confirms with a click, changes quantity or supplier, or resets the point up to a date. One **automatic reorder without confirmation** is prepared but to start (**O-101, decided 9.12.2026**).

**When the point arises (confirmed by Wolfgang Preier on 11.12.2026):** only if the free stock is below the minimum stock level **and** also freely + open ordered below. If enough re-orders are already made, a new reservation will not open the point again. With a free stock 0 the point is "peering"; if the situation is fixed, it is "falling." The confirmation shall place a supplier order (`einkauf.bestellung`, Status "Established, DELIVERY ORDER_ENVIRONMENTS], the shipment to the supplier follows with A-13.

## 4. Supplier categories and order

### 4.1 Categories

Each supplier has exactly one category; it can be specified differently per item (e.g. For printers, for example, an otherwise preferred distributor should be avoided):

| Category | Meaning |
|---|---|
| **1 preferred** | First choice |
| **2 only if necessary** | only if no preferred supplier can deliver |
| **3 avoid** | only if no one else can deliver; creates a hint on the page "Open points" |

Other categories are possible (the default is "at least three"; the order is a number; new categories can be inserted in between. Changes in a category: Admin Level 2, Journal DELIVERY CATEGORY_ENDERED.

### 4.2 Selection rule (replaces paragraph 42, section 4)

For each line of order not served from its own stock and for each reorder proposal:

1. **Candidates:** all approved suppliers of the article with stock levels > 0 (or confirmed delivery time) and current notification, which this line **Not yet rejected** The
2. **Category first:** only candidates of the best available category.
3. **Within the category** as before: among those who hold the promised delivery date, the lowest effective purchase price; none holds the date, the fastest.
4. None of them will remain in the category, further with the next worse category, again from step 3.

Wolfgang can choose differently in individual cases (Admin Level 2, Explanatory Memorandum in the Journal).

**The result for the sales price:** The calculation ([07](07-import-preis.md)A-25) expects the supplier to be the one who **today** the most cost-effective of all suppliers. Otherwise, the shop would advertise with the price of a supplier, where he does not even order (**O-99, decided 9.12.2026**).

## 5. Rejection, no response, no supplier

> **Binding (since 1.0.19, default 9.12.2026, 14:04):** Rejection, no response within 24 hours and "no supplier will cease to be **submitted to the admin**, as an open point with IT ticket. "No supplier more than the admin decides how to proceed; the shop no longer cancels itself.

### 5.1 Rejection by a supplier (A-13)

A supplier "rejects if he expressly rejects the order (for whatever reason: no inventory, items expired, credit limit, errors) or only a part confirms (the rest is considered rejected).

1. The Shop **selects automatically immediately** the next supplier, first in the same category, otherwise in the next worse (section 4) so that no time is lost.
2. **Co-administration** The rejection is submitted to the admin: open point "Supplier has refused" with IT ticket. It shows supplier, reason, order line and the automatically selected replacement.
3. The admin confirms the replacement (point done, ticket closed) or intervenes: choose other suppliers, cancel replacement order, block supplier or assignment.

```
Bestellung an Lieferant L1 (Kategorie 1)
   │ abgelehnt ──────────────► offener Punkt + IT-Ticket „Lieferant hat abgelehnt“
   ▼
nächster Kandidat in Kategorie 1? ── ja ──► Bestellung an L2 (automatisch)
   │ nein
   ▼
nächster Kandidat in Kategorie 2, dann 3? ── ja ──► Bestellung an L3 (automatisch)
   │ nein
   ▼
kein Lieferant mehr ─────────► offener Punkt + IT-Ticket, Admin entscheidet (5.4)
```

Journal per step: DELIVERY ORDER_ADVICE (supplier, reason), DELIVERY_ADVICE (from, to, category).

### 5.2 No response within 24 hours

Does a supplier not confirm an order within **24 hours** (Time, not working days), this is presented to the admin: open point "Supplier does not respond with IT ticket, priority urgent. Before the match (G-03) is done, its result is in the following:

| Result of the reconciliation | Proposal in the open point | Automatic |
|---|---|---|
| Order available from supplier | ‘Confirmed Enter | None; admin confirmed |
| no order from the supplier | "Rejected as rejected" → replacement after 5.1 | none; only the admin triggers the change |
| Not known | ask the supplier (telephone, mail) | **none** Change, otherwise a double order threatens |

### 5.3 Consequences of a change

| Page 3 | Rule |
|---|---|
| Purchase price higher | The new contribution to cover is marked red below 5 %. |
| Delivery date no longer holds | Mail to the customer with new appointment and the possibilities "wait", "part delivery", "Cancel position" (as before A-13) |
| ‘Avoid' Category Supplier | highlighted in the open point |
| Partial confirmation | confirmed quantity remains with the first supplier, the rest runs through the selection |

### 5.4 No longer a supplier: the admin decides

If no supplier remains in all categories and no own inventory is available, the shop places the open point "No more supplier" with IT ticket (priority urgent, deadline **1 working day**). The order line gets the partial state "Procurement: waiting for decision"; **nothing will be automatically cancelled**. The customer sees in the account "Your order is being checked" without further mail.

The admin chooses one of these decisions:

| Decision | What happens |
|---|---|
| **Order somewhere else** | for a supplier outside the selection (not assigned, blocked, without reported inventory or new). The admin chooses supplier and purchase price; admin level 2, justification in the journal; then continues to look like A-13 |
| **Suggest alternative** | the admin selects one or more replacement items; the customer receives an e-mail containing these suggestions for **Current** Price (own short cash register with check chain K-01 to K-20) and can accept or reject; he refuses or does not reply within 14 days, applies "Cancellation" |
| **Asking customers** | Mail with the options from the table below; the customer chooses |
| **Cancel** | Line cancelled (EXTRACTS_NOT_CONTRACTING, ORDER_STORNED for the line), customer immediately informed; already paid according to O-100 |
| **Waiting** | z. B. Supplier reports goods in 2 weeks; admin sets a date, customer receives the new date with "waiting", "cancelling position" |

Opportunities for the customer (for "Ask customers" and in every cancellation mail):

| Possibility | When offered | What happens |
|---|---|---|
| **Select other product** | always | Proposals (elected by the admin or successor, similar articles, "fits"; new line with **Current** Price; additional amount rebursed or credited to the invoice, minimum amount credited |
| **Credit received** | if already paid (prepayment, stripe, direct debit collected) | CREDITS; the customer chooses **Balances in the customer account** or **Repayment** by the original payment method (A-20). For consumers, the repayment is the standard |
| **Cancel line** | Purchase on account or SEPA, not yet paid | The invoice or the invoice. Direct debit is shortened by the line |
| **Cancel whole job** | as long as nothing has been shipped (with paid orders with credit for everything) | Other lines are cancelled at the supplier, where possible; already delivered follows A-18/A-19 |

The remaining lines continue to run as long as the customer chooses nothing else. **Deadline for the choice of customer:** 14 days, reminder after 7 days; does not choose, the line is cancelled and paid back, companies are paid back as credits (**O-100, decided 9.12.2026**). Customer response and deadline flow generate an open point again or update the existing one.

**If the admin does not decide within 1 working day:** Priority "critical", mail to Wolfgang, comment on the IT ticket. After 2 working days the customer will automatically receive the mail "Delivery is delayed, we will report to ..." (date = today + 2 working days); will continue to be cancelled only by the admin or the customer.

Packages: If a component of a package fails, it affects the whole package line; the open point suggests an equivalent package with a replacement component (compatibility check).

### 5.5 Relapses

| Relapse | What happens |
|---|---|
| AB by customers during the search | like A-06 "AB after acceptance; current supplier orders are cancelled where possible; open points are "due to be closed" and their tickets closed |
| ZO: Supplier does not answer | 24 h, synchronisation, then open point (5.2) |
| ZO: admin does not decide | 5.4 last paragraph |
| FE: Supplier's interface disturbed | Order `unklar`, Reconciliation; Mail template as a relapse path ([07](07-import-preis.md)) |
| FE: Mail to the customer not available | open point "Customer not reachable", additional display in the account |
| OK | Supplier confirmed; delivery date in the order file |

## 6. Data model (extract)

| Table | Contents |
|---|---|
| `lager.artikel_lagerregel` | article_id, camp_id, art (`mindestlager` / `extern_genuegt`), minimum stock, target stock, packaging unit |
| `einkauf.lieferant` | supplier_id, name, category (1, 2, 3 ...), locked |
| `einkauf.lieferant_artikel` | supplier_id, article_id, approved, category_deviating, last_declaration, inventory, delivery time |
| `einkauf.bestellversuch` | job line_id, supplier_id, time, result (`bestätigt`, `abgelehnt`, `unklar`), |
| `einkauf.bestellung` | Supplier order from the reorder proposal (since PPCShop 0.6.0) |
| `aufgabe.offener_punkt` (moved as `aufgabe.punkt`) | Number (`OP-<Jahr>-<laufend>`), type, reference, period, priority, admin_level, it_ticket_id, ticket_status, status, decision |
| `aufgabe.admin_aktion` | action_id, open_point (optional), admin, time, action, it_ticket_id, journal_event_id |

## 7. Tests

| Nr. | Scenario | Expectation |
|---|---|---|
| RF-22 | Preferred supplier rejects, second preferred supplier | Automatic change to category 1 **and** open point "Supplier has refused to use IT ticket; admin confirms, ticket closed automatically |
| RF-23 | All preferred reject, "only if necessary" delivers later than promised | Change to Category 2, Mail with new appointment and three options |
| RF-24 | Just one supplier "avoid" | Order there, highlighted in the open point |
| RF-25 | No supplier anymore, customer has paid by stripe | **none** automatic cancellation; open point with IT ticket; admin chooses "Ask customers"; consumers without choice after 14 days: repayment |
| RF-26 | No longer a supplier, admin chooses "to order elsewhere" with unassigned supplier | Admin Level 2, Justification in Journal, Order continues to run like A-13 |
| RF-27 | Supplier does not answer 24 h, reconciliation "unclear | open point "Princessing" with IT ticket, no change, no double order |
| RF-28 | Free stock falls under minimum stock | an open point with quantity and supplier proposal, ticket created; second below updated the same point |
| RF-29 | Article "externally enough", all suppliers report 0 | Cash register shows "currently not available" (K-07) |
| RF-30 | Ticket in ticket system closed, not decided in the shop | Point remains open. Only withdraw pre-empted degree. At final conclusion (409) exactly one follow-up ticket with new stable shop_ref and reference to the predecessor |
| RF-31 | Price release pending, minimum premium below | Article "temporarily not available" until release (O-94) |
| RF-32 | No supplier anymore, admin doesn't decide 2 working days | Priority critical after 1 working day, mail to Wolfgang; after 2 working days delay mail to the customer; no cancellation |
| RF-33 | Admin does an open point | IT-Ticket automatically closed and "completed"; IT-Ticket-ID with link in the admin-action, in the order file and in the journal |

The simulators in ShopTest get a **Virtual Distributor** (accept, reject, partially confirm, remain silent), according to the same model as bank and parcel service ([31]](31-schnittstellentests-risiko.md)).

## 8. Decisions and open points

| Nr. | Question | Status |
|---|---|---|
| O-94 | "Temporarily not available" with lower minimum surcharge and pending price release | **Decided 9.12.2026:** Yes; page "Open points" with ticket for all admin decisions |
| O-99 | Calculation with the supplier that the selection rule would choose today | **Decided 9.12.2026:** ja |
| O-100 | If the customer does not choose within 14 days: line remains cancelled, repayment (company on request credit) | **Decided 9.12.2026:** ja |
| O-101 | Automatic reordering at minimum storage without confirmation | **Decided 9.12.2026:** to start from, later on, each article can be switched on |

## 9. Transposition

Module week 4 (catalogue, import, price) for categories, stock rules, selection rules and virtual distributor; week 5 (admin app) for the page "Open points" with ticket as frame growing with each expiration; week 9 (cash) for K-07 as well as rejection, change and customer notification ([17]](17-umsetzungsplan.md)).

**State of implementation (1.0.29, PPCShop 0.6.0, document `docs/lager-kompat.md`):**

| Section | built | Open |
|---|---|---|
| §2 Open points | Crate `ppc-aufgabe`: Type catalog as a list in the code (`ppc-core aufgabentypen` The table shows the number of the `OP-<Jahr>-<laufend>`, maximum one open point per type and reference (a new message updates it, RF-28), status open / in progress / reset / done / lapsed, completion with duration and IT ticket ID (ADVICE_ADVANTED, TASKS_ADVANTED); column `ticket_status` as a queue (`ausstehend` → `angelegt` → `schliessen`). Connected: "Price release" (A-26) and "Minimum stockings went under" | Client to the IT ticketing system (`POST /tickets`, `PATCH /tickets/{id}`", Webhook) with `ticket-sim` (Work Package AP-4); page in the admin app (week 5, AP-6); other types with their processes |
| §3 Stock rules | Crate `ppc-lager`: Stock rules per item and stock (admin level 2), availability K-07 according to §3.2 with "currently" = maximum double feed interval and 48 h, category before delivery time, range x + 2 days to the delivery forecast; reorder proposal and confirmation; RF-29 in test | Packages inherit availability (week 8); automatic reordering is not possible (O-101) |
| §4 Selection rule | Supplier choice by category in `ppc-preis` (PPCShop 0.5.0) | – |
| §5 Rejection, change | – | Week 9 and virtual distributor (AP-9) |

Deviations from the data model in §6: The open points are listed in `aufgabe.punkt` (with counter `aufgabe.zaehler` for the number). A separate table `aufgabe.admin_aktion` there is no such thing as: `journal.admin_aktion` (PPCShop 0.2.1) holds level, confirmation and IT ticket ID of any admin action, the connection to the open point runs through the IT ticket ID and the journal events. Whether the admin API (AP-3) needs a separate link is decided there.

Co-author: OpenAI Codex
