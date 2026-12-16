# Technische Gesamtbeschreibung PPCShop: Teile, Schnittstellen und Zusammenhänge

Anlage zu allen Förderanträgen ([Übersicht](README.md)). Plan 1.0.16, 9. Dezember 2026. Verfasser: Ing. Wolfgang Preier, Penguin Power Communication (PPC), mit Claude (KI-Assistent, siehe [Checkliste](checkliste-einreichung.md) zur KI-Offenlegung).

Dieses Dokument beschreibt das **ganze System** so, dass ein Gutachter ohne die übrigen 47 Kapitel versteht, **was gebaut wird, wie die Teile zusammenhängen und welcher Teil in welchem Antrag gefördert werden soll.** Für Einzelheiten verweist jeder Abschnitt auf das zuständige Kapitel des Plans.

## 1. Zweck und Rahmen

PPCShop ist ein Webshop mit Warenwirtschaft für ein österreichisches Kleinstunternehmen, das IT-Geräte verkauft, selbst zusammenbaut (Hersteller im Sinn der EU-Regeln, [Kap. 44](../docs/44-herstellerpflichten-konformitaet.md)), Dienstleistungen und Abos anbietet und zu 90 % an Firmen liefert. Mengengerüst: bis 1.000 Artikel, bis 100 Bestellungen am Tag, bis 100.000 € Umsatz im Jahr ([Kap. 01](../docs/01-anforderungen.md)).

Gerade weil der Betrieb klein ist, gelten drei Leitgedanken, die das ganze System prägen:

1. **Nachprüfbar statt vertrauenswürdig behauptet.** Jeder Geschäftsvorfall steht in einem unveränderlichen Journal mit Siegeln, die jeder selbst prüfen kann (N-02).
2. **Jeder Ablauf hat einen geplanten Rückfall.** Abbruch, Zeitüberschreitung, Fehler und Abschluss sind für alle 36 Abläufe festgelegt und getestet (N-07, [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md)).
3. **Kleine, getrennte Programme mit klaren Verträgen.** Jedes Programm hat genau eine Aufgabe, einen eigenen Systembenutzer und nur die Rechte, die es braucht ([Kap. 41](../docs/41-architektur-sicherheit-pruefung.md)).

## 2. Systemübersicht in einem Satz je Schicht

| Schicht | Was dort passiert | Hauptteile |
|---|---|---|
| Eingang | Ein einziges Programm nimmt alle Verbindungen aus dem Internet an, verschlüsselt mit TLS 1.3 und hybridem Post-Quanten-Schlüsselaustausch, begrenzt und filtert | `sedat` |
| Auslieferung | Statische Seiten und Medien, vorab erzeugt und signiert | `seda`, `ppc-sitegen`, `ppc-pubd` |
| Randdienste | Alles, was ein Kunde dynamisch braucht: Konto, Warenkorb, Kasse, Suche, Rückgabe, Zustellseite | `ppc-edge`, `ppc-payhook`, `ppc-mcp`, `tannbru` |
| Kern | Geschäftslogik: Katalog, Preis, Kunde, Auftrag, Vertrag, Beleg, Zahlung, Mahnung, Lieferung, Steuer | `ppc-core` |
| Nachweis | Unveränderliches Journal, Siegel, unabhängige Prüfung | `ppc-ledger`, `ppc-signer`, `ppc-verify` |
| Partner | Zahlungsdienst, Bank, E-Rechnung, Paketdienst, Distributoren | `ppc-pay` mit Plugins, `ppc-bank`, `ppc-peppol`, `ppc-feed-*` |
| Hersteller | Herstellerakte, Stücklisten, Schwachstellen, Verpackung, Pflichtenkalender | `ppc-vuln`, `ppc-nachweis`, Schemas `hersteller` und `verpackung` |
| Daten | Ein relationales System of Record mit Bereitschaftskopie, dazu ein Archiv mit Schreibsperre | PostgreSQL D1/D2/D3, WORM-Objektspeicher |
| Prüfung | Simulatoren für Bank und Paketdienst, Testclient, KI-gestützte Tests | ShopTest (`sim/*`), `ppc-testclient` |

Grafik: [Architektur](../diagramme/01_systemarchitektur.png), [Zusammenhänge für die Förderung](../diagramme/23_zusammenhaenge_foerderung.png).

## 3. Komponenten und ihre Verantwortung

