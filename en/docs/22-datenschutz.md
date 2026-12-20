> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/22-datenschutz.md)

# 22 Data protection

> **Binding (since 1.0.5):** Binding data classes and deadlines: [39](39-datenklassen-loeschung.md).

## Principles

1. Only necessary data; personal data separated from the journal (pseudonym) `customer_ref`).
2. No disclosure to third parties except for the performance of the contract (payment, parcel service) and to tax consultancy.
3. No cookies except the session, no third party statistics services, fonts themselves hosted.
4. The optional local AI processes required content of customer requests and emails according to chapters 34 and 41. No customer data in vector memory or training.

## List of processing activities (Art. 30 GDPR)

| Processing | Data | Purpose | Legal basis | Country |
|---|---|---|---|---|
| Customer account | Name, company, addresses, mail, phone, UID, passkey keys, users and roles | EC countries, economic statistics, statistics | Article 6(1) (b) | – |
| Order and delivery | Order data, delivery address, signature, photo at relocation, location at handover | Treaty, proof | (b), (c) (storage), (f) (proof) | Package Service |
| Payment: | Payment method, IBAN, mandate, payment status, balances, acceptance of reimbursement | Contract | lit b | Stripe (also for Klarna and PayPal), bank |
| Customer app (later) | Device tokens for push, app version, operating system | Notifications | lit a (push), lit b | Apple (APNs), Google (FCM) |
| Live tracking | Location of the tour every 5 minutes with open delivery page, alarm places of the customer | Information to the recipient | lit b; alarm places lit a | – |
| Time recording, GPS (transmitters, employees) | Working time, site tracking during use, customer, activity | Arbeitszeitaufzeichnung, Leistungsnachweis | (AZG), (b); for employees, the agreement on the company or the agreement on the company's activities. Consent (O-54) | – |
| Password safe | Customer location access data, call log | Access on behalf of the customer | lit b | – |
| Accounting | Documents, bookings | Legal obligation | lit c | Tax advice |
| Mahmouding, lockdown | open posts, reminders | Claim | lit b, lit f | if applicable. Collection |
| UID and OSS evidence | UID inquiry, proof of residence | Legal obligation | lit c | FinancialOnline |
| Contracts, hosting | Contract data; customer data on hosted systems | Contract; order processing | lit b; Art 28 | – |
| Newsletters, alerts | Mail, proof of consent, desired prices | Advertising, information | lit a | – |
| Tickets | Request, reference | Support | lit b, lit f | Ticket system (own system) |
| Server Logs | IP (shortened after 24 h), time, path, user agent | Community policy, EC countries, economic statistics, statistics | litf | – |
| Contact form | Name, mail, message | Request | lit b, lit f | – |
| Data erasure, disposal | Serial number, deletion log | Proof | lit b, lit c | Disposal |
| List of installations (B2B subscription), external equipment | Equipment, serial numbers, date of purchase, source, maintenance contracts, users and locations registered by the customer, quarterly reports | Contract; for customer data order processing | lit b; Art 28 (AVV R-25) | – |
| Zero Touch Reorder | Code | Contract | lit b | – |
| AI offer configurator | Request text, tool calls, design (90 days), without registration without personal reference except IP | Offer, traceability | lit b, lit f | – (local) |
| Delivery rule | Delivery address, postal code, travel time, own delivery rule | Community law, EC Court of Justice, EC Court of Justice | lit b | – |
| Account confirmation | Phone number, WhatsApp message with code, way and time of confirmation | Protection against order fraud | lit b, lit f | WhatsApp (Meta) only on the WhatsApp route (O-69) |
| Request for quotation without account | Name, Company, Mail, Phone, Shopping Cart | Offer | lit b | – |
| Mail Order | Mail content, sender | Shopping Cart Draft | lit b | – (local AI) |
| AI search | Search text (without reference to the person saved) | Search | litf | – (local AI, no transfer) |
| Evaluation | Penguins, text, selected display name, purchase reference | Information to other customers | lit a | public |
| Accessories evaluation | only item pairs from orders, without personal reference | Proposals | litf | – |

## Deleted periods

**Decides 7.12.2026 (O-78):** The binding time table and the deletion rules are exclusively available in [39]](39-datenklassen-loeschung.md). The previous table in this section is omitted. For the location of the delivery, a data protection impact assessment must be made before level 3 (V-30). The local AI processes customer mails and requests and is listed in the processing directory ([41]](41-architektur-sicherheit-pruefung.md), section 10).

## Order processing

| Role | With whom | Contract |
|---|---|---|
| PPC as processor | Hosting customers (hosting, managed service) | Article 28 of the Treaty on European Union as part of the Treaty ([24]](24-rechtstexte.md)) |
| PPC as responsible | Stripe, Klarna and PayPal (as far as Stripe is responsible for its own) | Providers' data protection agreements |
| | Apple, Google (Push services, stores) | Platform conditions; push content without personal data |
| | Mail delivery if an external provider is used | Contract |
| | Package Service | own responsible person, no AV |
| | Tax advice | Tax advisers, own responsibility (professional law) |

## Rights of the parties concerned

Information as download in the account, correction in the account, deletion of the entire account at any time in the account or by request (in the meantime; only mandatory documents remain), objection to advertising without query, data portability as JSON and CSV. Deadline one month; each request will be recorded.

## Data protection impact assessment

Before any site processing in stage 3 DSFA according to V-30 and labour law clarification O-54 complete. Evaluate the location points and handover certificates generated during the tour separately. No location registration without clearance.

## Data breakdown

Notification to the Data Protection Authority within 72 hours, notification of high risk parties; procedure in the Operations Manual.

Co-author: OpenAI Codex
