> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/47-ablaeufe-rueckfaelle.md)

# 47 Processes and relapses (catalogue of all workflows)

The stripe variant shown in A-09 is an example of phase 3. For accesses, alternative payment methods and limit values [53](53-vertriebsphasen.md). Re-examine each re-examined attempt, treat deadlines and refunds with regard to suppliers.

> **New in 1.0.14 (default Wolfgang Preier, 9.12.2026, 00:10):** Every process in the shop is here with its **Relapse** described: what happens when the customer cancels, when a time expires, when an error occurs, and how the process **duly completed** The The cash register (A-05) is the most detailed example, because all rules meet there. The other chapters describe *what* a process does; this chapter describes *how it ends clean*. Where a chapter and this chapter are contradictory, this chapter applies; the contradiction is an error and will be corrected in the next version.

![Overview of the processes](../../diagramme/12_ablaeufe_uebersicht.png)

## 1. Terms

| Definition | Meaning |
|---|---|
| **Procedure** (Workflow) | a sequence of steps with a clear beginning (starter) and a clear end (final). Each sequence has a number **A-xx**. |
| **Condition** | ==References====External links== ==References====External links== Conditions are in PostgreSQL, never only in the browser or in the memory of a service. |
| **Transition** | change from one state to the next. Every important transition is a journal event ([06](06-journal.md)). |
| **Relapse** (Fallback) | the previously established path if the normal path does not continue. There are four species (see below). |
| **Compensation** (compensation) | a step that technically cancels an earlier step without deleting it: a cancellation cancels an order, a credit cancels an invoice. The journal will never be changed, only supplemented. |
| **Deadline** | A time limit after which a sequence of its own will continue (e.g. B. The following are the following: Time limits shall be checked in ppc-core every minute. |
| **Task** | an entry in "My Tasks" of the Admin app ([42](42-geschaeftsregeln-ablaeufe.md)Section 7) if a person has to decide. |

### The four types of relapses

| Art | Symbol | Example | Principle |
|---|---|---|---|
| **Cancel** by customers or employees | **AB** | Customer closes the payment page, clicks "Remove order" | What is not yet binding disappears without traces in the journal; what is binding is balanced (storn, credit), never deleted. |
| **Timeout** | **ZU** | Customer does not pay within 24 h; partner does not answer within 30 s | Every waiting state has a term and a fixed succession. No state is waiting forever. |
| **Error** | **FE** | Price has changed, bank refuses, server fails | The **Technical** (the customer can do something), **Partners** (bank, stripe, parcel service) and **Technical** (own service). The customer sees technical errors with solution; technical never as raw text. |
| **Proper financial statements** | **OK** | Goods handed over, invoice paid, data archived | A process is only completed when all partial states of the order file ([42](42-geschaeftsregeln-ablaeufe.md), Section 6) and the reservations, barriers and deadlines are cleared. |

![Return pattern for each process](../../diagramme/15_rueckfall_muster.png)

## 2. Basic rules for each process

These rules always apply. The only thing that stands for the individual processes is that which deviates or comes in addition.

| Nr. | Rule | Why |
|---|---|---|
| G-01 | **Every step is repeatable** (idempotent). One step has a key; if it is triggered twice (double click, double webhook, restart), nothing doubles. The clarity of UNIQUE rules in PostgreSQL ([40]](40-ausfallmodell-integritaet.md)). | Nets and people repeat things. |
| G-02 | **Business data and journal event in the same transaction** (`journal.buchen()`, [06](06-journal.md)). Either both or nothing. | No condition without proof, no proof without condition. |
| G-03 | **External effects in three steps:** `beabsichtigt` → Calling the partner with key → `bestätigt` or `abgelehnt`. If the answer is missing, the state is `unklar`. Ein **Synchronisation** asks the partner; it will **never repeated blindly**. After 24 hours without clarification, a task arises ([40]](40-ausfallmodell-integritaet.md)). | Money and packages must not be double. |
| G-04 | **Each reservation has an expiration date** (goods, voucher, promotional code, budget, delivery window). The deadline process releases expired reservations and writes the event. | Otherwise abandoned transactions block goods and money. |
| G-05 | **The customer always sees where he stands and what comes next** (account → "My orders", order file). Each mail refers to this page. | Uncertainty creates calls and mistrust. |
| G-06 | **Cancelling is always possible as long as nothing is on the move**" and the button clearly means what he does ("Remove Order," "Abort Return"). | Customer friendly and legally clean. |
| G-07 | **When writing stop** ([40](40-ausfallmodell-integritaet.md)), each sequence remains in its last stored state. Read goes on, writing is rejected with a friendly hint ("We are not saving anything right now. Your shopping cart is still in use. After the end, deadlines continue to run; periods that would have expired during the stop will be extended by the duration of the stop. | No customer loses something because PPC has a mistake. |
| G-08 | **Check again instead of trusting:** Before a step does something binding (order, release, pay, send), it checks the rules **new** with the current data, not with what was displayed before. Result different → man decides new. | Everything can change between ads and clicks. |
| G-09 | **A human being, if the machine doesn't know what to do:** In the worst case, each process ends as a task for an admin, never in a silent hanging. | Wolfgang wants to see everything in one place. |
| G-10 | **Notifications are themselves an expiration (A-28):** "Assuming" is not "delivered." Legally important messages are also in the account. | Mails are lost. |
| G-11 | **Every admin decision is an open point** (new 1.0.18, [48](48-admin-aufgaben-lager-lieferanten.md)): If an administration waits for an admin, it is on the page "Open Points" and as a ticket in the IT ticket system (IT-Ticket-ID with link for each admin action; ticket is automatically closed as soon as it is done in the shop), with time limit and what happens automatically after the deadline. "Task" in this chapter always means such an open point. | Nothing remains because nobody saw it. |

### Time limits at a glance

**Decided 9.12.2026, 01:04 (Wolfgang Preier, O-91).** Values with "Proposal" are still waiting for confirmation.

| Time limit | Value | Follow-up at expiration | Procedure |
|---|---|---|---|
| 2nd meeting | **as long as it is active**, **Not more than 12 h** (O-91, specifies 9.12.2026 01:59): It ends when the server detects the end (departure signal without follow-up request within 2 min, or 1 h without life sign, O-98) or after 12 h | **Shopping Cart will be deleted with the session**; Re-registration with Passkey; Order lists remain in the account | A-03 |
| Shopping Cart | **heard at the meeting** and ends with it (max. 12 h); prices are recalculated every time you open them | deleted; anyone who wants to pick something up, places it in an order list | A-04 |
| Shopping cart link from MCP or mail order | 7 days ([04](04-dienste-api-mcp.md)) | Link invalid, content remains as order list "Design" in account | A-04, A-24 |
| **Cash position** (checked version of the basket) | **30 min** | next click to show new check chain, differences | A-05 |
| Stripe Payment Page | **30 min** (shortest time allowed to strip [T-14]) | Session forfeited, customer can pay or change payment method | A-09 |
| Order with online payment, not paid | **24 h** | Order expires, reservations free | A-06, A-09 |
| Advance payment by bank transfer | **3 working days**, Remembrance after 2 working days | Order expires, late payment → balances | A-10 |
| Company Release | Reminder after 2 working days, forfeited after 14 days ([35](35-verkauf-firmenfunktionen.md)) | Order expires | A-07 |
| PPC Order Release | **2 days**: after 1 working day task "Purgent", after 2 working days the order expires | Order expires, customer informed | A-08 |
| Partner call (Stripe, Bank, Package Service) | 30 s per call, thereafter `unklar` | Reconciliation every 5 min, after 24 h task | G-03 |
| Offer | 14 days ([42](42-geschaeftsregeln-ablaeufe.md)) | ANGEBOT_ABGELAUFEN | A-23 |
| Private | 14 days from handover (§ 11 FAGG) | Resignation as a culant only | A-18 |
| Refund after withdrawal | 14 days at the latest (§ 14 FAGG) | Task "Term runs from | A-20 |
| Remind levels | Tag 3, 14, 28, 35 ([08](08-zahlung.md)) | next stage, then customer lock | A-21 |
| Return logged in, goods not delivered | **30 working days, maximum 7 weeks** | Return expires, customer informed | A-19 |
| Unsuccessful delivery attempt | **2 trials**then pick up in the office or package | A-15 Relapse | A-15 |

## 3. Overview of all processes

| Nr. | Procedure | Trigger | Result | Main chapters | Graphic |
|---|---|---|---|---|---|
| A-01 | Registration | Customer fills out form | Account (unconfirmed) | [20](20-kundenkonto.md) | [12](../../diagramme/12_ablaeufe_uebersicht.png) |
| A-02 | Account confirmation | Customer chooses way (Admin, WhatsApp, UID, AI call) | Account confirmed | [35](35-verkauf-firmenfunktionen.md) | [12](../../diagramme/12_ablaeufe_uebersicht.png) |
| A-03 | Registration and meeting | Customer registers to | 2nd meeting | [20](20-kundenkonto.md), [14](14-sicherheit-pqc.md) | – |
| A-04 | Shopping Cart | Add article | Checked shopping cart | [35](35-verkauf-firmenfunktionen.md), [42](42-geschaeftsregeln-ablaeufe.md) | [13](../../diagramme/13_kasse_ablauf.png) |
| **A-05** | **Checkout** with test chain K-01 to K-20 | "To the checkout" | Order received | this chapter | [13](../../diagramme/13_kasse_ablauf.png), [14](../../diagramme/14_kasse_preisaenderung.png) |
| A-06 | Accept order | Order button | Order accepted or terminated | [42](42-geschaeftsregeln-ablaeufe.md) | [16](../../diagramme/16_bestellung_zustaende.png) |
| A-07 | Company release (budget) | Budget exceeded or budget 0 | released or rejected | [35](35-verkauf-firmenfunktionen.md) | [18](../../diagramme/18_freigaben.png) |
| A-08 | PPC Order Release (order limit) | Cumulated limit exceeded | released or rejected | [08](08-zahlung.md) | [18](../../diagramme/18_freigaben.png) |
| A-09 | Online payment according to [53](53-vertriebsphasen.md) | Credit card (company) or card, Klarna, PayPal (private) via Stripe per phase | Payment received | [08](08-zahlung.md) | [17](../../diagramme/17_zahlung_online.png) |
| A-10 | Transfer, advance payment and invoice | Order with transfer | Payment credited | [08](08-zahlung.md) | [17](../../diagramme/17_zahlung_online.png) |
| A-11 | SEPA direct debit (voting rights, entry, return debit) | Mandate, due debt | Credited collection | [08](08-zahlung.md) | – |
| A-12 | Client credit | Credit, overpayment | paid or charged | [10](10-rueckgaben-guthaben.md) | [19](../../diagramme/19_rueckgabe_erstattung.png) |
| A-13 | Procurement from the Distributor | Order without own inventory | Goods on the move | [07](07-import-preis.md), [42](42-geschaeftsregeln-ablaeufe.md) | – |
| A-14 | Arrival and inspection of goods | Delivery arrives | Stock booked | [07](07-import-preis.md) | – |
| A-15 | Service with own tour | Goods ready, delivery method delivery | Passed | [09](09-lieferung.md) | – |
| A-16 | Package delivery | Goods ready, delivery type package | delivered | [09](09-lieferung.md) | – |
| A-17 | Invoice and E-bill | ==References== Performance | Invoice delivered | [12](12-buchfuehrung-bmd.md) | – |
| A-18 | Revocation (resignation to FAGG) | Cancellation button, mail, letter | Resignation recorded | [10](10-rueckgaben-guthaben.md) | [19](../../diagramme/19_rueckgabe_erstattung.png) |
| A-19 | Return and complaint | Customer reports return | Product returned, checked | [10](10-rueckgaben-guthaben.md) | [19](../../diagramme/19_rueckgabe_erstattung.png) |
| A-20 | Refund | Cancellation, return, cancellation after payment | Money at the customer's | [08](08-zahlung.md), [42](42-geschaeftsregeln-ablaeufe.md) | [19](../../diagramme/19_rueckgabe_erstattung.png) |
| A-21 | Warning and customer lock | Claim due and open | paid, blocked or depreciated | [08](08-zahlung.md) | [20](../../diagramme/20_mahnung_sperre.png) |
| A-22 | Subscription and hosting: conclusion, billing, change, termination | Contract | Contract terminated | [19](19-abos-hosting.md) | [21](../../diagramme/21_vertrag_abo.png) |
| A-23 | Offer (request, creation, acceptance) | "Request a quote | Offer accepted or expired | [35](35-verkauf-firmenfunktionen.md) | – |
| A-24 | Quick Order (Mail, CSV, API) | Mail, file, API call | Shopping Cart Draft | [35](35-verkauf-firmenfunktionen.md) | – |
| A-25 | Import and price change | Pricelist of the distributor | New prize published | [07](07-import-preis.md) | [06](../../diagramme/06_import_preis.png) |
| A-26 | Manual price release | Price outside the protection rule | Released or discarded | [07](07-import-preis.md), [41](41-architektur-sicherheit-pruefung.md) | [06](../../diagramme/06_import_preis.png) |
| A-27 | Monthly closing and handover to tax consultancy | End of month | Passing BuErf Package | [12](12-buchfuehrung-bmd.md) | [08](../../diagramme/08_bmd_uebergabe.png) |
| A-28 | Notifications (mail, account, WhatsApp) | each event with notification | delivery or task | [11](11-support-nachverfolgung.md), [42](42-geschaeftsregeln-ablaeufe.md) | – |
| A-29 | Write stop and change of the write node | D2 not synchronous, D1 failed | re-writeable | [40](40-ausfallmodell-integritaet.md) | [22](../../diagramme/22_schreibstopp.png) |
| A-30 | Release and relapse to the pre-version | first Tuesday of month | new version running | [36](36-release-zyklus-rueckfall.md) | – |
| A-31 | Complaints with supplier (RMA) | Defect | Credit, exchange or rejection | [10](10-rueckgaben-guthaben.md) | – |
| A-32 | Data erasure and storage | Date reached, application | deleted or locked | [39](39-datenklassen-loeschung.md) | – |
| A-33 | Support ticket | Customer writes | Dissolved | [11](11-support-nachverfolgung.md) | – |
| A-34 | Vulnerability (SW-xx) and security incident (VF-xx) | Message, feed, detection | Fixed, reported | [46](46-lieferkette-sicherheitsnachweise.md), [44](44-herstellerpflichten-konformitaet.md) | – |
| A-35 | Manufacturer's obligations (H-xx) and packaging (P-xx) | Marketing, reporting deadlines | Detection Filed | [44](44-herstellerpflichten-konformitaet.md), [45](45-ppwr-verpackung.md) | – |
| A-36 | Inventory and stock correction | Date of reference | Inventory confirmed | [12](12-buchfuehrung-bmd.md) | – |

The A-34 and A-35 procedures are already described in their chapters with deadlines and relapses; here only the connections to the other processes are.

## 4. Account: A-01 Registration, A-02 Account Confirmation, A-03 Login

### A-01 Registration

**Steps:** (1) Form with account type (private or company), name, mail, telephone, address, at companies UID (optional); ALTCHA against abuse. (2) Mail with confirmation link (double opt-in, link opens a page with button, only the POST works; [42](42-geschaeftsregeln-ablaeufe.md)(3) Attach the first access: passkey (preferred) or password with TOTP. (4) account exists, **Unconfirmed** (A-02).

| Relapse | What happens |
|---|---|
| AB | Leave form: nothing saved. Mail link not clicked: see too. |
| ZU | Confirmation link is valid 24 h (proposal). The design is then deleted after 7 days (data class "Design", [39](39-datenklassen-loeschung.md); the mail address is free again. |
| Technical | Mail address already available: Note "There is already an account for this address **only in the mail**, not in the form (otherwise, you can check who is a customer). UID invalid: account is created anyway, UID confirmation (A-02 way 3) is not possible. |
| Technical | Mail not accepted (A-28): Note on the page with "Send again" (maximum 3 times per hour). |
| OK | CUSTOMER_ENGES; welcome mail with the ways of confirmation. |

### A-02 Account confirmation (SV-01)

**Steps:** Customer chooses a path ([35](35-verkauf-firmenfunktionen.md)): Admin, WhatsApp code, UID (only company, level 2 with name and address) or later AI call. **Result:** CONTO_CONCERNS with way.

| Relapse | What happens |
|---|---|
| AB | Customer cancels the WhatsApp path: code expires after 15 min, can be re-requested (max. 5 per day). |
| ZU | Unconfirmed accounts remain (see, lists, offers go); after 12 months without registration reminder, after 24 months deletion ([39](39-datenklassen-loeschung.md)). |
| Technical | WhatsApp number does not match the phone number: Note, way "Admin" is offered. UID query gives other names: no confirmation, task for admin. |
| Page 2 | VIES not attainable: repeat according to the pattern G-03 (hourly, 24 hours), customer sees "UID exam is running". |
| OK | KONTO_BESTAETIGT; Order button now shows "Order with payment obligation". |
| Cancellation of confirmation | Admin can withdraw the confirmation (e.g. B. Suspected of fraud: CONTO_CONTRIBUTION_ENTCOUNTRY. Open cash registers are not available at the check chain (K-01); orders already received are placed in a task. |

### A-03 Registration and meeting

**Steps:** Passkey (WebAuthn) or password with TOTP → session in schema `kurz.sitzung` (UNLOGGED, [05](05-daten-postgresql.md)), cookie `SameSite=Strict`, **without expiry date** (session cookie, the browser deletes it when closing).

**How the server detects the end of a session (default 9.12.2026, 01:59):**

1. **Logout:** Right now.
2. **Farewell signal (normal case):** When leaving a shop page, the browser sends a short signal (`pagehide` with `navigator.sendBeacon`). Follows within **2 minutes** no further request from this meeting (so no change to another shop page), the meeting is deemed to have ended (O-98, decided 9.12.2026 02:17).
3. **Life signs (safety net):** Each open shop page sends a small sign of life every 5 minutes (without JavaScript, every page call counts). The farewell signal is "only to the best of efforts" and is missing in case of crash, empty battery, net loss or when the mobile phone terminates the browser. Remains every sign of life **1 hour** The meeting is also deemed to have been closed (O-98). The hour is deliberately generous: Mobile browser freezes tabs in the background, and a short change to another app should not cost the shopping cart.
4. **Maximum duration:** 12 hours after the login, even if the browser is open all the time.
5. **Technically:** Database change (A-29) ends all sessions.

In all five cases, the time limit shall be deleted **Session and cart together**. The shopping cart never contains reservations (which are only created with the order button), so nothing is released. An already sent order is no longer a shopping cart and remains.

| Relapse | What happens |
|---|---|
| AB | Logout deletes session and shopping cart immediately. Before, the shop asks if the shopping cart is not empty: "Remove cart as order list? |
| ZU | Farewell signal without follow-up request within 2 min, 1 h without life signs or 12 h reached: Session and shopping cart are deleted. A quarter of an hour before the 12h expires, an open page shows the note "Your session ends at ... o'clock – Cancel shopping cart as order list? An open cash register can no longer be ordered (the cash register is part of the meeting). |
| Technical | Five wrong attempts: 15 min pause for this account and this address (sedat additionally counts per IP, [28](28-eingang-sedat-cluster.md)). Lost Passkey: Restore only via admin after recall ([20](20-kundenkonto.md)). |
| Technical | Database Change (A-29): UNLOGGED tables are empty after a change, all customers must register again; this will end all baskets. This is wanted and is explained on the status page; order lists remain. |
| OK | Registration; no journal events (meetings are not business incidents), but security protocol ([14]](14-sicherheit-pqc.md)). |

## 5. A-04 Shopping cart

The shopping cart is **No business incident yet**. He belongs to: **to the meeting** (Table 1 ) `kurz.warenkorb` with reference to `kurz.sitzung`, deleted with it, specification 9.12.2026) and is not in the journal. If you need articles beyond the end of the session or on another device, you can use a **Order list** in the account (SV-04); it can be transferred to the shopping cart with one click.

**Steps:** Article, package, list (`<Kundennummer>-L-n`), add coupon, promotional code or CSV. Each time ppc-core is added, it calculates the **Compulsory price** ([42](42-geschaeftsregeln-ablaeufe.md), Section 3) and remembers price and price version per position ("Adding price"). Each subsequent opening calculates new and shows differences.

| Relapse | What happens |
|---|---|
| AB | Remove position, change quantity, empty cart (with request), move to a list. No leads in the journal. |
| ZU | The shopping cart ends with the session (A-03). Vouchers and promotional codes are in your shopping cart **Not reserved**; is reserved only with the order button. |
| Technical | Article no longer available, blocked (recall, [44](44-herstellerpflichten-konformitaet.md)) or not available for the account type (packages only for companies): Position remains visible, grayed out, with reason and suggestion (successor, similar articles, put on list). |
| Technical | ppc-core not available: the static page shows the price with price version and the indication that the cashier is recalculated. |
| OK | Go to checkout (A-05). |

## 6. A-05 Checkout in detail

![Cash flow](../../diagramme/13_kasse_ablauf.png)

The cash register is the place where a binding order becomes from a non-binding shopping cart. Therefore, the rule G-08 ("new check instead of trust") applies particularly strictly. Between opening the cash register and clicking on "Order with payment obligation" minutes or hours may pass. During this time, it may change:

- of the **Price** an article (up to 10 price changes per article and day from the distributor data, [07](07-import-preis.md));
- the **Availability** and delivery time (own inventory consumed by another order, distributor sold out);
- the **Validity** The code is a code of action. B. `BlackFriday27` is valid until midnight), a voucher (returned in a second window) or an offer (running after 14 days);
- the **Budget** the company (a colleague has ordered meanwhile) and the stand of the **Ordering limit** (another order is now open);
- of the **Customer status** (locked after warning, revoked confirmation, revoked mandate);
- the **Tax payable by:** (UID now invalid, country of delivery changed);
- the **Operating hours** and free delivery windows.

### 6.1 The cash register

The cash register works with a **Cash position**: a verified, numbered version of the shopping cart with all prices, costs, discounts, taxes, payment methods and test results. He has a **Version number** and one **Checked** about everything the customer sees.

1. When opening the cash register and after each change, the **Test chain** (6.2) and creates a new cash register.
2. The page shows exactly this cash register. The order button form bears version number and checksum.
3. When clicking on **"Ordering payment** Runs the test chain **Once again**, in the same database transaction where the order is created. Budget, order limit, voucher and inventory are blocked by line (`SELECT … FOR UPDATE`The same budget is not used twice by two simultaneous orders.
4. **Is the new checksum consistent with the displayed**, the order is made (A-06).
5. **Disappears**, is formed **none** Order. The customer sees the new cash register with all the differences marked (6.3) and decides new. There is no silent adjustment, even in favour of the customer, if something changes elsewhere.
6. A cash register is valid for 30 min (O-91). An older cash register is always recalculated when clicking, even if nothing has changed; the customer only notices something of it when there are differences.

Legal background: Immediately before ordering, consumers must have the essential characteristics, the **Total price** including taxes and all delivery and other costs clearly see, and the order button must clearly indicate the payment obligation (§ 8 (1) and (2) FAGG, Art. 8 (2) Consumer Rights Directive 2011/83/EU). A price that changes after the jump would not be the total price displayed. The cash register ensures that the customer orders exactly what he saw. The same technology applies to companies because it avoids quarrels.

### 6.2 The K-01 to K-20 test chain

The test chain is running **always complete and always in this order**. Later steps depend on previous ones (a change in price changes the value of the goods, the value of the goods changes the delivery costs, the delivery costs the total amount, the total budget and the order limit). Therefore, after each decision of the customer, the **Total** Chain recalculated, not just the affected step.

Each step delivers one of five results:

| Result | Meaning | Order button |
|---|---|---|
| **All right** | nothing to do | Active |
| **Note** | The customer should see it, but does not have to do anything (e.g. B. Price decreased, total amount reduced) | Active |
| **Confirmation necessary** | The customer must decide (e.g. B. Price up) | until decided |
| **Obstacles** | It is not possible to do so (e.g. B. Account locked, item not available) | from, with reason and solution |
| **Redirection** | the order goes, but needs a release after that | active, with note "Requires release" |

| Nr. | Test | Basis | Possible results |
|---|---|---|---|
| K-01 | **Account:** confirmed (SV-01), not locked (customer lock, A-21), user may order (roll not reader or accounting) | [35](35-verkauf-firmenfunktionen.md), [08](08-zahlung.md), [20](20-kundenkonto.md) | Obstacles with the way to confirmation or the open invoice |
| K-02 | **Article available:** active, not locked (recall, security warning, [44](44-herstellerpflichten-konformitaet.md)), for account type allowed (packages only company) | [07](07-import-preis.md), [10](10-rueckgaben-guthaben.md) | Obstacles per position |
| K-03 | **Price per item** new from ppc-core, compared to the last displayed price | [42](42-geschaeftsregeln-ablaeufe.md) | Note (sunk) or confirmation required (ascended), see 6.3 |
| K-04 | **Tender price:** Items from an offer retain their price until the end of the 14 days period; if the offer has expired, the list price shall be valid | [42](42-geschaeftsregeln-ablaeufe.md), A-23 | Confirmation necessary |
| K-05 | **Quantity:** Maximum quantity per item and customer, packaging unit, minimum quantity | [08](08-zahlung.md) | Confirmation necessary (set amount to the allowed) |
| K-06 | **Scaled price** (from 11 pieces): Amount changed → season new | [35](35-verkauf-firmenfunktionen.md) | Note or confirmation |
| K-07 | **Availability and delivery time:** own inventory free, otherwise supplier according to selection rule with categories; inventory rule of the article ("minimum stock", or "external enough"), promised date still durable | [48](48-admin-aufgaben-lager-lieferanten.md)Sections 3 and 4 | Note (later available) or confirmation (date no longer durable, partial delivery?) |
| K-08 | **Mandatory additional services:** Printer, PC, laptop, server only with setup and delivery on site | [09](09-lieferung.md) | Obstacles when removed; Note when automatically added |
| K-09 | **Action code:** valid (period, minimum value, excluded items), maximum one per order | [35](35-verkauf-firmenfunktionen.md) | Confirmation necessary if expired or below minimum value |
| K-10 | **Vouchers:** Not yet redeemed, residual value | [35](35-verkauf-firmenfunktionen.md) | Confirmation necessary |
| K-11 | **Minimum gross margin** 5 % after all the benefits | [42](42-geschaeftsregeln-ablaeufe.md), O-83 | In case of underrun: action code only works up to the limit (Note); never an obstacle to the customer |
| K-12 | **Delivery by delivery stage:** Goods value below 100 € → Package; from 100/200/500 € Delivery free up to 30/60/150 min Travel time; purchase contract 0 € | [09](09-lieferung.md) | Confirmation necessary if delivery type or costs change |
| K-13 | **Destination** (up to 2,5 hours) and **Delivery address** (packing station only for package) | [09](09-lieferung.md), [35](35-verkauf-firmenfunktionen.md) | Obstacles with suggestion (other address, package) |
| K-14 | **Delivery costs** Recalculated (package 25 € + 10 €/kg; travel time above the limit 50 €/h per 15 min started) | [09](09-lieferung.md) | Confirmation necessary if higher |
| K-15 | **Delivery windows and operating times:** elected date still free | [35](35-verkauf-firmenfunktionen.md) | Confirmation (choose new date) |
| K-16 | **Tax:** Place of performance, UID valid (Level 2), OSS rate of the country of delivery | [12](12-buchfuehrung-bmd.md) | Confirmation required if the gross amount changes |
| K-17 | **Payment methods:** after [53](53-vertriebsphasen.md) for phase, customer group and gross order value approved, for card, Klarna and PayPal via Stripe initially maximum 100,000 cents; transfer and SEPA without online limit even if immediate acceptance (invoice only after release, direct debit only with valid mandate), **Number-type discount** new | [08](08-zahlung.md) | Confirmation required if the chosen payment method is cancelled or the discount changes |
| K-18 | **Budget of the company** (Budget 0, per employee, per company and month) | [35](35-verkauf-firmenfunktionen.md), A-07 | Redirection "Companies need to be released" |
| K-19 | **Order limit of PPC** cumulated (open orders + outstanding receivables + this cash level, standard €1,000); **no account is taken of customers with immediate acceptance** (O-92), K-17 remains mandatory | [08](08-zahlung.md), [42](42-geschaeftsregeln-ablaeufe.md), A-08 | Redirection "Distribution by PPC necessary" |
| K-20 | **Mandatory information complete:** GTC, Private Notice of Withdrawal, Contract documents for subscription and hosting, consent to early start (§ 18 FAGG) where necessary | [24](24-rechtstexte.md), [19](19-abos-hosting.md) | Confirmation necessary (hook) |

**Important for price reductions:** A lower item price is not always cheaper for the customer. If the value of the goods is less than 100 €, the delivery method changes from "delivery free" to "package 25 € + 10 €/kg" (K-12, K-14), and the total amount can be **rise**. The Commission has therefore decided not to award the individual price but to grant the **Total amount and each line of costs**: If any line or total amount rises, it needs a confirmation; sinks everything, enough information.

![Change in the price of the cash register](../../diagramme/14_kasse_preisaenderung.png)

### 6.3 Change in the cash register: what the customer sees and can do

If a price (K-03) or another line changes, the cash register above the position list shows a clear box:

> **Since you opened the cash register, something's changed.** Please check the marked lines. Nothing's been ordered yet.

Each changed position shows **old price (slashed), new price, difference in euro and percentage** and the reason, as far as known ("price of supplier increased", "action ended"). The **Consequences** ==References== B. "The change increases the delivery costs from €0.00 to €35.00 because the value of the goods falls below €100 or "Order now needs the approval of your company because your monthly budget is exceeded".

The customer has: **per heading** and **for the whole cart** these possibilities:

| Possibility | Effect per position | Effect for everything |
|---|---|---|
| **Accept New Price** | Position remains, new price is valid | "All changes accepted |
| **Delete Position** | Position disappears from shopping cart | – |
| **Move to a Order List** | Position moves to a list of items and orders (SV-04): select existing list or select new list "From the checkout <Datum>“; die Liste zeigt immer den aktuellen Preis | "Move everything to a list (shopping basket empty afterwards) |
| **Change quantity** | z. For example, on the maximum quantity or in a cheaper season | – |
| **Delete All** | – | Empty cart (with question "Really remove all positions?) |
| **Request a quote** | – | from the cash register a request for a quotation (A-23); useful for large amounts because an offer lasts the price 14 days |

**After each decision, the whole test chain K-01 to K-20 runs new.** That is necessary because every decision has consequences:

| Customer's decision | Possible consequence to be reexamined |
|---|---|
| Position deleted or moved | Product value decreases → delivery stack (K-12), delivery costs (K-14), minimum value of the action code (K-09), scale price of other positions of the same group (K-06), mandatory additional performance without main items (K-08: setup without printer is removed with, after request) |
| New (higher) price accepted | Product value increases → Budget (K-18), Order limit (K-19), Number type limits (K-17) |
| Amount changed | Maximum quantity (K-05), scale (K-06), availability (K-07), weight and therefore package costs (K-14) |
| Moved to a list | Shopping Cart empty; Vouchers and promotional code remain in the (empty) shopping cart until the end of the session |

Only when no more step "Reasonment necessary" or "Resistance" reports, the order button becomes active. A cycle is excluded because the test chain only calculates forward and customer decisions only reduce the number of open points.

### 6.4 Abortion, time out and errors in the cash register

| Case | Art | What happens | Journal |
|---|---|---|---|
| Customer leaves the cash register (back, other link) | AB | Nothing. Shopping cart remains in session, cash register forfeited. | – |
| Customer closes the browser | AB | Session ends 2 min after the farewell signal (without signal after 1 h without life sign); shopping cart and cash register will be deleted. | – |
| Customer clicks " Empty cart" | AB | Question, then empty. | – |
| Session ends (department signal + 2 min, 1 h without life signs or 12 h) | ZU | Shopping Cart deleted; after re-logging empty shopping cart, reference to the order lists. | – |
| Cash registers older than 30 min | ZU | Click on the order button to calculate new; for differences 6.3, otherwise order. | – |
| Double click or twice sent | FE | The key of the cash register is unique (G-01): the second click shows the same order. | SUPPLEMENTARY SUPPLEMENT |
| Cashier in two windows | FE | Both windows have the same shopping cart. If you order first, you win; the other window shows when clicking "This shopping cart has just been ordered (order ...)" | once |
| Two colleagues consume the same company budget at the same time | FE | Line lock on the budget (6.1, step 3): the second gets the redirection "company release necessary". | – |
| Cashed voucher in another window | FE | K-10 reports "already redeemed", confirmation necessary. | – |
| Article is blocked during checkout (recall) | FE | K-02 Obstacle; position can be deleted or moved to a list. | – |
| ppc-core or database not available | Technical | Order button shows "The checkout is not available right now. Your shopping cart will be retained. **after** the stored order is created. | – |
| Write stop (A-29) | Technical | as above (G-07). | – |
| Order button clicked, answer does not arrive (net away) | FE | Customer reloads or opens "My orders": the order is there or not; a new click does not create a second one thanks to the key. | Not more than once |

### 6.5 What happens when clicking on "Order with payment" in a transaction

1. Check chain K-01 to K-20 new, with line locks on budget, order limit, vouchers, inventory.
2. Compare checksum; if the transaction is not completed, display 6.3.
3. Create an order with all items, prices, costs, discounts, taxes and the cash register as an invariable attachment.
4. **Reservations** each with expiration time (G-04): own inventory, voucher value, promotional code usage, budget share, delivery window.
5. Journal: ORDER_ENGES (with checksum of the cash register), in case of redirection additionally REQUIRED FOR COMPLETION OF THE FIRTH RELEASE or OFF. BESTELLFREIGABE_ANGEFORDERT.
6. Note receipt confirmation as notification (A-28). For online payment: payment transaction `beabsichtigt` (A-09).
7. Commit. Only then start the free payment method. No payment transaction at the cash register on invoice.

The receipt confirmation is: **No acceptance yet** ([42](42-geschaeftsregeln-ablaeufe.md)Section 5). The acceptance (REFERENCE_AFFAIRS) follows in A-06.

## 7. A-06 Accept order

![Conditions of an order](../../diagramme/16_bestellung_zustaende.png)

After the order button, the order has the contractual status **received**. If and when they **Adopted** is dependent on clearances and payment method (**Decided 9.12.2026, O-92**):

| Case | Adoption (TRACT_AFFECTS) |
|---|---|
| **Customer with immediate acceptance** (Significantly per customer, see below) | **immediately, automatically**, on account or SEPA collection |
| Company on account or direct debit, no clearance necessary | immediately |
| Company release required (A-07) | RELEASE OF THEIR FIR |
| PPC order release required (A-08) | After ORDER RELEASE (both after the second release) |
| Online payment (Stripe) | where the payment: `eingegangen` is (A-09) |
| Advance payment by bank transfer | where the payment: `eingegangen` is (A-10) |

**Immediate acceptance (requirement 9.12.2026):** Some customers do not need advance payment or clearance. The normal order process with confirmation of the General Terms and Conditions, ARA-Note (disposal of the packaging, [45] applies to them.](45-ppwr-verpackung.md)), consent to electronic delivery of invoices and communications and other mandatory information (K-20), but **immediate automatic acceptance** on account or SEPA collection. The feature "Immediate acceptance" sets a PPC admin per customer (admin level 3, Journal KUNDENREGEL_GEAENDERT); for these customers the PPC order limit is no longer applicable (K-19). Company budgets (K-18) apply only if the customer has set up some himself. The cashier shows instead of "Requires release" "Your order is executed immediately".

Until acceptance, the order is a **Customer's offer**. This makes the cancellation simple and legally clean: if the order expires before acceptance, a contract has never been created, no cancellation fee and no refund is required.

| Relapse | What happens | Journal |
|---|---|---|
| AB before adoption | Customer clicks in "My orders" **"Remove order**. All reservations are free (stock, voucher, promotional code, budget, delivery window), an open stripe session is terminated. On request, the positions will be returned to the shopping cart. | BESTELLUNG_ZURUECKGEZOGEN |
| AB after acceptance, before shipment | "Request cancellation": free of charge for goods from own inventory; for goods already ordered from the distributor, the admin (requirement) decides on the right of withdrawal for private customers anyway (A-18). Already paid money → A-20. | STORNO_ANGEFRAGT, BESTELLUNG_STORNIERT |
| AB after dispatch | ==References== Resignation (A-18, A-19). | – |
| ZU | Deadlines from the table in Section 2 (Online 24 h, Prepayment 3 working days, Company release 14 days, PPC release 2 working days). After that, the order expires as when withdrawing; mail to the customer with link "Return to the cart" . | ORDERS (reason) |
| RD: Release refused | Order expires, mail with justification to the customer. | RELEASE BESTELLFREIGABE_ABGELEHNT, BESTELLUNG_ERLOSCHEN |
| FE: Acceptance not possible (goods not available) | Admin task; the customer receives a proposal (replacement article, later date) or the order is rejected. | BESTELLUNG_ABGELEHNT |
| OK | Order confirmation as PDF/A to the customer and into the account; reservations become fixed assignments (no more expiration time); procurement (A-13) or a booking. Commissioning begins. | AUFTRAG_ANGENOMMEN |

**Late payment after the expiry:** If a transfer for an cancelled order is received, the amount will be **Client credit** credit (A-12). The customer receives an email with two buttons: "Resign order" (new cash register with current prices, the balance as payment method) and "Return amount". Stripe payments cannot arrive after the payment page has expired; if one of them arrives (mistakes with the provider), it will be refunded immediately (A-20) and a task created.

## 8. Approvals: A-07 Company Release and A-08 PPC Order Release

![Dismissals](../../diagramme/18_freigaben.png)

Both releases are: **Separated**: The company release protects the customer from its own employees (budget), the PPC release protects PPC from too high an open risk (order limit). If an order needs both, the company release will be obtained first; only then will ppc-core PPC ask for it, so that Wolfgang doesn't check what the company rejects anyway.

### A-07 Company Release

**Steps:** REQUESTS → Mail with PDF to all accounts with permission (customer admins on request), entry in the PPC admins task list → first decision applies ([35]](35-verkauf-firmenfunktionen.md)).

