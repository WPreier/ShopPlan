> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/N-07-rueckfall-vertrag.md)

# N-07 Relapse contract for business operations

Part of the conveyor kit ([Overview](README.md)). Plan 1.0.14, 9.12.2026. Deepening: [Ch. 47](../docs/47-ablaeufe-rueckfaelle.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md).

## 1. Executive Summary

Software usually describes the way when everything works. Der **Relapse contract** requested for **any** Business sequence four predetermined outputs: **Cancel** by the customer, **Timeout**, **Error** (technical, partner, technical) and **correct closure**. ==References====External links== Each step can be repeated, each reservation with expiry date, never repeat blindly, but ask the partner for it) and each relapse an automatic test. PPCShop describes 36 processes from registration to the end of the month.

## 2. Problem

Unclear intermediate states are the most common source of double payments, lost orders and blocked goods. In small companies, this is only noticeable when a customer calls.

## 3. State of the art

- The pattern of the **Compensation steps** The term "Sagas" is used in the following descriptions:
- Zahlungsanbieter bieten **Idempotence key** [T-16].
- Workflow engines (open source and commercial) execute processes, but do not prescribe which relapses have a sequence **must:**.
- **According to our research of 9.12.2026** We do not know any open source shop software whose specification for **any** The four types of relapses with deadlines, journal events and test scenarios are defined in a binding manner.

## 4. Solution

1. **Terms and four types of relapse** (AB, ZO, FE, OK) for all procedures equal.
2. **Basic rules G-01 to G-10**: Idempotency by clarity in the database, business data and journal in a transaction, external effects in three steps (`beabsichtigt` → `bestätigt`/`abgelehnt`or `unklar` and comparison), expiration date for each reservation, visibility for the customer, cancellation always possible, behavior at write stop, recheck before every binding step, human as last instance, communications as own process.
3. **Time limits table** in one place.
4. **Catalogue A-01 to A-36** with relapse table per expiration.
5. **Test scenarios RF-xx** against simulators with controlled clock (N-06).

Graphics: [Return pattern](../../diagramme/15_rueckfall_muster.png), [Overview](../../diagramme/12_ablaeufe_uebersicht.png).

## 5. What's new about it

1. Relapses as **Compulsory part** any sequence description, not as an exception in the code.
2. **Uniform language** for customers, developers, auditors and reviewers.
3. **Link** of expiration, deadline, journal event, customer notification and test.

## 6. Benefits

Less errors in operation, verifiable quality for conveyors and examiners, transferable as a template to any business software.

## 7. Level of maturity and work packages

TRL today **2** (Full specification), objective **7** [T-30]. Implementation spread over all module weeks; time-limits and reconciliation in weeks 2 and 9.

## 8. Risks and limits

A catalog must be maintained; therefore, if a chapter contradicts the catalog, it is an error that will be fixed in the next version.

## 9. Openness

The specification (Ch. 47) is available under CC0 and can be used as a template.

## 10. References

Chapter [47](../docs/47-ablaeufe-rueckfaelle.md), [40](../docs/40-ausfallmodell-integritaet.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md). Sources: [T-16], [T-29].
