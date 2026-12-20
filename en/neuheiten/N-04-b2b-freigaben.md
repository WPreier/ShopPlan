> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/N-04-b2b-freigaben.md)

# N-04 Two-stage B2B clearance: Per account release right and cumulative supplier order limit

Part of the conveyor kit ([Overview](README.md)). Plan 1.0.14, 9.12.2026. Deepening: [Ch. 35](../docs/35-verkauf-firmenfunktionen.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-07, A-08).

## 1. Executive Summary

90% of PPC's customers are companies. In companies, people often order someone else than the one who decides. PPCShop connects **two independent releases** in one sequence: **Company** determines which accounts may release orders over a budget (freedom of access per account, visible to all), and the **Dealer** limit its own risk with a **Cumulated order limit** about open orders, open invoices and the new shopping cart. First, the company decides, then the dealer. Prices and stocks during the waiting period are regulated, deadlines are also fixed.

## 2. Problem

- Budget and clearance are usually informal (call, mail) in small businesses without purchasing department and not comprehensible.
- Small traders provide on account and bear a default risk, without credit insurance.
- The person who is allowed to release is often unclear ("May the admin do so?").

## 3. State of the art

Large B2B platforms and purchasing systems know release workflows, often via punchout catalogs (OCI, cXML; provided for later extension X-10 at PPC). Open source shops usually offer B2B functions as fee-based extensions. **According to our research of 9.12.2026** (sought: open source shops with release rights as visible feature per account, equalization of customer admin and dealer admin when releasing, order of company approval before dealer approval and cumulated limit over orders and open posts) is us **none** The Commission has already published a report on the implementation of the Directive, which combines this with deadlines and price protection.

## 4. Solution

1. **Budget:** 0, per employee and month, per company and month.
2. **Right of release** as a feature on the account, deposited with the customer and visible on the "Shares" page for all users of the company; changes are journal events with mail to the owner.
3. **Equivalent:** Decision makers, customer admin and PPC admin (by personal agreement, with GTC clause). First decision is valid; self-release is blocked.
4. **Cumulative supplier limit** (Standard €1,000) about open orders + open demands + shopping cart.
5. **Order:** Company release first, then dealer release; recalculation of the limit when opening (automatic release if meanwhile paid).
6. **Price fixed:** With the order button the price is fixed and does not change until the release; the purchase risk is borne by the dealer.
7. **Deadlines:** Reminder after 2 working days, expiry after 14 days; dealer 2 working days.
8. **Immediate acceptance** for trusted customers: normal cash register with all confirmations, then immediate automatic acceptance on account or SEPA withdrawal, without dealer approval.

Graph: [Shares]](../../diagramme/18_freigaben.png).

## 5. What's new about it

1. Release right as **Visible feature** instead of hidden role.
2. **Merchant admin as equivalent free agent** on behalf of the customer, with proof.
3. **Two risk assessments in order**So the dealer doesn't check what the company refuses.
4. **Price fixed during waiting period** and **Immediate acceptance** as a third way next to the two releases.

## 6. Benefits

Business customers retain control without purchasing software; the trader reduces payment failures; everything is demonstrable. Transferable to every B2B shop of small dealers.

## 7. Level of maturity and work packages

TRL today **2**Objective **7** [T-30]. Implementation in week 8 (account), 9 (cash) and 19 (firms) of the plan; decrease in the UK-22 to UK-28, RF-05, RF-10 to RF-12.

## 8. Risks and limits

The PPC admin clearance needs a clean contractual basis (R-03, [Ch. 24](../docs/24-rechtstexte.md)), the cumulative limit is not a credit check.

## 9. Openness

Apache 2.0; the release model is described and transferable as a data model and state machine.

## 10. References

Chapter [08](../docs/08-zahlung.md), [20](../docs/20-kundenkonto.md), [35](../docs/35-verkauf-firmenfunktionen.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md), [47](../docs/47-ablaeufe-rueckfaelle.md).
