> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/28-eingang-sedat-cluster.md)

# 28 Entrance: sedat central or separated, sedat as n:m-cluster, route service

**Version reference 16.12.2026:** For the entrance sedat 0.3.1 (d1f7d41) is the tested source level. From 0.2.11, rates are limited per route. Older data document earlier expansions. Prove the active version and configuration before release. The static backend seda is versioned separately.

**Mission (6.12.2026):** Assessment of whether sedat as a **central entry point for all services** Unlike separate inputs per service with sedat, it is only suitable for the websites. Consider sedat to a **n:m cluster with load distribution** The For the route planner (O-55) assess whether a service of its own is easier, safer and cheaper than an extension of sedat.

## What sedat 0.2.4. could do (checked at code, as at 6.12.2026; at that time as at 0.2.10 see below)

| Ability | Status |
|---|---|
| TLS 1.3 with X25519MLKEM768, ACME DNS-01 with ARI, h2, h3 (experimental) | available |
| Forwarding to host and path prefix (`[[routes.hosts]]`) an **exactly one** Upstream per route (http or https, optional mTLS, Allowlist, DNS pin) | available |
| Streamed response, request ID passed, PROXY protocol v2 | available |
| Global Security Header, Response Header per Route | available (0.2.1 to 0.2.4) |
| Limits: connections, headers, **`max_body_bytes` (Standard 1 MB) and `request_timeout_secs` (30 s) only global** | available, but not per route |
| Rate limit and lock per IP; lock list divisible over multiple processes (file with HMAC) | available; counters only per process |
| Prometheus, `/health` and `/ready`, Self test, New load in operation, seccomp, Landlock | available |
| Several upstreams per route, health assessment of upstream, load distribution | **Missing** |
| Limits and time limits per route (e.g. B. Photo upload 15 MB, MCP stream 10 min) | **Missing** |
| Access per route only from certain networks (for `admin`) | **Missing** (now only about nftables per listener) |
| Locks and counters over several **Computers** Share | **Missing** (today only common file) |
| WebSocket | It is not needed (MCP uses Streamable HTTP, Live tracking uses queries, and is not needed. Server-Sent Events) |

## Three variants

| | **A: Separate inputs** (Status up to 0.5.3) | **B: a sedat for everything** | **C: sedat central, three instances according to need for protection** (Recommendation) |
|---|---|---|---|
| Structure | sedat only for `www` and `medien`; ppc-edge, ppc-payhook, ppc-mcp, tannbru and admin API schedule TLS themselves with `sedat-kern` | a sedat process per node takes all names and directs to the services | The same sedat program is running as **sedat-web** (`www`, `medien`), **sedat services** (`konto`, `pay`, `mcp`, `kontakt`, `status`- samples) and **sedat-admin** (`admin`, only from shared networks); per own address, configuration, limits, user |
| TLS and PQC code | six digits (sedat + five services with sedat core), each correction six times | one body | one place, three configurations |
| Service Attack Area | every service hangs itself on the Internet | Services only internal (loopback or internal network) | Services only internal |
| Failure due to error in the input | meets a service | meets **all** | meets one instance; the others continue to run |
| ==References== B. Flooding `www`) | meets only `www` | can carry payment and account | separate processes and limits: `pay` remains accessible |
| Locks, limits, logs, headers, certificates | Other implementations per service | uniform | uniform |
| Establishment for one person | many certificates and listers | The easiest way to do this is to | simple (one program, three files) |
| Necessary expansion of sedat | none | Limits per route, upstream pools, net filter per route | Same as B |
| Fits E-02 / ADR-03 (5.12.2026) | ja | No | No, **Change of decision necessary (O-60)** |

**Evaluation:** Variant B saves the most, but bundles every risk in a single process. Variant A is the most severe separating, but multiplies the safety-critical TLS code and the number of places to correct in rustls, aws-lc-rs or hyper in case of an error. **Variant C** combines both: a verified code base for everything that hangs on the Internet, and yet separate processes for web, services and administration. The services themselves are losing their public listener and thus the bulk of their attack area.

**Decided 6.12.2026 (O-60):** sedat becomes central entrance. Wolfgang builds sedat himself into a **secure n:m IP front-end proxy server** ==References== The division into three instances remains the recommendation of the plan; it is pure configuration.

**Recommendation: Variant C**, under two conditions:
1. sedat gets the missing functions. **Filled with 0.2.10 (8.12.2026)** Except for S-07, the **not being implemented at present** (Decision 8.12.2026, O-86: an active node plus failover; S-07 required a global load balancer).
2. Each service only listens internally; a separate public listener is asked to listen to `sedat-kern` remains possible as an emergency route (configuration, no modification), but is not operated.

