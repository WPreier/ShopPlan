> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/03-webseiten-seda.md)

# 03 Websites and seda

**Version reference 16.12.2026:** For the entrance sedat 0.3.1 (d1f7d41) is the tested source level. From 0.2.11, rates are limited per route. Older data document earlier expansions. Prove the active version and configuration before release. The static backend seda is versioned separately.

> **Binding (since 1.0.5):** The price charged in the shopping cart and the cash register is binding; each page bears price version and time. "Without JavaScript, the price applies to catalog, search, shopping cart, revocation and account reading (Progressive Enhancement); passkeys, payment pages and delivery page need JavaScript ([42]](42-geschaeftsregeln-ablaeufe.md)Sections 3 and 9).

## Production of pages

1. **Content and right-hand side** (Start, Imprint, GTC, Data Protection, Cancellation Notice, Counselor) are listed as markdowns in the repository PPCShop (`inhalte/`). Every change is versioned with it. For legal texts, this is also proof of the text when it was applicable ([24]](24-rechtstexte.md)).
2. **Catalogue pages** (category, product, package, comparison) `ppc-sitegen` from PostgreSQL. Trigger:
   - PREIS_VEROEFFENTLICHT
   - Stock or supply forecast above or below a threshold
   - Product or package change
   - Change on layout or mandatory blocks

   Only the affected pages are created again. ppc-pubd collects changes and releases a new generation at most every 5 minutes. Thus, 10,000 price changes per day remain with around 290 publications.
3. **Feeds** for price comparison sports, `sitemap.xml` and structured data (schema.org) are generated in the same course ([21](21-marketing.md)).
4. Each publication is a **Generation**: a directory with all files and a **Manifesto**. The manifest contains path, size, SHA-256, content type and pre-compressed variants. `ppc-signer` signed it with Ed25519 and ML-DSA-65.
5. `ppc-sitegen` transfers the generation via TLS with HMAC signed request `ppc-pubd` on Edge VM. `ppc-pubd` checks the signatures, places them under `gen/<nr>` off, sets `current` atomicly re-enacted and sent `reload` to the admin socket of seda. Old generations are preserved to switch back.

## Layout contract

Pages are created in three places: ppc-sitegen (static), ppc-edge (account, cash register) and ppc-docgen (stocks). So that everyone looks the same, there are **a frame layout** With fixed placeholders:

| Placeholder | Contents |
|---|---|
| `kopf` | Logo, navigation, search, shopping cart icon, login |
| `brotkrumen` | Path |
| `inhalt` | Page content |
| `pflicht` | Mandatory blocks of the page (see below) |
| `fuss` | Imprint, GTC, data protection, revocation ("Revoke contract"), shipping, payment, accessibility, seal |
| `meta` | Title, description, canonical URL, structured data |

The templates are askama (rust, tested during construction). The contract (names, mandatory blocks, CSS classes) is versioned. If admin app and CurdCMS are to grow together later, the template language will be **Liquid** The number of the Liquid is available for Rust and .NET (Fluid, Scriban in Liquid Mode). The contract remains the same.

## Mandatory information in the product template

Missing a mandatory field, published `ppc-sitegen` the page does not and reports this in the admin app.

| Block | Contents | Basis |
|---|---|---|
| Price | Gross and net price; in case of action the lowest price of the last 30 days; discount per payment type | PrAG, § 9a PrAG |
| Delivery | Delivery forecast, delivery area, shipping cost rule; reference to environmentally friendly delivery options (own delivery with electric vehicles, collection delivery), only with verifiable information | § 4 FAGG idF VerbRÄG 2026 |
| Product safety | Manufacturer (name, brand, postal and e-mail address), possibly responsible person in the EU, product identification, picture, warnings in German | Art 19 GPSR |
| Energy | Energy label and product data sheet for monitors | VO 2017/1369, VO 2019/2013 |
| Charger | Pictogram with or without power supply, charge label; variant without power supply | RL 2022/2380 |
| Guarantee | harmonised notice on legal warranty | RL 2024/825, DVO 2025/1960 |
| Shelf life guarantee | harmonised label if the manufacturer gives a guarantee | RL 2024/825, DVO 2025/1960 |
| Software and updates | Update period according to manufacturer; with own software own commitment | § 7 VGG |
| Repairability and spare parts | Repair value (if available), availability of spare parts and repair instructions according to manufacturer; field empty → Note "no manufacturer specification" | FAGG idF VerbRÄG 2026 (BGBl I 59/2026), RL 2024/825 |
| Compatibility | suitable and not suitable products ([07](07-import-preis.md)) | Plan |
| Battery and used equipment | Note on withdrawal, data erasure and disposal | EAEC Regulation, Battery Regulation |
| Resignation | Note where an exception applies | § 18 FAGG |

Environmental statements only with proof (UWG idF EmpCo implementation).

## Media

| Medium | Format | Size per item (estimate) |
|---|---|---|
| Pictures | WebP and AVIF in two sizes (Preview 400 px, large 1600 px), original only in archive | 2 to 3 MB |
| 3D View | GLB (glTF binary), compressed; display with a self-hosted viewer (`<model-viewer>`, Apache 2.0) | 2 to 8 MB |
| Data sheets | PDF | 0,5 MB |

In 1,000 articles, the **about 5 to 12 GB**. Media rarely change, pages often. Therefore, run **two separate seda instances** (same program, two configurations):

