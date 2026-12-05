# 16 Betrieb

## Hosting

Drei VMs auf Proxmox VE in einem Rechenzentrum, zum Beispiel bei Malama GmbH (O-10):
- Edge-VM
- App-VM
- Daten-VM

Staging ist eine eigene Kopie mit anonymisierten Daten. KI-Laufzeit und zweite Sicherungskopie stehen im Büro. Der WORM-Speicher ist ein Objektspeicher mit Object Lock im Compliance-Modus, bevorzugt in der EU (O-09).

## Auslieferung

1. **Rust-Dienste** werden reproduzierbar gebaut, signiert (Ed25519 + ML-DSA-65) und als Binary mit systemd-Unit ausgeliefert, wie seda und M-Con.
2. **Ein Shell-Skript je Dienst** übernimmt die Schritte:
   - Signatur prüfen und kopieren
   - `--validate`
   - Neustart und Gesundheitsprüfung
   - bei Fehler Rückschalten auf die vorige Version
3. **Admin-App** als signiertes MSIX-Paket; Bau und Signatur per PowerShell.
4. **Zustell-PWA und Shop-Seiten** über `ppc-sitegen` und `ppc-pubd` als signierte Generation.
5. **Datenbankänderungen** nur über versionierte Migrationen (`sqlx migrate`) mit `ppc_migrate`, protokolliert als ADMIN_AKTION.
6. **Reihenfolge:** Auslieferung nach Produktion erst, wenn auf Staging die Testebenen 5 bis 7 grün sind ([tests/README.md](../tests/README.md)).

## Datensicherung

| System | Sicherung | Ziel |
|---|---|---|
| PostgreSQL | WAL-Archivierung laufend, Vollsicherung täglich, verschlüsselt, zwei Orte | Wiederherstellung auf jeden Zeitpunkt, Verlust höchstens Minuten |
| Redis | AOF für Warenkörbe | nur Sitzungen gehen verloren |
| WORM-Archiv | Object Lock + Replikation an einen zweiten Ort | kein Verlust |
| Seiten-Generationen | aus Git und PostgreSQL neu erzeugbar | – |
| Code, Konfiguration | Git, signierte Releases | jederzeit neu aufsetzbar |

Vierteljährlich wird die Wiederherstellung auf Staging getestet. Danach muss `ppc-verify` die Kette bis zum letzten Siegel bestätigen.

## Überwachung

Prometheus sammelt Messwerte von sedat, seda, Bridges, ppc-core, PostgreSQL und Redis. Alarme gehen über M-Con bei:
- Fehler von ppc-verify, fehlendem Tagessiegel
- fehlgeschlagenem Feed-Lauf, Preisvorschlägen älter als 24 Stunden
- seda-Budget über 90 %, abgelehnter Datei wegen falschem Hash
- Webhook ohne Zuordnung, offener Erstattung ab Tag 10 nach Rücktritt
- offenen Papierbelegen, Tickets über der Reaktionsfrist
- ablaufenden Zertifikaten, fehlgeschlagener Sicherung
- CRA-Meldefall (manuell ausgelöst)

## Betriebshandbuch (entsteht mit den Modulen)

- Anlauf und Herunterfahren
- Schlüsselwechsel
- Wiederherstellung
- Rückschalten einer Seiten-Generation
- Vorgehen bei Journal-Alarm
- CRA-Meldung
- Datenschutzvorfall (72-Stunden-Meldung nach DSGVO)
- Monatsabschluss
- Übergabe an KMB
