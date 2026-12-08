# 44 Herstellerpflichten und Produktkonformität

> **Neu in 1.0.10 (8.12.2026).** Entscheidung O-85 von Wolfgang Preier (8.12.2026, 16:59): „Ja, ich bin Hersteller mit allen Pflichten und Rechten.“ Dieses Kapitel ordnet **alle** bekannten EU-Regelungen, die PPC als Hersteller, Händler, Einführer, Verpackungserzeuger, Hosting-Anbieter und Betreiber treffen, und legt für jede fest, was der Shop dafür tut. Die vollständige Verpackungsverordnung steht in [45](45-ppwr-verpackung.md), die Lieferkette der eigenen Software und die Sicherheitsnachweise in [46](46-lieferkette-sicherheitsnachweise.md). Wo ältere Kapitel (03, 10, 14, 24, 29) weniger verlangen, gilt dieses Kapitel.

## 1 Grundsatz

1. **PPC ist Hersteller** für alles, was unter eigenem Namen oder eigener Marke in Verkehr kommt: Eigenbau-PCs, Arbeitsplätze, Server, Speicher- und Netzwerkgeräte aus Einzelteilen, Pakete mit geänderter Hardware, eigene Software, Software-Abos, die installierbare Web-App und später die Handy-Apps, Verpackungen mit Pinguin-Aufdruck.
2. **Alle Regelungen werden eingebaut, auch wenn eine Ausnahme für Kleinst- oder Kleinunternehmen gilt.** Das System kennt die Ausnahme (Feld `ausnahme_aktiv`), schaltet sie aber nur im Pflichtenkalender als „derzeit freiwillig“ und erfüllt die Pflicht trotzdem. Fällt die Ausnahme weg (Wachstum, Gesetzesänderung), ändert sich nur der Status, nicht der Ablauf.
3. **Jede Pflicht hat einen Ablauf, einen Nachweis und eine Frist.** Der Nachweis liegt in der Herstellerakte (Abschnitt 5), ist im Journal versiegelt ([06](06-journal.md)) und wird so lange aufbewahrt, wie die längste Frist verlangt (Regelfall 10 Jahre nach dem letzten Stück eines Modells).
4. **Regelungsradar:** Neue Rechtsakte, Durchführungs- und delegierte Rechtsakte und Normen werden vierteljährlich geprüft (Ablauf H-08). Jede Regel in der Tabelle unten hat ein Datum der letzten Prüfung.

## 2 Rollen von PPC je Produktgruppe

| Produktgruppe | Rolle | wichtigste Folgen |
|---|---|---|
| Eigenbau-PC, Arbeitsplatz, Server, NAS, Firewall-Gerät aus Einzelteilen | **Hersteller** | CE (Niederspannung, EMV, RoHS, bei Funkmodul RED), CRA als Produkt mit digitalen Elementen, GPSR, PHG, EAG-VO, Batterien, Ökodesign, REACH, Seriennummer, technische Unterlagen |
| Fertige Geräte anderer Hersteller, unverändert | **Händler** | Prüfen von CE, Anleitung, Kennzeichnung, Herstellerangaben (GPSR Art 12); Pflichtangaben im Shop (GPSR Art 19); Rücknahme EAG und Batterien; Meldung bei Risiko |
| Fertige Geräte, von PPC so verändert, dass Konformität oder Sicherheit berührt sind (z. B. anderes Netzteil, Funkmodul, eigene Firmware) | **Hersteller** (GPSR Art 13, CRA Art 22) | wie Eigenbau |
| Aufrüstung im Rahmen der Herstellerangaben (Speicher, SSD laut Handbuch) | Händler mit Dienstleistung | Dokumentation im Gerät (Abschnitt 6), keine neue Konformität |
| Ware aus Ländern außerhalb der EU direkt bezogen | **Einführer** | Name und Anschrift auf Gerät oder Verpackung, Prüfung der Herstellerunterlagen, EAG/Batterie/Verpackung als Erstinverkehrbringer |
| Eigene Software, Abos, Web-App, Apps, Admin- und Kunden-Dienste | **Hersteller** | CRA, PHG (Software ist Produkt), Barrierefreiheit (BaFG) für Dienste an Verbraucher, KI-VO als Betreiber |
| Verpackungen | **Erzeuger** im Sinn der PPWR (Versand-, Service- und Transportverpackungen), **Hersteller** der Verpackung bei eigenem Aufdruck | [45](45-ppwr-verpackung.md) |
| Hosting, Colocation, Kundenlager mit Inhalten | **Hosting-Dienst** (DSA), **Datenverarbeitungsdienst** (Data Act) | Melde- und Abhilfeverfahren, Begründungen, Anbieterwechsel |
| Bewertungen, Fragen und Antworten im Shop | **Hosting-Dienst** (DSA) für fremde Inhalte | Melde- und Abhilfeverfahren, Begründungen ([35](35-verkauf-firmenfunktionen.md)) |
| Shop gegenüber Google, idealo, Geizhals, App-Stores | **gewerblicher Nutzer** (P2B-VO, DMA) | Rechte gegenüber Plattformen; keine Torwächter-Pflichten |
| Arbeitgeber | Arbeitgeber | KI-Kompetenz (KI-VO Art 4), Entgelttransparenz, Beschäftigtendatenschutz (V-30) |

