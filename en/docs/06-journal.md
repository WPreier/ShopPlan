> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/06-journal.md)

# 06 Unchangeable transaction journal

## Requirements

For each transaction of a product, the following are stored:
- the **Batch number** or alternatively **Date of receipt and time** and **Supplier**
- the result of the **Entry of goods** with date, time, inspector and note
- all associated costs, sales proceeds, expenses and discounts

The storage is chronological and accurate. The application has no possibility to change these values (§ 131 BAO, § 190 UGB).

## Content of an event

| Field | Contents |
|---|---|
| `seq` | continuous, from `journal.buchen()` awarded under lock |
| `event_id` | UUID |
| `recorded_at` | Server Time UTC (NTS Synchronized) |
| `business_date` | Technical date |
| `device_time` | Time of the recording device (e.g. B. The server time is the same as the server time. |
| `event_type` | Species (see below) |
| `actor`, `device_id` | Person or system, device |
| `vorgang_id` | Clarification of a business case |
| `lot_id`, `unit_id` | The manufacturer's batch number or batch number shall be indicated. Suppliers; missing them, a replacement batch from **Supplier + date and time of arrival, exact second) + delivery note**; the serial number |
| `payload` | ==References====External links==* Official website B. `"12990"` for € 129.90 ([40]](40-ausfallmodell-integritaet.md), existing evidence deviation see [55](55-technik-phase-1.md)), each cost and discount component individually |
| `refs_event_id` | Original with cancellation and correction |
| `doc_sha256` | Hashes of the supporting documents |
| `prev_hash`, `hash` | Chain |

## Event Types

