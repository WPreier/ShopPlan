> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/01-was-ist-ein-webshop.md)

# 1 What is a webshop, and why does PPC build its own?

**The most important thing in one sentence:** A webshop is a business on the Internet; PPC builds its own because it should take corporate clients, laws and security into account better than a rented one.

## A business that never closes

A webshop is a shop that you visit with your mobile phone or computer. Instead of shelves there are **Pages**: one page per product with images, description and price. Instead of a cash register, there is a **Cash** on screen, and instead of a seller, there are programs that calculate, check and send messages.

Behind the pages, many parts work together. They can be imagined as departments of a company:

| Department in the real shop | Part of the webshop | Name at PPC |
|---|---|---|
| Door door with door door | Entrance that accepts and distributes all visitors | **sedat** |
| Showcases and shelves | Program that delivers finished pages and images | **seda** |
| Sales and accounting | "Brain with all rules | **ppc-core** |
| File cabinet | Database | **PostgreSQL** |
| Cash register that no one can erase | Journal with seals | **Journal**, ppc-ledger, ppc-signer |
| Post office | Mail delivery | **M-Con** |

## Why not just rent a finished shop?

Finished shops are good for many retailers. But PPC has special wishes:

1. **Business customers:** 90 out of 100 customers are companies. There's a staff member who often calls, but the boss has to agree. This is what the shop is supposed to be able to do (Chapter 5).
2. **Honesty:** If a price changes while the customer purchases, he should see and decide for himself (Chapter 4).
3. **Probability:** In ten years, too, you should be able to show who bought what when, without anyone having been able to change something afterwards (Chapter 10).
4. **Data protection:** Customer data remains in the own data center, and artificial intelligence is also running there (Chapter 16).
5. **Manufacturer's obligations:** PPC also assembles devices itself and is therefore a manufacturer. New EU laws require a lot of documentation (Chapter 14).

## How big is the shop?

Small, but serious. PPC plans to **1,000 articles** (up to 10 images each and a 3D view), up to **100 orders a day** as a tip and up to **100,000 € turnover per year**. The prices come from **Distributors** (wholesale traders) and can change up to ten times a day.

The address of the shop is **ppcshop.online**.

## Note

- A webshop consists of many programs that work together like departments.
- PPC builds its own shop because corporate clients, honesty in prices, evidence and data protection are particularly important.

## To reflect

1. Which departments of a real business do you think of, and where would they be in the webshop?
2. Why could it be important for a company that not every employee can order everything?

**More precisely, in the plan:** [Ch. 00 Table](../docs/00-uebersicht.md), [Ch. 01 Requirements](../docs/01-anforderungen.md), [Ch. 02 Architecture](../docs/02-architektur.md), Graphic [System architecture](../../diagramme/01_systemarchitektur.png).
