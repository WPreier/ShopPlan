> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/27-skalierung-nm.md)

# 27 Scale: 1 to m inputs with 1 to n data storage and services

> **Binding (since 1.0.9):** without redis (O-80), idempotency in PostgreSQL, failure model in [40](40-ausfallmodell-integritaet.md).

**Default (6.12.2026):** The shop must be capable of multiple processors and multi-computers as far as possible: **1 to m frontends** Working with **1 to n Data storage and other services** together. This chapter describes the architecture for these n:m relationships and how the parts speak to each other.

## Objective and limits

| Objective | Meaning |
|---|---|
| Horizontal expandable | more load by **further nodes**, not through a larger server |
| Non-responseable | one input or service node fails, the others take over without data loss; the database falls back to the synchronous standby node according to the default model ([40]](40-ausfallmodell-integritaet.md)) |
| Simple in Small | Everything is going to start at ever **a** Node (m = 1, n = 1). The same programs run on multiple nodes without conversion. |
| Without new foreign systems | No Kafka, no Kubernetes, no consensus clusters. Coordination on **PostgreSQL**That's there anyway (no Redis, O-80). |

The quantity scaffold (up to 100 orders per day) does not need any scaling at first. The rules below still apply **from week 1**Because a later conversion would be expensive.

## Layers

| Shift | Node | Programmes | Condition |
|---|---|---|---|
| **Entrance (frontends)** | 1 to m Edge nodes | sedat, two seda instances, ppc-edge, ppc-payhook, ppc-mcp, tannbru | **Unreserved**: Meetings, baskets and handover codes are in PostgreSQL, Rate limits in sedat |
| **Services** | 1 to k app nodes | ppc-core, admin API, ppc-admin-mcp, ppc-docgen, ppc-sitegen, ppc-feed-*, ppc-crawl, ppc-stats | **Unreserved**; Work comes from queues in PostgreSQL |
| **Individual services** | run on several nodes, but always work on **a** | ppc-ledger, ppc-bank, ppc-buerf, billing and reminder, ppc-pubd coordinator | The ladder is determined by a PostgreSQL lock (see below) |
| **Signing Service** | 1 (plus cold reserve) | ppc-signer | Key; separate VM |
| **Data** | 1 to n data storage | PostgreSQL (a write node, synchronous standby node, 0 to n−1 read node), WORM memory | One truth |

## The n:m relationships and how they speak

| Von → zu | Relationship | Weg | How to select |
|---|---|---|---|
| Internet → Edge | 1:m | DNS with multiple addresses per name, short TTL; **Decided 8.12.2026 (O-86):** an active sedat node plus failover over VRRP (keepalived); S-07 is not currently implemented, several active nodes need a global load balancer ([28](28-eingang-sedat-cluster.md)) | A node with error is taken from the DNS or VRRP group (health check) |
| sedat → seda | 1:1 per node | local | Each edge node has its own seda instances |
| Edge → Services | m:k | HTTP/2 over TLS 1.3 (X25519MLKEM768, each request HMAC-signed, with **Idempotence key** | **Client-side load distribution** in `sedat-kern`: List of service nodes from configuration, health check, round Robin, repeat in case of errors on another node |
| Services → PostgreSQL | k:n | TLS (PQC), `scram-sha-256` | **Letter** always to the write node (via a fixed name that shows up when switching); **Read** for catalog, search and evaluation on read nodes; what the customer has just written, he reads from the write node |
| Services → Individual services | k:1 | **Queue in PostgreSQL** (orders), notification of `LISTEN/NOTIFY` | He who holds the ladder-block works; the others wait |
| ppc-pubd → Edge | 1:m | every new page generation goes to **all** Edge nodes | two-stage: first distribute and check to all, then switch everywhere; a node without a new generation is taken out of the DNA until it equals |
| Apps, admin → Services | many:k | like Edge → Services | as above |

## Blocks

### 1. Unconditional processes

No process holds something that another knot needs. Session, shopping cart, transfer codes and alarm data are stored in PostgreSQL (Schema `kurz`, [05](05-daten-postgresql.md)), Rate Limit Counter in sedat, all business in PostgreSQL. This allows any request to land on any node.

### 2. Idempotence everywhere

Each writing request has an idempotency key. If a node repeats a request to another one because the first one has not answered, then only one order, one payment, one transfer is created. This also applies to web hooks of payment providers.

### 3. Work on queues in PostgreSQL

Orders (create receipt, send mail, build pages, read feed) are in a table. Each service node takes work with `SELECT … FOR UPDATE SKIP LOCKED`. This way, as many nodes work parallel without a job being done twice. `LISTEN/NOTIFY` wakes the nodes immediately, a call every few seconds is the relapse level.

### 4. Single services with choice of head

Some tasks may only run once at the same time: the journal (continuous number and hash chain), bank orders, monthly export, billing runs. They run on multiple nodes, but only the node with the **PostgreSQL Advisory Block** (`pg_try_advisory_lock`) and the If he fails, his session ends, the lock is released, and another takes over within seconds. For the journal, this means: **a logical writer**, the chain remains complete, but no single computer is irreplaceable.

### 5. Multiple storage

| Stage | n Data storage | When |
|---|---|---|
| 1 | Write nodes plus **Synchronous standby nodes** in other error domain (O-81) | Start |
| 2 | Standby nodes additionally for read accesses of evaluations | if necessary |
| 3 | additional **Read node** for catalog, search, evaluations, Crawler | when reading slows down the write node |
| 4 | **Division by subject** in own databases: shop and journal, market prices and crawlers, statistics | if a range creates a lot of load; the schemas are already separated ([05](05-daten-postgresql.md)) |

**Database failure:** The default model of [40] shall be applied.](40-ausfallmodell-integritaet.md): synchronous standby node in another error domain, defined write stop, tested manual change with foreclosure of the old write node and generation number, so that never write two nodes. Against data loss due to attack or operating errors, ongoing WAL archiving, daily full backup and recovery remain at any time ([16]](16-betrieb.md), [32](32-selbstangriff-sicherheit.md)).

### 6. List of services without supplementary system

Each node has a configuration file with the addresses of all service nodes (names under its own domain with Let's Encrypt certificate). Changes distribute the operating script. Health checks `sedat-kern` self (`/health` (per service). A separate directory like Consul is not necessary for this size.

### 7. Time and order

Order never comes from the clock of a node, but from the database (sequences, journal number). All nodes synchronize the time with NTS.

## What remains consciously on a knot

| Part | Reason |
|---|---|
| ppc-signer | Keys should be only in one place; Reserve VM cold, key encrypted |
| Journal writer | Hash chain needs a sequence; several nodes are available, one writes |
| Bank (EBICS) | a bank access, orders in fixed order |

## Implementation in time

| Week | Contents |
|---|---|
| 1 | Determine rules: conditionless, idempotence, queue table, head choice, service directory in `sedat-kern` |
| 2 | ppc-ledger with ladder selection; test: ladder fails, second takes over, chain complete |
| 7 | ppc-pubd distributed to multiple edge nodes |
| 16 | Load test with **two** Edge nodes (sedat clusters, [28](28-eingang-sedat-cluster.md)), **two** App nodes and a write node; failure of each edge or node App nodes during the test |

Scenarios: SKA-01 to SKA-06 in [tests/scenarios.md](../tests/szenarien.md).

![Scaling n:m](../../diagramme/10_skalierung.png)

For external shipping orders AP-11 applies in [55](55-technik-phase-1.md). Limited attempts, next date, processing right, comparison of unclear results and task list for permanent errors must be removed with JOB-01/02.

Co-author: OpenAI Codex
