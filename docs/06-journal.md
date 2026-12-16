# 06 Unveränderliches Transaktionsjournal

## Anforderung

Zu jeder Transaktion eines Produkts werden gespeichert:
- die **Chargennummer** oder ersatzweise **Eingangsdatum und Uhrzeit** und **Lieferant**
- das Ergebnis der **Wareneingangskontrolle** mit Datum, Uhrzeit, Kontrolleur und Anmerkung
- alle zugehörigen Kosten, der Verkaufserlös, die Spesen und die Rabatte

Die Speicherung ist chronologisch und exakt. Die Anwendung hat keine Möglichkeit, diese Werte zu ändern (§ 131 BAO, § 190 UGB).

## Inhalt eines Ereignisses

| Feld | Inhalt |
|---|---|
| `seq` | lückenlos fortlaufend, von `journal.buchen()` unter Sperre vergeben |
| `event_id` | UUID |
| `recorded_at` | Serverzeit UTC (NTS-synchronisiert) |
| `business_date` | fachliches Datum |
| `device_time` | Uhrzeit des erfassenden Geräts (z. B. Zustellseite), nur zur Plausibilität; maßgeblich ist die Serverzeit |
| `event_type` | Art (siehe unten) |
| `actor`, `device_id` | Person oder System, Gerät |
| `vorgang_id` | Klammer über einen Geschäftsfall |
| `lot_id`, `unit_id` | Chargennummer des Herstellers bzw. Lieferanten; fehlt sie, eine Ersatzcharge aus **Lieferant + Eingangszeitpunkt (Datum und Uhrzeit, sekundengenau) + Lieferschein**; dazu die Seriennummer |
| `payload` | kanonisches JSON (RFC 8785), Beträge als Zeichenketten mit ganzen Cent, z. B. `"12990"` für 129,90 € ([40](40-ausfallmodell-integritaet.md), bestehende Belegabweichung siehe [55](55-technik-phase-1.md)), jeder Kosten- und Rabattbestandteil einzeln |
| `refs_event_id` | Original bei Storno und Korrektur |
| `doc_sha256` | Hashes der zugehörigen Belege |
| `prev_hash`, `hash` | Verkettung |

## Ereignistypen

