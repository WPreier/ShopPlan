# 17 Umsetzungsplan

![Umsetzungsplan](../diagramme/07_umsetzungsplan.png)

Aktuelle Kapazitätsplanung, KI-Review-Governance und Partnerabhängigkeiten siehe [52](52-beratung-terminplan.md) und [54](54-tiefenpruefung-benchmark-ki-plan.md). CRA-Meldebereitschaft von Wolfgang Preier am 17.12.2026 als erledigt bestätigt. Technische Probe [P-01](51-abnahme.md) und O-43 separat führen.

**Vertriebsfreigaben gemäß [53](53-vertriebsphasen.md)** · Phase 1 nur persönlich freigeschaltete Direktkunden auf Rechnung. Phase 2 zusätzlich angemeldete Firmen mit Rechnung, Direktüberweisung, SEPA-Lastschrift und Kreditkarte über Stripe. Phase 3 zusätzlich Laufkundschaft und Privatkunden mit Direktüberweisung und SEPA-Lastschrift ohne Online-Limit sowie Karte, Klarna und PayPal über Stripe bis einschließlich 1.000 € brutto je Bestellung. Ältere Verweise auf Stufe 1 meinen die geschlossene Freigabe ab 1a, Firmenfunktionen folgen in 1b. Stufe 2 entspricht Phase 3.

## Arbeitsweise

Der Code wird mit KI-Werkzeugen (Cursor, Claude, ChatGPT) geschrieben; Programmieren und Gestalten geschieht online, die KI im Betrieb des Shops bleibt lokal ([34](34-ki-lokal.md)). Ein Modul durchläuft in **einer Woche** Code, Einheiten- und Modultests, Praxistest auf Staging und Prüfung auf Sicherheitsfehler. Gegenüber 0.4.1 ist der Umfang deutlich größer (Verträge, SEPA, OSS, Pakete, Marktpreise, Marketing, Belegvorlagen, seda 0.3). Daraus werden **16 Modulwochen** plus eine Abstimmungswoche, dazu die Wochen 17 bis 21 für Zustellung im Browser, KI, Firmenfunktionen und Servicedienste. **Die Handy-Apps sind auf später verschoben** (Vorgabe 7.12.2026, [25](25-kunden-app.md)); ihre vier Wochen kommen erst nach Start 5 und nur bei Bedarf. Weil seda unverändert bleibt, entfällt die seda-Arbeit in Woche 7. Erfahrungswert aus dem Review: Mit Puffer ist eher mit dem Anderthalbfachen zu rechnen.

Was keine KI verkürzt, sind Antworten und Freigaben von Partnern. Die Vorlaufpunkte starten deshalb sofort.

## Vorlaufpunkte (ab Woche 0, parallel)

| Nr. | Partner | Was | benötigt für |
|---|---|---|---|
| V-01 | Steuerberatung | Importmodell, Kontenplan, Steuercodes, Übergabeweg, Testmandant (O-01, O-05, O-07) | Woche 6, Start 0 |
| V-02 | Stripe (Karte für Firmen ab Phase 2; Klarna, PayPal ab Phase 3) | Identitätsprüfung, Vertrag, Testkonto; klären, ob Stripe für PPC in Österreich Klarna und PayPal freischaltet und welche Klarna-Varianten (O-107); Rückmeldungen, Abrechnung und Erstattung | vor Phase 2 |
| V-03 | ~~mPAY24~~ | entfällt: Kreditkarten auch für Firmen über Stripe (O-108, 16.12.2026); V-02 muss deshalb schon vor Phase 2 erledigt sein | – |
| V-04 | Sparkasse | EBICS-Vertrag (camt.053/054, pain.001, pain.008), INI-Brief, Konditionen Lastschrift (O-14); **erst 2027**, bis dahin Dateiaustausch über George (O-87) | 2027 |
| V-05 | WKO | PPWR, Werkverkehr, ARGE Versandhandel, Verpackungslizenz, § 18 FAGG (O-03, O-04, O-08, O-19, O-23) | Start 1 und 2 |
| V-06 | Paketdienst | Vertrag und Schnittstelle (O-15); **Schnittstelle erst 2027**, bis dahin Geschäftskundenportal (O-87); Vertrag vor Stufe 2 | Vertrag vor Stufe 2, Schnittstelle 2027 |
| V-07 | FinanzOnline | Webservice-Benutzer für UID-Abfrage; OSS-Registrierung vorbereiten | Woche 9 |
| V-08 | Objektspeicher | MinIO lokal, externe Kopie bei einem EU-Anbieter mit Object Lock Compliance, sieben Jahre. SD-03 und Wiederherstellung an beiden Zielen nachweisen. | vor Stufe 0 |
| V-09 | Rechtsprüfung | Entwürfe aus [24](24-rechtstexte.md) prüfen lassen; Abgleich des Rechtsregisters mit den Originaltexten | Start 1 |
| V-10 | Distributoren | Zugänge und Formate (PPC selbst) | Woche 4 |
| V-11 | Steuerberatung | OSS, Inventurbewertung, Belegformate (O-39 für OSS) | Woche 6, Woche 11 |
| V-12 | Rechtstexte | Entwürfe erstellen (AGB Privat und Firma, Hosting-Bedingungen, AV-Vertrag u. a.) | V-09 |
| V-13 | OeNB | Gläubiger-Identifikationsnummer für SEPA-Lastschrift | Woche 11 |
| V-14 | E-Rechnung | Registrierung bei E-Rechnung.gv.at (USP); **ecosio**: Vertrag, API-Zugang, Testteilnehmer im Peppol-Testnetz (O-37) | Woche 3 |
| V-15 | Preisportale | Händlerkonten Geizhals, idealo, Google Merchant Center | Woche 14 |
| V-16 | Code-Signing | OV-Zertifikat bei DigiCert oder GlobalSign bestellen (Validierung der Firma dauert Tage bis Wochen) (O-41) | Woche 5 |
| V-17 | Apple, Google | D-U-N-S-Nummer, Apple Developer Program und Google-Play-Konsole als Organisation; Mac mini kaufen (O-57) | **später** (mit der App) |
| V-18 | sedat (Wolfgang) | Ausbau zum n:m-IP-Frontend-Proxy: **erledigt** (historisch 0.2.10, Quellstand jetzt 0.3.1 laut Kapitel 28, [28](28-eingang-sedat-cluster.md)); S-07 derzeit nicht umgesetzt, ein aktiver Knoten plus Failover (O-86) | erledigt |
| V-19 | Externer Anbieter | kleine VM in der EU für Statusseite und Proben (O-63) | Woche 7 |
| V-20 | Wolfgang Preier | PC für die lokale Sicherung einrichten, `ppc-spiegel` täglich, zwei verschlüsselte externe Datenträger ([30](30-lokale-sicherung.md)) | Woche 1 |
| V-21 | Meta | WhatsApp-Business-Konto und Nummer für die Kontobestätigung (O-69) | Woche 8 |
| V-22 | Hardware | GPU für die KI-VM, falls gewünscht (O-65; die KI bleibt lokal, mit oder ohne GPU) | Woche 18 |
| V-23 | Rechtsprüfung | AGB-Vorlagen beschaffen (WKO-Muster bzw. AGB-Generator, [24](24-rechtstexte.md)); fehlende Rechtsquellen nachladen (O-64, O-73: **erledigt 8.12.2026**) | sofort, für V-12 |
| V-24 | austro mechana, EDM | Speichermedienvergütung und Herstellerpflichten bei Bezug aus dem Ausland klären (O-74) | Start 1 |

