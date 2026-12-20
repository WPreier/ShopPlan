> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/23-gestaltung.md)

# 23 Design and operation

## Requirements that are still missing

Logo, colors, fonts and imagery are supplied by PPC. Until then, a simple, easy-to-read layout is created that can be adapted via CSS variables.

**Documents (confirmed by Wolfgang Preier on 16.12.2026):** Up to PPC, the documents on the top right bear the word mark "PPC" with "Penguin Power Communication" `#1f4e79` and the font Source Sans 3 ([12](12-buchfuehrung-bmd.md), PPCShop `vorlagen/belege/beleg.typ`). A logo replaces the word mark as soon as it is available as a file.

## Page structure

| Sector | Contents |
|---|---|
| Head | Logo, Search, Categories, Packages, Hosting and Subscriptions, Account, Cart, Switch "Net prices/gross |
| Fuß | Imprint, GTC, Data Protection, **Revoke contract**, Shipping and delivery, Payment and discounts, Return and disposal, Accessibility, Seal, Open Source |

## Pages

| Page | Contents |
|---|---|
| Start | Focus (packages, current systems, hosting), trust elements (delivery by PPC, public seal) |
| Category | List of images, core data, net and gross prices, stock status; **No delivery forecast** in lists; filter and sorting on server side |
| Search | Full text and filter, server-remote |
| Product | Picture gallery (up to 10 pictures), **3D View**, description, technical data, mandatory blocks, price net and gross, **Discounts per payment type**, **Supply forecast**, Compatibility, Variants (with/without power supply), Alarm set, add to cart |
| Package | Components with picture and mandatory information, voting positions, package price, savings compared to individual purchase, delivery forecast |
| Comparison | up to four products side by side |
| Hosting and subscriptions | Tariffs, terms, notice periods, SLA, order or request for quotation |
| Shopping Cart | Positions, delivery forecast per position and total, compatibility warnings, discounts per payment method, reference to withdrawal of waste equipment |
| Cash | Addresses, delivery type, payment method with discount, all mandatory information, "Order payment obligation" |
| Account | Customer file ([20](20-kundenkonto.md)) |
| Revocation | Form without registration |
| Seal | List of public seals with test instructions |

## 3D View

GLB model with a self-hosted viewer (`<model-viewer>`). Download only on click ("see 3D") so the page stays fast. Without JavaScript or WebGL, the images remain. On iPhone optional AR view (USDZ), later.

## Price indication

Companies see the net price as large and the gross price as small, while private customers see it as vice versa. The switch in the head remembers the choice without a cookie (in the URL or in the local memory of the browser). The gross price is always visible to consumers (PrAG).

## Accessibility

The objective is: **WCAG 2.2 Level AA** for shop, account, cashier and delivery signer page. The legal review according to O-27 separates service and products. The following applies to the operating test:
- Operation completely by keyboard, visible focus
- Contrasts to AA, scalable font
- Alternative texts for all images, description instead of just 3D
- Forms with labels and understandable error messages
- no time limits except for security (session), then with extension
- Declaration on accessibility in the foot

Tested with axe-core in each test run (BAR-01 ff.) and once per start manually with screen reader.

## Mobile

All pages responsive; checkout and signing page designed first for the mobile phone.

Co-author: OpenAI Codex
