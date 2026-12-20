> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/19-abos-hosting.md)

# 19 subscriptions and hosting

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-22).

> **Binding (since 1.0.5):** Rent and leasing are not on offer (O-38). Data Act and DSA must be checked separately for hosting (V-31).

**Default (6.12.2026, O-38, O-62):** Rent and leasing of equipment will be **not** ==References== There are software subscriptions, hosting as a service (stays in the shop), colocation and managed service. The prices for hosting will be calculated later on the basis of the costs of the data center in Wolkersdorf.

## Types of contract

| Art | What the customer gets | Ownership of hardware | Types of customers |
|---|---|---|---|
| **Software subscription** | Use of own software (IT helpdesk, web server, Windows CMS, CMS templates, AI agent hosting), updates, if applicable. Support | – | Company, private |
| **Hosting as a service** | virtual server, storage or web hosting as **Performance** in the PPC data center; no particular device is left | PPC (remains PPC equipment) | Company, private |
| **Hosting – Colocation** | Customer provides the hardware, PPC places space in rack, power, grid, cooling | Customer | Company (private on request) |
| **Managed service** (addition) | Support, updates, monitoring, backup to one of the above | – | Company, private |

## Data model (schema) `vertrag`)

| Object | Contents |
|---|---|
| Contract | Number, customer, type, start, minimum term, extension (automatically by x months), notice period, billing interval (monthly, quarterly, annual), billing in advance or retrospectively, payment method, mandate, status |
| Position | Service (Article or Service), quantity, price, discount, tax rule (Place of Service, OSS), period |
| Value-added | Index (e.g. B. CPI 2020), baseline, threshold, adjustment date, announcement deadline |
| Use values | z. B. Current (kWh), data volume, memory, height units; recording manually or via interface |
| Equipment (schema) `anlage`) | own hosting hardware from PPC (operational resources, not assigned to the customer) and at colocation the devices of the customer as directory |
| Power-block | Date, reason, scope, announcement, cancellation |
| Documents | Contract, service description, SLA, AV contract, handover protocols |

Ereignisse: VERTRAG_BEGONNEN, VERTRAG_GEAENDERT, VERTRAG_VERLAENGERT, VERTRAG_GEKUENDIGT, VERTRAG_BEENDET, LEISTUNG_GESPERRT, LEISTUNG_ENTSPERRT, ANLAGE_ZUGANG, ANLAGE_ABGANG, MANDAT_ERTEILT, MANDAT_WIDERRUFEN.

## Conclusion

1. **In the shop**: Software subscriptions and standard hosting (service, colocation in fixed sizes) are articles with contract template. The customer chooses the term and payment method, confirms the GTC, the service description and, if applicable, the payment method. AV contract.
2. **By offer**: Larger hosting and colocation contracts as well as managed service are created from an offer in the admin app; the customer accepts in the account with order button.
3. **Private customers** receive before the button: term, notice period, total cost of the minimum term, reference to the right of withdrawal and the question whether the service **Start before expiry of the withdrawal period** The Only if expressly requested, it starts immediately; in case of withdrawal, the customer pays proportionally (§§ 10, 16 FAGG). In the case of purely digital content, the right of withdrawal expires only with consent and confirmation (§ 18 FAGG) (examination V-09).
4. Confirmation of contract as PDF/A by e-mail; available in the account at any time.

## Settlement

| Step | Transposition |
|---|---|
| Settlement run | daily: all contracts with due period; invoice per customer and date of reporting (several contracts possible on one invoice) |
| Period of benefit | per position on the invoice |
| Shares | at start, change or end within the period, accurate on the day |
| Use-related | retrospectively with the values recorded |
| Payment: | Only per customer group authorised routes according to [53](53-vertriebsphasen.md); SEPA direct debit remains standard for contracts (companies with mandate under O-110, private CORE mandate), with transfer. Recurring withdrawals only with appropriate agreement and technical clearance. Check every new order again. |
| Preliminary information | Mail before entry ([08](08-zahlung.md)) |
| Tax payable by: | The service place according to the standard table; OSS for e-services to private individuals abroad ([12])](12-buchfuehrung-bmd.md)) |
| Value-added | Adjustment by index at the agreed time, announced by deadline; CONTRACT_TRACTING |

## Extension, amendment, termination

| Process | Transposition |
|---|---|
| Extension | automatically according to contract; reminder by e-mail before expiry of the notice period (for private customers mandatory to check according to § 6 (1) Z 2 KSchG) |
| Amendment | Upgrade immediately proportional; downgrade to the end of the period |
| Termination | **in the account with one click** (to terminate the contract), confirmation immediately by mail with the end date; also by mail or letter |
| End | The data are returned to the Deletion (deleting by contract), return of hardware to Colocation; CONTRACT_ENDED |

## Non-payment of benefits

1. ==References== Notice, period of contract (proposal 7 days).
2. Lock: Software subscription and hosting blocked (stay data), Colocation: access and network locked, power stays, hardware is not removed.
3. Cancellation automatically after receipt of payment.
4. Termination by PPC after further period according to GTC.

## Operation and obligations

| Subject | Transposition |
|---|---|
| Description of the service and SLA | Availability, maintenance windows, reaction times, securing, adhesion per product ([24]](24-rechtstexte.md)) |
| Order processing | In hosting and managed service, PPC processes customer data: AV contract pursuant to Art. 28 GDPR is concluded with the contract. For pure colocation without access usually not necessary (test V-09). |
| Data centre | own Proxmox clusters from PPC |
| Device file | Colocation devices of the customer appear in the customer file ([20](20-kundenkonto.md)) |
| Accounting | Hosting hardware is PPC's fixed assets (normal asset accounting, no lease or lease contracts) |
| Own software | CRA requirements, update commitment per product ([14](14-sicherheit-pqc.md)) |

Co-author: OpenAI Codex
