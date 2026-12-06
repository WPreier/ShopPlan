# Review des Shopplans PPCShop

| | |
|---|---|
| **Dokument** | Review des Shopplans (Repository `ShopPlan`) |
| **Version** | **0.0.4** |
| **Stand** | 5. Dezember 2026 |
| **Geprüfte Plan-Fassung** | 0.4.1 vom 5.12.2026 (Commit `5d70054`) |
| **Erstellt von** | Claude (Opus 5.5) im Auftrag von Wolfgang Preier |
| **Status** | Entscheidungen eingetragen; Vergleich mit europäischen Shopsystemen ergänzt (zur Besprechung) |

## Änderungsprotokoll

Versionsschema: `Major.Minor.Patch`. Jede Änderung erhöht die Patchnummer um eins und wird hier mit Inhalt, Person und Datum eingetragen. Jede Änderung nach 0.0.1 wird vorab mit Wolfgang Preier besprochen.

| Version | Datum | Wer | Was |
|---|---|---|---|
| 0.0.1 | 05.12.2026 | Claude (Opus 5.5), beauftragt von Wolfgang Preier | Erstfassung: Prüfung der Vollständigkeit, offene Architekturentscheidungen, technische Risiken, Einbindung von sedat, seda, M-Con, CurdCMS und tannbru, weitere Ideen, Vorschlag für nächste Schritte |
| 0.0.2 | 05.12.2026 | Claude (Opus 5.5), beauftragt von Wolfgang Preier (Freigabe im Projekt-Thread, Auswahl „Plan 0.5.0 + Review 0.0.2“) | Neuer Abschnitt 10: Entscheidungen von Wolfgang Preier zu E-01 bis E-14 und weiteren Vorgaben (Stand 18:23 und 22:11 Uhr), Antworten zu den Informationslücken, Verweis auf die Umsetzung in Plan 0.5.0. Inhalt der Abschnitte 1 bis 9 unverändert (Stand 0.0.1). |
| 0.0.3 | 06.12.2026 | Claude (Opus 5.5), beauftragt von Wolfgang Preier (Auftrag im Projektchat, 6.12.2026, 01:22 Uhr) | Alle Nennungen der Steuerberatung mit Namen und des danach benannten Helpdesk-Projekts entfernt; ersetzt durch „Steuerberatung“ bzw. „externes Ticketsystem“. Abschnitt 10.3: O-27 geklärt (bis 100.000 € Umsatz pro Jahr, Antwort von Wolfgang Preier am 6.12.2026). Sonst inhaltlich unverändert. |
| 0.0.4 | 06.12.2026 | Claude (Opus 5.5), beauftragt von Wolfgang Preier (Auftrag im Thread, 6.12.2026, 01:37 Uhr) | Neuer Abschnitt 11: Vergleich des Plans mit den in Europa gebräuchlichen Shopsystemen (Funktionen und Abläufe), Liste möglicher Lücken SV-01 bis SV-24 mit Empfehlung. Abschnitt 10.2 um die Vorgaben vom 6.12.2026 ergänzt (kein VPN, Kunden-App, seda unverändert, Zahlarten, Erstattung nur aufs Konto). |

---

## 1. Das Wichtigste in Kürze

Der Plan ist für eine Fassung 0.4 **ungewöhnlich gründlich**: Recht, Journal, BMD-Übergabe, Kryptografie und Tests sind tiefer ausgearbeitet als bei den meisten Shop-Projekten, die tatsächlich in Betrieb gehen. Die Grundrichtung (statisch über seda, Dynamik nur über Bridges, PostgreSQL als einzige Wahrheit, unveränderliches Journal) ist schlüssig und passt zu den eigenen Projekten.

Vor dem Start von Woche 1 sollten aber noch einige Dinge geklärt werden:

1. **Es fehlen fachliche Eckdaten**, vor allem das Mengengerüst (Artikel, Bestellungen, Besucher), die Unternehmensgröße und die Details der Software-Abos und des Hostings (Abschnitt 3.2).
2. **Abos und Hosting haben kein eigenes Konzept.** Wiederkehrende Rechnungen, SEPA-Mandate, Kündigung und Bereitstellung fehlen im Datenmodell und im Zeitplan (L-01). Dazu kommt eine steuerliche Lücke: Elektronische Dienstleistungen an Privatkunden im EU-Ausland können unter den One-Stop-Shop fallen (L-16).
3. **Fünf Architekturentscheidungen sollten vor Woche 1 bzw. 2 fallen.** Am dringendsten ist, wie ppc-core und ppc-ledger in *einer* Bestellung zusammenarbeiten. Der Plan verspricht dort eine gemeinsame Transaktion über zwei Dienste, die es so nicht gibt (E-01).
4. **Zwei Annahmen über eigene Projekte stimmen so nicht:**
   - Die Shop-Templates können nicht „dieselben“ sein wie in CurdCMS: CurdCMS plant Scriban, der Shop askama (E-03).
   - Die Zustell-PWA kann einen nicht exportierbaren WebCrypto-Schlüssel nicht als TLS-Client-Zertifikat nutzen, und sedat prüft heute keine Client-Zertifikate (E-06).
5. **Die eigenen Projekte sind unterschiedlich weit:**
   - sedat: PQC ist auf einem Branch fertig, aber noch nicht in `main`.
   - seda: Für 0.3 fehlt deutlich mehr als nur das Laden bei Bedarf.
   - M-Con: kann PDF-Anhänge bereits.
   - CurdCMS: ist noch reine Planung und darf deshalb nicht auf dem kritischen Pfad liegen.
6. **Der Zeitplan mit 12 Modulwochen ist sehr ehrgeizig.** Ich empfehle einen klaren Schnitt für Start 1 und einen frühen internen „Start 0“ (Auftragsabwicklung, Journal, Rechnung, BuErf ohne öffentlichen Shop).

Ampel je Bereich:

| Bereich | Bewertung | Kurzbegründung |
|---|---|---|
| Geschäftsregeln Kunde, Steuer, Lieferung | 🟢 gut | klare Regeltabelle; OSS bei Abos fehlt |
| Recht und Pflichtangaben | 🟢 gut | sehr vollständig; Originaltexte noch nicht abgeglichen |
| Journal und Ordnungsmäßigkeit | 🟢 gut | stark; Schreibweg zwischen den Diensten offen (E-01) |
| BMD-Übergabe | 🟢 gut | sauber; hängt an der Steuerberatung (V-01) |
| Architektur Rand (sedat, seda, Bridges) | 🟡 mittel | Lücken zwischen Plan und Ist-Stand von sedat und seda |
| Sortiment Abos und Hosting | 🔴 fehlt | kein Konzept, kein Modul |
| B2B-Funktionen (Firmenkonten, Angebote, Mahnwesen) | 🟡 mittel | nur angedeutet |
| Gestaltung, Navigation, SEO, Marketing | 🔴 fehlt | kein Kapitel |
| Betrieb und Kosten | 🟡 mittel | Technik gut, Zahlen (Kosten, RTO, Personal) fehlen |
| Zeitplan | 🟡 mittel | Vorlaufpunkte gut gelöst, Modulwochen sehr knapp |

---

## 2. Grundlage und Vorgehen

**Gelesen wurden:**
- alle 19 Kapitel in `docs/`
- `README.md` und `CHANGELOG.md`
- das Rechtsregister (`recht/README.md`, `quellen.tsv`)
- die BuErf-Spezifikation und der Entwurf der BuErf-Brücke
- das Testkonzept mit Szenarienkatalog

**Geprüfte Repositories (Stand 5.12.2026):**

| Repository | Stand | Bemerkung |
|---|---|---|
| WPreier/ShopPlan | `5d70054`, Fassung 0.4.1 | Gegenstand des Reviews |
| WPreier/PPCShop | nur README und LICENSE | noch kein Code |
| WPreier/sedat | `main` 0.1.43 (`0c09675`, 22.11.); Branch `cursor/pqc-and-dns01-guides` 0.1.47 (`1170133`, 5.12.) | PQC auf dem Branch umgesetzt |
| WPreier/seda | 0.2.3, Konfigurationsschema 2 (`64ae78d`, 22.11.) | |
| WPreier/M-Con | 0.1.5 (`2b1f1aa`, 25.11.) | |
| WPreier/CurdCMS | `f46393b`, 4.12., Planungsphase | privat, gelesen |
| WPreier/tannbru | 0.1.0.3 (`202917c`, 3.12.) | Nachfolger von ppc-contact |

