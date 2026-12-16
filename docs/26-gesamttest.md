# 26 Vollautomatischer Gesamttest mit virtuellen Systemen

> **Verbindlich (seit 1.0.5):** Wann der volle Gesamttest nötig ist, richtet sich nach Kapitel 36 und der Prüfung nach Bereich ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 7); vor jedem Start bleibt er Pflicht. Tests der Handy-Apps ruhen, bis die Apps gebaut werden. Externe Schnittstellen zusätzlich in den Teststufen T2 und T3.

**Vorgabe (6.12.2026):** Alle Programme und Apps müssen **in ihrer Gesamtheit vollautomatisch** getestet werden können: der komplette Ablauf mit einem virtuellen Kunden, Admin, Produkt, Paket und einer virtuellen Zahlung, so als wären sie echt. Auch die Oberflächen, die Android- und die iPhone-App werden auf virtuellen Systemen getestet. Gibt es für einen Teil kein virtuelles Testsystem, wird der Test **ausgesetzt und dokumentiert**, bis es eines gibt, oder PPC programmiert und prüft selbst eines. **Jeder Rollout jeder Änderung muss den Gesamttest mindestens einmal erfolgreich durchlaufen.**

Dieses Kapitel ergänzt [15 Tests](15-tests.md) (Testebenen, Szenarienkatalog) um den Gesamtablauf und die virtuellen Systeme.

## Eigenes Projekt und eigenes Repository

**Angelegt (6.12.2026, O-59):** eigenes Repository **`ShopTest`** und eigenes Projekt dafür.

| Grund | Erklärung |
|---|---|
| Unabhängigkeit | Der Test darf nicht vom geprüften Code abhängen; er spricht nur über die öffentlichen Wege (Browser, Apps, APIs, Mail, Bank-Dateien) mit dem Shop |
| eigene Simulatoren | EBICS-Bank, Distributor-Feeds, Paketdienst, Ticketsystem und virtuelle Kamera sind eigene kleine Programme mit eigenen Tests |
| eigener Takt | Der Gesamttest wird bei jeder Änderung im Shop ausgelöst, wird aber selbst unabhängig weiterentwickelt und versioniert |
| Open Source | wie der Shop; andere können ihn als Muster nutzen |

Das Repository kann ich auf Wunsch privat anlegen; das zugehörige Projekt richtest du ein.

## Was „virtuell“ hier bedeutet

| Rolle bzw. System | Virtuelle Umsetzung | Verfügbar? |
|---|---|---|
| **Kunde im Browser** | Playwright mit Chromium, Firefox und WebKit; Passkey über den virtuellen WebAuthn-Authenticator | ja |
| **Zusteller im Browser am Handy** | Playwright mit Geräteprofil iPhone bzw. Android, virtueller Passkey mit PRF, Standort als abgespielte Route über die Geolokalisierungs-Steuerung, Kamera mit eingespieltem QR-Bild | ja |
| **Kunde in der Android-App (später)** | Android-Emulator (KVM), UI-Tests mit Espresso bzw. UI Automator; Standort über die Emulator-Steuerung als abgespielte Route; Kamera über die virtuelle Szene des Emulators mit eingespieltem QR-Bild | ja; Passkeys im Emulator [zu prüfen in Woche 17] |
| **Kunde in der iPhone-App (später)** | iOS-Simulator auf einem Mac, UI-Tests mit XCUITest; Standort über `simctl location`; Push über `simctl push` | ja; **der Simulator hat keine Kamera** (QR-Bild über einen Testzugang im Test-Build einspielen); Passkeys im Simulator [zu prüfen] |
| **Admin** | Admin-API und Admin-MCP direkt; die WPF-Oberfläche über UI Automation (FlaUI) auf einer Windows-VM; Passkey-Bestätigung über einen Test-Authenticator | ja; Windows Hello im Test durch Test-Passkey ersetzt |
| **Produkt** | Feed-Simulator eines Distributors mit Testartikeln, Preisänderungen, Fehlern | selbst bauen |
| **Paket** | Paketdienst-Simulator (Etikett, Sendungsnummer, Status); Etikettendrucker als virtueller Drucker, der PNG und PDF ablegt; das QR-Etikett wird aus dem Bild gelesen | selbst bauen |
| **Zahlung** | Stripe-Testmodus, Simulator-Plugin `pay-sim`, mPAY24-Testsystem, Klarna und PayPal im Stripe-Testmodus, **EBICS-Simulator** (nimmt pain.001 und pain.008 an, erzeugt camt.053/054 und Rücklastschriften) | Testsysteme der Anbieter ja; EBICS-Simulator selbst bauen |
| **Mail** | Mailpit als Postfach, Prüfung von Text, Links und PDF-Anhängen | ja |
| **Zeit** | Testuhr in Staging (Fristen, Mahnungen, Abos) | ja (Plan) |
| **Steuerberatung** | BuErf-Brücke im Prüfmodus | ja (Plan) |
| **FinanzOnline (UID)**, **E-Rechnung.gv.at**, **Peppol** | Stub bzw. Testumgebungen der Stellen | Stub selbst; Testumgebungen [zu prüfen] |
| **Ticketsystem** | Stub mit derselben Schnittstelle | selbst bauen |
| **Routenplaner** | eigener Testdatensatz (Burgenland) | ja |

