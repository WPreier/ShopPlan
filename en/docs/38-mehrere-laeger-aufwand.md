> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/38-mehrere-laeger-aufwand.md)

# 38 Several carriers in different locations: effort

> **Binding (since 1.0.5):** A distributor is **no storage**: its availability means: `lieferbar_extern`, does not count as a separate stock and is not included ([42](42-geschaeftsregeln-ablaeufe.md)Section 4).

**Question (7.12.2026):** How much effort is it to manage and manage multiple carriers in different places for parts: input, output, inventory, evaluation, devaluation, costs, insurance, transport routes to the customer, quality control?

The software can already be used by several carriers (SV-16, [35]](35-verkauf-firmenfunktionen.md)). The effort is almost entirely in the **Operation**Not in the program. This assessment separates both.

## Short Answer

| | a warehouse (Pilgersdorf) | Other own warehouses |
|---|---|---|
| Software, unique | included in Weeks 4 and 20 | **2 to 3 days** additional for choice of warehouse during shipping, relocation with transit, inventory per warehouse, costs per warehouse |
| Operation, ongoing | included in everyday life | **about 4 to 8 hours per month** plus journeys, **without** own staff at the site |
| Fixed costs | available | Rent or share, insurance, security (lock, alarm), if applicable. Network for scanners and label printers |
| Pays off | – | if a **second delivery area** or **Shorter journey times** The project is a major project for the development of the region, with the aim of improving the quality of the region's tourism. B. RZ Wolkersdorf) is already on site |

**Recommendation:** To start **a separate warehouse** in Pilgersdorf, distributors as **External storage locations** (without own effort) and the data center **Wolkersdorf** Not more than **Spare parts depot** for hosting and colocation (a few parts, no sales). A second store only if the tour evaluation justifies it.

## Per sector

| Sector | What ever happens to the warehouse | Software | Cost per additional warehouse |
|---|---|---|---|
| **Entrance** | Incoming goods with control (date, time, inspector, note), serial numbers, label | goods received booked in a warehouse; **Label printers per warehouse** (second DYMO 5XL, around 200 €) or printing in Pilgrim's Village and taking away | someone must accept on site; otherwise delivery to Pilgrim Village and relocation |
| **Output** | Picking, packing, delivery to tour or parcel service | Shipping the warehouse selects by inventory and way to the customer; partial delivery from two warehouses only with consent | Tour planning with starting point per warehouse; parcel collection at the second location needs own contract/receipt point |
| **Relocation** | Transport between Lägern | Events ENVIRONMENT_START (goods "on the way, not for sale) and ENVIRONMENT_INGANG with scan | every journey costs time; transit inventory must be in the inventory |
| **Inventory** | Stocktaking and permanent inventory per warehouse (§ 192 UGB, BAO) | Inventory list per warehouse and location, count by scan, difference booking INVENTUR_DIFFERENZ | Each camp shall be counted at least once a year on site: **2 to 6 hours** per warehouse up to 1,000 items, few of them in stock |
| **Evaluation** | Unit production price (EC + customs + transport + parcel tax), lower value principle | Evaluation per unit from the journal, independent of the warehouse; transport costs of the relocation are: **none** Purchase costs of the sale (no internal costs in the price of the purchase) | No more work |
| **Depreciation** | Storekeepers, damage, price drop (market price from ppc-crawl) | Report "Devaluation" per warehouse: age, market price, proposal; value-added tax with release; clarification with tax advice (O-40) | equal, one report more |
| **Costs** | Rent, electricity, insurance, rides, time | Cost centre per warehouse for tax consultancy (buErf cost centre); no influence on the cost price | Assigning supporting documents per warehouse |
| **Insurance** | Content against fire, burglary, water; transport insurance for relocation and delivery | Report on the value of the holding per location as at the date of the insurance sum | own location in the contract; burglary protection requirements |
| **Transport routes to the customer** | Travel time from the camp instead of from Pilgrim's Village | Valhalla route service with several starting points; **the delivery relay remains bound to Pilgrim's Village** (Divide 7.12.2026, [09](09-lieferung.md)) so that the customer has a fixed rule | no change for the customer |
| **Quality control** | Input control, storage conditions (temperature, humidity for toners and batteries), durability (accumulators, toners), serial numbers | Entrance control as in Pilgersdorf; minimum durability and charge status for batteries as a feature; memory per warehouse | Control procedure **monthly**; for lithium batteries fire protection and storage rules (dangerous goods, O-56) |
| **Security** | Access, key, alarm | Access via the password safe of the delivery page ([09]](09-lieferung.md)) each access logged | The alarm system, if any, is a function of the alarm system. Camera (Privacy) |

## Software scope

Planned (week 4 and week 20): warehouses, storage locations, external warehouses, relocation. For a real multi-stock operation, you can add:
1. Transit stock in case of relocation (not available but in inventory value).
2. Warehousing choice during shipping (Rule: inventory available → shortest way to the customer → least partial deliveries).
3. Inventory per warehouse with date and difference.
4. Cost centre per warehouse in the BuErf package.
5. Report Stock value per place for insurance.
6. Starting points per camp in the route service.

Total **2 to 3 days**, scheduled in week 20, so that a second warehouse can be created at any time without any program change.

## State of implementation (1.0.29, PPCShop 0.6.0)

Module week 4 is already built (Crate `ppc-lager`, Migration 0008, Documentary document `docs/lager-kompat.md` in the repository PPCShop):

| Part | Transposition |
|---|---|
| Stores and storage locations | `lager.lager` (Storage `pilgersdorf` The following are the following: `verkauf = false` for a pure spare part depot such as Wolkersdorf), `lager.lagerort`, `lager.bestand` (never negative, never deleted) |
| Distributor | no warehouse; its reports in `einkauf.angebot` count only as "available externally" |
| Receipt of goods | `wareneingang`, also for a supplier order (WARENEINGANG) |
| Stock correction | with reason, admin level 2 (ADMIN_ACTION + BESTAND_CORRIGIERT); allowed under reservations, because the count applies |
| Transposition with transit (point 1 above) | CONVERSION in the warehouse, CONVERSION_START and CONVERSION_INGANG between warehouses; not available on the go. LAG-01 is already tested in the database test, although the second camp is not coming until later |
| Reservations | with expiration (G-04) and fixed assignments, time-limit run every minute; for several sales agents first in the warehouse with the most free stock |
| Storage rules per warehouse | [48](48-admin-aufgaben-lager-lieferanten.md) §3 |

**Open (week 20):** The following categories of goods are included: storage choice according to the way to the customer (point 2, LAG-02), inventory per warehouse with INVENTUR_DIFFERENZ (point 3, LAG-03), devaluation (LAG-04), storage value per location (point 5, LAG-05), cost point per warehouse (point 4, with BuErf), starting points in the route service (point 6). Serial numbers when goods are received and picking come with shipping and order.

## Scenarios

LAG-01 to LAG-06 in [tests/scenarios.md](../tests/szenarien.md).