## 3 Register aller Regelungen

Spalten: Rechtsakt, gilt ab (und künftige Stufen), betroffen als, Pflichten, **Umsetzung im Shop** (Modul, Ablauf), Stand. „Ausnahme“ zeigt eine Erleichterung für kleine Unternehmen, die PPC trotzdem erfüllt.

### 3.1 Produktsicherheit und Konformität

| Rechtsakt | gilt ab | betroffen als | Pflichten | Umsetzung | Stand |
|---|---|---|---|---|---|
| Rechtsrahmen CE: VO 765/2008, Beschluss 768/2008, Marktüberwachungs-VO 2019/1020 | gilt | Hersteller, Einführer, Händler | Konformitätsbewertung, CE, Anschrift, Zusammenarbeit mit Behörden; verantwortlicher Wirtschaftsakteur in der EU (Art 4 VO 2019/1020) | Herstellerakte, Ablauf H-01 | geprüft 8.12.2026 |
| Niederspannungs-RL 2014/35 (AT: NspGV 2015) | gilt | Hersteller | Sicherheit nach EN IEC 62368-1, Modul A, technische Unterlagen, EU-Konformitätserklärung, CE | H-01; Bauregeln je Modellfamilie (Abschnitt 4) | geprüft |
| EMV-RL 2014/30 (AT: EMVV 2015) | gilt | Hersteller | EN 55032, EN 55035, EN IEC 61000-3-2/-3-3; Modul A | H-01; Erstprüfung je Modellfamilie im Prüflabor (V-42) | geprüft |
| RoHS-RL 2011/65 mit 2015/863 | gilt | Hersteller | Stoffgrenzen, Erklärungen der Teilelieferanten, EN IEC 63000 | Lieferantenerklärung je Teil (H-05) | geprüft |
| Funkanlagen-RL 2014/53 (RED) und delegierte VO 2022/30 (Cybersicherheit, EN 18031-1/-2/-3) | gilt (DA seit 1.8.2025) | Hersteller, sobald WLAN-, Bluetooth- oder Mobilfunkmodul verbaut ist | Gesamtgerät ist Funkanlage; Modul-Zertifikat allein genügt nicht; Cybersicherheitsanforderungen | H-01 mit RED-Prüfpfad; Regel: **nur vorzertifizierte Module**, Einbau nach Integrationshandbuch; Antennen unverändert | geprüft; Ablösung des DA durch den CRA beobachten |
| Produktsicherheits-VO 2023/988 (GPSR) | 13.12.2024 | Hersteller, Händler, Online-Verkauf | Risikoanalyse, technische Unterlagen, Typ-/Serienkennung, Kontaktangaben, Warnhinweise in Deutsch, Unfallmeldung über Safety Business Gateway, Rückruf mit Rückrufanzeige, Online-Pflichtangaben (Art 19) | Pflichtblöcke auf der Produktseite (Abschnitt 7), H-03 Marktbeobachtung, H-04 Rückruf | geprüft |
| Produkthaftungs-RL 2024/2853 (AT: PHG 2026) | 9.12.2026 (Umsetzungsfrist) | Hersteller von Geräten und Software | Haftung auch für Software, Updates und fehlende Sicherheitsupdates; Offenlegung von Beweismitteln | Herstellerakte als Beweismittel, Update-Nachweise ([46](46-lieferkette-sicherheitsnachweise.md)); Versicherung (V-45) | V-40 |
| Cyber Resilience Act VO 2024/2847 | Meldepflichten 11.9.2026, alles 11.12.2027 | Hersteller von Eigenbau-Geräten **und** eigener Software | Sicherheitsanforderungen Anhang I, Schwachstellenbehandlung, SBOM, Support-Zeitraum mindestens 5 Jahre, Meldung an ENISA/CSIRT (24 h, 72 h, 14 Tage bzw. 1 Monat), technische Dokumentation Anhang VII, Konformitätserklärung, CE; Sorgfalt bei eingebauten Komponenten Dritter (Art 13 Abs 5); Updates 10 Jahre abrufbar | [46](46-lieferkette-sicherheitsnachweise.md), Transparenzseite [29](29-transparenz-cra.md); Einstufung je Produkt (Standard, wichtig Klasse I/II; Firewall-Geräte sind „wichtig“) (V-44) | geprüft |
| Maschinen-VO 2023/1230 | 20.1.2027 | – | betrifft PPC nicht (keine Maschinen); bei Rack-Hebetechnik o. Ä. neu prüfen | Regelradar | geprüft, nicht betroffen |
| Zwangsarbeits-VO 2024/3015 | 14.12.2027 | alle Wirtschaftsakteure | Verbot von Produkten aus Zwangsarbeit; Behörden können Rücknahme anordnen | Lieferantenerklärung (H-05), Rücknahmeablauf H-04 | geprüft |

