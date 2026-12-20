> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/42-geschaeftsregeln-ablaeufe.md)

# 42 Rules and procedures (corrections 1.0.5)

The priority for payment methods and phases [53](53-vertriebsphasen.md). Cumulated customer sharing cannot cancel the online limit of 1,000 € gross for Card, Klarna and PayPal via Stripe.

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (all, especially A-05 and A-06).

New in 1.0.5 (test RV-001, RV-008, RV-031 to RV-060). Where earlier chapters say otherwise, this chapter applies.

## 1. Refunds (RV-001)

§ 14 (1) FAGG requires reimbursement in case of a withdrawal **by the same means of payment**except for the consumer who has: **expressly agreed otherwise** and he will not be charged with any expense. The previous requirement ‘no refund via stripe or mPAY24' is therefore not always durable and will be replaced:

1. **Preferred** the transfer to the bank account, **if it is permitted and agreed** (Companies always; consumers who explicitly choose to refund my bank account when withdrawing, REFUNDSWEG_REINFREE).
2. **Any payment plugin must be able to refund.** The plugin protocol `pay-plugin/1` gets the commands `erstattung_anlegen` (payment reference, amount, currency, `erstattung_id`, reason) and `erstattung_status`. Partial and multiple refunds up to the amount of the payment are allowed.
3. The refund shall be paid: **either via the original provider or via the expressly agreed alternative**Never about both.
4. **Joint reconciliation:** Before each refund, ppc-pay checks the sum of amounts already reimbursed, back-accounts (chargeback, disputes, return debit) and remittances. If the payment is already booked back, no more will be refunded. A balance bank
5. **Customer credit remains** (a) the following is a general rule: **never requirement** for the fulfilment of a legal claim for repayment. If the consumer does not choose, the original payment will be automatically refunded.
6. **Deadline:** 14 days after receipt of the declaration of resignation. PPC may withhold until the goods are returned or proof of return is available (§ 14 para. 3 FAGG).
7. Refunds follow the pattern for external side effects (Ch. 40): Intention to store, with `erstattung_id` trigger at the provider, save result, at "unclearly synchronize instead of repeat.
8. Refunds up to €1,000 are admin level 3, above level 4 (Ch. 41).

O-49 is answered; the agreement R-41 remains for the desired way bank account.

## 2. Economy free services (RV-008)

The delivery stages and free delivery for customers with acceptance contract **stay**. New is that any free performance **Internally calculated** The

Example: Goods 500 € net with 20 % surcharge results in around 83 € gross profit. A delivery with 2.5 hours of easy travel costs 5 h back and forth; with the internal rate of 75 €/h is the 375 €, plus about 400 km × 0.35 € = 140 €. The contribution of this delivery would be around € –432 (without installation and payment fees). The time value is not a cash issue, but shows the waiver.

**Three calculation levels:**

| Level | Considered |
|---|---|
| Price of production | effective EC, customs, transport, parcel tax (default Wolfgang, unchanged) |
| **Financial contribution** | Cost price + payment fees + discounts + expected returns + **Delivery costs** (Time to and from × internal hourly rate + km × km rate) |
| Business efficiency | additional working time, infrastructure, storage, other costs |

The admin app shows each **Order**, je **Customer** and per **Quarter** the contribution of the cover. If the customer is below zero for two quarters, a task is created "Check customer relationship". A rule is thus **not** automatically changed. Internal hourly rate **75 €/h** and km set **0,35 €/km** (decides 8.12.2026, O-83; electric vehicles; changeable in the admin app).

## 3. Prices

**The margin is not:**

| EK | Addition | VK | Margin |
|---|---|---|---|
| 100 € | 10 % | 110 € | 9,09 % |
| 100 € | 20 % | 120 € | 16,67 % |
| 100 € | 25 % | 125 € | 20,00 % |
| 100 € | 50 % | 150 € | 33,33 % |

```
Aufschlag:  VK = Gestehungspreis × (1 + Aufschlag)
Marge:      VK = Gestehungspreis ÷ (1 − Marge)
```

Chapter 07 continues to expect the list price **Addition**; the protection rule is now **Minimum surcharge** (previously "Minimum Margin") and means the surcharge on the price of production. In addition, a **Minimum gross margin per order after application of all benefits** **5 % of net turnover** (Decision 8.12.2026, O-83).

**Automatic price release:** The limit ±5 % is always applied against the **last manually released reference price** not against the last published price. Several small steps do not add up unnoticed.

