> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/07-ware-und-lieferung.md)

# 7 Shopping, storage and delivery of goods

**The most important thing in one sentence:** PPC first buys from preferred wholesalers, where the cheapest one to hold the date checks each delivery and has the receipt confirmed with a QR code and a passkey.

## Where do the prices come from?

Wholesalers (**Distributors**) send PPC daily price lists. A program reads it and calculates the selling price: Purchase price plus **Addition**. For example, if a device costs 100 € in the purchase and the surcharge is 20 %, it costs 120 €. Attention, this is **not** The same as 20% profit share (margin): The €20 of the retail price is only 16,67 %.

In order to avoid the publication of nonsense, there are **Protection rules**:

- If the new price differs by more than 5% from the last one released by a human being, an admin must release it.
- Ein **Minimum surcharge** prevents sale below purchase price.
- After all discounts, each order must be at least: **5 % contribution** The

## Where's the goods?

PPC has: **a warehouse** ==References== What is in stock with the wholesaler is shown by the shop as "available externally with delivery time". That does not count as a separate stock.

**How much is in the camp?** For each item, it is clear how much should be at least in the warehouse (**Minimum storage**), for example 3 pieces of toner cartridges. If the inventory falls below, the admin receives a reminder with an order proposal. For other articles, "**Externally sufficient**“: PPC hält keine eigenen, es reicht, wenn mindestens ein zugelassener Großhändler welche hat. If no one has any, the shop shows "currently not available".

**Who's delivering?** Wholesalers come in three groups, such as grades in school:

| Group | Meaning |
|---|---|
| preferred | First choice |
| only if necessary | if no preferred delivery can be made |
| avoid | only if no one else can deliver |

Within a group, the cheapest person who makes the appointment wins. If a wholesaler says "no" (for whatever reason), the shop asks **immediately and by itself** Next: first in the same group, then in the next worse. The admin gets the message and can intervene. If a wholesaler does not answer a whole day (24 hours), the admin decides, otherwise you could accidentally double order.

**What if no one can deliver?** Then a person decides: The admin can still order elsewhere, propose an alternative to the customer, ask the customer, wait or cancel. If asked or cancelled, the customer may choose: take another product, money back or return. Credit (if he has already paid) or, when buying on account, cancel the position or the whole order.

**Who cares about what the machine can't decide?** All that a person must decide is on one side: "**Open points**“ in der Admin-App und zusätzlich als Ticket im IT-Ticketsystem: offene Bestellungen, Freigaben, zu niedriger Lagerstand, Preise zur Freigabe. Each point has a deadline and says what happens if no one decides on time. With each decision, the ticket number is a link, and if the thing is done in the shop, the shop closes the ticket itself. Nothing remains that way just because nobody saw it.

## Receipt of goods

If a delivery is received, it is counted, considered, weighed (PPC has an accurate scale), and each **Serial number** is recorded. Errors are recorded immediately: wrong quantity, wrong item, transport damage. If a serial number appears, which has been sold before, the goods will be blocked, because this could be a mistake or a fake.

## Two types of delivery

| Art | When | Wie |
|---|---|---|
| **Own notification** | from 100 € value of goods in the delivery area (up to 2.5 hours travel time) and always with printers, PCs, laptops, servers | an employee of PPC brings and establishes |
| **Package** | less than 100 € or far away | via a parcel service, only within Austria |

## The QR code without secrets

Each package has a QR code. It shall contain: **only** a random address like `konto.ppcshop.online/p/7Q4M-K2XD-9RTA`. No name, no address, no content. If a stranger scans him, he only sees the contact details of PPC.

- Scans it by the **Country** (registered with passkey), he sees the handover: positions, serial numbers, signature field.
- Scans it by the **Country** (announced), he can confirm with his passkey himself. Then the delivery doesn't even need to hand in his cell phone.

Confirmation is a digital signature about exactly the data displayed. It comes into the journal with the date, location and delivery number (Chapter 10).

## No app, only the browser

PPC has decided to provide for the **no app** ==References== The delivery page runs in the mobile phone's browser. She can passkeys, camera, photos and location while she's open. Because location data of employees are sensitive, it requires an agreement of an enterprise or the consent of each employee ([AT-ARBVG] §§ 96, 96a; [AT-AVRAG] § 10).

## What if...?

- **... no one's home?** Photo, message, new appointment; after two futile attempts pick up in the office or package.
- **... the goods are damaged?** The customer can refuse the takeover; PPC brings replacement and bears the costs.
- **... the parcel service does not respond when it is being created?** The shop is **none** The second label, but with the same identification, asks for it.
- **... a package is lost?** Replacement immediately to the customer, researching the parcel service parallel.

## Note

- The surcharge is not margin; protection rules prevent false prices.
- The QR code on the package does not reveal anything; it is only the registration that gives it meaning.

## To reflect

1. Calculate: Purchase 80 €, surcharge 25 %. What is the selling price, and how much is the percentage of profits? (100 €; 20 %.)
2. Why is a QR code with name and address on the package a privacy problem?

**More precisely, in the plan:** [Kap. 07](../docs/07-import-preis.md), [Kap. 09](../docs/09-lieferung.md), [Kap. 42](../docs/42-geschaeftsregeln-ablaeufe.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-13 to A-16), [Novelty N-03](../neuheiten/N-03-uebergabe-qr-passkey.md).