### 3.2 Umwelt, Stoffe, Rücknahme, Recycling

| Rechtsakt | gilt ab | betroffen als | Pflichten | Umsetzung | Stand |
|---|---|---|---|---|---|
| Verpackungs-VO 2025/40 (PPWR) | 12.8.2026 ff. | Erzeuger, Hersteller, Einführer, Händler, Versandhändler | vollständig in [45](45-ppwr-verpackung.md) | [45](45-ppwr-verpackung.md) | geprüft |
| WEEE-RL 2012/19 (AT: AWG 2002, EAG-VO) | gilt | Hersteller, Einführer, Fernabsatz in andere Länder | Registrierung im EDM, Teilnahme an einem Sammel- und Verwertungssystem, Mengenmeldung, Kennzeichnung (durchgestrichene Tonne, Herstellerkennung), Rücknahme 1:1 und 0:1 im Fernabsatz, Information der Kunden; für Fernabsatz an Verbraucher in anderen Ländern **Bevollmächtigter je Land** | H-06 Registrierungen, Mengenmeldung aus dem Lager, Rücknahme in Kap. 10 | geprüft |
| Batterie-VO 2023/1542 | Hersteller-Verantwortung seit 18.8.2025; Kennzeichnung (QR, Kapazität) ab 18.8.2026; Entnehmbarkeit Gerätebatterien ab 18.2.2027; Batteriepass ab 18.2.2027 | Hersteller (CMOS-Knopfzellen, Notebook-Akkus, **USV-Batterien**) | Registrierung, Rücknahme, Kennzeichnung, Konformität; **Batteriepass** für Industriebatterien über 2 kWh (größere USV-Anlagen); Sorgfaltspflichten nur für große Unternehmen | H-06; Batterie-Stammdaten je Teil; USV über 2 kWh nur mit Pass des Herstellers | geprüft |
| REACH VO 1907/2006 Art 33, Abfallrahmen-RL 2008/98 Art 9 (SCIP) | gilt | Hersteller, Einführer, Händler | Auskunft über SVHC über 0,1 % (Verbraucher: binnen 45 Tagen), SCIP-Meldung an ECHA für Erzeugnisse mit SVHC | SVHC-Feld je Teil, Antwortvorlage, SCIP-Nummer je Modell (H-05) | geprüft |
| POP-VO 2019/1021 | gilt | Hersteller | Grenzwerte persistenter Stoffe | Lieferantenerklärung | geprüft |
| Ökodesign Computer VO 617/2013 | gilt; Überarbeitung angekündigt | Hersteller Eigenbau-PC | Energieeffizienz (TEC), Informationspflichten auf der Webseite | Datenblatt je Modell, Pflichtblock Produktseite | geprüft, Überarbeitung beobachten |
| Ökodesign Server und Datenspeicher VO 2019/424 | gilt | Hersteller Eigenbau-Server | Effizienz Netzteil, Leerlauf, Betriebsbedingungen, **Firmware-Updates verfügbar halten**, Zerlegbarkeit, Informationen | Datenblatt, Firmware-Nachweis ([46](46-lieferkette-sicherheitsnachweise.md)) | geprüft |
| Ökodesign Standby VO 2023/826 | 9.5.2025 | Hersteller | Leistung im Aus-, Bereitschafts- und vernetzten Bereitschaftszustand | Messwert je Modell (V-42) | geprüft |
| Externe Netzteile VO 2019/1782 und VO 2025/2052 (USB-C, Logo) | gilt; 2025/2052 ab 14.12.2028 | Hersteller bei mitgelieferten Netzteilen | Effizienz, Kennzeichnung, Gleichteil-Ladegerät | Netzteil nur von Herstellern mit Erklärung; Piktogramm „mit/ohne Ladegerät“ | geprüft |
| Ladegerät-RL 2022/2380 (Funkanlagen) | Notebooks seit 28.4.2026 | Händler, Hersteller | USB-C, Angebot ohne Netzteil, Piktogramm | Artikelvarianten mit/ohne Netzteil, Pflichtblock | geprüft |
| Ökodesign und Energielabel Smartphones/Tablets VO 2023/1670, 2023/1669 | 20.6.2025 | Händler (Tablets, Telefone) | Energielabel mit Reparierbarkeitsklasse, EPREL-Daten | Label-Pflichtblock aus EPREL | geprüft |
| Energielabel-Rahmen VO 2017/1369, Displays 2019/2013 | gilt | Händler | Label und Datenblatt im Online-Angebot | Label-Pflichtblock | geprüft |
| ESPR VO 2024/1781 (Digitaler Produktpass, Vernichtungsverbot) | gilt; Produktgruppen über delegierte Rechtsakte; Vernichtungsverbot Textilien/Schuhe ab 19.7.2026 (mittlere ab 2030, kleine ausgenommen) | Hersteller, Händler | Produktpass je Produktgruppe, sobald delegiert; Offenlegung vernichteter Ware (große Unternehmen) | Datenmodell Produktpass vorbereitet (Abschnitt 6), Vernichtungsregister freiwillig | Arbeitsplan beobachten |
| Reparatur-RL 2024/1799 (AT: BGBl I 60/2026) | 1.10.2026; Reparaturpflichten der Hersteller ab 31.7.2027 | Hersteller und Händler | Reparaturinformation, Ersatzteile zu fairen Preisen, keine Behinderung freier Werkstätten, Gewährleistungsverlängerung bei Reparatur | Reparaturseite je Modell, Ersatzteilliste, Kap. 10 | V-41 |
| Entwaldungs-VO 2023/1115 (EUDR) mit Änderung 2025 | große Unternehmen 30.12.2026, Kleinst- und Kleinunternehmen 30.6.2027 | Händler bzw. nachgelagerter Marktteilnehmer bei Papier und Holzwaren (Druckerpapier, Etiketten, Holzmöbel für Server-Räume); **Verpackung für ein anderes Produkt ist ausgenommen**, Druckerzeugnisse (Kap. 49) sind ausgenommen | nachgelagerte Marktteilnehmer und Händler brauchen **keine eigene Sorgfaltserklärung**; Angaben der Lieferanten (Referenznummern) aufbewahren und Behörden vorlegen | EUDR-Feld je Artikel (KN-Code, betroffen ja/nein, Referenz des Lieferanten), Prüfregel beim Import ([07](07-import-preis.md)) (V-46) | geprüft 8.12.2026 |

