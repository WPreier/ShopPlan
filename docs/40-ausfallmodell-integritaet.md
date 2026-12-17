# 40 Ausfallmodell, Idempotenz und Journal-Vertrag

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (A-29 und Grundregeln G-01 bis G-10).

Neu in 1.0.5 (Prüfung RV-002, RV-003, RV-004, RV-013 bis RV-017). Dieses Kapitel ersetzt die Aussagen „PostgreSQL fällt nicht aus“ (O-58, Kap. 27) und „kein Datenverlust“ (Kap. 00, 32) durch ein **geprüftes Ausfallmodell**. Wo andere Kapitel etwas anderes sagen, gilt dieses Kapitel.

## Was welche Maßnahme wirklich leistet

| Maßnahme | Tatsächliche Wirkung | Was sie **nicht** leistet |
|---|---|---|
| Rechte und Trigger in PostgreSQL | verhindert gewöhnliche Änderungen am Journal | schützt nicht gegen einen Superuser, der Trigger entfernt |
| Hash-Kette | macht Änderungen, Lücken und Umordnung **erkennbar** | rettet keine Daten |
| Signierdienst `ppc-signer` | weist nach, wer einen Stand gesiegelt hat | schützt nichts, was noch nicht gesiegelt ist |
| Öffentliches Siegel (täglich) | externer Vergleichspunkt für den gesiegelten Stand | Ereignisse nach dem letzten Siegel sind damit **weder gerettet noch extern nachgewiesen** |
| WORM-Speicher | schützt bereits archivierte Objekte vor Löschung und Änderung | schützt nichts, was noch nicht archiviert ist |
| WAL-Archiv | Wiederherstellung bis zum letzten archivierten WAL-Segment | Daten im noch nicht archivierten Segment fehlen |
| Synchrone Replikation | eine bestätigte Transaktion liegt in zwei Fehlerdomänen | schützt nicht vor logischen Fehlern, Migrationen oder Bedienfehlern: die werden mit repliziert |
| Proxmox/Ceph-Redundanz | übersteht Ausfall eines Hosts oder Datenträgers | schützt nicht vor PostgreSQL-Fehlern, Korruption, voller Platte, falscher Administration |

## Fehlerdomänen

| Domäne | Inhalt |
|---|---|
| D1 | Datenbank-VM `db1` (Schreibknoten) auf Proxmox-Host A |
| D2 | Bereitschaftsknoten `db2` auf **einem anderen Proxmox-Host** und auf **anderem Speicher** (lokale NVMe oder eigener Ceph-Pool mit anderer Fehlerdomäne) |
| D3 | WAL- und Sicherungsarchiv (`pgBackRest`-Repository) **außerhalb des Rechenzentrums**, mit Objektsperre, in einer **eigenen Administrationsdomäne** (eigene Zugangsdaten, nicht mit dem RZ-Admin-Konto löschbar) |
| D4 | WORM-Speicher für Belege, Siegel und Löschregister |

**Entschieden 8.12.2026 (O-81):** D2 steht auf einem **anderen Proxmox-Cluster in einem anderen Raum**, verbunden über eine **doppelte, ausfallsichere 100-Gbit/s-LWL-Leitung**; die synchrone Replikation kostet damit kaum Antwortzeit. D3 liegt in einer **Administrationsdomäne außerhalb**. D4 folgt der Entscheidung vom 17.12.2026 unten.

## Ausfallmodell

| Fall | Beispiel | RPO (Datenverlust höchstens) | RTO (Wiederanlauf) | Mechanismus | Prüfung |
|---|---|---|---|---|---|
| F1 Prozess oder VM | Absturz, Neustart | 0 | Minuten | fsync, `synchronous_commit=on` | monatlich VM hart abschalten |
| F2 Schreibknoten verloren | Host- oder Plattenausfall D1 | **0 für bestätigte Transaktionen** | ≤ 1 h (manuell) | synchrone Replikation auf D2, manueller Wechsel | vierteljährlich Wechselübung |
| F3 ganzes RZ verloren | Brand, Strom, Netz | ≤ 1 min (`archive_timeout = 60 s`) | ≤ 24 h | Neuaufbau aus D3, danach **Abgleich** mit Stripe, Bank, Mail-Ausgang | halbjährlich Wiederaufbau auf fremder Hardware |
| F4 logischer Fehler | fehlerhafte Migration, Programmfehler, Bedienfehler, Korruption | 0 (nichts wird verworfen) | Stunden | **Wiederherstellung auf Zeitpunkt in eine getrennte Instanz**, Vergleich, Korrektur **vorwärts** durch STORNO/KORREKTUR-Ereignisse | jede Migration mit Echtdatenkopie |
| F5 Angreifer mit Admin-Rechten im RZ | Ransomware, Löschung | ≤ 1 min | ≤ 24 h | D3 in eigener Administrationsdomäne, WORM, Siegel | jährlicher Übungsangriff (Kap. 32) |
| F6 Ressourcen erschöpft | Platte voll, Verbindungen erschöpft | 0 | Minuten | Schreibstopp vor dem Ende (Platte > 85 %) | Probe in `ppc-probe` |