## Ab 1.0.5: Stufen nach Abnahmekriterien statt fester Wochen

Die Prüfung von 1.0.4 (RV-011) hält den Zeitplan für zu optimistisch. Das stimmt: Nicht der Code kostet die Zeit, sondern Integration, Fehlerfälle, echte Partnertests, Abnahmen durch Steuerberatung und Bank, Rechtsprüfung und Wartung. KI beschleunigt das Schreiben, ersetzt aber keine dieser Abnahmen.

**Deshalb gilt ab 1.0.5:**
1. Die **Modulwochen** unten bleiben als **Reihenfolge und Mindestaufwand**.
2. **Planwert = Modulwochen × 2** (Integration, Fehlerfälle, Teststufen T2 und T3 aus [41](41-architektur-sicherheit-pruefung.md)); dazu die Wartezeiten der Partner. Für alle 24 Modulwochen (0 bis 21 und H1, H2, seit 1.0.10) ergibt das rund **48 Wochen** bis Stufe 5, bei einem Entwickler.
3. Eine Stufe beginnt erst nach **betrieblicher Freigabe**: Die zugehörigen Abläufe, Rechtspflichten, Sicherungen und Fehlerfälle sind nachweislich beherrscht (Abnahmekriterien unten, alle Szenarien grün, Wiederherstellung geübt).

| Stufe | Inhalt | Abnahmekriterien (Auszug) |
|---|---|---|
| **0 Fundament und interne Auftragsabwicklung** | Datenmodell, Journal, Preise, Belege, BMD, Sicherung und Wiederherstellung | Hash-Vektoren bestanden (Kap. 40); Testimport bei der Steuerberatung fehlerfrei; Wechsel auf D2 und Wiederherstellung aus D3 je einmal geübt; Löschregister nachgespielt (DSG-05) |
| **1a · Phase 1 Direktkunden** | Geschlossener Webshop, persönliche Freigabe, nur Rechnung, Kundenakte, persönliche Lieferung | Rechnung bis BMD, E-Rechnung über ecosio (T3), Admin-Stufen 3 und 4, alle für zugelassene Kunden nötigen Rechtstexte, Rückabwicklung und Sicherheitsprüfung |
| **1b · Phase 2 Firmen** | Registrierung, Anmeldung, Rechnung, Direktüberweisung, SEPA-Lastschrift, Kreditkarte über Stripe | Firmenprüfung, Bank und Stripe mit Zahlung und Rückabwicklung (T3), Phase 1 erneut geprüft |
| **2 · Phase 3 öffentlicher Webshop** | Laufkundschaft und Privatkunden, Direktüberweisung, SEPA-Lastschrift, Karte, Klarna und PayPal über Stripe, Limit gemäß [53](53-vertriebsphasen.md) | Je Zahlungsweg Zahlung und Erstattung (T3), Grenztests, Widerrufsbutton, Kap. 32 getestet, BaFG-Rolle geklärt, Phasen 1 und 2 erneut geprüft |
| **3 Logistik und Automation** | QR-Etiketten (zwei Referenzarten), Zustellseite, Routen, Lieferstatus, Lieferantenimporte | DSFA Standort (V-30); gedrucktes Etikett gescannt (ETI-05); Übergabecode in drei Browsern |
| **4 Firmenfunktionen und lokale KI** | Budgets, Freigaben, Listen, Abos, Konfigurator, Assistenz | KI-Prüfsatz mit strukturierter Prüfung bestanden; Shop läuft mit abgeschalteter KI vollständig |
| **5 Erweiterte Servicedienste** | Anlagenverzeichnis, Nachbestellung, danach Erweiterungskatalog ([43](43-erweiterungskatalog.md)) | Prüfpaket mit lokalem Prüfprogramm; Bedingungen R-46 veröffentlicht |