### 3.3 Verbraucher, digitale Dienste, Daten

| Rechtsakt | gilt ab | betroffen als | Pflichten | Umsetzung | Stand |
|---|---|---|---|---|---|
| Digital Services Act VO 2022/2065 | 17.2.2024 | Hosting-Dienst (Hosting, Kundenlager, Bewertungen, Fragen) | Kontaktstelle (Art 11, 12), AGB mit Moderationsregeln (Art 14), **Melde- und Abhilfeverfahren** (Art 16), **Begründung** jeder Sperre (Art 17), Meldung von Straftaten (Art 18); Transparenzbericht und Plattformpflichten (Art 15, 19 ff.) entfallen für Kleinst- und Kleinunternehmen | Meldeformular „Inhalt melden“ an jedem Fremdinhalt, Moderationsablauf in der Admin-App mit Begründungsvorlage, Kontaktstelle im Impressum; **Transparenzbericht trotzdem jährlich** auf `/offen/` | geprüft |
| Digital Markets Act VO 2022/1925 | gilt | gewerblicher Nutzer (Google, Apple, Microsoft) | keine eigenen Pflichten; Rechte: Datenzugang, eigene Zahlungswege in Apps, Seitenladen | Regelradar; bei den Apps ([25](25-kunden-app.md)) eigene Zahlung nutzen | geprüft, nicht verpflichtet |
| Data Act VO 2023/2854 | 12.9.2025; Gestaltung vernetzter Produkte ab 12.9.2026; **keine Wechselentgelte ab 12.1.2027** | Datenverarbeitungsdienst (Hosting, Colocation-Verwaltung), Verkäufer vernetzter Produkte | Wechsel des Anbieters (Art 23 ff.): Vertragsklauseln, Ausstiegsplan, Datenexport, Frist 30 Tage, Entgelte nur bis 12.1.2027; Informationen vor Kauf vernetzter Produkte (Art 3 Abs 2); PCs, Server, Tablets sind als „Inhaltsgeräte“ ausgenommen, Drucker und IoT-Geräte nicht | Wechselablauf und Export im Hosting ([19](19-abos-hosting.md)); Pflichtblock „Daten dieses Geräts“ bei vernetzten Produkten (Angaben des Herstellers, V-47) | V-31 |
| Verbraucherrecht: VRRL, Warenkauf-RL 2019/771, Digitale-Inhalte-RL 2019/770 (AT: FAGG, VGG; VerbRÄG 2026) | gilt; Widerrufsbutton seit 19.6.2026 | Verkäufer, Hersteller digitaler Leistungen | Gewährleistung, **Aktualisierungspflicht** für digitale Leistungen und Waren mit digitalen Elementen (§ 7 VGG) | Update-Nachweise ([46](46-lieferkette-sicherheitsnachweise.md)), Kap. 03, 10 | geprüft |
| EmpCo-RL 2024/825 (AT: VerbRÄG 2026) | 27.9.2026 | Händler, Hersteller | keine allgemeinen Umweltaussagen ohne Nachweis, Haltbarkeits- und Update-Angaben, harmonisierte Mitteilung (VO 2025/1960) | Prüfregel im Katalog: Umweltaussage nur mit Nachweis; Haltbarkeits-Label | geprüft |
| Green-Claims-RL | Vorschlag ruht (2025) | – | – | Regelradar | beobachten |
| Digital Fairness Act | Vorschlag 11.2026, Datum offen | Händler, Abo-Anbieter | erwartet: Verbot von Dark Patterns, einfache Kündigung von Abos, Preisangaben ohne „Tropfpreise“, Personalisierung | **jetzt schon** eingehalten: Kündigung mit einem Klick, alle Preise inklusive aller Kosten von Anfang an, keine Countdown-Tricks, keine vorangekreuzten Felder | beobachten |
| Barrierefreiheit RL 2019/882 (AT: BaFG) | 28.6.2025 | Anbieter von E-Commerce-Diensten; Hersteller von Computern (Hardware mit Betriebssystem) | WCAG 2.1 AA bzw. EN 301 549, Barrierefreiheitserklärung; **Computer mit Betriebssystem sind Produkte nach BaFG**: Eigenbau-PC braucht barrierefreie Informationen und Konformitätserklärung | Shop nach EN 301 549 ([23](23-gestaltung.md)); Eigenbau: Barrierefreiheit über das Betriebssystem und eine Anleitung im Kontrastformat (V-28) | V-28 |
| P2B-VO 2019/1150 | gilt | gewerblicher Nutzer | Rechte gegenüber Preisportalen | Regelradar | geprüft |
| Geoblocking-VO 2018/302 | gilt | Händler | gleiche Bedingungen in der EU | Kap. 03 | geprüft |
| eIDAS 2.0 VO 2024/1183 (EUDI-Wallet) | Wallets bis Ende 2026; Annahmepflicht für regulierte Branchen und sehr große Plattformen ab Ende 2027 | freiwillig | – | Anmeldung und Altersnachweis per EUDI-Wallet als Erweiterung vorgesehen ([43](43-erweiterungskatalog.md)) | beobachten |
| KI-VO 2024/1689 | Art 4 seit 2.2.2025, Art 50 seit 2.8.2026 | Betreiber (lokale KI) | KI-Kompetenz der Mitarbeiter (Schulungsnachweis), Kennzeichnung von KI-Interaktion und KI-Inhalten | Schulungsregister, Kennzeichnung ([34](34-ki-lokal.md)) | geprüft |
| DSGVO, ePrivacy, DSG | gilt | Verantwortlicher | Kap. 39, Vorfall 72 h ([46](46-lieferkette-sicherheitsnachweise.md) Abschnitt 9) | | geprüft |
| NIS2-RL 2022/2555 (AT: NISG 2026) | 2026 | RZ- und Hosting-Anbieter; Größenschwelle | V-32; Abläufe aus [46](46-lieferkette-sicherheitsnachweise.md) erfüllen die Meldepflichten auch, falls PPC betroffen wird | V-32 |
| Sofortzahlungs-VO 2024/886 | Empfängerüberprüfung seit 9.10.2025 | Zahler | Kap. 08 | | geprüft |
| MwSt (OSS), ViDA 2025/516 | gilt; ViDA ab 1.7.2030 | Händler | Kap. 12, 15 | | geprüft |

