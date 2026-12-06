# 18 Offene Punkte

| Nr. | Thema | Klärung mit | Vorlauf |
|---|---|---|---|
| O-01 | BuErf-Importmodell, Kontenplan, Steuercodes, Übergabeweg | Steuerberatung | V-01 |
| O-02 | Paketgewicht: je angefangenem kg oder exakt, inkl. Verpackung | intern | – |
| O-03 | PPWR-Pflichten bei eigener Zustellung an EU-Firmen | WKO | V-05 |
| O-04 | Lizenzierung der Versandverpackungen, Erleichterungen | WKO, Sammelsystem | V-05 |
| O-05 | Papieroriginale nach dem Scan vernichten? | Steuerberatung | V-01 |
| O-06 | Ablauf der Entsorgung ohne Abholung | intern, WKO | – |
| O-07 | Buchung und Umsatzsteuer des 10-%-Zuschlags bei Defekt-Gutschriften | Steuerberatung | V-01 |
| O-08 | Werkverkehr bei eigener Zustellung ins Ausland | WKO | V-05 |
| O-09 | WORM-Speicher: Anbieter oder eigene Instanz im Cluster | intern | V-08 |
| O-12 | Rust-Treiber: `sqlx` oder `tokio-postgres` | Woche 1 | – |
| O-13 | Handelt Windows-TLS (.NET 10) X25519MLKEM768 aus? | Test Woche 1 | – |
| O-14 | EBICS bei der Sparkasse: Auftragsarten, Kosten je Lastschrift | Sparkasse | V-04 |
| O-15 | Paketdienst und Schnittstelle | intern | V-06 |
| O-18 | Arbeitsspeicher der Edge-VM nach Messung der echten Mediengröße (seda bleibt ohne Laden bei Bedarf) | Messung Woche 7 | – |
| O-19 | Ausnahme vom Rücktritt für individuell konfigurierte Server und Pakete? | WKO | V-05 |
| O-20 | „200 km“: Luftlinie oder Straßenkilometer | intern | – |
| O-21 | Qualifizierter Zeitstempel (eIDAS) für Tagessiegel zusätzlich zur Veröffentlichung? | intern | – |
| O-22 | Angebot und Vertrag mPAY24 (eps, Karten, Wero, Gebühren, Testsystem) | mPAY24 | V-02 |
| O-23 | ARGE Elektroaltgeräte Versandhandel | WKO | V-05 |
| O-24 | Schnittstelle zum Ticketsystem (API, Anmeldung, Felder) | intern | – |
| O-25 | BMD: Import auslösbar? Rückmeldung maschinell? Brücke auf dem BMD-Server? | BMD, Steuerberatung | V-01 |
| O-26 | Eigenes Repository für die BuErf-Brücke | intern | – |
| O-27 | ~~Umsatz „bis 100.000 €“ pro Tag oder pro Jahr?~~ **Geklärt 6.12.2026: pro Jahr.** Kleinstunternehmen-Ausnahme im BaFG greift für den Online-Shop (Dienstleistung); WCAG 2.2 AA bleibt freiwilliges Ziel | Wolfgang Preier | erledigt |
| O-28 | GISA-Auszug ablegen; Wortlaut der Gewerbe prüfen (Handel, IT-Dienstleistung, Vermietung) | intern | – |
| O-29 | Domain des Shops und Namen der Unteradressen | intern | Woche 1 |
| O-30 | Aus welchen Netzen ist `admin.<shop>` erreichbar (Büro-IP, Starlink, mobil)? | intern | Woche 5 |
| O-31 | Signierte MCP-Bestellschnittstelle für Firmen: Verfahren, Freigabe je Firma | intern | nach Start 2 |
| O-32 | Entsperren des Signierdienstes beim Start: Eingabe oder virtuelles TPM des Clusters | intern | Woche 2 |
| O-33 | Marktpreis-Quellen: Nutzungsbedingungen und `robots.txt` je Quelle, offizielle Schnittstellen | intern, ggf. Anwalt | Woche 15 |
| O-34 | Etikettendrucker (Modell) | intern | Woche 10 |
| O-35 | Stundensatz und Verfahren der Datenlöschung; Löschnorm | intern | Woche 13 |
| O-36 | PDF/A-Stufe (2b oder 3b), E-Rechnung eingebettet oder getrennt | Test Woche 3 | – |
| O-37 | Peppol-Zugangspunkt (Anbieter, Kosten) | intern | V-14 |
| O-38 | Mietgeräte und Leasing: Anlagenbuchhaltung, Leasingart (Operating/Finanzierung), Bewertung Inventur | Steuerberatung | V-11 |
| O-39 | OSS: Registrierung, Meldeweg, Quelle der Steuersätze | Steuerberatung | V-11 |
| O-40 | Übernahme bestehender Kunden, Nummernkreise, offene Posten, laufende Verträge | Steuerberatung, intern | V-11 |
| O-41 | Code-Signing der Admin-App ohne eigene PKI (öffentliches Zertifikat, Trusted Signing) | intern | V-16 |
| O-42 | entfällt (kein VPN, Vorgabe 6.12.2026) | – | – |
| O-43 | CRA: Hersteller trotz Open Source, Pflichten für die eigene Software | intern, WKO | – |
| O-44 | Open-Source-Lizenz (z. B. AGPL-3.0 oder Apache-2.0) | Wolfgang Preier | Woche 1 |
| O-45 | Leasing an Firmen: Gewerberecht und Bankwesengesetz (Finanzierungsleasing) prüfen; Leasing an Privat ausgeschlossen | WKO | V-05 |
| O-46 | Impressum auf ppc.at: Link auf die abgeschaltete OS-Plattform entfernen, Angaben an den Shop anpassen | intern | sofort |
| O-47 | ~~HSTS und Sicherheits-Header für `www` und `medien`~~ **erledigt 6.12.2026**: sedat 0.2.1 bis 0.2.4 | – | erledigt |
| O-48 | ~~Aufteilung der Zahlarten~~ **erledigt 6.12.2026**: Karten und eps über mPAY24, Apple/Google Pay über Stripe | – | erledigt |
| O-49 | Rücktritt nach Kartenzahlung ohne Zustimmung zur Überweisung: wie ohne Erstattung über den Anbieter lösen (§ 14 Abs 1 FAGG); Formulierung der Vereinbarung | Rechtsprüfung | V-09 |
| O-50 | Technik der Kunden-App (Empfehlung: SwiftUI und Jetpack Compose mit Rust-Kern) | Wolfgang Preier | Woche 16 |
| O-51 | Windows und Mac: nur Webseite, installierbare Web-App oder eigene App (Empfehlung: installierbare Web-App) | Wolfgang Preier | Woche 14 |
| O-52 | Apple-Regeln für Software-Abos und Hosting in der App (In-App-Kauf nötig oder nicht) | Apple, Rechtsprüfung | V-17 |
| O-53 | ~~Zustellfunktionen nativ oder PWA~~ **entschieden 6.12.2026: native PPC-App mit Rolle Zusteller**, PWA nur als Notweg | – | erledigt |
| O-54 | GPS- und Zeiterfassung bei Mitarbeitern: Betriebsvereinbarung bzw. Zustimmung (§ 96a ArbVG, § 10 AVRAG) | Rechtsprüfung | vor dem ersten Mitarbeiter |
| O-55 | Routenplaner für die Ankunftszeit: selbst betrieben (OSRM oder Valhalla mit OpenStreetMap) | intern | Woche 21 |
| O-56 | Paketversand: eigenes Etikett des Paketdienstes und Gefahrgutzeichen (Lithium-Batterien) neben dem QR-Etikett | Paketdienst, WKO | V-06 |
| O-57 | Mac für den iOS-Simulator im Gesamttest (Mac mini im Rechenzentrum oder gemieteter Mac) | Wolfgang Preier | Woche 17 |
| O-58 | Umschaltung PostgreSQL bei Ausfall: pg_auto_failover oder Hochverfügbarkeit des Proxmox-Clusters | intern | Woche 16 |
| O-59 | Eigenes Repository `PPCShopTest` und eigenes Projekt für den Gesamttest anlegen | Wolfgang Preier | Woche 1 |

Entfallen gegenüber 0.4.1: O-10 (Hosting bei Malama, das Rechenzentrum stellt PPC selbst), O-11, O-16, O-17 (Barcode-Erkennung, jetzt eingebundene Bibliothek).
