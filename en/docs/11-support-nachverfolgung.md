> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/11-support-nachverfolgung.md)

# 11 Support, Mails and Tracking

## Tickets via the ticket system

Tickets are available in the **external ticketing system** Page 3 The shop does not run its own ticket management. He only knows the connection between ticket and customer, order, contract or device (schema `ticket`).

| Entrance | Weg |
|---|---|
| Contact form | tannbru → M-Con → P.O. Box, the ticket system processed |
| Customer account | "Question about this order / device: ppc-core passes to the ticket system with customer number, order, serial number |
| Mail, phone | directly in the ticket system |
| MCP | Tool `ticket_uebergeben` (Stub, see below) |
| Admin decisions (since 1.0.18) | every open point of the admin page creates a "Admin Decision" ticket; the IT Ticket ID is stored for each associated admin action and is used as a link "IT Ticket <ID>“ angezeigt; entschieden wird im Shop, danach schließt der Shop das Ticket automatisch als erledigt (über `PATCH /tickets/{ticket_id}` with status `erledigt` and comment, translated into 1.0.20) ([48](48-admin-aufgaben-lager-lieferanten.md) Section 2.3) |

### Ticket interface (O-24, implemented in 1.0.20)

The opposite side of the IT ticket system has been built since 9.12.2026 (version 1.0.20 of this plan). The shop speaks a small, versioned HTTP interface in **both directions**. Wolfgang Preier enters the keys on both servers; they never stand in the Git.

**Shop → Ticket system** (base `/api/v1/partner/shop`, only these routes, all signed):

| Call | Contents | Answer |
|---|---|---|
| `GET /health` | – | `status: ok` (checks accessibility and signature) |
| `POST /tickets` | `shop_ref` (1–64 characters, unique, idepotency), `kunde` with `nummer` and optional `name`, `kategorie` (`admin_entscheidung`, `bestellung`, `kunde`), `prioritaet` (`P1`–`P4`), `betreff`, `text`, optional `bezug` (`art`, `id`, `url`, z. B. Order B-77) and `fristhinweis` (date). Unknown fields are rejected. | 201 with ticket; same `shop_ref` once again: 200 with the same ticket and `neu: false` |
| `GET /tickets/{ticket_id}` | – | Ticket (see below) |
| `GET /tickets?kunde={kundennummer}` | – | List of tickets of this customer |
| `POST /tickets/{ticket_id}/kommentare` | `text`, optional `autor` | 201; closed ticket: 409 |
| `PATCH /tickets/{ticket_id}` | `status` (`erledigt`, `hinfaellig`, `offen` for reopening), optional `kommentar` (decision, admin, date) | Ticket with new status; second same call does not change anything; closed ticket reopen: 409 ("closed remains closed" to create new ticket) |
| `DELETE /kunden/{kundennummer}` | Application for deletion under Chapter 39 | Number of tickets that have been removed from the customer's account |

A ticket always comes back in the same form: `ticket_id` (Form `JJ-NNNN`, z. B. `26-0091`), `nummer`, `shop_ref`, `status` (`offen`, `in_arbeit`, `inaktiv`, `abgelaufen`, `erledigt`, `geschlossen`), `prioritaet`, `kategorie`, `betreff`, `link`, `erstellt`, `geaendert`, `geschlossen`, `neu`. The store stores `ticket_id` and `link` at the admin action and shows the link "IT-Ticket <ticket_id>“ (Kap. 48 Abschnitt 2.3). The link leads to the ticket page for employees, not customers.

`erledigt` and `hinfaellig` note the completion; the ticket system closes and archives reserved tickets the next working day at 23:00. Both commands result in the answer `erledigt`. Read the difference from your own decision log. First `geschlossen` is final.

**Ticket system → Shop** (Webhook to `https://konto.ppcshop.online/hooks/tickets`, behind sedat, signed with the second key). Body `{ id, event, zeit, daten }`; `daten` contains `ticket_id`, `shop_ref` and depending on the event `status`, `vorher`, `fazit` or `text`:

| Event | When |
|---|---|
| `ticket.status_geaendert` | new status in the ticket system (not if the shop has set it itself) |
| `ticket.antwort` | Request of an employee, with text → open point or. Task in the admin app |
| `ticket.geschlossen` | Ticket closed, with conclusion |
| `ticket.frist` | Time limit of the ticket expired → Task in the admin app (Ch. 42) |

If the shop does not answer with 2xx, the ticket system repeats after 1, 2, 4 ... minutes, at most every 6 hours; the `id` remains the same, the shop discards doubles (Ch. 40).

| Rule | Definition |
|---|---|
| Signature | Header `X-PPC-Zeit` (Unix seconds), `X-PPC-Nonce` (16–128 characters) `A-Z a-z 0-9 _ -`), `X-PPC-Signatur` = HMAC-SHA-256 (Hex) over `METHODE\nPFAD_MIT_ABFRAGE\nZEIT\nNONCE\nSHA256_HEX(KÖRPER)`; Time window 300 s; None 24 h stored |
| Key | Each direction has its own key, at least 32 characters; without a key the interface is out |
| Network | TLS 1.3; only allowed source addresses (empty list locked); 120 requests per minute |
| Idempotence | `shop_ref` ==References== Webhook`id` Permanently unique (Ch. 40) |
| Data protection | E-mail and phone of the customer go **not** into the ticket system, the contact runs through the shop; the text contains only what the admin needs to decide; deletion according to chapter 39 above `DELETE /kunden/…`; AV contract necessary if the ticket system for PPC is operated by third parties |
| Annexes | not yet; receipts remain in the shop and are linked via the subscription |
| Failure | if the ticket system is not accessible, the shop places the ticket in a queue and sends an additional mail to the support mailbox; the status page shows Orange |
| Version | `/api/v1/…`; Test simulator `ticket-sim` in the shop (Ch. 31) exactly these calls are made by |