Die alten Startnummern 0 bis 5 entsprechen diesen Stufen. Die Wochenangaben „nach Woche …“ unten sind Mindestwerte.

## Rechtliche Nachprüfungen (neu in 1.0.5)

| Nr. | Thema ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 11) | benötigt für |
|---|---|---|
| V-25 | Fristen je Dokumentart und Löschregeln ([39](39-datenklassen-loeschung.md)) mit Steuerberatung | Stufe 0 |
| V-26 | FAGG: Erstattung, Rücksendekosten, Dienstleistungen ([42](42-geschaeftsregeln-ablaeufe.md)) | Stufe 2 |
| V-27 | USt: UID-Prüfung, OSS-Leistungsort und Schwelle | Stufe 1 |
| V-28 | BaFG für Shopdienst und Produkte getrennt mit V-09 prüfen | vor erstem betroffenen Angebot, ggf. Phase 1 |
| V-29 | CRA je Produkt: Hersteller, Händler, Einführer, Betreiber | Stufe 2 |
| V-30 | DSFA Standort der Zustellung, Beschäftigtendatenschutz | Stufe 3 |
| V-31 | Data Act und DSA für Hosting | vor Hosting im Shop |
| V-32 | NISG 2026 für RZ- und IT-Dienste | Stufe 1 |
| V-33 | Entsorgung: Rücknahmepflicht gegen entgeltliche Übernahme | Stufe 2 |
| V-34 | Passwortsafe: Vertrag, Haftung | Stufe 3 |
| V-35 | Bewertungsaufforderungen und Werbemails (§ 174 TKG 2021) | Stufe 4 |
| V-36 | freiwillige Gutschriften gegen Gewährleistung | Stufe 2 |
| V-37 | Lizenzen: CC0 nur für eigene Texte | sofort |
| V-38 | Gutscheine und Guthaben umsatzsteuerlich | Stufe 4 |
| V-39 | qualifizierter eIDAS-Zeitstempel für das Tagessiegel: Vertrauensdiensteanbieter wählen, Vertrag (O-21); Anforderungen als Vertrag SD-02 ([49](49-siegeldienste-vertraege.md)), provisorisch akzeptiert vom Simulator `tsa-sim` | Stufe 0 |
| V-40 | Produkthaftung neu (PHG 2026 nach RL 2024/2853; Begutachtung bis 12.11.2026, geplant ab 9.12.2026; Stand im RIS prüfen): eigene Software und Abos gelten als Produkt, PPC ist dafür Hersteller; Eigenbau-Geräte (O-85); Versicherung prüfen | Stufe 1 |
| V-41 | Recht auf Reparatur (BGBl I 60/2026, ab 1.10.2026): Verlängerung der Gewährleistung um ein Jahr bei Verbesserung (Kap. 10), Pflichten als Händler, wenn der Hersteller außerhalb der EU sitzt und kein Einführer da ist (Reparaturpreise veröffentlichen) | Stufe 2 |
| V-42 | Prüflabor: EMV- und Sicherheitsprüfung je Modellfamilie der Eigenbau-Geräte, Normenliste, Angebot ([44](44-herstellerpflichten-konformitaet.md)) | vor dem ersten Eigenbau-Verkauf |
| V-43 | Registrierungen: EDM (Elektrogeräte, Batterien, Verpackung), Sammel- und Verwertungssysteme, LUCID (Deutschland), Bevollmächtigte für weitere Länder ([44](44-herstellerpflichten-konformitaet.md), [45](45-ppwr-verpackung.md)) | Stufe 1 |
| V-44 | CRA: Einstufung je eigenem Produkt und Eigenbau-Gerät (Standard, wichtig Klasse I/II), Zugang zur ENISA-Meldeplattform, zuständiges CSIRT ([46](46-lieferkette-sicherheitsnachweise.md)) | Stufe 1, volle Pflichten 11.12.2027 |
| V-45 | Produkthaftpflicht- und Rückrufkostenversicherung als Hersteller (Geräte und Software) | Stufe 1 |
| V-46 | EUDR: betroffene Artikel (Papier, Holz) bestimmen, Angaben der Lieferanten einholen | 30.6.2027 |
| V-47 | Data Act: Informationen der Hersteller vernetzter Produkte (Drucker, IoT) für die Produktseite | Stufe 2 |
| V-48 | KI-VO: Wortlaut nach KI-Omnibus VO 2026/1744 abgleichen (Art 4, 50, Fristen), Verhaltenskodex der Kommission zur Kennzeichnung KI-erzeugter Inhalte einarbeiten, KI-Akte für `ppc-ki` anlegen (H-11), erste Schulung (H-14) ([44](44-herstellerpflichten-konformitaet.md) Abschnitt 8) | vor dem ersten KI-Einsatz, spätestens Stufe 1 |

