# 27 Skalierung: 1 bis m Eingänge mit 1 bis n Datenspeichern und Diensten

> **Korrektur 1.0.5:** Wo dieses Kapitel Redis nennt, gilt: zum Start ohne Redis (O-80), Sitzungen, Warenkörbe, Limits und Tokens in PostgreSQL bzw. in sedat. Idempotenz dauerhaft in PostgreSQL. Ausfallmodell in [40](40-ausfallmodell-integritaet.md).

**Vorgabe (6.12.2026):** Der Shop muss möglichst mehrprozessor- und mehrrechnerfähig sein: **1 bis m Frontends** arbeiten mit **1 bis n Datenspeichern und sonstigen Diensten** zusammen. Dieses Kapitel beschreibt die Architektur für diese n:m-Beziehungen und wie die Teile miteinander sprechen.

## Ziel und Grenzen

| Ziel | Bedeutung |
|---|---|
| Waagrecht erweiterbar | mehr Last durch **weitere Knoten**, nicht durch einen größeren Server |
| Ausfallsicher | ein Eingangs- oder Dienstknoten fällt aus, die anderen übernehmen ohne Datenverlust; die Datenbank gilt als immer verfügbar (O-58) |
| Einfach im Kleinen | Zum Start läuft alles auf je **einem** Knoten (m = 1, n = 1). Dieselben Programme laufen ohne Umbau auf mehreren Knoten. |
| Ohne neue Fremdsysteme | kein Kafka, kein Kubernetes, kein Konsens-Cluster. Koordination über **PostgreSQL** und **Redis**, die ohnehin da sind. |

Das Mengengerüst (bis 100 Bestellungen pro Tag) braucht anfangs keine Skalierung. Die Regeln unten gelten trotzdem **ab Woche 1**, weil ein späterer Umbau teuer wäre.

## Schichten

| Schicht | Knoten | Programme | Zustand |
|---|---|---|---|
| **Eingang (Frontends)** | 1 bis m Edge-Knoten | sedat, zwei seda-Instanzen, ppc-edge, ppc-payhook, ppc-mcp, tannbru | **zustandslos**: Sitzungen, Warenkörbe, Limits und QR-Daten liegen in Redis |
| **Dienste** | 1 bis k App-Knoten | ppc-core, Admin-API, ppc-admin-mcp, ppc-docgen, ppc-sitegen, ppc-feed-*, ppc-crawl, ppc-stats | **zustandslos**; Arbeit kommt aus Warteschlangen in PostgreSQL |
| **Einzeldienste** | laufen auf mehreren Knoten, arbeiten aber immer nur auf **einem** | ppc-ledger, ppc-bank, ppc-buerf, Abrechnungs- und Mahnlauf, ppc-pubd-Koordinator | Leiter wird über eine PostgreSQL-Sperre bestimmt (siehe unten) |
| **Signierdienst** | 1 (plus kalte Reserve) | ppc-signer | Schlüssel; getrennte VM |
| **Daten** | 1 bis n Datenspeicher | PostgreSQL (ein Schreibknoten, 0 bis n−1 Leseknoten), Redis (mit Replikat), WORM-Speicher | einzige Wahrheit |

## Die n:m-Beziehungen und wie sie sprechen

| Von → zu | Beziehung | Weg | Wie die Auswahl geschieht |
|---|---|---|---|
| Internet → Edge | 1:m | DNS mit mehreren Adressen je Name, kurze TTL; optional eine gemeinsame Adresse über VRRP (keepalived) je Standort; mit sedat 0.3 tauschen die Knoten Sperren und Zähler aus ([28](28-eingang-sedat-cluster.md)) | Ein Knoten mit Fehler wird aus dem DNS bzw. der VRRP-Gruppe genommen (Gesundheitsprüfung) |
| sedat → seda | 1:1 je Knoten | lokal | jeder Edge-Knoten hat seine eigenen seda-Instanzen |
| Edge → Dienste | m:k | HTTP/2 über TLS 1.3 (X25519MLKEM768), jede Anfrage HMAC-signiert, mit **Idempotenz-Schlüssel** | **clientseitige Lastverteilung** in `sedat-kern`: Liste der Dienstknoten aus der Konfiguration, Gesundheitsprüfung, Round Robin, Wiederholung bei Fehler auf einem anderen Knoten |
| Dienste → PostgreSQL | k:n | TLS (PQC), `scram-sha-256` | **Schreiben** immer auf den Schreibknoten (über einen festen Namen, der bei Umschaltung neu zeigt); **Lesen** für Katalog, Suche und Auswertungen auf Leseknoten; was der Kunde gerade geschrieben hat, liest er vom Schreibknoten |
| Dienste → Redis | k:1 bzw. k:n | TLS | ein Haupt-Redis mit Replikat; ab Bedarf Redis Cluster nach Schlüssel verteilt |
| Dienste → Einzeldienste | k:1 | **Warteschlange in PostgreSQL** (Postausgang, Aufträge), Benachrichtigung über `LISTEN/NOTIFY` | Wer die Leiter-Sperre hält, arbeitet; die anderen warten |
| ppc-pubd → Edge | 1:m | jede neue Seiten-Generation geht an **alle** Edge-Knoten | zweistufig: erst an alle verteilen und prüfen, dann überall umschalten; ein Knoten ohne neue Generation wird aus dem DNS genommen, bis er gleichzieht |
| Apps, Admin → Dienste | viele:k | wie Edge → Dienste | wie oben |

## Bausteine

### 1. Zustandslose Prozesse