**Kennzeichnung:**
- **[geprüft]**: im Code oder in der Dokumentation des jeweiligen Repositorys nachgesehen.
- **[Annahme]**: aus Namen oder Plan abgeleitet, nicht im Code bestätigt.
- **[zu prüfen]**: rechtliche oder technische Aussage, die ich nicht gegen eine Primärquelle abgeglichen habe.

Rechtliche Anmerkungen in diesem Review sind Hinweise für die Klärung mit WKO, Steuerberatung oder Anwalt und keine Rechtsberatung.

Nummerierung in diesem Dokument:

| Präfix | Bedeutung |
|---|---|
| I | fehlende Information, die PPC liefern muss |
| L | Lücke im Plan (Thema ohne Konzept) |
| K | Widerspruch oder Unstimmigkeit |
| E | offene Architekturentscheidung |
| T | technisches Risiko oder Annahme, die zu prüfen ist |
| P | eigenes Projekt |
| N | Idee oder Erweiterung |

---

## 3. Vollständigkeit der Informationen

### 3.1 Was gut abgedeckt ist

- **Kunden-, Steuer- und Lieferregeln** als eine Entscheidungstabelle (Kapitel 01). Dazu gehört die Begründung, warum EU-Firmen nicht abholen und keine Pakete ins Ausland gehen.
- **Journal:** Feldliste, Ereignistypen, fünf Schutzebenen und eine ehrliche Beschreibung der Grenzen (Superuser).
- **Pflichtangaben je Produkt** mit Datenquelle und Veröffentlichungssperre bei fehlenden Feldern.
- **Zahlung:**
  - Kostenvergleich und Adapter-Prinzip
  - nur Rabatte je Zahlart, keine Aufschläge
  - Statusabfrage beim Anbieter statt Vertrauen in den Webhook
- **BuErf:** Paketaufbau, Spaltenvorschlag, Testimport als Abnahmekriterium.
- **Testkonzept:**
  - zehn Ebenen
  - Testuhr als Teil der Architektur
  - Testdoppel für alle Partner
  - `ppc-verify` nach jedem Testlauf
- **Vorlaufpunkte** bei Partnern, die sofort starten und parallel laufen.

### 3.2 Fehlende Informationen, die PPC liefern muss

| Nr. | Information | Wofür sie gebraucht wird | Bis wann |
|---|---|---|---|
| I-01 | **Mengengerüst:**<br>• Anzahl aktiver Artikel und Artikel in den Feeds<br>• Bestellungen pro Tag (heute und Ziel)<br>• Besucher pro Tag<br>• Anteil Firma/Privat<br>• durchschnittlicher Warenkorb | Größe von seda-Budget und VMs, Lasttest (die „200 gleichzeitigen Besucher“ sind derzeit gesetzt, nicht abgeleitet), Zahlungsmix, Frage nach seda-Lazy überhaupt (E-13) | vor Woche 1 |
| I-02 | **Unternehmensdaten:**<br>• Rechtsform<br>• Mitarbeiterzahl und Umsatz (Kleinstunternehmen ja/nein)<br>• Gewerbeberechtigungen | Ausnahme im Barrierefreiheitsgesetz, Erleichterungen bei Verpackung (O-04), Impressum | vor V-05 |
| I-03 | **Personen und Rollen:**<br>• wer arbeitet in der Admin-App<br>• wer stellt zu<br>• Vertretung<br>• Erreichbarkeit bei Störungen | Rechte und Vier-Augen-Regeln in der Admin-App, Betriebshandbuch, Bereitschaft | vor Woche 7 |
| I-04 | **Bestandsdaten:**<br>• bestehende Kunden<br>• Personenkonten bei der Steuerberatung<br>• laufende Rechnungsnummernkreise<br>• offene Posten<br>• bestehende Abos und Hosting-Verträge | Datenübernahme, Nummernkreise ohne Kollision, Abstimmung mit der Steuerberatung | vor Woche 6 |
| I-05 | **Software-Abos und Hosting im Detail:**<br>• Produkte, Laufzeiten, Kündigungsfristen<br>• Abrechnungsrhythmus, Preisanpassung<br>• Bereitstellung (manuell oder automatisch)<br>• Lizenzschlüssel<br>• Rolle von Malama (Wiederverkauf oder Vermittlung, O-10) | ganzes Abo-Modul (L-01), Steuer (L-16), Rücktrittsregeln (L-02) | vor Woche 3 |
| I-06 | **Erscheinungsbild und Adressen:**<br>• Logo, Farben, Schriften<br>• Domain des Shops<br>• Absenderadressen<br>• Verhältnis zur bestehenden PPC-Website (PPCWeb) | Templates, Zertifikate, SPF/DKIM/DMARC, Navigation zwischen Website und Shop | vor Woche 4 |
| I-07 | **Budgetrahmen** für laufende Kosten: Rechenzentrum, Objektspeicher, Hardware-Token, Rechtsprüfung, Zahlungsgebühren, optional qualifizierter Zeitstempel | Auswahl bei O-09, O-21, E-05 und E-12 | vor V-08 |
| I-08 | **Eigenes Lager:** Gibt es Lagerbestand oder nur Beschaffung auf Bestellung? Lagerorte? | Wareneingang, Inventur, Bestandsbewertung (L-04) | vor Woche 3 |
| I-09 | **Bank:** Institut, EBICS-Vertrag möglich? | V-04, O-14 | sofort |
| I-10 | **Dienstleistungspreise:**<br>• Einrichtung, Vor-Ort-Service, Stundensätze<br>• Anfahrt außerhalb der Gratiszone | Kalkulation („+ Einrichtung“ in Kapitel 07), Angebote | vor Woche 3 |
| I-11 | **Rechtstexte:** Gibt es AGB, Datenschutzerklärung, Impressum schon? Wer schreibt sie neu? V-09 sieht nur die Prüfung vor. | Start 1 | vor V-09 |
| I-12 | **Erste Distributoren:** welche zwei Feeds zuerst (Woche 3), welche Formate | Woche 3 | vor Woche 3 |

### 3.3 Lücken im Plan

