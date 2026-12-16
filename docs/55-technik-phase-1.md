# 55 Technikentscheidung vor AP-5 und AP-6 und fehlende Arbeitspakete der Phase 1

Co-Autor: OpenAI Codex · 16.12.2026 · Prüfung der Hinweise von Claude

Geprüfte Ausgangsstände auf GitHub unter WPreier: ShopPlan b33abf8, PPCShop 19438d7, ShopTest 4688632, M-Con 66e6e14, sedat d1f7d41 und seda 06f97c3. Aussagen zum Code beziehen sich auf diese Stände. Welche Version produktiv läuft, ist separat festzustellen. Die Zahlungsentscheidung O-108 und die Vertriebsphasen aus [53](53-vertriebsphasen.md) bleiben bestehen.

**Vorgabe von Wolfgang:** Mumo für den EU-Einsatz ausschließen, auch für Entwicklung, unabhängige KI-Prüfung, automatische Ersatzanbieter und Betrieb. Im geprüften Plan war keine Einbindung dieses Namens auffindbar. Kein pauschales rechtliches Urteil über den Anbieter. Bei Einführung von O-112 für das unabhängige Review ein anderes zugelassenes Modell einsetzen. Wenn keines verfügbar ist, bleibt der betreffende Prüfschritt offen.

## AP-10 · Technik vor den nächsten Fachmodulen

**Entscheidungsvorschlag zur Freigabe durch Wolfgang, ersetzt O-12 erst nach Zustimmung.** Den synchronen Kern zunächst behalten und vor AP-5 und AP-6 begrenzen und messen. Keine parallele Einführung eines zweiten Migrationstreibers. Alternativ den betroffenen Dienst auf asynchrones I/O umstellen, falls die Lastprobe trotz begrenzter Parallelität scheitert. Eine solche Umstellung braucht eine eigene Entscheidung mit Migrations- und Rückfalltest.

| Befund in PPCShop | Geplanter Schritt | Automatische Abnahme |
|---|---|---|
| Synchroner PostgreSQL-Client in `crates/ppc-db/src/verbindung.rs`, keine dort fest erzwungenen DB-Zeitgrenzen | Für normale Geschäftsvorgänge Startwerte für Verbindungsaufbau 5 s, Warten auf freie Verbindung 2 s, Sperrwartezeit 3 s, SQL-Anweisung 15 s, Leerlauf in Transaktion 10 s. Für Migrationen und Exporte eigenes begrenztes Profil. Effektive Werte je Verbindungsweg prüfen. | TECH-01 und TECH-02. Hängenden Verbindungsaufbau, belegte Verbindungen, Sperre und D2-Verlust getrennt simulieren. |
| `ppc-admin/src/main.rs` startet tiny_http, auch der Signierdienst nutzt tiny_http | Vorläufig intern weiterverwenden. Vor AP-6 begrenzte Warteschlange und Zahl gleichzeitig arbeitender Threads, Größen- und Zeitgrenzen, TLS am vorgesehenen Eingang nachweisen. Keine Datenbankverbindung während externer Partneraufrufe halten. | Gleichzeitig langsame Anfragen und normale Aufträge ausführen. Nach Sättigung kontrollierte Ablehnung mit 503, nach Entlastung Erholung ohne Neustart. Keine verlorenen bestätigten Vorgänge. |
| `ppc-db/src/migration.rs` prüft Nummer, Name und SHA-256 über `migration.protokoll` | Bestehenden Lauf als einzigen Schemaweg beibehalten, konkurrierende Starts ausschließen, ADMIN_AKTION und Wiederanlauf prüfen. Reservierte Migrationen 0009–0014 bleiben zugeordnet. Neue Nummern erst nach Abgleich vergeben. | TECH-03. Frische Datenbank, Upgrade, erneuter Lauf, geänderte Prüfsumme, Abbruch und paralleler Start. Daten und bisheriges Journal müssen erhalten bleiben. |

Eine Anweisungsgrenze allein beweist keine begrenzte Dauer eines synchronen COMMIT. Zusätzlich den gesamten Aufruf überwachen, nach Fristablauf die betroffene Verbindung aus dem Verkehr nehmen und weitere Schreibaufträge bei erschöpfter Kapazität zurückweisen. Ein verlorenes Commit-Ergebnis bleibt **unklar**. Vor jedem erneuten Versuch über dieselbe Geschäfts-ID gegen den maßgeblichen Schreibknoten abgleichen. Replikation nicht automatisch herabstufen. Notbetrieb nur nach dem Verfahren aus [40](40-ausfallmodell-integritaet.md). Kein stilles Umschalten des Datenbanktreibers durch KI.