### 3.4 Arbeitgeber und Unternehmen (kein Shop-Code, aber im Pflichtenkalender)

| Rechtsakt | gilt ab | Pflicht | Umsetzung |
|---|---|---|---|
| Entgelttransparenz-RL 2023/970 | 7.6.2026 (Umsetzung) | Gehaltsspanne in Stellenanzeigen, Auskunftsrecht; Berichte erst ab 100 Beschäftigten | Vorlage für Stellenanzeigen |
| CSRD/CSDDD (Omnibus 2025) | – | nicht betroffen (Größe) | Regelradar |
| CBAM, Konfliktmineralien VO 2017/821 | – | nicht betroffen (Schwellen) | Regelradar |
| Arbeitszeit, Beschäftigtendatenschutz | gilt | Kap. 17 V-30 | |

**Zur Abkürzung „DCA“:** Ein Rechtsakt mit dieser Abkürzung ist nicht bekannt. Gemeint ist vermutlich der **Data Act** (oben eingebaut); die Richtlinie über **digitale Inhalte** (2019/770) und der geplante **Digital Fairness Act** sind ebenfalls eingebaut. Falls ein anderer Rechtsakt gemeint war, wird er nachgetragen (O-89).

## 4 Eigenbau-Geräte: Konformitätsweg

