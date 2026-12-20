> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/18-betrieb.md)

# 18 Operation: Monitoring, Updates, Backup, Marketing and Additional Services

**The most important thing in one sentence:** The shop monitors itself from three locations, receives updates scheduled once a month, is secured several times and offers additional services such as price alerts and a system directory.

## The Status Page

Auf **status.ppcshop.online** sees if the shop works: View, search, log in, order, pay, delivery, revocation and other functions, each **Green**, **Orange**, **Rot**, **Grey** (unknown) or **Blue** (Maintenance). A programme (**ppc sample**) executes test orders with a sample account, from three locations: in the data center, from a third party provider in the EU and in the office. Red will only become a function when **two** Places to see the mistake. The status page is outside the data center so that it can be reached when the data center fails.

## Updates

| Art | When |
|---|---|
| The system is designed to prevent the operation of the system. B. Cashier broken, security vulnerability | immediately, even at night |
| Errors that hinder operation (K2) | no later than the next working day |
| Small things and new functions | collected in the monthly update, **first Tuesday of the month, 20:00 o'clock** |

If something goes wrong after an update, the **Pre-version** back. To make this work, database changes are always made in two steps: first expand, and then clean up a version later.

## Security

The data center secures three times. In addition, PPC reflects all program sources daily on a PC in the office, with unchangeable stands and two encrypted external data carriers. This allows PPC to continue to work even if an online service blocks access.

## Delete data when it is no longer needed

Each information is part of a **Data class**: A (obligatory records, e.g. B. Invoices, kept for many years), B (account and relationship as long as the account exists) or C (short-lived, e.g. B. Location at delivery, baskets, logs). Each class has its deadline; thereafter it is deleted or, where the law requires retention, blocked ([EU GDPR]).

## Marketing without sniffing

- **Newsletter, price alert, availability alert:** only with double-opt-in confirmation, log-out with one click ([AT-TKG] § 174).
- **Statistics without cookies**No tracking pixels in mails.
- **Price comparison:** PPC provides data to price portals.
- **Evaluation** with 1 to 5 penguins, **Vouchers** and **Action codes**. If you advertise with "−10%", you must name the lowest price of the last 30 days ([AT-PRAG] § 9a).

## Additional services for companies

- **List of annexes:** a list of all the company's equipment with purchase date, end of manufacturer support and security status, as a quarterly report with seal. It's a report, not maintenance.
- **Zero touch reorder:** A QR label on the printer – "Toner empty? Scanning for reordering. Mobile phone camera on it, passkey, matching toner is already selected.
- **Supply Configurator** with AI (Chapter 16).

## Note

- The status page is honest and externally verified.
- Updates have fixed schedules, emergencies go immediately.
- Data have an expiration date.

## To reflect

1. Why shouldn't a status page be in the same data center as the shop?
2. Why is "unsubscribe with one click" important?

**More precisely, in the plan:** [Kap. 33](../docs/33-ueberwachung-statusseite.md), [Kap. 36](../docs/36-release-zyklus-rueckfall.md), [Kap. 30](../docs/30-lokale-sicherung.md), [Kap. 39](../docs/39-datenklassen-loeschung.md), [Kap. 21](../docs/21-marketing.md), [Kap. 37](../docs/37-servicedienste-ideen.md).
