# Änderungen

Ab Fassung 1.0.1 gilt: Jede Änderung, gleich von wem sie kommt (Wolfgang Preier oder weitere Prüfer), wird hier mit Wer, Was und Wann dokumentiert und bekommt die nächste Versionsnummer (Patch + 1).

## 1.0.1 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (6.12.2026, 23:52 Uhr). Freigabe zum Zusammenführen in `main` durch Wolfgang Preier; der Plan geht jetzt mehrere Tage in die Prüfung durch Wolfgang Preier und weitere Personen.
- **Version:** von 0.5.5 auf **1.0.1** (1.0.0 nicht vergeben); erste Fassung in `main` seit 0.5.1.
- **Zustellung** (O-20 geklärt): Zustellung durch PPC ab **100 € netto** im **Zustellgebiet** (rund 200 Straßenkilometer oder 2,5 Stunden durchschnittliche Fahrzeit um Pilgersdorf); darunter **ausnahmslos Paket** mit Kosten; **Nahbereich** (30 km oder 30 Minuten) auf Anfrage des Kunden und nach Bestätigung durch den Admin kostenlos, nicht verrechnet und ohne Leistungsnachweis. Drucker, PCs, Laptops, Server nur im Zustellgebiet (O-68 geklärt).
- **Mail-Bestellungen** bleiben Warenkorb-Entwürfe; der Admin wird über jede Mail-Bestellung informiert.
- **Hosting als Dienstleistung** bleibt im Shop; Kalkulation später auf Basis der Kosten des Rechenzentrums in Wolkersdorf (O-62).
- **KI:** bleibt lokal, mit oder ohne GPU (O-65); Programmieren und Gestalten online.
- Szenarien LIE-20 bis LIE-24 und VK-21; Diagramme mit Versionsangabe 1.0.1.

## 0.5.5 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (Entscheidungen vom 6.12.2026, 23:33 Uhr).
- **Sätze** (O-35): PC-Support 105 €/h, Datenlöschung 105 € je Datenträger, Entsorgung ab 10 kg 50 €, alles netto zzgl. USt.
- **Lizenz** (O-44): Apache-2.0 für Code, CC0 1.0 für Dokumentation, CRA-Seite und Rechtshinweise; ShopPlan steht jetzt unter CC0, PPCShop unter Apache-2.0 mit CC0 für Dokumentation.
- **sedat** (O-60): zentraler Eingang; Wolfgang baut sedat zum sicheren n:m-IP-Frontend-Proxy aus (O-61, V-18).
- **Kunden-App** (O-50): SwiftUI und Jetpack Compose, über API bzw. MCP austauschbar.
- **Neue Kapitel:** [34 KI im Shop](docs/34-ki-lokal.md) (lokales Modell mit ollama, RAG, KI-Suche, Agenten) und [35 Verkaufs- und Firmenfunktionen](docs/35-verkauf-firmenfunktionen.md) mit allen Entscheidungen zu SV-01 bis SV-24.
- **Zeitplan:** Wochen 22 bis 24 und Start 4 (Verkaufs- und Firmenfunktionen); Grundlagen (Läger, Zusatzleistungen, Staffeln, Kontobestätigung, Ablaufansicht, Servicezeiten) in den Wochen 4, 5, 8 und 9; Vorlaufpunkte V-21, V-22.
- **Neue offene Punkte:** O-65 bis O-69; neue Szenarien KI-01 bis KI-08 und VK-01 bis VK-20; Rechtstexte R-16 bis R-18; Datenschutz um Kontobestätigung, WhatsApp, Angebotsanfrage, KI-Suche und Bewertungen ergänzt.