| Bereich | Ereignisse |
|---|---|
| Ware | WARENEINGANG, EINGANGSKONTROLLE, SCHADEN_ENTSCHEIDUNG, KOSTEN_ZUGEORDNET, PREIS_VEROEFFENTLICHT, ANGEBOT_ERSTELLT, VERKAUF, UEBERGABE, ABGESTELLT, PAKET_VERSANDT |
| Kunde | KUNDE_ANGELEGT, BESTELLFREIGABE_ANGEFORDERT, BESTELLFREIGABE_ERTEILT, BESTELLFREIGABE_ABGELEHNT, KUNDE_GELOESCHT (ohne Personendaten) |
| Zustellung | ZUSTELLUNG_STORNIERT, PAKET_ZURUECKGEGEBEN, ABHOLUNG_DURCH_KUNDE |
| Belege und Zahlung | RECHNUNG_ERSTELLT, ERECHNUNG_UEBERMITTELT, ERECHNUNG_ZUGESTELLT, ERECHNUNG_ABGELEHNT, EINGANGSRECHNUNG_EMPFANGEN, ZAHLUNG_EINGEGANGEN, ZAHLUNGSGEBUEHR, LASTSCHRIFT_EINGEREICHT, RUECKLASTSCHRIFT, RUECKBUCHUNG_KARTE, MAHNUNG_ERSTELLT, KUNDE_GESPERRT, KUNDE_ENTSPERRT |
| Verträge | VERTRAG_BEGONNEN, VERTRAG_GEAENDERT, VERTRAG_VERLAENGERT, VERTRAG_GEKUENDIGT, VERTRAG_BEENDET, LEISTUNG_GESPERRT, LEISTUNG_ENTSPERRT, ANLAGE_ZUGANG, ANLAGE_ABGANG, MANDAT_ERTEILT, MANDAT_WIDERRUFEN |
| Rückgabe | RUECKTRITT_ERKLAERT, RUECKNAHME, ENTSORGUNG, DATENLOESCHUNG, GUTSCHRIFT_ERSTELLT, GUTHABEN_ZUGANG, GUTHABEN_VERWENDUNG, GUTHABEN_AUSZAHLUNG, ERSTATTUNGSWEG_VEREINBART, RUECKSENDUNG_LIEFERANT, LIEFERANTENGUTSCHRIFT |
| Steuer | OSS_SCHWELLE_ERREICHT, OSS_MELDEDATEN_ERSTELLT |
| Verkauf (0.5.5) | KONTO_BESTAETIGT (Weg ADMIN, WHATSAPP, KI_ANRUF, UID), ANGEBOT_ANGEFRAGT, ANGEBOT_ANGENOMMEN, ANGEBOT_ABGELAUFEN, FIRMENFREIGABE_ANGEFORDERT, FIRMENFREIGABE_ERTEILT, FIRMENFREIGABE_ABGELEHNT, GUTSCHEIN_AUSGEGEBEN, GUTSCHEIN_EINGELOEST, AKTIONSCODE_ANGELEGT, BEWERTUNG_ABGEGEBEN, BEWERTUNG_ENTFERNT, UMLAGERUNG |
| Neu in 1.0.2 | ZUSTELLREGEL_GEAENDERT, ZUSTELLAUFPREIS (Fahrzeit, Freigrenze, Betrag), BERICHT_ERSTELLT (Anlagenverzeichnis; Prüfung über getrenntes signiertes Manifest, [42](42-geschaeftsregeln-ablaeufe.md)), GERAET_ERFASST_DURCH_KUNDE, GERAET_GEAENDERT, GERAET_AUSGEMUSTERT, WARTUNGSVERTRAG_ERFASST, NACHBESTELL_CODE_ERSTELLT, NACHBESTELL_CODE_GESPERRT, UMLAGERUNG_START, UMLAGERUNG_EINGANG, INVENTUR_DIFFERENZ, ABWERTUNG, RELEASE_INSTALLIERT, RELEASE_ZURUECKGENOMMEN (Version, Grund) |
| Neu in 1.0.14 (Abläufe, [47](47-ablaeufe-rueckfaelle.md)) | BESTELLUNG_EINGEGANGEN, AUFTRAG_ANGENOMMEN, BESTELLUNG_ZURUECKGEZOGEN, BESTELLUNG_ERLOSCHEN (Grund), BESTELLUNG_ABGELEHNT, STORNO_ANGEFRAGT, BESTELLUNG_STORNIERT, ZAHLUNG_ABGELAUFEN, ZAHLUNG_ABGELEHNT, ZAHLUNG_ABWEICHUNG, ERSTATTUNG_AUSGEFUEHRT, PAKET_ZUGESTELLT, KONTO_BESTAETIGUNG_ENTZOGEN, KUENDIGUNG_ZURUECKGENOMMEN, FORDERUNG_ABGESCHRIEBEN, BESTAND_KORRIGIERT, FREIGABERECHT_GEAENDERT |
| Neu in 1.0.15 (Sofortannahme, O-92) | KUNDENREGEL_GEAENDERT (Merkmal Sofortannahme gesetzt oder entfernt, Admin-Stufe 3) |
| Neu in 1.0.18 ([48](48-admin-aufgaben-lager-lieferanten.md)) | AUFGABE_ANGELEGT, AUFGABE_ABGESCHLOSSEN, LIEFERANTENKATEGORIE_GEAENDERT, LAGERREGEL_GEAENDERT, LIEFERANTENBESTELLUNG_ABGELEHNT, LIEFERANT_GEWECHSELT, AUFTRAGSZEILE_NICHT_LIEFERBAR |
| Neu in 1.0.27 (CRADiPa-Nachweise, [50](50-cradipa-anbindung.md), alle nur Information) | COMPLIANCE_GEPRUEFT, VERPACKUNG_BEWERTET, EPR_GEBUCHT, EPR_MONATSBELEG, MELDUNG_ENTWURF, MELDUNG_ABGESCHICKT, NACHWEIS_ERFASST |
| Neu in 1.0.28 (Katalog und Preise, [07](07-import-preis.md), alle nur Information) | ARTIKEL_ANGELEGT, ARTIKEL_GEAENDERT (Medien-Hashes), PREISLISTE_EINGELESEN, PREISLISTE_VERWORFEN (Datei-Hash), ZUORDNUNG_BESTAETIGT, PREIS_VORGESCHLAGEN, PREIS_VERWORFEN, BESTELLBARKEIT_GEAENDERT |
| Neu in 1.0.29 (Läger, PPCShop 0.6.0, [48](48-admin-aufgaben-lager-lieferanten.md)) | RESERVIERUNG_ANGELEGT, RESERVIERUNG_FEST, RESERVIERUNG_FREIGEGEBEN (alle nur Information), LIEFERANTENBESTELLUNG_ANGELEGT |
| Neu in 1.0.30 (PPCShop 0.7.0 und 0.8.0, alle nur Information) | ADMIN_PASSKEY_REGISTRIERT ([13](13-administration.md)), LIEFERSCHEIN_ERSTELLT, AUFTRAGSBESTAETIGUNG_ERSTELLT ([12](12-buchfuehrung-bmd.md)); Rechnung, Gutschrift, Mahnung und Angebot nutzen die vorhandenen Typen *_ERSTELLT mit dem PDF-Hash in `doc_sha256` |
| Einwilligungen | EINWILLIGUNG_ERTEILT, EINWILLIGUNG_WIDERRUFEN (Newsletter, Alarme, Abstellgenehmigung) |
| Allgemein | STORNO, KORREKTUR, BELEG_ERFASST, MAIL_ZUGESTELLT (Hash der .eml), ADMIN_AKTION (mit Passkey-Bestätigung), EXPORT_BUERF, BUERF_QUITTUNG, INVENTUR, SIEGEL, SIEGEL_VEROEFFENTLICHT |