Für Eigenbau-PCs und -Server gilt der Weg „Modul A“ (interne Fertigungskontrolle) nach LVD, EMV, RoHS und, mit Funkmodul, RED. Der CRA verlangt für Standardprodukte ebenfalls nur Modul A; für „wichtige Produkte“ Klasse I (z. B. Firewall-Geräte, Router) Modul A nur mit harmonisierten Normen, sonst Baumusterprüfung.

| Schritt | Inhalt | Nachweis |
|---|---|---|
| Modellfamilie festlegen | Gehäuse, Netzteil, Mainboard-Familie, Kühlung, Funkmodul; Varianten (CPU, Speicher, SSD) innerhalb fester Grenzen | Modellblatt |
| Bauregeln | nur CE-gekennzeichnete Teile mit Erklärung; Netzteil mit eigener LVD/EMV-Erklärung; keine Änderung am Netzteil; Kabelführung, Erdung, Schirmung nach Gehäusehersteller | Bauanleitung je Familie |
| Erstprüfung | EMV-Messung und Sicherheitsprüfung je Modellfamilie in einem Prüflabor (Abstrahlung, Störfestigkeit, Oberschwingungen, Ableitstrom) (V-42) | Prüfbericht |
| Serienprüfung | je Gerät: Sichtprüfung, Schutzleiterprüfung (Gerät der Schutzklasse I), Funktionstest, Belastungstest 2 h, Firmware-Stand | Prüfprotokoll je Seriennummer |
| Risikoanalyse | GPSR und LVD: Gefahren (Strom, Hitze, Akku, Kanten, Lärm), Maßnahmen, Warnhinweise | Risikoanalyse je Familie |
| Cybersicherheit | CRA Anhang I: sichere Grundeinstellung (BIOS-Passwort, Secure Boot an, keine Standardpasswörter, BMC-Zugang nur mit eigenem Passwort je Gerät), Update-Weg für Firmware, Schwachstellenbehandlung, Geräte-SBOM | [46](46-lieferkette-sicherheitsnachweise.md) |
| Unterlagen | technische Unterlagen, EU-Konformitätserklärung (eine gemeinsame für alle Rechtsakte), Anleitung und Sicherheitsinformationen in Deutsch, Support-Zeitraum | Herstellerakte |
| Kennzeichnung | CE, Typ, Seriennummer, Hersteller mit Anschrift und Kontakt (Typenschild), WEEE-Tonne, Batteriehinweis | Etikett aus ppc-docgen |

