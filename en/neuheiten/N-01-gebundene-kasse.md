> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/N-01-gebundene-kasse.md)

# N-01 Bound cash register with check chain and change dialog

Part of the conveyor kit ([Overview](README.md)). Plan 1.0.14, 9.12.2026. Deepening: [Ch. 47, section 6](../docs/47-ablaeufe-rueckfaelle.md).

## 1. Executive Summary

In an online shop, between displaying the cash register and clicking on "Order with payment obligation" often minutes, sometimes hours. During this time, prices, stocks, promotions, budgets and clearance limits change. Die **Cash in hand** each order binds to exactly the version that the customer has seen (the **Cash position** with checksum), checks all rules in a fixed **Test chain** new and shows every deviation including all **Consequences** The Commission has already taken a decision. The customer decides per position: accept, delete, move to an order list, change quantity, delete everything or request a quote. After that, the whole chain is recalculated until nothing is open.

## 2. Problem

- **Small dealer with distributor goods** have many price changes: PPC expects up to 10 price changes per item per day ([Ch. 07]](../docs/07-import-preis.md)). With 1,000 articles, this is up to 10,000 changes a day.
- **Consequences are invisible:** A *sunk* price can push the value of the goods below a shipping limit and increase the total amount *(for PPC: less than 100 € package instead of free delivery). An increased price can blow up a company budget and trigger a release.
- **Right:** Consumers must see the total price with all costs immediately before ordering and the order button must indicate the payment obligation (Art. 8 para. 2 [EU-VRRL], § 8 [AT-FAGG]). An order at a price other than the price shown is a dispute.
- **Simultaneousness:** Two employees of a company order the same monthly budget at the same time; two browser windows order the same basket.

## 3. State of the art

- Widened open source shop systems recalculate the shopping cart with each change. Shopware 6 provides problems as a list `errors` The product is returned to the shopping cart. For example, for storage limits or invalid action codes [T-31], [T-32]. The instructions are displayed individually; a presentation of the **Follow-up chain** (Price → Shipping method → Costs → Budget → Release) is not described there.
- Payment providers limit only the life of the payment page (strip: 30 minutes to 24 hours [T-14]); what the shop indicates before that remains the business of the shop.
- Databases provide line locks for simultaneous access [T-12]; this is craft tools, not ready-to-use cash register logic.
- **According to our research of 9.12.2026** (solicited: open source shop systems with order bound to the displayed stand, checksum, complete recheck including B2B budget and supplier order limit and customer dialog per position with "move to order list") is ours **none** open source implementation, which brings these parts together.

## 4. Solution

1. **Cash:** Each displayed cash register is a numbered version with checksum over all lines, costs, taxes, discounts and test results. It's 30 minutes.
2. **Test chain K-01 to K-20** in fixed order: account, item, price, offer price, quantity, scale, availability, mandatory additional service, promotional code, voucher, minimum coverage fee, delivery team, delivery area, delivery costs, date, tax, payment method, company budget, supplier order limit, mandatory information. Each step delivers *in order*, *Note*, *Confirmation necessary*, *Reinforcement* or *Redirection (Reinforcement)*.
3. **Rule "every line counts":** If any cost line or total amount rises, it needs confirmation, even if the trigger was a price reduction.
4. **Change dialog:** old and new value, difference, reason, consequences in plain text; possibilities per position and for everything.
5. **Whole chain new** after each decision; a cycle is excluded because the chain only calculates forward.
6. **Order in a transaction:** Chain new with line locks on budget, limit, vouchers, inventory; Compare checksum; only if equality occurs, the order is made with reservations (every one with expiration time) and journal event. The payment page will only be created after that.
7. **Discontinuation and time:** Cancelation leaves nothing; expired cash registers are recalculated; double-click and second window do not create a second order.

Charts: [Cash](../../diagramme/13_kasse_ablauf.png)[Price change](../../diagramme/14_kasse_preisaenderung.png).

## 5. What's new about it

1. The order is binding on a **Checklist of the displayed cash register** instead of to the shopping cart.
2. **Follow-up chain** as part of the ad: the customer sees not only "price changed", but what happens with shipping, tax, budget and release.
3. Rule **"Every line counts** "Price down = good"
4. **"Move to Order List** as an equivalent answer to a price change (spending on buying without losing the need).
5. **B2B budget and supplier order limit in the same test chain** like consumer obligations, with line closures against double consumption.

## 6. Benefits

- **Customers:** No surprises, fewer abortions from mistrust, clear decisions.
- **Distributor:** no disputes about prices, less cancellations, no losses due to outdated prices.
- **Other micro-enterprises:** the test chain is reusable as a library; the rules are data, not wired.
- **Europe:** practical implementation of the consumer information according to [EU-VRRL] and the price information according to [EU-OMNIBUS] (lowest price of the last 30 days for reductions, [AT-PRAG] § 9a).

## 7. Level of maturity and work packages

TRL today **2** (concept described), objective **7** (tested in real operation at PPC) [T-30].

| Work package | Cost (estimate) | Decrease |
|---|---|---|
| Cashstand, checksum, Ordering in a transaction | 1 week (week 9 of the plan) | RF-06, RF-17 |
| Test chain K-01 to K-20 as standard library | 1.5 weeks | Scenarios UK, RF-01 to RF-05 |
| Change dialog and order list | 0.5 weeks | RF-01 to RF-04, accessibility |
| Timetable and reservations | 0.5 weeks | RF-07 |

## 8. Risks and limits

- More hints can also bother customers; therefore the chain strictly distinguishes between clue and confirmation.
- The recheck costs calculation time; for 100 orders per day (quantity scaffolding, [Ch. 01](../docs/01-anforderungen.md)) is uncritical, for large shops a performance test would be necessary.

## 9. Openness

Apache 2.0. Rule library in Rust without dependence on PPC data; interface: shopping cart in, cash register with results out.

## 10. References

Chapter [42](../docs/42-geschaeftsregeln-ablaeufe.md), [47](../docs/47-ablaeufe-rueckfaelle.md), [08](../docs/08-zahlung.md), [09](../docs/09-lieferung.md), [35](../docs/35-verkauf-firmenfunktionen.md). Sources: [EU-VRRL], [AT-FAGG], [EU-OMNIBUS], [AT-PRAG], [T-12], [T-14], [T-31], [T-32] in [source directory]](../quellen/README.md).