**Hinweis (8.12.2026):** EBICS bei der Sparkasse (O-14) und Paketdienst (O-15) organisiert Wolfgang Preier 2027. SEPA-Lastschrift und Paketversand kommen deshalb frühestens 2027; bis dahin Überweisung, Stripe und eigene Zustellung.

## Modulwochen

| Woche | Modul | Inhalt | Abnahme |
|---|---|---|---|
| 0 | Abstimmung | aktuelle Planfassung (Nummer nur in der README) gemeinsam prüfen, offene Punkte O-28 ff. klären, Freigabe | Plan freigegeben |
| 1 | Fundament | Repositories (Workspace, `ShopTest`, `PPCBuErf`), Spiegel auf dem PC (`ppc-spiegel`), Rauchtest-Grundgerüst mit ersten Simulatoren, `ppc-probe` mit inneren Proben, CI-Schritte als Skripte unabhängig von GitHub, Transparenzseite `/offen/` (Grundgerüst, `security.txt`), Regeln für Skalierung (zustandslos, Idempotenz, Warteschlangen, Leiterwahl), Gesamttest-Grundgerüst, **Auslieferung mit Versionsverzeichnissen und Rückfall, Migrationsregel „erweitern, dann aufräumen“, vorwärtsverträgliche Journal-Ereignisse** ([36](36-release-zyklus-rueckfall.md)), Lizenz, CI (cargo-deny, Geheimnissuche, **reproduzierbarer Build auf zwei Bauumgebungen, eingebettete SBOM mit `cargo auditable`, CycloneDX, SLSA-Herkunft, signiertes Release-Manifest**, [46](46-lieferkette-sicherheitsnachweise.md)), `sedat-kern` aus sedat übernehmen, Let's Encrypt DNS-01 für alle Namen, PostgreSQL mit TLS (PQC) und Bereitschaftsknoten, Rollen, Staging; Test Windows-TLS (O-13) | Handshake X25519MLKEM768 an allen Eingängen und zur Datenbank; JOU-01 |
| 2 | Journal | geschützte Funktion `journal.buchen()`, ppc-ledger, ppc-signer, ppc-verify, Tagessiegel, WORM, öffentliche Siegel, Nummernkreise | JOU-01 bis JOU-05 |
| 3 | Belege | ppc-docgen mit Typst-Vorlagen (Rechnung, Gutschrift, Lieferschein, Bestätigung, Mahnung, Angebot), PDF/A, ebInterface 6.1, UBL; Mails über M-Con. **Stand 1.0.30: gebaut in PPCShop 0.8.0**, Mails und Peppol-Übermittlung offen | BEL-01 bis BEL-07 |
| 4 | Katalog, Import, Preis | Schemas, Pflichtangaben, Artikelgruppen, zwei Feeds, Zuordnung, Kalkulation, Rabatte inkl. Zahlart, Schutzregeln, Kompatibilitätsmerkmale, Lieferzeit-Historie; **Läger, Lagerorte, Distributoren als externe Lagerorte** (SV-16), **Zusatzleistungen je Artikelgruppe** (SV-17), Staffelpreise ab 11 Stück (SV-09) Seit 1.0.18: Lieferantenkategorien, Lagerregel je Artikel, Auswahlregel, virtueller Distributor in ShopTest ([48](48-admin-aufgaben-lager-lieferanten.md)). **Stand 1.0.29:** Kern gebaut (PPCShop 0.5.0 bis 0.6.0), Rest siehe unten. | IMP-01 bis IMP-03, KOM-01; 20 Produkte kalkuliert |
| 5 | Admin-App Grundgerüst | Admin-API, Admin-MCP, Passkey-Anmeldung und -Bestätigung, Katalog, Preise, Kunden, Aufträge auf Rechnung, Journal lesen; **Ablaufansicht** aus den Zustandsmodellen (SV-19) Seit 1.0.18: Startseite „Offene Punkte“ mit Ticket ([48](48-admin-aufgaben-lager-lieferanten.md)). | ADM-01 bis ADM-03 |
| 6 | Buchführung, Bank | ppc-buerf, Testimport bei der Steuerberatung, ppc-bank (camt-Abgleich), offene Posten, Skonto, Steuer-Regeltabelle, OSS-Grundlage | BUE-01 bis BUE-03, ZAH-07 bis ZAH-09 → **Start 0: interne Auftragsabwicklung** (Direktkunden, Rechnung, E-Rechnung, Journal, BuErf) |
| 7 | Seiten | seda 0.2.4 einrichten (zwei Instanzen), externe Status-VM und `status.ppcshop.at`, ppc-sitegen, ppc-pubd, Layout-Vertrag, Produkt- und Paket-Template mit Pflichtblöcken, Medien (Bilder, 3D), Inhalte aus Markdown | KAT-01 bis KAT-09, SED-01 bis SED-05 |
| 8 | Konto | ppc-edge mit sedat-kern bzw. hinter sedat-dienste (O-60), Passkeys, Firmen und Firmenbenutzer, Kundenakte, Widerruf ohne Anmeldung, DSGVO, ALTCHA; **Kontobestätigung** (Admin, WhatsApp, UID; KI-Anruf später), mehrere Lieferadressen und Packstationen (SV-01, SV-23) | KON-01 bis KON-12, SEC-02, SEC-03 |
| 9 | Kasse | Warenkorb, Kasse, Pflichtinformationen, Zahlart-Rabatte, Lieferprognose, Kompatibilitätswarnung, UID Stufe 2, Bestellbutton, Bestätigung; Geräte nur komplett mit Einrichtung und Lieferung vor Ort (SV-17), Servicezeiten und Betriebsurlaub (SV-21); **Kassenstand mit Prüfsumme, Prüfkette K-01 bis K-20, Änderungsdialog, Fristenlauf und Reservierungen mit Ablaufzeit** ([47](47-ablaeufe-rueckfaelle.md)) Seit 1.0.18: Lieferantenwechsel bei Ablehnung, „kein Lieferant mehr“ mit Kundenmitteilung (RF-22 bis RF-31). | KAS-01 bis KAS-16, RUE-01 |
| 10 | Lieferung | Zustell-API, Paketseite und QR-Etikett mit Pinguin, **Zustellseite im Browser** (Grundfunktionen), Signierseite, **Zustellstaffel mit PLZ-Fahrzeittabelle und Anzeige im Konto**, Abstellen mit Foto, Touren, Lieferstörungen, Wareneingangskontrolle | LIE-01 bis LIE-05, LIE-08 bis LIE-10 → **Start 1a: Direktkunden ausschließlich auf Rechnung** |
| 11 | Verträge | Abos, Hosting, Colocation, Abrechnungslauf, SEPA-Mandate, pain.008, Rücklastschriften, Mahnwesen, Kunden- und Leistungssperre | VER-01 bis VER-08, SEP-01 bis SEP-04, MAH-01 bis MAH-04 |
| 12 | Online-Zahlung | 12a vor Phase 2 · ppc-pay, pay-stripe für Firmen-Kreditkarten, payhook und Simulator. 12b vor Phase 3 · im selben Plugin Karte, Klarna und PayPal für Private, harte Bruttogrenze, Überweisung und SEPA-CORE für Private. Jeweils Abgleich, Erstattungen gemäß Kapitel 42 und Rückbuchungen. | ZAH und PH je Zahlungsweg |
| 13 | Rückgaben, Support | Widerruf-Ablauf, Rückgabe, Entsorgung, Datenlöschung, Gutschrift mit Auszahlung, RMA, Ticketsystem-Stub, Zeitleiste | RUE-01 bis RUE-10, SUP-01 bis SUP-03, LIE-07 → **Start 2: Privatkunden online** |
| 14 | Marketing | Newsletter und Alarme mit Double-Opt-in, Preisvergleich-Feeds, Sitemap, strukturierte Daten, ppc-stats; installierbare Web-App für Windows und Mac (O-51) | ALA-01 bis ALA-06, MKT-01 |
| 15 | Pakete, Marktpreise | Paket-Editor vollständig, automatische Auspreisung, ppc-crawl mit ersten Quellen, Marktpreise in der Admin-App, Kompatibilität in Shop und Paket-Editor | PAK-01 bis PAK-04, MKT-02, MKT-03, KOM-02 |
| H1 | Herstellerpflichten und Nachweise (neu 1.0.10, **vor Woche 10**) | Herstellerakte (Schema `hersteller`), Modellfreigabe H-01, Bau und Serienprüfung H-02, Pflichtfelder und Pflichtblöcke im Katalog, Rückruf-Assistent, Regelungsradar, **Pflichtenkalender**; `ppc-vuln` (Feeds, SBOM-Bestand, VEX), `ppc-nachweis` (Sicherheitsakte, Update-Nachweise, Meldeformulare), Vorfall-Ablauf ([44](44-herstellerpflichten-konformitaet.md), [46](46-lieferkette-sicherheitsnachweise.md)) | HER-01 bis HER-12, LKS-01 bis LKS-14 |
| H2 | Verpackung (PPWR) (neu 1.0.10, **vor Woche 10**) | Schema `verpackung`, Packplatz mit Kartonvorschlag und Leerraum, Mehrwegkisten mit QR, Rücknahme, Registrierungen, Mengenmeldung, Jahresbericht ([45](45-ppwr-verpackung.md)) | PPW-01 bis PPW-12 |
| 16 | Paket, MCP, Gesamtprüfung | erster vollständiger Angriffstag je Angreifer und Wiederanlauf-Übung mit Stoppuhr ([32](32-selbstangriff-sicherheit.md)); Lasttest mit je zwei Edge- und App-Knoten (SKA-01 bis SKA-06), Paketdienst, ppc-mcp (anonym, Warenkorb vorbereiten, Ticket-Stub), OSS-Meldedaten, Inventur, Lasttest, KI-Gesamtprüfung, eigene Sicherheitsprüfung | LIE-06, MCP-01 bis MCP-03, OSS-01 bis OSS-03, alle A-Szenarien grün |
| 17 | Zustellung im Browser | Zusteller-ID mit Passkey, Standort alle 5 Minuten bei geöffneter Seite (Wake Lock), Live-Verfolgung mit Alarmen, Routendienst Valhalla mit OSM-Daten Mitteleuropa (Routing-VM), Passwortsafe mit Passkey-PRF, Zeiterfassung mit GPS und Übernahme in Rechnungen | LIE-11 bis LIE-18 → **Start 3: Zustellung und Live-Verfolgung** |
| 18 | Lokale KI | KI-VM (mit oder ohne GPU), ollama, Modellauswahl mit Prüfsatz, `ppc-ki`, pgvector, tägliche RAG, **KI-Suche** neben der klassischen Suche, Mailvorlagen per KI (SV-13, SV-20); **KI-VO (1.0.11): KI-Akte und Einstufung H-11, Hinweis und maschinenlesbare Kennzeichnung (Mail-Kopfzeile, XMP), Stichprobe H-12, Abschalten bei Fehler H-13** | KI-01 bis KI-05, HER-13 bis HER-18 |
| 19 | Firmen und Angebote | **Angebotsanfrage aus dem Warenkorb ohne Anmeldung** mit PDF und KI-Mail, **KI-Angebots-Konfigurator** ([37](37-servicedienste-ideen.md)), **Merk- und Bestelllisten** mit Nummer, **Budgets und Freigaben** (Freigaberecht je Account hinterlegt und im Konto angezeigt; Entscheider, Kunden-Admin und PPC-Admin gleichgestellt), **Mail-Bestellung** per KI als Warenkorb-Entwurf (SV-02 bis SV-05); Vergleichslisten (SV-11) nur Daten, Anzeige in der nächsten Version | VK-01 bis VK-10, KI-06 bis KI-10 |
| 20 | Verkaufshilfen | **Gutscheine und Aktionscodes**, **Bewertungen mit 1 bis 5 Pinguinen**, **Zubehör und Zusatzleistungen im gemeinsamen Block „passt dazu“** (Admin und KI, SV-10 = SV-17), Lagerbericht und Abwertung für das eine Lager; Lagerwahl und Inventur je Lager erst mit dem zweiten Lager (Umlagerung mit Transit ist seit PPCShop 0.6.0 gebaut) ([38](38-mehrere-laeger-aufwand.md)) (SV-08, SV-10, SV-12, SV-16, SV-17) | VK-11 bis VK-28, LAG-03 bis LAG-05 (LAG-01, LAG-02, LAG-06 erst mit dem zweiten Lager) → **Start 4: Verkaufs- und Firmenfunktionen** |
| 21 | Servicedienste | **Anlagenverzeichnis** (Geräte-Erfassung durch den Kunden, Unterstützungsende mit Quelle, Quartalsbericht PDF/A mit Siegel und Prüfseite, Angebotsentwürfe), **Zero-Touch-Nachbestellung** (Codes, mobile Bestellseite, Etikett) ([37](37-servicedienste-ideen.md)) | DZ-01 bis DZ-06, ZT-01 bis ZT-05 → **Start 5: Servicedienste** |
| später | Handy-Apps | iPhone- und Android-App nach [25](25-kunden-app.md), rund 4 Wochen, nur bei Bedarf | APP-01 bis APP-09 |

