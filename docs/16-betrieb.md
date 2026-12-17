# 16 Betrieb

> **Verbindlich (seit 1.0.5):** Datenbank: synchroner Bereitschaftsknoten, WAL-Archiv in eigener Administrationsdomäne, manueller Wechsel nach [40](40-ausfallmodell-integritaet.md). Redis entfällt zum Start (entschieden O-80). Notfallhandbuch außerhalb des RZ und zweiter Notfallzugang ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 6).

## Rechenzentrum

Rechenzentrum, Netz und Sicherung sind Sache von PPC und gelten für den Plan als gegeben:
- Proxmox-Cluster mit Ceph, mehrfach abgesichert
- Starlink als Rückfallweg für das Management
- dreifache Sicherung, lokal und entfernt

Der Shop braucht darin:

| VM | Dienste | Richtwert |
|---|---|---|
| Edge | sedat, seda-seiten, seda-medien, ppc-pubd, ppc-edge, ppc-payhook, ppc-mcp, tannbru | 4 vCPU, **32 GB RAM** (Medien im Speicher, [03](03-webseiten-seda.md)), 100 GB |
| App | ppc-core, ppc-ledger, ppc-verify, Importe, Crawler, ppc-sitegen, ppc-docgen, ppc-bank, ppc-buerf, ppc-stats, M-Con | 4 vCPU, 16 GB RAM, 200 GB |
| Signatur | ppc-signer | 1 vCPU, 2 GB RAM |
| Daten (D1) | PostgreSQL Schreibknoten | 4 vCPU, 16 GB RAM, 200 GB |
| Daten (D2) | PostgreSQL synchroner Bereitschaftsknoten, anderer Proxmox-Cluster im anderen Raum (O-81) | wie D1 |
| Staging | Kopie mit anonymisierten Daten | kleiner |
| WORM | MinIO lokal und Kopie bei EU-Anbieter mit Object Lock Compliance für sieben Jahre (O-09) | wächst mit den Belegen |

## Auslieferung

1. **Rust-Dienste** werden reproduzierbar gebaut, über ppc-signer signiert und als Binary mit systemd-Unit ausgeliefert.
2. **Ein Shell-Skript je Dienst**: Signatur prüfen, kopieren, `--validate`, Neustart, Gesundheitsprüfung, bei Fehler Rückschalten.
3. **Admin-App** als signiertes MSIX-Paket.
4. **Shop-Seiten, Inhalte und Zustellseite** über ppc-sitegen und ppc-pubd als signierte Generation.
5. **Datenbankänderungen** nur über versionierte Migrationen (Ist-Stand `ppc-db`, O-12 entschieden nach [55](55-technik-phase-1.md)) mit `ppc_migrate`, protokolliert als ADMIN_AKTION.
6. **Reihenfolge:** Auslieferung nach Produktion erst, wenn auf Staging die Testebenen 5 bis 7 grün sind; Fehlerbehebungen nach den Regeln in [36](36-release-zyklus-rueckfall.md).
7. **Rückfall:** die letzten drei Versionen je Dienst bleiben auf der VM (`/opt/ppc/<dienst>/<version>/`, Verweis `current`); Migrationen nur „erweitern, dann aufräumen“ mit Rückwärtsskript; Proxmox-Snapshot vor jeder Migration und jedem Betriebssystem-Update ([36](36-release-zyklus-rueckfall.md)).
8. **Open Source:** Code, Dokumentation und Releases öffentlich (Apache-2.0 und CC0, O-44); Geheimnisse und Konfiguration der Produktion nie.

## Datensicherung (Anteil des Shops)

| System | Sicherung | Ziel |
|---|---|---|
| PostgreSQL | WAL-Archivierung laufend, Vollsicherung täglich, verschlüsselt | Wiederherstellung auf jeden Zeitpunkt |
| WORM-Archiv | Object Lock + Replikation | kein Verlust |
| ppc-signer | Schlüssel verschlüsselt offline an zwei Orten | Neuaufbau der VM ohne Schlüsselverlust |
| Seiten-Generationen | aus Git und PostgreSQL neu erzeugbar | – |

Zusätzlich holt ein getrennter Sicherungsrechner mit eigenen Zugangsdaten eine Kopie ab (Pull), die vom Hypervisor aus nicht gelöscht werden kann ([32](32-selbstangriff-sicherheit.md)). Code, Plan und Programme liegen zusätzlich im lokalen Spiegel ([30](30-lokale-sicherung.md)). Vierteljährlich wird die Wiederherstellung auf Staging getestet; danach muss `ppc-verify` die Kette bis zum letzten Siegel bestätigen.

## Überwachung