| Relapse | What happens |
|---|---|
| AB by orderer | "Remove order (A-06); the release request is closed, decision makers see "removed". |
| ZU | Reminder after 2 working days to all authorized release, after 14 days the order expires. |
| FE: Release would exceed the order limit of PPC | goes automatically to A-08 after the company release. |
| FE: **Price has changed during waiting period** | **The price is fixed with the order button** (Determined 9.12.2026, O-93): It no longer changes between order and release, even if the purchase price rises; the risk is borne by PPC. If distributor goods are scarce in the waiting period, the price remains nevertheless; if they are no longer available, A-13 applies (new date, partial delivery or cancellation of the position). |
| FE: Decision-makers lose the right to release during the request | His decision is no longer accepted (checking on click, G-08); the other beneficiaries remain responsible. |
| FE: Own order | Self-release blocked, except for the only authorized person ([35](35-verkauf-firmenfunktionen.md), point 5). |
| OK | COMPLETED with type of person (decision maker, customer admin, PPC admin); budget is charged; further A-08 or A-06. |

### A-08 PPC Order Release

**Steps:** ORDER RELEASE_ REQUEST → Task in the Admin app with customer file (open items, payment behavior, creditworthiness if available) → Release with passkey.

| Relapse | What happens |
|---|---|
| AB by customers | Pull back like A-06. |
| ZU | Task "Purgent" after 1 working day; after 2 working days the order expires with mail "Unfortunately we could not check your order in time" (O-91). |
| FE: Meanwhile changes the situation (customer pays an open bill) | When opening the task, ppc-core recalculates the accumulated limit; if it is now below it, it will be automatically released (EXCEPTION OF RESISTANCE, "automatically, limit is re-established"). |
| FE: Partial release requested | Admin can propose a lower quantity, which is sent to the customer as a modified order for confirmation (such as 6.3). |
| OK | ORDER RELEASE_REGISTRATION; continue with A-06. |