**Vorwärtsverträglichkeit (1.0.2):** Jedes Ereignis trägt eine Schema-Version. Jede Programmversion liest unbekannte, neuere Ereignistypen und Felder, prüft sie in der Hash-Kette mit und lässt sie unverändert; nur so ist der Rückfall auf die Vorversion ohne Bruch möglich ([36](36-release-zyklus-rueckfall.md)).

Jede Einheit mit Seriennummer hat ihre eigene `unit_id`. Kosten werden nicht gemittelt, sondern der konkreten Einheit zugeordnet. Damit ist für jede Einheit nachvollziehbar:
- was sie gekostet hat und wofür sie verkauft wurde
- welche Spesen und Rabatte angefallen sind
- was am Ende verdient wurde
- von welchem Lieferanten sie stammt

Das Letzte ist auch für die Produkthaftung wichtig: Der Händler haftet, wenn er den Lieferanten nicht nennen kann.

## Schreibweg: geschützte Datenbankfunktion

**Entschieden 7.12.2026 (O-79, Wolfgang Preier; ersetzt E-01 A):** ppc-core schreibt das Journal-Ereignis **in derselben Transaktion** wie den Geschäftsvorgang, über die geschützte Funktion `journal.buchen(antrag)`:

1. Eigentümer der Tabelle `journal.ereignis` ist `ppc_migrate`, Eigentümer der Funktion ist `ppc_ledger` (`SECURITY DEFINER`, fester `search_path`). `ppc_core` hat nur `EXECUTE`, kein `INSERT`, `UPDATE` oder `DELETE`. Die Rechtetrennung bleibt erhalten.
2. Die Funktion prüft Typ und Schema-Version, vergibt `seq` unter Sperre (`pg_advisory_xact_lock`), rechnet den Hash nach dem Hash-Vertrag ([40](40-ausfallmodell-integritaet.md)) und schreibt das Ereignis.
3. Scheitert das Journal, scheitert der ganze Vorgang. Einen Zustand „Vorgang gespeichert, Journal fehlt“ gibt es nicht; der frühere Postausgang (`postausgang.antrag`) und die synchrone Quittung entfallen.
4. Eindeutigkeit über die Antrags-UUID; eine Wiederholung derselben Anfrage erzeugt kein zweites Ereignis.
5. Der Dienst `ppc-ledger` schreibt keine Ereignisse mehr. Er siegelt, legt im WORM-Speicher ab und bildet die Merkle-Bäume. `ppc-verify` prüft weiter Kette, Siegel und Sichten.