In the public MCP there are `ticket_uebergeben` as a stub: no personal data without registration; the tool answers with the contact path and a link to the contact form. The interface above is the adapter.

**Legal:** Withdrawal declarations and warranty cases that enter through the ticket system must be recorded in the shop (deadlines, journal). This happens manually in the admin app for start-up, later via the interface.

## AI Assistant in Support (optional, later)

A local assistant may suggest answers (delivery time, return, compatibility). It is an AI (Art 50 AI-VO), if desired, and it passes to a person and says nothing about prices, discounts, right or culant, which does not come from the data.

## Mails

All emails go via M-Con. The shop contract with HMAC v2, Idempotence, Status Balance and Webhook is available in [55]](55-technik-phase-1.md) (AP-12). **Texts and attachments created ppc-core** (askama for text, ppc-docgen for PDFs) and hands it over via the HMAC API. M-Con remains unchanged; attachments can already be attached.

| Mail | Trigger | Annex |
|---|---|---|
| Confirm account | Registration | – |
| Confirm opt-in | Newsletter, alarm | – |
| Order confirmation | Order | Order (PDF/A), GTC, cancellation notice, sample form |
| Confirmation of contract | Subscription, hosting | Contract, service description, GTC, if applicable. Contract |
| Payment received | ZAHLUNG_EINGEGANGEN | – |
| Invoice | RECHNUNG_ERSTELLT | Invoice (PDF/A), e-invoice (ebInterface) at the customer's choice |
| Pre-information Direct debit | Direct debit planned | – |
| Remind of payment, reminder | Reminds | Warning (PDF/A) |
| Lock announcement, lock | Reminds | – |
| Delivery today, Time window | Tour Sharing | – |
| Transfer confirmed, switched off | UEBERGABE, ABGESTELLT | Delivery note (PDF/A), photo at relocation |
| Package sent | PAKET_VERSANDT | Link to tracking |
| Delay in delivery | new forecast | – |
| Receipt of your revocation | RUECKTRITT_ERKLAERT | Confirmation (PDF/A) |
| Credit, refund | GUTSCHRIFT_ERSTELLT | Credit (PDF/A) |
| Delete protocol | DATENLOESCHUNG | Protocol (PDF/A) |
| Price or availability alert | Alarm triggered | – |
| Newsletter | Dispatch | – (unsubscribe link) |
| Extension, price adjustment, cancellation confirmation | Contract | Confirmation (PDF/A) |

The hash of any legally relevant mail comes as **MAIL_ANGENOMMEN** in the Journal (from `content_sha256` the M-Con response and the webhook `sent`); `sent` means only "adopted from own server". If the recipient server reports the acceptance, MAIL_ZUGESTELLT follows (correction 1.0.5, [42](42-geschaeftsregeln-ablaeufe.md)Section 8). SPF, DKIM and DMARC are set.

## Tracking of orders and consignments

The account shows a timeline from the journal events per order and per contract: ordered, paid, ordered from the supplier, arrived, tour planned, delivered or shipped, invoice, return, credit note, tickets.

| Source | Update |
|---|---|
| own events | immediately |
| Supplier | The number of the cells is . DESADV |
| Package Service | every 2 hours or Webhook |
| Ticket system | via the interface as soon as available |

Co-author: OpenAI Codex

The [PPCShop contract with M-Con] applies to IF-11](https://github.com/WPreier/PPCShop/blob/main/docs/schnittstellen/m-con.md). MAIL_ZUGESTELLT requires a separate proof. The return route is open until the acceptance of AP-12.

RF-30: Final status `geschlossen` or 409 first read the current state. If the task remains open, a new one for the next ticket generation `shop_ref` Save permanently. All repetitions of this generation use the same reference. Double closing messages from the predecessor do not trigger another ticket. The shop stores the reason for the decision itself.

## O-24 · Contract reconciliation 17.12.2026

Tested on [KMBHelp interfaces](https://github.com/WPreier/KMBHelp/blob/1a70eaa2c5c91f7c951a3e85cb6b93fbb80b5d77/docs/schnittstellen.md) and [Status image in the code](https://github.com/WPreier/KMBHelp/blob/1a70eaa2c5c91f7c951a3e85cb6b93fbb80b5d77/apps/api/src/partner-shop.ts). Check for partner access PARTNER_SHOP_SECRET and PARTNER_SHOP_IP_ALLOWLIST. Set for the return journey PARTNER_SHOP_WEBHOOK_URL and PARTNER_SHOP_WEBHOOK_SECRET. If the return path configuration is missing, the worker does not collect any events. Own shop changes will not be reported back. Save answer immediately, after interruption GET will synchronize per ticket. Check missing queries separately in the help desk.

Acceptance with test customer and clear reference. Check health, repeat the system after a lost response with the same reference and new None (201, then 200 and new=false). Compare GET and customer list. Comment after unclear answer do not blind double. Both closing reasons, withdrawal, archiving, 409, new generation and double Webhook ID check. Recognize Webhook only after permanent processing. GET on a foreign ticket must be 404. DELETE at the test customer removes the customer reference. The release requires a real test of both directions.