## Der Gesamtablauf

Ein Lauf beginnt mit einer leeren, frisch aufgesetzten Staging-Umgebung und endet mit einem Bericht.

1. **Aufbau:** Staging aus dem zu prüfenden Stand bauen; Simulatoren starten; Testuhr auf einen festen Tag.
2. **Produkt:** Feed-Simulator liefert neue Artikel; Import, Kalkulation (Gestehungspreis mit Zoll, Transport, Paketsteuer), Veröffentlichung; Seiten in seda prüfen.
3. **Wareneingang:** virtueller Admin bucht den Eingang, Kontrolle mit einem Schaden, Entscheidung B-Ware.
4. **Kunden:** Phase 1 eingeladener Direktkunde im Browser, Phase 2 Firma mit zwei Benutzern, Phase 3 Laufkunde und Privatkunde. Zugang je Phase prüfen, mobile Browser vor nativen Apps.
5. **Kauf:** pro Phase jeden erlaubten Zahlungsweg und einen verbotenen Weg über UI und API prüfen. Rechnung über 1.000 € mit Kundenfreigabe und harte Online-Grenze ohne Ausnahme getrennt nach PH-01 bis PH-16 prüfen.
6. **Lieferung:** Paket packen, QR-Etikett drucken und lesen; Zustellfahrt mit abgespielter GPS-Route; Kunde bekommt den Alarm „15 Minuten“; Übergabe einmal mit Unterschrift am Zusteller-Handy, einmal durch Scan des Kunden, einmal Abstellen mit Foto; Paketversand über den Paketdienst-Simulator.
7. **Nachher:** Rücktritt über den Widerrufsbutton, Guthaben und Rücküberweisung; Defekt mit RMA; Mahnlauf mit Sperre; Abo-Verlängerung.
8. **Abschluss:** Monatsabschluss, BuErf-Paket, Prüfung durch die Brücke; Journal mit ppc-verify; öffentliches Siegel.
9. **Löschung:** ein Kunde löscht sein Konto; Journal bleibt prüfbar und ist nicht mehr zuordenbar.
10. **Bericht:** jedes Szenario mit ID, Ergebnis, Belegen (Screenshots, Request-IDs, Mail-IDs); Laufzeit.

## Regeln

| Regel | Inhalt |
|---|---|
| Freigabe | Kein Start, Monats-Release oder Umbau ohne einen vollständig erfolgreichen Gesamtlauf für genau diesen Stand; die Freigabe in der Admin-App verweist auf den Bericht. Fehlerbehebungen (K1/K2) brauchen ihn nur bei Hinweis auf andere Teile ([36](36-release-zyklus-rueckfall.md)). |
| Ausgesetzte Tests | Fehlt ein virtuelles System, wird der Test als **ausgesetzt** geführt: was fehlt, warum, seit wann, was stattdessen geprüft wurde, und bis wann es gelöst sein soll. Ausgesetzte Tests erscheinen in jedem Bericht oben. |
| Kein Abschalten | Ein fehlschlagender Test darf nicht abgeschaltet werden, um eine Freigabe zu bekommen. |
| Gleiche IDs | Der Gesamttest verwendet die Szenario-IDs aus [tests/szenarien.md](../tests/szenarien.md). |
| Dauer | Ziel: unter 2 Stunden für einen Lauf; die einzelnen Abläufe laufen parallel auf mehreren Emulatoren. |
| Daten | nur erfundene Testdaten; nie echte Kundendaten |

## Was dafür gebraucht wird

| Bedarf | Lösung |
|---|---|
| iPhone-Simulator | **Mac mini** (Kauf durch PPC, O-57 entschieden), im Rechenzentrum oder im Büro, nur für Build und Test; erreichbar vom Testleiter über SSH mit Schlüssel |
| Android-Emulator | Linux-VM mit verschachtelter Virtualisierung (KVM) im Proxmox-Cluster |
| WPF-Oberfläche | Windows-VM |
| Steuerung | ein Testleiter (`ppc-testlauf`, Rust) im Repository `ShopTest`, der Staging aufbaut, die Abläufe parallel startet und den Bericht schreibt |
| Auslöser | jeder Monats-Release- und Umbau-Kandidat, jede Nacht, Rückfalltest bei Major-Versionen ([36](36-release-zyklus-rueckfall.md)) |

## Zeitplan

| Woche | Inhalt |
|---|---|
| 1 | Repository `ShopTest`, Testleiter, Mailpit, Testuhr, Browser-Ablauf mit virtuellem Passkey |
| 2 bis 16 | jede Modulwoche ergänzt ihren Teil des Gesamtablaufs; Simulatoren (Feed, EBICS, Paketdienst, Ticketsystem) entstehen in der Woche des jeweiligen Moduls |
| 17 bis 21 | Android-Emulator und iOS-Simulator, GPS-Routen, virtuelle Kamera |

Damit läuft der Gesamttest ab Start 0 für alles, was es schon gibt, und wächst mit.

Co-Autor: OpenAI Codex
