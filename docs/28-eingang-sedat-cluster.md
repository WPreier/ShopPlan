# 28 Eingang: sedat zentral oder getrennt, sedat als n:m-Cluster, Routendienst

**Versionsbezug 16.12.2026:** Für den Eingang sedat ist 0.3.1 (d1f7d41) der geprüfte Quellstand. Ab 0.2.11 existieren Ratenlimits je Route. Ältere Angaben dokumentieren frühere Ausbaustände. Die aktive Version und Konfiguration vor Freigabe nachweisen. Das statische Backend seda wird separat versioniert.

**Auftrag (6.12.2026):** Bewerten, ob sedat als **zentraler Eintrittspunkt für alle Dienste** taugt, im Gegensatz zu getrennten Eingängen je Dienst mit sedat nur für die Webseiten. Dazu überlegen, sedat zu einem **n:m-Cluster mit Lastverteilung** auszubauen. Für den Routenplaner (O-55) bewerten, ob ein eigener Dienst einfacher, sicherer und billiger ist als ein Ausbau von sedat.

## Was sedat 0.2.4 konnte (geprüft am Code, Stand 6.12.2026; damaliger Stand 0.2.10 siehe unten)

| Fähigkeit | Stand |
|---|---|
| TLS 1.3 mit X25519MLKEM768, ACME DNS-01 mit ARI, h2, h3 (experimentell) | vorhanden |
| Weiterleitung nach Host und Pfad-Präfix (`[[routes.hosts]]`) an **genau einen** Upstream je Route (http oder https, optional mTLS, Allowlist, DNS-Pin) | vorhanden |
| Antwort wird gestreamt, Request-ID wird weitergegeben, PROXY-Protokoll v2 | vorhanden |
| Sicherheits-Header global, Antwort-Header je Route | vorhanden (0.2.1 bis 0.2.4) |
| Limits: Verbindungen, Header, **`max_body_bytes` (Standard 1 MB) und `request_timeout_secs` (30 s) nur global** | vorhanden, aber nicht je Route |
| Rate-Limit und Sperren je IP; Sperrliste über mehrere Prozesse teilbar (Datei mit HMAC) | vorhanden; Zähler nur je Prozess |
| Prometheus, `/health` und `/ready`, Selbsttest, Neuladen im Betrieb, seccomp, Landlock | vorhanden |
| Mehrere Upstreams je Route, Gesundheitsprüfung der Upstreams, Lastverteilung | **fehlt** |
| Limits und Zeitgrenzen je Route (z. B. Foto-Upload 15 MB, MCP-Stream 10 min) | **fehlt** |
| Zugriff je Route nur aus bestimmten Netzen (für `admin`) | **fehlt** (heute nur über nftables je Listener) |
| Sperren und Zähler über mehrere **Rechner** teilen | **fehlt** (heute nur gemeinsame Datei) |
| WebSocket | fehlt, wird nicht gebraucht (MCP nutzt Streamable HTTP, Live-Verfolgung nutzt Abfragen bzw. Server-Sent Events) |

## Drei Varianten