## 5 Herstellerakte (Datenmodell)

Die Herstellerakte ist ein eigenes Schema `hersteller` in PostgreSQL. Dokumente liegen als PDF/A im Objektspeicher, ihre Hashes im Journal.

| Tabelle | Inhalt |
|---|---|
| `modell` | Modellfamilie, Rolle (Hersteller, Händler, Einführer), Rechtsakte (Liste), Konformitätsweg, Status (Entwurf, geprüft, freigegeben, gesperrt, ausgelaufen), Datum erstes und letztes Inverkehrbringen, Support-Ende |
| `konformitaet` | Erklärung (PDF/A, Version, Datum, Unterschrift mit Admin-Stufe 3), technische Unterlagen (Verweise), Prüfberichte, angewandte Normen mit Ausgabe |
| `teil` | Teil, Hersteller, Teilenummer, CE-Erklärung, RoHS, REACH-SVHC, Batterie, Funkmodul-Zertifikat, Lieferant, EUDR, Zwangsarbeitserklärung |
| `geraet` | Seriennummer, Modell, Stückliste mit Seriennummern der Teile, Firmware-Stände (BIOS, BMC, SSD, NIC), Prüfprotokoll, Kunde, Auslieferdatum, Standort (aus dem Anlagenverzeichnis, [37](37-servicedienste-ideen.md)) |
| `registrierung` | Art (EAG, Batterien, Verpackung, SCIP, EPREL, ENISA-Meldeplattform), Land, Nummer, gültig ab/bis, Bevollmächtigter |
| `pflicht` | Rechtsakt, Artikel, Pflicht, Frist, Ausnahme (ja/nein, freiwillig erfüllt), Ablauf, Verantwortlicher, letzte Prüfung |
| `vorfall` | Beschwerden, Unfälle, Meldungen an Behörden, Rückrufe, Zeitstempel je Frist |
| `produktpass` | vorbereitet für den Digitalen Produktpass nach ESPR und den Batteriepass: Kennung, Datenträger (QR), öffentliche und eingeschränkte Felder |

## 6 Abläufe