## 9. Payment: A-09 to A-12

![Online payment and transfer](../../diagramme/17_zahlung_online.png)

### A-09 Online payment via Stripe

**Steps:** (1) Payment transaction `beabsichtigt` (in the order transaction). (2) `ppc-pay` sets over the plugin `pay-stripe` a checkout session, with the key of the payment transaction as an idempotency key and a expiration time of 30 min. (3) Customer pays at Stripe. (4) Webhook `ppc-payhook`, plugin checks the signature. (5) `ppc-pay` Asks for status at Stripe. (6) PAYMENTS, Payment Status `eingegangen` → A-06 Acceptance. (7) Late withdrawal to the bank account → `gutgeschrieben` (A-27-Comparison).

| Relapse | What happens | Journal |
|---|---|---|
| AB: Customer closes the stripe page or clicks "Back | Back of the page shows "Payment not completed" with "Repay", "Select other payment method" (new payment process, same order, payment method discount new to K-17 – changes the amount, is confirmed) and "Response order". | – |
| ZO: Stripe session expires after 30 min | Event `checkout.session.expired`; payment transaction `abgelaufen`. The order remains up to 24 h "Payment pending"; a reminder mail after 2 h with link. After that, she goes out (A-06). | ZAHLUNG_ABGELAUFEN |
| ZO: Webhook does not come | Reconciliation every 5 min Stripe asks for all the operations in `beabsichtigt` or `unklar`; after 24 hours. | – |
| FE: Card rejected, 3-D Secure failed | Stripe shows the reason; customer can try again or change the payment method. | PAYMENTS (only if the final result is reached) |
| FE: Webhook double | UNIQUE (`anbieter`, `ereignis_id`), second is ignored. | once |
| FE: Webhook with false signature | rejected, safety protocol, counting value in monitoring ([33](33-ueberwachung-statusseite.md)). | – |
| FE: Amount at Stripe | Acceptance blocked, task "Check payment deviation" . | ZAHLUNG_ABWEICHUNG |
| FE: Customer pays, browser crashes before the jump back | without meaning: the web hook or the comparison sets the status; the customer sees it in "My orders" and gets the mail. | – |
| FE: Chargeback later | A-21 branch ‘Return account' ([08](08-zahlung.md)): Payment status `zurückgebucht`, Delivery stopped if not shipped yet, otherwise claim and task. | RUECKBUCHUNG_KARTE |
| OK | `eingegangen` → Acceptance; shipping allowed; `gutgeschrieben` after payment. | ZAHLUNG_EINGEGANGEN |

