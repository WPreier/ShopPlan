> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/08-zahlung.md)

# 08 Payment and receivables

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-09 to A-12, A-21).

## Principles

1. Phase 1 only personally activated direct customers on account. Phase 2 additionally registered companies with invoice, direct transfer, SEPA direct debit and credit card via Stripe. Phase 3 additionally running customers and private customers with direct transfer and SEPA direct debit without online limit as well as card, Klarna and PayPal via Stripe up to and including 1,000 € gross per order.
2. No cash. The release matrix in [53](53-vertriebsphasen.md) also applies to repetition and supplier change.
3. For each payment type only **Discounts** The company is not allowed to charge any surcharges (§ 56 para.
4. Card data never touch PPC: the payment service providers show their hosted payment pages.
5. Online payments run through the **Payment API `ppc-pay`** (Rust) with a **Plugin per payment service provider** (Default 7.12.226, see below). The assignment may only be changed within the released payment methods.

## Payment methods by marketing phase (16.12.2026)

| Number type | Weg | Für | Cost (list prices, check before contract) |
|---|---|---|---|
| Invoice | Bank receipt with payment reference after invoicing | Phase 1 Direct customers, Phase 2 | Account management |
| Direct transfer | Prepayment with EPC-QR and bank reconciliation | Phase 2 Companies | Account management |
| SEPA direct debit | Company mandate and pain.008 via the bank, release proceedings before phase 2 according to O-110 | Phase 2 Companies | O-14 |
| Credit card (all brands that unlock Stripe for PPC) | **Stripe** (`pay-stripe`) | Phase 2 Companies without online limit | V-02, O-108 |
| Direct transfer, SEPA direct debit (CORE) | as with companies, client's mandate | Phase 3 Run and private, without online limit | O-14 |
| Card, Klarna, PayPal | **Stripe** (a plugin) `pay-stripe`) | Phase 3 Running customerele and private up to 1000 € gross | V-02, O-107 |
| Client credit | The amount of the loan shall be the amount of the loan or loan. Payout, no standalone new cash option | no settlement in phase 1, later only in the approved ways | none |

The online limit applies to the entire order including tax and shipping after discounts, before credit. Above 100,000 cents card, Klarna and PayPal are blocked; direct transfer and SEPA direct debit remain possible. No breakdown or manual exception. The release below concerns exclusively the cumulative order limit.

## Order limit per customer