| Sector | Events |
|---|---|
| Product | WARENEINGANG, EINGANGSKONTROLLE, SCHADEN_ENTSCHEIDUNG, KOSTEN_ZUGEORDNET, PREIS_VEROEFFENTLICHT, ANGEBOT_ERSTELLT, VERKAUF, UEBERGABE, ABGESTELLT, PAKET_VERSANDT |
| Customer | CUSTOMER, ORDER RELEASE_ REQUIRED, ORDER RELEASE_RELEASE, ORDER RELEASE_RELEASE, CUSTOMER_RELEASE (excluding personal data) |
| Notification | ZUSTELLUNG_STORNIERT, PAKET_ZURUECKGEGEBEN, ABHOLUNG_DURCH_KUNDE |
| Support and payment | RECHNUNG_ERSTELLT, ERECHNUNG_UEBERMITTELT, ERECHNUNG_ZUGESTELLT, ERECHNUNG_ABGELEHNT, EINGANGSRECHNUNG_EMPFANGEN, ZAHLUNG_EINGEGANGEN, ZAHLUNGSGEBUEHR, LASTSCHRIFT_EINGEREICHT, RUECKLASTSCHRIFT, RUECKBUCHUNG_KARTE, MAHNUNG_ERSTELLT, KUNDE_GESPERRT, KUNDE_ENTSPERRT |
| Contracts | VERTRAG_BEGONNEN, VERTRAG_GEAENDERT, VERTRAG_VERLAENGERT, VERTRAG_GEKUENDIGT, VERTRAG_BEENDET, LEISTUNG_GESPERRT, LEISTUNG_ENTSPERRT, ANLAGE_ZUGANG, ANLAGE_ABGANG, MANDAT_ERTEILT, MANDAT_WIDERRUFEN |
| Return | RUECKTRITT_ERKLAERT, RUECKNAHME, ENTSORGUNG, DATENLOESCHUNG, GUTSCHRIFT_ERSTELLT, GUTHABEN_ZUGANG, GUTHABEN_VERWENDUNG, GUTHABEN_AUSZAHLUNG, ERSTATTUNGSWEG_VEREINBART, RUECKSENDUNG_LIEFERANT, LIEFERANTENGUTSCHRIFT |
| Tax payable by: | OSS_SCHWELLE_ERREICHT, OSS_MELDEDATEN_ERSTELLT |
| Sale (0.5.5) | KONTO_BESTAETIGT (Weg ADMIN, WHATSAPP, KI_ANRUF, UID), ANGEBOT_ANGEFRAGT, ANGEBOT_ANGENOMMEN, ANGEBOT_ABGELAUFEN, FIRMENFREIGABE_ANGEFORDERT, FIRMENFREIGABE_ERTEILT, FIRMENFREIGABE_ABGELEHNT, GUTSCHEIN_AUSGEGEBEN, GUTSCHEIN_EINGELOEST, AKTIONSCODE_ANGELEGT, BEWERTUNG_ABGEGEBEN, BEWERTUNG_ENTFERNT, UMLAGERUNG |
| Neu in 1.0.2 | CUSTOMS RULES_ENDERED, CUSTOMS PRICE (travel time, limit, amount), REPORT_REPRESENTED (installation list; examination of separate signed manifest, [42](42-geschaeftsregeln-ablaeufe.md)), GERAET_ERFASST_COURSE_COURSE, GERAET_ENDERED, GERAET_ENDERED, TYPE-APPROVAL_REGIST, AFTER-BESTELL_CODE_REGISTRATION, TRANSLATION_START, TRANSLATION_INGANG, INVENTUR_DIFFERENCE, EVALUATION, RELEASE_INSTALLED, RELEASE_INSTALLATION (version, reason) |
| New in 1.0.14 (flows, [47](47-ablaeufe-rueckfaelle.md)) | BESTELLUNG_EINGEGANGEN, AUFTRAG_ANGENOMMEN, BESTELLUNG_ZURUECKGEZOGEN, BESTELLUNG_ERLOSCHEN (Grund), BESTELLUNG_ABGELEHNT, STORNO_ANGEFRAGT, BESTELLUNG_STORNIERT, ZAHLUNG_ABGELAUFEN, ZAHLUNG_ABGELEHNT, ZAHLUNG_ABWEICHUNG, ERSTATTUNG_AUSGEFUEHRT, PAKET_ZUGESTELLT, KONTO_BESTAETIGUNG_ENTZOGEN, KUENDIGUNG_ZURUECKGENOMMEN, FORDERUNG_ABGESCHRIEBEN, BESTAND_KORRIGIERT, FREIGABERECHT_GEAENDERT |
| New in 1.0.15 (Immediate adoption, O-92) | CUSTOMER SCHEME_GENERAL (Significant instantaneous acceptance set or removed, admin level 3) |
| Neu in 1.0.18 ([48](48-admin-aufgaben-lager-lieferanten.md)) | AUFGABE_ANGELEGT, AUFGABE_ABGESCHLOSSEN, LIEFERANTENKATEGORIE_GEAENDERT, LAGERREGEL_GEAENDERT, LIEFERANTENBESTELLUNG_ABGELEHNT, LIEFERANT_GEWECHSELT, AUFTRAGSZEILE_NICHT_LIEFERBAR |
| New in 1.0.27 (CRADiPa evidence, [50](50-cradipa-anbindung.md), all information only) | COMPLIANCE_GEPRUEFT, VERPACKUNG_BEWERTET, EPR_GEBUCHT, EPR_MONATSBELEG, MELDUNG_ENTWURF, MELDUNG_ABGESCHICKT, NACHWEIS_ERFASST |
| New in 1.0.28 (catalogue and prices, [07](07-import-preis.md), all information only) | ARTICLES_ENTERED, ARTICLES_ENDERED (Media Hashes), PRICE LISTS_ENTERED, PRICE LISTS_ENTERED (File Hash), ORDER_INSTALLED, PRICE_REQUIREMENTS, PRICE_REQUIREMENTS, CERTAINITY_REQUIREMENTS |
| New in 1.0.29 (Läger, PPCShop 0.6.0, [48](48-admin-aufgaben-lager-lieferanten.md)) | RESERVATION_AFFECTED, RESERVATION_FEST, RESERVATION_FREE (all information only), DELIVERY ORDER_AFFECTED |
| New in 1.0.30 (PPCShop 0.7.0 and 0.8.0, all information only) | ADMIN_PASSKEY_REGISTRIERT ([13](13-administration.md)), LIEFERSCHEIN_ERSTELLT, AUFTRAGSBESTAETIGUNG_ERSTELLT ([12](12-buchfuehrung-bmd.md); invoice, credit, reminder and offer use the existing types *_REPRESENTATE with the PDF-Hash in `doc_sha256` |
| Consent | INVESTIGATION_REGISTRATION, INVESTIGATION_REGISTRATION (newsletters, alarms, storage permits) |
| General | STORNO, CORRECT, BELEG_ERFASST, MAIL_ZUGESTELLT (Hash of .eml), ADMIN_ACTION (with passkey confirmation), EXPORT_BERF, BUERF_QUIET, INVENTUR, SIEGEL, SIEGEL_ENVIRONMENTAL |

**Forward compatibility (1.0.2):** Each event has a schema version. Each version of the program reads unknown, newer event types and fields, checks them in the hash chain and leaves them unchanged; only this way the relapse to the preversion is possible without break ([36]](36-release-zyklus-rueckfall.md)).

