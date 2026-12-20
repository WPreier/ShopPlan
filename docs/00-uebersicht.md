# 00 Übersicht

Fassung 1.0.45 · Stand 21. Dezember 2026 · ersetzt 1.0.44

> **1.0.40** · [Shoplab](https://github.com/WPreier/PPCShop/blob/main/docs/shoplab.md) mit PPCShop 0.8.8. Stand und offene Abnahmen in Kapitel 56.

> **1.0.39** · Mumo bedingt zugelassen gemäß Kapitel 55. PPCShop 0.8.7 ergänzt den Mock für PPC-Seals gemäß Kapitel 49.

> **1.0.38** · Entscheidungen Wolfgang Preier in [18](18-offene-punkte.md), AP-10 und CSV in [55](55-technik-phase-1.md), PPCShop 0.8.6.

> **1.0.37** · [56](56-konsistenz.md) fasst die Konsistenzprüfung und noch offenen Entscheidungen zu PPCShop 0.8.5 zusammen.

> **1.0.36** · [55](55-technik-phase-1.md) korrigiert die Befunde A-04, A-05, A-08 und C-01 aus Kapitel 54. AP-10 vor AP-5 und AP-6 entscheiden. AP-11 bis AP-14 für Phase 1 einplanen.

> **1.0.35** · [Tiefenprüfung, weltweiter Benchmark und KI-Terminplan](54-tiefenpruefung-benchmark-ki-plan.md) (Google Antigravity): Architektur- und Betriebssicherheitsbefunde (A-01 bis A-08), CRA-/Compliance-Befunde (C-01 bis C-06 inkl. IBAN-Sicherung im Widerrufsbutton, BaFG-Trennung Eigenbau-PC vs. Shop, BattVO 18.02.2027), Kapitel-Widersprüche, weltweiter Benchmark (Shopify Plus, Shopware 6, Medusa 2.0, Saleor/commercetools, Adobe/Oro, Digitec/Thomann/Amazon Business, Stripe ACP), Solo-AI-Review-Governance (3-Stufen-Gate + Cross-Model-Review) und 2-Szenarien-Terminplan; Erweiterungskatalog X-12 bis X-15 ([43](43-erweiterungskatalog.md)); mPAY24-Altlast in [15](15-tests.md) bereinigt.

> **Vertriebsphasen** · Phase 1 nur persönlich freigeschaltete Direktkunden auf Rechnung. Phase 2 zusätzlich angemeldete Firmen mit Rechnung, Direktüberweisung, SEPA-Lastschrift und Kreditkarte über Stripe. Phase 3 zusätzlich Laufkundschaft und Privatkunden mit Direktüberweisung und SEPA-Lastschrift ohne Online-Limit sowie Karte, Klarna und PayPal über Stripe bis einschließlich 1.000 € brutto je Bestellung. Siehe [53](53-vertriebsphasen.md).

> **1.0.33** · Private zahlen auch per Überweisung und SEPA-Lastschrift ohne Online-Limit; Kreditkarten in Phase 2 über Stripe (1.0.34, O-108); Karte, Klarna und PayPal über Stripe; automatischer Gesamttest statt Handprotokollen ([52](52-beratung-terminplan.md)); Vorbilder und Chat-Pilot als Idee X-11 ([43](43-erweiterungskatalog.md)).

> **1.0.31** · [Betriebsprüfung](51-abnahme.md) und [Terminplan mit automatischen Rollenproben](52-beratung-terminplan.md) zur Entscheidung.

> **Fassung 1.0.30 (16.12.2026), Plan auf Stand PPCShop 0.8.1:** Kap. [12](12-buchfuehrung-bmd.md) Belege gebaut (`ppc-docgen`, PDF/A-3b, ebInterface 6.1 und Factur-X eingebettet, Peppol-UBL), Kap. [13](13-administration.md) Admin-API Kern gebaut (`ppc-admin`), Kap. [17](17-umsetzungsplan.md) Woche 3 und Kern von Woche 5 fertig, Kap. [06](06-journal.md) neue Ereignistypen, Kap. [23](23-gestaltung.md) Gestaltung der Belege. Wolfgangs Bestätigung vom 16.12.2026 eingetragen: zehn Auslegungen der Belege und A-ADM-01 bis A-ADM-07.
>

> **Fassung 1.0.29 (11.12.2026), Plan auf Stand PPCShop 0.6.0:** Kap. [07](07-import-preis.md) Kompatibilitätsprüfung mit Regelwerk und Merkmalen, Kap. [38](38-mehrere-laeger-aufwand.md) gebaute Lagerteile, Kap. [48](48-admin-aufgaben-lager-lieferanten.md) §2/§3 Offene Punkte und Lagerregel, Kap. [17](17-umsetzungsplan.md) Stand je Modulwoche (Woche 3 Belege noch offen), Kap. [06](06-journal.md) neue Ereignistypen. Wolfgangs Bestätigung vom 11.12.2026 eingetragen: Netzteil 75 W/20 %, Lieferspanne x + 2 Tage, Mindestlager-Punkt nur wenn frei + offen bestellt darunter liegt.
>
> **Fassung 1.0.28 (10.12.2026), Katalog und Preise:** Kap. [07](07-import-preis.md) mit Wolfgangs Entscheidungen vom 10.12.2026: Preissprung über 20 % immer manuelle Freigabe, Rundung je Artikelgruppe („…,90“ für Zubehör); Stand der Umsetzung in PPCShop 0.5.0/0.5.1; Tests IMP-02 und PRE-01 präzisiert.
>
> **Fassung 1.0.27 (10.12.2026), Umsetzung begonnen:** Kap. [50](50-cradipa-anbindung.md) mit dem Stand in PPCShop 0.4.0/0.4.1 (Crate `ppc-cradipa`, Vertrag `docs/schnittstellen/cradipa.md`, Test gegen echtes CRADiPa, Nachweise im Journal) und den neuen Befunden CR-08 und CR-09.

> **Fassung 1.0.26 (10.12.2026), Abstimmung mit Antigravity:** Kap. [50](50-cradipa-anbindung.md) nach dem Memo von Antigravity: CRADiPa ganz intern, Pflichtblöcke und Produktpass statisch über ppc-sitegen, Port `TransparencySealPort` zu PPC-Seals, neue Befunde CR-06 und CR-07 (Widget und CSP).
>
> **Fassung 1.0.25 (10.12.2026), CRADiPa-Anbindung:** Neues Kapitel [50](50-cradipa-anbindung.md): CRADiPa übernimmt Regelprüfung, Produktpass, PPWR-Leerraum, EPR-Summen, Monitoring und ENISA-Entwurf; PPCShop liefert Daten über API, MCP und Web; Siegel über PPC-Seals und ppcshop-siegel. Befunde CR-01 bis CR-05 an Antigravity, O-104 bis O-106 entschieden (eigener Dienst, Vertrag in PPCShop, Teile von Kap. 44 bis 46 an CRADiPa).
>
> **Fassung 1.0.24 (10.12.2026), Förderung neu:** NLnet hinfällig wegen KI-Policy; Entscheidung O-103: nur FLOSS/fund mit `funding.json`, sonst Eigenfinanzierung ([Förderlandschaft](../foerderung/foerderlandschaft.md)).
>
> **Fassung 1.0.23 (9.12.2026), PPC-Seals und Sicherheitsberichte:** Repository `ppc-sealservice` angelegt (0.1.0, Log-Kern), Adresse `seals.ppc.at` ([49](49-siegeldienste-vertraege.md)). NLnet-Antrag A Fassung 2 mit PPC-Seals, 45.000 €, dazu eine [Lesefassung auf Deutsch](../foerderung/nlnet/A-lesefassung.md). Sicherheitsbericht nach CRA wöchentlich und online, Audit-Verfahren ([29](29-transparenz-cra.md)).
>
> **Fassung 1.0.22 (9.12.2026), PPC-Siegel:** O-102 entschieden: Kein freier Dienst leistet Bündelung, hybride PQC-Siegel, qualifizierten Zeitstempel und WORM zusammen, also baut PPC den Dienst „PPC-Siegel“ selbst ([49](49-siegeldienste-vertraege.md) Abschnitt 6: Prüfung, Bauplan D1 bis D5, Beiträge W-1 bis W-6). Freie Dienste (Sigstore Rekor, OpenTimestamps) dienen als zusätzliche Anker.
>
> **Fassung 1.0.21 (9.12.2026), Siegeldienste und Zahlungsreferenz:** Neues Kapitel [49](49-siegeldienste-vertraege.md): Verträge SD-01 Signierdienst, SD-02 qualifizierter Zeitstempel, SD-03 WORM, provisorisch akzeptiert von den ShopTest-Simulatoren; Vorschläge, solche Dienste selbst anzubieten (O-102). Kap. 08: Belegnummern 6-stellig und numerische Zahlungsreferenz mit MOD-97-Prüfziffern. Kap. 28: sedat 0.2.15.
>
> **Fassung 1.0.20 (9.12.2026), Ticketschnittstelle gebaut:** Die Gegenseite im IT-Ticketsystem ist umgesetzt; Kap. 11 beschreibt jetzt die tatsächlichen Aufrufe, Signatur, Statuswerte und Webhooks. Kontaktdaten der Kunden gehen nicht ins Ticketsystem.
>
> **Fassung 1.0.19 (9.12.2026), Admin entscheidet bei Lieferantenproblemen:** O-99 bis O-101 akzeptiert. IT-Ticket-ID bei jeder Admin-Aktion mit Link, Ticket wird nach Erledigung im Shop automatisch geschlossen. Ablehnung durch einen Lieferanten, keine Antwort binnen 24 Stunden und „kein Lieferant mehr“ werden dem Admin vorgelegt; bei „kein Lieferant mehr“ entscheidet der Admin (woanders bestellen, Alternative, Kunden fragen, stornieren, warten).
>
> **Fassung 1.0.18 (9.12.2026), Admin-Aufgaben, Lager, Lieferanten:** O-94 entschieden. Neues Kapitel [48](48-admin-aufgaben-lager-lieferanten.md): Seite „Offene Punkte“ mit Ticket für jede Admin-Entscheidung (Grundregel G-11), Lagerregel je Artikel und Lager, Lieferantenkategorien mit automatischem Wechsel bei Ablehnung, „kein Lieferant mehr“ mit sofortiger Kundenmitteilung und Wahlmöglichkeiten. Neue offene Punkte O-99 bis O-101. Kap. 05 Sitzung und Warenkorb an 1.0.16/1.0.17 angeglichen.
>
> **Fassung 1.0.17 (9.12.2026), Sitzungsende:** O-98 entschieden: Abschiedssignal beim Verlassen der Seite plus 2 min ohne Folgeanfrage beendet die Sitzung; ohne Signal nach 1 h ohne Lebenszeichen; höchstens 12 h.
>
> **Fassung 1.0.16 (9.12.2026), Sitzung und Warenkorb, Förderentscheidungen:** Der Warenkorb gehört zur Sitzung und wird mit ihr gelöscht (Abmelden, damals 15 min, seit O-98 eine Stunde ohne Lebenszeichen, höchstens 12 h); Bestelllisten bleiben im Konto. ARA-Hinweis = Verpackungsentsorgung bestätigt. O-95 (75 €/h), O-96 (Antragsteller frei wählbar), O-97 (NLnet vor FFG) entschieden; neu O-98 (Lebenszeichen-Grenze).
>
> **Fassung 1.0.15 (9.12.2026), Entscheidungen und Förderunterlagen:** Zeitgrenzen O-91 festgelegt (Sitzung solange aktiv, höchstens 12 h; Kassenstand und Stripe 30 min; Online-Bestellung 24 h; Vorkasse 3 Werktage; PPC-Freigabe 2 Werktage; Rückgabe 30 Werktage, höchstens 7 Wochen; Zustellung 2 Versuche). O-92: Annahme erst nach Zahlung oder Freigabe, dazu Kunden mit **Sofortannahme** auf Rechnung oder SEPA. O-93: Preis ab dem Bestellbutton festgeschrieben. Neuer Ordner [Förderunterlagen](../foerderung/README.md) mit technischer Gesamtbeschreibung, drei NLnet-Anträgen und FFG-Projektbeschreibung; Grafik 23; offene Punkte O-94 bis O-97.
>
> **Fassung 1.0.14 (9.12.2026), Durchsicht, Abläufe, Neuheiten, Buch:** Alle Kapitel und Grafiken durchgesehen (Grafiken auf aktuellen Stand, keine Redis-, Postausgang- oder S-07-Reste mehr; Korrektur-Hinweise als verbindliche Regeln eingearbeitet). Neues Kapitel [47 Abläufe und Rückfälle](47-ablaeufe-rueckfaelle.md): Katalog aller 36 Abläufe mit Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßem Abschluss, Kasse mit Kassenstand und Prüfkette K-01 bis K-20, Preisänderung in der Kasse mit allen Möglichkeiten des Kunden, Grafiken 12 bis 22, Testszenarien RF-01 bis RF-20, neue offene Punkte O-91 bis O-93. Neue Dokumentkategorien: [Neuheiten (Förder-Baukasten)](../neuheiten/README.md), [Buchfassung „einfach erklärt“](../buch/README.md), [Quellenverzeichnis](../quellen/README.md).

> **Fassung 1.0.13 (8.12.2026), Freigaberecht:** Welche Accounts eines Kunden entscheiden, wird beim Kunden hinterlegt und im Kundenkonto angezeigt; Kunden-Admin und PPC-Admin sind bei Freigaben dem Entscheider gleichgestellt ([35](35-verkauf-firmenfunktionen.md), [20](20-kundenkonto.md)).

> **Fassung 1.0.12 (8.12.2026), Verkaufsfunktionen bestätigt:** Wolfgang Preier hat SV-01 bis SV-24 bestätigt ([35](35-verkauf-firmenfunktionen.md)). Neu: Freigaben im Firmenkonto auch durch den Firmen-Admin; OCI-Punchout und cXML (SV-07) später als X-10; Vergleichslisten (SV-11) in der nächsten Version, Daten ab Start; derzeit ein Lager plus Distributoren (SV-16); Zusatzleistungen im selben Ablauf wie Zubehör (SV-17 = SV-10).

> **Fassung 1.0.11 (8.12.2026), KI-Verordnung vollständig:** O-89 geklärt (gemeint war der AI Act). PPC ist **Anbieter und Betreiber** der eigenen KI; Rollen, Verbote, feste Einsatzregeln (keine KI bei Bonität, Personal, Biometrie, Sicherheitsfunktionen), maschinenlesbare Kennzeichnung, KI-Akte und Abläufe H-11 bis H-14 in [44](44-herstellerpflichten-konformitaet.md), Abschnitt 8. O-88 entschieden: Simulatoren im Repository ShopTest ([31](31-schnittstellentests-risiko.md), Umsetzungsstand und Rückgabecodes angeglichen).

> **Fassung 1.0.10 (8.12.2026), PPC als Hersteller:** Entschieden O-85 (PPC ist Hersteller mit allen Pflichten), O-86 (ein aktiver sedat-Knoten plus Failover, S-07 derzeit nicht), O-87 (Stub, virtuelle Bank und virtueller Paketdienst). Neue Kapitel [44 Herstellerpflichten und Produktkonformität](44-herstellerpflichten-konformitaet.md) (alle EU-Regelungen mit Abläufen), [45 Verpackungsverordnung vollständig](45-ppwr-verpackung.md) und [46 Lieferkette, Sicherheitsnachweise und Meldewege](46-lieferkette-sicherheitsnachweise.md) (SBOM, VEX, reproduzierbare Builds, SLSA, signierte Releases, Schwachstellen, Vorfälle, Update-Nachweise). Simulatoren in [31](31-schnittstellentests-risiko.md). Zwei neue Modulwochen H1, H2 vor Stufe 1.
>
> **Fassung 1.0.9 (8.12.2026), Durchsicht auf Vollständigkeit und Widerspruchsfreiheit:** sedat 0.2.10 geprüft (S-01 bis S-06 umgesetzt, Regeln für die Konfiguration, [28](28-eingang-sedat-cluster.md)). Alte Texte an die Entscheidungen angeglichen (kein Redis, `journal.buchen()`, sedat als einziger Eingang, Erstattung, Anlagenverzeichnis, Admin-Stufen, Mitarbeiter, Datenlöschung). Neue Rechtslage eingearbeitet: VerbRÄG 2026 (BGBl I 59/2026), Recht auf Reparatur (BGBl I 60/2026), Produkthaftung neu (PHG 2026), KI-VO Art 50, Let's Encrypt 2027/2028, Windows-PQC. Neue offene Punkte O-85 (Eigenbau-Geräte), O-86 (mehrere aktive sedat-Knoten), O-87 (Übergang bis EBICS und Paketschnittstelle).
>
> **Fassung 1.0.8 (8.12.2026):** Entschieden: Entsperren des Signierdienstes über Clevis/Tang (O-32), Mindestdeckungsbeitrag 5 % (O-83). Rechtstexte NISG 2026 und GütbefG geladen (O-64). sedat 0.2.8 geprüft: S-02 und S-06 vorhanden, S-01 bis auf Rate-Limit je Route (O-61, [28](28-eingang-sedat-cluster.md)).
>
> **Fassung 1.0.7 (8.12.2026):** Domain **`ppcshop.online`** (O-29). Weitere Antworten von Wolfgang Preier zu 31 offenen Punkten eingetragen ([18](18-offene-punkte.md)): u. a. Bereitschaftsknoten in anderem Raum (O-81), Admin nur aus dem Büronetz (O-30), Monats-Release erster Dienstag 20:00 (O-77), qualifizierter Zeitstempel (O-21), Sätze 75 €/h und 0,35 €/km (O-83), CSV-Upload in den Warenkorb (O-84), Vorschlag Ticketschnittstelle (O-24) und Entsperren des Signierdienstes (O-32), Prüfung von sedat 0.2.6 (O-61).

> **Korrekturfassung 1.0.5:** Eine unabhängige Prüfung von 1.0.4 ([Prüfbericht](../review/shopplan-review-1.0.4-unabhaengig.md)) wurde eingearbeitet. Neue verbindliche Kapitel: [39 Datenklassen und Löschung](39-datenklassen-loeschung.md), [40 Ausfallmodell und Journal-Vertrag](40-ausfallmodell-integritaet.md), [41 Architektur, Sicherheit, Prüfung](41-architektur-sicherheit-pruefung.md), [42 Geschäftsregeln](42-geschaeftsregeln-ablaeufe.md), [43 Erweiterungskatalog](43-erweiterungskatalog.md). Wo ältere Kapitel abweichen, gelten diese. Entschieden in 1.0.6: O-78 (Löschregeln), O-79 (Journal über geschützte Datenbankfunktion), O-80 (kein Redis), O-82 (vier Admin-Stufen); O-81, O-83, O-84 am 8.12.2026.

## Worum es geht

PPCShop ist der Webshop von PPC (Einzelunternehmen Ing. Wolfgang Preier, Pilgersdorf). Kunden sind zu etwa 90 % Firmen und zu 10 % Privatpersonen, vor allem in Ostösterreich. Der Shop läuft auf Deutsch und nach österreichischem Recht. Angeboten werden:
- ausgewählte Komplettsysteme und **Pakete** (Laptop-, Arbeitsplatz-, NAS- und Server-Pakete)
- Peripherie und Drucker
- **Hosting** als Dienstleistung und als Colocation (Kunde stellt die Hardware); Miete und Leasing werden nicht angeboten
- eigene **Software-Abos**
- Dienstleistungen: Einrichtung, **Datenlöschung und Entsorgung**

PPC baut den Shop **vollständig selbst** und veröffentlicht ihn **vollständig als Open Source**, mit Beschreibung und Dokumentation. Verkauft wird die Dienstleistung, nicht die Software.

## Der Aufbau in einem Absatz

**sedat** liefert über **seda** die statischen Seiten aus. **sedat ist der einzige öffentliche Eingang** (O-60) und verteilt nach Name und Pfad auf Upstream-Pools mit Gesundheitsprüfung ([28](28-eingang-sedat-cluster.md)). Alles Dynamische läuft über **eigene Dienste hinter sedat**: `ppc-edge` (Konto, Warenkorb, Kasse, Suche, Widerruf, Zustellung), `ppc-payhook` (Zahlungs-Webhooks) und `ppc-mcp` (MCP für KI-Assistenten). Diese Dienste nutzen die Bibliothek `sedat-kern` für interne TLS-Verbindungen (X25519MLKEM768). Dahinter arbeiten die **Kerndienste in Rust** mit **PostgreSQL** als einziger Quelle der Wahrheit (kein Redis, O-80; synchroner Bereitschaftsknoten, [40](40-ausfallmodell-integritaet.md)). Ins **unveränderliche Journal** wird nur über die geschützte Funktion `journal.buchen()` in derselben Transaktion geschrieben (O-79), ein getrennter **Signierdienst** siegelt es, die Siegel werden **öffentlich** gemacht. **M-Con** verschickt alle Mails. Die Zahlungswege richten sich nach [53](53-vertriebsphasen.md). Rechnungen entstehen als **PDF/A mit einer Vorlagen-Engine** und als **E-Rechnung (ebInterface)**. Monatlich geht ein **BuErf-Paket** an die **Steuerberatung (BMD)**. Verwaltet wird über eine **Windows-App (WPF)**, die nur über API und MCP mit dem Kern spricht. Tickets laufen über ein **externes Ticketsystem** mit allgemeiner Schnittstelle ([11](11-support-nachverfolgung.md)).

![Systemarchitektur](../diagramme/01_systemarchitektur.png)

## Was sich gegenüber 0.4.1 geändert hat

Grundlage sind das [Review 0.0.1](../review/shopplan-review.md) und die Entscheidungen von Wolfgang Preier vom 5.12.2026.

| Thema | 0.4.1 | 0.5.0 | Grund |
|---|---|---|---|
| Eingang für APIs und MCP | über sedat | **sedat als einziger Eingang** (O-60); Dienste ohne öffentliche Ports, `sedat-kern` als versioniertes Crate (Korrektur 1.0.5) | Vorgabe |
| Bridges | je Bridge ein Programm | **ein Programm `ppc-edge` mit Modulen**, `ppc-payhook` und `ppc-mcp` getrennt | Review E-02 |
| Journal-Schreibweg | „eine Transaktion über ppc-ledger“ | **geschützte Datenbankfunktion `journal.buchen()` in derselben Transaktion** (Postausgang entfällt) | O-79, 7.12.2026 |
| Signaturschlüssel | Signierdienst oder Token | **eigener Signierdienst `ppc-signer`** auf eigener VM | Review E-05 |
| Eigene PKI, mTLS | Root-CA, Zwischen-CA, Dienst- und Gerätezertifikate | **entfällt**: Let's-Encrypt-Zertifikate, Passkeys bei Personen, private Geheimnisse zwischen Diensten | Vorgabe |
| VPN | WireGuard mit Rosenpass | **kein VPN im Shop**; jede Verbindung TLS 1.3 mit X25519MLKEM768. Fernzugang zur Administration nur über das VPN des Büros ins Büronetz (O-30); das gehört zur Büro-Infrastruktur, nicht zum Shop | Vorgabe |
| Templates | „dieselben Templates wie CurdCMS“ | **Layout-Vertrag**, askama im Shop, Liquid als spätere gemeinsame Sprache | Review E-03; CurdCMS wird nicht eingebunden |
| Admin | WPF „wie CurdCMS“ | **WPF, strikt getrennt über Admin-API und Admin-MCP**; vier Admin-Stufen, kritische Aktionen mit Transaktionsbestätigung (entschieden O-82) | O-82, 7.12.2026 |
| Zustellseite | PWA mit Offline-Betrieb und Gerätezertifikat | **Webseite im Browser, nur online, ohne lokale Daten**; Anmeldung per Passkey; Übergabe per **QR-Code** und Unterschrift des Empfängers oder **Abstellen mit Foto** | Vorgabe |
| seda | 0.3 mit Laden bei Bedarf | **seda unverändert (0.2.4)**, ohne Laden bei Bedarf und ohne Erweiterungen; zwei seda-Instanzen (Seiten unter `www.ppcshop.online`, Medien unter `medien.ppcshop.online`), alles im Arbeitsspeicher, Edge-VM rund 32 GB (siehe [03](03-webseiten-seda.md)) | Review E-13, Mengengerüst |
| Zahlung | Stripe + Mollie | Phase 1 nur persönlich freigeschaltete Direktkunden auf Rechnung. Phase 2 zusätzlich angemeldete Firmen mit Rechnung, Direktüberweisung, SEPA-Lastschrift und Kreditkarte über Stripe. Phase 3 zusätzlich Laufkundschaft und Privatkunden mit Direktüberweisung und SEPA-Lastschrift ohne Online-Limit sowie Karte, Klarna und PayPal über Stripe bis einschließlich 1.000 € brutto je Bestellung. | Vorgabe 16.12.2026 |
| Zahlart-Rabatte | je Zahlart | **je Zahlart, Artikel, Artikelgruppe und Kunde**, überall angezeigt | Vorgabe |
| Mahnwesen, Sperre | nicht geplant | **Mahnstufen, Verzugszinsen, Kundensperre, Leistungssperre** | Vorgabe |
| Abos und Hosting | Stichwort | **eigenes Kapitel [19](19-abos-hosting.md)**: Hosting als Dienstleistung, Colocation, Abos | Vorgabe |
| Umsatzsteuer | nur AT | **EU-OSS vorgesehen** | Vorgabe |
| Support | eigenes ppc-support | **Tickets im externen Ticketsystem**; im Shop nur Verknüpfung und Stub-Schnittstelle | Review E-11 |
| Rechnung | PDF/A | **PDF/A-3b aus einer grafischen Vorlagen-Engine mit eingebetteter E-Rechnung** (Factur-X und ebInterface 6.1) ab Start, Peppol über **ecosio** für EU und Bund | Vorgabe 6.12.2026 |
| Pakete | nicht geplant | **Pakete aus Produkten, automatisch ausgepreist** | Vorgabe |
| Marktpreise | nicht geplant | **Preisvergleich-Feeds** und **Marktpreis-Crawler** | Vorgabe |
| Gesamttest | Testclient und Szenarien | **vollautomatischer Gesamttest** mit virtuellen Systemen vor jedem Rollout, eigenes Repository ([26](26-gesamttest.md)) | Vorgabe 6.12.2026 |
| Skalierung | ein Knoten je Schicht | **1 bis m Eingänge, 1 bis n Datenspeicher**, zustandslos, Leiterwahl, Warteschlangen in PostgreSQL ([27](27-skalierung-nm.md)) | Vorgabe 6.12.2026 |
| Wareneingang | Seriennummer | **Eingangskontrolle** mit Datum, Uhrzeit, Kontrolleur, Anmerkung; Entscheidung bei Schaden | Vorgabe 6.12.2026 |
| Zustellung | Zustellseite | **einfache Webseite im Browser** (1.0.2; zuvor native App): Zusteller-ID mit Passkey, Passwortsafe, Zeiterfassung mit GPS, Standort alle 5 Minuten bei geöffneter Seite, festes QR-Etikett am Paket | Vorgabe 7.12.2026 |
| Kunden-App | nicht geplant | **Handy-Apps auf später verschoben** (1.0.2; Planung in [25](25-kunden-app.md) bleibt); Windows/Mac: installierbare Web-App (entschieden); Bestellen nur mit Konto | Vorgabe 7.12.2026 |
| Kundenkonto | Bestellungen, Belege | **Kundenakte**: Aktivitäten, Käufe, Belege, Tickets, Geräte mit Seriennummern; lebenslang auf Wahl des Kunden ([39](39-datenklassen-loeschung.md)) | Vorgabe, Korrektur 1.0.5 |
| Marketing | nicht geplant | **Newsletter und Alarme mit Double-Opt-in** | Vorgabe |
| Lieferzeit | Angabe aus Feed | **Prognose** bei Produktauswahl und im Warenkorb | Vorgabe |
| Kompatibilität | nicht geplant | **Kompatibilitätsprüfung** online, später per KI | Vorgabe |
| MCP | angemeldete Werkzeuge | **anonym**; Warenkorb vorbereiten; Ticket-Stub; Bestellschnittstelle später signiert | Review E-07, Vorgabe |
| Siegel | WORM und Steuerberatung | zusätzlich **öffentlich** | Vorgabe |
| Lizenz | offen | **Apache-2.0 für Code, CC0 für Dokumentation, CRA-Seite und Rechtshinweise** (O-44) | Vorgabe 6.12.2026 |
| Eingang | sedat nur für Webseiten | **sedat zentraler Eingang**, von Wolfgang zum n:m-IP-Frontend-Proxy ausgebaut ([28](28-eingang-sedat-cluster.md), O-60) | Vorgabe 6.12.2026 |
| KI | – | **lokales Modell über ollama** für Suche, Angebote, Freigabe-Mails, Mail-Bestellungen, Mailvorlagen, Zubehör-Vorschläge ([34](34-ki-lokal.md)) | Vorgabe 6.12.2026 |
| Verkauf und Firmen | – | Kontobestätigung, Angebotsanfrage ohne Anmeldung, Listen, Budgets, Gutscheine, Staffeln ab 11 Stück, Bewertungen mit Pinguinen, mehrere Läger, Zusatzleistungen ([35](35-verkauf-firmenfunktionen.md)) | Vorgabe 6.12.2026 |
| Offenheit, CRA | Hinweis im Sicherheitskapitel | **öffentliche Transparenz- und CRA-Seite** ohne Anmeldung, Inhalte gemeinfrei ([29](29-transparenz-cra.md)) | Vorgabe 6.12.2026 |
| Unabhängigkeit von GitHub | – | **vollständiger lokaler Spiegel** auf dem PC von Wolfgang ([30](30-lokale-sicherung.md)) | Vorgabe 6.12.2026 |
| Schnittstellentests | Testdoppel | **Simulator je Schnittstelle**, Rauchtest aller Funktionen nach jeder Änderung, Risikobewertung ([31](31-schnittstellentests-risiko.md)) | Vorgabe 6.12.2026 |
| Sicherheit | Sicherheitsprüfung vor Start | **Selbstangriff** und Bewertung je Angreifer mit Bollwerken; Notbetrieb 1 h, Wiederanlauf 24 h, geprüftes Ausfallmodell ([40](40-ausfallmodell-integritaet.md)) ([32](32-selbstangriff-sicherheit.md)) | Auftrag 6.12.2026 |
| Überwachung | Prometheus, Alarme | **aktive Proben** und **öffentliche Statusseite** Grün/Orange/Rot ([33](33-ueberwachung-statusseite.md)) | Auftrag 6.12.2026 |
| Hosting | Miete, Leasing, Colocation | **keine Miete, kein Leasing** | Vorgabe 6.12.2026 |
| Pakete | für alle | **nur für Firmen** | Vorgabe 6.12.2026 |
| Etikettendrucker | offen | **DYMO LabelWriter 5XL** am LAN | Vorgabe 6.12.2026 |
| Routenplaner | offen | **Valhalla** als eigener interner Dienst | Vorgabe 6.12.2026 |
| Widerrufsbutton | im Kundenkonto | **ohne Anmeldung erreichbar** | § 13a FAGG (WKO-Hinweis) |
| Online-Zahlung | ein Zahlungsadapter | Zahlungs-API mit Plugins nach [53](53-vertriebsphasen.md) | Vorgabe 16.12.2026 |
| Auslieferung | Gesamttest vor jedem Rollout | **Fehlerklassen**: Betriebsfehler sofort mit Basistests, Kleinigkeiten und Erweiterungen im Monats-Release, **Rückfall auf die Vorversion** bei jedem Update ([36](36-release-zyklus-rueckfall.md)) | Vorgabe 7.12.2026 |
| Zustellkosten | ab 100 € frei | Laufkundschaft: **Staffel** nach Fahrzeit ab Kunden-PLZ: 100 € → 30 min, 200 € → 60 min, 500 € → 2,5 h frei, sonst 50 €/h; **Abnahmevertrag: keine Zustellkosten**; Anzeige im Kundenkonto | Vorgabe 7.12.2026 |
| Servicedienste | – | **Anlagenverzeichnis** (bisher „Digitaler Zwilling“), **Zero-Touch-Nachbestellung**, **KI-Angebots-Konfigurator** ([37](37-servicedienste-ideen.md)) | Vorgabe 7.12.2026 |

## Dokumente

| Kapitel | Inhalt |
|---|---|
| [01 Anforderungen](01-anforderungen.md) | Eckdaten, Kundenarten, Regeln, funktionale und nicht-funktionale Anforderungen |
| [02 Architektur](02-architektur.md) | Komponenten, Adressen, Zonen, Entscheidungen |
| [03 Webseiten und seda](03-webseiten-seda.md) | Seitenerzeugung, Layout-Vertrag, Medien, seda 0.2.4 und was fehlt, Pflichtangaben |
| [04 Dienste, APIs und MCP](04-dienste-api-mcp.md) | ppc-edge, ppc-payhook, ppc-mcp, Endpunkte, Sitzungen, Kasse |
| [05 PostgreSQL](05-daten-postgresql.md) | Schemas, Rollen, kurzlebige Daten ohne Redis |
| [06 Journal](06-journal.md) | Schreibweg über geschützte Funktion, Hash-Kette, Signierdienst, öffentliche Siegel |
| [07 Katalog, Preis, Pakete](07-import-preis.md) | Import, Kalkulation, Pakete, Kompatibilität, Marktpreise, Lieferprognose |
| [08 Zahlung und Forderungen](08-zahlung.md) | Zahlarten, Rabatte, SEPA über EBICS, Mahnwesen, Sperre, Rückbuchungen |
| [09 Lieferung](09-lieferung.md) | Zustellung, Zustellstaffel, Zustellseite im Browser, QR-Etikett am Paket, Live-Verfolgung, Zeiterfassung, Passwortsafe, Paket, Lieferstörungen |
| [10 Rückgaben, Gutschriften, Entsorgung](10-rueckgaben-guthaben.md) | Rücktritt, Gutschrift, Kundenguthaben mit Rücküberweisung, Reklamation beim Lieferanten, Datenlöschung |
| [11 Support, Mails, Nachverfolgung](11-support-nachverfolgung.md) | Ticketsystem, Mails, Zeitleiste |
| [12 Buchführung, BMD, E-Rechnung, OSS](12-buchfuehrung-bmd.md) | BuErf, Rechnungsvorlagen, ebInterface, OSS, Inventur |
| [13 Administration](13-administration.md) | Windows-App, Admin-API, Admin-MCP |
| [14 Sicherheit und PQC](14-sicherheit-pqc.md) | Verschlüsselung, Authentisierung ohne PKI, Härtung, CRA |
| [15 Tests](15-tests.md) | Testkonzept |
| [16 Betrieb](16-betrieb.md) | Rechenzentrum, Auslieferung, Überwachung, Logs, Kosten |
| [17 Umsetzungsplan](17-umsetzungsplan.md) | Modulwochen, Vorlaufpunkte |
| [18 Offene Punkte](18-offene-punkte.md) | Fragen an die Steuerberatung, WKO, Partner und intern |
| [19 Abos und Hosting](19-abos-hosting.md) | Verträge, Hosting, Colocation, Abrechnung |
| [20 Kundenkonto und Firmen](20-kundenkonto.md) | Privat und Firma, Firmenbenutzer, Kundenakte |
| [21 Marketing und Auffindbarkeit](21-marketing.md) | Newsletter, Alarme, Preisvergleich, SEO, Statistik |
| [22 Datenschutz](22-datenschutz.md) | Verarbeitungsverzeichnis, Löschfristen, Auftragsverarbeitung |
| [23 Gestaltung und Bedienung](23-gestaltung.md) | Seitenaufbau, Produktseite, 3D, Barrierefreiheit |
| [24 Rechtstexte](24-rechtstexte.md) | alle Texte, die der Shop braucht |
| [25 PPC-App (später)](25-kunden-app.md) | native App für iPhone und Android, auf später verschoben; Bewertung Windows/Mac |
| [26 Gesamttest](26-gesamttest.md) | vollautomatischer Test des ganzen Ablaufs mit virtuellem Kunden, Admin, Produkt, Paket und Zahlung; eigenes Repository |
| [27 Skalierung n:m](27-skalierung-nm.md) | 1 bis m Eingänge mit 1 bis n Datenspeichern und Diensten; Kommunikation, Leiterwahl, Warteschlangen |
| [28 Eingang und sedat-Cluster](28-eingang-sedat-cluster.md) | sedat als einziger Eingang, Stand 0.2.10 mit Pools, Gesundheitsprüfung und Limits je Route, Regeln für die Konfiguration, Routendienst Valhalla |
| [29 Transparenz und CRA](29-transparenz-cra.md) | öffentliche Seite ohne Anmeldung, Update-Aufzeichnung, SBOM, Siegel, Rechtsverweise; Lizenzvergleich |
| [30 Lokale Sicherung](30-lokale-sicherung.md) | Spiegel aller Bestände auf dem PC, Build ohne Internet, Vorgehen bei Sperre durch GitHub |
| [31 Schnittstellentests und Risiko](31-schnittstellentests-risiko.md) | Simulator je Schnittstelle, Rauchtest, Risiko- und Sicherheitsbewertung |
| [32 Selbstangriff und Sicherheit](32-selbstangriff-sicherheit.md) | Bewertung je Angreifer, Bollwerke, Notbetrieb, Wiederanlauf, Angriffsplan |
| [33 Überwachung und Statusseite](33-ueberwachung-statusseite.md) | aktive Proben, öffentliche Statusseite Grün/Orange/Rot |
| [34 KI im Shop](34-ki-lokal.md) | lokales Modell, RAG, KI-Suche, Agenten für Angebote, Freigaben, Mail-Bestellungen |
| [35 Verkauf und Firmenfunktionen](35-verkauf-firmenfunktionen.md) | Entscheidungen SV-01 bis SV-24 und ihre Umsetzung |
| [36 Release-Zyklus und Rückfall](36-release-zyklus-rueckfall.md) | Fehlerklassen, Monats-Release, Tests je Klasse, Rückfall auf die Vorversion, Rückfalltest |
| [37 Servicedienste](37-servicedienste-ideen.md) | Anlagenverzeichnis (B2B-Abo mit Quartalsbericht), Zero-Touch-Nachbestellung per QR, KI-Angebots-Konfigurator |
| [38 Mehrere Läger](38-mehrere-laeger-aufwand.md) | Aufwand für Läger an mehreren Orten: Eingang bis Qualitätskontrolle |
| [39 Datenklassen, Löschung, Aufbewahrung](39-datenklassen-loeschung.md) | drei Datenklassen, Fristen je Dokumentart, zehn Regeln, Löschregister (neu 1.0.5) |
| [40 Ausfallmodell und Journal-Vertrag](40-ausfallmodell-integritaet.md) | Fehlerdomänen, RPO/RTO je Fall, Schreibstopp, manueller Wechsel, Idempotenz, Hash-Vertrag, Merkle, Prüfpaket, Rechnungsdatenmodell (neu 1.0.5) |
| [41 Architektur, Sicherheit, Prüfung](41-architektur-sicherheit-pruefung.md) | modularer Monolith, sedat-Eingang, kein Redis, QR-Referenzen, PQC je Schnittstelle, Admin-Stufen, Restrisiken, Release-Prüfung, Teststufen, Statusfarben, KI, Rechtsprüfungen (neu 1.0.5) |
| [42 Geschäftsregeln und Abläufe](42-geschaeftsregeln-ablaeufe.md) | Erstattung, Wirtschaftlichkeit, Preise und Rabatte, Beschaffung, Auftragsakte, Aufgabenliste, Mail-Status, Korrekturliste (neu 1.0.5) |
| [43 Erweiterungskatalog](43-erweiterungskatalog.md) | Ideen nach dem Start: Produktausweis, Rückruf, Investitionsplanung, Zustelltage, Kundenlager, Konfigurationspass, Geschäftssimulator (neu 1.0.5) |
| [44 Herstellerpflichten und Produktkonformität](44-herstellerpflichten-konformitaet.md) | Rollen je Produktgruppe, Register aller EU-Regelungen mit Umsetzung, Konformitätsweg Eigenbau, Herstellerakte, Abläufe H-01 bis H-10 (neu 1.0.10); KI-Verordnung vollständig mit KI-Akte, H-11 bis H-14 (1.0.11) |
| [45 Verpackungsverordnung (PPWR) vollständig](45-ppwr-verpackung.md) | Rollen, Zeitplan bis 2040, Stammdaten, Leerraum, Mehrweg, Registrierung, Mengenmeldung, Abläufe P-01 bis P-10 (neu 1.0.10) |
| [46 Lieferkette, Sicherheitsnachweise, Meldewege](46-lieferkette-sicherheitsnachweise.md) | eingebettete SBOM, CycloneDX, OpenVEX, Feeds, `ppc-vuln`, reproduzierbare Builds, SLSA, signierte Releases, Sicherheitsakte, Update-Nachweise, Schwachstellen- und Vorfallablauf, Pflichtenkalender (neu 1.0.10) |
| [47 Abläufe und Rückfälle](47-ablaeufe-rueckfaelle.md) | Katalog aller 36 Abläufe A-01 bis A-36 mit Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßem Abschluss; Kasse mit Kassenstand und Prüfkette K-01 bis K-20; Preisänderung in der Kasse; Grafiken 12 bis 22 (neu 1.0.14) |
| [48 Admin-Aufgaben, Mindestlager, Lieferantenwahl](48-admin-aufgaben-lager-lieferanten.md) | Seite „Offene Punkte“ mit Ticket für jede Admin-Entscheidung; Lagerregel je Artikel und Lager (Mindestlager oder „extern genügt“); Lieferantenkategorien bevorzugt, nur wenn nötig, vermeiden; automatischer Lieferantenwechsel; „kein Lieferant mehr“ mit Kundenmitteilung; Tests RF-22 bis RF-31 (neu 1.0.18) |
| [49 Siegeldienste: Verträge und eigenes Angebot](49-siegeldienste-vertraege.md) | Verträge SD-01 Signierdienst, SD-02 qualifizierter Zeitstempel (V-39), SD-03 WORM (V-08), provisorisch akzeptiert von den ShopTest-Simulatoren; Vorschläge für eigene Siegeldienste und Repositories (O-102) (neu 1.0.21) |
| [50 CRADiPa im PPCShop](50-cradipa-anbindung.md) | Anbindung von CRADiPa über Schnittstellen statt Doppelentwicklung: Zuständigkeiten, entfallende Planteile, Verträge SD-04 bis SD-09 (Produktdaten, Packplatz/EPR, Überwachung, Web, Siegel, MCP), Befunde CR-01 bis CR-05 (neu 1.0.25) |
| [51 Abnahme](51-abnahme.md) | Vom fertigen Modul zum nachweisbar betriebenen Shop: Befunde nach Freigaberisiko, CRA-Rollen je Produktart, Proben P-01 bis P-04 (1.0.31) |
| [52 Rollenproben, automatischer Gesamttest und Termine](52-beratung-terminplan.md) | automatische Rollenproben auf Staging, Abdeckungsbericht statt Handprotokollen, Terminvorschlag (1.0.31, geändert 1.0.33) |
| [53 Vertriebsphasen](53-vertriebsphasen.md) | drei Phasen: Direktkunden auf Rechnung, Firmen, öffentlicher Privatshop; Zahlarten und Online-Limit je Phase (1.0.32, ergänzt 1.0.33) |
| [54 Tiefenprüfung, Benchmark und KI-Terminplan](54-tiefenpruefung-benchmark-ki-plan.md) | kapitelübergreifende Schwachstellenanalyse (Architektur, Sicherheit, CRA, Widersprüche), UX-/Admin-Hebel, weltweiter Benchmark führender Shopsysteme, Solo-AI-Review-Governance und 2-Szenarien-Terminplan (1.0.35) |
| [Recht](../recht/README.md) | Rechtsregister |
| [BMD](../bmd/buerf-spezifikation.md) | BuErf-Spezifikation und [Brücke](../bmd/bruecke/README.md) |

Co-Autoren: OpenAI Codex, Google Antigravity (Gemini)

## Entscheidung vom 20.12.2026 · Co-Autor OpenAI Codex

Administratoren verwalten Zugänge interaktiv an der Serverkonsole oder per SSH mit Terminal. Dafür ist der berechtigte Wechsel zum Dienstkonto erforderlich. Die Weboberfläche bleibt für die Kontenverwaltung schreibgeschützt. Nur die Bindung eines vorher genehmigten Passkeys per Einmalcode bleibt im Browser möglich. Die dritte Fehlanmeldung sperrt zehn Minuten. Die zehnte Sperre bleibt bis zur manuellen Freigabe bestehen und erzeugt eine Mail- und Ticketaufgabe. [Betriebsanleitung](https://github.com/WPreier/PPCShop/blob/main/docs/console.md). Ältere Webfreigaben für Konten und Passkeys sind historisch. Die übrigen Fachfreigaben bleiben getrennt zu behandeln.
