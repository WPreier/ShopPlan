> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/39-datenklassen-loeschung.md)

# 39 Data classes, deletion and storage

New in 1.0.5 (test RV-005). This chapter is the **only mandatory rule** for deletion, customer file and storage. Where other chapters (06, 20, 22, 37) say otherwise, this chapter applies. **Status: decided on 7.12.2026 by Wolfgang Preier (O-78).**

## Why New

So far, three statements have been side by side, which are not compatible:

1. "Customer file for life, at least 7 years retroactively (F-35, chap. 20).
2. "Delete immediately on request with all data, assignment `customer_ref` is deleted (Ch. 06, 20, 22).
3. "Reveal 7 years in the WORLD archive – but there are names and addresses on them.

In addition, the journal is not anonymous, just because the assignment `customer_ref` → Customer missing. Serial numbers, invoice numbers, timings and receipt hashes can further make a person recognizable. Pseudomym data remain personal data (Art 4 Z 5, recital 26 GDPR). And an old backup could bring back a deleted account.

## The three data classes

| Class | Contents | Legal ground | Treatment |
|---|---|---|---|
| **A – Mandatory records** | Journal, invoices, credits, delivery notes, proof of delivery, proof of payment and refund, booking data, BMD exports, OSS records, legally relevant mails (order confirmation, withdrawal, reminder), proof of consent, deletion protocols | Art 6 (1) c GDPR; BAO, VATG, UGB, FAGG | **Unchangeable**, only for the legal purpose; time limit per type of document (table below); deleted by time limit |
| **B – Account and relationship** | Customer account, user, passkeys, addresses, preferences, note and order lists, self-recorded equipment and equipment (installation directory), maintenance contracts of third parties, delivery rule, alarms, newsletter, reviews, reorder codes, bank details | Contract (lit b), consent (lit a), legitimate interest (lit f) | **Deletable**as soon as the purpose ceases or the customer requests it |
| **C – Short-lived process data** | Location of delivery (GPS), photos when switching, password safe entries, tickets, AI requests and designs, mail order drafts, request for quotations without account, server logs, meetings, baskets | Contract, legitimate interest | **own short time limit** per species (table below), automatically deleted |

Each table and each WORM object gets a column or feature in the schema `datenklasse` (A, B, C) and `frist_bis`. Without this information, the migration test does not allow a new table.

## Time limits

| Art | Class | Deadline | Basis |
|---|---|---|---|
| Books, records, documents, journal | A | 7 years from the end of the calendar year; longer as long as a tax, judicial or guarantee procedure is in progress | § 132 BAO, § 212 UGB |
| Double invoice | A | 7 years | § 11 UStG |
| **OSS records** (Remote sales to other EU countries) | A | **10 years** from the end of the year of turnover | Art 63c MwSt-DVO, Art 369 MwSt-RL |
| Certificates of handover and warranty per device | A | Guarantee period + 3 years, minimum 7 years | §§ 933, 1489 ABGB |
| Proof of consent (newsletters, alerts) | A | 3 years after revocation | Proof Art 7 GDPR |
| Customer account (B) | B | as long as the account is used; end see rule 4 | Contract |
| List of installations, external equipment, maintenance contracts | B | as long as the account or subscription exists | Contract |
| Location of the service | C | **30 days** after delivery, then only place of delivery in the proof of delivery (A) | lit. f, chap. 09 |
| Photos at relocation | C | **6 months**, except in dispute | litf |
| Password safe entries | C | until the customer deletes it or 30 days after the end of the contract | Contract |
| Tickets | C | 3 years after completion | Limitation of the period of limitation § 1489 ABGB |
| AI requests, AI drafts, requests for quotations without an account | C | **90 days**; becomes an order, class A applies | lit b, lit f |
| MCP draft and acquisition links | C | Link maximum 7 days, no reservation. Delete MCP draft afterwards, unless explicitly included as a list. | lit b |
| Mail orders as draft | C | 90 days; after order class A | lit b |
| Server Logs | C | IP shortened after 24 h, complete logs 7 days | litf |
| Meetings, baskets | C | Shopping cart ends with the session, also registered. O-98: Deregistration immediately, farewell without subsequent request after 2 min, without signal after 1 h without life sign, absolute limit 12 h | lit b |
| Backups | how content | 30 days daily, 12 months monthly; then deleted | Rule 6 |

## The ten rules

