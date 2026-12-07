# 18 Offene Punkte

| Nr. | Thema | Klärung mit | Vorlauf |
|---|---|---|---|
| O-01 | BuErf-Importmodell, Kontenplan, Steuercodes, Übergabeweg | Steuerberatung | V-01 |
| O-02 | Paketgewicht: je angefangenem kg oder exakt, inkl. Verpackung | intern | – |
| O-03 | PPWR-Pflichten bei eigener Zustellung an EU-Firmen | WKO | V-05 |
| O-04 | Lizenzierung der Versandverpackungen, Erleichterungen | WKO, Sammelsystem | V-05 |
| O-05 | Papieroriginale nach dem Scan vernichten? | Steuerberatung | V-01 |
| O-06 | Ablauf der Entsorgung ohne Abholung | intern, WKO | – |
| O-07 | ~~Buchung und USt des 10-%-Zuschlags~~ **entschieden 6.12.2026:** 10 % vom Bruttopreis inkl. USt, die USt trägt PPC; Steuerberatung legt nur das Konto fest | Steuerberatung (Konto) | V-01 |
| O-08 | Werkverkehr bei eigener Zustellung ins Ausland | WKO | V-05 |
| O-09 | WORM-Speicher: Anbieter oder eigene Instanz im Cluster | intern | V-08 |
| O-12 | ~~Rust-Treiber~~ **entschieden 6.12.2026: `tokio-postgres`** (mit `deadpool-postgres`, Migrationen mit `refinery`) | – | erledigt |
| O-13 | ~~Windows-TLS hybrid?~~ **entschieden 6.12.2026:** zuerst immer PQC, Rückfall auf klassisch eingebaut und gezählt, bis alle Gegenstellen umgestellt sind ([14](14-sicherheit-pqc.md)); Test der Windows-Seite in Woche 1 | Test Woche 1 | – |
| O-14 | EBICS bei der Sparkasse: Auftragsarten, Kosten je Lastschrift | Sparkasse | V-04 |
| O-15 | Paketdienst und Schnittstelle | intern | V-06 |
| O-18 | Arbeitsspeicher der Edge-VM nach Messung der echten Mediengröße (seda bleibt ohne Laden bei Bedarf) | Messung Woche 7 | – |
| O-19 | ~~Rücktrittsausnahme für Pakete~~ **entschieden 6.12.2026:** Pakete nur für Firmen, dafür kein Rücktrittsrecht | – | erledigt |
| O-20 | ~~„200 km“: Luftlinie oder Straße~~ **geklärt 6.12.2026:** rund 200 Straßenkilometer oder 2,5 Stunden durchschnittliche Fahrzeit; Zustellung ab 100 € netto; Nahbereich 30 km bzw. 30 Minuten auf Anfrage | – | erledigt |
| O-21 | Qualifizierter Zeitstempel (eIDAS) für Tagessiegel zusätzlich zur Veröffentlichung? | intern | – |
| O-22 | Angebot und Vertrag mPAY24 (eps, Karten, Wero, Gebühren, Testsystem) | mPAY24 | V-02 |
| O-23 | ARGE Elektroaltgeräte Versandhandel | WKO | V-05 |
| O-24 | Schnittstelle zum Ticketsystem (API, Anmeldung, Felder) | intern | – |
| O-25 | BMD: Import auslösbar? Rückmeldung maschinell? Brücke auf dem BMD-Server? | BMD, Steuerberatung | V-01 |
| O-26 | ~~Eigenes Repository für die BuErf-Brücke~~ **erledigt 6.12.2026:** Repository `PPCBuErf` angelegt | – | erledigt |
| O-27 | ~~Umsatz „bis 100.000 €“ pro Tag oder pro Jahr?~~ **Geklärt 6.12.2026: pro Jahr.** Kleinstunternehmen-Ausnahme im BaFG greift für den Online-Shop (Dienstleistung); WCAG 2.2 AA bleibt freiwilliges Ziel | Wolfgang Preier | erledigt |
| O-28 | GISA-Auszug ablegen; Wortlaut der Gewerbe prüfen (Handel, IT-Dienstleistung, Vermietung) | intern | – |
| O-29 | Domain des Shops und Namen der Unteradressen | intern | Woche 1 |
| O-30 | Aus welchen Netzen ist `admin.<shop>` erreichbar (Büro-IP, Starlink, mobil)? | intern | Woche 5 |
| O-31 | Signierte MCP-Bestellschnittstelle für Firmen: Verfahren, Freigabe je Firma | intern | nach Start 2 |
| O-32 | Entsperren des Signierdienstes beim Start: Eingabe oder virtuelles TPM des Clusters | intern | Woche 2 |
| O-33 | Marktpreis-Quellen: Nutzungsbedingungen und `robots.txt` je Quelle, offizielle Schnittstellen | intern, ggf. Anwalt | Woche 15 |
| O-34 | ~~Etikettendrucker~~ **entschieden 6.12.2026: DYMO LabelWriter 5XL** am LAN beim Lagereingang in Pilgersdorf, Original-DYMO-Etiketten (11354 ablösbar); Haftung der Muster in Woche 10 prüfen | intern | Woche 10 |
| O-35 | ~~Sätze~~ **entschieden 6.12.2026:** PC-Support 105 €/h, Datenlöschung 105 € je Datenträger, Entsorgung ab 10 kg 50 €, alles netto zzgl. USt; offen nur die Löschnorm (Verfahren) | intern | Woche 13 |
| O-36 | ~~PDF/A-Stufe, E-Rechnung eingebettet oder getrennt~~ **entschieden 6.12.2026:** PDF/A-3b mit eingebetteter Factur-X (CII) und ebInterface 6.1 | – | erledigt |
| O-37 | ~~Peppol-Zugangspunkt~~ **entschieden 6.12.2026: ecosio** mit API-Anbindung; offen nur Angebot, API-Beschreibung, Testzugang | ecosio | V-14 |
| O-38 | ~~Mietgeräte und Leasing~~ **entschieden 6.12.2026:** Miete und Leasing werden nicht angeboten | – | erledigt |
| O-39 | OSS: Registrierung, Meldeweg, Quelle der Steuersätze | Steuerberatung | V-11 |
| O-40 | Übernahme bestehender Kunden, Nummernkreise, offene Posten, laufende Verträge | Steuerberatung, intern | V-11 |
| O-41 | ~~Code-Signing~~ **entschieden 6.12.2026: DigiCert oder GlobalSign** (OV-Zertifikat, Schlüssel auf Token bzw. Cloud-HSM); Anbieter nach Angebot | intern | V-16 |
| O-42 | entfällt (kein VPN, Vorgabe 6.12.2026) | – | – |
| O-43 | CRA: Hersteller trotz Open Source, Pflichten für die eigene Software | intern, WKO | – |
| O-44 | ~~Open-Source-Lizenz~~ **entschieden 6.12.2026: Apache-2.0 für Code, CC0 für Dokumentation, CRA-Seite und Rechtshinweise**; Lizenzdateien angelegt | – | erledigt |
| O-45 | ~~Leasing an Firmen~~ entfällt (kein Leasing, O-38) | – | – |
| O-46 | Impressum auf ppc.at: Link auf die abgeschaltete OS-Plattform entfernen, Angaben an den Shop anpassen | intern | sofort |
| O-47 | ~~HSTS und Sicherheits-Header für `www` und `medien`~~ **erledigt 6.12.2026**: sedat 0.2.1 bis 0.2.4 | – | erledigt |
| O-48 | Aufteilung der Zahlarten: **wieder offen (7.12.2026)**. Zuerst nur Stripe für alle Online-Zahlarten; mPAY24-Plugin erst, wenn Stripe läuft und noch Bedarf besteht (oder Unzer bis dahin REST anbietet) | Wolfgang Preier | nach Start 2 |
| O-49 | ~~Rücktritt nach Kartenzahlung ohne Zustimmung zur Überweisung~~ **erledigt 1.0.5:** Erstattung dann über den ursprünglichen Anbieter; jedes Plugin kann erstatten ([42](42-geschaeftsregeln-ablaeufe.md)); Formulierung der Vereinbarung R-41 bleibt bei der Rechtsprüfung | Rechtsprüfung | V-09 |
| O-50 | ~~Technik der Kunden-App~~ **entschieden 6.12.2026: SwiftUI und Jetpack Compose**, angebunden über API bzw. MCP und damit austauschbar | – | erledigt |
| O-51 | ~~Windows und Mac~~ **entschieden 6.12.2026: installierbare Web-App** | – | erledigt |
| O-52 | ~~Apple-Regeln~~ **entschieden 6.12.2026:** App regulär in beiden Stores; ohne Konto keine Bestellung, sonst alles nutzbar; Abos und Hosting nur im Web abschließen | Apple (Prüfung mit V-17) | V-17 |
| O-53 | ~~Zustellfunktionen nativ oder PWA~~ **neu entschieden 7.12.2026: einfache Webseite im Browser**; Handy-Apps später (die Entscheidung vom 6.12. für die native App ist aufgehoben) | – | erledigt |
| O-54 | GPS- und Zeiterfassung bei Mitarbeitern: Betriebsvereinbarung bzw. Zustimmung (§ 96a ArbVG, § 10 AVRAG) | Rechtsprüfung | vor dem ersten Mitarbeiter |
| O-55 | ~~Routenplaner~~ **entschieden 6.12.2026: Valhalla** als eigener interner Dienst, OSM-Daten Mitteleuropa lokal, Schnittstelle `RoutePlanner` ([28](28-eingang-sedat-cluster.md)) | intern | Woche 17 |
| O-56 | Paketversand: eigenes Etikett des Paketdienstes und Gefahrgutzeichen (Lithium-Batterien) neben dem QR-Etikett | Paketdienst, WKO | V-06 |
| O-57 | ~~Mac für den iOS-Simulator~~ **entschieden 6.12.2026: Mac mini** (Kauf durch PPC), erst mit der App (später) | Wolfgang Preier | später |
| O-58 | ~~PostgreSQL fällt nicht aus~~ **neu 1.0.5:** Annahme entfällt; Ausfallmodell mit synchronem Bereitschaftsknoten, Schreibstopp und manuellem Wechsel ([40](40-ausfallmodell-integritaet.md)); Standort siehe O-81 | – | ersetzt |
| O-59 | ~~Repository für den Gesamttest~~ **erledigt 6.12.2026:** Repository `ShopTest` angelegt | – | erledigt |
| O-60 | ~~Eingang~~ **entschieden 6.12.2026:** sedat wird zentraler Eingang; Wolfgang baut sedat zum sicheren n:m-IP-Frontend-Proxy aus ([28](28-eingang-sedat-cluster.md)) | – | erledigt |
| O-61 | sedat-Ausbau zum n:m-Proxy (Wolfgang): Termin, damit die Dienste ab Woche 8 hinter sedat laufen; Funktionsliste S-01 bis S-09 als Vorschlag | Wolfgang Preier | V-18 |
| O-62 | ~~Hosting als Dienstleistung~~ **geklärt 6.12.2026:** bleibt im Shop; Kalkulation später auf Basis der Kosten des Rechenzentrums in Wolkersdorf | Wolfgang Preier | vor Woche 11 |
| O-63 | Externe VM für Statusseite und Proben: Anbieter in der EU | intern | Woche 7 |
| O-64 | Neue Rechtsquellen (Data Act, Recht auf Reparatur, Ökodesign, NIS-2, DSA) mit dem Skript nachladen und Betroffenheit prüfen | intern, Rechtsprüfung | V-09 |
| O-65 | KI-VM: **die KI bleibt lokal, mit oder ohne GPU** (6.12.2026); ohne GPU ein kleineres Modell bzw. längere Antwortzeiten; Messung in Woche 18 | intern | Woche 18 |
| O-66 | Vergleichslisten (PC, Laptop, Server, NAS, Drucker): Merkmale, Pflege, Anzeige gemeinsam festlegen ([35](35-verkauf-firmenfunktionen.md)) | Wolfgang Preier | Woche 19 |
| O-67 | Gutscheine: Mehrzweck- oder Einzweckgutschein, Buchung und USt | Steuerberatung | V-01 |
| O-68 | ~~Geräte mit Lieferung vor Ort~~ **geklärt 6.12.2026:** nur im Zustellgebiet, außerhalb per Angebot | – | erledigt |
| O-69 | WhatsApp-Business-Plattform (Meta): Konto, Nummer, Vertrag, Datenschutz (Auftragsverarbeitung, Übermittlung in die USA) | intern, Rechtsprüfung | Woche 8 |
| O-70 | Digitaler Zwilling: Preis (Vorschlag 19 € netto je Monat und Firma), Laufzeit und Kündigung, Staffel nach Geräteanzahl? | Wolfgang Preier | vor Woche 21 |
| O-71 | Siegel des Quartalsberichts: eigenes Siegel mit öffentlicher Prüfseite (geplant) oder zusätzlich qualifiziertes eIDAS-Siegel eines Vertrauensdiensteanbieters | Wolfgang Preier | später |
| O-72 | ~~Zustellstaffel~~ **entschieden 7.12.2026:** Staffel gilt für Laufkundschaft (Aufpreis 50 €/h auf die einfache Fahrzeit über der Grenze, je angefangene Viertelstunde, auch für Geräte); **Kunden mit Abnahmevertrag zahlen keine Zustellkosten**, gleich welcher Aufwand | – | erledigt |
| O-73 | Fehlende Rechtsquellen nachladen (NISG 2026, UrhG § 42b, GütbefG, AZG, ArbVG, AVRAG; dazu O-64) und die wortgenaue Prüfung V-09 | intern, Rechtsprüfung | V-09 |
| O-74 | Bezug von Distributoren im Ausland: Speichermedienvergütung (austro mechana) und Herstellerpflichten nach EAG-VO, Batterie- und Verpackungsverordnung (EDM) | WKO, Steuerberatung | V-24, Start 1 |
| O-75 | Registrierkassenpflicht: bestätigen, dass Online-Zahlungen, Überweisung und Lastschrift keine Barumsätze sind und vor Ort nicht kassiert wird | Steuerberatung | V-01 |
| O-76 | Entsorgung gegen Pauschale: Pflichten nach AWG (Abfallsammler, Aufzeichnungen, Erlaubnis), Abgrenzung zur kostenlosen Händler-Rücknahme nach EAG-VO | WKO | Start 1 |
| O-77 | Termin des Monats-Release (Vorschlag: erster Dienstag im Monat, 20 Uhr) | Wolfgang Preier | Woche 1 |
| O-78 | ~~Löschregeln freigeben~~ **entschieden 7.12.2026:** Regeln aus [39](39-datenklassen-loeschung.md) gelten so | – | erledigt |
| O-79 | ~~Journal-Schreibweg~~ **entschieden 7.12.2026:** geschützte PostgreSQL-Funktion `journal.buchen()` in derselben Transaktion; Outbox entfällt (ersetzt E-01 A) | – | erledigt |
| O-80 | ~~Redis zum Start~~ **entschieden 7.12.2026:** kein Redis; Sitzungen, Warenkörbe, Tokens, Sperren in PostgreSQL | – | erledigt |
| O-81 | Fehlerdomänen D2 (Bereitschaftsknoten: anderer Host, anderer Speicher; besser anderer Raum) und D3 (Archiv außerhalb des RZ, eigene Administrationsdomäne) festlegen | Wolfgang Preier | Woche 2 |
| O-82 | ~~Admin-Sicherheit~~ **entschieden 7.12.2026:** vier Stufen; offen bleibt nur die Beschaffung von zwei Hardware-Schlüsseln (FIDO2) für Stufe 4 und den Notfallzugang | Wolfgang Preier | Woche 3 |
| O-83 | interner Stundensatz und km-Satz für die Deckungsbeitragsrechnung (Vorschlag 105 €/h, 0,50 €/km); Mindestdeckungsbeitrag je Bestellung (Vorschlag 5 %) | Wolfgang Preier | Stufe 1 |
| O-84 | CSV-Import als nicht verbindlicher Warenkorb-Entwurf zulassen (lockert SV-03) | Wolfgang Preier | Stufe 4 |

Entfallen gegenüber 0.4.1: O-10 (Hosting bei Malama, das Rechenzentrum stellt PPC selbst), O-11, O-16, O-17 (Barcode-Erkennung, jetzt eingebundene Bibliothek).
