# 32 Selbstangriff und Sicherheitsbewertung nach Angreifer

**Auftrag (6.12.2026):** Einen Plan erstellen, um das eigene System anzugreifen. Eine Sicherheitsbewertung für den Fall, dass ein **Admin**, ein **Kunde**, ein **lokaler Fremder**, jemand mit **physischem Zugriff**, jemand **Externer**, jemand mit **Zugriff über VPN** und jemand mit einem **Bot-Netz und krimineller Energie** einzubrechen versucht: was dafür nötig ist und welche Bollwerke die schlimmsten Auswirkungen verhindern. **Abschalten und Neustart sind akzeptabel, ein tagelanger Ausfall oder Datenverlust nicht.**

## Ziele für den Ernstfall

| Ziel | Wert | Wie |
|---|---|---|
| **Definiertes Ausfallmodell** statt „kein Datenverlust“ (Korrektur 1.0.5, [40](40-ausfallmodell-integritaet.md)) | RPO 0 für bestätigte Transaktionen bei Verlust des Schreibknotens (synchrone Replikation); höchstens 1 Minute bei Verlust des ganzen RZ oder Angriff | Journal-Kopie im WORM-Speicher, laufende WAL-Archivierung in einen getrennten, nicht löschbaren Speicher, tägliches Siegel öffentlich |
| **Notbetrieb** | binnen **1 Stunde** | Schalter „Shop geschlossen“: sedat-web liefert eine statische Hinweisseite (Kontakt per Mail und Telefon), alle Dienste aus; die Statusseite läuft woanders weiter |
| **Wiederanlauf** | binnen **24 Stunden**, Ziel 8 Stunden | Neuaufbau aller VMs aus Skripten, signierten Binaries und Sicherungen; Prüfung mit ppc-verify; Übung vierteljährlich mit Stoppuhr |
| **Nur-Lese-Betrieb** | auf Knopfdruck | Katalog, Konto und Belege lesbar, keine Bestellungen, keine Zahlungen; für Fälle, in denen Schreibwege verdächtig sind |

Ziel ist, dass ein Angriff schlimmstenfalls eine Abschaltung mit Neustart bleibt. **Korrektur 1.0.5:** Das ist ein Ziel, keine Garantie. Ein **Datenabfluss** lässt sich durch kein Backup rückgängig machen, und die Werte „mit Bollwerk“ unten gelten erst, wenn die Maßnahme **getestet** ist ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 5).

## Bewertung nach Angreifer

Skala wie in [31](31-schnittstellentests-risiko.md): Eintritt (E) und Auswirkung (A) 1 bis 5, ohne und mit Bollwerken.

### 1. Admin (Innentäter oder übernommenes Admin-Konto)

| | |
|---|---|
| **Ziel** | Geld umleiten, Preise oder Belege fälschen, Spuren löschen, Daten abziehen |
| **Nötig** | Passkey des Admins (Windows Hello oder Sicherheitsschlüssel) und Zugang aus einem freigegebenen Netz, oder ein übernommener Admin-PC |
| **Ohne Bollwerk** | E 2, A 5 |
| **Bollwerke** | (1) **Admin-Stufen 1 bis 4** (entschieden O-82, [41](41-architektur-sicherheit-pruefung.md)): jede Änderung im Journal mit Person und Zeit, kritische Aktionen mit Transaktionsbestätigung über Hardware-Schlüssel und Wartezeit. (2) Journal und WORM sind für niemanden änderbar, auch nicht für den Admin; Löschung im WORM ist technisch ausgeschlossen (Compliance-Modus). (3) **Verzögerte kritische Aktionen:** Änderung der eigenen Bankverbindung, Erstattung über 1.000 €, Massenlöschung, neue Admin-Passkeys werden erst nach 24 Stunden wirksam und vorher an einen zweiten Kanal gemeldet (Mail an eine private Adresse und Push), abbrechbar. (4) Ein **eigener FIDO2-Sicherheitsschlüssel** für Admin-Aufgaben zusätzlich zu Windows Hello (empfohlen). (5) Der Signierdienst signiert nur über feste Zwecke; ein Admin kann keine Siegel für vergangene Tage erzeugen. (6) Täglicher Bericht „Admin-Aktionen“ per Mail. |
| **Mit Bollwerk** | E 1, A 3: Schaden begrenzt und immer nachweisbar |

