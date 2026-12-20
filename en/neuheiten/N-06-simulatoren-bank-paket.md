> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/N-06-simulatoren-bank-paket.md)

# N-06 Realistic simulators for EBICS bank and parcel service with controlled clock

Part of the conveyor kit ([Overview](README.md)). Plan 1.0.14, 9.12.2026. Deepening: [Ch. 31](../docs/31-schnittstellentests-risiko.md); Code in the repository ShopTest [E-02].

## 1. Executive Summary

Payments and shipping are the places where a shop loses money when something goes wrong. Testing is difficult: banks rarely offer test access, parcel services only limited. ShopTest contains two open source simulators in Rust: one **virtual EBICS bank** (account statements kat, direct debits and credit transfers pain, return codes as standard, double filing, debits) and a **virtual package service** (Registration with OAuth, shipments with Idempotence key, labels, status messages via webhook, returns, billing, faults). Both have a **Control interface**, with the tests turn on errors and the **Presenting Clock** – Weeks are set in seconds.

## 2. Problem

Relapses (Ch. 47) such as "Webhook never comes," Bank refuses file," Package service does not respond when creating "can hardly be produced specifically against real partners. They'll be left with no tests.

## 3. State of the art

- EBICS is a standard for data transmission between companies and banks, distributed among others in Germany, France, Switzerland and Austria [T-17], with messages according to ISO 20022 [T-18].
- GNU Taler develops LibEuFin with `libeufin-bank`, `libeufin-nexus` (EBICS client) and `libeufin-ebisync` [T-34], [T-35].
- For parcel services, there are sandboxes of the respective providers, not as open, controllable simulators.
- **According to our research of 9.12.2026** (said: open source, controllable simulators of an EBICS bank counter and a parcel service with error recording and controlled clock for shop tests) we do not know any combination of this kind.

## 4. Solution

- `sim/kern`: common clock, error profiles, control API.
- `sim/ebics`: Bank with accounts, chamt.053/054, pain.001/008, pain.002, return codes according to standard, double MsgId technically accepted and technically rejected (DU01).
- `sim/paket`: OAuth token, bearer check, 503 faults, rate limit with retry after, shipments with Idempotency key (409 for other content), label as PDF, day-end, status sequences with double and swapped web hooks, returns, parcel shops, billing.
- 42 automatic tests green (SIM-01 to SIM-16), stand 8.12.2026.

## 5. What's new about it

1. **Error as function**: every documented fault can be triggered by a tax API.
2. **Controlled clock** both simulators, so that deadlines (prepayment 3 working days, reminder 35 days) run in the test.
3. **Same return codes as in the original**so that the shop code runs against the real bank without any change.

## 6. Benefits

Any small dealer who connects EBICS or a parcel service can test its relapses before real money flows. Basis for the scenarios RF-01 to RF-20.

## 7. Level of maturity and work packages

TRL today **4** (validated in the laboratory, tests green), target **7** after matching with real bank and real parcel service (2027, O-14, O-15) [T-30].

## 8. Risks and limits

A simulator is only as good as its template; deviations to the real partner are searched and followed in the acceptance test (test stage T3). Cryptography of the EBICS key is simplified (README in repository).

## 9. Openness

Apache 2.0, Repository ShopTest.

## 10. References

Chapter [31](../docs/31-schnittstellentests-risiko.md), [08](../docs/08-zahlung.md), [09](../docs/09-lieferung.md), [47](../docs/47-ablaeufe-rueckfaelle.md) §20. Sources: [T-17], [T-18], [T-34], [T-35], [E-02].
