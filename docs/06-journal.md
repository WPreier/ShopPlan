# 06 Unveränderliches Transaktionsjournal

## Anforderung

Zu jeder Transaktion eines Produkts werden gespeichert:
- die Chargennummer oder ersatzweise Eingangsdatum und Lieferant
- alle zugehörigen Kosten, der Verkaufserlös, die Spesen und die Rabatte

Die Speicherung ist chronologisch und exakt. Die Anwendung hat keine Möglichkeit, diese Werte zu ändern (§ 131 BAO, § 190 UGB).

## Inhalt eines Ereignisses

| Feld | Inhalt |
|---|---|
| `seq` | lückenlos fortlaufend, von ppc-ledger unter Sperre vergeben |
| `event_id` | UUID |
| `recorded_at` | Serverzeit UTC (NTS-synchronisiert) |
| `business_date` | fachliches Datum |
| `device_time` | Gerätezeit bei Offline-Erfassung |
| `event_type` | Art (siehe unten) |
| `actor`, `device_id` | Person oder System, Gerät |
| `vorgang_id` | Klammer über einen Geschäftsfall |
| `lot_id`, `unit_id` | Charge (bzw. Lieferant + Lieferschein + Eingangsdatum) und Seriennummer |
| `payload` | kanonisches JSON (RFC 8785), Beträge in Cent als Ganzzahl, jeder Kosten- und Rabattbestandteil einzeln |
| `refs_event_id` | Original bei Storno und Korrektur |
| `doc_sha256` | Hashes der zugehörigen Belege |
| `prev_hash`, `hash` | Verkettung |

## Ereignistypen

WARENEINGANG, KOSTEN_ZUGEORDNET, PREIS_VEROEFFENTLICHT, ANGEBOT_ERSTELLT, VERKAUF, RECHNUNG_ERSTELLT, ZAHLUNG_EINGEGANGEN, ZAHLUNGSGEBUEHR, UEBERGABE, PAKET_VERSANDT, RUECKTRITT_ERKLAERT, RUECKNAHME, ENTSORGUNG, GUTSCHRIFT_ERSTELLT, GUTHABEN_ZUGANG, GUTHABEN_VERWENDUNG, GUTHABEN_AUSZAHLUNG, STORNO, KORREKTUR, BELEG_ERFASST, MAIL_ZUGESTELLT (Hash der .eml), ADMIN_AKTION, EXPORT_BUERF, BUERF_QUITTUNG, SIEGEL.

Jede Einheit mit Seriennummer hat ihre eigene `unit_id`. Kosten werden nicht gemittelt, sondern der konkreten Einheit zugeordnet. Damit ist für jede Einheit nachvollziehbar:
- was sie gekostet hat und wofür sie verkauft wurde
- welche Spesen und Rabatte angefallen sind
- was am Ende verdient wurde
- von welchem Lieferanten sie stammt

Das Letzte ist auch für die Produkthaftung wichtig: Der Händler haftet, wenn er den Lieferanten nicht nennen kann.

## Technische Absicherung

![Schutz des Journals](../diagramme/06_journal_integritaet.png)

**Ebene 1: Rechte und Trigger in PostgreSQL.**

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

Dasselbe gilt für `journal.siegel`, `journal.export` und `journal.admin_aktion`. Der Block wurde auf PostgreSQL 16 geprüft:
- INSERT durch `ppc_ledger` gelingt.
- UPDATE und DELETE durch `ppc_ledger` sowie INSERT durch `ppc_core` scheitern am fehlenden Recht.
- UPDATE, DELETE und TRUNCATE scheitern auch als Superuser am Trigger.
- ALTER, DROP TABLE, DROP SCHEMA journal und DROP der Schutzfunktionen ohne Migrationskennzeichen scheitern an den Event-Triggern.

Nicht verhindern lässt sich, dass ein Superuser die Trigger abschaltet oder das Schema `schutz` samt Event-Triggern entfernt. Im Test gelang `DROP SCHEMA schutz CASCADE` als Superuser. Solche Eingriffe erkennt Ebene 3 (siehe „Grenzen“). Deshalb wird der Superuser-Zugang im Alltag nicht verwendet.

**Ebene 2: Hash-Kette.** Jedes Ereignis speichert den Hash seines Vorgängers. Der eigene Hash ist SHA-256 über den Vorgänger-Hash und die kanonischen Bytes des Inhalts. ppc-ledger vergibt `seq` unter Sperre in einer Transaktion: keine Lücken, keine Verzweigungen.

**Ebene 3: Siegel und externe Ablage.** Täglich und bei jedem Monatsexport entsteht ein Siegel. Es enthält:
- den Ereignisbereich und den letzten Hash
- den Zeitpunkt
- zwei Signaturen: Ed25519 und ML-DSA-65; beide müssen gültig sein

Die Schlüssel liegen in einem Signierdienst oder auf einem Hardware-Token, nicht auf dem Datenbankserver. Das Siegel wird an zwei Orten abgelegt:
- im WORM-Speicher (Object Lock im Compliance-Modus bis Ende des siebenten Folgejahres)
- im BuErf-Paket an KMB

Optional bekommt das Tagessiegel einen qualifizierten Zeitstempel nach eIDAS (O-21).

**Ebene 4: Prüfprogramm.** `ppc-verify` ist getrennt entwickelt und prüft nächtlich, vor jedem Export und nach jedem Testlauf:
- Kette und `seq` lückenlos
- Siegel gültig
- Beleg-Hashes im Archiv vorhanden und gleich
- Sichten stimmen mit einer Neuberechnung überein

KMB oder eine Betriebsprüfung können es mit den öffentlichen Schlüsseln selbst ausführen.

**Ebene 5: Korrekturen.** Es gibt keine Bearbeiten- oder Löschfunktion. Fehler werden durch STORNO mit Verweis und gegebenenfalls ein neues Ereignis behoben. Beide bleiben sichtbar.

## Grenzen

Wer volle Rechte über Server und Datenbank hat, kann technisch Daten verändern, etwa durch eine Wiederherstellung aus einer alten Sicherung oder durch Bearbeiten der Dateien. Das System verhindert das nicht absolut, macht es aber sicher erkennbar: Jede Änderung widerspricht den Siegeln im WORM-Speicher und den an KMB übergebenen Prüfwerten. Das ist der Ansatz der Registrierkassensicherheitsverordnung. Damit der Nachweis trägt:

1. Superuser-Zugang nur über VPN, im Alltag nicht verwendet, jede Nutzung protokolliert.
2. Signaturschlüssel getrennt vom Datenbankserver.
3. Siegel an mindestens zwei Orten außerhalb der Anwendung.

## Datenschutz und Auswertungen

Das Journal enthält nur ein Pseudonym (`customer_ref`). Personendaten liegen im Schema `kunde` und werden nach Ablauf aller Fristen gelöscht. Danach ist das Journal keiner Person mehr zuordenbar.

Folgende Werte sind Sichten, die jederzeit neu aufbaubar sind:
- Bestände, offene Posten, Guthaben
- Ertrag je Einheit
- Gewährleistungsfristen je Einheit
