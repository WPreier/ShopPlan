> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/04-dienste-api-mcp.md)

# 04 Services, APIs and MCP

> **Binding (since 1.0.5):** Meetings are held in PostgreSQL instead of Redis (decree O-80). State-changing views only via POST; links from mails open a confirmation page. The backsliding of payment pages works without a session cookie via a signed backsliding token ([42](42-geschaeftsregeln-ablaeufe.md)Section 9). Idempotency permanently in PostgreSQL ([40](40-ausfallmodell-integritaet.md)).

## Entrance via sedat, blocks from `sedat-kern`

All public names, including APIs and MCP servers, run over **sedat as the only public entrance** (O-60, [28](28-eingang-sedat-cluster.md)) sedat ends TLS, checks limits and time limits per route and distributes them to the services on the internal network. The services (`ppc-edge`, `ppc-payhook`, `ppc-mcp`, tannbru) haben **no ports accessible from the Internet**. For the internal TLS connection and common security modules they bind the versioned Crate **`sedat-kern`** from the sedat repository (no local clone, [41](41-architektur-sicherheit-pruefung.md)):

| Block | where he works |
|---|---|
| TLS 1.3 with rustls and aws-lc-rs, X25519MLKEM768 preferred, X25519 as relapse | public in sedat; internally between sedat and services via `sedat-kern` |
| ACME DNS-01 with ARI | sedat for all public names; internal names under your own domain also via DNS-01 |
| Limits: connections, header, height, time limits | per route in sedat |
| Rate limits and IP lock | per IP in sedat; per account in ppc-core (PostgreSQL) |
| Audit log as JSONL, Prometheus values | sedat and every service |
| Community law, EC internal market, free movement of persons, free movement of persons | each service |
| Self-testing (`tls_pq_kx` u. a.) | sedat and every service at the start |

a security correction in sedat; or `sedat-kern` comes with a version jump in all services (match in each release, Test SEC-06).

## Model of each service behind sedat

1. Listens only on the internal network, TLS about `sedat-kern`, own limits in addition to those of sedat.
2. Strict verification of origin and referer for forms, rate limit per account, ALTCHA for forms that attract bots.
3. Fixed schemes for all fields, unknown fields are rejected.
4. call ppc-core via TLS 1.3 (PQC) with **HMAC-signed request** (keys per service, timestamp, nonce, idempotence keys), according to the pattern of the M-Con API. The services do not keep business data.
5. Pages with data (account, shopping cart, checkout, confirmation) renders ppc-edge server side with askama in frame layout ([03](03-webseiten-seda.md)).
6. Each process has a defined termination, a time limit and a fault with proper completion ([47]](47-ablaeufe-rueckfaelle.md)).

![By ordering](../../diagramme/02_anfragefluss.png)

## ppc-edge: modules and endpoints

All under `konto.ppcshop.online`.

| Module | Path | Purpose |
|---|---|---|
| account | `POST /registrieren` | Access according to [53](53-vertriebsphasen.md) check, create account, confirm email, set up passkey or second factor (obligation) |
| | `POST /anmelden`, `/anmelden/passkey`, `/mfa` | Passkey, or password + TOTP |
| | `GET /konto` and bottoms | Customer file ([20](20-kundenkonto.md)) |
| | `/konto/benutzer` | Company users and roles |
| | `/konto/alarme`, `/konto/newsletter` | Manage, lock, delete alarms and newsletters |
| | `POST /konto/auskunft`, `/konto/loeschen` | DSGVO |
| recall | `GET /widerruf`, `POST /widerruf` | **"Revoke contract without notification**: Name, order or contract number, e-mail for confirmation; send with "confirm revocation"; immediate receipt by mail (§ 13a FAGG). Registered customers see the form pre-filled. |
| shop | `GET /api/preise`, `/api/lager`, `/api/prognose` | Customer prices, inventory, delivery forecast |
| | `GET /suche` | Full text search and filter, server-remote; the AI-answer from `ppc-ki`, as soon as completed ([34](34-ki-lokal.md)) |
| | `POST /warenkorb` | add, change, remove; variants; packages |
| | `GET /warenkorb/{token}` | Add to cart prepared by MCP |
| | `GET /kasse`, `POST /kasse/bestellen` | Cash register and "Order payment" |
| | `POST /angebot` | Request for quotation |
| | `POST /rueckgabe` | Log in return |
| | `GET /sendung/{id}` | Timeline of order and shipment |
| | `POST /kompatibel` | Compatibility check |
| alarms | `POST /alarm`, `POST /newsletter` | Registration with double opt-in ([21](21-marketing.md)) |
| | `GET /bestaetigen/{token}` | Confirmation link |
| delivery | `/zustellung/*` | Delivery API for the delivery page in the browser (passkey session) |
| | `GET /q/{token}`, `POST /q/{token}` | Signing page for the recipient (QR code, [09](09-lieferung.md)) |