Die vollständige Tabelle steht in [Kap. 02](../docs/02-architektur.md). Hier die Teile, die für die Anträge wichtig sind, mit **Grenze** (was sie ausdrücklich nicht tun).

| Komponente | Verantwortung | Grenze | Sprache | Antrag |
|---|---|---|---|---|
| `sedat` | einziger öffentlicher Eingang; TLS 1.3 mit X25519MLKEM768, HTTP/2 und HTTP/3, ACME DNS-01 (Let's Encrypt) mit ARI, Limits und Netzfilter je Route, Upstream-Pools | kennt keine Geschäftsdaten | Rust | vorhanden (Eigenleistung, nicht gefördert) |
| `seda` | statische Dateien aus dem Speicher | keine Logik | Rust | vorhanden |
| `ppc-edge` | Kundenseiten und APIs: Konto mit Passkeys, Warenkorb, **gebundene Kasse**, Suche, Rückgabe, Signierseite, Zustellseite | schreibt nie direkt ins Journal; ruft `ppc-core` | Rust | FFG |
| `ppc-core` | Geschäftsregeln, Prüfkette K-01 bis K-20, Zustände von Auftrag, Zahlung, Lieferung, Vertrag; Fristenlauf jede Minute; Abgleichlauf | keine Kryptografie für Siegel; keine Partner-Protokolle | Rust | FFG |
| `ppc-ledger` | Eigentümer des Journals: `journal.buchen()`, Hash-Kette, Merkle-Bäume, Tagessiegel, WORM-Ablage | entscheidet nichts Fachliches | Rust + PostgreSQL | NLnet A |
| `ppc-signer` | Ed25519 und ML-DSA-65; eigene VM, nur von der App-VM erreichbar | kennt keine Inhalte außer Hashwerten | Rust | NLnet A |
| `ppc-verify` / `ppc-pruefen` | unabhängige Prüfung von Kette, Siegeln und Merkle-Beweisen; als Programm und als Browser-Version (WebAssembly) | eigener Code, teilt keine Bibliothek mit `ppc-ledger` außer dem Hash-Vertrag | Rust | NLnet A |
| `ppc-vuln` | Bestand aller Stücklisten, Abgleich mit Feeds (OSV, EUVD, NVD, CISA KEV, EPSS, CSAF), VEX-Aussagen | entscheidet nicht über Auslieferung, erzeugt Aufgaben | Rust | NLnet B |
| `ppc-nachweis` | Sicherheitsakte je Release, Update-Nachweise, Meldeentwürfe nach Art. 14 CRA | sendet nichts selbst an Behörden | Rust | NLnet B |
| Build-Kette | `cargo auditable`, `cargo cyclonedx`, `syft`, reproduzierbare Builds, in-toto/SLSA-Herkunft, signiertes Release-Manifest | – | Rust, Shell | NLnet B |
| `ppc-pay` + Plugins | einzige Schnittstelle zu Online-Zahlungen; je Anbieter ein Plugin-Prozess über Unix-Socket und JSON | kein Kartendatum berührt PPC-Server | Rust | FFG (Ablauf), nicht NLnet |
| `ppc-bank` | camt.053/054 einlesen, pain.001/008 erzeugen; bis 2027 Datei über George, danach EBICS | – | Rust | FFG (Ablauf) |
| ShopTest `sim/ebics`, `sim/paket`, `sim/kern` | virtuelle EBICS-Bank und virtueller Paketdienst mit Fehlereinspielung und gesteuerter Uhr | ersetzt keine Abnahme mit echtem Partner | Rust | NLnet C |
| `ppc-ki` | einzige Stelle zur lokalen KI (ollama); nur lesende Werkzeuge und Entwürfe | rechnet keine Preise, handelt nicht | Rust | FFG optional (N-08) |

## 4. Schnittstellen und Formate

### 4.1 Interne Schnittstellen

| Von → An | Weg | Format | Schutz |
|---|---|---|---|
| sedat → Randdienste | HTTP/1.1 oder h2 im internen Netz | – | Netzfilter, nur Edge-VM |
| `ppc-edge` → `ppc-core` | HTTPS im Transportnetz | JSON, versionierte API (`/v1/...`) | Let's-Encrypt-Zertifikat, privates Geheimnis je Dienst (keine eigene Zertifizierungsstelle), Rechte je Aufruf |
| `ppc-core` → PostgreSQL | TCP im Datennetz | SQL über geschützte Funktionen | eigene Datenbankrollen, `SECURITY DEFINER` |
| `ppc-core` → `ppc-ledger` | **innerhalb derselben Transaktion** (`journal.buchen(antrag)`) | Antrag als JSON nach RFC 8785 | Rolle `ppc_ledger` besitzt die Tabellen; Anwendung darf nur aufrufen |
| `ppc-ledger` → `ppc-signer` | HTTPS, nur App-VM, HMAC-signierte Anfrage je Client | Hashwert mit Zweck hinein, zwei Signaturen heraus; signiert nur Inhalte in erwarteter Form | Signier-VM ohne Internet, jede Signatur protokolliert ([Kap. 06](../docs/06-journal.md)) |
| `ppc-pay` ↔ Plugin | Unix-Socket | JSON-Zeilen, Idempotenzschlüssel je Absicht | eigener Systembenutzer je Plugin |
| `ppc-core` → `ppc-ki` | HTTP lokal | MCP-Werkzeuge, nur lesend oder Entwurf | Prüfung jeder Zahl im Ergebnis |

### 4.2 Externe Schnittstellen und Standards

| Partner | Standard | Wofür | Kapitel |
|---|---|---|---|
| Browser | WebAuthn Level 3 / Passkeys, inklusive PRF-Erweiterung | Anmeldung ohne Passwort, Zusteller-Passwortsafe | [20](../docs/20-kundenkonto.md), [09](../docs/09-lieferung.md) |
| Let's Encrypt | ACME (RFC 8555) mit DNS-01 und ARI | Zertifikate für alle Namen | [28](../docs/28-eingang-sedat-cluster.md) |
| Bank | ISO 20022 (camt.053/054, pain.001/002/008), EBICS 3.0 ab 2027 | Kontoauszüge, Lastschrift, Erstattung | [08](../docs/08-zahlung.md) |
| Zahlungsdienst | REST + Webhooks (mPAY24 für Firmen, Stripe für Private) | Kreditkarte, Karte, Klarna, PayPal | [08](../docs/08-zahlung.md) |
| E-Rechnung | EN 16931: Peppol UBL über ecosio, Factur-X/CII und ebInterface 6.1 eingebettet in PDF/A-3b | Rechnungen an Firmen und Bund | [12](../docs/12-buchfuehrung-bmd.md) |
| Paketdienst | REST mit OAuth, Idempotency-Key, Webhooks | Sendung, Etikett, Status, Retoure | [09](../docs/09-lieferung.md) |
| Distributoren | CSV, XML, REST je Lieferant | Preise und Bestände bis 10-mal am Tag | [07](../docs/07-import-preis.md) |
| Steuerberatung | BuErf-Paket je Monat (signiert) | Übergabe an BMD | [12](../docs/12-buchfuehrung-bmd.md) |
| Öffentlichkeit | MCP (Streamable HTTP), signierte Sitemaps und Feeds | KI-Agenten, Preisportale | [04](../docs/04-dienste-api-mcp.md) |
| Sicherheitsdaten | CycloneDX 1.6, OpenVEX, CSAF 2.0, in-toto, SLSA 1.0 | Stücklisten und Schwachstellen | [46](../docs/46-lieferkette-sicherheitsnachweise.md) |
| Prüfer | Hash-Vertrag v1, RFC 8785, RFC 9162 (Merkle), FIPS 204 (ML-DSA), RFC 8032 (Ed25519) | unabhängige Prüfung des Journals | [06](../docs/06-journal.md), [40](../docs/40-ausfallmodell-integritaet.md) |

## 5. Datenflüsse

### 5.1 Bestellung (Kasse bis Annahme)

1. Kunde öffnet die Kasse. `ppc-core` berechnet den **Kassenstand** (alle Positionen, Preise, Zustellung, Steuer, Freigaben) und gibt ihn mit Version und Prüfsumme aus. Gültig 30 Minuten (O-91).
2. Kunde klickt den Bestellbutton. `ppc-edge` sendet die Prüfsumme mit.
3. `ppc-core` rechnet die **Prüfkette K-01 bis K-20** neu. Weicht etwas ab (Preis, Bestand, Budget, Zustellstaffel, Mindestwert), kommt die Liste der Abweichungen **mit allen Folgen** zurück; der Kunde entscheidet je Zeile ([Kap. 47 §6](../docs/47-ablaeufe-rueckfaelle.md)).
4. Stimmt alles, legt **eine** Datenbank-Transaktion an: Auftrag, Reservierungen mit Ablaufzeit, Journal-Eintrag `BESTELLUNG_EINGEGANGEN`. Ab jetzt ist der **Preis festgeschrieben** (O-93).
5. Weiter je nach Kunde: Online-Zahlung (Stripe-Sitzung 30 Minuten), Vorkasse (3 Werktage), Freigabe beim Kunden und bei PPC (2 Werktage), oder **Sofortannahme** auf Rechnung bzw. SEPA (O-92).
6. Erst nach Zahlung oder Freigabe: `AUFTRAG_ANGENOMMEN`, Bestätigung an den Kunden.

Grafiken: [Kasse](../diagramme/13_kasse_ablauf.png), [Preisänderung](../diagramme/14_kasse_preisaenderung.png), [Zustände](../diagramme/16_bestellung_zustaende.png).

### 5.2 Zahlung mit Partner (Muster für jeden externen Aufruf)

```
beabsichtigt ──Aufruf──► bestätigt
     │                    ▲
     │ keine Antwort      │ Abgleich findet Vorgang
     ▼                    │
   unklar ──Abgleichlauf──┴──► abgelehnt
```

Ein externer Aufruf wird zuerst als **Absicht** mit Idempotenzschlüssel im Journal vermerkt, dann ausgeführt. Kommt keine Antwort, wird **nicht blind wiederholt**, sondern der Abgleichlauf fragt den Partner nach dem Stand. Dasselbe Muster gilt für Bank, Paketdienst, E-Rechnung und Distributoren ([Kap. 40](../docs/40-ausfallmodell-integritaet.md), [Grafik Rückfallmuster](../diagramme/15_rueckfall_muster.png)). Genau dieses Muster prüfen die Simulatoren (NLnet C).

### 5.3 Journal und Siegel (NLnet A)

1. Jede fachliche Änderung ruft `journal.buchen(antrag)` in ihrer Transaktion. Der Eintrag enthält Typ, Zeit, Nutzdaten (kanonisch, Beträge in Cent, Personendaten nur als Verweis) und den Hash des Vorgängers.
2. Täglich (und bei jedem Monatsexport) bildet `ppc-ledger` den Merkle-Baum (RFC 9162) über alle Einträge des Vortags und lässt die Wurzel von `ppc-signer` mit Ed25519 **und** ML-DSA-65 unterschreiben.
3. Siegel, Wurzel und Schlüsselhistorie gehen in den WORM-Speicher (Objektsperre für die Aufbewahrungsfrist, [Kap. 39](../docs/39-datenklassen-loeschung.md)) und auf die öffentliche Prüfseite.
4. Zu jedem Beleg kann ein **Prüfpaket** erzeugt werden: Beleg, Merkle-Beweis, Siegel. `ppc-pruefen` prüft es offline.

Grafik: [Journal-Integrität](../diagramme/06_journal_integritaet.png).

### 5.4 Release und Lieferkette (NLnet B)

1. Quellcode mit gesperrten Abhängigkeiten (`Cargo.lock`) wird auf **zwei getrennten Build-Umgebungen** gebaut; die Binärdateien müssen bitgleich sein.
2. `cargo auditable` bettet die Abhängigkeitsliste in jede Binärdatei ein (Abschnitt `.dep-v0`); `cargo cyclonedx` und `syft` erzeugen CycloneDX-Stücklisten für Programme und Systemabbilder; dazu eine Hardware-Stückliste für Eigenbau-Geräte.
3. Die Herkunft (in-toto, SLSA Build L3) und alle Stücklisten gehen in ein **Release-Manifest**, signiert mit Ed25519 und ML-DSA-65; der Hash des Manifests geht ins Journal (Verbindung zu A).
4. `ppc-vuln` liest täglich die Feeds, gleicht mit allen ausgelieferten Stücklisten ab und schreibt VEX-Aussagen (betroffen, nicht betroffen mit Begründung, behoben).
5. `ppc-nachweis` erzeugt je Release die Sicherheitsakte (CRA Anhang VII) und für jedes Gerät beim Kunden den Update-Nachweis. Bei aktiv ausgenutzter Schwachstelle beginnt die 24-Stunden-Uhr (Art. 14 CRA) als Aufgabe im Pflichtenkalender.

Einzelheiten: [Kap. 46](../docs/46-lieferkette-sicherheitsnachweise.md).

### 5.5 Test mit Simulatoren (NLnet C)

1. Test startet Shop, `sim/ebics` und `sim/paket` mit gemeinsamer Uhr aus `sim/kern`.
2. Test schaltet über die Steuer-API einen Fehler ein (z. B. „Webhook kommt nie“, „Datei doppelt“, „503 beim Anlegen der Sendung“).
3. Test stellt die Uhr vor (z. B. 3 Werktage für die Vorkasse) und prüft, dass der Shop den geplanten Rückfall nimmt (Szenarien RF-01 bis RF-21, [tests/szenarien.md](../tests/szenarien.md)).

## 6. Abhängigkeiten zwischen Komponenten und Neuheiten

Wie die acht Neuheiten aufeinander aufbauen. **X** = braucht, **(x)** = nutzt, wenn vorhanden.

| braucht → | N-01 Kasse | N-02 Journal | N-03 Übergabe | N-04 Freigaben | N-05 Hersteller | N-06 Simulatoren | N-07 Rückfall | N-08 KI |
|---|---|---|---|---|---|---|---|---|
| **N-01 gebundene Kasse** | – | X | | X | (x) Rückrufsperre | X zum Testen | X | |
| **N-02 Journal** | | – | | | | | X Ereignisse | |
| **N-03 Übergabe** | | X | – | | | (x) Paketstatus | X | |
| **N-04 Freigaben** | X | X | | – | | | X | (x) Begleittext |
| **N-05 Hersteller** | | X Seriennummern | | | – | | X | |
| **N-06 Simulatoren** | | | | | | – | X Rückfälle als Testziel | |
| **N-07 Rückfall-Vertrag** | | X | | | | X | – | |
| **N-08 lokale KI** | | (x) | | | | | X | – |

**Lesart für die Förderung:** N-02 (Journal), N-05/Kap. 46 (Lieferkette) und N-06 (Simulatoren) sind **Fundament-Bausteine**: Sie haben keine Abhängigkeit vom Shop und sind für jede andere Anwendung nützlich. Deshalb gehen sie als eigenständige Open-Source-Bibliotheken an NLnet. N-01, N-03, N-04 und N-07 sind **Anwendungen**, die diese Fundamente nutzen; sie bilden den FFG-Antrag.

## 7. Einsatz und Netz

| Zone | Rechner | Wer darf hinein |
|---|---|---|
| Rand | Edge-VM: sedat, seda, Randdienste | Internet nur Port 443 (TCP/UDP) zu sedat |
| Kern | App-VM: ppc-core, ppc-ledger, Importe, Belege, Bank | nur Edge-VM und Büro |
| Signatur | Signier-VM: ppc-signer | nur App-VM; kein Internet |
| Daten | D1 aktiv, D2 Bereitschaft in anderem Raum (doppelte Glasfaser), D3 Sicherung | nur App-VM |
| Archiv | WORM-Objektspeicher mit Objektsperre auf externen Servern | nur App-VM |
| KI | KI-VM mit ollama | nur `ppc-ki` |
| Extern | Status-VM bei anderem EU-Anbieter | Internet |
| Verwaltung | nur lokales Büronetz oder Büro-VPN | Admins mit Hardware-Schlüssel |

Alle VMs laufen auf Proxmox, die Festplatten sind verschlüsselt und werden beim Start über Clevis/Tang entsperrt, mit manueller Passphrase als Rückfall ([Kap. 06](../docs/06-journal.md), O-32). Grafiken: [Netz und Kryptografie](../diagramme/04_netz_krypto.png), [Eingang](../diagramme/11_eingang.png).

## 8. Sicherheitsmodell

- **Kein Passwort für Menschen:** Kunden, Zusteller und Admins melden sich mit Passkeys an; Admins zusätzlich mit Hardware-Schlüssel und Admin-Stufen 1 bis 3.
- **Keine eigene PKI:** Personen nutzen Passkeys, Server Zertifikate von Let's Encrypt, Dienste untereinander private Geheimnisse. Signaturschlüssel (keine Zertifikate) liegen nur auf der Signier-VM.
- **Post-Quanten vorbereitet:** Schlüsselaustausch hybrid (X25519MLKEM768) im Eingang, Signaturen hybrid (Ed25519 + ML-DSA-65) für Siegel und Releases ([Kap. 14](../docs/14-sicherheit-pqc.md)).
- **Getrennte Rechte:** jedes Programm eigener Systembenutzer und eigene Datenbankrolle; das Journal kann nur über eine Funktion beschrieben und nie geändert werden.
- **Schreibstopp statt Datenverlust:** fällt das Journal oder das Archiv aus, nimmt der Shop keine Bestellungen mehr an, zeigt das deutlich und bleibt lesbar ([Grafik Schreibstopp](../diagramme/22_schreibstopp.png)).
- **Selbstangriff:** regelmäßige Angriffstests gegen die Testumgebung ([Kap. 32](../docs/32-selbstangriff-sicherheit.md)).

## 9. Technik und Lizenzen

| Bereich | Wahl | Lizenz der eigenen Ergebnisse |
|---|---|---|
| Programmiersprache | Rust für alle neuen Dienste; Go nur in vorhandenen Teilen (tannbru, M-Con); C#/.NET 10 für die Windows-Admin-App | – |
| Datenbank | PostgreSQL 18 (aktuelle Hauptversion, [Kap. 05](../docs/05-daten-postgresql.md)) | – |
| Kryptografie | aws-lc-rs (TLS, ML-KEM), Bibliotheken für Ed25519 und ML-DSA nach Auswahl und Prüfung in Modulwoche 2 | – |
| Belege | Typst als Bibliothek, PDF/A-3b | – |
| Routing | Valhalla mit OSM-Daten | – |
| KI | ollama, offenes Modell, lokal | – |
| **Eigener Code** | | **Apache-2.0** |
| **Verträge, Testvektoren, Pflichtentabellen, Dokumentation** | | **CC0** bzw. CC BY 4.0 für Texte |

Kein Python und kein PHP im Shop (Vorgabe PPC). Alle Bausteine der NLnet-Anträge werden als **eigene Crates mit eigener Dokumentation** veröffentlicht, nicht nur als Teil von PPCShop.

## 10. Reifegrad (TRL nach [T-30])

| Baustein | heute | Ziel nach Förderung | Beleg heute |
|---|---|---|---|
| sedat (Eingang) | 7 | – | 0.2.10, 220 Tests grün, Eigenleistung |
| N-02 Journal | 3 | 7 | Hash-Vertrag, Datenmodell, Testvektoren festgelegt |
| N-05 / Kap. 46 Lieferkette | 2 | 7 | Verfahren festgelegt, Werkzeuge ausgewählt |
| N-06 Simulatoren | 4 | 7 | ShopTest, 42 Tests grün (SIM-01 bis SIM-16) |
| N-01 Kasse | 2 | 7 | Spezifikation K-01 bis K-20, RF-Szenarien |
| N-03 Übergabe | 2 | 7 | Spezifikation, Datenschutzkonzept |
| N-04 Freigaben | 2 | 7 | Spezifikation mit Entscheidungen O-91 bis O-93 |
| N-07 Rückfall-Vertrag | 2 | 7 | 36 Abläufe vollständig beschrieben |
| N-08 lokale KI | 3 | 6 | Werkzeugliste, Prüfregeln |

## 11. Wer was liefert (Abgrenzung)

| Leistung | Quelle der Finanzierung |
|---|---|
| sedat, seda, tannbru, M-Con | Eigenleistung PPC, bereits erbracht |
| Journal-Bibliothek, Signer, Prüfprogramm, Hash-Vertrag | NLnet A |
| Lieferketten-Werkzeuge, `ppc-vuln`, `ppc-nachweis` (Kern) | NLnet B |
| Simulatoren Bank und Paket, Steuer-API, Uhr | NLnet C |
| Geschäftsabläufe Kasse, Freigaben, Übergabe, Rückfälle, deren Integration und Pilotbetrieb | FFG |
| Herstellerakte, Verpackung, Pflichtenkalender (fachlich) | Eigenleistung bzw. späterer Antrag |
| Betrieb, Hardware, Rechtsberatung, Marketing | Eigenleistung |

Jede Arbeitsstunde wird im Zeiterfassungsbuch genau **einem** Arbeitspaket eines Antrags zugeordnet ([Checkliste](checkliste-einreichung.md)).

## 12. Quellen

Standards und Werkzeuge im [Quellenverzeichnis](../quellen/README.md): [T-01] bis [T-03] (NIST PQC), [T-05] (Ed25519), [T-11] (PostgreSQL), [T-13], [T-38] (Merkle/Transparenz), [T-17], [T-18] (EBICS, ISO 20022), [T-21] bis [T-24] (CycloneDX, OpenVEX, SLSA, Reproducible Builds), [T-25] (MCP), [T-30] (TRL), [T-39] (RFC 8785), [T-40] bis [T-45] (Förderprogramme).