| | **A: getrennte Eingänge** (Stand bis 0.5.3) | **B: ein sedat für alles** | **C: sedat zentral, drei Instanzen nach Schutzbedarf** (Empfehlung) |
|---|---|---|---|
| Aufbau | sedat nur für `www` und `medien`; ppc-edge, ppc-payhook, ppc-mcp, tannbru und Admin-API terminieren TLS selbst mit `sedat-kern` | ein sedat-Prozess je Knoten nimmt alle Namen an und leitet an die Dienste | dasselbe sedat-Programm läuft als **sedat-web** (`www`, `medien`), **sedat-dienste** (`konto`, `pay`, `mcp`, `kontakt`, `status`-Proben) und **sedat-admin** (`admin`, nur aus freigegebenen Netzen); je eigene Adresse, Konfiguration, Limits, Benutzer |
| TLS- und PQC-Code | sechs Stellen (sedat + fünf Dienste mit sedat-kern), jede Korrektur sechsmal einspielen | eine Stelle | eine Stelle, drei Konfigurationen |
| Angriffsfläche der Dienste | jeder Dienst hängt selbst im Internet | Dienste nur intern (Loopback bzw. internes Netz) | Dienste nur intern |
| Ausfall durch Fehler im Eingang | trifft einen Dienst | trifft **alles** | trifft eine Instanz; die anderen laufen weiter |
| Überlast (z. B. Flut auf `www`) | trifft nur `www` | kann Zahlung und Konto mitreißen | getrennte Prozesse und Grenzen: `pay` bleibt erreichbar |
| Sperren, Limits, Logs, Header, Zertifikate | je Dienst anders umgesetzt | einheitlich | einheitlich |
| Betrieb für eine Person | viele Zertifikate und Listener | am einfachsten | einfach (ein Programm, drei Dateien) |
| Nötiger Ausbau von sedat | keiner | Limits je Route, Upstream-Pools, Netzfilter je Route | gleich wie B |
| Passt zu E-02 / ADR-03 (5.12.2026) | ja | nein | nein, **Änderung der Entscheidung nötig (O-60)** |

**Bewertung:** Variante B spart am meisten, bündelt aber jedes Risiko in einem Prozess. Variante A trennt am stärksten, vervielfacht aber den sicherheitskritischen TLS-Code und die Zahl der Stellen, die bei einem Fehler in rustls, aws-lc-rs oder hyper zu korrigieren sind. **Variante C** verbindet beides: eine geprüfte Codebasis für alles, was im Internet hängt, und trotzdem getrennte Prozesse für Web, Dienste und Verwaltung. Die Dienste selbst verlieren ihren öffentlichen Listener und damit den größten Teil ihrer Angriffsfläche.

**Entschieden 6.12.2026 (O-60):** sedat wird zentraler Eingang. Wolfgang baut sedat selbst zu einem **sicheren n:m-IP-Frontend-Proxy-Server** aus (O-61, V-18). Die Aufteilung in drei Instanzen bleibt die Empfehlung des Plans; sie ist reine Konfiguration.

**Empfehlung: Variante C**, unter zwei Bedingungen:
1. sedat bekommt die fehlenden Funktionen. **Erfüllt mit 0.2.10 (8.12.2026)** bis auf S-07, das **derzeit nicht umgesetzt wird** (Entscheidung 8.12.2026, O-86: ein aktiver Knoten plus Failover; S-07 setzte einen globalen Load-Balancer voraus).
2. Jeder Dienst lauscht nur intern; ein eigener öffentlicher Listener über `sedat-kern` bleibt als Notweg möglich (Konfiguration, kein Umbau), wird aber nicht betrieben.

`sedat-kern` bleibt als Bibliothek für **interne** TLS-Verbindungen (Edge → ppc-core, ppc-core → ppc-signer) und für ausgehende Verbindungen.

![Eingang Variante C](../diagramme/11_eingang.png)

## Stand sedat am 8.12.2026 (O-61)

Wolfgang Preier hat die gewünschten Änderungen selbst eingebaut (Meldung 8.12.2026, 03:38). Geprüft wurde der öffentliche Stand `main` von sedat **0.2.10** (Commit 9fda529, 8.12.2026), davor 0.2.6 und 0.2.8. **Alle 220 Tests** (Bibliothek und Integration) laufen grün, darunter neue Tests am echten Proxy für 403 durch den Netzfilter und 504 bei hängendem Upstream.