### 2. Kunde

| | |
|---|---|
| **Ziel** | fremde Bestellungen sehen (IDOR), Preise oder Rabatte manipulieren, ohne Zahlung Ware bekommen, Guthaben erschleichen |
| **Nötig** | ein Kundenkonto, Browser-Werkzeuge |
| **Ohne Bollwerk** | E 4, A 3 |
| **Bollwerke** | Preis, Rabatt und Steuer werden **nur am Server** berechnet; jede Anfrage prüft, ob das Objekt dem Kunden gehört (automatischer Berechtigungstest für jeden Endpunkt mit zwei Testkunden); Bestellgrenze 1.000 € mit Freigabe; Versand erst nach bestätigter Zahlung oder Freigabe; Guthaben nur aus Journal-Ereignissen; Erstattung nur auf das hinterlegte Konto; Fuzzing aller Eingaben |
| **Mit Bollwerk** | E 2, A 1 |

### 3. Lokaler Fremder (in Reichweite des Büros in Pilgersdorf)

| | |
|---|---|
| **Ziel** | über WLAN, freie Netzwerkdose oder den Etikettendrucker ins Büronetz, von dort auf Admin-PC oder `admin` |
| **Nötig** | Nähe zum Gebäude, WLAN-Schlüssel oder freie Dose |
| **Ohne Bollwerk** | E 2, A 3 |
| **Bollwerke** | Büronetz in Segmente: Admin-PCs, Drucker und Geräte, Gäste getrennt; der DYMO-Drucker darf nur von den Admin-PCs angesprochen werden und hat keinen Internetzugang; WLAN mit WPA3; freie Dosen abgeschaltet. Ein Zugang zum Büronetz allein öffnet nichts: `admin` verlangt zusätzlich den Passkey, Kerndienste sind aus dem Büro nicht direkt erreichbar. |
| **Mit Bollwerk** | E 1, A 1 |

### 4. Physischer Zugriff auf Systeme

| | |
|---|---|
| **Ziel** | Festplatten, Admin-PC, Zusteller-Handy, persönlichen PC mit der lokalen Sicherung oder Sicherungsdatenträger stehlen bzw. auslesen; Gerät im Rechenzentrum manipulieren |
| **Nötig** | Einbruch oder unbeaufsichtigter Zugang |
| **Ohne Bollwerk** | E 1, A 5 |
| **Bollwerke** | Datenträger im Rechenzentrum verschlüsselt (Ceph mit Verschlüsselung im Ruhezustand bzw. LUKS); PCs mit BitLocker, TPM und PIN; Handy mit Gerätesperre, Geräteschlüssel in Secure Enclave bzw. StrongBox, Sperre aus der Admin-App; Schlüssel des Signierdienstes nur verschlüsselt, Entsperren beim Start über Clevis/Tang (O-32); externe Sicherungen verschlüsselt ([30](30-lokale-sicherung.md)); Diebstahl eines Geräts → Passkey und Geräteschlüssel in der Admin-App sperren |
| **Mit Bollwerk** | E 1, A 2 |

### 5. Externer (Angreifer aus dem Internet)