Each unit with serial number has its own `unit_id`. Costs are not averaged, but assigned to the specific unit. This makes it understandable for each unit:
- what it cost and what it was sold for
- which expenses and discounts have been incurred
- what was finally earned
- from which supplier it originates

The last is also important for product liability: the dealer is liable if he cannot name the supplier.

## Write path: protected database function

**Decided 7.12.2026 (O-79, Wolfgang Preier; replaced E-01 A):** ppc-core writes the journal event **in the same transaction** like the business transaction, via the protected function `journal.buchen(antrag)`:

1. Owners of the table `journal.ereignis` is `ppc_migrate`, the function is owner `ppc_ledger` (`SECURITY DEFINER`, fixed `search_path`). `ppc_core` has only `EXECUTE`, none `INSERT`, `UPDATE` or `DELETE`. The separation of rights remains.
2. The function checks type and schema version, assigns `seq` under lock (`pg_advisory_xact_lock`), calculates the hash according to the hash contract ([40](40-ausfallmodell-integritaet.md)) and writes the event.
3. If the journal fails, the whole process fails. There is no "stored, journal missing" state; the former exit (`postausgang.antrag`) and the synchronous receipt is omitted.
4. Clearness of the application UUID; a repetition of the same request does not create a second event.
5. The Service `ppc-ledger` no longer writes events. He's winning, dropping off in the WORLD storehouse, and forming the Merkle trees. `ppc-verify` Continue to check chain, seal and sight.

## Technical protection

![Protection of the Journal](../../diagramme/06_journal_integritaet.png)

**Level 1: Rights and triggers in PostgreSQL.** The following historical test setup illustrates the protection idea. The most important factor for the productive write path are O-79 and PPCShop `migrationen/0001_journal.sql`.