**Nachtrag 9.12.2026:** Aktueller Stand ist sedat **0.2.15** (`main` a0dd8e9). 0.2.11 bis 0.2.14 hat Wolfgang Preier gebaut (u. a. Hersteller- und Autorenangaben). 0.2.15 (Claude, PR 43): Sicherheitsupdates `serde_json` 1.0.157 und `url` 2.5.9 (RustSec-Meldungen), dazu wieder grüne CI (Formatierung und neue Clippy-Prüfungen). Offen, an Wolfgang gemeldet: `chrono` und `rustls-pemfile` werden nicht mehr gepflegt (RUSTSEC-2026-0543, RUSTSEC-2025-0134) und sollten ersetzt werden.

| Nr. | Funktion | Stand 0.2.10 |
|---|---|---|
| – | mehrere Instanzen (`sedat@…`), Angriffssperren (fail2ban-ähnlich), geteilte Sperrliste über Datei mit HMAC; gemeinsames `/run/sedat` bleibt bei Neustarts erhalten | **vorhanden** (0.2.5, 0.2.6, 9fda529) |
| S-01 | Limits je Route | **vorhanden** (0.2.7, 0.2.9): `max_body_bytes`, `max_response_body_bytes` (0 = unbegrenzt für Ströme), `request_timeout_secs`, `response_timeout_secs`, `response_idle_timeout_secs` je Pfad. In 0.2.10 nur globales IP-Limit. Seit 0.2.11 zusätzlich `rate_limit_per_ip` und `rate_limit_burst` je Route. Version und aktive Konfiguration vor Einsatz prüfen |
| S-02 | lange Antworten je Route | **vorhanden** (0.2.7, 0.2.9): Höchstdauer und Leerlaufgrenze je Pfad; Server-Sent Events und Streamable HTTP werden nicht mehr von der Körpergrenze der Anfrage abgeschnitten |
| S-03 | Upstream-Pools | **vorhanden** (0.2.10): `upstreams = […]` mit `upstream_policy` `first`, `rr` oder `random`. **Abweichung vom Plan:** kein Gewicht und kein Verfahren „wenigste offene Anfragen“; für PPC zum Start ohne Bedeutung (ein bis zwei Knoten je Dienst) |
| S-04 | Gesundheitsprüfung | **vorhanden** (0.2.10): aktive Prüfung je Mitglied (`tcp`, `head` oder `get`, Abstand und Zeitlimit einstellbar); kranke Mitglieder werden übersprungen, alle krank → 503; Kennzahl `sedat_upstream_up`, Admin-Befehl `upstreams`. **Abweichung:** keine passive Prüfung (Fehler im Betrieb nehmen ein Mitglied nicht sofort heraus); die Wiederholung (S-05) fängt das für GET und HEAD ab |
| S-05 | Wiederholung | **vorhanden** (0.2.10): `retry_max`, `retry_backoff_ms`, `retry_methods` (Standard GET und HEAD); nur bevor ein Byte der Antwort gesendet wurde; nächstes Pool-Mitglied |
| S-06 | Netzfilter je Route | **vorhanden** (0.2.8, 0.2.9): `client_allowlist` und `client_denylist` je Pfad; IPv4-Adressen auf `[::]`-Listenern werden vereinheitlicht (auch für Sperren und Rate-Limit) |
| S-07 | Austausch zwischen Rechnern | **derzeit nicht umgesetzt** (Entscheidung 8.12.2026, O-86): ein aktiver Knoten plus Failover; Sperren über eine Datei je Rechner |
| S-08 | Kennzahlen je Upstream | **teilweise**: Zustand je Upstream; Antwortzeiten je Upstream fehlen |
| S-09 | Last- und Fuzzing-Tests | **teilweise**: Integrationstests für 403 und 504; Lasttest mit Ausfall einzelner Upstreams noch offen (Teil des Gesamttests, [26](26-gesamttest.md)) |

Die fünf Hinweise aus der Prüfung von 0.2.8 sind in 0.2.9 alle behoben.

**Regeln für die PPC-Konfiguration (verbindlich):**

