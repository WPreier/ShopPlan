# 18 Offene Punkte

| Nr. | Thema | Klärung mit | Vorlauf |
|---|---|---|---|
| O-01 | BuErf-Importmodell, Kontenplan, Steuercodes, Übergabeweg | Steuerberatung | V-01 |
| O-02 | ~~Paketgewicht~~ **entschieden 8.12.2026:** exakt, inklusive Verpackung, gewogen mit der eigenen Waage | – | erledigt |
| O-03 | PPWR-Pflichten bei eigener Zustellung an EU-Firmen | WKO | V-05 |
| O-04 | Lizenzierung der Versandverpackungen, Erleichterungen | WKO, Sammelsystem | V-05 |
| O-05 | Papieroriginale nach dem Scan vernichten? | Steuerberatung | V-01 |
| O-06 | Ablauf der Entsorgung ohne Abholung | intern, WKO | – |
| O-07 | ~~Buchung und USt des 10-%-Zuschlags~~ **entschieden 6.12.2026:** 10 % vom Bruttopreis inkl. USt, die USt trägt PPC; Steuerberatung legt nur das Konto fest | Steuerberatung (Konto) | V-01 |
| O-08 | Werkverkehr bei eigener Zustellung ins Ausland | WKO | V-05 |
| O-09 | **Architektur entschieden 17.12.2026.** MinIO lokal plus EU-Kopie mit Object Lock Compliance für sieben Jahre. Offen sind Anbieter, Region, Vertrag und D4-Abnahme gemäß Kap. 40. | Wolfgang | vor Stufe 0 |
| O-12 | **Entschieden 17.12.2026.** H-2 hybrid gemäß ADR-36. AP-10 prüft die Grenzen, der eigene Migrationslauf bleibt. | Wolfgang Preier | entschieden |
| O-13 | ~~Windows-TLS hybrid?~~ **entschieden 6.12.2026:** zuerst immer PQC, Rückfall auf klassisch eingebaut und gezählt, bis alle Gegenstellen umgestellt sind ([14](14-sicherheit-pqc.md)); Test der Windows-Seite in Woche 1. **Stand 1.0.9:** Windows 11 24H2/25H2 kann X25519MLKEM768 seit 26.5.2026, muss aber per Gruppenrichtlinie eingeschaltet werden (Kap. 14) | Test Woche 1 | – |
| O-14 | EBICS bei der Sparkasse: Auftragsarten, Kosten je Lastschrift; **organisiert Wolfgang Preier 2027** | Wolfgang Preier | 2027 |
| O-15 | Paketdienst und Schnittstelle; **organisiert Wolfgang Preier 2027** | Wolfgang Preier | 2027 |
| O-18 | Arbeitsspeicher der Edge-VM nach Messung der echten Mediengröße; **später** (8.12.2026) | Messung | später |
| O-19 | ~~Rücktrittsausnahme für Pakete~~ **entschieden 6.12.2026:** Pakete nur für Firmen, dafür kein Rücktrittsrecht | – | erledigt |
| O-20 | ~~„200 km“: Luftlinie oder Straße~~ **geklärt 6.12.2026:** rund 200 Straßenkilometer oder 2,5 Stunden durchschnittliche Fahrzeit; Zustellung ab 100 € netto; Nahbereich 30 km bzw. 30 Minuten auf Anfrage | – | erledigt |
| O-21 | ~~Qualifizierter Zeitstempel~~ **entschieden 8.12.2026: ja**, wie bei einer Registrierkasse: Tagessiegel zusätzlich mit qualifiziertem eIDAS-Zeitstempel eines Vertrauensdiensteanbieters (V-39) | – | erledigt |
| O-22 | ~~mPAY24-Vertrag~~ **entfällt 16.12.2026** (O-108: Kreditkarten über Stripe) | – | erledigt |
| O-23 | ARGE Elektroaltgeräte Versandhandel | WKO | V-05 |
| O-24 | **Offen, auf Wunsch von Wolfgang zurückgestellt (20.12.2026).** KMBHelp, PPC (02). Signierter Gesundheitstest von ShopLab erfolgreich (HTTP 200). Noch kein Testticket angelegt. Erst nach erneuter Freigabe den vollständigen Ablauf gemäß Kap. 11 prüfen: Anlage, Wiederholung ohne Duplikat, Abruf, Kommentar, Status und Rückkanal, Abschluss und Abgleich. | Wolfgang | vor Stufe 1 |
| O-25 | BMD: Import auslösbar? Rückmeldung maschinell? Brücke auf dem BMD-Server? | BMD, Steuerberatung | V-01 |
| O-26 | ~~Eigenes Repository für die BuErf-Brücke~~ **erledigt 6.12.2026:** Repository `PPCBuErf` angelegt | – | erledigt |
| O-27 | **Rechtsprüfung offen.** Umsatzangabe pro Jahr bestätigt. Kleinstunternehmensstatus, Shopdienst und Verbraucherprodukte getrennt beurteilen. | Wolfgang, V-09/V-28 | vor erstem relevanten Angebot |
| O-28 | ~~GISA-Auszug~~ **entschieden 8.12.2026:** Auszüge liegen im Drive (ShopPlan/recht/texte). Zwei freie Gewerbe am Standort Pilgersdorf: **Handelsgewerbe und Handelsagentengewerbe** (GISA-Zahl 10457535) und **Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik** (GISA-Zahl 10457719). Vermietung ist nicht nötig (keine Miete, O-38). Entsorgung gegen Pauschale bleibt bei O-76 | – | erledigt |
| O-29 | ~~Domain~~ **entschieden 8.12.2026:** `ppcshop.online`; Unteradressen wie im Plan (`www.`, `konto.`, `medien.`, `pay.`, `mcp.`, `admin.`, `offen.` …) | – | erledigt |
| O-30 | ~~Erreichbarkeit admin~~ **entschieden 8.12.2026:** `admin.ppcshop.online` nur aus dem **lokalen Büronetz**. Fernzugriff ausschließlich über das VPN des Büros direkt ins Büronetz (Infrastruktur des Büros, nicht Teil des Shops). Externe Zugriffe laufen über ein **Internet-Transportnetz ohne Verbindung zum Admin-Netz** | – | erledigt |
| O-31 | Signierte MCP-Bestellschnittstelle für Firmen: **8.12.2026: Inhalt des späteren App-Pakets** (Kap. 25) | Wolfgang Preier | später, mit der App |
| O-32 | ~~Entsperren des Signierdienstes~~ **entschieden 8.12.2026:** Clevis mit Tang-Server im Admin-Netz (zwei Tang-Server, beide Räume), Passphrase von Hand als Rückfall; kein virtuelles TPM (Kap. 06) | Wolfgang Preier | erledigt |
| O-33 | Marktpreis-Quellen: Nutzungsbedingungen und `robots.txt` je Quelle; **später** (8.12.2026) | intern, ggf. Anwalt | später |
| O-34 | ~~Etikettendrucker~~ **entschieden 6.12.2026: DYMO LabelWriter 5XL** am LAN beim Lagereingang in Pilgersdorf, Original-DYMO-Etiketten (11354 ablösbar); Haftung der Muster in Woche 10 prüfen | intern | Woche 10 |
| O-35 | ~~Sätze~~ **entschieden 6.12.2026:** PC-Support 105 €/h, Datenlöschung 105 € je Datenträger, Entsorgung ab 10 kg 50 €, alles netto zzgl. USt; offen nur die Löschnorm (Verfahren) | intern | Woche 13 |
| O-36 | ~~PDF/A-Stufe, E-Rechnung eingebettet oder getrennt~~ **entschieden 6.12.2026:** PDF/A-3b mit eingebetteter Factur-X (CII) und ebInterface 6.1 | – | erledigt |
| O-37 | ~~Peppol-Zugangspunkt~~ **entschieden 6.12.2026: ecosio** mit API-Anbindung; offen nur Angebot, API-Beschreibung, Testzugang | ecosio | V-14 |
| O-38 | ~~Mietgeräte und Leasing~~ **entschieden 6.12.2026:** Miete und Leasing werden nicht angeboten | – | erledigt |
| O-39 | OSS: Registrierung, Meldeweg, Quelle der Steuersätze | Steuerberatung | V-11 |
| O-40 | Übernahme bestehender Kunden per CSV mit Dummy-Export je Import (17.12.2026), Nummernkreise, offene Posten, laufende Verträge. **9.12.2026:** Belegnummern 6-stellig und numerische Zahlungsreferenz festgelegt (Kap. 08); Bestätigung durch die Steuerberatung offen | Steuerberatung, intern | V-11 |
| O-41 | ~~Code-Signing~~ **entschieden 6.12.2026: DigiCert oder GlobalSign** (OV-Zertifikat, Schlüssel auf Token bzw. Cloud-HSM); Anbieter nach Angebot | intern | V-16 |
| O-42 | entfällt (kein VPN, Vorgabe 6.12.2026) | – | – |
| O-43 | CRA-Umfang je Eigenprodukt, Software, Bezugsweg und bereits vertriebener Variante. Bestandsrisiko sofort prüfen, Termin für dokumentierte Ersteinstufung vorgeschlagen. | Wolfgang, WKO, V-09 | sofort beginnen, Ziel 31.12.2026 |
| O-44 | ~~Open-Source-Lizenz~~ **entschieden 6.12.2026: Apache-2.0 für Code, CC0 für Dokumentation, CRA-Seite und Rechtshinweise**; Lizenzdateien angelegt | – | erledigt |
| O-45 | ~~Leasing an Firmen~~ entfällt (kein Leasing, O-38) | – | – |
| O-46 | Entfallen laut CHANGELOG, betraf die andere Website und nicht den Shop. Nummer bleibt gesperrt. | – | entfällt |
| O-47 | ~~HSTS und Sicherheits-Header für `www` und `medien`~~ **erledigt 6.12.2026**: sedat 0.2.1 bis 0.2.4 | – | erledigt |
| O-48 | **Reihenfolge entschieden 16.12.2026** gemäß [53](53-vertriebsphasen.md). Ergänzt 16.12.2026 abends: Karte, Klarna und PayPal über Stripe; Private auch Überweisung und SEPA. | Wolfgang Preier | erledigt |
| O-49 | ~~Rücktritt nach Kartenzahlung ohne Zustimmung zur Überweisung~~ **erledigt 1.0.5:** Erstattung dann über den ursprünglichen Anbieter; jedes Plugin kann erstatten ([42](42-geschaeftsregeln-ablaeufe.md)); Formulierung der Vereinbarung R-41 bleibt bei der Rechtsprüfung | Rechtsprüfung | V-09 |
| O-50 | ~~Technik der Kunden-App~~ **entschieden 6.12.2026: SwiftUI und Jetpack Compose**, angebunden über API bzw. MCP und damit austauschbar | – | erledigt |
| O-51 | ~~Windows und Mac~~ **entschieden 6.12.2026: installierbare Web-App** | – | erledigt |
| O-52 | ~~Apple-Regeln~~ **entschieden 6.12.2026:** App regulär in beiden Stores; ohne Konto keine Bestellung, sonst alles nutzbar; Abos und Hosting nur im Web abschließen. **8.12.2026: Inhalt des späteren App-Pakets** | Apple (Prüfung mit V-17) | später, mit der App |
| O-53 | ~~Zustellfunktionen nativ oder PWA~~ **neu entschieden 7.12.2026: einfache Webseite im Browser**; Handy-Apps später (die Entscheidung vom 6.12. für die native App ist aufgehoben) | – | erledigt |
| O-54 | GPS- und Zeiterfassung bei Mitarbeitern: **8.12.2026: es gibt bereits Mitarbeiter.** Betriebsvereinbarung bzw. schriftliche Zustimmung jedes Mitarbeiters (§ 96a ArbVG, § 10 AVRAG) und Information nach Art 13 DSGVO **vor** der ersten Nutzung der Zustellseite mit Standort | Wolfgang Preier, Rechtsprüfung | vor Stufe 3 |
| O-55 | ~~Routenplaner~~ **entschieden 6.12.2026: Valhalla** als eigener interner Dienst, OSM-Daten Mitteleuropa lokal, Schnittstelle `RoutePlanner` ([28](28-eingang-sedat-cluster.md)) | intern | Woche 17 |
| O-56 | Paketversand: eigenes Etikett des Paketdienstes und Gefahrgutzeichen (Lithium-Batterien) neben dem QR-Etikett | Paketdienst, WKO | V-06 |
| O-57 | ~~Mac für den iOS-Simulator~~ **entschieden 6.12.2026: Mac mini**; **8.12.2026: Inhalt des späteren App-Pakets** | Wolfgang Preier | später, mit der App |
| O-58 | ~~PostgreSQL fällt nicht aus~~ **neu 1.0.5:** Annahme entfällt; Ausfallmodell mit synchronem Bereitschaftsknoten, Schreibstopp und manuellem Wechsel ([40](40-ausfallmodell-integritaet.md)); Standort siehe O-81 | – | ersetzt |
| O-59 | ~~Repository für den Gesamttest~~ **erledigt 6.12.2026:** Repository `ShopTest` angelegt | – | erledigt |
| O-60 | ~~Eingang~~ **entschieden 6.12.2026:** sedat wird zentraler Eingang; Wolfgang baut sedat zum sicheren n:m-IP-Frontend-Proxy aus ([28](28-eingang-sedat-cluster.md)) | – | erledigt |
| O-61 | ~~sedat-Ausbau zum n:m-Proxy~~ **erledigt 8.12.2026:** damals sedat 0.2.10 geprüft, aktueller Referenzstand 0.3.1, 220 Tests grün; S-01 bis S-06 umgesetzt, Abweichungen und Regeln für die PPC-Konfiguration in Kap. 28; Rest siehe O-86 | Wolfgang Preier | erledigt |
| O-62 | ~~Hosting als Dienstleistung~~ **geklärt 6.12.2026:** bleibt im Shop; Kalkulation **später** | Wolfgang Preier | später |
| O-63 | ~~Externe VM~~ **entschieden 8.12.2026:** vorhanden, PPC hat eigene externe Server; Statusseite und Proben laufen dort | – | erledigt |
| O-64 | ~~Neue Rechtsquellen nachladen~~ **erledigt 8.12.2026:** Kennungen korrigiert (NISG 2026: 20013065, GütbefG 1995: 10007643), Texte von Wolfgang heruntergeladen (Drive ShopPlan/recht/texte) | Wolfgang Preier (Skript) | erledigt |
| O-65 | KI-VM: die KI bleibt lokal, mit oder ohne GPU; **später** (8.12.2026) | intern | später |
| O-66 | Vergleichslisten: **nicht in der ersten Fassung, für die nächste Version vorbereitet** (8.12.2026, 22:31); Daten ab Start im Katalog, Gestaltung der Anzeige noch abstimmen | Wolfgang Preier | nächste Version |
| O-67 | Gutscheine: Mehrzweck- oder Einzweckgutschein, Buchung und USt | Steuerberatung | V-01 |
| O-68 | ~~Geräte mit Lieferung vor Ort~~ **geklärt 6.12.2026:** nur im Zustellgebiet, außerhalb per Angebot | – | erledigt |
| O-69 | WhatsApp-Business-Plattform: **kommt später** (8.12.2026); bis dahin Kontobestätigung über Admin, KI-Anruf bzw. UID | intern, Rechtsprüfung | später |
| O-70 | Anlagenverzeichnis: Preis (Vorschlag 19 € netto je Monat und Firma), Laufzeit; **später** (8.12.2026) | Wolfgang Preier | später |
| O-71 | Siegel des Quartalsberichts: eigenes Siegel oder zusätzlich qualifiziertes eIDAS-Siegel; **später** (8.12.2026) | Wolfgang Preier | später |
| O-72 | ~~Zustellstaffel~~ **entschieden 7.12.2026:** Staffel gilt für Laufkundschaft (Aufpreis 50 €/h auf die einfache Fahrzeit über der Grenze, je angefangene Viertelstunde, auch für Geräte); **Kunden mit Abnahmevertrag zahlen keine Zustellkosten**, gleich welcher Aufwand | – | erledigt |
| O-73 | Fehlende Rechtsquellen: NISG 2026 und GütbefG **heruntergeladen 8.12.2026** (siehe O-64); offen bleibt nur die wortgenaue Prüfung V-09 | intern, Rechtsprüfung | V-09 |
| O-74 | Bezug von Distributoren im Ausland: Speichermedienvergütung (austro mechana) und Herstellerpflichten nach EAG-VO, Batterie- und Verpackungsverordnung (EDM) | WKO, Steuerberatung | V-24, Stufe 1 |
| O-75 | Registrierkassenpflicht: bestätigen, dass Online-Zahlungen, Überweisung und Lastschrift keine Barumsätze sind und vor Ort nicht kassiert wird | Steuerberatung | V-01 |
| O-76 | Entsorgung gegen Pauschale: Pflichten nach AWG (Abfallsammler, Aufzeichnungen, Erlaubnis), Abgrenzung zur kostenlosen Händler-Rücknahme nach EAG-VO | WKO | Stufe 1 |
| O-77 | ~~Termin des Monats-Release~~ **entschieden 8.12.2026:** erster Dienstag im Monat, 20:00 Uhr | – | erledigt |
| O-78 | ~~Löschregeln freigeben~~ **entschieden 7.12.2026:** Regeln aus [39](39-datenklassen-loeschung.md) gelten so | – | erledigt |
| O-79 | ~~Journal-Schreibweg~~ **entschieden 7.12.2026:** geschützte PostgreSQL-Funktion `journal.buchen()` in derselben Transaktion; Outbox entfällt (ersetzt E-01 A) | – | erledigt |
| O-80 | ~~Redis zum Start~~ **entschieden 7.12.2026:** kein Redis; Sitzungen, Warenkörbe, Tokens, Sperren in PostgreSQL | – | erledigt |
| O-81 | ~~Fehlerdomänen~~ **entschieden 8.12.2026:** D2 = Bereitschaftsknoten auf einem **anderen Proxmox-Cluster in einem anderen Raum**, verbunden über eine doppelte, ausfallsichere 100-Gbit/s-LWL-Leitung; D3 = Administrationsdomäne **außerhalb** | – | erledigt |
| O-82 | ~~Admin-Sicherheit~~ **entschieden 7.12.2026:** vier Stufen; **8.12.2026: Hardware-Schlüssel werden beschafft** | Wolfgang Preier | Woche 3 |
| O-83 | ~~Sätze~~ **entschieden 8.12.2026:** interner Stundensatz **75 €** (wird sich noch ändern), km-Satz **0,35 €** (Elektrofahrzeuge); Mindestdeckungsbeitrag je Bestellung **5 %** des Nettoumsatzes nach allen Vergünstigungen | Wolfgang Preier | erledigt |
| O-84 | ~~CSV~~ **entschieden 8.12.2026:** CSV wird nicht geprüft angenommen; der angemeldete Kunde lädt eine CSV-Datei **selbst auf der Webseite in seinen Warenkorb** hoch. Keine CSV per Mail. Was im Warenkorb landet, sieht und prüft der Kunde vor der Bestellung | – | erledigt |
| O-85 | ~~Eigenbau oder fertige Geräte~~ **entschieden 8.12.2026:** PPC ist **Hersteller mit allen Pflichten und Rechten**; alle bekannten und künftigen EU-Regelungen werden eingebaut, auch wo Ausnahmen für kleine Unternehmen gelten (CRA, GPSR, PHG, CE, RED, EAG, Batterien, Ökodesign, REACH, EUDR, DSA, DMA, Data Act u. a.): [44](44-herstellerpflichten-konformitaet.md); PPWR vollständig mit allen Abläufen: [45](45-ppwr-verpackung.md); Lieferkette und Sicherheitsnachweise: [46](46-lieferkette-sicherheitsnachweise.md) | – | erledigt |
| O-86 | ~~sedat mit mehreren aktiven Knoten~~ **entschieden 8.12.2026:** ein aktiver sedat-Knoten plus Failover (Bereitschaft im anderen Raum, VRRP); bei Bedarf später mehr. **S-07 wird derzeit nicht umgesetzt**, weil es einen globalen Load-Balancer voraussetzen würde. Rate-Limits je Konto zählt ppc-core in PostgreSQL | – | erledigt |
| O-87 | ~~Übergang bis EBICS und Paketschnittstelle~~ **entschieden 8.12.2026:** für EBICS und Paketdienst je ein **Stub**, eine **virtuelle Bank** (EBICS-Empfänger) und ein **virtueller Paketdienst**, die wie echte reagieren; getestet wird gegen diese ([31](31-schnittstellentests-risiko.md)). Der Dateiweg über George und das Paketportal bleibt als Übergang bis 2027 vorgesehen (Vorschlag aus 1.0.9) | – | erledigt |
| O-88 | ~~Ablage der Simulatoren~~ **entschieden 8.12.2026: Repository ShopTest** (Rust-Workspace `sim/`, [31](31-schnittstellentests-risiko.md)) | – | erledigt |
| O-89 | ~~„DCA“~~ **geklärt 8.12.2026, 19:43: gemeint war der AI Act.** KI-Verordnung vollständig in [44](44-herstellerpflichten-konformitaet.md), Abschnitt 8 (1.0.11) | – | erledigt |
| O-90 | **Neu 1.0.10: Pfand für Mehrwegkisten** bei Laufkunden (Vorschlag 10 € je Kiste, Firmenkunden mit Vertrag ohne Pfand) ([45](45-ppwr-verpackung.md), P-03) | Wolfgang Preier | Stufe 3 |
| O-91 | ~~Zeitgrenzen der Abläufe~~ **entschieden 9.12.2026, 01:04:** Sitzung solange aktiv, höchstens 12 h; Kassenstand 30 min; Stripe 30 min; Online-Bestellung 24 h; Vorkasse 3 Werktage; PPC-Freigabe 2 Werktage; Rückgabe 30 Werktage (höchstens 7 Wochen); Zustellung 2 Versuche ([47](47-ablaeufe-rueckfaelle.md)) | – | erledigt |
| O-92 | ~~Annahme erst nach Zahlung bzw. Freigabe~~ **entschieden 9.12.2026:** ja; dazu Kunden mit **Sofortannahme** (sofortige automatische Annahme auf Rechnung oder SEPA-Einzug nach Bestätigung von AGB, ARA-Hinweis, elektronischer Zustellung) ([47](47-ablaeufe-rueckfaelle.md), A-06) | – | erledigt |
| O-93 | ~~Preisschutz während Freigaben~~ **entschieden 9.12.2026:** Preis wird mit dem Bestellbutton festgeschrieben und ändert sich bis zur Freigabe nicht mehr ([47](47-ablaeufe-rueckfaelle.md), A-07) | – | erledigt |
| O-94 | ~~Artikel vorübergehend nicht bestellbar~~ **entschieden 9.12.2026, 13:33:** ja; dazu Seite „Offene Punkte“ mit Ticket für alle Admin-Entscheidungen, Lagerregel je Artikel, Lieferantenkategorien und automatische Ersatzwahl ([48](48-admin-aufgaben-lager-lieferanten.md)) | – | erledigt |
| O-95 | ~~Stundensatz in den NLnet-Anträgen~~ **entschieden 9.12.2026: 75 €/h** ([foerderung/](../foerderung/README.md)) | – | erledigt |
| O-96 | ~~Antragsteller je Förderprogramm~~ **entschieden 9.12.2026:** frei wählbar, beide Firmen gehören Wolfgang Preier. Vorschlag: NLnet über das Einzelunternehmen (dort entsteht und läuft PPCShop); FFG über die Firma, die laut FFG-Erstgespräch förderfähig ist und Entwicklung und Kosten trägt ([Checkliste](../foerderung/checkliste-einreichung.md)) | – | erledigt |
| O-97 | ~~Reihenfolge der Anträge~~ **entschieden 9.12.2026:** NLnet A, B, C bis 3.1.2027, danach FFG; **ersetzt durch O-103** | – | erledigt |
| O-98 | ~~Erkennen des Sitzungsendes~~ **entschieden 9.12.2026, 02:17:** Abschiedssignal beim Verlassen der Seite und keine Folgeanfrage binnen 2 min → Ende; ohne Signal Ende nach **1 h** ohne Lebenszeichen; höchstens 12 h ([47](47-ablaeufe-rueckfaelle.md), A-03) | – | erledigt |
| O-99 | ~~Kalkulation mit dem Lieferanten, den die Auswahlregel mit Kategorien wählen würde~~ **entschieden 9.12.2026, 14:04: akzeptiert** ([48](48-admin-aufgaben-lager-lieferanten.md)) | – | erledigt |
| O-100 | ~~Kunde wählt binnen 14 Tagen nicht: Zeile bleibt storniert, Rückzahlung (Firmen auf Wunsch Guthaben)~~ **entschieden 9.12.2026, 14:04: akzeptiert** ([48](48-admin-aufgaben-lager-lieferanten.md)) | – | erledigt |
| O-101 | ~~keine automatische Nachbestellung beim Mindestlager zum Start, später je Artikel einschaltbar~~ **entschieden 9.12.2026, 14:04: akzeptiert** ([48](48-admin-aufgaben-lager-lieferanten.md)) | – | erledigt |
| O-102 | ~~Siegeldienste selbst anbieten~~ **entschieden 9.12.2026, 23:31:** gibt es keinen freien, sicheren Open-Source-Dienst, baut und betreibt PPC ihn selbst („PPC-Siegel“, [49](49-siegeldienste-vertraege.md) Abschnitt 6); Beiträge W-1 bis W-6 | – | erledigt |
| O-103 | ~~Förderung nach Wegfall von NLnet~~ **entschieden 10.12.2026, 01:26:** nur FLOSS/fund (`funding.json`), sonst Eigenfinanzierung; NLnet hinfällig wegen KI-Policy ([foerderung/foerderlandschaft.md](../foerderung/foerderlandschaft.md)) | – | erledigt |
| O-104 | ~~CRADiPa als eigener Dienst oder Bibliothek~~ **entschieden 10.12.2026, 01:50 (Wolfgang Preier):** eigener Dienst ([50](50-cradipa-anbindung.md)) | – | erledigt |
| O-105 | ~~Ablage des Vertrags PPCShop ↔ CRADiPa~~ **entschieden 10.12.2026, 01:50 (Wolfgang Preier):** PPCShop `docs/schnittstellen/cradipa.md`, CRADiPa verweist darauf | – | erledigt |
| O-106 | ~~Teile von Kap. 44 bis 46 an CRADiPa abgeben~~ **entschieden 10.12.2026, 01:50 (Wolfgang Preier):** ja, wie in [50](50-cradipa-anbindung.md) Abschnitt 2 | – | erledigt |
| O-107 | Welche Klarna-Varianten (sofort, 30 Tage, Raten) und ob PayPal schaltet Stripe für PPC in Österreich frei? Ratenkauf war bisher ausgeschlossen; PPC trägt bei Klarna kein Kreditrisiko ([53](53-vertriebsphasen.md)) | Wolfgang Preier, V-02 | vor Phase 3 |
| O-108 | ~~Kreditkarten in Phase 2 über mPAY24 oder Stripe~~ **entschieden 16.12.2026, 17:40 (Wolfgang Preier): auch Firmen-Karten über Stripe**, ein Kartenanbieter für alle Phasen, kein mPAY24 | – | erledigt |
| O-109 | Journal-Lock erst nach AP-10-Lastmessung bewerten. Bis dahin eine Kette. | Wolfgang | vor Änderung des Schreibwegs |
| O-110 | SEPA-Firmenverfahren B2B, CORE oder beide. Vertrag und Bankbestätigung prüfen. Keine Freischaltung ohne Entscheidung. | Wolfgang, Bank | vor Phase 2 |
| O-111 | Feed-Alterung und Sperre nach Lieferant. Vorschlag Kapitel 56. | Wolfgang | vor AP-9 |
| O-112 | Zusätzliches Modellreview, OpenAPI-Generierung, kurzer Vorabtest und X-12 bis X-15 einzeln freigeben oder verwerfen. | Wolfgang | vor Einführung |
| O-113 | Über 1.000 € Rückzahlung auf Originalquelle weiterhin Stufe 4. Ausnahme Stufe 3 nur als Vorschlag. | Wolfgang | vor AP-6 |
| O-114 | Nur Passkeys für Kunden in Phase 1? Bis zur Änderung gilt Kapitel 20. | Wolfgang | vor AP-16 |
| O-115 | **CRA-Meldebereitschaft erledigt.** Entscheidung Wolfgang Preier vom 17.12.2026 ersetzt den Aufschub vom 16.12.2026. Kein Nachweis einer Einzelmeldung oder einer bestandenen technischen Probe. O-43 und SD-06 separat. | Wolfgang Preier | erledigt |

Entfallen gegenüber 0.4.1: O-10 (Hosting bei Malama, das Rechenzentrum stellt PPC selbst), O-11, O-16, O-17 (Barcode-Erkennung, jetzt eingebundene Bibliothek).

Co-Autor: OpenAI Codex
