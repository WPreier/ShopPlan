> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/40-ausfallmodell-integritaet.md)

# 40 failure model, idempotency and journal contract

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-29 and G-01 to G-10 principles).

New in 1.0.5 (test RV-002, RV-003, RV-004, RV-013 to RV-017). Dieses Kapitel ersetzt die Aussagen „PostgreSQL fällt nicht aus“ (O-58, Kap. 27) und „kein Datenverlust“ (Kap. 00, 32) durch ein **tested failure model**. Where other chapters say otherwise, this chapter applies.

## What is really done by what action?

| Measure | Actual effect | What they **not** The |
|---|---|---|
| Rights and triggers in PostgreSQL | prevents ordinary changes to the journal | does not protect against a superuser that removes triggers |
| Hash chain | makes changes, gaps and reorders **Applicable** | saves no data |
| Signing Service `ppc-signer` | shows who has sealed a stand | does not protect anything that has not yet been sealed |
| Public seal (daily) | external reference point for the sealed stand | Events after the last seal are thus **neither saved nor externally proven** |
| WORLD memory | protects archived objects from deletion and modification | does not protect anything that is not archived yet |
| WAL archive | Restore to the last archived WAL segment | Missing data in the segment not yet archived |
| Synchronous replication | a confirmed transaction is in two error domains | does not protect against logical errors, migrations or operating errors: these are replicated with |
| Proxmox/Ceph Redundancy | Survives failure of a host or medium | does not protect against PostgreSQL errors, corruption, full disk, false administration |

## Error domains

| Domain | Contents |
|---|---|
| D1 | Database VM `db1` (write node) on Proxmox host A |
| D2 | Standby nodes `db2` on **another Proxmox host** and on **Other storage** (local NVMe or own Ceph pool with other fault domain) |
| D3 | WAL and backup archive (`pgBackRest`-Repository) **outside the data center**, with object lock, in a **own administrative domain** (own access data, not erasable with the RZ admin account) |
| D4 | WORK memory for receipts, seals and deletion registers |

**Decided 8.12.2026 (O-81):** D2 is written on a **other Proxmox clusters in another room**, connected by a **double, fail-safe 100-Gbit/s-LWL line**; The synchronous replication costs hardly any response time. D3 is located in a **Administration domain outside**. D4 follows the decision of 17.12.2026 below.

## Failure model

| Case | Example | RPO (data loss maximum) | RTO (restart) | Mechanism | Test |
|---|---|---|---|---|---|
| F1 process or VM | Crash, Restart | 0 | Minutes | fsync, `synchronous_commit=on` | monthly VM hard shut down |
| F2 write node lost | Host or disk failure D1 | **0 for confirmed transactions** | ≤ 1 h (manual) | synchronous replication to D2, manual change | quarterly alternating exercise |
| F3 Total RZ lost | Fire, electricity, grid | ≤ 1 min (`archive_timeout = 60 s`) | ≤ 24 h | Reassembly of D3, after which **Synchronization** with stripe, bank, e-mail output | semi-annual reconstruction on external hardware |
| F4 logical error | incorrect migration, program errors, operating errors, corruption | 0 (nothing is discarded) | Hours | **Restore to time in a separate instance**, comparison, correction **forward** by STORNO/CORRECTUR events | any migration with real data copy |
| F5 Attackers with Admin Rights in the RZ | Ransomware, deletion | ≤ 1 min | ≤ 24 h | D3 in its own administration domain, WORM, Siegel | Annual exercise attack (Ch. 32) |
| F6 Resources exhausted | Plate full, connections exhausted | 0 | Minutes | Write stop before the end (plate > 85 %) | Sample in `ppc-probe` |

**Confirmation rule:** An order confirmation, a payment receipt, an invoice or a refund will be first shown or mailed to the customer, **after** the transaction is permanently stored on D1 and D2 (`synchronous_standby_names = 'db2'`, `synchronous_commit = on`). If D2 is not reachable for more than 60 seconds, the shop will be in the **Write Stop** (Read only, chap. 32). Wolfgang can consciously switch to "individual operation"; this is written as ADMIN_ACTION with reason in the journal, and the status page shows Orange.

**No playing back after software relapse:** A relapse to an older version of the program (Ch. 36) plays **never** an older database backup. In the meantime orders, payments and receipts were lost. Only F3 or F5 is built up from fuses, and then always follows the matching.