**Start 0** (nach Woche 6): Direktkunden werden in der Admin-App erfasst, Rechnungen und E-Rechnungen kommen aus dem System, das Journal läuft mit Siegeln, der erste BuErf-Monat geht an die Steuerberatung. Kein öffentlicher Shop.

**Start 1a** (nach Woche 10) setzt voraus: Testimport bei der Steuerberatung fehlerfrei, Rechtstexte geprüft, Verpackungslizenz geklärt, **Modulwochen H1 und H2 abgeschlossen, Registrierungen gültig (V-43), Eigenbau-Modelle nach H-01 freigegeben (V-42)**.

**Start 1b** nach Modul 11 und 12a setzt die Firmenprüfung und alle vier Firmenzahlarten voraus. **Start 2** nach 12b und 13 öffnet Phase 3 erst nach Zahlung, Rückabwicklung und Grenzproben für Karte, Klarna und PayPal. Relevante Teile aus Modul 13 für Rücktritt, Support und Korrekturen bereits vor dem ersten betroffenen Verkauf vorziehen.

**Jeder Start, jeder Monats-Release und jeder Umbau** setzt einen vollständig erfolgreichen Gesamttest voraus ([26](26-gesamttest.md)). **Fehlerbehebungen** folgen der risikobasierten Mindestprüfung aus Kapitel 36. Jedes Update lässt den Rückfall auf die Vorversion zu ([36](36-release-zyklus-rueckfall.md)). Vor Start 0 wird der Rückfall einmal getestet (REL-01 bis REL-06).

