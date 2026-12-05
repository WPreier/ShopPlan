# 17 Umsetzungsplan

![Umsetzungsplan](../diagramme/07_umsetzungsplan.png)

## Arbeitsweise

Der Code wird mit Cursor, Claude und ChatGPT geschrieben. Ein Modul durchläuft in **einer Woche**:
1. Code schreiben
2. Einheitentests, Modultests
3. Praxistest auf Staging
4. Prüfung von außen auf Sicherheitsfehler durch PPC

Diese Annahme bestimmt den Plan: **12 Modulwochen**.

Was keine KI verkürzt, sind Antworten und Freigaben von Partnern. Diese **Vorlaufpunkte starten sofort und parallel**, sonst warten fertige Module auf sie.

## Vorlaufpunkte (ab Woche 0, parallel)

| Nr. | Partner | Was | benötigt für |
|---|---|---|---|
| V-01 | KMB | Importmodell, Kontenplan, Steuercodes, Übergabeweg, Testmandant (O-01, O-05, O-07) | Modul 9, Start 1 |
| V-02 | Stripe, Mollie | Konten eröffnen, Identitätsprüfung, Testmodus, eps aktivieren | Modul 10, Start 2 |
| V-03 | mPAY24, hobex | Angebote einholen (O-22) | Entscheidung Zahlungsmix |
| V-04 | Bank | camt.053/054 für PPC (EBICS oder Download), EPC-QR (O-14) | Modul 6, Modul 9 |
| V-05 | WKO | PPWR bei eigener Zustellung, Werkverkehr, ARGE Versandhandel, Verpackungslizenz, § 18 FAGG bei Konfigurationen (O-03, O-04, O-08, O-19, O-23) | Start 1 und 2 |
| V-06 | Paketdienst | Vertrag und Schnittstelle (O-15) | Modul 12 |
| V-07 | FinanzOnline | Webservice-Zugang für UID-Abfrage | Modul 6 |
| V-08 | Malama / Rechenzentrum | VMs, Netz, Objektspeicher mit Object Lock (O-09, O-10) | Modul 1 |
| V-09 | Rechtsprüfung | AGB, Rücktrittsbelehrung, Datenschutz, Impressum; Abgleich des Rechtsregisters mit den heruntergeladenen Texten | Start 1 |
| V-10 | Distributoren | Zugänge und Formate (PPC selbst) | Modul 3 |

## Modulwochen

| Woche | Modul | Inhalt | Abnahme |
|---|---|---|---|
| 1 | Fundament | Repositories, CI (cargo-deny, SBOM, Signatur), PKI, WireGuard + Rosenpass, PostgreSQL mit Rollen, Redis, Staging; sedat mit PQC einbinden; `recht/herunterladen.sh` ausführen | Handshake X25519MLKEM768; JOU-01 grün; Rechtstexte im Repo |
| 2 | Journal und Belege | ppc-ledger, ppc-verify, Siegel, WORM, Nummernkreise, PDF/A, M-Con mit Vorlagen und Anhängen | JOU-01 bis JOU-04, BEL-01, BEL-02 |
| 3 | Katalog, Import, Preis | Schemas, Pflichtangaben-Felder, zwei Feeds, Zuordnung, Kalkulation, Schutzregeln | IMP-01 bis IMP-03; 20 Produkte kalkuliert |
| 4 | Seiten und seda 0.3 | Lazy-Modus, Budget, TTL, Manifest; ppc-sitegen, ppc-pubd; Produkt-Template mit allen Pflichtblöcken | KAT-01 bis KAT-07, SED-01, SED-02 |
| 5 | Konto und Sicherheit | ppc-account, Argon2id, TOTP, Passkeys, Sitzungen, DSGVO, ALTCHA | KON-01 bis KON-08, SEC-02, SEC-03 |
| 6 | Kasse und Bestellung auf Rechnung | Warenkorb, Kasse, Pflichtinformationen, Bestellbutton, Bestätigung, Rechnung mit EPC-QR, UID Stufe 2, Widerrufsbutton | KAS-01 bis KAS-14, RUE-01 |
| 7 | Admin-App | Katalog, Preise, Kunden, Aufträge, Lieferung, Journal lesen, signierte Aktionen | ADM-01, ADM-02 |
| 8 | Lieferung | Zustell-PWA, Tourenplanung, Lieferschein, Offline, ig-Nachweis | LIE-01 bis LIE-05 |
| 9 | Buchführung | ppc-buerf, Testimport bei KMB, camt-Abgleich, offene Posten, Skonto; optional BuErf-Brücke | BUE-01 bis BUE-03, ZAH-07 bis ZAH-09 → **Start 1: Firmen- und Direktkunden auf Rechnung** |
| 10 | Online-Zahlung | Zahlungsadapter, Stripe, Mollie, eps, Webhooks, Erstattungen, Abos | ZAH-01 bis ZAH-06, ZAH-10, ZAH-11 |
| 11 | Rückgaben, Support, Nachverfolgung | Rückgabe, Entsorgung, Gutschrift, Guthaben, Tickets, Mails, Zeitleiste | RUE-01 bis RUE-08, SUP-01 bis SUP-05, LIE-07 → **Start 2: Privatkunden online** |
| 12 | Paket, MCP, Gesamtprüfung | Paketdienst, ppc-mcp, KI-Hilfen, Lasttest, KI-Gesamtprüfung, eigene Sicherheitsprüfung | LIE-06, MCP-01, MCP-02, alle A-Szenarien grün, KI-Bericht ohne kritische Befunde |

**Start 1** (nach Woche 9) setzt voraus: KMB-Testimport fehlerfrei, Rechtstexte geprüft, Verpackungslizenz geklärt.

**Start 2** (nach Woche 11) setzt zusätzlich voraus: Stripe bzw. Mollie freigeschaltet, Widerrufsbutton und Erstattung getestet.

Verzögern sich Vorlaufpunkte, verschieben sich nur die Starttermine, nicht die Entwicklung.

## Bis Start 2

Privatkunden können nach persönlichem Kontakt mit Abholung und Überweisung per EPC-QR bedient werden. Bestellung und Rechnung kommen aus dem System.