### A-10 Transfer, advance payment and invoice

**Steps:** EPC QR code with reference (account or order number with check digit) → statement of account kamt.053 (up to 2027 uploaded from George, then EBICS) → reconciliation of reference, otherwise proposal about amount and name → PAYMENT_ENGES.

| Relapse | What happens |
|---|---|
| AB | In the case of pre-payment: ‘Remove order until receipt of payment'. |
| INTRODUCTION | Reminder after 2 working days, after 3 working days the order expires (O-91); late payment → credits (Section 7). |
| ON account | Maturity, then A-21. |
| Partial payment | Rest of the claim remains open; in the case of advance payment, it is accepted only after full payment; mail with balance and QR code. |
| RD: Overpayment | Surplus to the customer balance (A-12), mail with "payout" or "stand up". |
| FE: Payment without recognisable reference | Proposal in the task list; never automatically assigned when amount **and** Names are not unique. |
| RD: discount rate exceeded | (a) the amount of the payment by default of the amount of the payment,](08-zahlung.md)). |
| FE: Account statement uploaded twice | Message ID detected, rejected ([08](08-zahlung.md)). |
| OK | PAYMENTS (in your own account this is also the same `gutgeschrieben`). |

### A-11 SEPA direct debit

**Steps:** Mandate in the account (MANDAT_REPRESENTATION) → Pre-information via mail → pain.008 → Entry → Credit on the account or debit.