```sql
-- Einrichtung läuft selbst als protokollierte Migration
SET ppc.migration = 'aktiv';

CREATE ROLE ppc_migrate NOLOGIN;            -- Eigentümer, im Alltag gesperrt
CREATE ROLE ppc_ledger  LOGIN;              -- einziger Schreiber
CREATE ROLE ppc_core    LOGIN;
CREATE ROLE ppc_verify  LOGIN;

CREATE SCHEMA journal AUTHORIZATION ppc_migrate;
CREATE SCHEMA schutz  AUTHORIZATION ppc_migrate;   -- Schutzfunktionen getrennt vom Journal

CREATE TABLE journal.ereignis (
    seq            bigint      PRIMARY KEY,
    event_id       uuid        NOT NULL UNIQUE,
    recorded_at    timestamptz NOT NULL,
    business_date  date        NOT NULL,
    device_time    timestamptz,
    event_type     text        NOT NULL,
    actor          text        NOT NULL,
    device_id      text,
    vorgang_id     uuid,
    lot_id         text,
    unit_id        text,
    payload        jsonb       NOT NULL,
    payload_kanon  bytea       NOT NULL,     -- exakt die gehashten Bytes (RFC 8785)
    refs_event_id  uuid,
    doc_sha256     bytea[],
    prev_hash      bytea       NOT NULL,
    hash           bytea       NOT NULL
);
ALTER TABLE journal.ereignis OWNER TO ppc_migrate;
REVOKE ALL ON SCHEMA journal, schutz FROM PUBLIC;
REVOKE ALL ON journal.ereignis FROM PUBLIC;
GRANT USAGE ON SCHEMA journal TO ppc_ledger, ppc_core, ppc_verify;
GRANT INSERT, SELECT ON journal.ereignis TO ppc_ledger;
GRANT SELECT ON journal.ereignis TO ppc_core, ppc_verify;

-- Zeilen: kein UPDATE, DELETE, TRUNCATE – auch nicht als Superuser, solange der Trigger aktiv ist
CREATE FUNCTION schutz.unveraenderlich() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'Journal ist unveränderlich (% auf %)', TG_OP, TG_TABLE_NAME;
END $$;
CREATE TRIGGER kein_update BEFORE UPDATE OR DELETE ON journal.ereignis
  FOR EACH ROW EXECUTE FUNCTION schutz.unveraenderlich();
CREATE TRIGGER kein_truncate BEFORE TRUNCATE ON journal.ereignis
  FOR EACH STATEMENT EXECUTE FUNCTION schutz.unveraenderlich();

-- Struktur: ALTER/CREATE in journal und schutz nur während einer protokollierten Migration
CREATE FUNCTION schutz.ddl_sperre() RETURNS event_trigger
LANGUAGE plpgsql AS $$
DECLARE r record;
BEGIN
  FOR r IN SELECT * FROM pg_event_trigger_ddl_commands() LOOP
    IF r.schema_name IN ('journal', 'schutz')
       AND current_setting('ppc.migration', true) IS DISTINCT FROM 'aktiv' THEN
      RAISE EXCEPTION 'DDL auf % nur in protokollierter Migration', r.schema_name;
    END IF;
  END LOOP;
END $$;

-- Löschen: DROP von Tabellen, Funktionen oder ganzen Schemas journal/schutz blockieren
CREATE FUNCTION schutz.drop_sperre() RETURNS event_trigger
LANGUAGE plpgsql AS $$
DECLARE r record;
BEGIN
  FOR r IN SELECT * FROM pg_event_trigger_dropped_objects() LOOP
    IF (r.schema_name IN ('journal', 'schutz')
        OR (r.object_type = 'schema' AND r.object_identity IN ('journal', 'schutz')))
       AND current_setting('ppc.migration', true) IS DISTINCT FROM 'aktiv' THEN
      RAISE EXCEPTION 'DROP auf % nur in protokollierter Migration', r.object_identity;
    END IF;
  END LOOP;
END $$;

CREATE EVENT TRIGGER journal_ddl  ON ddl_command_end EXECUTE FUNCTION schutz.ddl_sperre();
CREATE EVENT TRIGGER journal_drop ON sql_drop        EXECUTE FUNCTION schutz.drop_sperre();

RESET ppc.migration;
```

The same applies to `journal.siegel`, `journal.export` and `journal.admin_aktion`. The block was checked for PostgreSQL 16:
- INSTALLED by `ppc_ledger` ==References==
- UPDATE and DELETE by `ppc_ledger` and INSERT by `ppc_core` fail to have the right to do so.
- UPDATE, DELETE and TRUNCATE also fail as superusers on the trigger.
- ALTER, DROP TABLE, DROP SCHEMA journal and DROP of the protection functions without migration marks fail on the event triggers.

It is not possible to prevent a superuser from shutting down the triggers or the scheme `schutz` including event triggers removed. The test was successful `DROP SCHEMA schutz CASCADE` as superuser. Such interventions detect level 3 (see "Borders"). Therefore, the superuser access is not used in everyday life.

**Level 2: Hash chain.** Each event stores the hash of its predecessor. The own hash is SHA-256 over the exact byte sequence from [40](40-ausfallmodell-integritaet.md), including `prev_hash` and `payload_kanon`. The function `journal.buchen()` awarded `seq` under lock in a transaction: no gaps, no branchings.

**Level 3: Seal and external storage.** Every day and every month, a seal is created. It contains:
- the event area and the last hash
- Date
- two signatures: Ed25519 and ML-DSA-65; both must be valid

The keys are located in the **Signing Service `ppc-signer`** on a separate VM, never on the database server (see below). The seal is placed in three places:
- in the WORLD memory (Object Lock in compliance mode until the end of the seventh year of the following year)
- in the BuErf package to the tax consultancy
- **public** (see "Public Seals")

**Decides 8.12.2026 (O-21):** The tag seal also receives a **qualified time stamp according to eIDAS** a trust service provider, as a cash register has its supporting documents signed (contract V-39).

