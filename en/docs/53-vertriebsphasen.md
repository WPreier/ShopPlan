> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/53-vertriebsphasen.md)

# 53 Distribution phases and payment release

Default by Wolfgang Preier of 16.12.2026, completed on 16.12.2026 evening (ShopPlan 1.0.33: Private also with bank transfer and SEPA, card, Klarna and PayPal via Stripe); 1.0.34: also company credit cards via Stripe, no mPAY24 (O-108) · Co-authors: OpenAI Codex (1.0.32), Claude (1.0.33, 1.0.34)

This sequence replaces the earlier planning "Stripe first", the shift from mPAY24 to the app and the exclusion of PayPal. For access and payment types, this table also applies to older examples in schedules, diagrams and tests. The technical stages from [17](17-umsetzungsplan.md) remain as references. Internal Start 0 is not a sales phase.

| Start | Who can order in the webshop? | Permissible payment methods of the new group | Technical assignment |
|---|---|---|---|
| Phase 1 | Personally selected, already known direct customers by PPC | **Purchase on account only** | Stage 1a |
| Phase 2 | Additional registered and confirmed corporate clients after registration | **Invoice, direct transfer, SEPA direct debit, credit card via Stripe** | Stage 1b |
| Phase 3 | Additional information and private customers | **Direct transfer and SEPA direct debit** without online limit; **Card, Klarna and PayPal via Stripe** until and including **1.000,00 € gross per order** to start | Level 2 |

The unlocks complement each other. After phase 3, the invoice will be retained by the direct customer. A company account does not receive any private payment methods. A person with multiple permissions selects the shopping context before the checkout. Recalculate prices, taxes, availability, discounts, allowances and approval for changes. No tacit reclassification.

## Phase 1 · Invitation and invoice

Before invitation, inventory data according to [20](20-kundenkonto.md) and compare AP-14. H1/H2 before AP-18 and before release 1a, BaFG test before first relevant offer.

1. PPC sets the customer or selects the existing data set, checks the billing address, sets the payment target and personally releases the web access. No public registration. Invitation unique, temporary and revocable. A mere link is not enough to order.
2. Customer confirms access after [20](20-kundenkonto.md), registers, checks the shopping cart and delivery method and sees "Buy on account with due date. PPC can still record on behalf of a customer without web access.
3. The core checks open claims, barriers and order limits. After acceptance delivery follows in accordance with the agreed conditions without prior payment. Invoice with payment reference, bank transfer after invoicing, bank reconciliation, open items and, where appropriate, reminder form an operation. An EPC QR on the invoice is not a second cashier option.
4. Stop order in case of invoicing, display reason and contact. No redirection to a payment provider. This phase must work without their accounts, plugins and web hooks.

"Direct customer" describes personal release. The status as a consumer or entrepreneur remains separate. A personally known private buyer also passes through the information, withdrawal and reimbursement procedures provided for him already in phase 1. General retail registration only opens in phase 3.

## Phase 2 · Company registration and registration

Company registers, confirms contact and sets up the registration. Document company affiliation, representation rights and UID or alternative PPC verification according to Chapter 20. A UID alone does not qualify for representation. No company order until confirmation. Take over existing direct customers only after assignment to the correct company account, receive history.

| Selection | Condition for settlement | Error path |
|---|---|---|
| Invoice | Invoice purchase released, payment destination and possibly. Discount visible | In the case of a lock, offer only other permitted company paths |
| Direct transfer | Prepayment with EPC-QR and unique reference, dispatch by assigned receipt | Lack or unclear reference to the test |
| SEPA direct debit | Confirm procedures under O-110 and bank contract before activation. Valid company mandate, released withdrawal through the bank, prior information and due date documented | Recall mandate blocks entry, return debit opens claim again |
| Credit card via Stripe | Stripe payment page only with cards (all card stamps that stripe for PPC unlocks, e.g. B. Visa, Mastercard, American Express; for companies no Klarna and no PayPal), check amount and order version, check confirmed payment; **no online limit** for confirmed companies, only cumulative order limit | Cancelling allows new attempt only after status clarification |