**Umsetzung:** AP-10 misst und vergleicht Varianten. AP-8 übernimmt die freigegebenen DB-Grenzen vor Stufe 0. Die Kette bleibt bis O-109 unverändert.

**Entscheidungsnachweis:** AP-10 als eigener PR mit Lastprofil, Messwerten, Fehlerbericht und Migrationsprobe. Wolfgang bestätigt O-12 und die Grenzwerte am geprüften Commit oder fordert eine Alternative an. Erst dann AP-5 und AP-6 umsetzen. AP-4 kann unabhängig spezifiziert werden.

## Hash-Vertrag v1 bleibt unverändert

[Kapitel 40](40-ausfallmodell-integritaet.md) bestimmt die Bytes. Intern in ganzen Cent rechnen. Für neue kanonische Nutzdaten Beträge als dezimale Cent-Zeichenketten ohne Währung und Tausendertrennung ausgeben. Beispiel für 129,90 € ist `"12990"`. Ein Wechsel des JSON-Typs verändert die Bytes und damit den Hash. Bestehende Ereignisse niemals neu serialisieren, nachträglich ergänzen oder umschreiben.

* Katalog: `crates/ppc-katalog/src/db.rs` verwendet `cent_text`. Die 20 festen Vektoren aus `journal/vektoren-v1.json` bleiben unverändert.
* Ausnahme: `crates/ppc-docgen/src/ablage.rs` setzt für das Belegereignis mit Schemaversion 1 die Felder `netto_cent`, `steuer_cent`, `brutto_cent` und `zahlbar_cent` unmittelbar aus den i64-Summen in JSON ein. Das sind Zahlen. Vor einer Korrektur tatsächliche gespeicherte Varianten je Typ inventarisieren. Alte Leser und Prüfer mit Originalbytes testen. Für neue Belegereignisse erst kompatible Leser, Typenregister und neue Nutzdaten-Schemaversion bereitstellen, dann den Schreiber umstellen. Die Hash-Rahmung v1 bleibt gleich.
* `crates/ppc-journal/src/hash.rs` und `migrationen/0001_journal.sql` hashen den definierten Header einschließlich Geschäftsreferenz und die kanonischen Nutzdaten. Zusätzliche Tabellenspalten sind nicht allein durch ihre Existenz geschützt. Je Typ festhalten, welche Angaben in den Nutzdaten gebunden sind. Bei Belegen sind z. B. Dateihashes in `dateien` enthalten. Abweichende redundante Spalten durch Vergleich erkennen. Fehlende Bindungen für neue Ereignisse versioniert ergänzen. Änderungen am binären Header erfordern einen eigenen Vertragswechsel.
* HSH-01 ergänzt die Regression. Altbestände bleiben aus den gespeicherten Bytes überprüfbar. Die 20 Referenzfälle, eine alte Belegprobe und eine neue Belegprobe sind getrennte Nachweise.

## Vier Arbeitspakete bis zum Direktkundenstart

| Paket | Voraussetzung und Aufgabe | Freigabekriterium |
|---|---|---|
| **AP-11 · Warteschlange** | Nach AP-10. Geschäftsänderung, Journal und externer Versandauftrag in einer PostgreSQL-Transaktion. Eindeutiger Schlüssel je Zweck und Revision. Worker übernimmt kurz mit Sperre und befristetem Bearbeitungsrecht, sendet außerhalb der Transaktion. | JOB-01/02. Wiederholungen mit wachsendem Abstand, Versuchslimit, nächstem Termin, Fehlergrund und Ablaufzeit. Unklaren Versand zuerst abgleichen. Dauerfehler in „Offene Punkte“, erneute Freigabe protokollieren. Kein zweiter Journal-Schreibweg. |
| **AP-12 · Mail über M-Con** | Nach AP-11 und Belegkern AP-2. Bestätigung, Rechnung, Korrektur und Rücktritt mit passender Vorlage und Anhängen versenden. Papierausnahme getrennt führen. | BEL-03 bis BEL-05 und MAIL-01. Belegversion, Anhang, Empfängerzuordnung, Status und Mailhash stimmen. Fehler sind sichtbar und wiederaufnehmbar. |
| **AP-13 · Peppol über ecosio** | AP-2, AP-11, V-14. Testteilnehmer und Vertragsversion festlegen. Validierte UBL-Datei, Teilnehmerkennung, Dokument-ID, Hash und externe Nachrichten-ID verbinden. Eingangsrechnung deduplizieren und an BuErf übergeben. | BEL-07/08 und PEP-01. Annahme durch Vermittler, Zustellung und fachliche Ablehnung unterscheiden. Bei fehlender Antwort Status abfragen. Testnetz-Quittung und vereinbarte T3-Abnahme vor Freigabe. UBL allein reicht nicht. |
| **AP-14 · Bestandskunden** | Nach AP-5, vor Freigabe über AP-6. O-40 mit Steuerberatung klären. Feldzuordnung für Alt-ID, Adresse, Kundentyp, offene Posten, Zahlungsziel und Sperren. Probelauf in isoliertem Bereich. Zweifelhafte Dubletten einzeln klären. | ALT-01/02. Soll- und Ist-Anzahl, Beträge pro Währung und offene Posten je Kunde abstimmen. Wiederholung ohne Duplikate. Keine Passwörter, Mandate oder neuen Online-Rechte ungeprüft übernehmen. Einladung erst nach persönlicher Freigabe. |

