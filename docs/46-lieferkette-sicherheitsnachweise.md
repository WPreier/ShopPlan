# 46 Lieferkette, Sicherheitsnachweise und Meldewege

> **Neu in 1.0.10 (8.12.2026).** Auftrag von Wolfgang Preier (8.12.2026, 16:59): Embedded SBOM Generation, CycloneDX Export, OpenVEX Support, Dependency Tracking, Vulnerability Feed, Signed Releases, Reproducible Builds, SLSA Integration sowie automatische Sicherheitsdokumentation, SBOM-Erzeugung, Update-Nachweise, Schwachstellenmanagement, Security Incident Workflow und PPWR Reporting in den Plan einbauen, mit Ort und Auswirkungen. Dieses Kapitel ist der Nachweisweg für den CRA ([44](44-herstellerpflichten-konformitaet.md)) und ersetzt die verstreuten Stichworte in 14 (Abschnitt Lieferkette), 16, 29 und 30, die weiter gelten, soweit sie hier nicht genauer stehen. Ohne PKI: Signaturen mit eigenen Schlüsseln von ppc-signer (Ed25519 und ML-DSA-65), deren öffentliche Teile auf `/offen/` und im Repository stehen.

> **Ab 1.0.25:** Regelprüfung, Produktpass, PPWR-Berechnung, EPR-Summen, Produkt-Monitoring und ENISA-Entwurf übernimmt CRADiPa über Schnittstellen; siehe [50](50-cradipa-anbindung.md) Abschnitt 2, welche Teile dieses Kapitels dadurch entfallen (O-106, entschieden 10.12.2026).

## 1 Wo welches Element hingehört

| Element | Ort | Kurz |
|---|---|---|
| Embedded SBOM Generation | Build (CI-Skript `bauen.sh`) | `cargo auditable` schreibt die Abhängigkeitsliste in jede Binärdatei (Abschnitt `.dep-v0`); jedes ausgelieferte Programm trägt seine SBOM in sich |
| SBOM-Erzeugung, CycloneDX Export | Build und ppc-nachweis | CycloneDX 1.6 JSON je Programm (`cargo cyclonedx`), je Systemabbild (Debian-Pakete) und je Eigenbau-Gerät (Hardware-Stückliste und Firmware als HBOM); Zusammenführung zu einer SBOM je Release und je Produkt |
| Reproducible Builds | Build | feste Toolchain (`rust-toolchain.toml`), `Cargo.lock`, `--locked`, `SOURCE_DATE_EPOCH` aus dem Commit, `--remap-path-prefix`, Abhängigkeiten aus `cargo vendor`; **zwei unabhängige Bauumgebungen** (Build-VM im RZ und Spiegel-PC, [30](30-lokale-sicherung.md)) müssen dieselben Hashes liefern, sonst kein Release; Abweichung mit `diffoscope` untersuchen |
| SLSA Integration | Build und ppc-signer | Ziel **SLSA Build Level 3**: Build in einer frischen, isolierten VM ohne Zugang zu Signaturschlüsseln; ppc-signer erzeugt die Herkunftsangabe (in-toto Attestation, SLSA Provenance v1) aus Commit, Toolchain, Eingaben und Ausgabehashes; Quelle: geschützter Hauptzweig, signierte Commits; Zwei-Personen-Prüfung ist mit einem Entwickler nicht möglich und wird durch die lokale Prüfung vor dem Rollout ersetzt ([32](32-selbstangriff-sicherheit.md)) |
| Signed Releases | ppc-signer | Release-Manifest (Liste aller Dateien mit SHA-256 und SHA3-512) mit Ed25519 **und** ML-DSA-65 signiert; Signatur, SBOM, VEX und Herkunft liegen neben dem Release; das Manifest-Hash geht ins **Journal** und damit ins Tagessiegel ([06](06-journal.md)) – das Journal ist das Transparenzprotokoll, ein fremder Dienst (Sigstore/Rekor) ist nicht nötig |
| Dependency Tracking | neuer Dienst `ppc-vuln` | Bestand aller SBOMs aller ausgelieferten Versionen (eigene Software, Systemabbilder, Eigenbau-Geräte, Geräte im Anlagenverzeichnis); Abgleich mit den Schwachstellen-Feeds; Ergebnis je Produkt und Version. Eigenbau in Rust statt Dependency-Track (Java), weil der Bestand klein ist und alles in PostgreSQL bleibt; Dependency-Track bleibt Ausweichlösung |
| Vulnerability Feed | `ppc-vuln` | OSV.dev (enthält RustSec, GitHub Advisory, Debian, Go, npm), EU-Schwachstellendatenbank EUVD (ENISA), CVE/NVD, CISA KEV (aktiv ausgenutzt), EPSS (Wahrscheinlichkeit); dazu CSAF-Feeds der Gerätehersteller für verkaufte Hardware; Abruf stündlich, Spiegel offline |
| OpenVEX Support | `ppc-vuln` und `/offen/` | je Schwachstelle und Produktversion eine Aussage: `not_affected` (mit Begründungscode, z. B. `vulnerable_code_not_in_execute_path`), `affected`, `fixed`, `under_investigation`; Ausgabe als **OpenVEX** und als **CSAF 2.0 VEX**; signiert |
| Automatische Sicherheitsdokumentation | `ppc-nachweis` | Sicherheitsakte je Release (Abschnitt 4) |
| Update-Nachweise | `ppc-nachweis` und Kundenkonto | Abschnitt 5 |
| Schwachstellenmanagement | Ablauf SW-01 bis SW-08 | Abschnitt 7 |
| Security Incident Workflow | Ablauf VF-01 bis VF-09 und Admin-App | Abschnitt 8 |
| PPWR Reporting | [45](45-ppwr-verpackung.md) P-06 | hier im gemeinsamen Pflichtenkalender (Abschnitt 9) |