## Technische Absicherung

![Schutz des Journals](../diagramme/06_journal_integritaet.png)

**Ebene 1: Rechte und Trigger in PostgreSQL.** Der folgende historische Testaufbau illustriert die Schutzidee. Maßgeblich für den produktiven Schreibweg sind O-79 und PPCShop `migrationen/0001_journal.sql`.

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

**Ebene 2: Hash-Kette.** Jedes Ereignis speichert den Hash seines Vorgängers. Der eigene Hash ist SHA-256 über die exakte Bytefolge aus [40](40-ausfallmodell-integritaet.md), einschließlich `prev_hash` und `payload_kanon`. Die Funktion `journal.buchen()` vergibt `seq` unter Sperre in einer Transaktion: keine Lücken, keine Verzweigungen.

**Ebene 3: Siegel und externe Ablage.** Täglich und bei jedem Monatsexport entsteht ein Siegel. Es enthält:
- den Ereignisbereich und den letzten Hash
- den Zeitpunkt
- zwei Signaturen: Ed25519 und ML-DSA-65; beide müssen gültig sein

Die Schlüssel liegen im **Signierdienst `ppc-signer`** auf einer eigenen VM, nie auf dem Datenbankserver (siehe unten). Das Siegel wird an drei Orten abgelegt:
- im WORM-Speicher (Object Lock im Compliance-Modus bis Ende des siebenten Folgejahres)
- im BuErf-Paket an die Steuerberatung
- **öffentlich** (siehe „Öffentliche Siegel“)

**Entschieden 8.12.2026 (O-21):** Das Tagessiegel bekommt zusätzlich einen **qualifizierten Zeitstempel nach eIDAS** eines Vertrauensdiensteanbieters, so wie eine Registrierkasse ihre Belege signieren lässt (Vertrag V-39).

**Ebene 4: Prüfprogramm.** `ppc-verify` ist getrennt entwickelt und prüft nächtlich, vor jedem Export und nach jedem Testlauf:
- Kette und `seq` lückenlos
- Siegel gültig
- Beleg-Hashes im Archiv vorhanden und gleich
- Sichten stimmen mit einer Neuberechnung überein

`ppc-verify` ist Open Source. die Steuerberatung, eine Betriebsprüfung oder jeder andere kann es mit den öffentlichen Schlüsseln selbst ausführen.

**Ebene 5: Korrekturen.** Es gibt keine Bearbeiten- oder Löschfunktion. Fehler werden durch STORNO mit Verweis und gegebenenfalls ein neues Ereignis behoben. Beide bleiben sichtbar.

## Signierdienst `ppc-signer`

**Wozu:** Wer das Journal und den Signaturschlüssel zugleich in der Hand hat, kann das Journal ändern und neu siegeln. Die Siegel würden dann nichts beweisen. Deshalb liegen die Schlüssel getrennt.

| Eigenschaft | Umsetzung |
|---|---|
| Ort | eigene VM, nur aus der App-VM erreichbar |
| Schlüssel | Ed25519 und ML-DSA-65 je Zweck: Journal-Siegel, Seiten-Manifeste, BuErf-Pakete, Releases |
| Ablage | verschlüsselt auf der VM; Entschlüsselung beim Start mit einem Geheimnis, das nicht auf der VM liegt (entschieden O-32, siehe unten); Sicherungskopie offline |
| Zugriff | HMAC-signierte Anfrage je Client; jeder Client darf nur seine Zwecke |
| Prüfung | signiert nur Inhalte in erwarteter Form (z. B. Siegel mit lückenlosem Bereich, der an das letzte Siegel anschließt) |
| Protokoll | jede Signatur mit Zweck, Hash und Zeitpunkt; das Protokoll wird selbst gesiegelt |
| Öffentliche Schlüssel | im Repository, auf der Siegel-Seite und in jedem BuErf-Paket |

### Entsperren beim Start (entschieden O-32, 8.12.2026)

**Frage von Wolfgang:** Was ist praktikabel, was ist ein virtuelles TPM, der Host hat doch ein TPM?