**Static pages:** Each published page bears price version and time. **The price, ppc-core, is charged when added to the shopping cart and again in the cash register**; if it deviates, the customer shall provide a notice before the purchase.

**Benefits – terms:**

| Definition | What it is | Tax payable by: |
|---|---|---|
| Discount (product, group, customer, payment method) | Reduction of price | reduces the tax base |
| The code is used to indicate the value of the transaction. B. BlackFriday27) | Limited discount for all | like discount |
| Discount voucher (virtual item number, absolute or percent) | Discount for a customer | like discount |
| **Value voucher** | Payment methods, no discount | Single-purpose or multi-purpose voucher (Guarantee Directive (EU) 2016/1065, transferred to the UStG; precise body checks the tax advice) |
| **Client credit** | Customer's claim to PPC | No tax on production |

**Order and combination:** Product → Group → Customer → Action code or. Discount voucher (maximum one per order) → Payment method. Value voucher and balances are payment and come after. Discounts will be applied to the whole order **Proportionally per net tax rate** distributed in the positions. Bei **Partial delivery and partial return** the discount is deducted proportionally. **Offers** keep their price until the end of their validity (standard 14 days), even if the list price changes.

## 4. Procurement and inventory

> **Binding (since 1.0.18):** The selection rule with **Supplier categories** (preferably, only if necessary, avoid) and the **Storage rules per article** are in [48](48-admin-aufgaben-lager-lieferanten.md). The category comes before the price; the following paragraph applies only to: **within** a category.

**A procurement rule** (replaces the different statements in Chapters 07 and 09): Among the sources which the **promised delivery date** The lowest effective EC wins; does not hold the date, wins the fastest, and the customer is informed. Wolfgang can choose differently in individual cases.

**Distributor is not a warehouse:** Availability at the distributor means: `lieferbar_extern` with delivery time; it counts **not** as own stock, is not invented and not evaluated (Ch. 38 corrected).

## 5. Order, contract, delivery, invoice, payment separately

| Step | Event | Effect |
|---|---|---|
| Ordering the customer | BESTELLUNG_EINGEGANGEN | Customer's offer; confirmation of receipt (no contract yet) |
| Conclusion | AUFTRAG_ANGENOMMEN | Order confirmation; at the order limit only after release |
| ==References== Performance | LIEFERUNG, UEBERGABE | Transfer of risk, start of warranty |
| Invoice | SALE (invoice) | Turnover, supporting evidence |
| Payment: | see below | Balanced receivable |

**Payment status:** `autorisiert` (provider has agreed) → `eingegangen` (provider confirms payment) → `gutgeschrieben` (money on the bank account of PPC) → optional `zurückgebucht`. Shipping is from `eingegangen` allowed; as **final** a payment shall only apply to: `gutgeschrieben` and after the normal period of return.

**Order limit cumulative:** The limit (standard € 1,000) applies to: **open orders + open demands + new shopping cart** together, not per shopping cart.

## 6. Order file with parallel partial states

An order is not a linear sequence. Each mission has a **Orders** With its own partial states:

| Part | States (examples) |
|---|---|
| Contract | received, accepted, cancelled |
| Payment: | open, authorized, received, credited, booked back |
| Procurement | open, ordered, partially arrived, complete |
| Delivery | planned, on the way, partially handed over, handed over |
| Invoice | not created, created, corrected |
| Archiving | standing, sealed in the WORLD |

The file always shows the **Next action required**. The state models are specified in the code; admin display and document are generated from it (Ch. 35).

## 7. Central Task List

Die **Home page of the admin app** is "Open points" (since 1.0.18, with ticket in the IT ticket system and catalog of all types in [48](48-admin-aufgaben-lager-lieferanten.md) Section 2), automatically from all processes: Checking the payment deviation, checking the receipt of goods, recording serial numbers, bundling deliveries, releasing tenders, releasing monthly exports, unresolved payments, deadlines (return, warranty), integrity warnings. Each task links to the relevant order file.

## 8. Mail: accepted is not delivered

| Condition | Source | Meaning |
|---|---|---|
| `angenommen` | M-Con event `sent` (SMTP 250 on your own server) | Shipped |
| `zugestellt` | Acceptance by the recipient's mail server, if reported | Arrived at the consignee |
| `abgewiesen` | Bounce | not arrived; task in the admin app |
| Read | will **not** recorded (no reading confirmation, no tracking pixel) | – |

The journal event is called from 1.0.5 `MAIL_ANGENOMMEN` (previously MAIL_ZUGESTELLT) and will be replaced by `MAIL_ZUGESTELLT` Page 364 Legally important explanations are also in the customer account.

