> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/13-rechnungen-und-steuern.md)

# 13 invoices, accounting and taxes

**The most important thing in one sentence:** The shop creates invoices as PDF and electronic invoices, never changes an existing invoice and hands over an audited package to the tax consultancy every month.

## The invoice

Any invoice is made out of **a** Data model and is output in several forms: as **PDF/A** (a PDF that can be opened in decades) and as a **E-bill** (structured data that the customer's accounting software can directly read). E-invoices to companies go through the European **Peppol**-Network [T-20].

An invoice will be **never changed**. If there's a mistake, there's a mistake. **Credit** (Storno) and a new bill. Both of them are in the journal. That's how you always see what happened later.

## VAT and OSS

If PPC sells certain services to private individuals in other EU countries, the VAT of the customer country applies. In order to avoid the need for PPC to register in every country, there is a **One-stop shop (OSS)**: a report in Austria for all countries ([EU MWST]). The records for this are kept for 10 years.

Business customers with valid UID in another EU country receive an invoice without Austrian VAT (the customer pays the tax in his own country); for this the shop checks the UID.

## The monthly accounts

Every month the shop creates a **BuErf package** for tax advice: all documents, bookings, open items and coordination with bank and stripe. The vote will not be taken (e.g. The following are the following: **not** Exports, but first cleared. Memories come on the 5th and 10th of the following month, because the VAT advance registration is due on the 15th of the next month.

## Inventory

Once a year is counted. Differences may only be corrected on the basis of justification and increased admin level.

## Note

- Invoices will never be changed, only cancelled and reissued.
- No export to tax consultancy until something fits together.

## To reflect

1. Why is it better to cancel an invoice instead of changing it?
2. What are the advantages of an electronic invoice compared to a PDF?

**More precisely, in the plan:** [Kap. 12](../docs/12-buchfuehrung-bmd.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md) (Invoice data model), graphic [transfer to the tax consultancy](../../diagramme/08_bmd_uebergabe.png).