## Write stop and change of the write node

**When the shop no longer writes (write stop):**
1. D2 longer than 60 s not synchronous (see above).
2. `ppc-verify` reports an integrity error (chain, seal, view) – **automatic lock of further orders**.
3. Plate above 85%, Journal application permanently rejected, time deviates over 2 s.
4. At the touch of a button in the admin app.

Only safe read paths remain active in the write stop. Cashier, payment and admin changes are blocked. If ppc-payhook cannot permanently secure an input, the service responds with **HTTP 503**. No success from RAM. Only after valid examination and permanently confirmed receipt with event ID follows 2xx. After re-start [Stripe repeats]](https://docs.stripe.com/webhooks) deduplicate and synchronize the failure window via the provider API. Missing or unclear transactions block the delivery concerned until clarification. Test off-08.

**Manual change to D2 (output, target ≤ 1 h):**
1. Set write stop.
2. **Fencing of the old write node:** VM `db1` Stop hard over the Proxmox API **and** Remove your firewall rule for port 5432. Only after both are confirmed will it continue.
3. `db2` transport (`pg_ctl promote`), a new timeline is emerging.
4. **Generation number** increase: Each service knows in its configuration the expected timeline and generation number of the write node. `ppc-core` only writes if: `pg_is_in_recovery() = false` **and** the generation number in the table `betrieb.schreibknoten` matches its configuration. An old knot reappearing has the old number: No service writes there. **Two simultaneous write nodes are thus excluded.**
5. `ppc-verify` Checks chain and sight; check with Stripe and Bank for the last 24 hours.
6. Cancel write stop, event WRITE KNOTES_EXCHANGED into the journal.
7. Never start the old node again as a write node: Re-set (`pg_rewind` or new basic security) and mount as standby nodes.

==References== B. The size of the cartridge is not necessary; it may come later if measurements require it.

## Recovery (always the same procedure)

1. Restore to a **new** instance, never about the current.
2. `ppc-verify` over chain, seal and WORM covers.
3. **Replay Delete Register** (Ch. 39, Rule 6).
4. **Matching with the outside world:** Stripe events, bank statements (camt.053/054), pain.002 returns, M-Con outage of the last days; missing events are reported as events, never double.
5. Only then release write nodes.

## Idempotence: permanent in PostgreSQL

Redis is not available for launch (O-80 decided); Idempotency was earlier than 24h key in Redis. The clarity is clear **Permanent** in PostgreSQL, as part of class A data:

| Process | Uniqueness (UNIQUE) |
|---|---|
| Order | `idempotenz_schluessel` (created by the client, 128 bits) |
| Payment: | (`anbieter`, `anbieter_referenz`) and own `zahlung_id` |
| Webhook | (`anbieter`, `ereignis_id`) – also years later recognized |
| Invoice, credit | Number of document per number circle |
| Refund | `erstattung_id`; additional (`zahlung_id`, `anlass_ref`) |
| Bank contract | `MsgId` and `EndToEndId` per pain.001/pain.008 |
| Journal application | Application UID |
| Mail with legal effect | `mail_id` Per occasion |

**External adverse reactions** (Payment, refund, bank order, mail) always follow the same pattern:
1. Save intention (`beabsichtigt`, with own key), complete transaction.
2. Calling the partner with this key (Stripe `Idempotency-Key`, EBICS `MsgId`/`EndToEndId`, M-Con `mail_id`).
3. Save Result (`bestätigt` or `abgelehnt`).
4. If the process falls between 1 and 3, the process will stand **`unklar`**. A sync run asks the partner (stripe object via metadata, pain.002/camt, M-Con status) and sets the real state. **An unclear process is never repeated blindly.** If he remains unclear for 24 hours, a task arises in the admin app.

`SELECT … FOR UPDATE SKIP LOCKED` distributed only to work; it does not guarantee a one-off effect outward. This comes exclusively from the pattern above.

## Journal Writing

**Decided 7.12.2026 (O-79):** A narrowly limited, protected PostgreSQL function `journal.buchen(antrag)` writes the event **in the same transaction** like the business transaction. The owner is `ppc_ledger` (`SECURITY DEFINER`), `ppc_core` has only `EXECUTE`. No intermediate states; fails the journal, fails the process. `ppc-ledger` The tree is a tree of Merkle, but it does not write any events. The outbox (E-01 A) is not applicable. Details in [06](06-journal.md).

## Hash contract (event version 1)

The hash of an event is SHA-256 over exactly these bytes, in this order:

```
"PPC-JOURNAL" 0x00 0x01            Domänentrenner und Vertragsversion
u64 big-endian   seq
16 Bytes         event_id (UUID, binär)
32 Bytes         prev_hash (bei seq 1: 32 × 0x00)
u16 BE + UTF-8   typ (z. B. "VERKAUF")
u16 BE           schema_version des Typs
i64 BE           zeitpunkt in Mikrosekunden seit 1970-01-01 UTC
u16 BE + UTF-8   geschaefts_ref (Belegnummer oder Vorgangsnummer, leer erlaubt)
u32 BE + Bytes   payload_kanon (JSON nach RFC 8785, UTF-8)
```

The hash-brake v1 remains unchanged. Treat existing supporting useful data and new schema versions separately, see [55]](55-technik-phase-1.md). Content rules: amounts as a whole cent in strings (`"12990"`), sets as strings, no floating point numbers, times as RFC-3339 strings in UTC, no plain text personal data (Ch. 39). A test file `journal/vektoren-v1.json` with 20 events and expected hashes belongs to the repository; ppc-core, ppc-ledger, ppc-verify and the customer test program they all have to pass.