| Nr. | Thema | Was fehlt | Wichtigkeit |
|---|---|---|---|
| L-01 | **Abo- und Hosting-Verwaltung** | Vertragsobjekt mit Laufzeit, Verlängerung und Kündigung; wiederkehrende Rechnungen; SEPA-Lastschrift-Mandate (Mollie); Preisanpassung; Zahlungsausfall und Sperre; Bereitstellung und Abschaltung. Es gibt kein Schema (`vertrag`/`abo`), keine Ereignistypen (z. B. ABO_BEGONNEN, ABO_VERLAENGERT, ABO_GEKUENDIGT) und keine Modulwoche. Woche 10 nennt „Abos“ nur als Stichwort. | hoch |
| L-02 | **Rücktritt bei Dienstleistungen und digitalen Inhalten** | Für Software und Hosting gelten andere Regeln als für Ware: Beginn vor Ablauf der Frist nur auf ausdrücklichen Wunsch, anteiliges Entgelt, Erlöschen bei digitalen Inhalten (§§ 10, 16, 18 FAGG) [zu prüfen]. Kasse und Pflichtinformationen müssen das abbilden. | hoch |
| L-03 | **Mahnwesen und Kreditrisiko** | Mahnstufen, Mahnspesen, Verzugszinsen (B2B nach § 456 UGB, B2C nach § 1000 ABGB) [zu prüfen]. Kriterien für die „Freigabe für Rechnungskauf“, Kreditlimit je Firma, optional Bonitätsauskunft. | mittel |
| L-04 | **Lager und Inventur** | Wareneingang ist vorgesehen. Es fehlen Lagerorte, Jahresinventur (§§ 191 f. UGB) und Bestandsbewertung zum Stichtag für die Steuerberatung. Aus dem Journal je Einheit lässt sich das gut ableiten, es muss aber beschrieben werden. | mittel |
| L-05 | **Reklamation beim Lieferanten (RMA)** | Rücksendung defekter Einheiten an den Distributor, dessen Gutschrift oder Austausch, Seriennummerntausch. Es fehlen Ereignistypen wie RUECKSENDUNG_LIEFERANT und LIEFERANTENGUTSCHRIFT. Das wirkt direkt auf den „Ertrag je Einheit“. | mittel |
| L-06 | **Angebotsprozess und Konfiguration** | ANGEBOT_ERSTELLT existiert. Es fehlen Gültigkeit, Annahme online, Umwandlung in einen Auftrag, Anzahlung und Konfigurationsregeln für Server (passende Komponenten). | mittel |
| L-07 | **Firmenkonten mit mehreren Benutzern** | mehrere Personen je Firma, Rollen (bestellen, freigeben, nur ansehen), Bestellnummer des Kunden auf der Rechnung, Kostenstellen, Lieferadressen je Standort | mittel |
| L-08 | **Gestaltung und Bedienung** | Kein Kapitel zu Seitenaufbau, Navigation, Filtern, Vergleich, mobiler Darstellung, Barrierefreiheitsziel (z. B. WCAG 2.2 AA) und Wireframes. Filter über statische Seiten sind eine eigene Entscheidung (E-09). | hoch |
| L-09 | **Auffindbarkeit** | `sitemap.xml`, strukturierte Daten (schema.org Product/Offer), kanonische URLs, URL-Schema, Weiterleitungen bei ausgelisteten Produkten | mittel |
| L-10 | **Marketing** | Newsletter (Einwilligung nach § 174 TKG 2021 [zu prüfen]), Aktionscodes und Gutscheine, Kundenbewertungen (Pflicht, anzugeben, ob und wie Bewertungen geprüft werden [zu prüfen]) | niedrig bis mittel |
| L-11 | **Datenschutz-Dokumentation** | Verzeichnis der Verarbeitungstätigkeiten, Prüfung der Datenschutz-Folgenabschätzung, Liste der Auftragsverarbeiter, konkrete Löschfristen je Datenart, Aufbewahrung von IP-Adressen in sedat-Logs | mittel |
| L-12 | **Betriebskennzahlen** | Ziele für Wiederanlaufzeit und Datenverlust als Zahlen, Wartungsfenster, Statusseite, Verhalten bei Ausfall des Proxmox-Hosts, Log-Aufbewahrung, wer den Mailserver und das DNS betreibt | mittel |
| L-13 | **Kostenübersicht** | einmalige und laufende Kosten (VMs, Speicher, Token, Zeitstempel, Rechtsprüfung, Verpackungslizenz, Zahlungsgebühren) | mittel |
| L-14 | **Belegarten** | Rechnungskorrektur, Anzahlungs- und Schlussrechnung (Serverprojekte), Teillieferung mit Teilrechnung, Rechnungslayout. Die Technik der PDF/A-Erzeugung ist nicht festgelegt (E-08). | mittel |
| L-15 | **Lieferstörungen** | Rückstand, Teillieferung, Distributor liefert nicht, Storno durch PPC mit Erstattung, Information an den Kunden | mittel |
| L-16 | **Umsatzsteuer bei elektronischen Dienstleistungen** | Software-Abos und Hosting an **Privatkunden in anderen EU-Staaten** sind elektronisch erbrachte Dienstleistungen. Ab 10.000 € EU-weitem Umsatz (Fernverkauf und elektronische Dienstleistungen zusammen) gilt die Steuer des Kundenlandes, abzuwickeln über den One-Stop-Shop (OSS) [zu prüfen mit der Steuerberatung]. Die Regeltabelle in Kapitel 01 kennt nur 20 % AT für Privatkunden. Mindestens Wohnsitzland erfassen und den Schwellenwert überwachen, sonst Abos nur an Kunden in AT. | hoch |
| L-17 | **Chargebacks** | Umgang mit Rückbuchungen bei Karte und SEPA-Lastschrift: Frist, Nachweise, Journal-Ereignis, Verrechnung | mittel |
| L-18 | **Etiketten und Druck** | Seriennummern- und Packstücketiketten, Lieferschein-Druck bei Abholung, Drucker an der Admin-App | niedrig |

### 3.4 Widersprüche und Unstimmigkeiten im Repository