`sedat-kern` remains as a library for **Internal** TLS connections (edge → ppc-core, ppc-core → ppc-signer) and for outgoing connections.

![Input variant C](../../diagramme/11_eingang.png)

## Situation as at 8.12.2026 (O-61)

Wolfgang Preier has installed the desired changes himself (Meldung 8.12.2026, 03:38). The public level was examined `main` from sedat **0.2.10** (Commit 9fda529, 8.12.2026), before 0.2.6 and 0.2.8. **All 220 tests** (Library and integration) run green, including new tests on the real proxy for 403 through the network filter and 504 on hanging upstream.

**Addendum 9.12.2026:** Current status is sedat **0.2.15** (`main` A0dd8e9). 0.2.11 to 0.2.14 Wolfgang Preier built (among others) Manufacturer and author's details). 0.2.15 (Claude, PR 43): Security updates `serde_json` 1.0.157 and `url` 2.5.9 (RustSec messages), green CI (formatting and new clippy checks). Open, reported to Wolfgang: `chrono` and `rustls-pemfile` are no longer maintained (RUSTSEC-2026-0543, RUSTSEC-2025-0134) and should be replaced.

| Nr. | Function | Situation 0.2.10 |
|---|---|---|
| – | several instances (`sedat@…`), Attack Locks (fail2ban-like), Shared Locklist over file with HMAC; Common `/run/sedat` remains on restarts | **available** (0.2.5, 0.2.6, 9fda529) |
| S-01 | Limits per route | **available** (0.2.7, 0.2.9): `max_body_bytes`, `max_response_body_bytes` (0 = unlimited for currents), `request_timeout_secs`, `response_timeout_secs`, `response_idle_timeout_secs` Per path. In 0.2.10 only global IP limit. Since 0.2.11 additional `rate_limit_per_ip` and `rate_limit_burst` per route. Check version and active configuration before use |
| S-02 | long answers per route | **available** (0.2.7, 0.2.9): Maximum duration and idle limit per path; Server-Sent Events and Streamable HTTP are no longer cut off from the body limit of the request |
| S-03 | Upstream pools | **available** (0.2.10): `upstreams = […]` with `upstream_policy` `first`, `rr` or `random`. **Deviation from the plan:** no weight and no procedure "lowest open requests"; for PPC to launch without meaning (one to two nodes per service) |
| S-04 | Health assessment | **available** (0.2.20): active examination per member (`tcp`, `head` or `get`, distance and time limit adjustable); sick members are skipped, all ill → 503; ratio `sedat_upstream_up`, Admin command `upstreams`. **Derogation:** no passive test (mistakes in operation a member do not immediately take out); the repetition (S-05) captures this for GET and HEAD |
| S-05 | Repeat | **available** (0.2.10): `retry_max`, `retry_backoff_ms`, `retry_methods` (Standard GET and HEAD); only before sending a byte of the response; next pool member |
| S-06 | Network filter per route | **available** (0.2.8, 0.2.9): `client_allowlist` and `client_denylist` per path; IPv4 addresses on `[::]`-Listeners are standardized (also for locks and rate limit) |
| S-07 | Exchange between computers | **Not implemented at present** (Decision 8.12.2026, O-86): an active node plus failover; lock over one file per computer |
| S-08 | Indicators per upstream | **partly**: State per upstream; response times per upstream missing |
| S-09 | Load and fuzzing tests | **partly**: Integration tests for 403 and 504; load test with failure of individual upstreams still open (part of the overall test, [26](26-gesamttest.md)) |

The five hints from the 0.2.8 test are all fixed in 0.2.9.

**PPC configuration rules (binding):**

1. `retry_methods` stay **GET and HEAD**. POST, PUT, PATCH and DELETE are never included in the list: sedat cannot know if the first attempt has already worked on the upstream. The permanent Idempotency in PostgreSQL ([40]](40-ausfallmodell-integritaet.md)) protects against double bookings, but repeats of written requests belong in the client, which `Idempotency-Key` The Proposal to sedat (optional): `retry_require_header = "Idempotency-Key"` for methods other than GET and HEAD.
2. For the path of `ppc-mcp` (Streamable HTTP) apply `max_response_body_bytes = 0`, `response_timeout_secs = 3600` and `response_idle_timeout_secs = 120`.
3. Für `admin.ppcshop.online` The following shall apply: `client_allowlist` = Office network (O-30), in addition to nftables.
4. Health assessment with `get` on `/ready` every service, distance 2 s, time limit 1 s.
5. Webhook Path from `ppc-payhook`: `max_body_bytes = 1 MiB`, `request_timeout_secs = 10`No repetition.

## Initial requirements for sedat (S-01 to S-09)