Each customer has a **Ordering limit** (Standard **1,000 € gross, cumulated about open orders, open receivables and new shopping cart**, [42](42-geschaeftsregeln-ablaeufe.md); changeable per customer in the admin app). The customer orders freely to the border. The order is accepted, but only after **Release by PPC** confirmed and paid or delivered (RELEASE REQUIRED, _REGISTRATION, _REGISTRATION). The customer already sees this in the shopping cart ("over 1,000 €: Release necessary, answer usually within a working day"). The release gives PPC with passkey in the admin app; rejected orders are cancelled free of charge. In addition, a **Limit per article** and a customer where it is necessary (e.g. ==References==

## Payment API and plugins (default 7.12.226)

**Occasion:** mPAY24 offers its interface as SOAP. For Rust there is no maintained SOAP library; you would have to write the client by hand. Therefore, the payment interface is **Split**:

| Part | Task | Language |
|---|---|---|
| **Payment API `ppc-pay`** | only entity that knows ppc-core for online payments: Create payment, request status, receive notification (via ppc-payhook), read payouts and fees, Idempotence, Journal events, Pay type discounts, switch per payment type | **Rust** |
| **Plugins**, one per payment service provider | translate the payment API into the provider's interface (REST, SOAP, ...) | **Any language**, z. B. Rust for Stripe, C# (.NET has a built-in SOAP client) for mPAY24; no Python, no PHP |

**Plugin protocol:**
1. Each plugin is a **own process** with own system user on the app VM. It's talking to `ppc-pay` on a **Unix Socket** with **JSON** (Request/Reply, versioned, e.g. B. `pay-plugin/1`). No network port to the outside, no access to the database.
2. Commands: `faehigkeiten` (what types of payment); `zahlung_anlegen` (amount, currency, reference, return addresses → address of the provider's payment page), `status` (reference → paid/open/broken/rebooked), `benachrichtigung_pruefen` (raw Webhook data → verified result), `auszahlungen` (Time period → withdrawals and fees).
3. **Refunds:** `erstattung_anlegen` (payment reference, amount, currency, `erstattung_id`, reason) and `erstattung_status`; each plugin must be able to (correction 1.0.5, [42](42-geschaeftsregeln-ablaeufe.md)).
4. The provider's access data only gets the respective plugin (systemd-Credentials); `ppc-pay` She never sees.
5. `ppc-pay` checks each plugin response against your own status query before payment_ENGESANGEN arises. A faulty or crashed plugin only blocks its payment methods; the cash register then shows the remaining ones.
6. There is a test **Simulator plugin** ([31](31-schnittstellentests-risiko.md)), which can replicate any behavior.
7. The protocol is versioned; `ppc-pay` always speaks the current and previous version (return, [36](36-release-zyklus-rueckfall.md)).

**Order:**
1. Phase 1 does not require an online provider. Phase 2 starts with credit cards via `pay-stripe`, parallel to the bank paths (O-108: no mPAY24).
2. Phase 3 unlocks the same plugin card, Klarna and PayPal for private users (decision 16.12.2026). Activation by method after acceptance including refund and reconciliation.

The stripe run down is an example. Check technical details and status transitions for each provider separately.

### mPAY24 (not applicable, decision 16.12.2026, O-108)

Credit cards run across stripe in all phases. The following information will only be left as a relapse if Stripe is not available for PPC.

- Provider: mPAY24 GmbH, today part of Unzer (documentation "Unzer Austria (mPAY24))"). Supports Visa, Mastercard, Maestro, eps, Direct Debit, Wero and other procedures according to documentation.
- Connection: Forward to the mPAY24 payment page (PayPage) as a whole page, no iframe. The interface is SOAP-based; it is **not** built in Rust, but as a plugin `pay-mpay24` (C# expected).
- Confirmation: notification to `ppc-payhook`, continue to `ppc-pay` and the plugin, after that own status query.
- Card data never touch PPC here either.

## Discounts per payment type

| Property | Rule |
|---|---|
| Levels | Standard per payment type, different per article group, per article and per customer; more specific level gains |
| Form | Percentage or amount, with maximum amount |
| Display | **everywhere**: Product page ("with transfer € 8.30 cheaper"), package page, shopping cart, cash register, offer, invoice (skonto) |
| Invoice | Discount on payment within time is a discount of the payment method bank transfer |
| Journal | each discount individually in the event SALE |
| Calculation | Minimum premium is applicable before payment method discount, minimum gross margin according to all benefits ([42](42-geschaeftsregeln-ablaeufe.md)) Payment costs are included in the surcharge, not in the price of production |

## Stripe Process

1. The cashier shall transfer: `ppc-pay` and the plugin `pay-stripe` a checkout session, the customer pays on the page of Stripe.
2. Stripe reports via webhook `ppc-payhook`; the signature checks the plugin.
3. `ppc-pay` asks about the status of Stripe's plugin before payment_ENGESANGES is made. Double webhooks prevent permanent clarity (`anbieter`, `ereignis_id`) in PostgreSQL ([40]](40-ausfallmodell-integritaet.md)).
4. Refunds preferred as a transfer when agreed; otherwise via stripe to the original payment method (see below and [42]](42-geschaeftsregeln-ablaeufe.md)).
5. Payouts and fees read ppc-core daily. Stripe is a separate account in the accounting.

## SEPA via EBICS

**Transition to EBICS (O-14 not until 2027, proposal O-87):** `ppc-bank` reads and writes the same files without EBICS. The account statement is downloaded daily as kamt.053 from George and uploaded to the admin app (level 2 of admin security); the reconciliation runs like with EBICS. Direct debits and remittances generated `ppc-bank` as pain.008 or pain.001; Wolfgang uploads her in George and releases her there. Uploading the same file twice is detected and rejected by the message ID.

`ppc-bank` EBICS 3.0 speaks to Sparkasse (further banks later). The EBICS keys are bank keys and not their own PKI. They are located on the app VM as encrypted file, the activation is done once via the bank's INI letter (V-04).

| Task | Message | Timer |
|---|---|---|
| Account statement, receipts | chamt.053 (day), chamt.054 (individualavis) | multiple times a day |
| Submit direct debits | pain.008 | daily, with advance according to maturity |
| Retransfer of balances, supplier payments (optional) | pain.001 | daily; release in the admin app with passkey |
| Rechargeable notes | chamt.054 and pain.002 | multiple times a day |

**Mandate:**
- Creditor identification number of PPC (apply to the OeNB, V-13).
- Mandate online in the account (CORE) with mandate reference, date, IBAN, name; MANDAT_REPRESENTED. B2B mandates must also confirm the customer's bank.
- Pre-notification with amount and date by mail, deadline according to GTC (e.g. 2 days instead of 14).
- Cancellation at any time in the account; MANDAT_WIDERRUFEN.

## Transfer procedure

1. The invoice and cash register show an EPC QR code with IBAN, amount and purpose (invoice number with check digit). **Determined 9.12.2026 (Wolfgang Preier):** Numbers of receipts have 6 digits (`RE-2027-000001`). Die **Payment reference** consists only of digits: circle letters as decimal ASCII codes (R = 82, E = 69), year, 6-digit number, before 2 test digits according to ISO 7064 MOD 97-10 as with the IBAN (test digit = 98 − (number · 100 mod 97)). Example `RE-2027-000001` → `9382692027000001`; Check: the first two digits to the end, rest mod 97 must be 1. It applies equally to bank transfer, card payment (description) and SEPA direct debit (use) and is explained in the shop FAQ (PPCShop) `docs/zahlungsreferenz.md`, `oeffentlich/faq/zahlung-referenz.md`).
2. ppc-core compares camt inputs via the reference, otherwise via amount and name as a proposal.
3. Discount is accepted if the deadline is met, otherwise a residual claim remains.
4. In the case of advance payment, the delivery is released.

## Reminds

| Stage | Date (proposal) | Contents | Costs |
|---|---|---|---|
| Remind of payment | 3 days after maturity | Friendly, EPC-QR | none |
| 1. Warning | 14 days after maturity | Deadline 7 days | Companies: 40 € flat rate (§ 458 UGB) |
| 2. Warning with notice of blocking | 28 days after maturity | Reference to lock and power barrier | Interest on late payments |
| Lock | 35 days after maturity | see below | – |
| Handing over to collection or attorney | Decision in the admin app | – | – |

Interest on late payments: Companies 9.2 % points above the base rate (§ 456 UGB), Private 4 % (§ 1000 ABGB). All deadlines are recruitment. Each reminder is a document (PDF/A) and creates MANDING_REPRESENTATION.

## Customer lock-out in case of non-payment

| Lock | Effect |
|---|---|
| Purchase of invoices blocked | Phase 1 no order, only remaining permissible routes in phase 2 |
| Order lock | no new orders; account, receipts and revocation remain available |
| Performance lock (Abo, hosting) | The service is provided after notice (deadline according to contract, e.g. 7 days); data are retained; colocation: access and grid is blocked, electricity remains ([19]](19-abos-hosting.md)) |