| | |
|---|---|
| **Ziel** | Lücke in Web, API, MCP, Webhooks; Lieferkette (bösartige Abhängigkeit, übernommenes GitHub-Konto); DNS- oder Domain-Übernahme; Phishing gegen Kunden |
| **Nötig** | Wissen, Zeit; Code ist öffentlich |
| **Ohne Bollwerk** | E 4, A 5 |
| **Bollwerke** | Nur sedat hängt im Internet ([28](28-eingang-sedat-cluster.md)); Kerndienste intern; Rust ohne `unsafe` im eigenen Code; Fuzzing; Limits; IP-Sperren; Signaturprüfung der Webhooks; anonymes MCP nur lesend und Warenkorb vorbereiten. **Lieferkette:** gesperrte Versionen, `cargo-deny`, `cargo-vet` für neue Abhängigkeiten, `cargo vendor` im Spiegel, reproduzierbare Builds, Releases nur über ppc-signer; ein übernommenes GitHub-Konto kann Code ändern, aber **keine** Produktion: Rollout nur mit lokal geprüftem Build und Passkey. **Domain:** Registrar-Sperre, DNSSEC, CAA, Zwei-Faktor beim Registrar. **Mail:** SPF, DKIM, DMARC mit `p=reject`. |
| **Mit Bollwerk** | E 2, A 3 |

### 6. Zugriff über VPN bzw. Fernwartung

Der Shop selbst verwendet **kein VPN**. Ein VPN bzw. Fernzugang kann es aber für die Verwaltung des Rechenzentrums geben (Proxmox, Management-Netz, Starlink-Rückfall). Wer dort hineinkommt, steht unter allen VMs.

**Neu 1.0.9 (O-30):** Auch die Administration des Shops ist von außen nur über das **VPN des Büros** ins Büronetz erreichbar. Wer das Büro-VPN übernimmt, steht damit im selben Netz wie die Admin-PCs. Deshalb gilt zusätzlich: VPN-Zugang nur mit eigenem Konto je Person und zweitem Faktor; VPN-Benutzer landen in einem eigenen Segment, das nur `admin.ppcshop.online` erreicht (nicht Drucker, Proxmox oder Management-Netz); Admin-Stufe 3 und 4 verlangen trotzdem Passkey bzw. Hardware-Schlüssel (O-82); jede VPN-Anmeldung erzeugt einen Eintrag im Audit-Log und eine Mitteilung an Wolfgang.

| | |
|---|---|
| **Ziel** | Hypervisor übernehmen, VMs kopieren, Sicherungen löschen |
| **Nötig** | Zugangsdaten zum Management-Zugang |
| **Ohne Bollwerk** | E 2, A 5 (schlimmster Fall überhaupt) |
| **Bollwerke** | (1) Management-Zugang nur mit Zwei-Faktor (Proxmox TOTP oder WebAuthn) und nur von festgelegten Geräten. (2) **Sicherungen, die der Hypervisor nicht löschen kann:** WORM mit Compliance-Modus und eine Sicherungskopie, die von außen **geholt** wird (Pull), mit eigenen Zugangsdaten. (3) Schlüssel des Signierdienstes zusätzlich offline. (4) Öffentliche Tagessiegel: eine Manipulation des Journals fällt spätestens am nächsten Tag auf. (5) Shop-VMs haben keinen Weg ins Management-Netz. |
| **Mit Bollwerk** | E 1, A 3: Abschaltung und Wiederaufbau, aber kein Datenverlust |

Die Umsetzung im Rechenzentrum ist Sache von PPC (E-12); der Plan nennt nur die Anforderungen.

### 7. Bot-Netz mit krimineller Energie