1. `retry_methods` bleibt **GET und HEAD**. POST, PUT, PATCH und DELETE werden nie in die Liste aufgenommen: sedat kann nicht wissen, ob der erste Versuch beim Upstream schon gewirkt hat. Die dauerhafte Idempotenz in PostgreSQL ([40](40-ausfallmodell-integritaet.md)) schützt zwar vor Doppelbuchungen, aber Wiederholungen schreibender Anfragen gehören in den Client, der den `Idempotency-Key` setzt. Vorschlag an sedat (optional): `retry_require_header = "Idempotency-Key"` für Methoden außer GET und HEAD.
2. Für den Pfad von `ppc-mcp` (Streamable HTTP) gelten `max_response_body_bytes = 0`, `response_timeout_secs = 3600` und `response_idle_timeout_secs = 120`.
3. Für `admin.ppcshop.online` gilt `client_allowlist` = Büronetz (O-30), zusätzlich zu nftables.
4. Gesundheitsprüfung mit `get` auf `/ready` jedes Dienstes, Abstand 2 s, Zeitlimit 1 s.
5. Webhook-Pfad von `ppc-payhook`: `max_body_bytes = 1 MiB`, `request_timeout_secs = 10`, keine Wiederholung.

## Ursprüngliche Anforderungen an sedat (S-01 bis S-09)

| Nr. | Funktion | Inhalt | Aufwand (Schätzung) |
|---|---|---|---|
| S-01 | Limits je Route | `max_body_bytes`, `request_timeout_secs`, Rate-Limit je Route; Standard bleibt global | 2 Tage |
| S-02 | Lange Antworten | Server-Sent Events und Streamable HTTP ohne Abbruch nach 30 s, mit eigener Höchstdauer je Route | 1 Tag |
| S-03 | Upstream-Pools | mehrere Upstreams je Route mit Gewicht; Verfahren „wenigste offene Anfragen“ | 3 Tage |
| S-04 | Gesundheitsprüfung | aktiv (`/ready` je Upstream alle 2 s) und passiv (Fehler zählen, Upstream für 30 s herausnehmen) | 2 Tage |
| S-05 | Wiederholung | nur für GET/HEAD und für Anfragen mit `Idempotency-Key`, höchstens einmal, auf einen anderen Upstream | 1 Tag |
| S-06 | Netzfilter je Route | erlaubte Quellnetze je Host (für `admin`), zusätzlich zu nftables | 1 Tag |
| S-07 | Cluster-Zustand | Sperren und Rate-Limit-Zähler zwischen **mehreren Rechnern** austauschen: Liste der Nachbarn in der Konfiguration, HMAC-signierte Meldungen über TLS, kein Konsens nötig (eine Sperre gilt, sobald ein Knoten sie meldet) | 4 Tage |
| S-08 | Kennzahlen | je Upstream: Antwortzeit, Fehler, Zustand; Cluster: Nachbarn erreichbar | 1 Tag |
| S-09 | Tests | Lasttest mit Ausfall einzelner Upstreams und Knoten; Fuzzing der neuen Konfiguration | 3 Tage |

Stand 8.12.2026: S-01 bis S-06 sind umgesetzt (siehe oben). S-07 wird derzeit nicht umgesetzt (O-86 entschieden: ein aktiver Knoten plus Failover; mehr Knoten erst, wenn nötig, dann mit globalem Load-Balancer); S-08 und S-09 ebenso erst dann. sedat pflegt PPC selbst (Vorlaufpunkt V-18).

**So sieht der Cluster aus:**

| Ebene | n:m-Beziehung | Umsetzung |
|---|---|---|
| Internet → sedat-Knoten | 1:m | DNS mit mehreren Adressen und kurzer TTL; je Standort eine gemeinsame Adresse über VRRP (keepalived). Ein Knoten, dessen `/ready` fehlschlägt, gibt die Adresse ab. |
| sedat-Knoten → Dienste | m:k | Upstream-Pools (S-03, S-04) |
| sedat-Knoten untereinander | m:m | entfällt derzeit: ein aktiver Knoten plus Failover (O-86 entschieden 8.12.2026), Sperrliste je Rechner; S-07 nicht umgesetzt |
| Zertifikate | je Knoten | jeder Knoten holt seine Zertifikate selbst über DNS-01; bei bis zu vier Knoten bleibt das weit unter den Grenzen von Let's Encrypt |
| Konfiguration | gleich auf allen Knoten | wird aus dem Repository verteilt, `--validate` vor dem Neuladen |