## 2 Ablauf eines Builds bis zur Auslieferung

1. Commit auf dem Hauptzweig (signiert).
2. Build-VM startet frisch aus einem signierten Abbild; Abhängigkeiten aus dem Vendor-Verzeichnis, **kein Internet** im Build.
3. Prüfungen: `cargo deny` (Lizenzen, Quellen, bekannte Schwachstellen), `cargo audit`, `cargo vet` für neue Abhängigkeiten, Geheimnissuche, Tests ([15](15-tests.md)), Fuzzing-Kurzlauf.
4. Build mit `cargo auditable build --locked --release`; CycloneDX je Programm.
5. Zweiter Build auf dem Spiegel-PC; Hashes vergleichen.
6. `ppc-vuln` prüft die neue SBOM gegen alle Feeds; **offene kritische oder ausgenutzte Schwachstelle ohne VEX-Aussage sperrt das Release** (außer Klasse K1, wenn genau diese behoben wird, [36](36-release-zyklus-rueckfall.md)).
7. ppc-signer signiert Manifest und Herkunftsangabe (Admin-Stufe 2 für Monats-Release, Stufe 3 für Hauptversion).
8. `ppc-nachweis` erzeugt die Sicherheitsakte; Journal-Ereignis RELEASE_SIGNIERT mit Manifest-Hash.
9. Veröffentlichung auf `/offen/` ([29](29-transparenz-cra.md)): Manifest, Signaturen, SBOM, VEX, Herkunft, Sicherheitsakte (öffentlicher Teil), Update-Aufzeichnung.
10. Rollout prüft die Signatur, Rückfall wie bisher ([36](36-release-zyklus-rueckfall.md)).

## 3 Was eine SBOM enthält

| Ebene | Inhalt | Werkzeug |
|---|---|---|
| Programm | Crates mit Version, Hash, Lizenz, Herkunft (crates.io, Git), Build-Ziel | `cargo auditable`, `cargo cyclonedx` |
| Systemabbild | Debian-Pakete, Kernel, PostgreSQL, sedat, seda | `syft` im Build-Abbild (nur Werkzeug, nicht im Shop) |
| Web-Teile | JavaScript-Bibliotheken der Seiten (falls vorhanden) | Liste aus dem Sitegen |
| Eigenbau-Gerät | Teile mit Hersteller und Teilenummer, Firmware (BIOS/UEFI, BMC, SSD, Netzwerkkarte) mit Version; Betriebssystem bei Auslieferung | Herstellerakte `geraet` ([44](44-herstellerpflichten-konformitaet.md)) → CycloneDX HBOM |
| Fremdgerät im Anlagenverzeichnis | Modell und bekannte Firmware des Kunden | [37](37-servicedienste-ideen.md); nur Bericht |

Die SBOM wird für jede Version aufbewahrt, solange die Version unterstützt wird, mindestens 10 Jahre (CRA).

## 4 Sicherheitsakte je Release (automatische Sicherheitsdokumentation)

`ppc-nachweis` erzeugt bei jedem Release eine Akte als PDF/A und JSON, signiert und im WORM-Speicher:

| Teil | Inhalt | CRA |
|---|---|---|
| Produktbeschreibung | Zweck, Version, Support-Ende, Einstufung | Anhang VII Nr 1 |
| Risikobewertung | Bedrohungsmodell (aus [32](32-selbstangriff-sicherheit.md)), Änderungen seit der Vorversion | Art 13 Abs 2, Anhang VII Nr 3 |
| Erfüllung Anhang I | Liste der Anforderungen mit Nachweis (Test-ID, Konfiguration, Kapitel) | Anhang VII Nr 2 |
| SBOM | CycloneDX, Hash | Anhang I Teil II Nr 1 |
| Schwachstellenlage | VEX-Stand zum Zeitpunkt des Releases | Anhang I Teil II |
| Prüfergebnisse | Rauchtest, Gesamttest, Fuzzing, Selbstangriff, Abhängigkeitsprüfungen, reproduzierbarer Build (beide Hashes) | Anhang VII Nr 6 |
| Herkunft | SLSA-Provenance, Signaturen | – |
| Konformitätserklärung | ab 11.12.2027 je Produkt | Anhang V |

## 5 Update-Nachweise

| Gegenstand | Was nachgewiesen wird | Wo sichtbar |
|---|---|---|
| Eigene Dienste (Shop) | jedes Rollout mit Zeit, Version, Manifest-Hash, Ergebnis, Rückfall | Update-Aufzeichnung auf `/offen/` |
| Installierbare Web-App, später Apps | angebotene Version, Zeitpunkt, Kanal; installierte Version, soweit die App sie meldet (ohne Personendaten, nur Kontoverbindung bei angemeldeten Kunden) | Kundenkonto |
| Software-Abos, gehostete Systeme von Kunden | jedes Sicherheitsupdate mit Zeitpunkt, Version, durch wen, Ergebnis | Kundenkonto, Quartalsbericht |
| Eigenbau-Geräte | Firmware- und Betriebssystem-Stand bei Auslieferung und bei jedem Service; Hinweis an den Kunden bei neuer Sicherheitsfirmware | Kundenkonto „Meine Geräte“, Anlagenverzeichnis |
| Gewährleistung (§ 7 VGG) und Produkthaftung (PHG 2026) | Nachweis, dass Aktualisierungen bereitgestellt und der Kunde informiert wurde | Journal-Ereignis UPDATE_BEREITGESTELLT und KUNDE_INFORMIERT |

Sicherheitsupdates werden, wo technisch möglich, getrennt von Funktionsupdates angeboten und sind kostenlos (CRA Anhang I Teil II Nr 8). Jedes Update bleibt mindestens 10 Jahre oder bis zum Support-Ende abrufbar.

## 6 `ppc-vuln` und `ppc-nachweis` (neue Dienste)

| Dienst | Aufgabe | Daten | Schnittstellen |
|---|---|---|---|
| `ppc-vuln` | Feeds spiegeln, SBOMs einlesen, Treffer berechnen (Paket, Version, Bereich), Bewertung (CVSS 4.0, EPSS, KEV), VEX verwalten, Alarme | Schema `schwachstelle` (feed, eintrag, sbom, komponente, treffer, vex_aussage, frist) | Admin-API, Admin-MCP (lesen, VEX-Entwurf), Alarm an [33](33-ueberwachung-statusseite.md) |
| `ppc-nachweis` | Sicherheitsakte, Update-Nachweise, Meldeformulare, Pflichtenkalender, Jahresberichte | Schema `nachweis` | ppc-docgen (PDF/A), ppc-signer, Journal |

Beide sind Rust-Module im Workspace PPCShop, intern, ohne Eingang von außen.

## 7 Schwachstellenmanagement

