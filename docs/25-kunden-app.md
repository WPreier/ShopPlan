# 25 PPC-App für iPhone und Android (verschoben auf später)

**Vorgabe (7.12.2026): Alle Handy-Apps werden auf später verschoben.** Zum Start gibt es nur die Webseite. Die Zustellung läuft als einfache Webseite im Browser, ebenso alles hinter den QR-Codes ([09](09-lieferung.md)). Die Wochen 17 bis 20 der App entfallen aus dem Zeitplan; die App wird erst nach Start 5 und nur bei Bedarf gebaut ([17](17-umsetzungsplan.md)). Dieses Kapitel bleibt als **fertige Planung für später** stehen. Die Rolle Zusteller kommt nicht mehr in die App (O-53 aufgehoben). Die installierbare Web-App für Windows und Mac (O-51) bleibt, weil sie keine Handy-App ist.

Ursprüngliche Vorgabe (6.12.2026): Der Shop bekommt eine **native Kunden-App für iPhone und Android**.

## Inhalt des späteren App-Pakets (8.12.2026)

Zum App-Paket gehören laut Wolfgang Preier auch: die **signierte MCP-Bestellschnittstelle für Firmen** (O-31), das **mPAY24-Plugin**, falls dann noch Bedarf besteht (O-48), der reguläre Store-Eintrag (O-52) und der **Mac mini** für den iOS-Simulator (O-57).

## Zweck

Die App ist ein zweiter Zugang zum selben Shop. Sie nutzt dieselben Schnittstellen wie die Webseite (`konto.ppcshop.online`) und hat **keine eigene Geschäftslogik** und **keine lokalen Geschäftsdaten**. Preise, Steuern, Verfügbarkeit und Rechtstexte kommen immer vom Server.

| Bereich | Inhalt |
|---|---|
| Katalog | Suche, Filter, Produkt- und Paketseiten mit Bildern, 3D-Ansicht (AR Quick Look auf dem iPhone, Scene Viewer auf Android), Lieferprognose, Rabatt je Zahlart |
| Warenkorb und Kasse | wie im Web: Pflichtinformationen, „Zahlungspflichtig bestellen“, Zahlung über die Seiten von Stripe bzw. mPAY24 oder per Überweisung mit EPC-QR |
| Konto | Bestellungen, Belege (PDF), Verträge, Geräte mit Seriennummern, Tickets, Mandate, Einstellungen, Newsletter und Alarme |
| Geräte | Seriennummer oder Barcode mit der Kamera scannen: Gerät zuordnen, Zubehör und kompatible Teile finden, Ticket zu genau diesem Gerät anlegen |
| Benachrichtigungen | Push nur mit Einwilligung: Lieferstatus, Zustellung heute, Preis- und Verfügbarkeitsalarm, Zahlungserinnerung; jede Art einzeln abschaltbar |
| Übergabe | Der Empfänger kann den QR-Code der Zustellung auch mit der App öffnen und dort unterschreiben ([09](09-lieferung.md)) |
| Widerruf | „Vertrag widerrufen“ ist in der App genauso erreichbar wie im Web ([10](10-rueckgaben-guthaben.md)) |
| Anmeldung | **Passkey** (Face ID, Touch ID, Fingerabdruck); dieselben Passkeys wie im Web |

**Rolle Zusteller (0.5.3 bis 1.0.1, mit 1.0.2 entfallen):** ~~Dieselbe App enthält die Zustellfunktionen: Zusteller-ID mit Geräteschlüssel, Touren, Scan des Paket-Etiketts, Übergabe, Abstellen, Passwortsafe für den Zutritt, Zeiterfassung mit GPS und die Standortmeldung alle 5 Minuten während der Fahrt ([09](09-lieferung.md)). Welche Funktionen sichtbar sind, hängt von der Anmeldung ab. Für den Hintergrund-Standort braucht die App die Berechtigung „Standort immer“ bzw. auf Android einen Vordergrunddienst mit Hinweis; Apple und Google prüfen die Begründung bei der Einreichung.~~ Die Zustellung läuft jetzt im Browser ([09](09-lieferung.md)).

**Rolle Kunde, neu:** Paket-Etikett scannen und Empfang bestätigen, Paket zurückgeben, Live-Verfolgung mit Alarmen („15 Minuten bevor das Paket zu Hause ist“).

