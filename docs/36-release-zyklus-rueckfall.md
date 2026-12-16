# 36 Release-Zyklus, Fehlerklassen und Rückfall auf die Vorversion

> **Verbindlich (seit 1.0.5):** Die Mindestprüfung richtet sich nach dem **berührten Bereich**, nicht nach der Versionsnummer; auch Sofort-Fixes an Preis, Zahlung, Anmeldung, Journal, Schema oder Kryptografie brauchen mehr als Einheitentests. Rückfalltest nach Risiko. Nach einem Software-Rückfall wird **nie** eine ältere Datenbanksicherung eingespielt. Unbekannte Ereignisse darf eine ältere Version nur überspringen, wenn sie als `nur_information` markiert sind. Zu jeder Version werden Konfiguration und Schema-Version aufbewahrt ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 6 und 7; [40](40-ausfallmodell-integritaet.md)).

**Vorgabe (7.12.2026):** Fehler, die den Betrieb verhindern oder behindern, werden unverzüglich behoben. Unwichtige Fehler (Tippfehler und dergleichen) und Erweiterungen kommen höchstens einmal im Monat. Wünsche und Änderungen nach Bedarf, voraussichtlich selten. Eine Fehlerbehebung muss nur die Einheiten-Basistests bestehen, ohne Gesamttest; erst wenn dabei Probleme auftreten, die auf andere Teile hinweisen, folgt ein Gesamttest. Bei jedem Systemupdate muss ein Rückfall auf die vorherige Version möglich sein. Das wird bei jedem Major-Upgrade und auf Wunsch des Entwicklers einmal getestet.

Diese Regeln ersetzen für die Auslieferung die bisherigen Regeln „Gesamttest vor jedem Rollout“ und „Rauchtest nach jeder Änderung als Sperre“ ([26](26-gesamttest.md), [31](31-schnittstellentests-risiko.md)). Der Rauchtest läuft weiter automatisch, ist aber bei Fehlerbehebungen keine Sperre mehr (siehe unten).

## Fehlerklassen und Takt

| Klasse | Beispiele | Takt | Versionsnummer | Pflichttests vor der Auslieferung |
|---|---|---|---|---|
| **K1 Betrieb verhindert** | Kasse geht nicht, Zahlung wird nicht verbucht, Journal stockt, Seiten nicht erreichbar, Sicherheitslücke | **sofort**, auch nachts und am Wochenende | Patch + 1 (z. B. 1.4.2 → 1.4.3) | Einheiten-Basistests des geänderten Crates |
| **K2 Betrieb behindert** | eine Zahlart fällt aus, falsche Lieferprognose, Admin-Funktion fehlerhaft, Mail fehlt | **unverzüglich**, spätestens am nächsten Werktag | Patch + 1 | Einheiten-Basistests des geänderten Crates |
| **K3 unwichtig** | Tippfehler, Darstellung, Formulierung, kleine Unschönheit | gesammelt im **Monats-Release** | Minor + 1 (z. B. 1.4.3 → 1.5.0) | Monats-Release-Prüfung (siehe unten) |
| **E Erweiterung** | neue Funktion, neues Feld, neuer Bericht | gesammelt im **Monats-Release**, höchstens einmal im Monat | Minor + 1 | Monats-Release-Prüfung |
| **W Wunsch, Änderung** | geänderte Regel, neue Zahlart, neues Plugin, Umbau | **nach Bedarf**, voraussichtlich selten | Minor + 1, bei Bruch der Schnittstellen oder des Datenmodells **Major + 1** | Gesamttest; bei Major zusätzlich Rückfalltest |

Wer die Klasse festlegt: Wolfgang Preier bzw. der Entwickler beim Anlegen des Tickets; im Zweifel die höhere Klasse. Eine Sicherheitslücke ist immer K1 und löst zusätzlich den CRA-Ablauf aus ([14](14-sicherheit-pqc.md), [29](29-transparenz-cra.md)).

Der Monats-Release hat einen festen Termin: **erster Dienstag im Monat, 20:00 Uhr** (entschieden 8.12.2026, O-77). Fällt nichts an, entfällt er. Ein K1/K2-Fix zwischendurch geht immer auch in den nächsten Monats-Release ein.

## Tests je Klasse

| Prüfung | K1, K2 (Fehlerbehebung) | K3, E (Monats-Release) | W (Wunsch, Umbau) | Major |
|---|---|---|---|---|
| Einheiten-Basistests des geänderten Crates (`cargo test -p …`) | **Pflicht** | Pflicht | Pflicht | Pflicht |
| alle Einheiten- und Eigenschaftstests des Workspace | wenn der Fix ein gemeinsames Crate berührt (z. B. `ppc-model`, `sedat-kern`) | Pflicht | Pflicht | Pflicht |
| Rauchtest aller Funktionen ([31](31-schnittstellentests-risiko.md)) | läuft **nach** der Auslieferung automatisch als Probe; keine Sperre | Pflicht vor der Auslieferung | Pflicht | Pflicht |
| Gesamttest mit virtuellen Systemen ([26](26-gesamttest.md)) | **nur**, wenn die Basistests oder der Rauchtest auf andere Teile hinweisen | Pflicht | Pflicht | Pflicht |
| Rückfalltest (Downgrade, siehe unten) | nein | nein | auf Wunsch des Entwicklers | **Pflicht** |
| Selbstangriff `ppc-angriff` | nein | einmal im Quartal im Monats-Release | Pflicht | Pflicht |

