# 31 Schnittstellentests ohne Partner, Rauchtest, Risiko- und Sicherheitsbewertung

> **Korrektur 1.0.5:** Jede Maßnahme wird ab jetzt mit „verhindert / erkennt / begrenzt / Prüfung / nicht umkehrbar / Status“ bewertet; eine Maßnahme senkt das Risiko erst, wenn sie **getestet** ist. Drei Teststufen je Schnittstelle: Simulation, Partner-Testumgebung, kontrollierte Abnahme ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 5 und 8).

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
| IF-02 | **mPAY24** (Karten, eps), **erst mit dem Plugin `pay-mpay24` (später)** | `mpay24-sim`: SOAP wie mPAY24, PayPage als Testseite; zusätzlich mPAY24-Testsystem | XML gegen WSDL, Betrag, Bestellnummer, Prüfsumme | Benachrichtigung bestätigt, abgelehnt, abgebrochen, doppelt; eps-Rückleitung | eps mit Testbank im Testsystem |
| IF-03 | **Bank / EBICS** (Sparkasse) | `ebics-sim`: EBICS 3.0 mit Testschlüsseln, nimmt pain.001/pain.008 an, liefert camt.053/054, Rücklastschriften (pacs.004-Gründe) | pain-Dateien gegen Schema und Regeln (IBAN, Mandat, Fälligkeit, Summen) | camt-Abgleich: Zahlung zugeordnet, Teilzahlung, Überzahlung, unbekannt, Rücklastschrift | INI-Brief einmalig; echter Kontoauszugsabruf (HAC/BTD) wöchentlich ohne Auftrag |
| IF-04 | **SEPA-Lastschrift** | wie IF-03 | Vorabinformation verschickt, Frist eingehalten | Rücklastschrift → Mahnstufe, Sperre | – |
| IF-05 | **Peppol über ecosio** | `peppol-sim`: Schnittstelle wie die ecosio-API, prüft UBL gegen EN 16931 und Peppol BIS 3.0 (Schematron) | UBL valide, Empfänger-ID, Prüfsummen | Zustellbestätigung, Ablehnung (Message Level Response), Eingangsrechnung eines Lieferanten | Testteilnehmer bei ecosio (V-14) |
| IF-06 | **E-Rechnung an den Bund** | über Peppol (IF-05); zusätzlich Prüfung mit dem ebInterface-Schema | ebInterface 6.1 und Factur-X valide | Zustellbestätigung | Testupload im USP einmalig |
| IF-07 | **FinanzOnline / VIES** (UID Stufe 2) | `uid-sim` mit gültigen, ungültigen, nicht erreichbaren UIDs | Anfrageformat | Ergebnis gespeichert, Nettopreis nur bei gültiger UID | – |
| IF-08 | **Paketdienst** | `paket-sim`: Etikett (PDF 4×6"), Sendungsnummer, Status | Gewicht, Maße, Adresse | Statusfolge, verloren, Rücksendung | erstes echtes Etikett bei Vertragsbeginn |
| IF-09 | **Distributoren-Feeds** | `feed-sim` je Format (CSV, XML, EDIFACT, REST, SFTP) | Abrufzeiten, Anmeldung | neue Artikel, Preisänderung, kaputte Datei, leere Datei, Dublette | – |
| IF-10 | **Crawler-Quellen** | gespeicherte Testseiten | `robots.txt` beachtet, Abstand eingehalten | Preis erkannt, Seite geändert → Warnung statt falscher Preis | Prüfung neuer Quellen vor Freigabe |
| IF-11 | **Mail** (M-Con, SMTP) | Mailpit | Absender, DKIM, Text, Links, Anhänge | Zustellfehler (Bounce) → Status im Konto | – |
| IF-12 | **Push** (APNs, FCM) | Push-Simulator; `simctl push`, Emulator | Inhalt ohne Personendaten | Token ungültig → abgemeldet | Push auf echtem Gerät je Release |
| IF-13 | **Ticketsystem** | Stub mit gleicher Schnittstelle | Übergabe vollständig | Rückmeldung Ticketnummer | – |
| IF-14 | **Steuerberatung / BMD** (BuErf) | BuErf-Brücke im Prüfmodus | Paket signiert, Summen stimmen, Schema | Prüfbericht der Brücke | Testimport bei der Steuerberatung (V-01) |
| IF-15 | **Let's Encrypt / DNS** | Pebble (Test-ACME) und eigener Test-DNS | Anfragen, DNS-01-Einträge | Zertifikat, Ablauf, ARI-Erneuerung, Fehler | – |
| IF-16 | **WORM-Speicher** | MinIO mit Object Lock im Testbetrieb | Objekt mit Sperrfrist | Löschen schlägt fehl (muss!) | – |
| IF-17 | **Routendienst** (Valhalla) | Valhalla mit Testdaten Burgenland | Anfrageformat über `RoutePlanner` | Fahrzeit plausibel, Ausfall → Rückfallschätzung | – |
| IF-18 | **Etikettendrucker** DYMO LabelWriter 5XL | virtueller Drucker (PNG/PDF), QR wird aus dem Bild gelesen | Größe, Auflösung 300 dpi, Inhalt des QR | Drucker offline, Etiketten leer → Meldung in der Admin-App | Probedruck je Release auf dem echten Drucker |
| IF-19 | **Apps** (iOS, Android, installierbare Web-App) | Simulator, Emulator, Playwright | Anfragen an `konto` | Anmeldung, Kauf, Zustellrolle | Store-Prüfung nicht simulierbar |
| IF-20 | **Web** (`www`, `medien`, `konto`, `pay`, `mcp`, `kontakt`, `admin`, `status`) | Staging | TLS-Gruppe X25519MLKEM768, Header, Antwortcodes | Inhalt, Seiten-Generation, Signatur | – |
| IF-21 | **Datenbank** | Staging | schreiben, lesen, Migration vor- und zurück | `journal.buchen()`, Leiterwechsel, Wechsel auf den Bereitschaftsknoten | – |
| IF-22 | **Signierdienst** | Staging | Signatur Ed25519 + ML-DSA-65 | ppc-verify bestätigt | – |
| IF-23 | **MCP** (öffentlich, Admin) | Testclient | Werkzeugliste, Schemas | Antworten mit Quelle und Zeit | – |
| IF-24 | **Zeit** (NTS) | Testuhr | – | Abweichung > 1 s → Alarm | – |

## Wirkung von Änderungen

Weil nichts als lokal gilt, ordnet eine Tabelle im Repository ShopTest jeder Komponente die Schnittstellen zu, die sie **berühren kann**. Sie dient nur der **Reihenfolge** im Rauchtest (zuerst das Naheliegende), **nicht** dem Weglassen. Fällt ein Test aus, der laut Tabelle unberührt sein sollte, wird die Tabelle korrigiert und der Fall im Review vermerkt.

## Risikoabschätzung mit Sicherheitsbewertung

Bewertung: **Eintritt** und **Auswirkung** je 1 (gering) bis 5 (sehr hoch), Risiko = Eintritt × Auswirkung (1–25). **Schutzbedarf** S1 (öffentlich) bis S4 (Geld oder Unveränderbarkeit). **Restrisiko** nach den Maßnahmen.

| Schnittstelle | Schutzbedarf | Hauptgefahr | E | A | Risiko | Maßnahmen | Restrisiko |
|---|---|---|---|---|---|---|---|
| Stripe, mPAY24 | S4 | gefälschte Zahlungsbestätigung; doppelte Buchung | 3 | 5 | 15 | Signaturprüfung, Zeitfenster, Idempotenz, Abgleich mit der Abfrage beim Anbieter vor Versand | 4 (niedrig) |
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
| Apps | S3 | gefälschte App, gestohlenes Zustellgerät | 2 | 4 | 8 | Geräteschlüssel, Passkey, Sperre aus der Admin-App | 2 |
| Web, MCP | S3 | Angriff aus dem Internet | 5 | 4 | 20 | [32](32-selbstangriff-sicherheit.md), sedat, Limits | 5 (mittel) |
| Datenbank, Journal, Signierdienst | S4 | Manipulation, Verlust | 1 | 5 | 5 | Rechte-Trennung, Hash-Kette, Siegel, WORM, PITR | 1 |

Die höchsten Restrisiken (Web/MCP, Feeds, Zahlung) bekommen die meisten Testfälle und die engmaschigste Überwachung.

Szenarien: IF-01 bis IF-24 entsprechen den Rauchtest-Fällen RAU-01 bis RAU-24 in [tests/szenarien.md](../tests/szenarien.md).