**Regulärer Store-Eintrag (O-52, 6.12.2026):** Die App wird ganz normal in beiden Stores angeboten. **Ohne Konto kann man nicht bestellen**, sonst funktioniert alles: Katalog, Suche, Paketseiten, Lieferprognose, Sendungsverfolgung mit Code, Widerruf, Kontakt. Bestellen, Kasse und Konto verlangen die Anmeldung mit Passkey.

Nicht in der App: Admin-Funktionen, Abschluss von Software-Abos und Hosting (siehe „Store-Regeln“).

## Technik

Die Vorgabe lautet „nativ“. Es gibt vier sinnvolle Wege:

| Variante | Oberfläche | Gemeinsamer Code | Bewertung |
|---|---|---|---|
| **A: SwiftUI und Jetpack Compose mit gemeinsamem Rust-Kern** | echt nativ je Plattform | Rust-Bibliothek (`ppc-app-kern`) für API-Client, Datenmodelle, Prüfungen und Kryptografie, eingebunden über UniFFI | passt zum Rust-Stack; zwei kleine Oberflächen; neue Sprachen Swift und Kotlin nur für die Oberfläche |
| B: SwiftUI und Jetpack Compose ohne gemeinsamen Kern | echt nativ | keiner | doppelter Aufwand bei jeder Änderung |
| C: Kotlin Multiplatform mit Compose Multiplatform | gemeinsam, auf iOS nicht ganz nativ | Kotlin | neue Hauptsprache neben Rust und C# |
| D: .NET MAUI | gemeinsam, native Steuerelemente | C# wie die Admin-App | eine Sprache weniger; Oberfläche auf iOS weniger „Apple-typisch“, Abhängigkeit von MAUI-Updates |

**Empfehlung: A.** Die Geschäftslogik bleibt auf dem Server, der Rust-Kern hält die zwei Oberflächen dünn, und beide Apps fühlen sich auf ihrer Plattform richtig an.

**Entschieden 6.12.2026 (O-50): SwiftUI und Jetpack Compose wie vorgeschlagen.** Beide Oberflächen hängen nur über API bzw. MCP am Shop und sind damit jederzeit austauschbar.

| Thema | Festlegung |
|---|---|
| Mindestversionen | iOS 17, Android 10 (API 29); Passkeys über AuthenticationServices bzw. Credential Manager |
| Verbindung | nur `konto.ppcshop.online` und `medien.ppcshop.online`, TLS 1.3; auf iOS mit X25519MLKEM768, sobald das System es anbietet (laut Apple handelt iOS 26 es für URLSession bereits aus); auf Android je nach TLS-Bibliothek [zu prüfen in Woche 17] |
| Verknüpfung mit der Domain | `apple-app-site-association` und `assetlinks.json` unter `konto.ppcshop.online/.well-known/` (für Passkeys und Links in Mails) |
| Lokale Daten | nur Sitzung im Schlüsselbund bzw. Keystore, Bild-Zwischenspeicher; keine Bestellungen, keine Belege dauerhaft auf dem Gerät |
| Ohne Netz | Hinweis „keine Verbindung“, kein Offline-Betrieb |
| Push | Apple Push Notification Service bzw. Firebase Cloud Messaging; Inhalt ohne Personendaten („Ihre Bestellung ist unterwegs“), Details erst nach Öffnen in der App |
| Tracking | keines; keine Analyse-SDKs, keine Werbe-ID |
| Bauen | Xcode Cloud bzw. eigener Mac für iOS, Gradle für Android; Rust-Kern für beide Ziele aus demselben Workspace |
| Quelltext | Open Source wie der übrige Shop |

## Store-Regeln

