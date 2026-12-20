> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/06-bezahlen.md)

# 6 Payments: card, bank transfer, direct debit, credit, reminder

**The most important thing in one sentence:** PPC offers multiple payment methods, rewards low-cost payment methods with discount, never touches card data and checks every payment with the payment provider.

## The payment methods

| Number type | How it works | Wer |
|---|---|---|
| **Transfer** with QR code | The shop shows a QR code (EPC-QR [T-19]). The banking app reads it, all data is filled out. | all |
| **SEPA direct debit** | The customer allows PPC to debit money from his account once (mandate). Before each debiting comes an advance info. | Subscriptions, companies |
| **On account** | Companies pay after delivery. | Authorised companies |
| **Map, eps, Apple Pay, Google Pay** | through the payment provider Stripe; the customer pays on its side | all |
| **Balances** | The PPC owes the customer money, e.g. - if you have recently returned your medicine, e. g. after a return | all |

There's no cash. PayPal, Klarna and Card run over Stripe, initially up to 1,000 € gross per order; bank transfer and direct debit without this limit. For payment methods, PPC may only: **Discounts** The **Supplements** (§ 56 Abs 3 [AT-ZADIG]). For example, the product page says: "with transfer €8.30 cheaper".

## Why PPC never sees map data

When paying for tickets, the shop guides the customer to the Stripe page. There he enters the map. PPC only receives the message "paid" or "not paid". This message (**Webhook**==References====External links== And because you should never blindly believe news from the Internet, PPC asks about it at Stripe **Once again**.

## What if...?

| Situation | What happens |
|---|---|
| Customer closes the payment page | He can pay again, change the payment method or withdraw the order. |
| Payment page remains open | It expires after 30 minutes (tripe allows 30 minutes to 24 hours [T-14]). The order waits 24 hours, with a reminder after 2 hours, then it goes out. |
| Webhook never arrives | A checkup every 5 minutes asks Stripe. |
| Webhook comes double | The database only knows every message number once. |
| Prepayment does not come within 3 working days | The money ends up in the balance. The customer can order or get it back. |
| Too much transferred | The rest will be credits. |
| Direct debit bursts | The customer is informed; after two placed direct debits will no longer be debited. |

## Warning and blocking

If you do not pay an invoice, you will receive mail at fixed intervals: **Tag 3** a friendly memory, **Tag 14** the first warning, on **Tag 28** the second warning with announcement of the barrier, on **Tag 35** the **Customer lock**. Locked customers can no longer order; with subscriptions and hosting, the service is blocked, the **Data remain** but received. Once paid, the lock ends automatically.

![Remark and lock](../../diagramme/20_mahnung_sperre.png)

## Note

- Pay-type discounts yes, no surcharges.
- Card data never touch PPC; every online payment is checked by the provider.
- Too much or too late money will be paid out and can be paid at any time.

## To reflect

1. Why is it safer to ask the provider for a payment instead of simply believing the message?
2. Why do the data remain in a lock?

**More precisely, in the plan:** [Kap. 08](../docs/08-zahlung.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-09 to A-12, A-21), graphic [payment](../../diagramme/17_zahlung_online.png).