| Relapse | What happens |
|---|---|
| AB | Mandate can be revoked in the account at any time (MANDAT_WIDERRUFEN); open claims receive a different payment method (mail with QR code). Current cash registers check this in K-17. |
| ZU | Upload file to George by Wolfgang until 2027: Task on the day before the due date; if it is not submitted in time, ppc-bank will postpone the due date and send a new advance information. |
| R.E.: Reciprocal debit (e.g. B. (a) the amount of the sums due; | Payment status `zurückgebucht`, bank charges as a demand according to GTC, mail to the customer, second entry only with new prior information; after second return debit no more entry, reminder (A-21). |
| FE: File rejected (pain.002) | Task with the return code ([31](31-schnittstellentests-risiko.md)), no automatic repetition. |
| OK | Credit in the account; claim balanced. |

### A-12 Client credit

**Steps:** GUTHABEN_ZUGANG (from credit, overpayment, late payment) → Standard: Retransfer (pain.001, release in the admin app) → GUTHABEN_ASSESSMENT; leave it on request and charge at the next purchase.

| Relapse | What happens |
|---|---|
| AB | Customer can "stand up" at any time in "pay out" (and vice versa, as long as the payout is not submitted). |
| ZU | Credit is never forfeited ([10](10-rueckgaben-guthaben.md)). |
| FE: no known IBAN | Mail with form for the IBAN (registration with passkey necessary because it is about money). |
| FE: Relay comes back (wrong IBAN) | Amount back to balance, task, mail. |
| OK | Balances 0 or deliberately left. |

## 10. Goods: A-13 procurement, A-14 receipt of goods, A-36 inventory

### A-13 Procurement from the Distributor

**Steps:** Order accepted, no free own inventory → Selection rule with **Supplier categories** (preferably, only if necessary, avoid; [48](48-admin-aufgaben-lager-lieferanten.md) Section 4) selects supplier → order from distributor `beabsichtigt` → Portal, mail or interface → `bestätigt` with delivery date.

| Relapse | What happens |
|---|---|
| AB by customers | see A-06 "AB after acceptance": not ordered yet from the distributor → free; already ordered → admin decides (storno at the distributor or warehouse goods). |
| ZU: Supplier does not confirm within 24 hours | Reconciliation (G-03), then **submitted to the admin**: Open point with IT ticket; change only by admin, at "unclear" never ([48](48-admin-aufgaben-lager-lieferanten.md) 5.2). |
| FE: Supplier rejects (for whatever reason) | **Automatic** the next supplier (first the same category, otherwise the next worse) **and** submitted to the admin: open point with IT ticket ([48](48-admin-aufgaben-lager-lieferanten.md) 5.1). None of them will hold the promised date, mail to the customer with new date and "wait", "partial delivery", "postponing position" . |
| FE: no supplier left | **submitted to the admin** (open point with IT ticket, deadline 1 working day); the admin decides: order elsewhere, suggest alternative, ask customers, cancel or wait. No automatic cancellation ([48](48-admin-aufgaben-lager-lieferanten.md) 5.4). |
| FE: Purchase price increased after acceptance | **The sales price remains**The risk is borne by PPC (the contract is concluded). If the contribution is less than 5%, only one information task will be created. |
| OK | Goods on the way, delivery date in the order file. |

### A-14 Receipt and entry control

**Steps:** Delivery comes → Comparison with order from the distributor → Visual inspection, serial numbers capture, weight (balance, O-02) → Inventory booked (WARENEINGANG), assignment to customer orders.

| Relapse | What happens |
|---|---|
| TO: Delivery overdue | Task on the day after the delivery date; customer will be informed if his date is at risk. |
| FE: quantity wrong, article wrong | The data are used to measure deviations, RMA and RMA. Complaints with the distributor (A-31); only the right amount is booked. |
| FE: Transport damage | Photos, note on the delivery note, goods locked, A-31. |
| FE: Serial number already available in the journal | Lock, task (possible error or forgery). |
| OK | GOODS IN GANG; orders with complete goods go to A-15 or A-16. |

### A-36 Inventory and stock correction

| Relapse | What happens |
|---|---|
| AB | Inventory interrupted: Counting level remains stored, continuation at any time; movements during the count are recorded and counted. |
| FE: Difference | Correction only with justification and admin level 3 ([41](41-architektur-sicherheit-pruefung.md)); BESTAND_KORRIGIERT. |
| OK | Inventory list in the BuErf package ([12](12-buchfuehrung-bmd.md)). |

## 11. Delivery: A-15 delivery, A-16 package

### A-15 Delivery with own tour

**Steps:** Tour planning → Mail with time window → Ride with live tracking → Transfer with QR code (variant A) and signature ([09]](09-lieferung.md)) → TRANSFER, transfer of risk.

