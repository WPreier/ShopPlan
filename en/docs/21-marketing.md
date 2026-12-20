> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/21-marketing.md)

# 21 Marketing, Findability and Statistics

## Newsletters and alerts

| Art | Contents |
|---|---|
| Newsletter | New products, packages, actions; shipping from the admin app |
| Price alert | Mail if the price of a product or package is below a desired price |
| Availability alert | Mail if a product is re-ordered or the delivery forecast falls below x day |

**Double opt-in for all, even existing customers:**
1. Login on the product page, in the account or in the foot of the page.
2. Confirmation email with link (valid 48 hours). Registered customers can confirm the password on the website, but still receive the mail.
3. Only after confirmation is the registration active. The date of registration, confirmation, IP abbreviated, text of consent; INVESTIGATION_REPRESENTATION will be saved.
4. Each mail contains a unsubscribe link that works without registration and without query.
5. In the account all alarms and registrations can be used at any time **lock or delete without question**; EINWILLIGUNG_WIDERRUFEN.

Basis: § 174 TKG 2021 and GDPR (test V-09). Alarms are limited to 50 per account. Shipping via M-Con at a throttled rate.

## Price comparison feeds

`ppc-sitegen` generates feeds for each generation for:
- Geizhal (CSV according to dealer specification)
- idealo (CSV)
- Google Merchant Center (XML)

Content: Articles, EAN, manufacturer number, gross price, shipping costs, delivery forecast, link, picture. The feeds are below `www.ppcshop.online/feeds/`The portals pick them up. Trader accounts: V-15.

## Market prices

See [07].](07-import-preis.md): `ppc-crawl` collects comparison prices for the admin app. No automatic price change.

## Findability (SEO)

| Subject | Transposition |
|---|---|
| URLs | speaking, only `[a-z0-9-]`, z. B. `/laptops/lenovo-thinkpad-t14-gen-6/` |
| Canon URL | per page; variations show on the main page |
| `sitemap.xml` | for each generation |
| Structured data | schema.org `Product`, `Offer` (price, availability, delivery time), `Organization`, `BreadcrumbList` as JSON-LD |
| Listed products | Page remains with clue and successors or `410` by time limit |
| Speed | static pages, pre-compressed, images in appropriate size |

## Statistics without cookies

`ppc-stats` only evaluates server logs ([16](16-betrieb.md)). No cookies, fingerprinting, third party services. A cookie is only set if it is technically necessary (session after login); this is indicated by each login. If a cookie is necessary later, it will **on each visit** Re-confirmed, without preselected consent.

## Assessments (later)

When customer reviews are introduced, the shop must indicate whether and how it is checked that reviews come from real buyers (UWG idF Modernisation Directive). Suggestion: only buyers with serial number in the account can rate.