| Nr. | Function | Contents | Cost (estimate) |
|---|---|---|---|
| S-01 | Limits per route | `max_body_bytes`, `request_timeout_secs`, Rate limit per route; default remains global | 2 days |
| S-02 | Long answers | Server-Sent Events and Streamable HTTP without termination after 30 s, with its own maximum duration per route | 1 Tag |
| S-03 | Upstream pools | several upstreams per route with weight; procedure "lowest open requests" | 3 days |
| S-04 | Health assessment | Active (`/ready` per upstream all 2 s) and passive (count errors, remove upstream for 30 s) | 2 days |
| S-05 | Repeat | only for GET/HEAD and for requests with `Idempotency-Key`, at most once, to another upstream | 1 Tag |
| S-06 | Network filter per route | allowed source networks per host (for `admin`), in addition to nftables | 1 Tag |
| S-07 | Cluster status | Locks and Rate Limit Counters between **multiple computers** Exchange: list of neighbors in the configuration, HMAC-signed messages about TLS, no consensus needed (a lock applies as soon as a node reports them) | 4 days |
| S-08 | Key figures | per upstream: response time, error, condition; cluster: neighbours reachable | 1 Tag |
| S-09 | Tests | Load test with failure of individual upstreams and nodes; fuzzing of the new configuration | 3 days |

As of 8.12.2026: S-01 to S-06 are implemented (see above). S-07 is not currently implemented (O-86 decided: an active node plus failover; more nodes only, if necessary, then with global load balancer); S-08 and S-09 likewise only then. sedat maintains PPC itself (previous point V-18).

**This is what the cluster looks like:**

| Level | n:m-Relationship | Transposition |
|---|---|---|
| Internet → sedat nodes | 1:m | DNS with multiple addresses and short TTL; one common address per location via VRRP (keepalived). A knot whose `/ready` Fails to return the address. |
| sedat nodes → Services | m:k | Upstream pools (S-03, S-04) |
| sedat nodes among themselves | m:m | Currently no longer available: an active node plus failover (O-86 decided 8.12.2026), locklist per computer; S-07 not implemented |
| Certificates | per node | each node gets its certificates itself via DNS-01; at up to four nodes this remains far below the limits of Let's Encrypt |
| Configuration | Same on all nodes | is distributed from the repository, `--validate` before reloading |

A "load distributor before sedat" (HAproxy o. It is not necessary to do so.

## Route service for arrival time (O-55)

**Default (6.12.2026):** Valhalla, all data for Central Europe locally; if necessary own process or service; connected via an interface to allow it to be exchanged.

| | Valhalla as **own internal service** (Recommendation) | sedat to develop a "multimodal, multi-knotigen" service | external route service (HERE, Google, Mapbox) |
|---|---|---|---|
| Effort | Setup 2 to 3 days, data update as script | very high: routing is a specialist logic, not an initial topic | Low |
| Security | only internally accessible, no customer data externally | significantly increases the attack area of the input | Addresses of the customers and locations of the delivery companies go to third parties (GDPR, often third countries) |
| Current costs | only computing power in your own data center | Development time | per query, contract |
| Exchangeable | Yes, via the interface `RoutePlanner` | No | ja |

**Recommendation:** sedat remains a slim entrance. Valhalla is running as her own service **`ppc-route`** on a small VM (Routing-VM) in the core zone:

| Part | Definition |
|---|---|
| Programme | Valhalla (Open Source, MIT), as a finished package or package. Container image of the Valhalla community; no own code in the route core |
| Interface in the shop | Rustic trait `RoutePlanner` in ppc-core with the calls `fahrzeit(von, nach)`, `reihenfolge(stopps)`, `matrix(orte)`; first adapter Valhalla, replacement OSRM or GraphHopper without modification on the rest |
| Accessibility | only from ppc-core; Valhalla listens to loopback, before that a sedat instance with Let's Encrypt certificate and HMAC check over sedat core; no Internet access except for data retrieval |
| Data | OpenStreetMap extracts from Geofabrik for Austria, Germany, Switzerland, Liechtenstein, Czech Republic, Slovakia, Hungary, Slovenia, Poland and Northern Italy; merged with `osmium`; Height data optional |
| Update | weekly: build tiles in a second directory, check with test routes, then switch; old tiles stay a week as a relapse |
| Size (estimate, measured) | Raw data about 10 GB, tiles similar; construction needs about 32 GB RAM and a few hours, operation 4 to 8 GB RAM |
| Failure | Time of arrival is a simple estimate (linear × factor); delivery continues; status page shows orange |
| Licence | OSM data under ODbL: Source „© OpenStreetMap contributors" in app and package page |

Scenarios: ONE-01 to ONE-06 in [tests/scenarios.md](../tests/szenarien.md).

Co-author: OpenAI Codex