Ein „Lastverteiler vor sedat“ (HAProxy o. Ä.) ist damit nicht nötig.

## Routendienst für die Ankunftszeit (O-55)

**Vorgabe (6.12.2026):** Valhalla, alle Daten für Mitteleuropa lokal; bei Bedarf eigener Prozess oder Dienst; über eine Schnittstelle angebunden, damit er sich tauschen lässt.

| | Valhalla als **eigener interner Dienst** (Empfehlung) | sedat zu einem „multimodalen, mehrknotigen“ Dienst ausbauen | externer Routendienst (HERE, Google, Mapbox) |
|---|---|---|---|
| Aufwand | Einrichtung 2 bis 3 Tage, Datenaktualisierung als Skript | sehr hoch: Routing ist Fachlogik, kein Eingangsthema | gering |
| Sicherheit | nur intern erreichbar, keine Kundendaten nach außen | vergrößert die Angriffsfläche des Eingangs erheblich | Adressen der Kunden und Standorte der Zusteller gehen an Dritte (DSGVO, oft Drittland) |
| Laufende Kosten | nur Rechenleistung im eigenen Rechenzentrum | Entwicklungszeit | je Abfrage, Vertrag |
| Austauschbar | ja, über die Schnittstelle `RoutePlanner` | nein | ja |

**Empfehlung:** sedat bleibt ein schlanker Eingang. Valhalla läuft als eigener Dienst **`ppc-route`** auf einer eigenen kleinen VM (Routing-VM) in der Kern-Zone:

| Teil | Festlegung |
|---|---|
| Programm | Valhalla (Open Source, MIT), als fertiges Paket bzw. Container-Abbild der Valhalla-Gemeinschaft; kein eigener Code im Routenkern |
| Schnittstelle im Shop | Rust-Trait `RoutePlanner` in ppc-core mit den Aufrufen `fahrzeit(von, nach)`, `reihenfolge(stopps)`, `matrix(orte)`; erster Adapter Valhalla, Ersatz OSRM oder GraphHopper ohne Änderung am Rest |
| Erreichbarkeit | nur von ppc-core; Valhalla hört auf Loopback, davor eine sedat-Instanz mit Let's-Encrypt-Zertifikat und HMAC-Prüfung über sedat-kern; kein Internetzugang außer für den Datenabruf |
| Daten | OpenStreetMap-Auszüge von Geofabrik für Österreich, Deutschland, Schweiz, Liechtenstein, Tschechien, Slowakei, Ungarn, Slowenien, Polen und Norditalien; zusammengeführt mit `osmium`; Höhendaten optional |
| Aktualisierung | wöchentlich: Kacheln in einem zweiten Verzeichnis bauen, mit Testrouten prüfen, dann umschalten; alte Kacheln bleiben eine Woche als Rückfall |
| Größe (Schätzung, wird gemessen) | Rohdaten rund 10 GB, Kacheln ähnlich; Bau braucht rund 32 GB RAM und einige Stunden, Betrieb 4 bis 8 GB RAM |
| Ausfall | Ankunftszeit fällt auf eine einfache Schätzung (Luftlinie × Faktor) zurück; Zustellung läuft weiter; Statusseite zeigt Orange |
| Lizenz | OSM-Daten unter ODbL: Quellenangabe „© OpenStreetMap-Mitwirkende“ in App und Paketseite |

Szenarien: EIN-01 bis EIN-06 in [tests/szenarien.md](../tests/szenarien.md).

Co-Autor: OpenAI Codex