## ppc-payhook

Own process under `pay.ppcshop.online`. Checks the origin and signature of each connected provider according to its contract. Before booking, ppc-pay asks the status of the associated provider. Rate limit, size limit, only shared feedback paths. The phase lock for new payments does not interrupt any old feedback.

## Meetings and notification

| Subject | Transposition |
|---|---|
| 2nd meeting | Random ID 256 bit, cookie `__Host-ppc`, Secure, HttpOnly, SameSite=Strict, only on `konto.ppcshop.online`; Contents in PostgreSQL (`kurz.sitzung`; O-98: 2 min after farewell without subsequent request, otherwise 1 h without life signs, max. 12 h |
| CSRF | SameSite=Strict, Origin exam, tokens in forms |
| Notification | **Passkey preferred**; alternatively password (Argon2id, matching to list of leaked passwords) plus TOTP; ten recovery codes |
| Account lock | increasing waiting time per account and per IP; mail to customers |
| Cookies | only the session cookie after registration. It is technically necessary and does not need consent (§ 165 para. 3 TKG 2021). The reference to this is given every time you register. No banner. |
| Direct customers | PPC invites you to purchase invoices personally. Alternatively, PPC records the order in the admin app. |

## Cash in detail

1. **Type of customer and address** Determine the tax, delivery types and payment methods according to the standard table in [01](01-anforderungen.md).
2. **UID Level 2 test** via FinanzOnline (return of VIES) at companies. Result saved with time and query ID.
3. **Country of residence** for private customers with subscription or hosting (OSS-proof, [12](12-buchfuehrung-bmd.md)).
4. **Payment methods with discount**: Each payment method shows its discount for exactly this shopping cart (per item, category and customer, [08](08-zahlung.md)).
5. **Supply forecast** for each position and for the whole shopping cart.
6. **Mandatory information** completely before the button: § 4 FAGG, warranty notice, right of withdrawal or. Exception, in the case of services and subscriptions, the request at the beginning before the expiry of the withdrawal period ([19]](19-abos-hosting.md)).
7. **Price Review**: If a price differs from the side price, the customer confirms the difference.
8. **Order** produced in **a transaction of ppc-core**:
   - Order (and the contract with subscription/hosting)
   - Document number
   - SELL event over `journal.buchen()` in the same transaction ([06]](06-journal.md))
   - Payment order

   ppc-edge will not show the confirmation until ppc-ledger has acknowledged the application (target below 1 second). If the receipt is not received, the customer will see "Order received, confirmation will follow by mail". The order is still stored safely.
9. **Confirmation** via M-Con: PDF/A with order data, GTC, withdrawal instructions and sample form. The hash of the .eml goes to the journal.

## MCP servers `ppc-mcp`

Own process under `mcp.ppcshop.online`, Streamable HTTP, **without notification**. Each answer bears source and time.

| Tool | Contents |
|---|---|
| `produkt_suchen` | Gross and net price hits, delivery forecast, link |
| `produkt_details` | technical data and all mandatory information as on the page |
| `vergleichen` | up to four products side by side |
| `paket_details` | Components and price of a package |
| `kompatibilitaet_pruefen` | fits product A to product B or to configuration |
| `liefergebiet_pruefen` | Postcode: delivery, parcel or only collection |
| `lieferprognose` | Estimated delivery date for product and quantity |
| `warenkorb_vorbereiten` | creates a separate order list draft without reservation and provides a link `konto.ppcshop.online/warenkorb/{token}` (valid for 7 days). Takeover only after permission check, with current prices in the meeting basket. **Only in the shop is bought** with all mandatory information and the order button. |
| `ticket_uebergeben` | **Stub** for handover to the ticket system; responds with the contact path ([11]](11-support-nachverfolgung.md)) |

Rules:
1. No personal data, no orders, no order status via the public MCP.
2. Rate limits per IP; large answers are provided page by page.
3. **Later:** Order interface for corporate customers via a **own signed MCP access** (Request signed with company key, release per company). Not part of Start 1 and 2 (O-31).
4. Test tools are available only in `ppc-test-mcp` ==References==

Co-author: OpenAI Codex

For write stop [40]:](40-ausfallmodell-integritaet.md). Without permanently confirmed input no positive Webhook result. IF-11 uses the separate [M-Con-contract]](https://github.com/WPreier/PPCShop/blob/main/docs/schnittstellen/m-con.md).