## Phase 3 · Public sale

Laufkundschaft can freely use the catalogue and register as a new customer without invitation. The confirmed notification according to SV-01 remains valid for the purchase. A guest purchase without an account is not introduced.

**Payment methods for private persons (default 16.12.2026 evening):**

| Selection | Resolution | Border |
|---|---|---|
| Direct transfer | Prepayment with EPC-QR and payment reference, dispatch after assigned bank receipt, payment method discount [08](08-zahlung.md) | no online limit, only cumulative order limit |
| SEPA direct debit | CORE mandate of the customer, transfer via the bank (pain.008), advance information; back debit opens the claim again and locks direct debit until clarification | no online limit, only cumulative order limit |
| Card (credit and debit cards, wallets) | Stripe | 1,000,00 € gross |
| Klarna | on Stripe | 1,000,00 € gross |
| PayPal | on Stripe | 1,000,00 € gross |

**A card provider for all phases (decisions 16.12.2026, O-108):** Companies also pay in phase 2 with credit card via Stripe; mPAY24 is not applicable. Card, Klarna and PayPal all run over **Stripe** with a single plugin `pay-stripe`; a contract, a webhook way, a payout and fee comparison, a BMD account. In the shop they appear as separate options; the stripe payment process is saved using the actual chosen method. Whether Stripe for PPC in Austria unlocks Klarna and PayPal and which Klarna variants (immediately, 30 days, installments) are offered, V-02 (O-107) clarifies. If a method is not available via Stripe, it will remain blocked until Wolfgang decides on his own contract.

### Two independent tests

* **Online limit** for card, Klarna and PayPal via Stripe, 100,000 Eurocents each at the beginning, including VAT, shipping and surcharges after effective discounts. The total gross order value is decisive before the settlement of balances, partial payments or advance payments. In Eurocent, calculate from the binding order revision. No allocation of an order to several payments to circumvent. The limit does not apply to credit cards of confirmed companies via Stripe, SEPA direct debit, direct transfer or invoice. Those who buy above the limit can pay as a private customer by direct transfer or SEPA direct debit.
* **Cumulative order limit** after [42](42-geschaeftsregeln-ablaeufe.md) test. K-17 remains mandatory even if accepted immediately (O-92). A customer release can exceed this limit, but never cancels the online limit. 600 € open plus 500 € new purchase requires a release at 1,000 € customer limit. 1,000.01 € new purchase remains blocked with card, Klarna and PayPal also with release; transfer and direct debit remain possible.

About the online limit before ordering explain how much the amount is too high. Offer direct transfer or SEPA direct debit, change basket or enable non-binding inquiry to PPC. No payment method is allowed, no binding order, no payment request and no automatic invoice. Log value, start of validity, release and version when later on changing the start limit. Continue to process old reconciliation and refund orders according to their original payment reference.

### Joint technical acceptance

The same decision applies to Web, Admin, App, API and MCP. Check again when loading the cash register, before accepting the order and immediately before creating a payment attempt. An old session, a shared link or a repeated job may not activate a newly locked number type. Allow only one open payment attempt per order. If the result is contradictory or delayed, stop delivery and first check externally.

Matching the separate access data, test environment, payment references, fees, withdrawals and refunds per provider (bank, stripe). Old feedback and repayments must also work for disabled new purchases. Check success, cancellation, double message, time out and return to the BMD test account for each released route. In the event of a relapse, only new purchases of the affected phase will be blocked. Support, withdrawal, claims and refunds remain available.

The [Roll samples]](52-beratung-terminplan.md) are valid per phase. The cases PH-01 to PH-18 in [Test catalog](../tests/szenarien.md) complement existing payment cases. For each combination of role and payment method, a separate automatic test is performed. Try again all previous phases before each extension.