## 9. Web: Forms, Sessions, Scripts

1. **GET only for viewing, POST to change.** Left from mails (double opt-in, unsubscribe, delete alarm) open a page with a button; only the POST works. This way, mail scanners that open links in advance do not trigger anything.
2. **Backsliding of payment pages:** The session cookie remains `SameSite=Strict`. The Backsliding Side `konto.ppcshop.online/kasse/zurueck` does not need a session: it displays the status using a signed, short-lived back-token and then reloads itself (same site, the cookie is sent along). Scenario ZAH-20 tests this with Stripe in Chrome, Safari and Firefox.
3. **Progressive enhancement instead of "everything without JavaScript":** Catalog, search, shopping cart, revocation and account reading go without JavaScript. Passkeys, payment pages of the providers, delivery page and live tracking need JavaScript; this is what is in chapters 03 and 23.
4. **CSV (decides 8.12.2026, O-84):** A CSV file is not considered as checked. Der **registered customer invites them to his shopping cart on the website** high (article number, quantity; size and lines limited, no formulas). He sees the result in the shopping cart and orders as usual. CSV by mail is not available.

## 10. System directory instead of "Digital Twin" (RV-029)

The product is called from 1.0.5 **‘PPC system directory** (Subtitle: Lifecycle and safety overview). It is not a continuously synchronized digital twin in the technical sense. The evaluation per device:

| Status | Meaning |
|---|---|
| Green | supported device, known appropriate update level |
| Orange | Supporting approach or need to update |
| Rot | Critically known vulnerability or end of support reached |
| Grey | Information missing or not verified |

Per device stand **Date and source of the last test** and separately: manufacturer support, installed software status (only if known), known vulnerabilities. "Manufacturer still delivers updates" does not mean "device is up to date". The report does not bear its own hash; examination of the manifesto (Ch. 40).

## 11. Minor inconsistencies and their correction

| Reference | Problem | Correction in 1.0.5 |
|---|---|---|
| 01, 19, O-38 | Rent and leasing in old requirements | Active requirements adjusted; references only as "not offered" |
| 03 | static page can show old price | Section 3 (price version, binding in shopping cart and checkout) |
| 03, 23 | "without JavaScript, against passkeys, payment | Section 9.3 |
| 04 | SameSite=Strict on the back jump | Section 9.2 |
| 04, 05 | GET-Links to be modified | Section 9.1 |
| 05, 34, 35 | pgvector and pg_trgm not in the schema | Chapter 05 added (extensions in its own role, scheme `suche`) |
| 05, 09 | Short-lived QR tokens and permanent labels mixed | Chapter 41 Section 2 (two reference types) |
| 06 | Hash format not specified | Chapter 40 Hash Treaty |
| 06 | Sale before conclusion of contract | Section 5 |
| 07 | Surcharge = margin | Section 3 |
| 07, 09 | cheaper against fastest distributor | Section 4 |
| 08 | 1.000 € per shopping cart | Section 5 (cumulative) |
| 08 | Payment confirmation immediately receipt of money | Section 5 (payment status) |
| 09 | Passkey as device ID | Chapter 41 Section 2 |
| 09 | Print control only on the image | Chapter 41 Section 2 (weekly scan) |
| 11 | `sent` as delivered | Section 8 |
| 12 | 7 years for everything | Chapter 39 (per document type, OSS 10 years) |
| 12 | PDF/A and E-bill equalized | Chapter 40 (one data model, separate tests) |
| 17 | Week 0 calls old plan version | Version specification only in README; `gesamt/erzeugen.sh` Checks balance |
| 22 | GPS without DSFA | DSFA for delivery with site becomes mandatory before start 3 (V-30) |
| 26 | Total test before each rollout against cap. 36 | Chapter 26 refers to Chapter 41, Section 7 (Examination by area) |
| 26 | Apps in the Overall Test | App tests rest until apps are built |
| 30 | Git mirror as fuse | Chapter 41 Section 6 (unchangeable stands) |
| 33 | Samples without overlap protection | Chapter 41 Section 9 |
| 34 | AI without personal data, but reads emails | Chapter 41 Section 10 |
| 35 | CSV not secured | Section 9.4 |
| 36 | Relapse test by version number | Chapter 41 Section 7 (by risk) |
| 37 | Report contains own hash | Chapter 40 (Manifesto) |
| 38 | Distributor as a warehouse | Section 4 |

Co-author: OpenAI Codex
