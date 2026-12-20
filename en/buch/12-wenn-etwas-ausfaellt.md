> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/12-wenn-etwas-ausfaellt.md)

# 12 If something fails: Relapses for each process

**The most important thing in one sentence:** For each of the 36 processes in the shop, it is specified beforehand what happens when the time is over, the error and the correct completion, and this is tested.

## The four outputs

| Output | Question | Principle |
|---|---|---|
| **Cancel** | What if the customer stops? | What was not yet binding disappears; what was binding is balanced (storn, credit), never deleted. |
| **Timeout** | What if nobody reacts? | Each waiting state has a time limit and a fixed sequence. |
| **Error** | What if something breaks? | The shop explains technical errors with solution; technical errors stop instead of making nonsense. |
| **Conclusion** | When's it ready? | When all parts (contract, payment, delivery, invoice, archive) are finished and everything reserved is cleaned up. |

![Relapse pattern](../../diagramme/15_rueckfall_muster.png)

## Three rules that make everything easier

1. **Everything can happen double without double the effect.** Each step has an identifier. If he comes twice (double click, double message), the database notices this and does nothing new.
2. **Never repeat blindly.** If PPC triggers something at the bank or at the parcel service and no answer comes, no one knows if it worked. The state is then called **"Unclear**. Instead of just doing it again (and perhaps paying twice), **asks** After a match with the partner. If this is not settled within 24 hours, a person will get a job.
3. **Every reservation is done.** Goods, vouchers, budget: everything that is recorded for an order has an expiration date.

The principle of "equalization instead of deletion" has been in computer science since 1987 under the name **Saga** known [T-29].

## If the database has problems

The data are in a database (**PostgreSQL**) on two computers in the **two different rooms**: D1 writes, D2 writes every change simultaneously with [T-08]. In addition, everything is copied continuously into an archive (D3).

Can't write D2 for more than 60 seconds, **Stops** D1 writing (write stop). Save nothing for a short time than save something that would be lost in the next failure. Customers can keep looking; anyone who wants to order sees "We are not saving anything right now. Your shopping cart will be retained.

![Stop writing](../../diagramme/22_schreibstopp.png)

## Tested, not just written down

The tests are carried out on the following test(**RF-01 to RF-20**), for example: "Price drops, value of goods falls below 100 €, total amount increases due to package costs: the customer must confirm. **Controlled clock** (Chapter 17).

## Note

- Four outputs for each sequence: cancellation, timeout, error, closure.
- If there is uncertainty, ask for it instead of repeating it.
- Do not save short as wrong.

## To reflect

1. You click on "Pay," in an app, and the screen freezes. What should the app do when you're back online?
2. Why are two database computers in the same room less secure than in two rooms?

**More precisely, in the plan:** [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md)[Novelty N-07](../neuheiten/N-07-rueckfall-vertrag.md).