## 0.5.4 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (Vorgaben vom 6.12.2026, 20:15 Uhr, und „O-26 PPCBuErf ist angelegt“).
- **Neue Kapitel:** [28 Eingang und sedat-Cluster](docs/28-eingang-sedat-cluster.md) (Bewertung sedat zentral oder getrennt, Empfehlung drei sedat-Instanzen, sedat 0.3 als n:m-Cluster, Routendienst Valhalla), [29 Transparenz und CRA](docs/29-transparenz-cra.md) (öffentliche Seite ohne Anmeldung, Update-Aufzeichnung, Rechtsquellen nur als Verweis, Lizenzvergleich AGPL/Apache), [30 Lokale Sicherung](docs/30-lokale-sicherung.md), [31 Schnittstellentests und Risiko](docs/31-schnittstellentests-risiko.md), [32 Selbstangriff und Sicherheit](docs/32-selbstangriff-sicherheit.md), [33 Überwachung und Statusseite](docs/33-ueberwachung-statusseite.md).
- **Entschieden:** O-07 (Defekt-Zuschlag 10 % inkl. USt, USt trägt PPC), O-12 (`tokio-postgres`), O-13 (PQC zuerst, klassischer Rückfall gezählt), O-19 (Pakete nur für Firmen), O-26 (`PPCBuErf` angelegt), O-34 (DYMO LabelWriter 5XL am LAN), O-36 (PDF/A-3b mit eingebetteter E-Rechnung), O-37 (ecosio mit API), O-38 (keine Miete, kein Leasing; O-45 entfällt), O-41 (DigiCert oder GlobalSign), O-51 (installierbare Web-App), O-52 (App regulär, Bestellen nur mit Konto), O-55 (Valhalla), O-57 (Mac mini), O-58 (PostgreSQL ohne automatisches Umschalten), O-59 (`ShopTest`).
- **Sätze:** PC-Support 105 € je Stunde; Datenlöschungspauschale je Datenträger und Entsorgungspauschale ab 10 kg eingeführt, Beträge offen (O-35).
- **E-Rechnung:** eingebettet (Factur-X und ebInterface 6.1), Peppol über ecosio auch für den Bund, Eingangsrechnungen über Peppol; Stand ViDA und österreichische Rechtslage eingearbeitet.
- **Recht:** Rechtsregister um Data Act, Recht auf Reparatur, Ökodesign, NIS-2 und DSA ergänzt (O-64).
- **Neue offene Punkte:** O-60 bis O-64; neue Vorlaufpunkte V-18 bis V-20; neue Szenarien EIN, OFF, SPI, RAU, DRU, ANG, MON, BEL-08; Testebenen 11 (Rauchtest) und 12 (Gesamttest).

## 0.5.3 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (Vorgaben vom 6.12.2026, 15:51 Uhr, und Entscheidung O-53).
- **sedat 0.2.4** setzt Sicherheits-Header und Antwort-Header je Route: O-47 erledigt, `Cache-Control` über sedat.
- **Rechtstexte** sind heruntergeladen (Drive, `recht/texte`).
- **Journal:** Chargennummer oder ersatzweise Eingangsdatum mit Uhrzeit und Lieferant; neue Ereignisse für Eingangskontrolle, Schadensentscheidung, Bestellfreigabe, Kontolöschung, Zustellungsstorno, Rückgabe per Etikett.
- **Wareneingangskontrolle** mit Datum, Uhrzeit, Kontrolleur, Anmerkung; bei Schaden RMA, Entsorgung, abgepreist oder unverändert weiterverkaufen (B-Ware mit gesonderter Zustimmung).
- **Gestehungspreis** = effektiver EK + Zoll + Transport + Paketsteuer; keine Lager- oder internen Kosten.
- **Kundenguthaben** wieder vorhanden, normalerweise Rücküberweisung aufs Bankkonto, nie Erstattung über mPAY24 oder Stripe; **Bestellgrenze** 1.000 € je Kunde mit Freigabe darüber; Karten und eps über mPAY24 (O-48 erledigt).
- **Kontolöschung** auf Wunsch sofort, Zuordnung `customer_ref` gelöscht, Journal bleibt lesbar; nur Pflichtbelege bleiben.
- **Zustellung:** native PPC-App mit Rolle Zusteller (O-53 entschieden), Zusteller-ID mit Geräteschlüssel, Passwortsafe, Zeiterfassung mit GPS, Standort alle 5 Minuten, Live-Verfolgung mit Alarmen, festes QR-Etikett am Paket mit Pinguin-Logo als einzige Etikettenart; Woche 21.
- **Neue Kapitel:** [26 Gesamttest](docs/26-gesamttest.md) (eigenes Repository `PPCShopTest`), [27 Skalierung n:m](docs/27-skalierung-nm.md) mit Diagramm 10.