| Nr. | Schritt | Inhalt | Frist |
|---|---|---|---|
| SW-01 | Eingang | Treffer aus `ppc-vuln`, Meldung über `security.txt`/`SECURITY.md` (verschlüsselt), Hinweis eines Herstellers, eigener Fund | Eingangsbestätigung an Melder binnen 2 Werktagen |
| SW-02 | Bewertung | betroffen? Code-Pfad erreichbar? Konfiguration? Schwere nach CVSS 4.0, Ausnutzung nach KEV/EPSS | kritisch und ausgenutzt: sofort; sonst 2 Werktage |
| SW-03 | VEX-Aussage | `under_investigation` sofort veröffentlichen, nach Bewertung `not_affected` mit Begründung oder `affected` | mit SW-02 |
| SW-04 | Meldung CRA | **aktiv ausgenutzte Schwachstelle** in einem eigenen Produkt: Frühwarnung **24 h**, Meldung **72 h**, Abschlussbericht **14 Tage** nach Verfügbarkeit der Korrektur, über die zentrale Meldeplattform der ENISA an das zuständige CSIRT (Österreich) | Uhr läuft ab Kenntnis |
| SW-05 | Behebung | Klasse nach [36](36-release-zyklus-rueckfall.md): kritisch K1 (sofort, Ziel 72 h), hoch K2 (Ziel 14 Tage), mittel nächster Monats-Release, niedrig nach Plan; Abhilfe (Konfiguration, sedat-Sperre) bis zur Korrektur | Ziele je Klasse |
| SW-06 | Information | Kunden mit betroffenen Versionen oder Geräten (aus Update-Nachweisen und Herstellerakte) per Mail und Konto; Sicherheitshinweis CSAF auf `/offen/` | mit dem Release |
| SW-07 | Koordinierte Offenlegung | Veröffentlichung nach Korrektur, Dank an Melder, höchstens 90 Tage Sperrfrist | – |
| SW-08 | Nachschau | Ursache, Regel in `cargo deny`/Test ergänzt, Bedrohungsmodell aktualisiert | 14 Tage |

Für verkaufte **fremde** Geräte ist PPC Händler: PPC informiert betroffene Kunden aus dem Anlagenverzeichnis über Hinweise der Hersteller und bietet das Update als Dienstleistung an ([37](37-servicedienste-ideen.md), „nur Bericht, Updates gesondert angeboten“). Für **Eigenbau-Geräte** ist PPC Hersteller und muss Firmware-Hinweise der Teilehersteller bewerten (Art 13 Abs 5, 6 CRA).

## 8 Sicherheitsvorfall (Security Incident Workflow)

Ein Vorfall ist jedes Ereignis, das Vertraulichkeit, Integrität oder Verfügbarkeit von Daten, Diensten oder Produkten beeinträchtigt oder beeinträchtigen könnte.

| Nr. | Schritt | Inhalt |
|---|---|---|
| VF-01 | Erkennen | Alarm aus [33](33-ueberwachung-statusseite.md), ppc-verify (Kettenbruch), sedat-Sperren, Meldung von außen, Mitarbeiter |
| VF-02 | Vorfall eröffnen | Admin-App „Vorfall“: Zeitpunkt der Kenntnis wird gesetzt; **alle Melde-Uhren starten** (siehe Tabelle unten); Journal-Ereignis VORFALL_ERÖFFNET |
| VF-03 | Einstufen | Art (Angriff, Datenabfluss, Ausfall, Manipulation, Lieferkette), betroffene Systeme, Daten, Kunden; Schwere 1 bis 4 |
| VF-04 | Eindämmen | Notbetrieb nach [32](32-selbstangriff-sicherheit.md), Schreibstopp nach [40](40-ausfallmodell-integritaet.md), Schlüssel sperren, Zugänge entziehen |
| VF-05 | Beweise sichern | Protokolle, Journal-Auszug, Speicherabbilder in WORM, Hashes ins Journal |
| VF-06 | Melden | Formulare aus `ppc-nachweis` vorausgefüllt; Absenden durch Wolfgang Preier (Stufe 3); Zeitpunkt und Inhalt im Journal |
| VF-07 | Informieren | betroffene Kunden (DSGVO Art 34 bei hohem Risiko), Statusseite, Partner (Stripe, Bank) |
| VF-08 | Wiederherstellen | Wiederanlauf nach [32](32-selbstangriff-sicherheit.md), Prüfung mit ppc-verify |
| VF-09 | Abschluss | Abschlussbericht, Maßnahmen, Übung angepasst; Vorfallregister |

| Meldepflicht | an | Fristen | gilt wenn |
|---|---|---|---|
| DSGVO Art 33 | Datenschutzbehörde | 72 h | Verletzung des Schutzes personenbezogener Daten |
| CRA Art 14 Abs 3 | ENISA-Plattform / CSIRT | 24 h Frühwarnung, 72 h Meldung, 1 Monat Abschlussbericht | schwerwiegender Vorfall, der die Sicherheit eines eigenen Produkts beeinträchtigt |
| CRA Art 14 Abs 1 | ENISA-Plattform / CSIRT | 24 h, 72 h, 14 Tage | aktiv ausgenutzte Schwachstelle |
| NISG 2026 | CSIRT/Behörde | 24 h, 72 h, 1 Monat | nur falls PPC in den Anwendungsbereich fällt (V-32) |
| GPSR | Safety Business Gateway | unverzüglich | Unfall durch ein Produkt |
| Stripe | Stripe | laut Vertrag | Verdacht auf Kartendatenabfluss |

