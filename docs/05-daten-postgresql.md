# 05 PostgreSQL

## Warum PostgreSQL

Begründung siehe Fassung 0.4 (Archiv). Kurz: Open Source ohne Grenzen, ausgereifte Rust-Treiber (O-12 ursprünglich asynchron geplant, gebaut mit synchronem `postgres` und eigenem Migrationslauf, Hybridbetrieb beschlossen am 17.12.2026, siehe [55](55-technik-phase-1.md); Abfragen werden in Tests gegen das echte Schema geprüft), eingebaute Wiederherstellung auf jeden Zeitpunkt, bewährter Journal-Schutz über Rechte und Trigger. Die Integrität des Journals ist zusätzlich **unabhängig vom Datenbankprodukt** prüfbar ([06](06-journal.md)).

## Version und Betrieb

- Aktuelle Hauptversion aus den offiziellen Paketquellen (PGDG), zum Start **PostgreSQL 18**. Hauptversionswechsel einmal jährlich nach Test auf Staging; die Rechte- und Funktionsblöcke aus [06](06-journal.md) (bisher auf 16 geprüft) werden dabei jedes Mal neu getestet.
- Verbindung nur aus der App-VM. **TLS 1.3 mit X25519MLKEM768** (OpenSSL 3.5; in PostgreSQL 18 über den Parameter `ssl_groups`, z. B. `X25519MLKEM768:X25519`, Prüfung des ausgehandelten Verfahrens in Modulwoche 1), Serverzertifikat von Let's Encrypt für einen internen Namen unter der eigenen Domain (DNS-01). Anmeldung mit `scram-sha-256`, Passwort je Dienst als systemd-Credential. Kein VPN, keine eigene PKI.
- Sicherung: kontinuierliche WAL-Archivierung (z. B. pgBackRest), tägliche Vollsicherung, vierteljährlicher Wiederherstellungstest mit `ppc-verify`. Ablageorte und Redundanz stellt das Rechenzentrum ([16](16-betrieb.md)).
- Erweiterungen: aus dem Kern `pgcrypto`, `pg_stat_statements`, `pg_trgm`; dazu `vector` (pgvector, PGDG-Paket) für die KI-Suche.

## Schemas und Rollen

![Schemas und Rollen](../diagramme/05_datenmodell.png)

| Schema | Inhalt | Schreibrecht |
|---|---|---|
| `katalog` | Produkte, Merkmale, Kategorien, Artikelgruppen, Pflichtangaben, Medienverweise, **Pakete und Stücklisten**, **Kompatibilitätsregeln**, Zuordnung zu Händlerartikeln | ppc_core |
| `einkauf` | Lieferanten, Feeds, Läufe, Staging, Angebote, Lieferantenbestellungen, **Lieferzeit-Historie**, **Reklamationen beim Lieferanten** | ppc_core, ppc_feed |
| `markt` | **Marktpreise** (Quelle, Artikel, Preis, Versand, Zeitpunkt, URL), Crawl-Läufe | ppc_crawl |
| `preis` | Regeln, Kundenkonditionen, **Zahlart-Rabatte je Artikel, Artikelgruppe und Kunde**, **Staffelpreise ab 11 Stück**, Vorschläge, aktueller Preis (abgeleitet) | ppc_core |
| `kunde` | Personendaten, Konten, **Firmen und Firmenbenutzer mit Rollen**, Passkeys, MFA, Adressen, UID-Prüfungen, **Wohnsitznachweise (OSS)**, **SEPA-Mandate**, **Sperren**, Einwilligungen | ppc_core |
| `marketing` | **Newsletter- und Alarm-Anmeldungen mit Opt-in-Nachweis**, Versandprotokoll, **Gutscheine und Aktionscodes**, **Bewertungen** ([35](35-verkauf-firmenfunktionen.md)) | ppc_core |
| `lager` | **Läger, Lagerorte, externe Lagerorte (Distributoren), Bestand je Ort, Reservierungen, Umlagerungen** | ppc_core, ppc_feed |
| `liste` | **Merk- und Bestelllisten** mit virtueller Nummer `<Kundennummer>-L-<n>`, **Budgets** je Mitarbeiter bzw. Firma und Monat | ppc_core |
| `ki` | Einbettungen (**pgvector**), Index-Stände, Prüfsatz-Ergebnisse; keine Kundendaten ([34](34-ki-lokal.md)) | ppc_ki |
| `auftrag` | Aufträge, Positionen, Angebote, Zahlungen, **Mahnungen**, Rückgaben, Touren, Packstücke, Sendungen, **Übergabenachweise** | ppc_core |
| `vertrag` | **Abo-, Hosting- und Colocation-Verträge**, Positionen, Laufzeiten, Abrechnungsplan, Nutzungswerte, Leistungssperren ([19](19-abos-hosting.md)) | ppc_core |
| `anlage` | **Hosting-Hardware von PPC und Colocation-Geräte der Kunden** (Seriennummer, Zugang, Standort, Vertrag) | ppc_core |
| `steuer` | **Steuersätze je Land mit Gültigkeit**, Leistungsort-Regeln, OSS-Schwellenwert | ppc_core |
| `ticket` | Verknüpfung Kunde, Bestellung, Gerät ↔ Ticket im Ticketsystem | ppc_core |
| `aufgabe` | **Offene Punkte für Admin-Entscheidungen** mit Typ, Bezug, Frist, Priorität, Ticket, Status (neu 1.0.18, [48](48-admin-aufgaben-lager-lieferanten.md)) | ppc_core |
| `beleg` | Dokumente mit Hash und Archivschlüssel, Nummernkreise, **Vorlagen-Versionen** | ppc_core |
| ~~`postausgang`~~ | entfällt (O-79): Journal über `journal.buchen()`, ppc_core nur EXECUTE | – |
| `journal` | Ereignisse, Siegel, Exporte, Admin-Aktionen | **nur ppc_ledger** (INSERT) |
| `sicht` | Bestand, offene Posten, Kundenguthaben, Ertrag je Einheit, Gewährleistungsfristen, **Geräteakte je Kunde**, **Umsatz je Land (OSS)** (materialisiert, neu aufbaubar) | ppc_core |