| Nr. | Ablauf | Auslöser | Schritte | Frist |
|---|---|---|---|---|
| H-01 | Modell freigeben | neue Modellfamilie oder wesentliche Änderung | Rolle bestimmen, Rechtsakte zuordnen (Assistent in der Admin-App aus der Pflicht-Tabelle), Teile mit Erklärungen, Erstprüfung, Risikoanalyse, Unterlagen, Konformitätserklärung, Support-Zeitraum, Freigabe mit Admin-Stufe 3, Siegel im Journal; erst dann ist das Modell im Shop bestellbar | vor dem ersten Verkauf |
| H-02 | Gerät bauen und ausliefern | Auftrag | Seriennummer, Stückliste mit Teile-Seriennummern scannen, Serienprüfung, Firmware aktualisieren und Stand speichern, Typenschild drucken, Konformitätserklärung und Anleitung beilegen (Papier oder QR, GPSR erlaubt digital nur zusätzlich) | je Gerät |
| H-03 | Marktbeobachtung | Beschwerde, Rücksendung mit Fehler, Meldung eines Kunden oder einer Behörde, Safety Gate | Erfassen, Bewerten (Risikograd nach Safety-Gate-Methode), Häufung erkennen (gleiches Teil, gleiche Charge), Maßnahme | laufend; Beschwerdeverzeichnis |
| H-04 | Unfall, Rücknahme, Rückruf | ernstes Risiko oder Unfall | Meldung über das Safety Business Gateway **unverzüglich**; Kunden je Seriennummer ermitteln, Rückrufanzeige (GPSR Art 36), Mail und Brief an alle Betroffenen, Abhilfe (Reparatur, Austausch, Erstattung), Rückrufseite auf `/offen/` | unverzüglich |
| H-05 | Lieferanten und Teile prüfen | neues Teil, neuer Lieferant, jährlich | CE, RoHS, REACH, Batterie, Funk, EUDR, Zwangsarbeit, Verpackungs-Erklärung (PPWR), Gültigkeit; Teil ohne Nachweis kann nicht in ein Modell | vor Verwendung |
| H-06 | Registrierungen | Start, neues Land im Fernabsatz, jährlich | EDM (EAG, Batterien, Verpackung), Sammel- und Verwertungssystem, Bevollmächtigte in anderen Ländern, SCIP, EPREL (falls PPC Lieferant mit Energielabel wird), ENISA-Meldeplattform | vor dem ersten Verkauf ins Land |
| H-07 | Mengenmeldungen | Quartal/Jahr | Elektrogeräte, Batterien, Verpackungen ([45](45-ppwr-verpackung.md)) aus Verkauf, Rücknahme, Lager; Export je System | nach Fristen des Systems |
| H-08 | Regelungsradar | vierteljährlich und bei Hinweis | EUR-Lex und RIS für alle Kennungen in `recht/quellen.tsv` abfragen (neue Fassung, neue delegierte Akte), Liste neuer Normen; Änderungen als Ticket; Pflicht-Tabelle aktualisieren | vierteljährlich |
| H-09 | Aufbewahrung | laufend | technische Unterlagen und Erklärungen 10 Jahre nach dem letzten Stück (CRA: 10 Jahre oder Support-Zeitraum, das Längere); WORM | 10 Jahre und mehr |
| H-10 | Support-Ende | 12 und 3 Monate vor Ende | Kunden informieren, Seite aktualisieren; Updates bleiben 10 Jahre abrufbar | CRA Art 13 |

## 7 Auswirkungen auf alle Bereiche

| Bereich | Auswirkung |
|---|---|
| Katalog ([07](07-import-preis.md)) | neue Pflichtfelder je Artikel: Rolle, Hersteller mit Anschrift und Kontakt, verantwortliche Person in der EU, Typ/Serie, Warnhinweise, CE, Energielabel/EPREL, Reparierbarkeit, Ersatzteile, Support-Zeitraum, Data-Act-Information, SVHC, EUDR, Batterie, Netzteil; **Artikel ohne vollständige Pflichtfelder sind nicht veröffentlichbar** |
| Produktseite ([03](03-webseiten-seda.md)) | Pflichtblöcke: GPSR Art 19 (Hersteller, Kontakt, Bild, Kennung, Warnhinweise), Energielabel, Reparatur, Support-Zeitraum, Konformitätserklärung zum Herunterladen, Rückruf-Hinweis |
| Lager und Wareneingang | Seriennummern der Teile, Prüfung der Kennzeichnung beim Eingang, Sperrlager für Rückrufware |
| Werkstatt | Bauplatz mit Prüfgeräten (Schutzleiter, Isolation), Prüfprotokoll in der Admin-App |
| Kundenkonto | Geräte mit Seriennummer, Unterlagen, Support-Ende, Sicherheitsmeldungen, Rückrufe |
| Rücknahme ([10](10-rueckgaben-guthaben.md)) | EAG- und Batterie-Rücknahme, Verpackungsrücknahme |
| Journal ([06](06-journal.md)) | Ereignisse MODELL_FREIGEGEBEN, GERAET_GEBAUT, RUECKRUF_BEGONNEN, MELDUNG_ABGESCHICKT |
| Transparenzseite ([29](29-transparenz-cra.md)) | Konformitätserklärungen, Rückrufe, Transparenzbericht DSA |
| Admin-App | Herstellerakte, Pflichtenkalender (alle Fristen aller Kapitel in einer Liste), Rückruf-Assistent |
| Tests | Szenarien HER-01 bis HER-12 ([tests](../tests/szenarien.md)) |
| Zeitplan ([17](17-umsetzungsplan.md)) | neue Modulwoche H1 vor Stufe 1; Vorlaufpunkte V-42 bis V-47 |
| Kosten | Prüflabor je Modellfamilie (Richtwert 2.000 bis 6.000 €, Angebot einholen), Mitgliedschaften in Sammel- und Verwertungssystemen, Produkthaftpflichtversicherung |