## 9 Pflichtenkalender (gemeinsam für alle Kapitel)

Die Admin-App zeigt **eine** Liste aller Fristen: Meldungen nach Abschnitt 8, Mengenmeldungen Verpackung ([45](45-ppwr-verpackung.md), P-06), Elektrogeräte und Batterien ([44](44-herstellerpflichten-konformitaet.md), H-07), OSS-Erklärung ([12](12-buchfuehrung-bmd.md)), Jahresberichte (DSA-Transparenzbericht, Verpackung), Regelungsradar, Support-Enden, Zertifikats- und Schlüsselwechsel, Prüfungen der Konformität. Jede Frist hat Verantwortlichen, Vorlauf (Erinnerung 14 und 3 Tage vorher) und Nachweis. Eine überfällige Pflicht färbt die interne Statusanzeige Orange.

## 10 Auswirkungen auf alle Bereiche

| Bereich | Auswirkung |
|---|---|
| Repositories | PPCShop: Crates `ppc-vuln`, `ppc-nachweis`; Skripte `bauen.sh`, `pruefen-reproduzierbar.sh`; Verzeichnis `oeffentlich/vex/`, `oeffentlich/sbom/` |
| CI ([16](16-betrieb.md)) | Build ohne Internet, zwei Bauumgebungen, Sperre bei offener kritischer Schwachstelle; GitHub-Actions nur als Zusatz, das Release entsteht auf der eigenen Build-VM |
| Release-Zyklus ([36](36-release-zyklus-rueckfall.md)) | Monats-Release braucht Sicherheitsakte; K1-Fehler darf mit offener Akte („wird nachgereicht binnen 24 h“) hinaus |
| Journal ([06](06-journal.md)) | neue Ereignisse RELEASE_SIGNIERT, VEX_GEÄNDERT, UPDATE_BEREITGESTELLT, VORFALL_ERÖFFNET, MELDUNG_ABGESCHICKT |
| Transparenzseite ([29](29-transparenz-cra.md)) | SBOM, VEX (OpenVEX, CSAF), Herkunft, Sicherheitsakte öffentlicher Teil, Rückrufe, Pflichtberichte |
| Sicherung ([30](30-lokale-sicherung.md)) | Feeds, SBOMs, Akten, Releases im Spiegel; monatlicher Offline-Build wie bisher |
| Überwachung ([33](33-ueberwachung-statusseite.md)) | Alarm bei neuem KEV-Treffer, bei überfälliger Frist, bei Build-Abweichung |
| Selbstangriff ([32](32-selbstangriff-sicherheit.md)) | Angreifer „Lieferkette“: manipulierte Abhängigkeit, manipuliertes Build-Abbild – erkannt durch zweiten Build und `cargo vet` |
| Kundenkonto ([20](20-kundenkonto.md)) | „Meine Geräte und Programme“: Version, Update-Stand, Sicherheitsmeldungen |
| Anlagenverzeichnis ([37](37-servicedienste-ideen.md)) | Hersteller-CSAF-Feeds für Fremdgeräte, Bericht mit offenen Sicherheitshinweisen |
| Tests | Szenarien LKS-01 bis LKS-14 |
| Zeitplan ([17](17-umsetzungsplan.md)) | Grundlagen (reproduzierbar, eingebettete SBOM, Signatur, Herkunft) in Woche 1 und 2; `ppc-vuln`, `ppc-nachweis`, Vorfall-Ablauf in Modulwoche H1; volle CRA-Pflichten ab 11.12.2027 |
| Förderung | (bis 1.0.23: NLnet CodeSupply; seit 1.0.24 hinfällig, O-103) genau der Inhalt der NLnet-Ausschreibung **CodeSupply** (Lieferketten-Metadaten); `ppc-vuln` und `ppc-nachweis` als eigenständige Open-Source-Werkzeuge förderfähig (siehe Förderbericht) |

## Nachweis vor Veröffentlichung

Für security.txt tatsächliche Bereitstellung, Kontaktweg und Expires im Pflichtenkalender prüfen. Fehlt die Datei oder läuft sie binnen 30 Tagen ab, entsteht eine Aufgabe. Für KI-generierte Änderungen Herkunft und Lizenz neu aufgenommener Komponenten dokumentieren, Lizenzprüfung und SBOM dem Build zuordnen. Kein zusätzlicher Scanner gilt allein aufgrund einer Planerwähnung als aktiv.

Co-Autor: OpenAI Codex