„Hinweis auf andere Teile“ heißt: ein Test außerhalb des geänderten Crates schlägt fehl, eine Migration ist nötig, eine Schnittstelle (API, MCP, Journal-Ereignis, Plugin-Protokoll) ändert sich, oder der Rauchtest nach der Auslieferung meldet Rot. Dann wird der Fix sofort zurückgenommen (Rückfall) und erst nach einem Gesamttest erneut ausgeliefert.

## Rückfall auf die Vorversion

Bei jedem Systemupdate muss das Zurückgehen auf die vorherige Version möglich sein. Das betrifft Programme, Konfiguration, Datenbank und Seiten.

| Teil | Wie der Rückfall möglich bleibt |
|---|---|
| **Programme** | Jede Version liegt signiert unter `/opt/ppc/<dienst>/<version>/`; aktiv ist ein Verweis `current`. Die **letzten drei Versionen** bleiben auf jeder VM. Rückfall = Verweis umstellen + Neustart (unter einer Minute je Dienst). |
| **Konfiguration** | versioniert im Repository, je Version eine eigene Datei; `--validate` vor dem Umschalten |
| **Datenbank** | Regel **„erweitern, dann aufräumen“** (expand/contract): eine Version darf nur **hinzufügen** (neue Tabellen, Spalten mit Vorgabewert, neue Indizes). Entfernen, Umbenennen oder Bedeutungsänderung erst in einer **späteren** Version, wenn die vorherige Version das alte Feld nicht mehr braucht. Damit läuft die Vorversion mit dem neuen Schema weiter. Jede Migration hat zusätzlich ein geprüftes **Rückwärtsskript**. |
| **Vor jeder Migration** | Proxmox-Snapshot der Datenbank-VM und `pg_dump` des betroffenen Schemas; das WAL-Archiv läuft ohnehin ([27](27-skalierung-nm.md)) |
| **Journal** | Originalbytes unverändert erhalten. Nach Rückfall nur explizit als `nur_information` markierte unbekannte Typen überspringen. Bei unbekannter fachlicher Wirkung Start verweigern und kompatible Ausgleichsversion verwenden ([40](40-ausfallmodell-integritaet.md)). Keine destruktive Rückwärtsmigration im laufenden Betrieb. |
| **Seiten** | ppc-sitegen erzeugt Generationen; seda kann auf die vorige Generation zurückschalten (bereits vorgesehen, [03](03-webseiten-seda.md)) |
| **Plugins** (Zahlung u. a.) | eigene Versionsnummer; das Plugin-Protokoll ist versioniert, die Zahlungs-API spricht immer die aktuelle und die vorige Protokollversion ([08](08-zahlung.md)) |
| **Admin-App** | MSIX/ClickOnce mit der Vorversion als Rückfall; die Admin-API bleibt eine Version abwärtskompatibel |
| **Betriebssystem-Updates** | Proxmox-Snapshot je VM vor dem Update; Rückfall = Snapshot zurückspielen (nicht für die Datenbank-VM bei laufendem Betrieb, dort nur Programmteile) |

**Grenze:** Daten, die nach dem Update entstanden sind, bleiben nach einem Rückfall erhalten (kein Zurückspielen der Datenbank), weil Rechnungsnummern, Zahlungen und Journal nicht verloren gehen dürfen. Das Zurückspielen eines Datenbank-Snapshots ist nur der letzte Ausweg im Notfallplan ([32](32-selbstangriff-sicherheit.md)) und erfordert danach den Abgleich mit Journal und Bank.

## Rückfalltest

| Wann | Was |
|---|---|
| bei jedem **Major-Upgrade** (Pflicht) und **auf Wunsch des Entwicklers** | im Gesamttest-Aufbau (Repository ShopTest): Vorversion installieren, Testdaten erzeugen, auf die neue Version aktualisieren, Testläufe, dann **zurück auf die Vorversion**, Rauchtest, `ppc-verify` auf Journal und Postausgang, Abgleich der Beleg-Nummernkreise |
| Ergebnis | Protokoll in ShopTest und auf der Transparenzseite („Update-Aufzeichnung“, [29](29-transparenz-cra.md)) |
| Abnahme | Vorversion läuft fehlerfrei mit den neuen Daten weiter; keine Lücke in Journal und Nummernkreisen; Szenarien REL-01 bis REL-06 grün |

## Ablauf einer Fehlerbehebung (K1/K2)

1. Ticket mit Klasse, Fehlerbild, betroffenem Dienst.
2. Fix im eigenen Zweig, Einheiten-Basistests grün, Release signiert (Patch + 1, CHANGELOG-Eintrag mit Wer/Was/Wann).
3. Auslieferung auf die Produktion mit dem Skript je Dienst ([16](16-betrieb.md)); die Vorversion bleibt liegen.
4. Rauchtest läuft automatisch; aktive Proben und Statusseite zeigen das Ergebnis ([33](33-ueberwachung-statusseite.md)).
5. Rot oder Hinweis auf andere Teile → sofortiger Rückfall, dann Gesamttest, dann erneute Auslieferung.
6. Eintrag in der Update-Aufzeichnung der Transparenzseite.

## Versionsnummern des Shops

Die Software (PPCShop) zählt eigene Versionen nach **Major.Minor.Patch**, getrennt von der Fassung dieses Plans. Major = Bruch von Schnittstellen oder Datenmodell, Minor = Monats-Release oder Wunsch, Patch = Fehlerbehebung K1/K2.

## Szenarien

REL-01 bis REL-06 in [tests/szenarien.md](../tests/szenarien.md).

Co-Autor: OpenAI Codex