| Relapse | What happens |
|---|---|
| AB by customers | Move the date until 12:00 in the account; then by phone. Cancellation only after A-06. |
| TO: Driver is late | Live tracking shows the new time; over 30 min delay: automatic message to the customer. |
| FE: Customer not found | Photo of the place, message, new appointment. After the second unsuccessful attempt: Pick up in the office or parcel delivery at the expense of the GTC (O-91). |
| FE: surrender rejected (damage, wrong goods) | Goods return, RECUREMENT with photos; replacement or cancellation, costs are PPC. |
| FE: QR code not readable | Variants B, C or numeric code ([09](09-lieferung.md)). |
| FE: Local setup fails | Partial handover: Goods handed over, performance "Furnishing up, new date; invoice only after completion of the performance or as partial invoice (proposal). |
| OK | UEVERAGE; invoice (A-17); for private persons, the withdrawal period starts. |

### A-16 parcel shipping

**Steps:** Shipment at the parcel service `beabsichtigt` → Label → End of day → Status messages (Webhook or (see page 4 of this Official Journal) → delivered.

| Relapse | What happens |
|---|---|
| AB | Delete shipment as long as it is not at the end of the day; after that only return. |
| Zu: no status message 3 working days | Request at the parcel service; after 7 working days request for research, task. |
| FE: Package service not available when creating | `unklar` → Synchronization via the Idempotency key (the simulator in ShopTest checks exactly that, [31](31-schnittstellentests-risiko.md)), never a second label without comparison. |
| FE: inaccessible, return | Return goods to PPC; customer is asked: send new (costs according to the terms and conditions) or cancellation with refund. |
| FE: lost, damaged | Replacement to the customer immediately (risk bears with private PPC until the transfer), damage report to the parcel service parallel. |
| OK | PAKET_ZUGESTELLT according to the parcel service; for private people the withdrawal period starts. |

## 12. A-17 invoice and e-bill

| Relapse | What happens |
|---|---|
| FE: Error in an invoice | An invoice will never be changed: cancellation invoice (credit) and new invoice, both in the journal ([12]](12-buchfuehrung-bmd.md), [40](40-ausfallmodell-integritaet.md)). |
| FE: Peppol shipping fails | `unklar` → Matching at the access point; invoice is always in the account as PDF/A. |
| FE: Signature or timestamp not available | Invoice will not be issued until ppc-signer is available; queue in PostgreSQL, task after 1 h. |
| OK | ACCOUNTS _ RECEIVED (SELLING), NOTICE (A-28), due date begins. |