| Nr. | Fundstelle | Befund | Vorschlag |
|---|---|---|---|
| K-01 | `README.md`, `docs/00` | nennen „Fassung 0.4“, `CHANGELOG.md` führt 0.4.1 | Kopfzeilen auf 0.4.1 ziehen (nur nach Freigabe) |
| K-02 | `recht/README.md`, letzter Abschnitt | verweist auf „Phase P0“, die es seit 0.4 nicht mehr gibt | auf V-09 bzw. Woche 1 verweisen |
| K-03 | `docs/02`, `04`, `11`, README | nennen ppc-contact aus PPCWeb. tannbru ist laut eigenem README der verselbständigte Nachfolger dieses Musters [geprüft]. | tannbru als Kontakt-Bridge eintragen |
| K-04 | `docs/03` | „Katalogseiten erzeugt ppc-sitegen aus **denselben Templates**“ wie CurdCMS. CurdCMS plant Scriban (C#, Laufzeit), ppc-sitegen askama (Rust, beim Bauen übersetzt). Dieselben Dateien können nicht beides sein. | Entscheidung E-03 |
| K-05 | `docs/02` ADR-10, `docs/13` | „gleicher Stack wie CurdCMS: WPF“. CurdCMS hat seit ADR-003 (1.12.2026) WPF nicht mehr festgelegt und plant vier Varianten parallel (WPF, Electron, Tauri, Browser) [geprüft]. | ADR-10 eigenständig begründen (E-04) |
| K-06 | `docs/02`, `docs/11` | „M-Con: PDF-Anhänge ergänzen“. M-Con 0.1.5 nimmt Anhänge bereits über `POST /v1/messages` an (Base64, mit Limits) [geprüft]. | nur Vorlagen bleiben offen, siehe P-03 |
| K-07 | `docs/09`, `docs/14` | Die Zustell-PWA soll sich mit einem Client-Zertifikat bei sedat ausweisen, der Schlüssel als nicht exportierbarer WebCrypto-Schlüssel. Browser können WebCrypto-Schlüssel nicht für TLS-Client-Authentisierung verwenden. sedat baut seine TLS-Konfiguration heute mit `with_no_client_auth()` [geprüft]. | Entscheidung E-06 |
| K-08 | `docs/14` Härtung Punkt 5 | „Header zentral in sedat: CSP, HSTS …“. sedat setzt heute keine solchen Antwort-Header [geprüft, keine Fundstelle im Code]. | sedat erweitern oder Header in seda und den Bridges setzen (P-01) |
| K-09 | `docs/02`, `docs/14` | „sedat wird von PPC an PQC angepasst“ | bereits erledigt auf Branch `cursor/pqc-and-dns01-guides` (0.1.47), noch nicht in `main` [geprüft] |
| K-10 | `docs/04` Kasse Punkt 5 | „Bestellen erzeugt in **einer Transaktion** … Journal-Ereignis VERKAUF über ppc-ledger“. ppc-ledger ist ein eigener Dienst mit eigener Datenbankrolle. Eine gemeinsame Transaktion zweier Dienste gibt es ohne Zusatzmechanismus nicht. | Entscheidung E-01 |
| K-11 | Rechtsregister | Widerrufsbutton „ab 1.10.2026“. Nach meinem Kenntnisstand verlangt die RL (EU) 2023/2673 die Anwendung ab 19.6.2026. 1.10.2026 dürfte das österreichische Inkrafttreten sein [zu prüfen]. | im Abgleich V-09 bestätigen |

---

## 4. Offene prinzipielle Architekturentscheidungen

Jede Entscheidung enthält die Frage, die Optionen, meine Empfehlung und den spätesten Zeitpunkt. Die Empfehlungen sind Vorschläge zur Besprechung.

### E-01 Wie kommen Ereignisse von ppc-core ins Journal? (vor Woche 2, **dringend**)

**Frage:** Eine Bestellung erzeugt Auftrag, Belegnummer und Journal-Ereignis. Schreiben darf aber nur ppc-ledger. Wie bleiben beide Seiten garantiert gleich, auch bei Absturz zwischen zwei Schritten?

| Option | Beschreibung | Bewertung |
|---|---|---|
| A: Postausgang (Outbox) | ppc-core schreibt in **seiner** Transaktion einen Ereignisantrag in `journal_antrag`. ppc-ledger übernimmt ihn, vergibt `seq`, rechnet den Hash und quittiert. ppc-core wartet synchron auf die Quittung (Millisekunden), bevor der Kunde die Bestätigung sieht. | robust, Rechte-Trennung bleibt, bewährtes Muster |
| B: Geschützte Datenbankfunktion | Eine Funktion `journal.anhaengen()` mit `SECURITY DEFINER` gehört der Rolle des Journals. ppc-core ruft sie in seiner Transaktion auf, Hash und `seq` entstehen in der Datenbank. | echte gemeinsame Transaktion, aber Hash-Logik und kanonisches JSON (RFC 8785) in PL/pgSQL; ppc-ledger wäre nur noch Siegler |
| C: ppc-ledger als Bibliothek in ppc-core | | hebt die Rechte-Trennung auf, nicht empfohlen |

**Empfehlung:** Option A. Die Belegnummer entsteht in der Transaktion von ppc-core, die Reihenfolge im Journal vergibt ppc-ledger. `ppc-verify` prüft zusätzlich, dass jeder Antrag genau einmal im Journal steht. Den Abschnitt in `docs/04` und `docs/06` entsprechend anpassen.

### E-02 Wie viele Programme am Rand? (Woche 1)

**Frage:** Der Plan sieht auf der Edge-VM einzelne Binaries vor: ppc-account, ppc-shop, ppc-payhook, ppc-support, ppc-mcp, ppc-pubd und dazu tannbru. Für eine Person sind das viele Dienste, Units, Zertifikate und Updates.

**Optionen:**
- (a) wie geplant, je Bridge ein Binary
- (b) ein Binary `ppc-edge` mit getrennten Modulen und je Modul eigenem Listener und eigenem Systembenutzer über Startparameter
- (c) ein einziges Binary für alles

**Empfehlung:** (b). Ein gemeinsamer Code für Prüfung, Rate-Limit, ALTCHA, Sitzung und mTLS zu ppc-core, aber getrennte Prozesse für ppc-payhook und ppc-mcp, weil deren Angriffsfläche anders ist.

### E-03 Templates: Arbeitsteilung CurdCMS, ppc-sitegen und Bridges (vor Woche 4)

**Frage:** Wer erzeugt welche HTML-Seiten, in welcher Template-Sprache?

| Option | Beschreibung |
|---|---|
| A: Layout-Vertrag | CurdCMS (bzw. bis dahin Git) liefert Inhaltsseiten und ein **Rahmenlayout** (Kopf, Fuß, Navigation, CSS) als HTML mit definierten Platzhaltern. ppc-sitegen und die Bridges füllen die Platzhalter mit askama. Template-Sprachen bleiben getrennt. |
| B: gemeinsame Laufzeitsprache | z. B. Liquid (Scriban kann Liquid, Rust hat ein Liquid-Crate) oder Jinja-artig (minijinja). Gleiche Dateien in beiden Welten, aber keine Prüfung beim Bauen mehr. |
| C: alles in askama | CurdCMS bearbeitet nur Inhalte (Markdown/HTML-Abschnitte), keine Templates für den Shop |

**Empfehlung:** A, mit einem kleinen, versionierten Vertrag (Platzhalternamen, Pflichtblöcke). Das passt auch zum Template-/Inhaltsvertrag v1.5 in CurdCMS. Für Start 1 kommen Rechtsseiten und Inhaltsseiten aus Markdown im Git (P-04).

### E-04 Technik der Admin-Anwendung (vor Woche 7)

**Frage:** Bleibt es bei WPF, obwohl die Begründung „wie CurdCMS“ nicht mehr trägt (K-05)?

**Gründe für WPF:**
- ML-DSA-Signatur je Aktion mit .NET 10
- Schlüssel im TPM
- Windows Hello

**Gründe für eine Web-Admin hinter WireGuard:**
- ein Web-Stack mit Shop und PWA
- kein MSIX-Verteilweg
- läuft auch am Tablet

Browser können heute aber kein ML-DSA signieren.

**Empfehlung:** WPF beibehalten und die Entscheidung mit der Signaturpflicht begründen statt mit CurdCMS. Die Admin-API so bauen, dass später auch ein Web-Client möglich ist.

### E-05 Wo liegen die Signaturschlüssel? (Woche 1 bis 2)

**Frage:** „Signierdienst oder Hardware-Token“ ist offen. Kostengünstige Hardware-Token mit ML-DSA sind derzeit selten [zu prüfen].

**Optionen:**
- (a) HSM bzw. Token mit ML-DSA
- (b) eigener Signierdienst auf einer getrennten VM, Schlüssel per TPM versiegelt; Root-CA offline
- (c) Ed25519 im Token, ML-DSA im Signierdienst

**Empfehlung:** (b) zum Start, (a) prüfen, sobald passende Token verfügbar sind. Wichtig ist, dass die Schlüssel nicht auf der Daten-VM liegen. Das erfüllen alle drei Optionen.

### E-06 Wie weist sich ein Zustellgerät aus? (vor Woche 8; wirkt auf sedat)

**Frage:** Client-Zertifikat im Browser oder Signatur auf Anwendungsebene?

| Option | Beschreibung | Bewertung |
|---|---|---|
| A: mTLS | Zertifikat im Betriebssystem installiert, sedat prüft es | sedat braucht Client-Auth (neu); Installation und Erneuerung auf Android und iOS umständlich; Gerätesperre über Sperrliste |
| B: Passkey plus Geräteschlüssel | Anmeldung mit Passkey. Ein nicht exportierbarer WebCrypto-Schlüssel (ECDSA P-256) signiert jede Bestätigung, ähnlich DPoP. Der öffentliche Schlüssel wird bei der Einrichtung in der Admin-App freigegeben und ist dort sperrbar. | im Browser vollständig machbar, keine sedat-Änderung, Signatur je Bestätigung ist sogar ein stärkerer Nachweis |

**Empfehlung:** B. Den Plan in `docs/09` und `docs/14` anpassen.

### E-07 Anmeldung für das MCP (vor Woche 12)

**Frage:** OAuth 2.1 nach MCP-Spezifikation heißt: eigener Autorisierungsserver mit PKCE, Client-Registrierung, Tokens und Widerruf. Das ist ein eigenes kleines Modul.

**Empfehlung:** Zum Start nur die anonymen MCP-Werkzeuge (Suche, Details, Vergleich, Liefergebiet). Die angemeldeten Werkzeuge kommen nach Start 2. Das spart in Woche 12 deutlich Aufwand.

### E-08 Erzeugung von PDF/A (vor Woche 2)

**Frage:** Womit entstehen Rechnung, Lieferschein, Bestätigung und Gutschrift als PDF/A?

**Optionen:**
- (a) Typst als Rust-Bibliothek: Vorlagen als Text, PDF/A-Ausgabe [zu prüfen für die konkrete Version]
- (b) ein PDF-Crate auf niedriger Ebene
- (c) Browser-Engine (Chromium): große Abhängigkeit, nicht empfohlen

**Empfehlung:** (a). PDF/A-3 eröffnet zusätzlich ZUGFeRD/Factur-X (N-03).

### E-09 Filter und Suche auf statischen Seiten (vor Woche 4)

**Frage:** Wie filtert ein Kunde nach RAM, Bildschirmgröße oder Preis?

**Optionen:**
- (a) serverseitig über `/api/suche` mit PostgreSQL
- (b) vorgerechnete Filterseiten (Anzahl explodiert)
- (c) kleiner JSON-Index je Kategorie, gefiltert im Browser mit JavaScript; ohne JavaScript bleibt (a)

**Empfehlung:** (c) mit (a) als Rückfall. Das passt zum statischen Ansatz und hält die Last von ppc-core fern.

### E-10 Abo-Abrechnung (vor Woche 10, besser vor Woche 3)

**Frage:** Abos selbst abrechnen oder Stripe Billing bzw. Mollie Subscriptions nutzen?

**Empfehlung:** Selbst in ppc-core. Rechnungsnummer, Journal und BuErf müssen ohnehin aus dem eigenen System kommen. Mollie nur für den Einzug per SEPA-Lastschrift mit Mandat. Datenmodell gleich in Woche 3 anlegen (L-01).

### E-11 Tickets im eigenen Helpdesk-Produkt? (vor Woche 11, O-24)

Prinzipielle Frage, weil sie entscheidet, ob ppc-support ein eigenes Modul wird. Im Repository-Bestand gibt es ein Helpdesk-Projekt. Ob es das verkaufte IT-Helpdesk-Produkt ist, ist eine [Annahme]. **Empfehlung:** vor Woche 11 entscheiden. Bis dahin ppc-support schmal halten (Ticket, Verknüpfung, Mail).

### E-12 Hosting-Topologie (mit V-08)

**Frage:** Laufen die drei VMs auf einem Proxmox-Host oder in einem Cluster? Was passiert bei Ausfall des Hosts? Wo steht Staging? Welcher WORM-Speicher (O-09)?

**Empfehlung:** Zum Start reicht ein Host, wenn die Ziele für Wiederanlauf schriftlich festgelegt sind und das Wiederherstellen getestet ist (L-12).

### E-13 Braucht Start 1 überhaupt seda im Lazy-Modus? (nach I-01)

Bei wenigen tausend Produktseiten passen die Seiten auch vollständig in den Speicher. Bilder können über einen eigenen Root laufen. **Empfehlung:** Das Mengengerüst entscheidet. Ist der Bedarf klein, wandert das Laden bei Bedarf aus dem kritischen Pfad (siehe P-02).

### E-14 Aufbau des Repositorys PPCShop (Woche 1)

**Empfehlung:**
- ein Cargo-Workspace im Repository PPCShop für alle Shop-Dienste
- getrennte Repositories nur für Wiederverwendbares: BuErf-Brücke (O-26) und eventuell `ppc-verify` als öffentlich prüfbares Werkzeug für die Steuerberatung und Betriebsprüfung (N-13)

---

## 5. Technische Risiken und zu prüfende Annahmen

| Nr. | Annahme im Plan | Einschätzung |
|---|---|---|
| T-01 | Dienstzertifikate mit ML-DSA-65 zwischen Rust-Diensten (rustls mit aws-lc-rs) | Hybrider Schlüsselaustausch ist in rustls stabil. ML-DSA in Zertifikaten und WebPKI ist neu und teils noch experimentell [zu prüfen]. Rückfall ECDSA einplanen. Der Schutz der Vertraulichkeit hängt am Schlüsselaustausch, der bereits hybrid ist. |
| T-02 | Zustell-PWA auf allen Geräten | `BarcodeDetector` fehlt in Safari (O-17). iOS kann IndexedDB nach längerer Nichtnutzung löschen und hat keine Hintergrund-Synchronisation. **Empfehlung:** Android als Standardgerät festlegen. |
| T-03 | Merkle Tree Certificates 2027 | Zeitplan von Let's Encrypt ist unsicher. sedat dokumentiert selbst „abwarten“. Keine Planarbeit nötig, nur beobachten. |
| T-04 | Windows-TLS mit X25519MLKEM768 (O-13) | Der WireGuard-Tunnel mit Rosenpass schützt ohnehin. Das Ergebnis ist nicht blockierend. |
| T-05 | 12 Modulwochen inklusive eigener Sicherheitsprüfung | Allein die Änderungen an seda (P-02), die Admin-App und die PWA sind je mehr als eine Woche. Realistisch ist eher das Doppelte, außer der Umfang für Start 1 wird bewusst geschnitten (Abschnitt 8). |
| T-06 | „Eine Person kann jede Komponente bauen, testen, ausliefern“ | Richtig als Ziel. Bei rund 20 Komponenten, drei Sprachen und eigener PKI ist das Ausfallrisiko der Person selbst das größte Betriebsrisiko. Betriebshandbuch und Vertretung (I-03) früh angehen. |
| T-07 | Journalschutz gegen Superuser | ehrlich beschrieben, Ansatz wie bei der Registrierkassensicherheitsverordnung, schlüssig |
| T-08 | Webhooks von Mollie tragen nur die ID | richtig behandelt (Statusabfrage) |

---

## 6. Einbindung der eigenen Projekte

Ja: sedat, seda und M-Con sollen eingebunden werden, und der Plan tut das bereits. CurdCMS **kann** eingebunden werden, sollte aber nicht auf dem kritischen Pfad liegen. tannbru gehört neu dazu. Im Einzelnen:

### P-01 sedat: öffentlicher Eingang

**Ist-Stand [geprüft]:**
- `main` 0.1.43, Branch `cursor/pqc-and-dns01-guides` 0.1.47 vom 5.12.2026
- Routing je Host und Pfad auf mehrere Upstreams
- optional mTLS zum Upstream
- Rate-Limits und IP-Sperren
- PROXY v2 zu seda
- ACME mit DNS-01 und ARI
- Prometheus, Landlock, seccomp
- HTTP/3 hinter Feature-Flag
- auf dem Branch: rustls mit aws-lc-rs, damit X25519MLKEM768 bevorzugt, Selbsttest `tls_pq_kx`

| Bedarf des Shops | Stand | Vorschlag |
|---|---|---|
| Hybrider Schlüsselaustausch | auf Branch fertig | Branch prüfen, mergen, als Release ausliefern (Woche 1) |
| Routing `/api/*` auf Bridges, Rest auf seda | vorhanden | nur Konfiguration |
| Sicherheits-Header (CSP, HSTS, Permissions-Policy, Referrer-Policy) | fehlt | kleine sedat-Erweiterung „Header je Route“ oder in seda und Bridges setzen; zentral in sedat ist sauberer |
| Client-Zertifikate | fehlt | nur nötig bei E-06 Option A. Mit Option B entfällt das. |
| Lange Antworten für MCP (Streamable HTTP) | [Annahme] Weiterleitung ohne Puffern möglich | mit einem Test prüfen, sonst Zeitlimit je Route |
| Eigene Limits je Route (Webhooks, Upload von Fotos) | Grenzen global vorhanden, je Route [Annahme] fehlt | prüfen |

### P-02 seda: statische Seiten

**Ist-Stand [geprüft]:**
- 0.2.3, Schema 2
- lädt alle Roots beim Start vollständig in den Speicher
- mehrere Sites, Admin-Socket mit `status` und `reload`, Reload fail-closed
- PROXY v1/v2 nur von erlaubten Peers

Im Code gibt es noch kein ETag, keine vorkomprimierten Varianten, kein Manifest und keinen Landlock-Schutz.

**Bewertung:** „seda 0.3“ ist im Plan mehr als das Laden bei Bedarf. Es umfasst mindestens:
1. signiertes Manifest (Ed25519 und ML-DSA-65)
2. ETag und 304
3. Brotli und gzip
4. Laden bei Bedarf mit Budget, TTL und Pinning
5. Landlock
6. Prometheus-Werte

**Vorschlag:** In zwei Versionen teilen:
- **seda 0.3:** Manifest mit Signatur, ETag, Kompression, Landlock. Das braucht der Shop sicher.
- **seda 0.4:** Laden bei Bedarf und Budget. Nur wenn das Mengengerüst es verlangt (E-13).

So hängt Woche 4 nicht an der aufwendigsten Änderung.

### P-03 M-Con: Mailversand

**Ist-Stand [geprüft]:**
- 0.1.5, Go
- HMAC-API mit Idempotenz, **Anhänge bereits möglich**
- Warteschlange in SQLite, Archiv der `.eml`
- Webhook-Postausgang mit Signatur (accepted, sent, dead, …)
- Sperrliste, optionale Spamprüfung, SMTP und HTTP-Anbieter

| Bedarf | Stand | Vorschlag |
|---|---|---|
| PDF-Anhänge | vorhanden | Größenlimit in der Konfiguration auf PDF/A-Größen prüfen |
| Vorlagen für Transaktionsmails | fehlt | **nicht in M-Con bauen**: Text und HTML in ppc-core mit askama erzeugen und fertig übergeben. M-Con bleibt einfach und wiederverwendbar, der Plan braucht dann keine M-Con-Änderung. |
| Nachweis der Zustellung (MAIL_ZUGESTELLT) | `content_sha256` in der Antwort, Webhook `sent` | Hash aus der Antwort und Ereignis `sent` ins Journal übernehmen |
| Eingehende Support-Mails | nicht Aufgabe von M-Con | wie geplant eigenes kleines IMAP-Modul |

### P-04 CurdCMS: Templates und Inhaltsseiten

**Ist-Stand [geprüft]:**
- Planungsphase ohne Code, Lizenz offen
- vier Technikvarianten parallel (ADR-003)
- Client-Server mit Replikation (ADR-007)
- Template-/Inhaltsvertrag v1.5
- Scriban vorgeschlagen
- Der Masterplan nennt selbst „Shop“ als Funktion (REQ-18).
- ADR-012 und ADR-013 sehen sedat, seda, M-Con und tannbru als bevorzugte Auslieferung.

**Bewertung:** Fachlich passt CurdCMS gut. Es soll ohnehin statische Seiten für seda erzeugen und Formulare über tannbru anbinden. Zeitlich kann der Shop aber nicht auf CurdCMS warten.

**Vorschlag:**
1. **Für Start 1:** Inhalts- und Rechtsseiten als Markdown im Repository PPCShop, gerendert von ppc-sitegen im Rahmenlayout. Rechtsseiten bekommen damit auch eine Versionsgeschichte, was für den Nachweis der gültigen AGB nützlich ist.
2. **Abgrenzung:** CurdCMS wird **kein** Shop. „Shop“ im CurdCMS-Masterplan heißt dann: ein Adapter, der Inhalte und das Rahmenlayout an PPCShop liefert (Layout-Vertrag aus E-03).
3. **Später:** CurdCMS übernimmt die Pflege der Inhalts- und Ratgeberseiten. PPCShop ist der erste echte Anwendungsfall und Prüfstein für den Inhaltsvertrag.

### P-05 tannbru: Formular-Bridge (neu im Review)

**Ist-Stand [geprüft]:** 0.1.0.3, Go. ALTCHA selbst gehostet, HMAC zu M-Con. Ausdrücklich aus dem ppc-contact-Muster entstanden.

**Vorschlag:**
- Im Plan ppc-contact durch tannbru ersetzen (K-03).
- Für die Rust-Bridges die ALTCHA-Prüfung als kleines gemeinsames Crate nachbauen oder die Challenge zentral von tannbru beziehen.
- Wichtig ist ein gemeinsamer Speicher verbrauchter Aufgaben (Redis `altcha:{nonce}`), damit eine gelöste Aufgabe nicht bei zwei Diensten gilt.

### P-06 Weitere Projekte, die passen könnten

| Projekt | Möglicher Nutzen | Kennzeichnung |
|---|---|---|
| RathEDIFact (privat) | EDIFACT-Verarbeitung für die Distributor-Schnittstellen (PRICAT, ORDERS, DESADV, INVOIC) | [Annahme] nach dem Namen, nicht gelesen |
| BMDHelp (privat) | Wissen zu BMD-Importen für BuErf und O-25 | [Annahme] nach dem Namen, nicht gelesen |
| Helpdesk-Projekt (privat) | Helpdesk-Spezifikation; eventuell Basis oder Vorbild für das Ticketsystem (E-11) | [geprüft] nur die README |
| PPCWeb | bestehende Website; Navigation und Design mit dem Shop abstimmen (I-06) | [Annahme] |
| MalamaWeb | Hosting-Angebote von Malama verlinken oder als Produkte führen (O-10) | [Annahme] |

Wenn gewünscht, sehe ich mir RathEDIFact und BMDHelp in einer nächsten Version genauer an.

---

## 7. Weitere Anmerkungen und Ideen

Was den Shop zusätzlich „neuartig“ machen oder Kosten sparen könnte. Aufwand: S = Tage, M = rund eine Woche, L = mehr.

| Nr. | Idee | Nutzen | Aufwand |
|---|---|---|---|
| N-01 | **Geräteakte im Kundenkonto:** Jede Einheit hat ohnehin Seriennummer, Lieferant und Gewährleistungsfrist im Journal. Der Kunde sieht seine Geräte mit Gewährleistungsende und Update-Zeitraum und wird vor Ablauf erinnert. | echtes Alleinstellungsmerkmal für Firmenkunden, Brücke zu Service-Verträgen und Helpdesk | M |
| N-02 | **Preisvergleich-Feeds** (Geizhals, idealo, Google Merchant Center) aus ppc-sitegen | bei IT-Hardware in Österreich der wichtigste Kanal für Neukunden | S |
| N-03 | **E-Rechnung ab Start:** ZUGFeRD/Factur-X (PDF/A-3 mit XML) und ebInterface | B2B-Kunden und öffentliche Auftraggeber; das Rechnungsmodell ist ohnehin EN-16931-fähig geplant | S bis M |
| N-04 | **Arbeitsplatz-Pakete** für Firmen (PC, Monitor, Dock, Einrichtung) mit Wiederbestellung | einfacher Kauf, höherer Warenkorb, passt zu „ausgewählte Komplettsysteme“ | M |
| N-05 | **Öffentliche Siegel:** Tagessiegel-Hashes auf einer öffentlichen Seite (oder in einem öffentlichen Git-Repository) | Transparenz als Vertrauenssignal; zusätzlicher externer Ablageort ohne Kosten | S |
| N-06 | **`ppc-verify` als Open Source** | Steuerberatung und Betriebsprüfung können das Prüfprogramm selbst prüfen | S |
| N-07 | **Verfügbarkeits- und Preisalarm** per Mail (mit Einwilligung) | Rückkehr von Interessenten | S |
| N-08 | **Ankauf und Datenlöschung:** Altgeräte bei der Zustellung mitnehmen, zertifizierte Datenlöschung als Leistung | Mehrwert, passt zur Rücknahmepflicht und zur Zustell-App | M |
| N-09 | **Kompatibilitätsprüfung** (RAM, Dock, Netzteil) als MCP-Werkzeug und auf der Produktseite | weniger Rückgaben, guter Grund für KI-Assistenten, den Shop zu nutzen | M |
| N-10 | **Warenkorb über MCP vorbereiten**, Abschluss per Link im Shop | hält die Regel „Kauf nur mit Bestellbutton“ ein und macht den MCP trotzdem nützlich | S |
| N-11 | **Cookie-freie Statistik** aus den sedat-Logs | Auswertung ohne Banner und ohne Dritte | S |
| N-12 | **Bestellschnittstelle für große Firmenkunden** (EDIFACT ORDERS oder REST) | Rahmenkunden bestellen aus ihrem System | M |
| N-13 | **Ersparnis bei der Zahlart zeigen** („mit Überweisung sparen Sie 8,30 €“) | lenkt zur günstigsten Zahlart | S |
| N-14 | **Lieferzeitprognose** aus Lagerständen und bisherigen Lieferzeiten der Distributoren | ehrlichere Lieferzeitangabe nach § 4 FAGG | M |

---

## 8. Zeitplan und vorgeschlagener Schnitt

Die Vorlaufpunkte V-01 bis V-10 sind gut gewählt und sollten wie geplant sofort starten. Ergänzen würde ich:

- **V-11 Steuerberatung:** OSS für Abos (L-16), Bestandsbewertung (L-04), Übernahme von Altdaten (I-04). Kann mit V-01 gemeinsam laufen.
- **V-12 Rechtstexte erstellen**, nicht nur prüfen (I-11).

Für die Modulwochen schlage ich drei Änderungen vor:

1. **Woche 0 „Entscheidungen“:** E-01 bis E-06, E-13 und E-14 entscheiden. I-01, I-02, I-05 und I-08 liefern. Danach Plan 0.5.
2. **„Start 0“ nach Woche 2 bis 3:** interne Auftragsabwicklung ohne öffentlichen Shop:
   - Direktkunden in der Admin-App bzw. per Testclient anlegen
   - Rechnung als PDF/A mit EPC-QR
   - Journal mit Siegel
   - erstes BuErf-Paket an die Steuerberatung

   Das prüft den heikelsten Teil (Journal, Belege, Steuerberatung) mit echten Daten Monate früher. Dafür braucht es eine minimale Admin-Oberfläche oder ein Kommandozeilenwerkzeug vor Woche 7.
3. **Woche 3 um das Abo-Datenmodell erweitern** (L-01) und **Woche 12 entlasten:** angemeldete MCP-Werkzeuge und KI-Hilfen nach Start 2 (E-07).

---

## 9. Vorgeschlagene nächste Schritte

| Schritt | Wer | Ergebnis |
|---|---|---|
| 1. Dieses Review durchgehen, Punkte annehmen, ablehnen oder ändern | Wolfgang Preier, Claude | Review 0.0.2 mit Entscheidungen |
| 2. Informationen I-01 bis I-12 liefern, so weit vorhanden | Wolfgang Preier | Eckdaten |
| 3. sedat-Branch `cursor/pqc-and-dns01-guides` prüfen und mergen | Wolfgang Preier bzw. Claude nach Auftrag | sedat-Release mit PQC |
| 4. Plan 0.5 mit E-01, E-03, E-06, L-01, L-16 und den Korrekturen K-01 bis K-11 | Claude nach Freigabe | neue Plan-Fassung |
| 5. Vorlaufpunkte V-01 bis V-12 starten | Wolfgang Preier | Termine mit der Steuerberatung, WKO, Bank, Anbietern |

---

## 10. Entscheidungen und Umsetzung in Plan 0.5.0 (ab Version 0.0.2)

Die Abschnitte 1 bis 9 zeigen den Stand der Prüfung vom 5.12.2026 und bleiben unverändert. Hier steht, was Wolfgang Preier am 5.12.2026 entschieden hat und wo es in Plan 0.5.0 umgesetzt ist.

### 10.1 Architekturentscheidungen

| Nr. | Entscheidung | Umsetzung in 0.5.0 |
|---|---|---|
| E-01 | A: Journal über Postausgang; ppc-core schreibt den Antrag, ppc-ledger übernimmt und quittiert synchron | [06](../docs/06-journal.md), [04](../docs/04-dienste-api-mcp.md) |
| E-02 | B: ein Programm `ppc-edge` mit Modulen; `ppc-payhook` und `ppc-mcp` getrennt | [02](../docs/02-architektur.md), [04](../docs/04-dienste-api-mcp.md) |
| E-03 | A: Layout-Vertrag, askama im Shop; spätere gemeinsame Template-Sprache muss in Rust und .NET laufen (Liquid) | [03](../docs/03-webseiten-seda.md) |
| E-04 | Admin vorerst WPF, strikt über Admin-API und Admin-MCP; spätere Zusammenführung mit CurdCMS möglich | [13](../docs/13-administration.md) |
| VPN | WireGuard abgelehnt (nur elliptische Kurven). Kein VPN nötig; wenn doch, OpenVPN mit OpenSSL 3.5 und X25519MLKEM768 | [14](../docs/14-sicherheit-pqc.md), O-42 |
| E-05 | B: eigener Signierdienst auf getrennter VM; Zweck erklärt (Schlüssel getrennt vom Shop, damit ein Einbruch in den Shop keine gültigen Siegel erzeugen kann) | [06](../docs/06-journal.md) |
| E-06 | B: Passkey im Endgerät (iPhone, Android) statt Client-Zertifikat; Zustell-PWA mitgeplant | [09](../docs/09-lieferung.md) |
| E-07 | MCP zum Start nur anonym | [04](../docs/04-dienste-api-mcp.md) |
| E-08 | PDF/A; E-Rechnung ab Start nach österreichischen Formaten (ebInterface, Peppol), Vorlagen-Engine für ansprechende Rechnungen (Typst) | [12](../docs/12-buchfuehrung-bmd.md) |
| E-09 | A: Suche und Filter serverseitig; wird später erweitert | [04](../docs/04-dienste-api-mcp.md) |
| E-10 | Abos selbst abrechnen | [19](../docs/19-abos-hosting.md) |
| E-11 | Tickets im externen Ticketsystem; im Shop und im MCP nur Stub-Schnittstelle | [11](../docs/11-support-nachverfolgung.md) |
| E-12 | Rechenzentrum ist Sache von PPC (Proxmox-Cluster mit Ceph, Starlink-Backup, dreifache Sicherung); im Plan als funktionierend angenommen | [16](../docs/16-betrieb.md) |
| E-13 | seda 0.3 vorerst ohne Laden bei Bedarf | [03](../docs/03-webseiten-seda.md) |
| E-14 | Monorepo-Workspace | [17](../docs/17-umsetzungsplan.md) |

### 10.2 Weitere Vorgaben

- Keine eigene PKI: nur Passkeys bei Personen, Let's-Encrypt-Zertifikate, private Geheimnisse.
- MCP und APIs laufen nicht über sedat, sondern als eigene Dienste; der Unterbau ist ein lokaler Klon von sedat-Teilen (`sedat-kern`).
- Zustell-PWA nur online, keine lokalen Daten; Übergabe per QR-Code mit Unterschrift des Empfängers oder Abstellen mit Foto.
- CurdCMS und andere Projekte werden nicht eingebunden (Ausnahme: das externe Ticketsystem für Tickets).
- Kundenkonto mit allen Aktivitäten, Käufen, Belegen, Tickets und Geräten mit Seriennummern, mindestens 7 Jahre ([20](../docs/20-kundenkonto.md)).
- Preisvergleich-Feeds und Crawler für Marktpreise ([21](../docs/21-marketing.md), [07](../docs/07-import-preis.md)); Pakete aus Produkten mit automatischer Auspreisung; Kompatibilitätsprüfung.
- Öffentliche Siegel; der ganze Shop samt Doku wird Open Source.
- Newsletter und Alarme mit Double-Opt-in, jederzeit ohne Rückfrage abbestellbar; Statistik aus Logs, keine Cookies außer unbedingt nötig ([22](../docs/22-datenschutz.md)).
- Rabatte je Zahlart, Artikel, Gruppe und Kunde überall sichtbar; Lieferprognose bei Produkt und Warenkorb.
- Datenlöschung und Entsorgung: Geräte kostenlos, PCs nach Aufwand.
- Bestellschnittstelle für Firmen später über einen signierten MCP (O-31).
- Vorgaben vom 6.12.2026: kein VPN jeglicher Art; native Kunden-App für iPhone und Android, Windows/Mac noch zu bewerten ([25](../docs/25-kunden-app.md)); seda bleibt im aktuellen Stand ohne Laden bei Bedarf ([03](../docs/03-webseiten-seda.md)); Zahlung über Stripe, mPAY24, SEPA-Lastschrift direkt und Direktüberweisung direkt; Gutschriften nur direkt aufs Bankkonto ([08](../docs/08-zahlung.md)).

### 10.3 Antworten zu den Informationslücken

Mengengerüst, Unternehmensdaten, Kundenmix (90 % Firmen), Banken (EBICS, Start mit der Sparkasse), Abos und Hosting, Zahlarten mit Sperre bei Nichtzahlung und EU-OSS sind in [01](../docs/01-anforderungen.md), [08](../docs/08-zahlung.md) und [19](../docs/19-abos-hosting.md) eingearbeitet. Die Lücken L-01 bis L-18 sind in den Kapiteln 07 bis 24 geplant. O-27 ist geklärt: bis 100.000 € Umsatz pro Jahr (Wolfgang Preier, 6.12.2026).

## 11. Vergleich mit den gebräuchlichen Shopsystemen in Europa (ab Version 0.0.4)

### 11.1 Vorgehen

Verglichen wurde der Plan 0.5.2 mit dem Funktionsumfang der in Europa und besonders im DACH-Raum verbreiteten Systeme: **Shopware 6** (Marktführer in Deutschland, mit B2B Components), **Shopify** (Plus, B2B), **WooCommerce**, **Adobe Commerce/Magento**, **PrestaShop**, **JTL-Shop mit JTL-Wawi**, **plentymarkets**, **OXID eSales**, **Gambio**, **Sylius** und **Spryker**. Grundlage sind die Herstellerdokumentationen (z. B. die Liste der Shopware B2B Components) und Marktübersichten; Details einzelner Systeme sind nicht im Betrieb getestet [Annahme, wo nicht anders vermerkt].

Wichtig vorab: Diese Systeme sind auf Endkunden-Massenhandel oder große B2B-Händler ausgelegt. Vieles, was sie zusätzlich haben (Marktplätze, Affiliate, A/B-Tests, Mehrmandanten), passt nicht zu PPC. Umgekehrt hat der Plan Dinge, die keines dieser Systeme ab Werk kann: unveränderliches Journal mit öffentlichen Siegeln, Einheiten-Ertrag je Seriennummer, BuErf-Übergabe, Verträge für Hosting, Miete, Leasing und Colocation, post-quanten-sichere Verbindungen, Rabatt je Zahlart auf jeder Seite.

### 11.2 Mögliche Lücken

Spalte „Bei“ nennt Systeme, die die Funktion ab Werk oder als offizielles Modul haben. Empfehlung: **A** = vor Start aufnehmen, **B** = nach Start 2 aufnehmen, **C** = bewusst weglassen.

| Nr. | Funktion | Bei | Im Plan | Empfehlung |
|---|---|---|---|---|
| SV-01 | **Gastbestellung** ohne Kundenkonto | alle | fehlt; Kauf setzt ein Konto voraus | **A** für Privatkunden: weniger Kaufabbrüche; in Deutschland verlangt die Datenschutzkonferenz eine Gastbestellung, in Österreich gibt es keine solche Vorgabe [zu prüfen] |
| SV-02 | **Angebotsanfrage aus dem Warenkorb** durch den Kunden | Shopware B2B, Adobe Commerce B2B, Shopify B2B | Angebote nur von PPC aus der Admin-App | **A**: passt zu 90 % Firmenkunden und Serverprojekten |
| SV-03 | **Schnellbestellung** über Artikelnummer oder CSV-Datei | Shopware B2B, Adobe Commerce, JTL | fehlt | **B** |
| SV-04 | **Merklisten und Bestelllisten** (auch je Firma geteilt) | alle | „erneut bestellen“ vorhanden, Listen fehlen | **A**: geringer Aufwand, für Firmen wichtig |
| SV-05 | **Freigaben und Budgets** im Firmenkonto (Mitarbeiter bestellt, Chef gibt frei) | Shopware B2B, Adobe Commerce B2B, Spryker | Rollen „bestellen“ und „ansehen“, keine Freigabe | **B** |
| SV-06 | **Kundenartikelnummern** und kundenindividuelles Sortiment | Shopware B2B, Adobe Commerce, Sana | Kundenpreise ja, Sortiment und eigene Nummern nein | **B** |
| SV-07 | **OCI-Punchout bzw. cXML** für Beschaffungssysteme großer Firmenkunden | Adobe Commerce, Spryker, Shopware (Erweiterung) | fehlt; signierter MCP ist geplant (O-31) | **B**, wenn ein Kunde es verlangt |
| SV-08 | **Gutscheine und Aktionscodes** (Betrag, Prozent, Versand frei, Laufzeit, einmalig) | alle | fehlt | **A** einfache Form; Achtung: Kein Kundenguthaben, Gutscheine nur als Rabatt im Kauf |
| SV-09 | **Staffelpreise** nach Menge | alle | Rabatt je Artikel, Gruppe, Kunde; keine Mengenstaffel | **A**: bei Zubehör und Verbrauchsmaterial üblich |
| SV-10 | **Cross-Selling und Zubehör** („passt dazu“, „wird oft zusammen gekauft“) | alle | Kompatibilität vorhanden; Anzeige von Zubehör auf der Produktseite nicht beschrieben | **A** als Zubehör aus der Kompatibilität; „oft zusammen gekauft“ **C** (braucht Auswertung des Kaufverhaltens) |
| SV-11 | **Produktvergleich** (2 bis 4 Produkte nebeneinander) | Shopware, JTL, PrestaShop, Gambio | fehlt | **B**: bei Laptops und Monitoren nützlich; rein statisch möglich |
| SV-12 | **Kundenbewertungen** | alle | fehlt | **C** zum Start: Seit EmpCo muss angegeben werden, ob und wie die Echtheit geprüft wird; bei 100 Bestellungen pro Tag geringer Nutzen |
| SV-13 | **Suche mit Tippfehler-Toleranz und Synonymen** („Notebook“ = „Laptop“) | Shopware, Shopify, Adobe Commerce (meist mit Zusatzdienst) | serverseitige Suche (E-09), Toleranz nicht beschrieben | **A**: PostgreSQL-Volltext mit `pg_trgm` und Synonymliste reicht |
| SV-14 | **Englische Sprachversion** | alle | nur Deutsch | **B**: für EU-Firmenkunden und OSS-Kunden sinnvoll; Rechtstexte dann zweisprachig |
| SV-15 | **Streckengeschäft** (Distributor liefert direkt an den Kunden) | JTL-Wawi, plentymarkets | fehlt; jede Ware geht über PPC | **B** als Option je Bestellung für Paketkunden über 200 km; Seriennummer kommt dann aus dem Lieferavis (DESADV) statt aus dem eigenen Scan |
| SV-16 | **Lagerbestand, Mindestbestand, Nachbestellvorschlag** | JTL-Wawi, plentymarkets, Shopware | Lagerstand aus Feeds, Wareneingang, Inventur; kein Mindestbestand | **B** für Schnelldreher (Kabel, Toner) |
| SV-17 | **Dienstleistung zum Artikel** beim Kauf (Einrichtung, Datenübernahme, Garantieverlängerung, Vor-Ort-Aufstellung) | Shopware, JTL (als Zusatzartikel) | Pakete mit Einrichtungszeit; frei wählbare Zusatzleistung fehlt | **A**: das ist das eigentliche Geschäft von PPC („verkauft wird die Dienstleistung“) |
| SV-18 | **Ankauf und Inzahlungnahme** von Altgeräten | Spezialshops (z. B. Refurbished-Händler) | Rücknahme und Entsorgung ja, Ankauf nein | **C** zum Start |
| SV-19 | **Regelwerk für Abläufe** (wenn Bestellung bezahlt, dann Mail und Lieferantenbestellung …) | Shopware Flow Builder, plentymarkets Ereignisaktionen | Abläufe fest im Code von ppc-core | **B**: zuerst fest programmiert; ein einfaches Regelwerk lohnt sich, sobald weitere Mitarbeiter dazukommen |
| SV-20 | **Mailvorlagen in der Admin-App bearbeiten** | alle | Texte in ppc-core | **B** |
| SV-21 | **Wartungsmodus und Betriebsurlaub** (Hinweis, Lieferprognose verschoben, Bestellungen trotzdem möglich) | alle | Feiertage in der Prognose; Betriebsurlaub fehlt | **A**: PPC ist eine Person; Urlaub muss Prognose und Hinweise steuern |
| SV-22 | **Marktplätze** (Amazon, eBay, Geizhals-Kaufen-Button) | JTL, plentymarkets, Shopware | fehlt; nur Preisvergleich-Feeds | **C**: widerspricht „verkauft wird die Dienstleistung“ |
| SV-23 | **Mehrere Lieferadressen und Packstationen** | alle | Lieferadresse ja; mehrere je Firma über Kundenakte; Packstation nicht beschrieben | **A** mehrere Adressen; Packstation **C** (Zustellung mit Übergabe und Seriennummer) |
| SV-24 | **Grundpreis** (Preis je Meter, Liter, Stück bei Packungen) | alle in DACH | fehlt | **A**, wo Kabel und Verbrauchsmaterial nach Menge verkauft werden (PrAG) [zu prüfen] |

### 11.3 Abläufe, die bei anderen Systemen anders gelöst sind

| Ablauf | Üblich bei anderen | Im Plan | Bewertung |
|---|---|---|---|
| Shop und Warenwirtschaft | getrennt: Shop (Shopware, JTL-Shop) plus Warenwirtschaft (JTL-Wawi, plentymarkets) mit Abgleich | **ein** System (ppc-core) mit Journal | Plan ist besser für eine Person: kein Abgleich, keine doppelten Stammdaten |
| Zahlung | Zahlungsanbieter erstattet automatisch | Erstattung nur per Überweisung aufs Konto | bewusst so (Vorgabe); braucht die ausdrückliche Zustimmung bei Kartenzahlung (O-49) |
| Konto | Konto optional, Gast üblich | Konto Pflicht | siehe SV-01 |
| Seiten | dynamisch aus Datenbank mit Cache | statisch über seda | Plan ist sicherer und schneller; Preisänderungen höchstens alle 5 Minuten sichtbar, dafür Kundenpreise dynamisch |
| Buchhaltung | DATEV- bzw. BMD-Export als Zusatzmodul | BuErf-Paket mit Kontrollliste und Siegel | Plan ist gründlicher |
| Abos | Zusatzmodul oder Fremddienst (Stripe Billing) | eigene Abrechnung mit SEPA direkt | Plan passt besser zu Hosting, Miete, Leasing |
| Retouren | Retourenportal mit Etikett | Abholung durch PPC oder Entsorgung | passt zu Zustellung im Umkreis; für Paketkunden fehlt ein Rücksendeetikett zum Selbstdrucken (Ergänzung zu SV-23, **A**) |
| App | meist Web-App oder Drittanbieter-App-Baukasten | native App mit Rust-Kern | aufwendiger, aber ohne Fremdabhängigkeit |

### 11.4 Empfehlung

Für den Start (Start 1 und 2) aufnehmen: **SV-01, SV-02, SV-04, SV-08, SV-09, SV-10 (Zubehör), SV-13, SV-17, SV-21, SV-23 (mehrere Adressen), SV-24** sowie das Rücksendeetikett. Das kostet nach Schätzung **etwa 2 Modulwochen** zusätzlich. Die B-Punkte gehören in einen Ausbauplan nach Start 2. Die C-Punkte bleiben draußen.

Erst nach deiner Entscheidung werden die Punkte in den Plan übernommen (dann Fassung 0.5.3).

## Anhang A: Zuordnung der Befunde zu den Plan-Kapiteln

| Kapitel | Befunde |
|---|---|
| 01 Anforderungen | I-01, I-02, L-07, L-16 |
| 02 Architektur | K-03, K-05, E-02, E-14, P-01 bis P-06 |
| 03 Webseiten und seda | K-04, E-03, E-09, E-13, L-08, L-09, P-02 |
| 04 Formulare, Bridges, MCP | K-10, E-01, E-07, P-05 |
| 05 PostgreSQL und Redis | L-01 (Schema), L-04 |
| 06 Journal | E-01, L-05, N-05, N-06 |
| 07 Import und Preis | I-10, I-12, L-05, L-06 |
| 08 Zahlung | E-10, L-17, N-13 |
| 09 Lieferung | K-07, E-06, T-02, L-15, L-18 |
| 10 Rückgaben | L-02, L-05 |
| 11 Support | K-06, E-11, P-03 |
| 12 Buchführung | L-04, L-14, L-16, N-03 |
| 13 Administration | K-05, E-04, I-03 |
| 14 Sicherheit | K-07, K-08, K-09, E-05, T-01, T-03, T-04 |
| 16 Betrieb | E-12, L-11, L-12, L-13, T-06 |
| 17 Umsetzungsplan | T-05, Abschnitt 8 |
| Recht | K-02, K-11, L-02, L-10, L-11 |