| | |
|---|---|
| **Ziel** | Überlastung (DDoS), Erpressung, Kartenprüfung über den Shop (Carding), Massenanmeldungen, Bestellbetrug, Ransomware |
| **Nötig** | gemietetes Bot-Netz, gestohlene Kartendaten |
| **Ohne Bollwerk** | E 4, A 4 |
| **Bollwerke** | **Überlast:** sedat-Limits und Sperren im Cluster; Filterung beim Netzbetreiber anfragen; bei Überlast über der Leitungskapazität **Abschalten akzeptiert**, die Statusseite und eine Hinweisseite laufen extern weiter. **Carding:** Kartenzahlungen nur über Stripe mit 3-D Secure, Grenze für Fehlversuche je Konto und je IP, Konto erst nach Double-Opt-in bestellfähig. **Konten:** Passkeys bevorzugt; wo ein Passwort genutzt wird, nur mit TOTP, Prüfung gegen eine lokale Liste bekannter geleakter Passwörter und Verzögerung nach Fehlversuchen; ALTCHA bei Registrierung; jedes neue Konto wird vor der ersten Bestellung bestätigt ([35](35-verkauf-firmenfunktionen.md)). **Bestellbetrug:** Bestellgrenze, Freigabe, Versand nach Freigabe des jeweiligen Zahlungswegs gemäß Kapitel 53, Rechnungskauf ohne Vorkasse. **Ransomware:** unveränderliche Sicherungen, Wiederanlauf-Übung. |
| **Mit Bollwerk** | E 3, A 2: kurzer Ausfall möglich, kein Datenverlust, kein Geldverlust |

## Gesamtbild

| Angreifer | Risiko ohne | Risiko mit Bollwerken | Schlimmster verbleibender Fall |
|---|---|---|---|
| Admin | 10 | 3 | nachweisbarer Einzelschaden, rückgängig über Gegenbuchung |
| Kunde | 12 | 2 | einzelne falsche Bestellung, wird storniert |
| Lokaler Fremder | 6 | 1 | – |
| Physischer Zugriff | 5 | 2 | Geräteverlust, Sperre und Ersatz |
| Externer | 20 | 6 | Abschaltung, Korrektur, Neustart |
| Über VPN / Fernwartung | 10 | 3 | Abschaltung, Wiederaufbau binnen 24 Stunden |
| Bot-Netz | 16 | 6 | Ausfall während des Angriffs |

## Plan für den Selbstangriff

| Wann | Was | Wo | Werkzeug |
|---|---|---|---|
| **jeder Gesamttest** (nachts, vor Monats-Release und Umbau) | automatische Angriffsreihe `ppc-angriff` im Repository ShopTest: Berechtigungsmatrix aller Endpunkte mit zwei Kunden, Preis- und Rabattmanipulation, Webhooks mit falscher Signatur und Wiederholung, MCP mit bösartigen Eingaben, Upload übergroßer Dateien, gefälschte QR-Codes, entzogene Berechtigung in der Zustellseite, Rate-Limit und Sperre, TLS-Prüfung (nur TLS 1.3, X25519MLKEM768 ausgehandelt), Header | Staging | eigener Code in Rust; `testssl.sh`, `nuclei`, `ffuf` |
| **jede Woche** | nicht zerstörende Prüfung der Produktion von außen: offene Ports, TLS, Header, Zertifikate, DNS, DMARC | Produktion | dieselben Werkzeuge, nur lesend |
| **jedes Quartal** | **Angriffstag**: je ein Angreifer aus dieser Liste wird von Hand durchgespielt (Reihenfolge rollierend), einschließlich physisch (Büro) und Management-Zugang; danach Wiederanlauf-Übung mit Stoppuhr | Staging, Büro, Rechenzentrum | Checkliste im Repository |
| **jedes Jahr** | Prüfung durch Dritte (Hinweise der Gemeinschaft über `SECURITY.md`, optional ein externer Test) | – | – |

Regeln: Angriffe auf die Produktion nur lesend und angekündigt; jeder Fund wird ein Ticket mit Schwere, Frist und Test, der ihn künftig erkennt; Ergebnisse (nach Behebung) erscheinen auf der Transparenzseite ([29](29-transparenz-cra.md)).

Szenarien: ANG-01 bis ANG-10 in [tests/szenarien.md](../tests/szenarien.md).

Co-Autor: OpenAI Codex