## 13. Return processing: A-18 revocation, A-19 return, A-20 refund, A-31 RMA

![Return and refund](../../diagramme/19_rueckgabe_erstattung.png)

### A-18 Revocation (return to FAGG)

**Steps:** Cancellation button "Revoke contract at the foot of each page, without registration, or mail, telephone, letter → Form (name, order or contract number, mail) → no account data or change of payment method → "Revoke" → immediate receipt confirmation with PDF (§ 13a FAGG) → RUECKTRITT_ERKLAERT → A-19 Withdrawal and A-20 refund.

| Relapse | What happens |
|---|---|
| AB | Customer withdraws the revocation: only with the consent of PPC (the withdrawal is a unilateral declaration and has immediate effect); admin task. |
| REFERENCES: deadline expired | The button accepts the declaration anyway and confirms receipt; ppc-core checks the deadline and suggests acknowledgment or rejection (requirement) because the deadline is up to 12 months longer if the information is not provided (§ 12 FAGG). |
| FE: Order number unknown | Explanation is still stored and confirmed; task "Assign". A revocation must not fail due to a typing error. |
| FE: Company revoked | No legal right of withdrawal; reply with notice and offer of return according to the rules of PPC (Ch. 10). |
| OK | Withdrawal is recorded, refund period (14 days) runs. |

### A-19 Return and complaint

**Steps:** Login in the account or via support → Pick-up costs against purchase value → Pick-up or disposal → Unit verification → Credit ([10]](10-rueckgaben-guthaben.md)).

| Relapse | What happens |
|---|---|
| AB | "Abort return until collection. |
| ZU | The goods are not delivered within 30 working days (maximum 7 weeks) or Pick-up twice unsuccessful: Return expires by e-mail (O-91); the right to withdraw is unaffected, but the refund may be withheld until the goods are received (Section 14 (3) FAGG). |
| FE: Goods damaged or incomplete back | Impairment only if it exceeds the examination (§ 15 FAGG); deduction based on photos; problem before reimbursement. |
| FE: Data carriers with customer data | only with an erasure order or return to the customer; never resold without a note ([10]](10-rueckgaben-guthaben.md)). |
| OK | DETAILED; Unit tested: Resale, RMA (A-31) or disposal. |

### A-20 Refund

**Steps:** Determine amount (sales price, proportional discounts, original delivery costs in case of withdrawal) → Customer credit → Payment by bank transfer (standard if agreed) or via the original payment method ([42]](42-geschaeftsregeln-ablaeufe.md)Section 1).

| Relapse | What happens |
|---|---|
| ZU | Task 3 days before the end of the 14-day period; monitoring counts refunds close to the deadline. |
| FE: Stripe refund `unklar` | Comparison, never second refund without comparison (G-03). |
| FE: Card expired | Stripe usually transfers the refund to the new account; fails it, referral after request. |
| OK | The following are the following: REFUNDS_EXPRESENTED; mail. |

### A-31 Complaints with supplier (RMA)

| Relapse | What happens |
|---|---|
| ZU | Reminder in the admin app if the supplier does not respond (proposal: 10 business days). |
| RD: rejected | Unit back; decision to resell as a return, spare part or disposal; costs in the yield per unit. |
| OK | DELIVERY GOODS or Exchange (new serial number linked). |

## 14. A-21 Warning and customer lock

![Remark and lock](../../diagramme/20_mahnung_sperre.png)

**Steps:** due → Day 3 friendly reminder → Day 14 1. Warning → Day 28 2. Notice with announcement of the lock → day 35 Customer lock (order stop, in case of contracts performance lock after [19](19-abos-hosting.md)) → after collection or depreciation after the admin's decision ([08](08-zahlung.md)).

| Relapse | What happens |
|---|---|
| AB: Payment is due | Each step ends immediately; lock automatically removed (KUNDE_ENTSPERRT). |
| AB: Customer contradicts the claim | Recall for this demand stopped, task (checking publicity). |
| ZU | each stage is a time limit in the time-limits. |
| FE: Mahnmail rejected | A-28; the reminder is in the account; from the 2nd of the month on. Notice additional letter (proposal). |
| Partial payment | Mahnstuf remains, amount reduced. |
| OK | Claim balanced or written off (REQUIREMENTS_SCRIPTED, Admin Level 3). |

A customer lock immediately affects all open cash registers (K-01) and orders before acceptance (acceptance blocked, task).

## 15. A-22 Subscription and hosting

![contract: subscription and hosting](../../diagramme/21_vertrag_abo.png)

**Steps:** Conclusion in the shop (Article with contract template) or by offer → with private consent to early start → confirmation of contract PDF/A → daily billing → renewal, change, termination → end with data return ([19]](19-abos-hosting.md)).

| Relapse | What happens |
|---|---|
| AB at the end of the year | like cashier (A-05); a contract is created only with acceptance (A-06). |
| AB: Private resignation | Proportional payment at early start (§ 16 FAGG); A-18. |
| AB: Termination | "Cancel contract in the account with one click, instant confirmation with end date. Remove until the end date possible (CALLING_TOCELLATION). |
| REGIONAL RENEWAL | Recall before the termination of the notice period; without notice the contract is extended according to the contract. |
| ENTERPRISES | Data return deadline according to contract; then deletion with protocol (A-32), hardware return at colocation with appointment. |
| FE: Payment is not possible | A-21, power stop from 2. reminder with time limit; **Data remain**"Power stays at Colocation. |
| RD: Index adjustment | Announcement with deadline; customer can terminate according to contract. |
| FE: Upgrade during ongoing billing | Proportionally accurate for the day; downgrade to the end of the period. |
| OK | CONTRACT_ENDED, data returned or deleted, last invoice paid. |

## 16. A-23 offer and A-24 quick order

### A-23 Offer

**Steps:** Request (even without an account, ALTCHA, maximum 3 per mail and day) → Offer valid for 14 days → over 1,000 € or with note first Release in the admin app → Shipping → Acceptance via link → Shopping cart with secured prices → Cashier (A-05, K-04).

| Relapse | What happens |
|---|---|
| AB | Customer rejects (link "No interest") or forfeits. |
| ZU | OFFER_STOP; Acceptance afterwards opens a shopping cart with current prices and the reference to the change (like 6.3). |
| FE: offer price below minimum surcharge | Offer goes to the release before shipment. |
| FE: Goods no longer available upon acceptance | K-07 in the register. |
| OK | OFFERS → Order. |

### A-24 Quick Order (Mail, CSV, API)

Create all three ways **only one shopping cart draft**; is always ordered in the cash register (A-05). This automatically applies to all back-falls of the cash register.

| Relapse | What happens |
|---|---|
| ZU | Design link 7 days; after that, the design remains in the account until the customer deletes it. |
| FE: unknown article number, quantity unreadable | Line in the draft as "not recognized" with original text; nothing is guessed. |
| FE: Mail from unknown sender | only hint to the sender, no draft; admin informed. |
| FE: CSV too big, formulas | Rejection with reason; only article number and quantity are read. |
| OK | Design in the shopping cart; the admin is informed about mail orders. |

## 17. Catalogue and Price: A-25 Import, A-26 Price Release