## 0.5.2 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (Vorgaben vom 6.12.2026, 01:37 Uhr).
- **VPN:** jede Art von VPN aus dem Plan entfernt (auch OpenVPN, O-42 entfällt).
- **Kunden-App:** neues Kapitel [25](docs/25-kunden-app.md), native App für iPhone und Android (Empfehlung SwiftUI und Jetpack Compose mit Rust-Kern, O-50), Bewertung Windows/Mac (Empfehlung installierbare Web-App, O-51), Wochen 17 bis 20, Start 3, Szenarien APP-01 bis APP-09, Vorlaufpunkt V-17.
- **seda:** bleibt unverändert im Stand 0.2.4; Liste S-01 bis S-23 entfällt; Tabelle, was fehlt und wie der Shop damit umgeht; offener Punkt O-47 (HSTS).
- **Zahlung:** Stripe, mPAY24, SEPA-Lastschrift direkt, Direktüberweisung direkt; Gutschriften und Erstattungen nur aufs Bankkonto, kein Kundenguthaben; Zustimmung nach § 14 Abs 1 FAGG bei Kartenzahlung (O-49); Szenarien ZAH-12, ZAH-13, RUE-03/06/07 angepasst.
- Review 0.0.4 mit Vergleich der europäischen Shopsysteme (Abschnitt 11).

## 0.5.1 – 2026-12-06

- Wer: Claude (Opus 5.5), beauftragt von Wolfgang Preier (6.12.2026).
- Alle Nennungen der Steuerberatung mit Namen entfernt („Steuerberatung“); das Helpdesk-Produkt heißt jetzt neutral „externes Ticketsystem“.
- O-27 geklärt: Umsatz bis 100.000 € pro Jahr; Folgen für Umsatzsteuer und Barrierefreiheit in 01, 18, 23, 24.
- Diagramme neu erzeugt; Bilder der archivierten Fassung 0.3 entfernt (enthielten den Namen), Bildverweise im Archiv durch Hinweis ersetzt.
- Review auf 0.0.3.

## 0.5.0 – 2026-12-05 (Entwurf zur gemeinsamen Durchsicht)

Neufassung nach dem [Review 0.0.1](review/shopplan-review.md) und den Entscheidungen von Wolfgang Preier vom 5.12.2026. Versionierung ab jetzt Major.Minor.Patch.

