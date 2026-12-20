> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/51-abnahme.md)

# 51 From the finished module to the demonstrably operated shop

Co-author: OpenAI Codex · 16.12.2026 · Draft decision for Wolfgang Preier

The basis are ShopPlan 1.0.30 (25e7b29) and PPCShop 0.8.1 (d85b878). The audited plan, test catalog, repository structure, contracts and documented implementation status. No inspection of ongoing production or certificate of conformity. The proposed dates and thresholds need to be approved. The confirmed interpretations, AP numbers and steps from [17]](17-umsetzungsplan.md) remain.

## Decision on first turnover

First, operate a personally activated Austrian direct customer in the webshop on account from the request to the agreed booking rate. Repeat once with incorrect delivery and correction. The Commission has therefore decided to initiate proceedings under Article 93(2) of the Treaty.](53-vertriebsphasen.md). Countries will release Wolfgang individually. Company packages remain blocked for private orders.

The modular core, PostgreSQL, the separate seal, CRADiPa as a product file and the simulators are retained. The bottleneck is the transition between these parts. Example: A correctly sealed document does not prove the correct tax decision or the actual delivery. The bid, decision, external confirmation and economic final state must be verifiable together per operation.

## Findings by risk of release

| Priority and reference | Specific failure | Change and proof before release |
|---|---|---|
| Reporting ready on 17.12.2026 · 17 V-44, 46 SW-04, 50 SD-06 | Stage 2 is too late for already sold own products. The documented draft only knows final_report14d. An accident alone does not decide on a CRA registration obligation. | Enabling existing portfolio immediately. Two separate watches, independent reporting and weekend sample P-01 below. |
| Before level 0 · 40 F3, OUT-04 | The WAL change after 60 s does not say anything about the successful transport to D3. A gap in the archive can stop the recovery. | Each 15 s test mark under load, last fully externally confirmed position measure. Over 45 s warn, report 60 s target violation, stop writing cash register controlled. Identify the gap that has already arisen. Log restores with intentionally delayed archive, clock and last commit recovered. [PostgreSQL](https://www.postgresql.org/docs/current/continuous-archiving.html) |
| Before step 0 · 06, 39, 40, 49 | After restore, a deleted address can be sent back to the public or an invoice sent back. | D3 is isolated start, shipping and jobs off. Replay delete register from D4, match external IDs and WORK hashes, unexplained cases in task list. Release traffic only after DSG-05 and AUS-04. |
| Before level 1 · 13, 17, PPCShop docs/admin-api.md | Stage 4 requires second device and 24 h. A single operator can lose customer service and messages at the same time if key loss occurs. | Check the reserve device and separately stored registered keys. Lock sample with watch, without shortening the waiting time. To agree on a separate authorised representation or documented readiness with independent accessibility for notifications. No AI clearance. |
| Before Stage 1 · 07, 38, 48, 50 | A feed changes MPN or revision under the same GTIN. An old static pass remains in the shopping cart and the last piece is promised twice. | Version binding and lock check below. Two browsers buy the last piece at the same time. Just a reservation, alternative only with consent. |
| Before Stage 2 · 08, 10, 42, ZAH-21/22 | Old instruction "never over Stripe" provides a different sequence from the valid rule if denied IBAN. Rebooking and partial returns can overlap. | Chapter 10 and RUE-03. Common blocking per payment, open reservation for clarification, limit refund amount. P-03. |
| Before Stage 2 · 09, 10, 23, 24 | "Day 15: From ordering can be too early for partial delivery. Failed mail must not lose the explanation. | The deadline for each contract and delivery is determined by the legal basis, the level of information and the local time. Unclear entrance immediately acknowledge and check. Test without an account and with a keyboard. |
| Before Stage 3 · 09, 39, 45, 50 | SD-05 is needed at the packing site, although automation is not coming until later. A modified packaging devalues the old proof. | Before the first affected shipment also manually capture material and mass, link correction, check counter-confirmation. No double volume notification after relabelling. |
| Before Stage 4 · 11, 34, 35 (only if idea X-11 is implemented) | A shared conversation may transfer confidential company prices or changed offers. | Check access when opening, bind price and release to version, withdraw roles immediately effective. P-05. |

## What is the obligation to which product?

The relevant provisions are [CRA Articles 2, 3, 13–14, 19–22, 32, 69 and 71].](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/deu) and the [Commission's explanatory statement on the notification]](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting). Plan for the concrete classification of legal examination V-09/V-44.

| Example | Article 3 | What the release requires |
|---|---|---|
| Internally operated webshop, pure hosting | Making available on the market and examining the necessary remote data processing for a product separately | Scope, on the grounds and date. Recheck for sales of shop software, client or product-necessary backend. |
| EU market router from EU wholesale trade | Trader role per reference path, Art. 20 | The manufacturer and, if applicable, the manufacturer. Importer, CE, required documentation, understandable instructions, end of support, remedy check. Lock and escalate if there is reasonable doubt. |
| Direct import from third countries | First placing on the market in the EU and importer role Art. 19 | In addition, check the manufacturer's conformity assessment and technical documentation, secure your own contact details and storage. |
| PPC PC, own client, trademark or substantial change | Evaluate manufacturer role including Art. 21/22 | Purpose, class according to function and annexes III/IV, permissible procedure according to Art. 32, if applicable external place book early. Risk file, components and SBOM, Annex I, tests, update channel, Annex VII, EU declaration and pre-release labelling. |
| Passive desk without digital elements | CRA outside the scope | Consumer product according to [GPSR Art. 19](https://eur-lex.europa.eu/eli/reg/2023/988/oj/deu) test, manufacturer, if applicable. Display EU responsible parties, image, identification and warnings. Packaging and country obligations separately. |

Art. 14 applies to manufacturers affected since 11.09.2026 also to older products covered; Wolfgang Preier confirmed the readiness to report on 17.12.2026 as completed (O-115). General application from 11.12.2027, review the transition according to Article 69 per marketing and essential modification. Purchase, access to the warehouse and date of sale are separate events. A product family alone does not demonstrate the date of placing a unit on the market.

For manufacturers, the expected use and dependencies are justified. In principle, at least five years of support, if the expected duration of the support is shorter, should be checked for long-lasting products. Keep security updates available for at least ten years from release or for the remaining longer support period. Get an old update, check integrity and guide every year. Supplier's end before PPC commitment triggers replacement, maintenance or blocking decision. Keep up to date obligations from the purchase contract separately.

### P-01 · Friday evening without access to the shop

1. In the exercise system Friday 17:00 UTC as knowledge time record, source and decision record. Allow supplier notification, customer advice and manual input in addition to the daily run. A scan must never reset the clock.
2. Evaluate actively exploited vulnerability and serious security incident independently. Both can be true. Check product safety accident and data protection case separately. For traders/importers, immediately forward and follow their own obligations.
3. Act immediately, in each case of Art. 14, early warning no later than Saturday 17:00, notification Monday 17:00 UTC via the central platform to the competent CSIRT and ENISA. Avoid duplicate messages when complete transmission has already been made. Secure receipt identifier and time.
4. Vulnerability ends with final report no later than 14 days from the date of available correction or remedial action. Incident ends at the latest one calendar month after the incident report. Example message on 18.01., graduation until 18.02. Test time, end of month and summer time.
5. Affected users according to Art. 14 para. 8 agree without undue delay, offer secure action and update. Track delivery errors, replacement channels, serial numbers and completion.
6. Exercise without real reporting. Admin access and CRADiPa out, representation receives external alarm, opens protected offline documents, documents trial receipt and carries exactly once after restart. Clear official replacement route in case of a platform failure and document experiments. No automatic extension.

## A business case across all systems

Proposal for AP-5 and AP-6. Save per order position invariably revision from items, variant, reference path, country, customer type, tax rule, price, delivery window and released proof. Keep personal cover separately erasable. CRADiPa owns the file, PPCShop keeps reference, review time, validity and decision. Re-examine upon publication, purchase, picking and handover. New lock overrides each cache and removes affected offers from search and export. Unknown mandatory status stops the affected position, other articles remain available. In case of already paid goods, open task with deadline, message and return processing.

Four separate states lead. Order can be accepted, payment unclear, delivery reserved and proof blocked. The surface shows cause, next step and date. A single status "in editing" conceals this combination. Each external action receives permanent business ID, revision number and user data hash. Stop the same ID with other content for clarification. Change, journal and start order together. After time out, first check with the partner. Take over the receiving ID once. No blind repetition.

**P-02 Procurement.** Supplier delivers file with 10 pieces, double file, then correction to 0 and late back to old level. Check order per source. Show supplier view only own lines with error reason and correction possibility. Order with confirmed delivery time remains visible, replacement with other revision requires new compatibility and price comparison. Cancelling free reservation. Match incoming goods with order, serial number and receipt. Recall sample finds bearings, return runners, already delivered and still open pieces.

**P-03 money.** Test basket 100 € + 50 €, proportional discount 15 €, standard shipping 6 €, payment 141 €. First position back, shipping remains in the example. To be 90 € refund, 51 € remain. If you fully resign under the test assumptions, another € 51. Double message and parallel batchback do not generate a second payout. After clarification, compare payment providers, credit, journal, bank and BMD centacre. Separate variant with express surcharge. The relevant criteria are [§ 14 FAGG](https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40245433/NOR40245433.html) and [§ 13a FAGG](https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40279256/NOR40279256.html). Check implementation, language and deadlines separately per country of destination.

**P-04 Country clearance.** AT as a released test zone, DE initially locked. Change delivery address in the checkout. Recalculate and show concretely whether tax, shipping, warning language, packaging, electrical/battery obligation, service or return is missing. Only unlock after V-05, V-07, V-09, V-24 and test documentation. If the delivery address changes after payment, decide again, never collect additional amount silently.