Import zunächst ohne Versand und Buchungen proben. Bei Differenzen Freigabe stoppen. Bereits verbuchte Posten über nachvollziehbare Gegenbuchung berichtigen. Bereits bestehende Kundenkonten und Belege bleiben erhalten. Abbruch vor Freigabe verwirft nur die isolierte Importcharge.

### Schnittstellenvertrag für AP-12

Grundlage ist die [M-Con-API 0.2.8](https://github.com/WPreier/M-Con/blob/66e6e14/docs/API.md). M-Con besitzt eine eigene Zustellwarteschlange. PPCShop verantwortet den Auftrag bis zur bestätigten Übergabe und verfolgt danach den Status. Keine konkurrierenden automatischen Neuversendungen.

1. `POST /v1/messages` mit zugelassenem Absender, einem Empfänger, Betreff, Text und optional HTML. Anhänge mit `filename`, `content_type` und `content_base64`. Vor dem Einreihen Größen, Empfänger und Belegrevision prüfen. Nur Referenzen und Hashes im Journal, Versandinhalt nach Kapitel 39 behandeln.
2. HMAC v2 nach der verlinkten API mit `X-MCon-Key`, `X-MCon-Timestamp`, `X-MCon-Nonce` und `X-MCon-Signature`. Je Versuch neue Nonce und Signatur. Bei Wiederholung identischer Body und gleicher `Idempotency-Key`. Neue Revision bekommt neuen Schlüssel. Vertragstest prüft die exakt signierten Bytes gegen M-Con.
3. HTTP 202 mit `received` bedeutet Eingang. Bei `blocked` Aufgabe anlegen. HTTP 200 bei Wiederholung der ursprünglichen Anfrage abgleichen, bei 409 stoppen und Konflikt prüfen. `id`, `content_sha256` und gegebenenfalls `deduped` auswerten. Kein Versandnachweis allein durch HTTP-Erfolg.
4. Signierten Webhook v2 für `accepted`, `sent`, `blocked`, `dead` und `cancelled` idempotent verarbeiten. Bei Lücken per `GET /v1/messages/{id}` abgleichen. Späte Meldungen dürfen den bestätigten Stand nicht zurücksetzen. `sent` belegt die Übergabe an den Versandweg. MAIL_ZUGESTELLT nur mit gesondertem Nachweis des Empfängerservers. Ohne diesen bleibt die Zustellung unbestätigt.

## Terminfolgen und Abschluss

M0 umfasst die Technikfreigabe und Partnerzugänge. M1 benötigt die Warteschlange, geprüfte Belegwege und einen Importprobelauf. Vor M2 müssen H1, H2 und AP-12 bis AP-18 samt Partnerabnahmen vollständig abgeschlossen sein. Richtwert für die zusätzliche Prüfung durch Wolfgang bei 16 planbaren Stunden pro Woche: AP-10 acht Stunden, AP-11 acht, AP-12 sechs, AP-13 acht, AP-14 zehn. Zusammen 40 Stunden oder zweieinhalb Wochen, soweit nicht bereits im Puffer berücksichtigt. Externe Wartezeit gesondert ausweisen. Juli und Oktober 2027 aus Kapitel 54 bleiben bedingte Szenarien.

Automatischer Endlauf: importierter Direktkunde → Einladung → Rechnungskauf → Beleg und Mail → Peppol für passenden Empfänger → Abgleich Bank und BuErf → Korrektur. Mit Abbruch nach externer Annahme wiederholen. Keine doppelte Rechnung, keine doppelte Übermittlung, keine doppelte Forderung. Nur Abweichungen melden. Keine manuelle Protokollpflicht.