| Process | Contents | Memory | Reload |
|---|---|---|---|
| `seda-seiten` | HTML, CSS, JS, fonts, feeds | less than 500 MB | until every 5 minutes |
| `seda-medien` | Pictures, 3D, PDFs | 5 to 12 GB, when reloading briefly double | rare, bundled |

Without charging if necessary, Edge-VM needs to **about 32 GB memory** (O-18). When reloading the media, the content is kept double for a short time, so media are bundled and rarely published.

## seda: unchanged in current state

**Default (6.12.2026):** seda remains as it stands on GitHub, without shop if necessary and without extensions for the shop. Tested at the stand **0.2.4** (Configuration Schema 2, commit `0a866e1`). The previous list S-01 to S-23 is deleted.

### What seda 0.2.4. can and how the shop uses it

| Property of seda 0.2.4. | Use in the shop |
|---|---|
| loads all files to memory when starting or reloading; never read requests from file system | Pages and media come completely from RAM |
| multiple sites with their own ports in one process, a shared reload | **two separate seda instances** (two systemd units, two configurations) so that a page reload every 5 minutes does not reload the media every time |
| Total limit `limits.max_content_bytes` (freely adjustable) | Pages: 512 MiB; Media: 14 GiB |
| Reload fail-closed via admin socket, or `SIGHUP` | ppc-pubd triggers the reload after it has tested the new generation |
| only compounds of `trust.allowed_peers`, only private addresses | only sedat may access |
| MIME type from the file extension (`mime_guess`), text formats with `charset=utf-8` | `.glb`, `.webp`, `.avif`, `.woff2`, `.webmanifest` will be checked in week 7; formats without suitable type will not be used |
| Prometheus indicators on your own loopback lister | Monitoring ([16]](16-betrieb.md)) |
| hardened systemd unit with watchdog | Taken over |

### What is missing and how the shop handles it

| Missed in seda 0.2.4. | Page 3 | Dealing with seda without changing |
|---|---|---|
| Keep-Alive to sedat (every answer closes the link) | a little more load between sedat and seda | up to 100 orders per day uncritical; measurement in load test (week 16) |
| `ETag`, `Last-Modified`, `Cache-Control` | without cache headers reloading browser files every time you call | **`Cache-Control` sets sedat** on `response_headers` per route (from sedat 0.2.2): `/assets/` and `medien.ppcshop.online` with hash in the file name `max-age=31536000, immutable`, HTML `max-age=60`. ETag and 304 still missing; uncritical |
| Compression (gzip, breadli) | HTML, CSS and feeds 3 to 5 times larger | Minimize HTML and CSS; Feeds for price portals remain uncompressed |
| Partial requests (`Range`) | large files only as a whole | No videos; keep 3D models below 8 MB |
| Verification of a signed manifesto | seda does not check hashes | **ppc-pud** checks signature and hashes before unlocking a generation; seda only sees checked directories (read-only) |
| own response header (CSP, HSTS, Referrer policy, Permission policy) | – | **Dissolved in sedat 0.2.1 to 0.2.4.** (`[security_headers]` and `response_headers` per route, O-47 completed). The CSP is adapted for the shop: `form-action` on `konto.ppcshop.online` and `kontakt.ppcshop.online`, `img-src` on `medien.ppcshop.online`. The dynamic services set their headers themselves. |
| Percentage encoding in paths | Paths with umlauts would not be accessible | ppc-sitegen only creates paths `[a-z0-9/._-]` |

**O-47 completed (6.12.2026):** sedat has been setting HSTS, CSP, Permissions Policy and Referrer Policy at the entrance since 0.2.1 and fixed response headers per route since 0.2.2.

### Configuration (seda 0.2.4., schema 2)

```toml
# /etc/seda/seiten.toml  (zweite Datei /etc/seda/medien.toml analog, Port 9082, 14 GiB)

**Versionsbezug 16.12.2026:** Für den Eingang sedat ist 0.3.1 (d1f7d41) der geprüfte Quellstand. Ab 0.2.11 existieren Ratenlimits je Route. Ältere Angaben dokumentieren frühere Ausbaustände. Die aktive Version und Konfiguration vor Freigabe nachweisen. Das statische Backend seda wird separat versioniert.
schema_version = 2

[sites.seiten]
listen = "127.0.0.1:9081"

[[sites.seiten.roots]]
path = "/"
root = "/srv/ppcshop/seiten/current"   # von ppc-pubd geprüft und umgeschaltet

[limits]
max_content_bytes = 536870912          # 512 MiB

[metrics]
enabled = true
listen = "127.0.0.1:9181"
```

The exact key names will be used in week 7 against `docs/CONFIG.md` from seda.

## JavaScript

JavaScript is allowed, self-hosted and without framework. Forms also work without JavaScript (post-redirect-get). Used for:
- ALTCHA
- Passkeys (WebAuthn)
- Customer prices, inventory, delivery forecast
- 3D View
- Page
- Comfort in the shopping cart and in the search

The content security policy only allows your own scripts, not an inline script.

## Prices on static pages

1. Each price publication will generate the affected pages, delivered within 5 to 10 minutes.
2. Shopping cart and cashier always calculate new from PostgreSQL.
3. If a price has changed since the page call, the cash register shows the new price before the order button.
4. Strike prices only with the 30-day low price from the journal.
5. Companies that have been notified see their terms and conditions above `konto.ppcshop.online/api/preise`; without JavaScript the list price.

Co-author: OpenAI Codex
