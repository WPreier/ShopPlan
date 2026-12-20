> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/16-betrieb.md)

# 16 Operation

> **Binding (since 1.0.5):** Database: synchronous standby node, WAL archive in its own administration domain, manual change to [40]](40-ausfallmodell-integritaet.md). Redis is not to be taken off (decided O-80). Emergency manual outside the RZ and second emergency access ([41](41-architektur-sicherheit-pruefung.md)Section 6).

## Data centre

Data center, network and backup are PPC's business and are considered to be given to the plan:
- Proxmox clusters with Ceph, multiple-secure
- Starlink as a return route for management
- triple backup, local and remote

The shop needs:

| VM | Services | Guideline |
|---|---|---|
| Edge | sedat, seda pages, seda media, ppc-pubd, ppc-edge, ppc-payhook, ppc-mcp, tannbru | 4 vCPU, **32 GB RAM** (Media in memory, [03](03-webseiten-seda.md)), 100 GB |
| App | ppc-core, ppc-ledger, ppc-verify, imports, Crawler, ppc-sitegen, ppc-docgen, ppc-bank, ppc-buerf, ppc-stats, M-Con | 4 vCPU, 16 GB RAM, 200 GB |
| Signature | ppc-signer | 1 vCPU, 2 GB RAM |
| Data (D1) | PostgreSQL write nodes | 4 vCPU, 16 GB RAM, 200 GB |
| Data (D2) | PostgreSQL synchronous standby node, other proxmox clusters in the other room (O-81) | as D1 |
| Staging | Copy with anonymised data | Small |
| WORM | MinIO local and copy to EU provider with Object Lock Compliance for seven years (O-09) | grows with the documents |

## Delivery

1. **Rust services** are reproducible built, signed via ppc-signer and delivered as a binary with systemd-unit.
2. **One shell script per service**: Check, copy, copy, `--validate`Restart, health check, turn it down if it's not working.
3. **Admin app** as signed MSIX package.
4. **Shop pages, content and delivery page** over ppc-sitegen and ppc-pubd as a signed generation.
5. **Database changes** only about versioned migrations (actual status `ppc-db`, O-12 decided on [55](55-technik-phase-1.md)) with `ppc_migrate`, logged as ADMIN_ACTION.
6. **Order:** Delivery after production only when the test levels 5 to 7 are green on staging; bug fixes according to the rules in [36](36-release-zyklus-rueckfall.md).
7. **Relapse:** the last three versions per service remain on the VM (`/opt/ppc/<dienst>/<version>/`Reference `current`); Only "expand, then clean up" with reverse script; Proxmox snapshot before each migration and any operating system update ([36]](36-release-zyklus-rueckfall.md)).
8. **Open Source:** Code, documentation and releases public (Apache-2.0 and CC0, O-44); secrets and configuration of production never.

## Data backup (share of the shop)

| System | Security | Objective |
|---|---|---|
| PostgreSQL | WAL archiving on a continuous basis, full backup daily, encrypted | Recovery at any time |
| WORLD archive | Object Lock + Replication | no loss |
| ppc-signer | Key encrypted offline in two places | Rebuilding the VM without key loss |
| Page generations | from Git and PostgreSQL reproducible | – |

In addition, a separate backup computer with its own login data retrieves a copy (pull) that cannot be deleted from the hypervisor ([32]](32-selbstangriff-sicherheit.md)). Code, plan and programs are additionally in the local mirror ([30]](30-lokale-sicherung.md)). The restoration is tested quarterly for staging; after that, the `ppc-verify` confirm the chain to the last seal.

## Monitoring

Active samples, smoke test in production and the public status side are listed in [33](33-ueberwachung-statusseite.md). Prometheus collects measured values from sedat, seda, ppc-edge, ppc-payhook, ppc-mcp, ppc-core and PostgreSQL. Alarms go via M-Con at:
- Error of ppc-verify, missing tag seal, unpublished seal
- The Commission has also been involved in the implementation of the `journal.buchen()` (instantly)
- Failed feed or crawler run, price suggestions older than 24 hours
- seda memory over 90%, rejected file because of wrong hash
- Webhook without assignment, open refund from day 10 after revocation
- Failed EBICS call, return debit, card return
- OSS threshold at 80 %
- issued certificates, failed backup
- CRA-reporting (manually triggered)

## Logs and statistics

| Log | Contents | Storage |
|---|---|---|
| Access log (sedat, ppc-edge, ppc-mcp) | Time, path, status, size, referrer, user agent, **IP shortened** after 24 hours | 7 days complete, then only key figures |
| Audit log (sedat core) | Locking, rejecting | 30 days |
| Application Log | Errors, procedures, no personal data in plain text | 30 days |

`ppc-stats` evaluates the access logs daily: visits (estimated from IP hash with daily salt), page views, entry pages, search terms, product views, cancellations in the shopping cart (from events), origin (referrer, price portals). Results only as sums in the admin app. No cookies, no third parties ([21](21-marketing.md)).

## Costs (current, without data center)

| Item | Basis | Height |
|---|---|---|
| Stripe | Percentage per card payment | 1.5% + € 0.25 (EEA standard card) |
| SEPA direct debit, EBICS | Bank conditions | According to Sparkasse (O-14) |
| Let's Encrypt | – | 0 € |
| Domain, DNS | – | Low |
| WORLD object storage | per GB and month | O-09 |
| Package Service | per package | O-15 |
| Packaging licence | je kg | O-04 |
| Peppol access point ecosio | per invoice or flat rate, request a quote | O-37 decided |
| Code-signing (DigiCert or GlobalSign, OV) for the Admin app | per year, to obtain an offer | O-41 decided |
| Legal review of texts | unique | V-09 |
| External VM for status page and samples | per month, low | O-63 |
| Mac mini for iOS build and test | unique | O-57 |
| Original DYMO labels | Per role | O-34 |

## Operations manual (consists of modules)

Start-up and shutdown, emergency operation "Shop closed and read-only operation, restart from nothing, key change (ppc-signer, EBICS, HMAC), restoration, shutdown of a page generation, journal alert, CRA notification, data protection incident (72 hours), month close, handover to the tax consultancy, OSS quarter, inventory, performance lock and unlocking.

Co-author: OpenAI Codex

## Business addresses for staging and operation

| Service | Address or reference | Decrease |
|---|---|---|
| sedat | Public shop hosts on HTTPS 443 | Check the only public entrance, active version and routes according to Chapter 28 |
| seda Pages and Media | 127.0.0.1:9081 and :9082 | Example from Chapter 03, only locally |
| seda metrics | 127.0.0.1:9181 for pages | configure separate media metric port, no double occupancy |
| ppc-admin | 127.0.0.1:8095 | HTTP in current setup, TLS before according to A-ADM-06 before level 0 |
| Cradipa edge | 127.0.0.1:8787 as an example | configure actual base address internally and check for SD-04 to SD-09 |
| ppc-signer | 10.10.0.20:8443 according to the service template | Check internal sample address, transport and accessibility separately |
| ppc-payhook | pay.ppcshop.online via sedat | Set internal target before phase 2, write stop after chapter 40 |
| M-Con, KMBHelp, ecosio, TSA and WORLD | Basic address per environment from the respective contract | IF-11/13/05/30/16, test assignment and return channels before activation |

No secret access data to the directory. A port alone does not occupy TLS or an active deployment.
