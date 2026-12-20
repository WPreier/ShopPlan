> English machine translation for review · Co-author OpenAI Codex · [German source](../../bmd/buerf-spezifikation.md)

# BuErf Transfer Package to the Tax Advisory Service (BMD NTCS)

Situation 5.12.2026 · Draft vote with Steuerberatung GmbH

## Objective

PPCShop gives the tax consulting monthly all movement data including document PDFs so that the tax consulting can import them in one step in BMD NTCS:
- Bookings and personal accounts
- all PDFs are linked to the respective booking during import and end up in the client archive

No special solution is needed for this. BMD NTCS can do this with onboard equipment:
1. **Booking import with title line:** Under *FIBU → Book → Import Bookings* BMD reads a text file. Their first line describes the set structure, the columns are assigned to the BMD fields via an import model. Import into the pre-recording is recommended.
2. **Documents on import:** A column contains the file name of the PDF. If the PDFs are in the same folder as the import file and a client archive is created, BMD automatically takes them to the archive and links them to the booking.
3. **Personal accounts first:** BMD does not import bookings to accounts that are not yet available. New customers and suppliers will therefore come via *Import PK variable* or via a macro in the import model.

Sources for these processes: instructions from third-party providers that regularly export to BMD (domonda, ChillBill, Pleo, finHero), and the BuErf manual of dvo that describes the BMD standard. The exact field list specifies the tax advice in its import model (open point O-01).

## Package setup

One package per month, name `PPCShop_<UID-oder-Mandantennr>_<JJJJ-MM>_v<n>.zip`. All files are located **flat in a folder**because BMD searches for the PDFs in the import file folder.

| File | Contents |
|---|---|
| `personenkonten.csv` | new and modified customers and suppliers (Import PK variable) |
| `buchungen.csv` | BuErf bookings with title line |
| `AR-2026-000123.pdf` … | all in `buchungen.csv` referenced documents, each one exactly |
| `kontrollliste.csv` | Number of rows, sums per booking symbol and tax code, first and last document number, journal area, seal number |
| `kontrollliste.pdf` | the same list readable, with signature field for the takeover |
| `manifest.json` | SHA-256 of all files, package version, journal seal, creation time |
| `manifest.sig` | Signature over `manifest.json` with Ed25519 and ML-DSA-65 |

A package is unchangeable. Corrections never come as a new version of the same month, but as cancellation and correction bookings in the next package. The journal event EXPORT_BUERF holds the hash of the package.

## File format `buchungen.csv`

| Property | Default (confirm with tax advice) |
|---|---|
| Encoding | Windows-1252 (ANSI); UTF-8 only if the import model provides it |
| Separator | Semicolon; Semicolon in text fields is replaced by comma |
| End of line | CR LF |
| Decimal | Comma, two decimal places, no thousand separators |
| Date | `TT.MM.JJJJ` |
| Title Line | yes, BMD field names in lowercase letters |
| Booking text | Not more than 40 characters (secure value until tax advice confirms a longer limit) |
| Document files | only `[A-Za-z0-9._-]`, maximum 60 characters, unique throughout the year |

### Columns (proposal)

| Column | Contents | Example |
|---|---|---|
| `satzart` | always 0 | `0` |
| `konto` | The customer or supplier is a customer account. Classified account | `200123` |
| `gkonto` | Counter-account (deletion, expense, settlement) | `4000` |
| `belegnr` | Numerical document number (without prefix) | `123` |
| `extbelegnr` | full supporting number, will be OP number | `AR-2026-000123` |
| `belegdatum` | Date of invoice | `05.12.2026` |
| `buchdatum` | ==References== Date of booking, if different | `05.12.2026` |
| `buchsymbol` | Number of documents | `AR`, `GU`, `ER`, `ST` |
| `buchcode` | The value of the transaction is the value of the transaction. The tax authorities have to be informed of the tax rulings. | `1` |
| `prozent` | Rate: | `20` |
| `steuercode` | BMD tax code | `1` (USt), `2` (VSt), `7` (in delivery) |
| `betrag` | Gross amount | `829,90` |
| `steuer` | Amount of duty | `138,32` |
| `text` | Booking text | `Mini-PC X1, Kd 200123` |
| `zziel` | Payment target in days | `14` |
| `skontopz` | Discount rate | `2,00` |
| `skontotage` | Discount period | `7` |
| `uidnr` | Customer's UID at ig Delivery | `SK2020123456` |
| `kost` | Costing Centre (optional) | `10` |
| `dokument` | PDF file name (assign column name in import model) | `AR-2026-000123.pdf` |

The tax advice in the import model is defined by the sign, the name/name of the object/name of the object and the division into several rows for mixed tax rates. The export is built in such a way that these rules are a configuration and not a program code.

### What processes are exported

| Process | Symbol | account → gkonto (proposal) |
|---|---|---|
| Initial calculation Domestic 20 % | AR | Customer → Revenues 20 % |
| Initial invoice | AR | Customer → Revenues ig Delivery, Tax Code 7, UID |
| Services to EU company (reverse charge) | AR | Customer → Revenue RC, tax code according to tax advice |
| Credit Return | GU | Customer ← Revenues (storn), percentage defect surcharge according to O-07 |
| Customer credit access, use, payout | ST | Client |
| Incoming invoice Distributor | ER | Goods input/trade goods → Supplier, input tax |
| Payment providers: withdrawal, fees | ST/ER | Stripe account, fee charges |
| Disposal, expenses | ER/ST | According to the account plan |

Bank movements book tax advice from the bank's katt.053. Payment providers are managed like a bank account (accounting account per provider) so that payment and bank receipt can be coordinated.

## Expiry per month

1. Monthly closing in the admin app, result:
   - open paper covers without scan block the closure
   - ppc-verify checks the journal
2. ppc-buerf creates the package, the tag seal and the event EXPORT_BUERF.
3. Handover to the tax consultancy via the BuErf bridge or the agreed channel (BMD Com, SFTP).
4. The tax advice imports into the pre-recording and compares the control list.
5. The tax advice or bridge reports "imports or returns the deviations. The feedback is archived as a proof.

## Test import (decrease criterion before start 1)

1. One trial month with all the types of operations from the table above, at least 30 bookings.
2. Import into a test client at the tax consultancy.
3. Decrease if
   - Number and sums of the checklist are correct
   - all PDFs in the archive are attached to the correct booking
   - umlauts are correct
   - no booking had to be manually processed