**Start 3** (nach Woche 17) setzt voraus: Passkey-PRF auf den Zusteller-Handys geprüft, Information zu Standort und Zeiterfassung (R-44) veröffentlicht.

**Start 4** (nach Woche 20) setzt voraus: KI-VM läuft (mit oder ohne GPU, O-65), Prüfsatz der KI bestanden, Regeln für Bewertungen und Gutscheine veröffentlicht (R-16, R-17), Buchung der Gutscheine mit der Steuerberatung geklärt (O-67).

**Start 5** (nach Woche 21) setzt voraus: Bedingungen Anlagenverzeichnis (R-46) veröffentlicht, Prüfseite für Siegel öffentlich, Preis des Abos festgelegt (O-70).

Die Wochen 18 bis 21 können vor Woche 17 gezogen werden, wenn Verkaufsfunktionen wichtiger sind als die Live-Verfolgung.

Verzögern sich Vorlaufpunkte, verschieben sich nur die Starttermine.

## Stand der Umsetzung (1.0.37, PPCShop 0.8.5, 16.12.2026)

Gebaut wird im Repository PPCShop; den Stand je Woche führt dort `docs/stufe-0.md`. Die Reihenfolge weicht ab: Woche 4 wurde vor Woche 3 gebaut, der Kern von Woche 5 (Admin-API) parallel zu Woche 3.