- **Eingang:** sedat nur noch vor seda. APIs und MCP laufen als eigene Dienste mit eigenem TLS-Eingang (`sedat-kern`, Klon der sedat-Bausteine): `ppc-edge` mit Modulen, `ppc-payhook` und `ppc-mcp` getrennt (E-02).
- **Keine eigene PKI, kein VPN:** Let's Encrypt, Passkeys, private Geheimnisse; WireGuard entfällt, OpenVPN mit PQC nur bei Bedarf.
- **Journal:** Postausgang mit synchroner Quittung (E-01), Signierdienst auf eigener VM (E-05), öffentliche Siegel, `ppc-verify` quelloffen.
- **Seiten:** Layout-Vertrag mit askama (E-03), Liquid als spätere gemeinsame Sprache; seda 0.3 ohne Laden bei Bedarf, zwei Prozesse (E-13), Lückenliste S-01 bis S-13.
- **Admin:** WPF strikt über Admin-API und Admin-MCP, jede Änderung per Passkey (E-04).
- **Zustellung:** PWA nur online, Passkey, Übergabe per QR-Code oder Abstellen mit Foto (E-06).
- **Zahlung:** SEPA-Lastschrift und Erstattungen über EBICS, Stripe, EPC-QR mit Rabatt; Rabatte je Zahlart, Artikel, Gruppe und Kunde; Mahnwesen und Sperren. Mollie nur Reserve.
- **Neue Kapitel:** 19 Abos und Hosting, 20 Kundenkonto, 21 Marketing (Newsletter, Alarme, Feeds, Crawler), 22 Datenschutz und Statistik ohne Cookies, 23 Gestaltung, 24 Rechtstexte (R-01 bis R-39).
- **Belege:** PDF/A mit Typst, E-Rechnung (ebInterface, Peppol) ab Start (E-08); EU-OSS.
- **Support:** Tickets im externen Ticketsystem, im Shop nur Stub-Schnittstelle (E-11).
- **Weiteres:** Pakete aus Produkten, Kompatibilitätsprüfung, Lieferprognose, Preisvergleich-Feeds und Marktpreis-Crawler, Datenlöschung und Entsorgung, Mengengerüst, Open Source.
- **Plan:** Woche 0 bis 16 mit drei Startstufen, Vorlaufpunkte V-01 bis V-16, offene Punkte O-01 bis O-46.
- Kapitel 04 heißt jetzt `04-dienste-api-mcp.md` (vorher `04-formulare-bridges.md`).

## 0.4.1 – 2026-12-05

- `recht/herunterladen.ps1`: Abbruch „Datei wird von einem anderen Prozess verwendet“ behoben (Sync-Client von Google Drive sperrt MANIFEST.tsv). Manifest wird jetzt einmal am Ende über eine Temp-Datei geschrieben, gesperrte Zugriffe werden wiederholt, ein Manifestfehler löscht keine Downloads mehr. Läuft mit Windows PowerShell 5.1, vorhandene Dateien werden übersprungen (`-Erneut` lädt neu).
- `recht/herunterladen.sh`: gleiche Logik (Überspringen, `--erneut`, Manifest am Ende).

## 0.4 – 2026-12-05

- **Datenbank und Cache:** PostgreSQL statt Microsoft SQL Server, Redis als Cache (Valkey gleichwertig). Begründung in `docs/05`.
- **Journal-Schutz:** Rollen, Trigger und Event-Trigger, auf PostgreSQL 16 geprüft.
- **Zahlung:** Stripe zusätzlich zu Mollie, gemeinsamer Zahlungsadapter, EPC-QR-Überweisung, Vergleich österreichischer Anbieter.
- **Zustell-App:** PWA statt .NET MAUI (JavaScript ist erlaubt).
- **Support:** Tickets, Mails, Auftrags- und Sendungsverfolgung, optionaler KI-Assistent mit Kennzeichnung.
- **MCP:** `ppc-mcp` (öffentlich) und `ppc-test-mcp` (nur Staging).
- **Tests:** vollständiges Testkonzept, Szenarienkatalog, Testclient, KI-Prüfprompt.
- **Recht:** Rechtsregister mit neuen Pflichten (GPSR, Ladegerät, EmpCo, Widerrufsbutton ab 1.10.2026, CRA, PHG 2026, Paketsteuer nicht anwendbar) und Download-Skripten für die Originaltexte.
- **BMD:** BuErf-Spezifikation mit PDF-Verknüpfung, Entwurf der BuErf-Brücke.
- **Zertifikate:** Umstieg auf Merkle Tree Certificates von Let's Encrypt (2027). sedat-PQC wird von PPC umgesetzt.
- **Plan:** Umsetzung in 12 Modulwochen mit Vorlaufpunkten bei Partnern; Sicherheitsprüfung durch PPC.

## 0.3 – 2026-12-05

Eigenbau mit SQL Server, Valkey, MAUI-Zustell-App (archiviert unter `archiv/`).

## 0.2 – 2026-12-05

Shopware 6 CE mit eigenen Kerndiensten (Google Drive, verworfen).

## 0.1 – 2026-12-04

Odoo mit KI-Hilfsmodul (verworfen).
