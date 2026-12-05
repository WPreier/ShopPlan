# 05 PostgreSQL und Redis

## Warum PostgreSQL statt Microsoft SQL Server

In Version 0.3 stand Microsoft SQL Server, weil die Vorgabe „SQL Server“ als Produktname gelesen wurde. Einen technischen Grund dafür gab es nicht. Die Prüfung ergibt klar PostgreSQL:

| Kriterium | PostgreSQL | Microsoft SQL Server 2025 |
|---|---|---|
| Lizenz, Kosten | Open Source, keine Grenzen | Express kostenlos, aber 50 GB je Datenbank, rund 1,4 GB Puffer, 1 Sockel / 4 Kerne; darüber Lizenzkosten |
| Unabhängigkeit | kein Hersteller-Lock-in, viele Anbieter | ein Hersteller |
| Rust-Treiber | ausgereift: `sqlx` (mit Prüfung der SQL-Abfragen beim Bauen), `tokio-postgres` | `tiberius` nicht mehr gepflegt; Fortführung `tiberius-ng` oder ODBC-Umweg |
| Linux | Hauptplattform | unterstützt, aber nicht Hauptplattform |
| Sicherung | WAL-Archivierung, Wiederherstellung auf jeden Zeitpunkt (PITR) eingebaut | Express ohne Agent, Zeitsteuerung selbst bauen |
| Journal-Schutz | Rechte nur INSERT/SELECT, Trigger gegen UPDATE/DELETE/TRUNCATE, Event-Trigger gegen DDL; bewährt | Ledger-Tabellen eingebaut (einziger echter Vorteil) |
| Volltextsuche | eingebaut (`tsvector`, deutsche Wörterbücher) | eingebaut |
| JSON | `jsonb` mit Indizes | vorhanden |
| Verschlüsselung der Verbindung | TLS 1.3 über OpenSSL; zusätzlich WireGuard mit Rosenpass | TLS über TDS 8 |

Den Vorteil der Ledger-Tabellen gleicht das Journal-Konzept aus (Kapitel [06](06-journal.md)):
- eigene Hash-Kette
- hybride Siegel
- WORM-Kopie
- unabhängiges Prüfprogramm

Damit ist die Integrität **unabhängig vom Datenbankprodukt** prüfbar. Das ist für eine Betriebsprüfung sogar besser.

## Version und Betrieb

- Aktuelle Hauptversion aus den offiziellen Paketquellen von PostgreSQL (PGDG) für die gewählte Linux-Distribution. Hauptversionswechsel einmal jährlich nach Test auf Staging.
- Verbindung nur aus der App-VM über WireGuard mit Rosenpass, darin TLS 1.3. Authentifizierung über `scram-sha-256` und zusätzlich Client-Zertifikat.
- Sicherung:
  - kontinuierliche WAL-Archivierung (z. B. mit `pgBackRest`) an zwei Orte, verschlüsselt
  - tägliche Vollsicherung
  - vierteljährlicher Wiederherstellungstest mit `ppc-verify`
- Erweiterungen nur aus dem Kern: `pgcrypto`, `pg_stat_statements`. Keine fremden Erweiterungen.

## Schemas und Rollen

![Schemas und Rollen](../diagramme/05_datenmodell.png)

| Schema | Inhalt | Schreibrecht |
|---|---|---|
| `katalog` | Produkte, Merkmale, Kategorien, Pflichtangaben (GPSR, Energie, Ladegerät, Garantie, Updates), Medienverweise, Zuordnung zu Händlerartikeln | ppc_core |
| `einkauf` | Lieferanten, Feeds, Läufe, Staging, Angebote, Lieferantenbestellungen | ppc_core, ppc_feed |
| `preis` | Regeln, Kundenkonditionen, Zahlart-Rabatte, Vorschläge, aktueller Preis (abgeleitet) | ppc_core |
| `kunde` | Personendaten, Konten, MFA, Passkeys, Adressen, UID-Prüfungen, Einwilligungen | ppc_core |
| `auftrag` | Aufträge, Positionen, Angebote, Zahlungen, Rückgaben, Touren, Packstücke, Sendungen | ppc_core |
| `support` | Tickets, Nachrichten, Zuordnung zu Vorgängen | ppc_core |
| `beleg` | Dokumente mit Hash und Archivschlüssel, Nummernkreise | ppc_core |
| `journal` | Ereignisse, Siegel, Exporte, Admin-Aktionen | **nur ppc_ledger** (INSERT) |
| `sicht` | Bestand, offene Posten, Guthaben, Ertrag je Einheit, Gewährleistungsfristen (materialisierte Sichten, neu aufbaubar) | ppc_core |

Rollen:
- **`ppc_core`, `ppc_feed`, `ppc_ledger`:** je Dienst eine eigene Login-Rolle, nur mit den nötigen Rechten.
- **`ppc_verify`:** darf nur lesen.
- **`ppc_migrate`:** besitzt die Schemas und ist im Alltag gesperrt (`NOLOGIN`). Jede Migration entsperrt die Rolle befristet und wird als ADMIN_AKTION ins Journal geschrieben.

**Belegnummern:** PostgreSQL-Sequenzen können Lücken haben. Rechnungsnummern kommen deshalb aus einer Zählertabelle mit `SELECT … FOR UPDATE`, in derselben Transaktion wie das Journal-Ereignis.

**Volltextsuche:** `tsvector` mit deutscher Konfiguration über Titel, Hersteller, Merkmale; Gewichtung nach Feld. Die Suchergebnisse rendert ppc-shop serverseitig.

## Redis

Redis ist nur Cache und Zähler, nie Quelle der Wahrheit. Ab Version 8 steht Redis unter anderem unter AGPLv3. Für den unveränderten Eigenbetrieb ist das unproblematisch. Valkey (BSD) ist ein gleichwertiger Ersatz mit identischem Protokoll und demselben Rust-Client.

| Schlüssel | Inhalt | Lebensdauer |
|---|---|---|
| `sess:{id}` | Sitzung (Kunde, MFA-Status, CSRF-Token) | 30 min Leerlauf, max. 12 h |
| `cart:{kunde\|sitzung}` | Warenkorb | 7 Tage |
| `price:{artikel}:{kondition}` | berechneter Preis | bis zur nächsten Preisveröffentlichung |
| `stock:{artikel}` | Lagerstand, Lieferzeit | bis zum nächsten Feed-Lauf |
| `rl:{dienst}:{ip}` | Rate-Limit-Zähler | Sekunden bis Minuten |
| `altcha:{nonce}` | verbrauchte ALTCHA-Aufgaben | bis Ablauf |
| `idem:{schlüssel}` | Idempotenz für Bestellungen, Webhooks, MCP | 24 h |
| `lock:{feed}` | Sperre gegen parallele Feed-Läufe | Laufzeit |

Redis läuft mit ACL-Benutzer je Dienst, TLS und gebunden an das interne Netz. Warenkörbe werden mit AOF (`everysec`) gesichert, alles andere ist flüchtig. Fällt Redis aus, melden sich Kunden neu an. Keine Bestellung und kein Journalwert gehen verloren.