Locking automatically sets ppc-core according to rule or PPC manually; each lock and unlock is a journal event with reason. After payment is received, the system will be automatically unlocked.

## Repayments

| Case | Procedure |
|---|---|
| Repayable credit (SEPA) | Account open again, bank charges as receivable (in case of fault), mail to customers, mandate is blocked after two debits; RUECKLASTSCHRIFT |
| Card Rebooking (Stripe Disputes) | Automatically compile receipts (order, proof of handover, mails) from the journal and submit them to the admin app; monitor deadline; CALLS FOR CARD |

## Repayments and disbursements

**Default (6.12.2026):** There is a **Client credit**. ==References== This is the case in the case of a return, withdrawal or credit (GUTHABEN_ZUGANG). **Normally it is transferred back to the customer's bank account** (SEPA via pain.001, release with passkey, GUTHABEN_ASSESSMENT). From phase 2 onwards, credits can only be credited within the limits of the released methods (GOODS_UMPLOYMENT). **Correction 1.0.5:** The former rule "no refund is made on mPAY24 or Stripe". Retransfer is the preferred way, if permitted and agreed; otherwise, the original provider will refund. The balance is never a prerequisite for a legal repayment ([42](42-geschaeftsregeln-ablaeufe.md)Section 1).

| Case | Transposition |
|---|---|
| Customer has paid by bank transfer or direct debit | Retransfer to the account from which or to which was paid; same means of payment, § 14 FAGG fulfilled |
| Company customer, no matter which type of payment | Retransfer to the company account stored in the account |
| **Private customer has paid with card, klarna or PayPal (via Stripe)** | § 14 (1) FAGG requires the same payment method in the event of a withdrawal, unless it is **expressly agreed otherwise** and the customer will not incur any costs. Therefore: Only in a separate process confirmed by passkey after the withdrawal, the customer gives his IBAN on the desired change on transfer and expressly confirms "refund to my bank account" (REFUNDING WEG_REFUND). If he does not choose, PPC shall refund the original payment method through the provider actually used (`erstattung_anlegen`), O-49 is done with it. |
| Deadline | Cancellation: no later than 14 days after receipt of the declaration (§ 14 FAGG); otherwise according to the GTC |
| IBAN test | Name and IBAN are checked before disbursement (recipient check by the bank, if available through EBICS) |
| Balances | does not expire, never cash, at any time free of charge; visible in the account with all movements |

## Security

1. Keep access data from Stripe and the bank separately on the App-VM as systemd-credentials or encrypted files.
2. Webhook input only via `ppc-payhook`; Signature and status check.
3. The number of test accounts and the number of test accounts per provider is the same as the number of test accounts. Simulator for staging.

Co-author: OpenAI Codex