**A-25 Imports:** Distributor's price list → Check (format, plausibility) → Calculation → Protection rules (±5 % against the last manual release of reference price, minimum surcharge) → automatic publication or A-26 → `NOTIFY` Empties the price cache in ppc-core → static pages are being created (seda).

| Relapse | What happens |
|---|---|
| ZU: List is not available | Articles of the distributor are displayed after 48 h as "availability is checked" (proposal); prices remain. |
| FE: File broken or half | whole import discarded (a transaction), old status remains, task. |
| FE: unplausible jump (price 0 or more than 20 % against current price, since 1.0.28) | never automatically published, A-26; only this article, the rest of the run continues. |
| FE: seda pages not created again | Cashier calculates new anyway (K-03); monitoring reports outdated price versions. |
| OK | PRICE_EXCLAIMER with price version; current cash registers see the change in the next audit. |

**A-26 Manual price release:** Admin Level 3 (passkey or clearance session up to 15 min, [41](41-architektur-sicherheit-pruefung.md)). Not released after 24 h → the old price remains; if the purchase price has risen and the minimum surcharge has fallen below, the article is set to "temporarily not available" until the decision has been taken (**Decided 9.12.2026, O-94**), so that it is not sold with loss. The price release is an open point on the admin page and as a ticket ([48]](48-admin-aufgaben-lager-lieferanten.md)).

## 18. Operation: A-27 monthly closing, A-28 messages, A-29 write stop, A-30 release, A-32 deletion, A-33 support

### A-27 Monthly closing and handover to the tax consultancy

| Relapse | What happens |
|---|---|
| PORT: monthly export not released | The task is to remember the 5th and 10th of the following month; the UVA deadline (15th of the next month). |
| FE: Voting Stripe, Bank, Journal does not open | Export locked, Difference list as task; no export with known difference. |
| FE: correction after export | only as a correction book in the new month with reference; the old export remains unchanged in the WORLD. |
| OK | Pass the BuErf package and seal it in the WORLD ([12](12-buchfuehrung-bmd.md)). |

### A-28 Notifications

| Relapse | What happens |
|---|---|
| ZO: M-Con does not accept | Repetition by distance (1, 5, 15, 60 min), then task. |
| RD: rejected (Bounce) | Task; Note in the account "Your mail address is not available"; legally important messages are always in the account. |
| OK | MAIL_ANNOMEN, if known MAIL_ZUGESTELLT. |

### A-29 Write stop and change of the write node

![Stop writing](../../diagramme/22_schreibstopp.png)

If the synchronous standby D2 is not synchronous for more than 60 s, D1 stops the writing ([40]](40-ausfallmodell-integritaet.md)). For customers, G-07 applies. Switch to D2 **Manual** with fencing and new generation number.

| Relapse | What happens |
|---|---|
| AB | Admin can stop the change until D1 is sealed off. |
| ZU | Status page shows the stop after 2 min; alarm to Wolfgang immediately. |
| FE: both knots gone | Restore from D3 (WAL archive), then sync with Stripe, Bank, Package Service and Mail output for all operations that are after the last archived stand. |
| OK | The report is available in the register. |

### A-30 Release and Relapse

First Tuesday of the month, 20:00 ([36](36-release-zyklus-rueckfall.md)). Relapse to the pre-version if the acceptance tests fail after the start. Database changes are therefore always **in two steps** built (first expand, a version later clean up) to run the pre-version with the new schema. Current cash registers only notice that the cash register is being recalculated.

### A-32 Data deletion and storage

Time limits and classes in [39](39-datenklassen-loeschung.md). Relapse: Data with legal retention (7 years BAO) will be **locked** instead of being deleted; a deletion request will then be answered with justification. A extinguishing run that fails is not repeated quietly, but reported as a task.

### A-33 Support Ticket

Tickets run via the ticket system ([11](11-support-nachverfolgung.md)). Relapse: Ticket system not accessible → Mail input remains valid and is subsequently accepted; response times after operating hours (SV-21).

## 19. A-34 and A-35: Connections to safety and manufacturer's obligations

| Triggers in A-34/A-35 | Effect on other processes |
|---|---|
| Callback or safety warning to a product ([44]](44-herstellerpflichten-konformitaet.md)) | Article immediately locked → K-02 in all open cash registers, orders prior to acceptance receive a task, units already delivered are found via serial number and journal and the customers informed. |
| Vulnerability in own software (SW-xx, [46](46-lieferkette-sicherheitsnachweise.md)) | Release except for the series possible (A-30); notification to customers with affected version. |
| Security incident (VF-xx) | can cause a write stop (A-29); reporting obligations with deadlines according to NIS-2 or CRA in [44](44-herstellerpflichten-konformitaet.md). |
| Packaging notification, deposit (P-xx, [45](45-ppwr-verpackung.md)) | Deposit for reusable boxes is kept in the cash register as a separate line once O-90 is decided. |

## 20. Tests of relapses

Each relapse in this chapter receives at least one test scenario in [tests/scenarios.md](../tests/szenarien.md). The new scenarios are: **RF-01 ff.** (return) and are used with the simulators from ShopTest (virtual bank, virtual parcel service, [31](31-schnittstellentests-risiko.md)) and a controlled clock, so that deadlines run from days to seconds.

| Nr. | Scenario | Procedure |
|---|---|---|
| RF-01 | Price increases between checkout-open and click; customer accepts | A-05 |
| RF-02 | Price increases; customer moves the position to a new order list; product value falls below 100 €; delivery type changes to parcel; customer must confirm again | A-05 |
| RF-03 | Price drops, value of goods falls below 100 €, total price increases due to parcel costs: confirmation necessary, no indication alone | A-05 |
| RF-04 | Action code expires at midnight while the cash register is open | A-05 |
| RF-05 | Two colleagues order the same company budget at the same time | A-05, A-07 |
| RF-06 | Double click on the order button, also with 2 browser windows | A-05 |
| RF-07 | Stripe page closed; after 30 min it expires; after 24 h the order expires; reservations are free | A-09, A-06 |
| RF-21 | Customer with immediate acceptance ordered 3,000 € on account: no PPC release, immediately TERMS OF REFERENCE, GTC/ARA/electronic delivery confirmed | A-05, A-06 |
| RF-08 | Webhook never comes; reconciliation process finds the payment | A-09 |
| RF-09 | The advance payment is made on 4 April. Paid working day: credits and mail with two options | A-10, A-12 |
| RF-10 | Company release expire after 14 days | A-07 |
| RF-11 | Company sharing necessary and PPC sharing afterwards: order, mails | A-07, A-08 |
| RF-12 | Purchase price increases during company release by 8%: selling price remains fixed | A-07 |
| RF-13 | Package service does not respond when creating: no second label | A-16 |
| RF-14 | Revocation with wrong order number: confirmed, task | A-18 |
| RF-15 | Refund for expired card | A-20 |
| RF-16 | Payment during the 2nd year of the contract. Warning: lock is not set | A-21 |
| RF-17 | Write stop during checkout: shopping cart remains, nothing is loaded | A-29, A-05 |
| RF-18 | Customer lock during an open cash register | A-21, A-05 |
| RF-19 | Callback of an item with open cash registers and orders | A-35, A-05 |
| RF-20 | Release with relapse during open cash registers | A-30 |
| RF-22 to RF-33 | Supplier change, no supplier, minimum stock, open points with ticket, O-94 ([48]](48-admin-aufgaben-lager-lieferanten.md) Section 7) | A-13, A-26 |

## 21. Decisions and open points from this chapter

| Nr. | Question | Status |
|---|---|---|
| O-91 | Time limits | **Decided 9.12.2026:** Session as long as active, maximum 12 hours, shopping cart ends with the session (specified 01:59); cash level 30 min; stripe 30 min; online order 24 h; advance payment 3 working days; PPC release 2 working days; return 30 working days (maximum 7 weeks); delivery 2 attempts |
| O-92 | The first is the "Ausnahme". Release | **Decided 9.12.2026:** yes; additional customers with **Immediate acceptance** (normal cash register with GTC, ARA note, electronic delivery, then immediate automatic acceptance on account or SEPA collection) |
| O-93 | Price during release | **Decided 9.12.2026:** Price is fixed with the order button and does not change until release |
| O-94 | "Temporarily not available" if the minimum surcharge is below and the price is not released (A-26) | **Decided 9.12.2026:** yes; all admin decisions as open points with ticket ([48](48-admin-aufgaben-lager-lieferanten.md)) |

Co-author: OpenAI Codex