**Bestätigungsregel:** Eine Bestellbestätigung, ein Zahlungseingang, eine Rechnung oder eine Erstattung wird dem Kunden erst angezeigt oder gemailt, **nachdem** die Transaktion auf D1 und D2 dauerhaft gespeichert ist (`synchronous_standby_names = 'db2'`, `synchronous_commit = on`). Ist D2 länger als 60 Sekunden nicht erreichbar, geht der Shop in den **Schreibstopp** (Nur-Lese-Betrieb, Kap. 32). Wolfgang kann bewusst auf „Einzelbetrieb“ schalten; das wird als ADMIN_AKTION mit Grund ins Journal geschrieben, und die Statusseite zeigt Orange.

**Kein Zurückspielen nach Software-Rückfall:** Ein Rückfall auf eine ältere Programmversion (Kap. 36) spielt **nie** eine ältere Datenbanksicherung ein. Zwischenzeitliche Bestellungen, Zahlungen und Belege blieben sonst verloren. Nur bei F3 oder F5 wird aus Sicherungen aufgebaut, und dann folgt immer der Abgleich.

## Schreibstopp und Wechsel des Schreibknotens

**Wann der Shop nicht mehr schreibt (Schreibstopp):**
1. D2 länger als 60 s nicht synchron (siehe oben).
2. `ppc-verify` meldet einen Integritätsfehler (Kette, Siegel, Sicht) – **automatische Sperre weiterer Bestellungen**.
3. Platte über 85 %, Journal-Antrag dauerhaft abgelehnt, Uhrzeit weicht über 2 s ab.
4. Auf Knopfdruck in der Admin-App.

