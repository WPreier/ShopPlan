> English machine translation for review · Co-author OpenAI Codex · [German source](../README.md)

# ShopPlan

[Deutsch](../README.md) · Co-author OpenAI Codex

Planning, specification and documentation of **PPCShop**, the self-built webshop of PPC (Pilgersdorf) for IT complete systems, peripherals, hosting and own software subscriptions.

**Current version: 1.0.53 of 21. December 2026** (in review; each change gets a new version number and an entry in [CHANGELOG](CHANGELOG.md))

[Test result, open decisions and start conditions](docs/56-konsistenz.md) · [Technical decision and work packages of phase 1](docs/55-technik-phase-1.md) · [Risikes and CRA](docs/51-abnahme.md) · [roll samples, automatic total test and appointments](docs/52-beratung-terminplan.md) · [Deep check, benchmark and AI schedule](docs/54-tiefenpruefung-benchmark-ki-plan.md)

## In short,

- **Pages:** static pages from markdown and catalog data about **seda 0.2.4. unchanged** (two instances: pages and media) **sedat** (TLS 1.3 with X25519MLKEM768).
- **Dynamics:** modular monolith **ppc-core** with few isolated services **ppc-edge** (account, cash register, forms), **ppc-payhook**, **ppc-mcp**, all **behind sedat as the only entrance** (O-60), excluding public ports; common substructure `sedat-kern` as versioned Crate ([41](docs/41-architektur-sicherheit-pruefung.md)). Contact form via **Tannbru**, Mails via **M-Con**.
- **Data:** **PostgreSQL** as the only source of truth, with synchronous standby node and tested failure model ([40](docs/40-ausfallmodell-integritaet.md)); **No redis** ==References====External links== Three data classes with clear deletion and retention rules ([39](docs/39-datenklassen-loeschung.md)).
- **Journal:** Invariable, with exact hash contract and daily Merkle tree; write path via a protected database function in the same transaction (determined O-79); seal from separate **Signing Service** (Ed25519 + ML-DSA-65), publicly verifiable.
- **Security:** **No own PKI**: Let's Encrypt certificates, passkeys for people, private secrets between services. No VPN.
- **[Distribution phases and payment](docs/53-vertriebsphasen.md)** · Phase 1 only personally activated direct customers on account. Phase 2 additionally registered companies with invoice, direct transfer, SEPA direct debit and credit card via Stripe. Phase 3 additionally running customers and private customers with direct transfer and SEPA direct debit without online limit as well as card, Klarna and PayPal via Stripe up to and including 1,000 € gross per order.
- **Contracts:** Software subscriptions, hosting as a service, colocation and managed service (no rent, no leasing), self-calculated; EU-OSS.
- **Evidence:** PDF/A-3b with Typest templates and **E-bill embedded** (Factur-X, ebInterface 6.1) from start, Peppol via ecosio; monthly **BuErf package** to the tax consultancy (BMD NTCS).
- **Customer app:** Mobile apps for iPhone and Android **Moved to later** (planning in [25](docs/25-kunden-app.md) for Windows and Mac an installable web app (determine).
- **Tools:** **Admin app** (WPF, .NET 10, only via Admin API and Admin MCP, four security levels (declined O-82), critical actions with transaction confirmation via hardware key), **Delivery page in the browser** (QR label on the package, live tracking, time recording, password safe), **Public MCP** (anonymous), **Testclient** and **AI test prompt**.
- **Total test:** fully automatic with virtual customer, admin, product, package and payment ([26](docs/26-gesamttest.md); Compulsory for monthly release and for modifications, for fixes only for reference to other parts.
- **Release cycle:** Operating errors immediately, small items and extensions at most monthly, as required; each update with relapse to the previous version ([36](docs/36-release-zyklus-rueckfall.md)).
- **Services:** System directory (previously "Digital Twin"), zero-touch order via QR, AI-offer configurator ([37](docs/37-servicedienste-ideen.md)), the burden of several carriers ([38](docs/38-mehrere-laeger-aufwand.md)); further ideas in the [Extension catalogue](docs/43-erweiterungskatalog.md).
- **Relapse procedures (since 1.0.14):** Catalogue of all 36 processes with cancellation, time out, errors and proper completion; Cash register with cash register and check chain K-01 to K-20 ([47](docs/47-ablaeufe-rueckfaelle.md)). [Novelties for applications for aid](neuheiten/README.md), the book version ["simply explained"](buch/README.md) and a [source directory](quellen/README.md). Since 1.0.15 [Promotion documents for NLnet and FFG](foerderung/README.md). Since 1.0.18 [Admin tasks, minimum stock and supplier choice](docs/48-admin-aufgaben-lager-lieferanten.md). Since 1.0.21 [Seal services: contracts and own offer](docs/49-siegeldienste-vertraege.md). Since 1.0.25 [CRADiPa in PPCShop](docs/50-cradipa-anbindung.md).
- **PPC as manufacturer (since 1.0.10):** all EU regulations with procedures ([44](docs/44-herstellerpflichten-konformitaet.md)), since 1.0.11 with complete AI regulation, packaging regulation complete ([45](docs/45-ppwr-verpackung.md), supply chain and security evidence with SBOM, VEX, SLSA, reproducible builds, vulnerability and incident sequence ([46](docs/46-lieferkette-sicherheitsnachweise.md)).
- **Service:** for running customers Season after travel time from customer-PLZ (from 100 € to 30 min, from 200 € to 60 min, from 500 € to 2.5 h free, otherwise 50 €/h), customer with purchase contract without delivery costs; usually visible in customer account ([09](docs/09-lieferung.md)).
- **Scale:** 1 to m inputs with 1 to n data storage, standalone services, dialling of the ladder via PostgreSQL ([27](docs/27-skalierung-nm.md)).
- **Open:** the whole shop and documentary is open source; the service is sold. Public **Transparency and CRA page** without notification ([29](docs/29-transparenz-cra.md)), public **Status page** Green/Orange/Red/Grey/Blue ([33](docs/33-ueberwachung-statusseite.md)).
- **Emergency safety:** Self-attack per attacker, emergency operation within 1 hour, restart within 24 hours, defined failure model instead of "no data loss" ([32](docs/32-selbstangriff-sicherheit.md), [40](docs/40-ausfallmodell-integritaet.md)); residual risks include only tested measures ([41](docs/41-architektur-sicherheit-pruefung.md)); smoke test of all functions after each change ([31](docs/31-schnittstellentests-risiko.md)); complete mirror independent of GitHub ([30](docs/30-lokale-sicherung.md)).
- **Input:** sedat becomes central entrance; Wolfgang expands sedat to secure n:m IP frontend proxy ([28](docs/28-eingang-sedat-cluster.md)).
- **KI:** local model via ollama with daily RAG for search, offers, share emails, mail orders and mail templates; no customer data to third parties ([34](docs/34-ki-lokal.md)).
- **Sales and companies:** Purchase only with confirmed account, request for quotation without registration, lists, budgets with release, vouchers and promotional codes, seasons from 11 pieces, reviews with 1 to 5 penguins, multiple carriers, additional services ([35](docs/35-verkauf-firmenfunktionen.md)).
- **Licence:** Apache 2.0 for code (PPCShop), CC0 1.0 for documentation, CRA page and legal notices (this repository).
- **Languages:** Rust, Go (existing), C# (Admin app, if applicable). Payment plugins), later Swift and Kotlin (only surfaces of the customer app), JavaScript in the browser, Shell/PowerShell for operation. No python, no PHP.

![System architecture](../diagramme/01_systemarchitektur.png)

## Structure of the repository

| Folder | Contents |
|---|---|
| [`docs/`](docs/00-uebersicht.md) | Architecture and implementation plan in 55 chapters (00 to 54), start: [00 overview](docs/00-uebersicht.md) |
| [`recht/`](recht/README.md) | Legal register with all obligations, source list, download scripts for the original texts (EUR-Lex, RIS) |
| [`bmd/`](bmd/buerf-spezifikation.md) | BuErf specification for tax consulting and design of the [BuErf bridge](bmd/bruecke/README.md) |
| [`tests/`](tests/README.md) | Test concept, [Scenarios catalogue](tests/szenarien.md)[Test client and test MCP](tests/testclient.md)[AI test prompt](tests/ki-pruefprompt.md) |
| [`gesamt/`](gesamt/shopplan-gesamt.md) | **General document**: all parts in a file, created with `gesamt/erzeugen.sh` (re-create after each change) |
| [`diagramme/`](../diagramme) | all diagrams as PNG with Graphviz sources (`.dot`) |
| [`neuheiten/`](neuheiten/README.md) | **Conveyor kit**: eight separate documents N-01 to N-08 on procedures that are not available as open source according to our search; individually available for funding applications |
| [`foerderung/`](foerderung/README.md) | **Support documents** (since 1.0.15): technical overall description with connections, three NLnet applications (since 1.0.24 lapsed, only archive), funding landscape and decision FLOSS/fund (O-103), FFG project description small project, checklist for submission |
| [`buch/`](buch/README.md) | **"PPCShop simply explains**: Book version in 20 chapters with glossary, for school classes, customers and e-book experts; e-bookable |
| [`quellen/`](quellen/README.md) | **Source list**: Law (EUR-Lex, RIS), technology and standards, state of the art, with call date |
| [`archiv/`](../archiv) | Previous versions of the traceability |

## Reading order

1. [00 Chart](docs/00-uebersicht.md): what has changed, chapter directory
2. [17 Implementation plan](docs/17-umsetzungsplan.md): module weeks, six start stages (0 to 5) and advance points for partners
3. [18 Points open](docs/18-offene-punkte.md): what to clarify with the tax consultancy, WKO, bank and suppliers
4. [24 Legal texts](docs/24-rechtstexte.md) and [Regular register](recht/README.md): Obligations, deadlines and texts to be written
5. [Independent test 1.0.4](review/shopplan-review-1.0.4-unabhaengig.md) and the new binding chapters [39](docs/39-datenklassen-loeschung.md) to [43](docs/43-erweiterungskatalog.md); since 1.0.10 additional [44](docs/44-herstellerpflichten-konformitaet.md) to [46](docs/46-lieferkette-sicherheitsnachweise.md), since 1.0.14 [47 Processes and relapses](docs/47-ablaeufe-rueckfaelle.md)
6. [Review 0.4.1 (historical)](review/shopplan-review.md): earlier examination; describes partly rejected decisions (VPN, Mollie, seda-extension) and is **no current request**

## Download legal texts

```bash
./recht/herunterladen.sh                                          # Linux
powershell -ExecutionPolicy Bypass -File .\recht\herunterladen.ps1   # Windows (5.1 oder pwsh 7)
```

The texts are already downloaded and are available in the Drive folder ShopPlan below `recht/texte` (not in the Git). A new run she puts in `recht/texte/` ab. Hash and call date are available in `MANIFEST.tsv`. A second run skips existing files; `--erneut` ==References== `-Erneut` Recharges everything.

## Related projects

| Repository | Role in the shop |
|---|---|
| [sedat](https://github.com/WPreier/sedat) | Reverse proxy before seda; template for `sedat-kern` of own services |
| [seda](https://github.com/WPreier/seda) | static backend, unchanged in the state 0.2.4. ([03](docs/03-webseiten-seda.md)) |
| [M-Con](https://github.com/WPreier/M-Con) | Mail delivery with attachments, unchanged |
| [Tannbru](https://github.com/WPreier/tannbru) | Contact form with ALTCHA |
| Ticket system | Tickets; in the shop only link and stub interface |

## Note

The legal sections assign obligations to technical implementation and do not replace legal advice.

Co-authors: OpenAI Codex, Google Antigravity (Gemini)

Update German and English documents together. Run `node tests/languages.mjs` to check coverage. Supply a Git reference to compare changes.