Kein Prozess hält etwas, das ein anderer Knoten braucht. Sitzung, Warenkorb, Rate-Limit-Zähler, QR- und Alarmdaten liegen in Redis, alles Geschäftliche in PostgreSQL. Dadurch kann jede Anfrage auf jedem Knoten landen.

### 2. Idempotenz überall

Jede schreibende Anfrage trägt einen Idempotenz-Schlüssel. Wiederholt ein Knoten eine Anfrage bei einem anderen, weil der erste nicht geantwortet hat, entsteht trotzdem nur eine Bestellung, eine Zahlung, eine Übergabe. Das gilt auch für Webhooks der Zahlungsanbieter.

### 3. Arbeit über Warteschlangen in PostgreSQL

Aufträge (Beleg erzeugen, Mail senden, Seiten bauen, Feed einlesen) stehen in einer Tabelle. Jeder Dienstknoten holt sich Arbeit mit `SELECT … FOR UPDATE SKIP LOCKED`. So arbeiten beliebig viele Knoten parallel, ohne dass ein Auftrag doppelt erledigt wird. `LISTEN/NOTIFY` weckt die Knoten sofort, ein Abruf alle paar Sekunden ist die Rückfallebene.

### 4. Einzeldienste mit Leiterwahl

Manche Aufgaben dürfen nur einmal gleichzeitig laufen: das Journal (fortlaufende Nummer und Hash-Kette), Bankaufträge, der Monatsexport, die Abrechnungsläufe. Sie laufen auf mehreren Knoten, aber nur der Knoten mit der **PostgreSQL-Advisory-Sperre** (`pg_try_advisory_lock`) arbeitet. Fällt er aus, endet seine Sitzung, die Sperre wird frei, ein anderer übernimmt binnen Sekunden. Für das Journal heißt das: **ein logischer Schreiber**, die Kette bleibt lückenlos, aber kein einzelner Rechner ist unersetzlich.

### 5. Mehrere Datenspeicher

| Stufe | n Datenspeicher | Wann |
|---|---|---|
| 1 | ein PostgreSQL | Start |
| 2 | Schreibknoten plus Replikat **nur zum Lesen bzw. für Wartung**, nicht für die Ausfallsicherheit (O-58) | bei Bedarf |
| 3 | zusätzlich **Leseknoten** für Katalog, Suche, Auswertungen, Crawler | wenn Lesen den Schreibknoten bremst |
| 4 | **Aufteilung nach Fachbereich** in eigene Datenbanken: Shop und Journal, Marktpreise und Crawler, Statistik | wenn ein Bereich viel Last erzeugt; die Schemas sind dafür schon getrennt ([05](05-daten-postgresql-redis.md)) |

**Korrektur 1.0.5:** Die Annahme „PostgreSQL fällt nicht aus“ entfällt. Es gilt das Ausfallmodell aus [40](40-ausfallmodell-integritaet.md): synchroner Bereitschaftsknoten in einer anderen Fehlerdomäne, definierter Schreibstopp, getesteter manueller Wechsel mit Abschottung des alten Schreibknotens und Generationsnummer, damit nie zwei Knoten schreiben. Bisheriger Text: ~~PostgreSQL fällt nicht aus. Der Plan nimmt an, dass Hardware und VM-Software darunter immer korrekt laufen und alle Updates installiert sind. Deshalb **kein automatisches Umschalten** (kein `pg_auto_failover`). Gegen Datenverlust durch Angriff oder Bedienfehler bleiben laufende WAL-Archivierung, tägliche Vollsicherung und Wiederherstellung auf jeden Zeitpunkt ([16](16-betrieb.md), [32](32-selbstangriff-sicherheit.md)).~~

### 6. Dienstverzeichnis ohne Zusatzsystem

Jeder Knoten hat eine Konfigurationsdatei mit den Adressen aller Dienstknoten (Namen unter der eigenen Domain mit Let's-Encrypt-Zertifikat). Änderungen verteilt das Betriebsskript. Die Gesundheit prüft `sedat-kern` selbst (`/health` je Dienst). Ein eigenes Verzeichnis wie Consul ist bei dieser Größe nicht nötig.

### 7. Zeit und Reihenfolge

Reihenfolge kommt nie aus der Uhr eines Knotens, sondern aus der Datenbank (Sequenzen, Journalnummer). Alle Knoten synchronisieren die Zeit mit NTS.

## Was bewusst auf einem Knoten bleibt

| Teil | Grund |
|---|---|
| ppc-signer | Schlüssel sollen nur an einem Ort sein; Reserve-VM kalt, Schlüssel verschlüsselt |
| Journal-Schreiber | Hash-Kette braucht eine Reihenfolge; mehrere Knoten stehen bereit, einer schreibt |
| Bank (EBICS) | ein Bankzugang, Aufträge in fester Reihenfolge |

## Umsetzung im Zeitplan

| Woche | Inhalt |
|---|---|
| 1 | Regeln festschreiben: zustandslos, Idempotenz, Warteschlangen-Tabelle, Leiterwahl, Dienstverzeichnis in `sedat-kern` |
| 2 | ppc-ledger mit Leiterwahl; Test: Leiter fällt aus, zweiter übernimmt, Kette lückenlos |
| 7 | ppc-pubd verteilt an mehrere Edge-Knoten |
| 16 | Lasttest mit **zwei** Edge-Knoten (sedat-Cluster, [28](28-eingang-sedat-cluster.md)), **zwei** App-Knoten und einem Schreibknoten; Ausfall je eines Edge- bzw. App-Knotens während des Tests |

Szenarien: SKA-01 bis SKA-06 in [tests/szenarien.md](../tests/szenarien.md).

![Skalierung n:m](../diagramme/10_skalierung.png)