Aktive Proben, Rauchtest in der Produktion und die öffentliche Statusseite stehen in [33](33-ueberwachung-statusseite.md). Prometheus sammelt Messwerte von sedat, seda, ppc-edge, ppc-payhook, ppc-mcp, ppc-core und PostgreSQL. Alarme gehen über M-Con bei:
- Fehler von ppc-verify, fehlendem Tagessiegel, nicht veröffentlichtem Siegel
- gescheiterten Aufrufen von `journal.buchen()` (sofort)
- fehlgeschlagenem Feed- oder Crawler-Lauf, Preisvorschlägen älter als 24 Stunden
- seda-Speicher über 90 %, abgelehnter Datei wegen falschem Hash
- Webhook ohne Zuordnung, offener Erstattung ab Tag 10 nach Widerruf
- fehlgeschlagenem EBICS-Abruf, Rücklastschrift, Karten-Rückbuchung
- OSS-Schwelle bei 80 %
- ablaufenden Zertifikaten, fehlgeschlagener Sicherung
- CRA-Meldefall (manuell ausgelöst)

## Logs und Statistik

| Log | Inhalt | Aufbewahrung |
|---|---|---|
| Zugriffslog (sedat, ppc-edge, ppc-mcp) | Zeit, Pfad, Status, Größe, Referrer, User-Agent, **IP gekürzt** nach 24 Stunden | 7 Tage vollständig, danach nur Kennzahlen |
| Audit-Log (sedat-kern) | Sperren, Ablehnungen | 30 Tage |
| Anwendungslog | Fehler, Abläufe, keine Personendaten im Klartext | 30 Tage |

`ppc-stats` wertet die Zugriffslogs täglich aus: Besuche (geschätzt aus IP-Hash mit täglichem Salz), Seitenaufrufe, Einstiegsseiten, Suchbegriffe, Produktaufrufe, Abbrüche im Warenkorb (aus Ereignissen), Herkunft (Referrer, Preisportale). Ergebnisse nur als Summen in der Admin-App. Keine Cookies, keine Dritten ([21](21-marketing.md)).

## Kosten (laufend, ohne Rechenzentrum)

| Posten | Grundlage | Höhe |
|---|---|---|
| Stripe | Prozent je Kartenzahlung | 1,5 % + 0,25 € (EWR-Standardkarte) |
| SEPA-Lastschrift, EBICS | Bankkonditionen | laut Sparkasse (O-14) |
| Let's Encrypt | – | 0 € |
| Domain, DNS | – | gering |
| WORM-Objektspeicher | je GB und Monat | O-09 |
| Paketdienst | je Paket | O-15 |
| Verpackungslizenz | je kg | O-04 |
| Peppol-Zugangspunkt ecosio | je Rechnung oder pauschal, Angebot einholen | O-37 entschieden |
| Code-Signing (DigiCert oder GlobalSign, OV) für die Admin-App | je Jahr, Angebot einholen | O-41 entschieden |
| Rechtsprüfung der Texte | einmalig | V-09 |
| Externe VM für Statusseite und Proben | je Monat, gering | O-63 |
| Mac mini für iOS-Build und -Test | einmalig | O-57 |
| DYMO-Originaletiketten | je Rolle | O-34 |

## Betriebshandbuch (entsteht mit den Modulen)

Anlauf und Herunterfahren, Notbetrieb „Shop geschlossen“ und Nur-Lese-Betrieb, Wiederanlauf aus dem Nichts, Schlüsselwechsel (ppc-signer, EBICS, HMAC), Wiederherstellung, Rückschalten einer Seiten-Generation, Journal-Alarm, CRA-Meldung, Datenschutzvorfall (72 Stunden), Monatsabschluss, Übergabe an die Steuerberatung, OSS-Quartal, Inventur, Leistungssperre und Entsperrung.

Co-Autor: OpenAI Codex

## Dienstadressen für Staging und Betrieb

| Dienst | Adresse oder Referenz | Abnahme |
|---|---|---|
| sedat | öffentliche Shop-Hosts auf HTTPS 443 | einziger öffentlicher Eingang, aktive Version und Routen nach Kapitel 28 prüfen |
| seda Seiten und Medien | 127.0.0.1:9081 und :9082 | Beispiel aus Kapitel 03, nur lokal |
| seda Metriken | 127.0.0.1:9181 für Seiten | separaten Medien-Metrikport konfigurieren, keine Doppelbelegung |
| ppc-admin | 127.0.0.1:8095 | HTTP im aktuellen Aufbau, TLS davor gemäß A-ADM-06 vor Stufe 0 |
| cradipa-edge | 127.0.0.1:8787 als Beispiel | tatsächliche Basisadresse intern konfigurieren und gegen SD-04 bis SD-09 prüfen |
| ppc-signer | 10.10.0.20:8443 laut Dienstvorlage | interne Beispieladresse, Transport und Erreichbarkeit getrennt prüfen |
| ppc-payhook | pay.ppcshop.online über sedat | internes Ziel vor Phase 2 festlegen, Schreibstopp nach Kapitel 40 |
| M-Con, KMBHelp, ecosio, TSA und WORM | Basisadresse pro Umgebung aus dem jeweiligen Vertrag | IF-11/13/05/30/16, Zuordnung und Rückkanäle vor Aktivierung testen |

Keine geheimen Zugangsdaten ins Verzeichnis. Ein Port allein belegt weder TLS noch eine aktive Bereitstellung.
