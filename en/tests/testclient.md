> English machine translation for review · Co-author OpenAI Codex · [German source](../../tests/testclient.md)

# ppc-testclient and ppc-test-mcp

Situation at 5.12.2026 · Draft

Two tools from the same Rust-Crate:

- **`ppc-testclient`**: Command line program that includes all scenarios [`szenarien.md`](szenarien.md) as customer, company customer, delivery company, admin and payment provider. It runs in CI against staging and delivers JUnit-XML and a markdown report.
- **`ppc-test-mcp`**: MCP server with the same building blocks as tools. An AI agent can use this to explore and check the shop freely (see [`ki-pruefprompt.md`](ki-pruefprompt.md)).

Both running **only against staging or local**. The target URL is checked against a list of permitted environments when starting. Production host names are locked.

## Blocks

| Block | Ability |
|---|---|
| Customer | Registration, email confirmation (via mailpit), TOTP from stored test secret, passkey via virtual authentication, session with cookie and CSRF tokens |
| Shop | Search, load product page and check required information, shopping cart, checkout, order, account, revocation button, return, ticket |
| Payment: | Stripe test mode, simulator plugin `pay-sim`, Card, Klarna and PayPal in Stripe test mode and EBICS simulator (direct debit, return debit): Complete payment, reject, trigger 3-D Secure, Webhook; generate EPC QR payment as katt.054 |
| Box | Mailpit API: read a recipient's mail, check attachments (PDF/A, content), follow links |
| Notification | Delivery API with test passkey (virtual authenticator): Get tour, scan, QR transfer with receiver caption, parking with photo |
| Admin | Admin API with test device and test keys: price sharing, customer sharing, cancellation, monthly closing |
| Uhr | Present test clock (days, hours), only in builds with feature `testuhr` |
| Feeds | Fill feed simulator with file variants (normal, price jump, empty, broken) and trigger run |
| Test | `ppc-verify` run, create BuErf package and send to the bridge in test mode, read seda status |
| Contract | Load OpenAPI files and create valid and invalid requests for each operation |

## Scenario files

Scenarios are described as TOML files. This is not a script, but data that the test client executes.

```toml
id = "RUE-03"
titel = "Erstattung nach Rücktritt binnen 14 Tagen"
prioritaet = "A"
grundlage = "§ 14 FAGG"

[[schritt]]
aktion = "kunde.anlegen"
typ = "privat"
adresse = "AT-2873"            # ≤ 200 km

[[schritt]]
aktion = "shop.bestellen"
artikel = ["MINI-PC-X1"]
zahlart = "stripe.karte"

[[schritt]]
aktion = "zustellung.uebergeben"

[[schritt]]
aktion = "uhr.vorstellen"
tage = 5

[[schritt]]
aktion = "kunde.widerrufen"
erwartet = { status = 200, mail_betreff_enthaelt = "Eingang Ihres Rücktritts" }

[[schritt]]
aktion = "uhr.vorstellen"
tage = 13

[[schritt]]
aktion = "pruefe.erstattung"
erwartet = { zahlungsmittel = "gleich", betrag = "voll_inkl_lieferkosten", spaetestens_tag = 14 }

[[schritt]]
aktion = "pruefe.journal"
ereignisse = ["RUECKTRITT_ERKLAERT", "GUTSCHRIFT_ERSTELLT"]
```

## MCP tools from `ppc-test-mcp`

| Tool | Purpose |
|---|---|
| `umgebung_info` | Target URLs, version of all services, current test clock |
| `kunde_anlegen`, `kunde_anmelden` | Test customers in all variants (Private AT, AT company, EU company, foreign) |
| `shop_suchen`, `shop_produkt`, `shop_warenkorb`, `shop_kasse`, `shop_bestellen` | Purchase process via public interfaces |
| `zahlung_abschliessen`, `zahlung_ablehnen`, `webhook_senden`, `ueberweisung_buchen` | Simulate payment cases |
| `postfach_lesen`, `anhang_pruefen` | Check mails and PDFs |
| `zustellung_tour`, `zustellung_bestaetigen` | Simulate delivery page |
| `rueckgabe_anmelden`, `widerruf_erklaeren` | Returns |
| `ticket_anlegen`, `ticket_status` | Support via the ticket system stub (in staging a simulator) |
| `mandat_erteilen`, `lastschrift_lauf`, `ruecklastschrift` | SEPA via the EBICS simulator |
| `vertrag_abschliessen`, `vertrag_kuendigen` | subscriptions, hosting, colocation |
| `qr_uebergabe`, `abstellen_mit_foto` | Transfer variants of delivery |
| `alarm_anlegen`, `optin_bestaetigen`, `abmelden` | Newsletters and alerts |
| `crawler_lauf` | Market price crawler against a test price page |
| `uhr_vorstellen` | Test deadlines |
| `admin_aktion` | shared admin actions with test keys |
| `journal_pruefen`, `journal_ereignisse` | ppc-verify and read access to events of a process |
| `buerf_exportieren`, `buerf_pruefen` | Monthly export and bridge inspection |
| `seda_status` | Memory, files, generation of both seda instances (Prometheus) |
| `szenario_ausfuehren` | Execute a scenario from the catalogue completely |
| `bericht_eintragen` | Save results with scenario ID, severity, evidence (request IDs, mail IDs, screenshots) |

For the interface, the agent also uses a browser via MCP, for example Playwright MCP. This is how he checks what a person sees: representation, mandatory information, accessibility, error messages.

## Safety of test tools

1. Test passkeys, test secrets and test sign key are available only in staging. Production does not know them; their public keys are not on a production list.
2. `uhr_vorstellen` and `admin_aktion` There are only staging builds.
3. Each action of the agent is logged with time and tool. The report refers to this.

Co-author: OpenAI Codex