Im Schreibstopp bleiben nur sichere Lesewege aktiv. Kasse, Zahlung und Admin-Änderungen sind gesperrt. Kann ppc-payhook einen Eingang nicht dauerhaft sichern, antwortet der Dienst mit **HTTP 503**. Kein Erfolg aus RAM. Erst nach gültiger Prüfung und dauerhaft bestätigtem Eingang mit Ereignis-ID folgt 2xx. Nach Wiederanlauf [Stripe-Wiederholungen](https://docs.stripe.com/webhooks) deduplizieren und das Ausfallfenster über die Anbieter-API abgleichen. Fehlende oder unklare Vorgänge sperren die betroffene Auslieferung bis zur Klärung. Test AUS-08.

**Manueller Wechsel auf D2 (Ablauf, Ziel ≤ 1 h):**
1. Schreibstopp setzen.
2. **Abschotten (Fencing) des alten Schreibknotens:** VM `db1` über die Proxmox-API hart stoppen **und** ihre Firewall-Regel für Port 5432 entfernen. Erst wenn beides bestätigt ist, geht es weiter.
3. `db2` befördern (`pg_ctl promote`); es entsteht eine neue Zeitlinie.
4. **Generationsnummer** erhöhen: Jeder Dienst kennt in seiner Konfiguration die erwartete Zeitlinie und Generationsnummer des Schreibknotens. `ppc-core` schreibt nur, wenn `pg_is_in_recovery() = false` **und** die Generationsnummer in der Tabelle `betrieb.schreibknoten` mit seiner Konfiguration übereinstimmt. Ein wieder auftauchender alter Knoten hat die alte Nummer: Kein Dienst schreibt dorthin. **Zwei gleichzeitige Schreibknoten sind damit ausgeschlossen.**
5. `ppc-verify` prüft Kette und Sichten; Abgleich mit Stripe und Bank für die letzten 24 h.
6. Schreibstopp aufheben, Ereignis SCHREIBKNOTEN_GEWECHSELT ins Journal.
7. Den alten Knoten nie wieder als Schreibknoten starten: neu aufsetzen (`pg_rewind` oder neue Grundsicherung) und als Bereitschaftsknoten einhängen.

Automatischer Wechsel (z. B. Patroni) ist bei dieser Größe nicht nötig; er kann später kommen, wenn Messungen es verlangen.

## Wiederherstellung (immer gleicher Ablauf)

1. Wiederherstellen in eine **neue** Instanz, nie über die laufende.
2. `ppc-verify` über Kette, Siegel und WORM-Belege.
3. **Löschregister nachspielen** (Kap. 39, Regel 6).
4. **Abgleich mit der Außenwelt:** Stripe-Ereignisse, Bankauszüge (camt.053/054), pain.002-Rückmeldungen, M-Con-Ausgang der letzten Tage; fehlende Vorgänge als Ereignisse nachtragen, nie doppelt.
5. Erst danach Schreibknoten freigeben.

## Idempotenz: dauerhaft in PostgreSQL

Redis gibt es zum Start nicht (O-80 entschieden); Idempotenz lag früher als 24-h-Schlüssel in Redis. Eindeutigkeit steht **dauerhaft** in PostgreSQL, als Teil der Klasse-A-Daten:

| Vorgang | Eindeutigkeit (UNIQUE) |
|---|---|
| Bestellung | `idempotenz_schluessel` (vom Client erzeugt, 128 Bit) |
| Zahlung | (`anbieter`, `anbieter_referenz`) und eigene `zahlung_id` |
| Webhook | (`anbieter`, `ereignis_id`) – auch Jahre später erkannt |
| Rechnung, Gutschrift | Belegnummer je Nummernkreis |
| Erstattung | `erstattung_id`; zusätzlich (`zahlung_id`, `anlass_ref`) |
| Bankauftrag | `MsgId` und `EndToEndId` je pain.001/pain.008 |
| Journal-Antrag | Antrags-UUID |
| Mail mit Rechtswirkung | `mail_id` je Anlass |

**Externe Nebenwirkungen** (Zahlung, Erstattung, Bankauftrag, Mail) folgen immer demselben Muster:
1. Absicht speichern (`beabsichtigt`, mit eigenem Schlüssel), Transaktion abschließen.
2. Aufruf beim Partner mit diesem Schlüssel (Stripe `Idempotency-Key`, EBICS `MsgId`/`EndToEndId`, M-Con `mail_id`).
3. Ergebnis speichern (`bestätigt` oder `abgelehnt`).
4. Stürzt der Prozess zwischen 1 und 3 ab, steht der Vorgang auf **`unklar`**. Ein Abgleichlauf fragt den Partner (Stripe-Objekt per Metadaten, pain.002/camt, M-Con-Status) und setzt den echten Zustand. **Ein unklarer Vorgang wird nie blind wiederholt.** Bleibt er 24 h unklar, entsteht eine Aufgabe in der Admin-App.

`SELECT … FOR UPDATE SKIP LOCKED` verteilt nur Arbeit; es garantiert keine einmalige Wirkung nach außen. Diese kommt ausschließlich aus dem Muster oben.

## Journal-Schreibweg

**Entschieden 7.12.2026 (O-79):** Eine eng begrenzte, geschützte PostgreSQL-Funktion `journal.buchen(antrag)` schreibt das Ereignis **in derselben Transaktion** wie den Geschäftsvorgang. Eigentümer ist `ppc_ledger` (`SECURITY DEFINER`), `ppc_core` hat nur `EXECUTE`. Keine Zwischenzustände; scheitert das Journal, scheitert der Vorgang. `ppc-ledger` siegelt, archiviert und bildet Merkle-Bäume, schreibt aber keine Ereignisse. Die Outbox (E-01 A) entfällt. Einzelheiten in [06](06-journal.md).

## Hash-Vertrag (Ereignis-Version 1)

Der Hash eines Ereignisses ist SHA-256 über genau diese Bytes, in dieser Reihenfolge:

```
"PPC-JOURNAL" 0x00 0x01            Domänentrenner und Vertragsversion
u64 big-endian   seq
16 Bytes         event_id (UUID, binär)
32 Bytes         prev_hash (bei seq 1: 32 × 0x00)
u16 BE + UTF-8   typ (z. B. "VERKAUF")
u16 BE           schema_version des Typs
i64 BE           zeitpunkt in Mikrosekunden seit 1970-01-01 UTC
u16 BE + UTF-8   geschaefts_ref (Belegnummer oder Vorgangsnummer, leer erlaubt)
u32 BE + Bytes   payload_kanon (JSON nach RFC 8785, UTF-8)
```

Die Hash-Rahmung v1 bleibt unverändert. Bestehende Beleg-Nutzdaten und neue Schemaversionen getrennt behandeln, siehe [55](55-technik-phase-1.md). Regeln für den Inhalt: Beträge als ganze Cent in Zeichenketten (`"12990"`), Mengen als Zeichenketten, keine Gleitkommazahlen, Zeitpunkte als RFC-3339-Zeichenketten in UTC, keine Klartext-Personendaten (Kap. 39). Eine Testdatei `journal/vektoren-v1.json` mit 20 Ereignissen und erwarteten Hashes gehört ins Repository; ppc-core, ppc-ledger, ppc-verify und das Prüfprogramm für Kunden müssen sie alle bestehen.

**Rückfall und unbekannte Ereignisse:** Eine ältere Programmversion darf einen unbekannten Ereignistyp nur dann überspringen, wenn der Typ im Typenverzeichnis als `nur_information` markiert ist. Ändert ein Typ Bestände, Forderungen oder Guthaben, verweigert die ältere Version den Start; dann ist ein Rückfall nur mit einer Ausgleichsversion möglich (Kap. 36).

## Merkle-Baum als Ergänzung

Zusätzlich zur Kette bildet `ppc-ledger` täglich einen **Merkle-Baum** über alle Beleg-Hashes des Tages (Blatt = SHA-256(0x00 ‖ Beleg-Hash), Knoten = SHA-256(0x01 ‖ links ‖ rechts), wie RFC 9162). Die Wurzel steht im Tagessiegel. Ein Kunde kann so mit einem kurzen Beweis prüfen, dass **seine** Rechnung zum veröffentlichten Tagesstand gehört, ohne andere Rechnungen zu sehen. Die Kette bleibt; der Baum ersetzt sie nicht.

## Prüfpaket für Belege und Berichte

Zu jeder Rechnung, jeder Gutschrift und jedem Bericht des Anlagenverzeichnisses (Kap. 37) gibt es im Konto ein Prüfpaket:

| Teil | Inhalt |
|---|---|
| Original | PDF/A (und XML bei E-Rechnungen), unverändert |
| **Manifest** (getrennte Datei) | Dateiname, SHA-256, Belegnummer, Zeitpunkt, Merkle-Beweis, Siegel-Datum; signiert mit Ed25519 und ML-DSA-65. Der Bericht enthält **keinen eigenen Hash** mehr (keine Selbstreferenz). |
| Schlüssel | öffentliche Schlüssel mit **Schlüsselhistorie** (gültig von–bis, Nachfolger, Widerruf) |
| Prüfprogramm | `ppc-pruefen`: ein statisches Programm (Windows, macOS, Linux) und eine Browser-Version, die **lokal** rechnet; die Seite `offen.ppcshop.online/pruefen` lädt nichts hoch |

Der Kunde kann seine ganze Akte als **ein signiertes Exportpaket** herunterladen und auch ohne PPC prüfen. Schlüsselwechsel und Prüfung alter Pakete mit neuen Programmversionen werden jährlich getestet.

## Ein Rechnungsdatenmodell

Es gibt **ein** versioniertes Rechnungsdatenmodell `beleg/1` in ppc-core (Positionen, Steuersätze je Position, Rabattverteilung, Rundung, Leistungsort, Leistungsdatum, Zahlungsbedingungen). Daraus entstehen alle Ausgaben:

| Ausgabe | Prüfung, getrennt |
|---|---|
| PDF/A-3 (Typst) | veraPDF auf PDF/A-Konformität |
| ebInterface (AT) | XSD des Profils |
| Peppol BIS Billing 3.0 über ecosio | XSD und Schematron (EN 16931) |
| eingebettetes XML in PDF/A-3 (Factur-X, falls verwendet) | Schematron des Profils |
| alle | **eigene Rechenprüfung**: Summen, Steuer je Satz, Rundung, Rabattverteilung; und Vergleich, dass PDF-Text und XML dieselben Werte zeigen |

Ein PDF/A-Validator allein sagt nichts über richtige Beträge oder Steuer.

## Offen

Co-Autor: OpenAI Codex

## D4 · Zwei Speicherorte ab Stufe 0

Wolfgang Preier, 17.12.2026. Zuerst lokal in MinIO schreiben und Hash sowie Version sichern. Danach über einen dauerhaft protokollierten Auftrag dieselbe Version bei einem EU-Anbieter mit Object Lock im Modus COMPLIANCE ablegen. Sieben Jahre ab Ablage als Mindestfrist festlegen. Spätere Fristenden aus der Belegklasse, Jahresende oder einer Aufbewahrungssperre haben Vorrang. Pro Objekt beide Versionskennungen, SHA-256, Modus und tatsächliches Fristende erfassen.

Lokaler Erfolg bedeutet „Kopie ausstehend“. Erst nach unabhängigem Lesen und Abgleich von Inhalt, Version und Sperre extern „archiviert“ setzen. Bei Ausfall Rückstand und ältestes Objekt überwachen, alarmieren und nach Wiederkehr idempotent nachholen. Nach unklarer Antwort zuerst vorhandene Kopie prüfen. Keine doppelte Belegausstellung. Bei Verlust von MinIO aus der EU-Version in eine leere Umgebung wiederherstellen und gegen Journal und Siegel prüfen. Abnahme verlangt gescheiterten Lösch- und Verkürzungsversuch an Testobjekten, Ausfallprobe und Wiederherstellung. Anbieter, EU-Region und getrennte Zugänge vorab bestätigen.