| Punkt | Bedeutung für PPC |
|---|---|
| Kosten | Apple Developer Program 99 US-$ pro Jahr; Google Play einmalig 25 US-$ |
| Konto als Firma | Apple verlangt für Firmenkonten eine D-U-N-S-Nummer; als Einzelunternehmen geht auch ein Konto auf den Namen, dann steht „Wolfgang Preier“ als Anbieter im Store. Google verlangt für neue private Konten vor der Veröffentlichung einen geschlossenen Test mit mindestens 12 Testern über 14 Tage; Firmenkonten nicht. Empfehlung: beide als Organisation anlegen (V-17). |
| Bezahlen | Physische Waren und Dienstleistungen außerhalb der App dürfen mit eigenen Zahlungswegen bezahlt werden (Apple-Richtlinie 3.1.3(e)); Stripe, mPAY24 und Überweisung sind erlaubt |
| Software-Abos und digitale Leistungen | Für digitale Inhalte, die in der App genutzt werden, verlangt Apple In-App-Kauf. PPC-Software und Hosting werden außerhalb der App genutzt. Um jedes Risiko bei der Prüfung zu vermeiden, zeigt die App Verträge nur an; abgeschlossen werden sie im Web (Prüfung der Regeln mit V-17). |
| Datenschutzangaben | „App Privacy“ bei Apple und „Data safety“ bei Google müssen zur Datenschutzerklärung passen ([22](22-datenschutz.md)) |
| Prüfung | jede Version durchläuft die Prüfung von Apple und Google; Zeit dafür im Plan |

## Recht und Sicherheit

1. Die App ist ein Fernabsatzweg wie die Webseite: alle Pflichtinformationen, Bestellbutton und Widerrufsbutton gelten gleich (FAGG, [24](24-rechtstexte.md)).
2. Impressum und Datenschutzerklärung sind in der App und im Store-Eintrag verlinkt.
3. **Cyber Resilience Act:** Die App ist ein Produkt mit digitalen Elementen. Meldepflicht für ausgenutzte Schwachstellen ab 11.9.2026, volle Pflichten ab 11.12.2027 ([14](14-sicherheit-pqc.md)).
4. Barrierefreiheit: wie im Web WCAG 2.2 AA als freiwilliges Ziel; Systemschriftgrößen, VoiceOver und TalkBack.
5. Jede Bestellung aus der App trägt im Journal den Kanal `app-ios` bzw. `app-android`.

## Windows und Mac: eigene App oder nur Webseite?

| Variante | Vorteile | Nachteile |
|---|---|---|
| **1: nur Webseite** | nichts zu installieren, Passkeys in allen aktuellen Browsern, keine Store-Prüfung, keine Code-Signatur | keine Benachrichtigungen außerhalb des Browsers |
| **2: Webseite als installierbare Web-App (PWA)** | Symbol im Startmenü bzw. Dock (Edge und Chrome unter Windows, Safari ab macOS 14), eigenes Fenster, Web-Push mit Einwilligung; gleicher Code wie die Webseite | ein kleines Web-Manifest und ein Service Worker ohne Offline-Daten |
| 3: native Apps (WinUI bzw. WPF, SwiftUI für macOS) | volle Systemintegration | zwei weitere Oberflächen, Code-Signatur und Notarisierung, eigener Update-Weg, CRA-Pflichten für zwei weitere Produkte |
| 4: plattformübergreifend (Tauri oder .NET MAUI) | ein Code für Windows und Mac | im Kern eine Webseite im Fenster, also kaum Mehrwert gegenüber Variante 2 |

**Empfehlung: Variante 2.** 90 % der Kunden sind Firmen, die am Arbeitsplatz im Browser bestellen; viele Firmen-PCs erlauben keine Installation fremder Programme. Die installierbare Web-App kostet wenige Tage und hält sich an „nur online, keine lokalen Daten“. Eine native Desktop-App lohnt sich erst, wenn Firmenkunden eine Anbindung an ihre Beschaffung brauchen (z. B. OCI-Punchout, siehe Review Abschnitt 11). **Entschieden 6.12.2026 (O-51): Windows und Mac bekommen die installierbare Web-App.**

## Aufwand und Zeitplan (später)

Ursprünglich geplant, jetzt **nach Start 5 und nur bei Bedarf** (rund 4 Wochen):

| Woche (alt) | Inhalt | Abnahme |
|---|---|---|
| 17 | `ppc-app-kern` (Rust, UniFFI), App-Endpunkte in ppc-edge (gleiche API, Push-Registrierung), Domain-Verknüpfung, Store-Konten | APP-01 |
| 18 | iPhone-App: Katalog, Konto, Passkey, Warenkorb, Kasse | APP-02 bis APP-05 |
| 19 | Android-App: gleicher Umfang | APP-02 bis APP-05 |
| 20 | Push, Scan von Seriennummern, QR-Übergabe, Barrierefreiheit, Store-Einreichung | APP-06 bis APP-09 |

Die installierbare Web-App für Windows und Mac entsteht in Woche 14.
