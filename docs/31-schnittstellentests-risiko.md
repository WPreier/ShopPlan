# 31 Schnittstellentests ohne Partner, Rauchtest, Risiko- und Sicherheitsbewertung

> **Verbindlich (seit 1.0.5):** Jede Maßnahme wird ab jetzt mit „verhindert / erkennt / begrenzt / Prüfung / nicht umkehrbar / Status“ bewertet; eine Maßnahme senkt das Risiko erst, wenn sie **getestet** ist. Drei Teststufen je Schnittstelle: Simulation, Partner-Testumgebung, kontrollierte Abnahme ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 5 und 8).

**Vorgabe (6.12.2026):** Alle externen Schnittstellen müssen auch **ohne Partner** getestet werden können. Jede Schnittstelle wird mit einer **Prüfung der Ergebnisse eingehend und ausgehend** getestet. Wo nötig, ist ein manueller Eingriff erlaubt, um den Test abzuschließen. Es darf **nicht** angenommen werden, dass eine Änderung an einer Stelle keine Auswirkung auf andere Stellen hat. Es muss mindestens einen vereinfachten Test geben, ob SEPA, Stripe, Apps, Datenbank, Web usw. funktionieren, oder bei jeder Änderung läuft der komplette Testzyklus.

## Grundregeln

1. **Jede Schnittstelle hat einen Simulator** mit demselben Protokoll wie der echte Partner. Der Simulator liegt im Repository ShopTest, ist Open Source und läuft ohne Internet.
2. **Prüfung in beide Richtungen:** Ausgehend prüft der Simulator, was der Shop sendet (Schema, Pflichtfelder, Signatur, Beträge, Reihenfolge). Eingehend spielt der Simulator Antworten, Fehler und Rückmeldungen ein, und der Test prüft, was der Shop daraus macht (Journal, Beleg, Status, Mail).
3. **Aufgezeichnete Wirklichkeit:** Jede echte Antwort eines Partners aus dem Testsystem wird (ohne Personendaten) als Muster abgelegt. Der Simulator antwortet mit diesen Mustern; ändert ein Partner sein Format, fällt das im wöchentlichen Partner-Rauchtest auf.
4. **Fehler gehören zum Test:** jede Schnittstelle mindestens mit Zeitüberschreitung, doppelter Zustellung, falscher Signatur, unvollständiger Antwort und verspäteter Rückmeldung.
5. **Keine Änderung gilt als lokal.** Jede Änderung (Code, Konfiguration, Abhängigkeit, Datenbank-Migration, Betriebssystem-Update, sedat- oder seda-Version, Zertifikat, Partner-Version) löst den **Rauchtest aller Funktionen** aus, nicht nur der geänderten. **Seit 1.0.2** ist er bei Fehlerbehebungen (Klasse K1/K2) keine Sperre vor der Auslieferung mehr, sondern läuft unmittelbar danach; bei Rot folgt der Rückfall auf die Vorversion ([36](36-release-zyklus-rueckfall.md)).

## Zwei Stufen

| Stufe | Wann | Inhalt | Dauer (Ziel) | Freigabe |
|---|---|---|---|---|
| **Rauchtest** | **nach jeder Änderung**, automatisch auf Staging (bei Fehlerbehebungen K1/K2 nach der Auslieferung, siehe [36](36-release-zyklus-rueckfall.md)); zusätzlich alle 5 Minuten in der Produktion als aktive Probe ([33](33-ueberwachung-statusseite.md)) | je Schnittstelle **ein** Durchlauf hin und zurück mit Prüfung (Tabelle unten), dazu Web, Konto mit Passkey, Suche, Warenkorb, Datenbank schreiben und lesen, Journal-Quittung, Signierdienst, Mail | unter **10 Minuten** | Änderung darf auf Staging bleiben |
| **Gesamttest** | vor jedem Start, Monats-Release und Umbau, jede Nacht, und bei Fehlerbehebungen nur bei Hinweis auf andere Teile ([36](36-release-zyklus-rueckfall.md)) | kompletter Ablauf aus [26](26-gesamttest.md) mit allen Szenarien | unter 2 Stunden | Rollout erlaubt |
| Partner-Rauchtest | wöchentlich und vor jedem Start | dieselben Durchläufe gegen die **Testsysteme der Partner**, wo es sie gibt | unter 30 Minuten | Hinweis, kein Sperrgrund; Abweichung wird Ticket |