| Woche | Stand | gebaut (PPCShop-Version) | offen |
|---|---|---|---|
| 1 Fundament | teilweise | Workspace, Hash-Vertrag v1, `ppc-verify`, `journal.buchen()` (0.1.0); TLS mit X25519MLKEM768 zur Datenbank (0.1.1, braucht PostgreSQL 18 mit OpenSSL 3.5); CI-Schritte als Skripte, cargo-deny, Geheimnissuche, reproduzierbarer Build; CRA-Sicherheitsbericht wöchentlich (0.3.1) | `sedat-kern` mit dem ersten Dienst, `ppc-probe`, Auslieferung mit Versionsverzeichnissen und Rückfall, Rauchtest gegen alle Simulatoren, SLSA-Herkunft und signiertes Release-Manifest (Arbeitspaket AP-8), Test Windows-TLS (O-13); **später laut Wolfgang Preier (9.12.2026):** Let's Encrypt DNS-01, Staging, Bereitschaftsknoten D2 |
| 2 Journal | Kern fertig | `ppc-ledger`, `ppc-signer` (auch als Dienst, SD-01), Tagessiegel Ed25519 + ML-DSA-65 (0.2.0), Siegel-Seite und täglicher Timer (0.2.1), Nummernkreise und Zahlungsreferenz MOD 97 (`ppc-beleg`, 0.3.0), Zeitstempel RFC 3161 (SD-02) und WORM (SD-03) gegen die ShopTest-Simulatoren (0.3.0) | Migrationen als ADMIN_AKTION (AP-8), echte Anbieter TSA (V-39) und WORM (O-09), Nummernformat, Seite `/siegel/` mit sedat (Woche 7) |
| 3 Belege | Kern fertig | `ppc-docgen`: sechs Belegarten als PDF/A-3b aus Typst, ebInterface 6.1 und Factur-X eingebettet, Peppol-UBL getrennt, EPC-QR, Pflichtangaben, unveränderliche Ablage mit Hash im Journal und WORM, CI mit veraPDF und Schematron; BEL-01, BEL-02, BEL-06 (0.8.0, AP-2, [12](12-buchfuehrung-bmd.md)) | Mails über M-Con (BEL-03 bis BEL-05), `ppc-peppol` zu ecosio (BEL-07, BEL-08), Produktivanbindung des ShopLab-Vorlageneditors, Anzahlungs-, Teil- und Abo-Rechnungen |
| 4 Katalog, Import, Preis | Kern fertig | `ppc-preis`, `ppc-katalog` mit `ppc-feed` (CSV), Schutzregel 20 % (0.5.0/0.5.1); `ppc-kompat` (KOM-01, KOM-02), `ppc-lager` mit K-07, Lagerregel, Mindestlager und LAG-01, `ppc-aufgabe` „Offene Punkte“ (0.6.0, [07](07-import-preis.md), [38](38-mehrere-laeger-aufwand.md), [48](48-admin-aufgaben-lager-lieferanten.md)) | Abruf über HTTPS/SFTP (wartet auf V-10), XML und PRICAT, Lieferzeit-Historie, virtueller Distributor (AP-9) |
| 5 Admin-App | Kern fertig | `ppc-admin`: Passkey-Anmeldung, vier Admin-Stufen, Sitzungen, Vorgänge der Stufe 4, nur Büronetz (0.7.0, AP-3, [13](13-administration.md)) | TLS vor dem Dienst, MDS3-Prüfung, Fachendpunkte (AP-6), Ticket-Client (AP-4), Admin-MCP, Windows-App |
| 6 Buchführung, Bank | offen | – | `ppc-bank` (AP-7); `ppc-buerf` wartet auf O-01/O-25; Kunden und Aufträge auf Rechnung als Datenmodell vorab (AP-5) |

Seit 0.8.1 nur Pflege: 0.8.2 CI-Job Belege über Google-Spiegel von Maven Central; 0.8.3 Doku (Abnahmeaufträge auf automatischen Test und Vertriebsphasen umgestellt); 0.8.4 Doku (Firmen-Kreditkarten über Stripe), 0.8.5 Dokumentationsabgleich und Vertrag IF-11. Testquellen und tatsächliche Testläufe werden getrennt ausgewertet ([52](52-beratung-terminplan.md)).

Außerhalb der Wochen schon gebaut: CRADiPa-Anbindung SD-04, SD-07, SD-08 (`ppc-cradipa`, 0.4.0/0.4.1, [50](50-cradipa-anbindung.md)).

**Bestätigt von Wolfgang Preier am 11.12.2026 (Auslegungen aus PPCShop 0.6.0):** Netzteil-Prüfung mit 75 W Grundlast und 20 % Reserve ([07](07-import-preis.md)); Lieferspanne x + 2 Tage bis zur Lieferprognose in Woche 9 ([07](07-import-preis.md)); offener Punkt „Mindestlager unterschritten“ nur, wenn frei + offen bestellt unter dem Mindestlager liegt ([48](48-admin-aufgaben-lager-lieferanten.md) §3.3). Am selben Tag freigegeben: die Arbeitspakete AP-0 bis AP-9 für die nächsten Schritte, je Paket ein Pull Request; Migrationsnummern 0009 bis 0014 sind den Paketen fest zugeordnet.