Rollen:
- **`ppc_core`, `ppc_feed`, `ppc_crawl`, `ppc_ledger`:** je Dienst eine eigene Login-Rolle mit den nötigen Rechten.
- **`ppc_verify`:** nur lesen.
- **`ppc_migrate`:** Eigentümer der Schemas, im Alltag gesperrt (`NOLOGIN`). Jede Migration entsperrt die Rolle befristet und wird als ADMIN_AKTION ins Journal geschrieben.

**Belegnummern:** Rechnungsnummern kommen aus einer Zählertabelle mit `SELECT … FOR UPDATE`, in derselben Transaktion wie der Ereignisantrag.

**Volltextsuche und Filter:** `tsvector` mit deutscher Konfiguration über Titel, Hersteller und Merkmale. Filter über Merkmale (`jsonb` mit GIN-Index). Ergebnisse rendert ppc-edge serverseitig. Die Suche wird später stark erweitert, das Schema hält dafür Merkmalsdefinitionen je Kategorie bereit.

## Kurzlebige Daten (ohne Redis)

**Entschieden 7.12.2026 (O-80): zum Start ohne Redis.** Alles, was früher in Redis lag, liegt in PostgreSQL im Schema `kurz` ([41](41-architektur-sicherheit-pruefung.md)). Idempotenz steht dauerhaft als UNIQUE-Bedingung in PostgreSQL ([40](40-ausfallmodell-integritaet.md)), nicht in einem Zwischenspeicher. Redis oder Valkey kommen nur dazu, wenn Messungen es verlangen, und dann nur als Cache, nie als Quelle der Wahrheit.

**Erweiterungen (1.0.5):** `pg_trgm` (Volltext, Kap. 34) und `vector` (pgvector, RAG) werden in der ersten Migration im Schema `suche` angelegt; Eigentümer ist die Rolle `ppc_migration`, ppc-core und ppc-ki haben nur Leserechte auf `suche`, ppc-ki zusätzlich Schreibrecht auf die Tabelle der Einbettungen.

| Tabelle in `kurz` | Inhalt | Lebensdauer | Art |
|---|---|---|---|
| `sitzung` | Sitzung (Kunde, Rolle, CSRF-Token) | Ende nach Abschiedssignal + 2 min oder 1 h ohne Lebenszeichen, max. 12 h (O-98, [47](47-ablaeufe-rueckfaelle.md) A-03) | `UNLOGGED` (geht beim Wechsel auf den Bereitschaftsknoten verloren; Kunden melden sich neu an) |
| `warenkorb` | Warenkorb der Sitzung, auch per CSV hochgeladen; MCP- und Mail-Entwürfe liegen als Bestellliste „Entwurf“ im Schema `liste` | wird mit der Sitzung gelöscht (1.0.16) | normal (repliziert) |
| Preis-Cache | pro Prozess in ppc-core laut O-80, keine Tabelle | Invalidierung über LISTEN/NOTIFY und Versionsprüfung vor Kauf, bei Verbindungsverlust leeren | neu aufbaubar |
| `altcha` | verbrauchte ALTCHA-Aufgaben (gemeinsam für tannbru und ppc-edge) | bis Ablauf | `UNLOGGED` |
| `uebergabecode` | Einmal-Code der Signierseite für den Empfänger | 10 Minuten, einmalig (ETI-07) | normal |
| `sperre` | Sperre gegen parallele Läufe (zusätzlich Advisory Locks) | Laufzeit | normal |

Rate-Limits je IP und je Route macht sedat ([28](28-eingang-sedat-cluster.md)); Rate-Limits je Konto (Anmeldung, Bestellgrenze) zählt ppc-core in PostgreSQL. Ein Aufräumlauf löscht abgelaufene Zeilen jede Minute.

Co-Autor: OpenAI Codex