- Ein **virtuelles TPM** (vTPM) ist ein in Software nachgebildetes TPM (unter Proxmox `swtpm`). Sein Zustand liegt als Datei auf dem Speicher des Clusters, neben der Platte der VM. Wer Zugriff auf den Speicher oder eine Sicherung der VM hat, hat damit auch das vTPM. Es schützt also kaum mehr als ein Schlüssel auf der Platte.
- Das **TPM des Hosts** gehört dem Host. Proxmox reicht es nicht an eine VM durch, und eine VM, die mit einem bestimmten Host-TPM verheiratet ist, startet auf keinem anderen Knoten des Clusters mehr. Das verträgt sich nicht mit Umzug und Wiederanlauf (Kap. 40).

**Entschieden (Wolfgang Preier, 8.12.2026, 02:45): Clevis/Tang.** Die Schlüsseldatei des Signierdienstes ist verschlüsselt. Beim Start entsperrt sie **Clevis** automatisch über einen **Tang-Server**, der im Admin-Netz läuft (getrennte kleine VM bzw. Gerät im anderen Raum). Tang gibt den Schlüssel nur her, wenn die VM ihn im richtigen Netz erreicht; eine gestohlene Platte oder Sicherung ist ohne Tang wertlos. Fällt Tang aus oder startet die VM woanders, entsperrt Wolfgang einmal **von Hand mit einer Passphrase** (Rückfall). Zwei Tang-Server (beide Räume) verhindern, dass ein Ausfall den Start blockiert. Kosten: keine Lizenz, wenige Stunden Einrichtung.

## Öffentliche Siegel

Jedes Tagessiegel wird veröffentlicht:
- auf der Seite `www.ppcshop.online/siegel/` (Liste mit Datum, Ereignisbereich, letztem Hash und beiden Signaturen)
- in einem öffentlichen Git-Repository `ppcshop-siegel` (ein Commit je Tag)

Das Siegel enthält nur Hashes, keine Geschäftsdaten. Wer ein BuErf-Paket, eine Rechnung oder eine Journal-Kopie hat, kann damit jederzeit nachweisen, dass sie seit dem Siegel nicht verändert wurde. SIEGEL_VEROEFFENTLICHT hält den Commit fest.

## Grenzen

Wer volle Rechte über Server und Datenbank hat, kann technisch Daten verändern, etwa durch eine Wiederherstellung aus einer alten Sicherung oder durch Bearbeiten der Dateien. Das System verhindert das nicht absolut, macht es aber sicher erkennbar: Jede Änderung widerspricht den Siegeln im WORM-Speicher und den an die Steuerberatung übergebenen Prüfwerten. Das ist der Ansatz der Registrierkassensicherheitsverordnung. Damit der Nachweis trägt:

1. Superuser-Zugang nur lokal auf der Daten-VM, im Alltag nicht verwendet, jede Nutzung protokolliert.
2. Signaturschlüssel im Signierdienst, getrennt vom Datenbankserver.
3. Siegel an drei Orten außerhalb der Anwendung, einer davon öffentlich.

## Datenschutz und Auswertungen

Das Journal enthält nur ein Pseudonym (`customer_ref`). Personendaten und die Zuordnung `customer_ref` → Kunde liegen im Schema `kunde`. Solange ein Kundenkonto besteht, bleibt die Kundenakte vollständig sichtbar ([20](20-kundenkonto.md)).

**Löschung auf Wunsch (entschieden 7.12.2026, O-78):** Es gelten die Regeln aus [39](39-datenklassen-loeschung.md). Kurz: Konto und Beziehungsdaten werden sofort gelöscht; Journal und Belege sind Pflichtaufzeichnungen und werden **gesperrt**; die Zuordnung `customer_ref` → Kunde bleibt gesperrt bis zum Ende der längsten Frist. Das Journal gilt als personenbezogen, solange irgendwo eine Zuordnung besteht; es enthält keine Klartext-Personendaten.

Folgende Werte sind Sichten, die jederzeit neu aufbaubar sind:
- Bestände, offene Posten, Kundenguthaben
- Ertrag je Einheit
- Gewährleistungsfristen je Einheit

Co-Autor: OpenAI Codex