Eine Abkürzung („nur das Geänderte testen“) gibt es beim Rauchtest nicht; er ist billig genug, um immer zu laufen. Für Fehlerbehebungen gilt seit 1.0.2 die Regel aus [36](36-release-zyklus-rueckfall.md): Einheiten-Basistests vor der Auslieferung, Rauchtest danach.

## Schnittstellen, Simulator und Prüfungen

| Nr. | Schnittstelle | Simulator ohne Partner | Prüfung ausgehend | Prüfung eingehend | Manueller Schritt |
|---|---|---|---|---|---|
| IF-01 | **Stripe** (Apple Pay, Google Pay) | `stripe-sim`: REST wie Stripe, Webhooks mit echter Signatur über Test-Geheimnis; zusätzlich Stripe-Testmodus | Betrag, Währung, Idempotenz-Schlüssel, Metadaten | Webhook gültig, doppelt, falsch signiert, zu alt; Zahlung erfolgreich, abgelehnt, 3-D Secure, Rückbuchung | Apple Pay auf echtem Gerät einmal je Release |
| IF-02 | Entfallen nach O-108 | Nummer reserviert | kein Aufruf | kein aktiver Testfall | – |
| IF-03 | **Bank / EBICS** (Sparkasse) | **virtuelle Bank `ebics-sim`** (Abschnitt „Virtuelle Bank und virtueller Paketdienst“, O-87): EBICS 3.0 mit Testschlüsseln, nimmt pain.001/pain.008 an, liefert camt.053/054, Rücklastschriften (pacs.004-Gründe); bis 2027 auch der Dateiweg über George | pain-Dateien gegen Schema und Regeln (IBAN, Mandat, Fälligkeit, Summen) | camt-Abgleich: Zahlung zugeordnet, Teilzahlung, Überzahlung, unbekannt, Rücklastschrift | INI-Brief einmalig; echter Kontoauszugsabruf (HAC/BTD) wöchentlich ohne Auftrag |
| IF-04 | **SEPA-Lastschrift** | wie IF-03 | Vorabinformation verschickt, Frist eingehalten | Rücklastschrift → Mahnstufe, Sperre | – |
| IF-05 | **Peppol über ecosio** | `peppol-sim`: Schnittstelle wie die ecosio-API, prüft UBL gegen EN 16931 und Peppol BIS 3.0 (Schematron) | UBL valide, Empfänger-ID, Prüfsummen | Zustellbestätigung, Ablehnung (Message Level Response), Eingangsrechnung eines Lieferanten | Testteilnehmer bei ecosio (V-14) |
| IF-06 | **E-Rechnung an den Bund** | über Peppol (IF-05); zusätzlich Prüfung mit dem ebInterface-Schema | ebInterface 6.1 und Factur-X valide | Zustellbestätigung | Testupload im USP einmalig |
| IF-07 | **FinanzOnline / VIES** (UID Stufe 2) | `uid-sim` mit gültigen, ungültigen, nicht erreichbaren UIDs | Anfrageformat | Ergebnis gespeichert, Nettopreis nur bei gültiger UID | – |
| IF-08 | **Paketdienst** | **virtueller Paketdienst `paket-sim`** (Abschnitt „Virtuelle Bank und virtueller Paketdienst“, O-87): Etikett (PDF 4×6", ZPL), Sendungsnummer, Statusereignisse, Webhooks, Retouren, Fehlerfälle | Gewicht, Maße, Adresse | Statusfolge, verloren, Rücksendung | erstes echtes Etikett bei Vertragsbeginn |
| IF-09 | **Distributoren-Feeds** | `feed-sim` je Format (CSV, XML, EDIFACT, REST, SFTP) | Abrufzeiten, Anmeldung | neue Artikel, Preisänderung, kaputte Datei, leere Datei, Dublette | – |
| IF-10 | **Crawler-Quellen** | gespeicherte Testseiten | `robots.txt` beachtet, Abstand eingehalten | Preis erkannt, Seite geändert → Warnung statt falscher Preis | Prüfung neuer Quellen vor Freigabe |
| IF-11 | **Mail** (M-Con, SMTP) | M-Con-Testinstanz und Mailpit gemäß [55](55-technik-phase-1.md) | HMAC v2, Idempotenz, Absender, DKIM, Text, Links, Anhänge | Statusabfrage, signierte Ereignisse, blockierte Nachricht, getrennte Zustellbestätigung | – |
| IF-12 | **Push** (APNs, FCM) | Push-Simulator; `simctl push`, Emulator | Inhalt ohne Personendaten | Token ungültig → abgemeldet | Push auf echtem Gerät je Release |
| IF-13 | **Ticketsystem** | Stub und KMBHelp-Partnerzugang | Übergabe mit stabiler shop_ref | Ticketnummer, Doppelmeldung, 409 und Folgeticket gemäß RF-30 | – |
| IF-14 | **Steuerberatung / BMD** (BuErf) | BuErf-Brücke im Prüfmodus | Paket signiert, Summen stimmen, Schema | Prüfbericht der Brücke | Testimport bei der Steuerberatung (V-01) |
| IF-15 | **Let's Encrypt / DNS** | Pebble (Test-ACME) und eigener Test-DNS | Anfragen, DNS-01-Einträge | Zertifikat, Ablauf, ARI-Erneuerung, Fehler | – |
| IF-16 | **WORM-Speicher** | MinIO und getrenntes EU-Testziel | Kopie nach Ausfall nachholen | Version, Hash und Sperre geprüft, Löschen und Verkürzen abgelehnt | EU-Wiederherstellung mit Anbieter |
| IF-17 | **Routendienst** (Valhalla) | Valhalla mit Testdaten Burgenland | Anfrageformat über `RoutePlanner` | Fahrzeit plausibel, Ausfall → Rückfallschätzung | – |
| IF-18 | **Etikettendrucker** DYMO LabelWriter 5XL | virtueller Drucker (PNG/PDF), QR wird aus dem Bild gelesen | Größe, Auflösung 300 dpi, Inhalt des QR | Drucker offline, Etiketten leer → Meldung in der Admin-App | Probedruck je Release auf dem echten Drucker |
| IF-19 | **Apps** (iOS, Android, installierbare Web-App) | Simulator, Emulator, Playwright | Anfragen an `konto` | Anmeldung, Kauf, Zustellrolle | Store-Prüfung nicht simulierbar |
| IF-20 | **Web** (`www`, `medien`, `konto`, `pay`, `mcp`, `kontakt`, `admin`, `status`) | Staging | TLS-Gruppe X25519MLKEM768, Header, Antwortcodes | Inhalt, Seiten-Generation, Signatur | – |
| IF-21 | **Datenbank** | Staging | schreiben, lesen, Migration vor- und zurück | `journal.buchen()`, Leiterwechsel, Wechsel auf den Bereitschaftsknoten | – |
| IF-22 | **Signierdienst** | Staging | Signatur Ed25519 + ML-DSA-65 | ppc-verify bestätigt | – |
| IF-23 | **MCP** (öffentlich, Admin) | Testclient | Werkzeugliste, Schemas | Antworten mit Quelle und Zeit | – |
| IF-24 | **Zeit** (NTS) | Testuhr | – | Abweichung > 1 s → Alarm | – |
| IF-25 | **Schwachstellen-Feeds** (OSV, EUVD, KEV, EPSS, Hersteller-CSAF) | `feed-sim` mit gespeicherten Feeds und eingeschleusten Einträgen | Abrufzeiten, Spiegel | neuer Eintrag trifft eine Komponente → Treffer, Alarm, VEX-Entwurf ([46](46-lieferkette-sicherheitsnachweise.md)) | – |
| IF-26 | **Meldewege** (ENISA-Plattform, Datenschutzbehörde, Safety Business Gateway, Verpackungs- und EAG-Meldungen) | Formular-Export als Datei; Prüfung der Pflichtfelder und Fristen | Inhalt vollständig, Frist eingehalten | Bestätigung wird manuell erfasst | Absenden immer manuell (Stufe 3) |
| IF-27 | Klarna über Stripe | Stripe-Testmodus | Auftrag, Betrag, Grenzwert | Status, Doppelmeldung, Abbruch, Erstattung | Abrechnung prüfen |
| IF-28 | PayPal über Stripe | Stripe-Testmodus | Auftrag, Betrag, Grenzwert | Status, Doppelmeldung, Abbruch, Erstattung | Abrechnung prüfen |
| IF-29 | CRADiPa SD-04 bis SD-09 | festgelegter echter Teststand gemäß Kapitel 50 | Produkt, Packplatz, Monitoring, Pass, Nachweis und Werkzeuge nach Teilvertrag | Fehler, Zeitgrenze, Status und Idempotenz je Teilweg | SD-04 bis 07 gemäß CI, 08 und 09 gesondert nachweisen |
| IF-30 | Zeitstempel SD-02 | tsa-sim | Anfrage zum vorgesehenen Hash | Signatur, Hashbindung, Zeit, unbekannter Aussteller und Ausfall | T3 mit V-39 vor Stufe 0 |

## Virtuelle Bank und virtueller Paketdienst (O-87, neu 1.0.10)

**Vorgabe (8.12.2026, 16:59):** Für EBICS und Paketdienste je einen **Stub**, einen **virtuellen EBICS-Empfänger** und einen **virtuellen Paketdienst**, die so reagieren wie echte Banken und Paketdienste; getestet wird gegen diese. Beide sind eigenständige Rust-Programme (axum, tokio) mit eigenem Zustand in SQLite oder im Speicher, einem Zeitraffer (simulierte Uhr) und einer Steuer-API für Tests. Ablage: **Repository ShopTest** (O-88, entschieden von Wolfgang Preier am 8.12.2026), Rust-Workspace mit `sim-kern`, `ebics-sim` und `paket-sim`.

**Stub** heißt: die Schnittstelle im Shop (`ppc-bank` bzw. `ppc-paket`) hat eine Implementierung, die ohne Netz feste Antworten gibt (für Einheitentests). **Virtuell** heißt: ein eigener Dienst mit Zustand, Fristen und Fehlern wie in der Wirklichkeit (für Modul-, Rauch- und Gesamttests).

### Virtuelle Bank `ebics-sim`

| Bereich | Verhalten wie eine echte Bank |
|---|---|
| Protokoll | EBICS 3.0 (H005) über HTTPS, XML mit Schema-Prüfung; Auftragsarten über BTF (BTU Hochladen, BTD Herunterladen) mit Dienstnamen SCT, SDD, STM, EOP, REP; dazu HEV, INI, HIA, HPB, HAA, HTD, HKD, SPR |
| Teilnehmer-Initialisierung | INI und HIA senden Schlüssel; Zustand „eingereicht“ bis zur **Freischaltung über die Steuer-API** (ersetzt den INI-Brief); vorher antwortet die Bank mit `091002 EBICS_INVALID_USER_OR_USER_STATE` |
| Schlüssel | A006 (RSA-PSS) für die Unterschrift, X002/E002 für Authentifikation und Verschlüsselung; Prüfung der Signatur des Auftrags (EU), falsche Signatur → `091301` bzw. `091302` |
| Rückgabecodes | technische und fachliche Codes wie im EBICS-Standard: `000000` OK, `011000` Download nachbearbeiten, `090005 EBICS_NO_DOWNLOAD_DATA_AVAILABLE`, `090004` ungültiges Format der Auftragsdaten, `091103` Nachricht wiederholt (Nonce), `091101` unbekannte Transaktion, `061099` interner Fehler, Zeitüberschreitung. **Doppelte Einreichung** (gleiche MsgId) nimmt die Bank technisch an (`000000`) und weist sie fachlich im pain.002 mit `DU01` ab, wie es Banken tun. Liste der Codes in `sim/ebics/src/codes.rs`, vor der Abnahme gegen Anhang 1 der EBICS-Spezifikation prüfen |
| Überweisung pain.001 | Schema-Prüfung (pain.001.001.09), IBAN-Prüfziffer, BIC optional, Summenkontrolle, **doppelte MsgId** wird abgelehnt; Empfängerüberprüfung (VoP) mit Treffer, Teiltreffer, kein Treffer; Ausführung am nächsten **TARGET2-Geschäftstag**, Annahmeschluss 15:00; Echtzeitüberweisung sofort |
| Lastschrift pain.008 | CORE und B2B, Fälligkeit, Vorlauf (1 Geschäftstag), Mandatsprüfung bei B2B (fehlendes Mandat → Rückgabe MD01), Gläubiger-ID |
| Statusbericht pain.002 | je Datei und je Zahlung: ACCP, ACSC, RJCT mit Grund (AC01 falsche IBAN, AC04 Konto aufgelöst, AM04 Deckung, MD01, MS03) |
| Kontoauszüge | camt.053 täglich nach Buchungsschnitt, camt.052 untertags, camt.054 je Buchung; laufende Auszugsnummer, Salden passen zusammen; Download erst nach Quittung (HAC/Quittung) als erledigt markiert, sonst erneut geliefert |
| R-Transaktionen | Rücklastschrift (pacs.004) mit Gründen AC04, AM04, MD06 (Widerspruch binnen 8 Wochen), MD07, SL01; Rückweisung vor Fälligkeit; Erstattung nach Widerspruch erscheint im camt.054 |
| Kalender | Wochenenden, TARGET-Feiertage, Bankfeiertage Österreich; simulierte Uhr für Fristtests (8 Wochen in Sekunden) |
| George-Übergang | dieselbe Bank als Dateiweg: pain-Datei hochladen, camt-Datei herunterladen, wie in O-87 vorgesehen |
| Steuer-API | Teilnehmer freischalten, eingehende Zahlung eines Kunden erzeugen (mit Verwendungszweck, Teil- oder Überzahlung), Rücklastschrift auslösen, Fehler einschalten (Zeitüberschreitung, 5xx, defekte XML), Uhr vorstellen |

### Virtueller Paketdienst `paket-sim`

| Bereich | Verhalten wie ein echter Paketdienst |
|---|---|
| Schnittstelle | REST/JSON nach dem üblichen Muster der Paketdienste (Anmeldung mit API-Schlüssel und OAuth-Token mit Ablaufzeit, Ratenbegrenzung mit 429) |
| Sendung anlegen | Adressprüfung (PLZ/Ort-Tabelle Österreich, Straße Pflicht, Hausnummer; Unbekannt → Fehler mit Feldangabe), Gewicht bis **31,5 kg**, Gurtmaß, Maße; Packstation/Paketshop als Ziel; Nachnahme abgelehnt; Rückgabe: Sendungsnummer mit Prüfziffer und **Etikett als PDF (A6/4×6") und ZPL** mit Barcode (Code 128) |
| Stornieren | bis zur Abholung möglich, danach Fehler |
| Tagesabschluss | Manifest/Übergabeliste je Tag; Abholung zu einem Zeitfenster |
| Statusereignisse | angelegt → übernommen → im Verteilzentrum → in Zustellung → zugestellt (mit Name/Abstellort) bzw. Zustellversuch → im Paketshop → abgeholt; Ausnahmen: Adresse falsch, beschädigt, verloren, Annahme verweigert, Rücklauf an Absender; Zeiten nach Fahrplan der simulierten Uhr |
| Webhooks | signiert (HMAC), Wiederholung bei Fehler mit Rückzug, **doppelte und verspätete Zustellung** und falsche Reihenfolge einstellbar |
| Abfrage | Sendungsverfolgung je Nummer, Liste geänderter Sendungen |
| Retouren | Retourenetikett für den Kunden (PDF, QR-Code für Abgabe ohne Drucker), eigener Statusverlauf |
| Rechnung | Monatsabrechnung als CSV mit Zuschlägen (Übergröße, Adresskorrektur), zum Abgleich mit den eigenen Daten |
| Portal-Übergang | Erfassung der Sendungsnummer von Hand wie in O-87; der Simulator kann auch nur „Portal“ spielen (Etikett ohne API) |
| Steuer-API | Ereignisse auslösen, Fehler einschalten, Uhr vorstellen, Zustellfoto liefern |

### Umsetzungsstand (ShopTest, 8.12.2026)

Erste Fassung beider Simulatoren in ShopTest (PR 1), 42 Tests grün, SIM-01 bis SIM-16 abgedeckt. Bewusst noch **nicht** umgesetzt (Nachtrag vor Woche 6): E002-Verschlüsselung und X002-Authentifikation (Schlüssel als `RSAKeyValue` statt Zertifikat), Auftragsarten HAA, HTD, HKD, SPR, Schema-Prüfung gegen die XSD (die Leser prüfen fachlich), Echtzeitüberweisung, Rückgabegründe MS03, MD07, SL01, pacs.004; beim Paketdienst vollständige PLZ-Liste (eingebaut ist ein Auszug, eigene Liste per `PAKETSIM_PLZ_CSV`), QR als Bild, Webhook-Zustellung über HTTPS. Statt SQLite halten beide den Zustand im Speicher.

### Tests gegen die Simulatoren

Szenarien SIM-01 bis SIM-16 in [tests/szenarien.md](../tests/szenarien.md) laufen im Rauchtest (je ein Durchlauf) und vollständig im Gesamttest. Die Simulatoren selbst haben eigene Tests gegen die Schemas (pain, camt) und gegen aufgezeichnete Beispielnachrichten der Banken (ohne Personendaten, Grundregel 3).

## Wirkung von Änderungen

Weil nichts als lokal gilt, ordnet eine Tabelle im Repository ShopTest jeder Komponente die Schnittstellen zu, die sie **berühren kann**. Sie dient nur der **Reihenfolge** im Rauchtest (zuerst das Naheliegende), **nicht** dem Weglassen. Fällt ein Test aus, der laut Tabelle unberührt sein sollte, wird die Tabelle korrigiert und der Fall im Review vermerkt.

## Risikoabschätzung mit Sicherheitsbewertung

Bewertung: **Eintritt** und **Auswirkung** je 1 (gering) bis 5 (sehr hoch), Risiko = Eintritt × Auswirkung (1–25). **Schutzbedarf** S1 (öffentlich) bis S4 (Geld oder Unveränderbarkeit). **Restrisiko** nach den Maßnahmen.

| Schnittstelle | Schutzbedarf | Hauptgefahr | E | A | Risiko | Maßnahmen | Restrisiko |
|---|---|---|---|---|---|---|---|
| Stripe (Karte, Klarna, PayPal) | S4 | gefälschte Zahlungsbestätigung; doppelte Buchung | 3 | 5 | 15 | Signaturprüfung, Zeitfenster, Idempotenz, Abgleich mit der Abfrage beim Anbieter vor Versand | 4 (niedrig) |
| Bank / EBICS | S4 | falscher Empfänger bei Erstattung; manipulierte Datei | 2 | 5 | 10 | Erstattung nur auf hinterlegtes Konto, Freigabe mit Passkey, Grenzwerte, EBICS-Signatur, Empfängerüberprüfung (VoP) | 3 |
| SEPA-Lastschrift | S4 | Einzug ohne Mandat | 2 | 4 | 8 | Mandat im Journal, Vorabinformation, Prüfung vor pain.008 | 2 |
| Peppol / E-Rechnung | S3 | falsche Rechnung an falschen Empfänger | 2 | 4 | 8 | Empfänger-ID aus Kundenakte, Schematron-Prüfung, Zustellbestätigung | 2 |
| FinanzOnline / VIES | S3 | Nettopreis ohne gültige UID | 2 | 4 | 8 | nur mit Ergebnis Stufe 2 im Journal | 2 |
| Paketdienst | S2 | falsche Adresse, verlorene Sendung | 3 | 3 | 9 | Adressprüfung, Status, Versicherung | 4 |
| Feeds, Crawler | S2 | falscher Preis veröffentlicht | 4 | 4 | 16 | Schutzregeln (Mindestaufschlag, Sprunggrenze), Preisvorschlag statt Automatik bei Ausreißern | 4 |
| Mail | S2 | Phishing im Namen von PPC | 3 | 3 | 9 | SPF, DKIM, DMARC `p=reject`, keine Links zur Anmeldung in Mails | 3 |
| Push | S2 | Personendaten im Push | 2 | 3 | 6 | nur Hinweis, Inhalt erst in der App | 1 |
| BuErf | S3 | falsche Buchhaltung | 2 | 4 | 8 | Signatur, Summenprüfung, Prüfbericht | 2 |
| Let's Encrypt / DNS | S3 | Zertifikat läuft ab; DNS gekapert | 2 | 5 | 10 | ARI, Alarm 21 Tage vorher, Registrar-Sperre, DNSSEC, CAA mit `accounturi` | 2 |
| WORM | S4 | Löschen von Belegen | 1 | 5 | 5 | Compliance-Modus, eigener Zugang, monatlicher Löschversuch-Test | 1 |
| Routendienst | S1 | falsche Ankunftszeit | 3 | 1 | 3 | Rückfallschätzung | 1 |
| Drucker | S2 | falsches Etikett, Drucker als Einfallstor im LAN | 2 | 3 | 6 | eigenes Netzsegment, kein Internet, Firmware aktuell | 2 |
| Apps | S3 | gefälschte App, gestohlenes Zustellgerät | 2 | 4 | 8 | Browser-Sitzung, Passkey, Widerruf in der Admin-App | 2 |
| Web, MCP | S3 | Angriff aus dem Internet | 5 | 4 | 20 | [32](32-selbstangriff-sicherheit.md), sedat, Limits | 5 (mittel) |
| Datenbank, Journal, Signierdienst | S4 | Manipulation, Verlust | 1 | 5 | 5 | Rechte-Trennung, Hash-Kette, Siegel, WORM, PITR | 1 |

Die höchsten Restrisiken (Web/MCP, Feeds, Zahlung) bekommen die meisten Testfälle und die engmaschigste Überwachung.

IF-01 sowie IF-03 bis IF-30 tragen gleich nummerierte RAU-Fälle. IF-02 und RAU-02 bleiben entfallen. Unfertige Teilverträge als offen ausweisen. Keine echten Meldungen oder Zahlungen im Rauchtest.

Co-Autor: OpenAI Codex