1. **Each indication belongs to exactly one class.** What is in Class A is never deleted before the deadline; what is in Class B or C is never longer than its deadline.
2. **The Journal does not contain plain text personal data**, just `customer_ref`. Free text fields with names, addresses or mail addresses are prohibited in the journal (check in the schema test). The journal is still considered personal, as long as there is a assignment somewhere.
3. **Customer's deletion request** (in the account with passkey or in writing), done within one month (Art. 12 para. 3 GDPR), normally immediately:
   - **Class B is deleted immediately** (account, user, passkeys, addresses, lists, installation directory, alarms, delivery rule, bank details after last repayment).
   - **Class C will be deleted immediately**Except for one operation is still open (current service, open dispute); then with its end.
   - **Class A is locked, not deleted** (Art. 17 para. 3 lit. b and e, Art. 18 GDPR): no longer visible in the account, not for advertising, evaluation or AI; only for tax, inspection, warranty and legal claims. Die **Allocation `customer_ref` → Customer remains in restricted range `kunde_gesperrt`** until the end of the longest period of his supporting documents and then is deleted.
   - Before this, open orders, contracts, open items and balances are displayed; balances are returned.
   - The customer receives a confirmation with the list of what is deleted and what is blocked by when.
4. **Inactive accounts:** Without registration, order and current contract since **3 years** the customer receives an e-mail. If it does not register within 60 days, Rule 3 shall apply automatically. Company accounts with acceptance contract are excluded as long as the contract is in effect.
5. **Customer file:**
   - **Standard:** The file shows everything as long as the account exists, but the documents only until the end of their legal period (7 or 10 years).
   - **"Lifetime customer records are a choice of the customer** (Setting up in the account, free of charge, always revocable). With this choice, PPC also keeps documents, device files and handover documents on behalf of the customer beyond the deadline. If it cancels, the standard applies.
   - Instead of the file at PPC, the customer can always use a **signed export package** download his file (chapter 40, check package) which he himself keeps.
6. **No resurgence by means of insurance:**
   - Any deletion and blocking is **Delete Register** entered: `customer_ref`, date, scope, hash of request, no personal data. The register is located in the WORLD memory (class A) and is secured independently of the database.
   - Page 3 **any restoration** (full database, single table, time from the WAL) plays `ppc-core` After the deletion register before the shop writes again. The recovery process (Ch. 40) does not allow a start without this step.
   - Backups are deleted after their deadline (table above). There are no longer any fuses stored.
7. **Class A deadline:** A daily run deletes WORM objects `frist_bis` (Reservation period of the object in the WORM memory = `frist_bis`). The journal only retains the hash of the deleted receipt so that the chain remains verifiable. Is the assignment in `kunde_gesperrt` deleted and no backup with assignment anymore available, the journal is considered anonymized for this customer.
8. **Anonymous is only available in statistics:** Analysis without personal reference is carried out via aggregates (at least 5 customers per cell) or via the anonymized old data from Rule 7. The business simulation (Ch. 43) uses only this data.
9. **Information (Art 15) and portability (Art 20):** a button in the account creates class A (as far as the customer is accessible), B and C as an export package. What is blocked is in it with a time limit.
10. **Test:** Each rule has a test case (DSG-01 to DSG-08 in `tests/szenarien.md`), including "Delete account, deposit yesterday's backup, account remains deleted.

## What changes compared to 1.0.4

| To date | Neu |
|---|---|
| Customer file "lifelong" for all | life only at the customer's request; standard until the end of the legal deadlines |
| Allocation `customer_ref` is deleted immediately at the deletion request | The **locked** and deleted only with the end of the longest period; otherwise PPC could no longer assign its own invoices to an inspection or warranty |
| "7 years for everything | Deadline per type of document; OSS 10 years |
| Journal "Not attributable to any person" | Journal is considered to be personal as long as there is an assignment somewhere |
| no rule for backups | Delete Register, replay every time you restore |
| no rule for inactive accounts | 3 years plus 60 days |

## Open

- O-78 is decided (7.12.2026): the rules apply in this way.
- Legal review of the deadlines with the tax advice (V-25).

## Additional extinguishing tests before release

* Restrict personal reference in the Register of product safety complaints to the required information and duration, not more than five years after entry in accordance with [GPSR Articles 9 and 11]](https://eur-lex.europa.eu/legal-content/DE/ALL/?uri=CELEX%3A32023R0988). Assign other documentation purposes separately.
* The Commission shall, in accordance with Article 13, establish a link between the CRA files referred to in Article 13 and the marketing and support period. Andere CE- und Verpackungsakten je Rolle, Rechtsakt, Einweg oder Mehrweg und Fristbeginn gemäß Kapitel 44 und 45 separat führen. No flat-rate cancellation of the invoice period before V-09.
* Detach query texts from technical AI metadata. 90 days for drafts, six months for the voluntary technical test protocol according to Chapter 44 without clear text customer data. Check technical audit data with 30 days proposed separately from seven days server log and legal journal deadlines. Test each class starting time, extinguishing run and restart after restore.

Co-author: OpenAI Codex
