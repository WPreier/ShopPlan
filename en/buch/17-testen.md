> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/17-testen.md)

# 17 Testing: How to find mistakes before customers find them

**The most important thing in one sentence:** PPC tests every process with defined scenarios, including a virtual bank and a virtual parcel service, where errors can be intentionally switched on and the clock can be presented.

## Scenarios

Ein **Test scenario** The result is a situation and the expected result. "Two colleagues order the same budget at the same time – exactly one without approval, the second with company approval. The plan contains hundreds of such scenarios, arranged by areas (sales, payment, delivery, journal, relapses ...) and by importance (A, B, C).

## The virtual bank and the virtual parcel service

You can't test against a real bank what happens if it rejects a file, a direct debit or a message comes twice. Therefore, PPC has **ShopTest** two simulators built:

- the **virtual EBICS bank**: it speaks like a real bank (account statements, direct debits, transfers, error codes as in standard [T-17], [T-18]);
- The **virtual package service**: Registration, shipments, labels, status messages, malfunctions, returns, billing.

Both have a **Control interface**: A test can say "now malfunction" or "present the clock 4 business days before". So you check in seconds whether a prepayment really expires after 3 working days. On 8.12.2026 42 automatic tests ran without errors.

## Test levels

1. **Simulation** (ShopTest),
2. **Partner's test environment** (z. B. Stripe test mode),
3. **controlled decrease** with real money in small amounts.

Before every start and before big changes there is a **Total test** The whole shop.

## Note

- Errors are deliberately created to see if the shop is responding properly.
- A controlled watch makes days seconds.

## To reflect

1. What mistakes would you want to test in a bank?
2. Why is it not enough to test just the case where everything works?

**More precisely, in the plan:** [Kap. 15](../docs/15-tests.md), [Kap. 26](../docs/26-gesamttest.md), [Kap. 31](../docs/31-schnittstellentests-risiko.md)[Scenarios](../tests/szenarien.md)[Novelty N-06](../neuheiten/N-06-simulatoren-bank-paket.md).