**Bestätigt von Wolfgang Preier am 16.12.2026:** alle zehn Auslegungen der Belege aus PPCShop 0.8.0 ([12](12-buchfuehrung-bmd.md), [23](23-gestaltung.md)) und die Auslegungen A-ADM-01 bis A-ADM-07 der Admin-API aus 0.7.0 ([13](13-administration.md)). Arbeitspakete: AP-0, AP-1, AP-2 und AP-3 erledigt; damals als Nächstes AP-5 und AP-4.

## Nachtrag 1.0.36 · Reihenfolge vor Phase 1

Zuerst den beschlossenen Hybridbetrieb in AP-10 gemäß [55](55-technik-phase-1.md) prüfen. Danach AP-5 und darauf AP-6. AP-4 separat. AP-11 (Warteschlange) vor AP-12 (M-Con) und AP-13 (Peppol). AP-14 (Bestandskunden) auf Basis von AP-5. Keine Phase-1-Freigabe ohne erfolgreiche Endprobe einschließlich Rückabwicklung und Partnernachweisen.

Co-author OpenAI Codex. Entscheidung Wolfgang Preier vom 21.12.2026. PPCShop startet ohne Altdaten. O-40 ist hier nicht anwendbar und keine Startbedingung. Für spätere Shops bleibt die Übernahme optional. ShopLab 0.8.25 erfasst Direktkunden manuell mit neuer Nummer, Kontakten, Adressen und Konditionen. Eine Testfreigabe für Rechnungskauf erfordert einen Passkey.

Co-author OpenAI Codex. ShopLab 0.8.26 ermöglicht persönliche Einladungen nach Rechnungsfreigabe. Der Administrator bestätigt Kontakt und Fassung mit Passkey. Die Kontaktperson richtet im Shop einen auffindbaren Passkey ein. Änderungen und Sperren beenden Sitzungen und offene Einladungen.

Co-author OpenAI Codex. ShopLab 0.8.28 verbindet Kundenpreise, Adressauswahl, Kreditrahmen und externen Testbestand mit Testbestellungen auf Rechnung. Eine Bestätigung und die letzten 50 Bestellungen sind pro Kontakt abrufbar. Nur österreichische Adressen, keine Fakturierung, Mail, Zahlung oder Auslieferung.

Co-author OpenAI Codex. ShopLab 0.8.23 ordnet Artikel nach Hersteller, Lieferant, Herstellerartikelnummer und optionaler Charge eindeutig zu. Gruppen vererben öffentliche Merkmale über den Hauptpfad und unterstützen automatische Zuordnungen. Die Admin-Anmeldung bietet optional ein Cookie für den eigenen PC mit zwei Stunden Leerlauf und zwölf Stunden Höchstdauer.

Co-author OpenAI Codex. PPCShop 0.8.22 führt ein zentrales Nummernregister für Lieferanten, Hersteller, Warengruppen, Artikel und Kundenreferenzen ein. Eine Hauptgruppe bestimmt die Kalkulation. Weitere Zuordnungen und mehrere Eltern ermöglichen alternative Navigationswege ohne Artikelkopien. AP-14 ergänzt später die Kundendaten.

Co-author OpenAI Codex. ShopLab 0.8.20 ergänzt die Artikelpflege mit Stammdaten, CSV-Zuordnung, Preisberechnung, Versionsverlauf und Passkey-Freigabe. Nur freigegebene Artikel erscheinen im Testshop. AP-14 folgt mit Bestandskunden und Rechnungskauf. O-24 bleibt offen.

Co-Autoren: OpenAI Codex, Google Antigravity (Gemini)

## Arbeitspakete vor dem ersten Webauftrag

AP-10 ist der technische Nachweis vor AP-5 und AP-6. Die DB-Zeitgrenzen aus dem Versuch gehen in AP-8, die Lieferantenalterung in AP-9. Die Nummern bezeichnen Arbeitspakete und keine feste Ausführungsreihenfolge. [55](55-technik-phase-1.md) und [56](56-konsistenz.md) regeln Abhängigkeiten und Abnahmen.

| Paket | Umfang | Voraussetzung und Test |
|---|---|---|
| AP-15 · Web | Modul 7, Seiten, Produktpflichten, Status und Medien | freigegebene Artikeldaten, KAT und SED |
| AP-16 · Konto | Modul 8, Einladung, Bestätigung, Sperre und Wiederherstellung | AP-5/6, AP-12/14, KON und PH-01 bis 04 |
| AP-17 · Kasse | Modul 9, Sitzungswarenkorb, Rechnung, Reservierung, Rücktritt, Nachricht | AP-15/16, AP-11/12, KAS, RUE, Rechnung auch bei abgeschalteten Zahlungsplugins |
| AP-18 · Lieferung | Modul 10, Wareneingang, Packplatz, Übergabe, Rückfall und Rückabwicklung | H1 und H2 vorher abgenommen, AP-17, LIE und Endlauf Kapitel 55 |

AP-12 umfasst auch A-ADM-07 (zweite Adresse) und die Bestätigungen aus R-35. Technikstand und Vertragsnachweise bleiben getrennt. Phasenstart nur mit vollständigen Partnernachweisen, auch bei vorgezogener Lieferung.