**Relapse and unknown events:** An older version of the program may skip an unknown event type only if the type in the type directory is: `nur_information` The If a type changes stocks, claims or balances, the older version refuses to start; then a relapse is only possible with a compensation version (Ch. 36).

## Merkle tree as a supplement

In addition to the chain forms `ppc-ledger` 1 daily **Merkle tree** over all the document hashes of the day (sheet = SHA-256(0x00 The root is in the day seal. A customer can check with a short proof that: **his** Invoice to the published daily stand belongs without seeing other invoices. The chain remains; the tree does not replace it.

## Test package for supporting documents and reports

For each invoice, credit and report of the inventory (Ch. 37) there is a check package in the account:

| Part | Contents |
|---|---|
| Original | PDF/A (and XML for e-invoices), unchanged |
| **Manifesto** (separated file) | File name, SHA-256, document number, date, Merkle proof, seal date; signed with Ed25519 and ML-DSA-65. The report shall contain: **No own hash** more (no self-reference). |
| Key | public key with **Key History** (valid from–to, successor, revocation) |
| Test program | `ppc-pruefen`: a static program (Windows, macOS, Linux) and a browser version that **local** The page `offen.ppcshop.online/pruefen` does not upload anything |

The client can use his entire file as **a signed export package** download and also check without PPC. Key changes and testing of old packages with new program versions are tested annually.

## A model of accounting data

There are **a** versioned accounting data model `beleg/1` in ppc-core (positions, tax rates per position, discount distribution, rounding, place of service, date of service, payment terms). This will result in all expenditure:

| Issue | Test separately |
|---|---|
| PDF/A-3 (Typest) | veraPDF to PDF/A conformity |
| ebInterface (AT) | Profile XSD |
| Peppol BIS Billing 3.0 via ecosio | XSD and Schematron (EN 16931) |
| embedded XML in PDF/A-3 (Factur-X, if used) | Profile Schematron |
| all | **own calculation test**: Sums, tax per set, rounding, discount distribution; and comparison that PDF text and XML show the same values |

A PDF/A validator alone does not say anything about the right amounts or taxes.

## Open

Co-author: OpenAI Codex

## D4 · Two locations from level 0

Wolfgang Preier, 17.12.2026. First write locally in MinIO and save hash and version. Then place the same version with an EU provider with Object Lock in COMPLIANCE mode via a permanently logged order. Set as a minimum period seven years from the date of filing. Later deadliners from the document class, end of year or a retention lock shall have priority. Per object, record both version identifiers, SHA-256, mode and actual time limit.

Local success means "copy standing out." Only after independent reading and matching of content, version and lock externally "archived" set. In case of failure, monitor residue and oldest object, alert and retrace idempotent after return. Check the copy that is available after unclear answer. No double receipt. Restore MinIO from the EU version to an empty environment and check against Journal and Seal. Deduction requires failed extinguishing and shortening of test objects, failure sample and restoration. In the case of a supplier, EU region and separate access points, confirm in advance.