**Level 4: Test program.** `ppc-verify` is developed and tested separately, nightly, before each export and after each test run:
- Chain and `seq` Complete
- Seal valid
- Document hashes in the archive and equal
- Viewings match a recalculation

`ppc-verify` is open source. the tax consultancy, an audit or anyone else can perform it with the public keys themselves.

**Level 5: Corrections.** There is no editing or deletion function. Errors are fixed by STORNO with reference and if necessary a new event. Both remain visible.

## Signing Service `ppc-signer`

**What for:** Those who have the journal and the signature key in their hands at the same time can change the journal and resell it. The seals would prove nothing. That's why the keys are separate.

| Property | Transposition |
|---|---|
| Ort | own VM, only accessible from the app VM |
| Key | Ed25519 and ML-DSA-65 per purpose: Journal seal, page manifests, BuErf packages, releases |
| Storage | encrypted on the VM; decryption when starting with a secret that is not on the VM (decisive O-32, see below); backup copy offline |
| Access | HMAC-signed request per client; each client may only use its own purpose |
| Test | only signed content in expected form (e.g. B. Seal with a complete area, which connects to the last seal) |
| Protocol | every signature with purpose, hash and time; the protocol is sealed itself |
| Public keys | in the repository, on the seal page and in each BuErf package |

### Unlocking at start (decisive O-32, 8.12.2026)

**Question from Wolfgang:** What is practical, what is a virtual TPM, the host has a TPM?

- Ein **virtual TPM** (vTPM) is a software-reproducible TPM (under Proxmox) `swtpm`). Its state lies as a file on the memory of the cluster, next to the disk of the VM. Who has access to the memory or a backup of the VM, has the vTPM with it. So it hardly protects more than one key on the plate.
- Das **TPM of the host** belongs to the host. Proxmox is not enough to get through a VM, and a VM that is married to a particular host TPM will no longer start on any other node of the cluster. This is not compatible with moving and re-starting (Ch. 40).

**Decided (Wolfgang Preier, 8.12.2026, 02:45): Clevis/Tang.** The key file of the signing service is encrypted. When it starts, it unlocks **Clevis** automatically via a **Tang Server**The VM is a small VM, which is a small VM. The device in the other room). Tang only gives the key if the VM reaches it in the right net; a stolen plate or fuse is worthless without Tang. If Tang falls out or starts the VM elsewhere, Wolfgang unlocks once **by hand with a passphrase** (Relapse). Two Tang servers (both rooms) prevent a failure from blocking the start. Cost: no license, a few hours of setup.

## Public seals

Each day seal will be published:
- on the page `www.ppcshop.online/siegel/` (list with date, event area, last hash and both signatures)
- in a public Git repository `ppcshop-siegel` (one commit per day)

The seal contains only hashes, no business data. Anyone who has a BuErf package, invoice or journal copy can prove at any time that it has not been changed since the seal. SEEL_RELECT holds the commit.

## Boundaries

Those who have full rights over servers and databases can technically change data, for example by restoring from an old backup or by editing the files. The system does not completely prevent this, but makes it visible: Every change contradicts the seals in the WORM memory and the test values passed to the control consultancy. This is the approach of the Cash Insurance Regulation. To ensure that the proof bears:

1. Superuser access only locally on the data VM, not used in everyday life, any use logged.
2. Signature key in the sign service, separated from the database server.
3. Seals in three locations outside the application, one of them publicly.

## Data protection and evaluations

The journal contains only one pseudonym (`customer_ref`). Personal data and the assignment `customer_ref` → Customer is in the scheme `kunde`. As long as a customer account exists, the customer file remains completely visible ([20]](20-kundenkonto.md)).

**Deletion on request (decision 7.12.2026, O-78):** The rules of [39] apply.](39-datenklassen-loeschung.md). In short: account and relationship data are deleted immediately; journal and supporting documents are mandatory records and become **locked**; the assignment `customer_ref` → Customer remains blocked until the end of the longest period. The journal is considered personal as long as there is an assignment somewhere; it does not contain any plain text personal data.

The following values are views that can be rebuilt at any time:
- Stocks, outstanding items, customer balances
- Income per unit
- Guarantee periods per unit

Co-author: OpenAI Codex
