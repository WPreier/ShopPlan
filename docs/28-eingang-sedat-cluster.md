# 28 Eingang: sedat zentral oder getrennt, sedat als n:m-Cluster, Routendienst

**Auftrag (6.12.2026):** Bewerten, ob sedat als **zentraler Eintrittspunkt für alle Dienste** taugt, im Gegensatz zu getrennten Eingängen je Dienst mit sedat nur für die Webseiten. Dazu überlegen, sedat zu einem **n:m-Cluster mit Lastverteilung** auszubauen. Für den Routenplaner (O-55) bewerten, ob ein eigener Dienst einfacher, sicherer und billiger ist als ein Ausbau von sedat.

## Was sedat 0.2.4 heute kann (geprüft am Code, Stand 6.12.2026)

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
1. sedat bekommt die fehlenden Funktionen (sedat 0.3, siehe unten). Bis dahin laufen die Dienste wie in A mit `sedat-kern`.
2. Jeder Dienst kann **beides**: hinter sedat (internes HTTP/TLS) oder mit eigenem Listener über `sedat-kern`. Die Umschaltung ist Konfiguration, kein Umbau. Damit bleibt die Entscheidung umkehrbar.

`sedat-kern` bleibt als Bibliothek für **interne** TLS-Verbindungen (Edge → ppc-core, ppc-core → ppc-signer) und für ausgehende Verbindungen.

![Eingang Variante C](../diagramme/11_eingang.png)

## Stand sedat am 8.12.2026 (O-61)

Wolfgang Preier baut S-01 bis S-06 selbst ein (Antwort 8.12.2026, 02:45). Geprüft wurde jeweils der öffentliche Stand `main` von sedat: zuerst **0.2.6** (Commit 6727e6f), dann **0.2.8** (Commit 747deee, 8.12.2026). Die 163 Bibliothekstests von 0.2.8 laufen grün.

| Nr. | Funktion | Stand 0.2.8 |
|---|---|---|
| – | mehrere Instanzen (`sedat@…`), Angriffssperren (fail2ban-ähnlich), geteilte Sperrliste über Datei mit HMAC | **vorhanden** (0.2.5, 0.2.6) |
| S-01 | Limits je Route | **größtenteils vorhanden** (0.2.7): `max_body_bytes`, `request_timeout_secs`, `response_timeout_secs` je Pfad, sonst global. **Fehlt:** Rate-Limit je Route (nur je IP global) |
| S-02 | lange Antworten je Route | **vorhanden** (0.2.7): `response_timeout_secs` je Pfad ist die Höchstdauer für Kopf und Körper der Antwort; Server-Sent Events und Streamable HTTP laufen so lange wie eingestellt |
| S-03 | Upstream-Pools | offen (eine `upstream`-Adresse je Route) |
| S-04 | Gesundheitsprüfung der Upstreams | offen |
| S-05 | Wiederholung | offen |
| S-06 | Netzfilter je Route | **vorhanden** (0.2.8): `client_allowlist` und `client_denylist` (IP/CIDR) je Pfad; Sperrliste vor Erlaubnisliste; sonst 403 ohne Angriffssperre |
| S-07 | Austausch zwischen Rechnern | teilweise: geteilte Sperrdatei; Zähler und Meldungen über Netz offen |
| S-08 | Kennzahlen je Upstream | teilweise (Prometheus-Zähler für Ablehnungen und Sperren) |

**Hinweise aus der Prüfung (für Wolfgang, kein Fehler im Normalbetrieb):**

1. **S-02 und S-01 hängen zusammen:** `max_body_bytes` je Pfad begrenzt Anfrage **und** Antwort. Ein langer Ereignisstrom (z. B. MCP über Streamable HTTP) wird nach dieser Menge abgeschnitten. Für solche Pfade `max_body_bytes` großzügig setzen, oder später getrennte Grenzen für Anfrage und Antwort vorsehen.
2. **S-02 kennt nur eine Gesamtdauer:** Es gibt keine Leerlaufgrenze. Ein hängender Strom belegt die Verbindung bis `response_timeout_secs`. Vorschlag: zusätzlich `idle_timeout_secs` je Pfad (Abbruch, wenn so lange kein Byte kommt).
3. **S-06 mit IPv6-Listener:** Lauscht sedat auf `[::]`, erscheinen IPv4-Clients unter Linux als `::ffff:a.b.c.d`. Dann greifen IPv4-Einträge der Listen nicht; eine IPv4-Sperre würde umgangen. Mit `0.0.0.0` (wie in den Beispielen) tritt das nicht auf. Vorschlag: Adresse vor dem Vergleich mit `IpAddr::to_canonical()` vereinheitlichen (gilt auch für Sperren und Rate-Limit).
4. **HTTP/3:** Für eingehende HTTP/3-Anfragen gilt vor der Wahl der Route noch das globale `max_body_bytes` (in sedat dokumentiert).
5. Die neuen Grenzen sind bisher nur über Konfigurationstests geprüft; ein Test, der 504 nach Ablauf der Zeit und 403 durch den Netzfilter am echten Proxy auslöst, fehlt noch.

**Bis S-03 bis S-05 und S-07 fertig sind**, gilt für den Plan: je Dienst eine eigene sedat-Instanz (`sedat@…`); Ausfall eines Upstreams fängt der Bereitschaftsknoten ab (Kap. 40). Für den Admin-Pfad wird S-06 zusätzlich zu nftables verwendet.

## sedat 0.3: Ausbau zum n:m-Cluster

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

Zusammen rund **drei bis vier Wochen**. sedat pflegt PPC selbst; die Arbeit läuft im sedat-Repository parallel zu den Wochen 1 bis 7 (Vorlaufpunkt V-18).

**So sieht der Cluster aus:**

| Ebene | n:m-Beziehung | Umsetzung |
|---|---|---|
| Internet → sedat-Knoten | 1:m | DNS mit mehreren Adressen und kurzer TTL; je Standort eine gemeinsame Adresse über VRRP (keepalived). Ein Knoten, dessen `/ready` fehlschlägt, gibt die Adresse ab. |
| sedat-Knoten → Dienste | m:k | Upstream-Pools (S-03, S-04) |
| sedat-Knoten untereinander | m:m | Sperren und Zähler (S-07) |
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
