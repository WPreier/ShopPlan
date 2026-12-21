# 41 Architektur, Sicherheit und Prüfung (Korrekturen 1.0.5)

## Entscheidung vom 20.12.2026 · Co-Autor OpenAI Codex

Administratoren verwalten Zugänge interaktiv an der Serverkonsole oder per SSH mit Terminal. Dafür ist der berechtigte Wechsel zum Dienstkonto erforderlich. Die Weboberfläche bleibt für die Kontenverwaltung schreibgeschützt. Nur die Bindung eines vorher genehmigten Passkeys per Einmalcode bleibt im Browser möglich. Die dritte Fehlanmeldung sperrt zehn Minuten. Die zehnte Sperre bleibt bis zur manuellen Freigabe bestehen und erzeugt eine Mail- und Ticketaufgabe. [Betriebsanleitung](https://github.com/WPreier/PPCShop/blob/main/docs/console.md). Ältere Webfreigaben für Konten und Passkeys sind historisch. Die übrigen Fachfreigaben bleiben getrennt zu behandeln.

Neu in 1.0.5 (Prüfung RV-006 bis RV-012, RV-018 bis RV-030). Wo frühere Kapitel etwas anderes sagen, gilt dieses Kapitel. Die betroffenen Stellen in den alten Kapiteln verweisen hierher.

## 1. Zielarchitektur: modularer Monolith mit isolierten Sicherheitsdiensten

Ein **Softwaremodul** ist nicht dasselbe wie ein **Netzwerkdienst**. Der Rust-Workspace darf 30 klar getrennte Module haben, ohne 30 Prozesse mit eigenen Ports zu betreiben. Ein eigener Prozess entsteht nur dort, wo er eine **Berechtigungsgrenze** bildet.

| Komponente | Rolle ab 1.0.5 |
|---|---|
| sedat | eigenständig: **einziger öffentlicher Eingang** (TLS, Routing, Limits, Sicherheitskopfzeilen), n:m (O-60) |
| seda | eigenständig: statische Seiten und Medien |
| M-Con | eigenständig: Mailversand |
| ppc-core | **zentraler modularer Geschäftskern** (Katalog, Preise, Bestellung, Konto, Lager, Lieferung, Abos, Rechnung) |
| ppc-ledger | Eigentümer des Journals über `journal.buchen()` (O-79); Siegel, WORM-Ablage, Merkle-Bäume |
| ppc-edge | **dünner Adapter** für Konto, Warenkorb, Kasse; keine eigenen Geschäftsregeln |
| ppc-sitegen, ppc-pubd | Hintergrundprozesse desselben Workspace (Worker), kein eigener Port |
| ppc-docgen | Bibliotheksmodul; Ausführung in einem isolierten Worker (Typst mit begrenzten Rechten) |
| ppc-payhook | kleiner isolierter Zahlungseingang |
| ppc-pay | gemeinsame Schnittstelle zu den Zahlungs-Plugins |
| ppc-mcp | eigenständige Berechtigungsgrenze |
| ppc-signer | eigene VM, unverändert |
| ppc-verify | unabhängig, eigenes Repository-Modul ohne Abhängigkeit von ppc-core |
| ppc-ki | unabhängig, intern, **optional** |
| ppc-probe | unabhängige Überwachung |

**Eingang (RV-010):** Die frühere Regel „jeder Dienst terminiert TLS selbst“ (Kap. 02, Grundsatz 2) gilt nicht mehr. Seit O-60 ist sedat der einzige Eingang. Dienste dahinter haben **keine aus dem Internet erreichbaren Ports**; sie hören nur im internen Netz und prüfen die HMAC-Signatur jeder Anfrage. `sedat-kern` ist **kein lokaler Klon**, sondern ein **versioniertes gemeinsames Rust-Crate** aus dem sedat-Repository (Git-Tag, SemVer, `cargo-deny`, Sicherheitsmeldungen über `cargo-audit`). Eine Sicherheitskorrektur kommt damit mit einem Versionssprung in alle Dienste.

**Redis (entschieden 7.12.2026, O-80):** Zum Start **ohne Redis**. PostgreSQL übernimmt Sitzungen, Warenkörbe, kurzlebige Tokens, ALTCHA-Nonces, Hintergrundaufträge und Sperren (Tabellen mit Ablaufzeit, Aufräumlauf jede Minute; Sitzungen als `UNLOGGED`-Tabelle). IP- und Routenlimits setzt sedat, Kontolimits setzt ppc-core gemäß O-86. Den Preis-Cache hält ppc-core im Speicher und leert ihn über `LISTEN/NOTIFY`. Redis oder Valkey kommen erst, wenn eine Messung einen Vorteil zeigt. Das spart einen Dienst mit eigener Konfiguration, Sicherung und Ausfallbehandlung.

## 2. QR-Codes: zwei Referenzarten (RV-006)

Ein nicht erratbarer Code ist **keine Anmeldung**. Ein fotografierter QR-Code darf nie Zugang zu Personendaten geben.

| Referenz | Wo | Gültigkeit | Ohne Anmeldung sichtbar | Mit Berechtigung |
|---|---|---|---|---|
| **Etikett-Referenz** (`/p/…` Paket, `/g/…` Gerät, `/n/…` Nachbestellung) | fest auf Paket, Gerät, Regal | dauerhaft, **zufällig (128 Bit), jederzeit widerrufbar**; neues Etikett bei Widerruf | **nur** Produktinformation (Modell, Handbuch, Sicherheitshinweise), PPC-Kontakt, Hinweis „anmelden für mehr“; **keine** Namen, Adressen, Gewichte, Inhalte, Seriennummern | Zusteller: Zustellung; Kunde: Akte, Rückgabe, Nachbestellung; nur das, was seine Rolle darf |
| **Übergabecode** | entsteht erst bei der Übergabe auf der Zustellseite | **einmalig, 10 Minuten**, an genau diese Zustellung gebunden | – | Empfänger bestätigt damit die Übernahme (Unterschrift oder Passkey) |

Name und Lieferadresse stehen weiter im **Klartext auf dem gedruckten Versandetikett** (das braucht der Zusteller ohne Handy), aber **nicht** hinter dem QR-Code. Pflichthinweise wie Lithium-Batterien stehen ebenfalls gedruckt auf dem Paket.

**Druckkontrolle:** Neben der Bildprüfung des erzeugten Etiketts scannt Wolfgang einmal pro Woche und nach jedem Rollen- oder Druckerwechsel ein **tatsächlich gedrucktes** Etikett mit einem Handy (Szenario ETI-05).

**Passkey ist keine Geräte-ID:** Passkeys können über Geräte synchronisiert werden (iCloud, Google). Die Zusteller-ID ist der Benutzer; das Gerät wird getrennt registriert (Gerätename, erste Anmeldung, Sperrbarkeit). Für Rollen, die echte Gerätebindung brauchen (Stufe 4 unten), gilt ein **nicht synchronisierbarer Hardware-Schlüssel**.

## 3. PQC: was wo wirklich geschützt ist (RV-007)

Die hybride TLS-Gruppe X25519MLKEM768 schützt den **Schlüsselaustausch**. Die **Authentifizierung** über Let's-Encrypt-Zertifikate bleibt klassisch (ECDSA/RSA). Das ist heute in Ordnung, weil ein späterer Quantenrechner eine vergangene Authentifizierung nicht mehr fälschen kann; die Vertraulichkeit aufgezeichneter Verbindungen ist durch ML-KEM geschützt.

| Schnittstelle | Schlüsselaustausch | Authentifizierung Server | Authentifizierung Client | Daten | Signatur |
|---|---|---|---|---|---|
| Browser → sedat | X25519MLKEM768, Rückfall X25519 (klassisch) | Let's Encrypt (klassisch) | Passkey (klassisch, ECDSA/EdDSA) | AES-256-GCM / ChaCha20 | – |
| sedat → Dienste | X25519MLKEM768 | Let's Encrypt (klassisch) | HMAC-SHA-256 je Anfrage | AES-256-GCM | – |
| Dienste → PostgreSQL | X25519MLKEM768 (OpenSSL 3.5), Rückfall X25519 bis Umstellung | Let's Encrypt (klassisch) | scram-sha-256 | AES-256-GCM | – |
| Admin-PC → Admin-API | hybrid bevorzugt, X25519 als Rückfall (Windows) | Let's Encrypt (klassisch) | Passkey bzw. Hardware-Schlüssel | AES-256-GCM | Transaktionsbestätigung (Stufe 4) |
| Stripe, ecosio, Banken | wie vom Partner angeboten (meist klassisch) | Partner-Zertifikat | API-Schlüssel, EBICS-Schlüssel | TLS des Partners | EBICS-Signatur (klassisch) |
| Siegel, Manifeste, Releases | – | – | – | – | **Ed25519 + ML-DSA-65, beide müssen gültig sein** |
| WORM, Sicherungen | – | – | – | AES-256 | Hash-Kette |

Eine Verbindung im **klassischen Rückfall** ist keine PQC-Verbindung; die Statusseite und die Messwerte zählen sie getrennt. Ein künftiges PQC-Zertifikat von Let's Encrypt ist **keine Abhängigkeit** des Projekts und hat keinen Termin im Plan.

## 4. Admin-Sicherheit in vier Stufen (RV-009, entschieden O-82)

Die Vorgabe „jede Änderung mit Passkey bestätigt“ ist ersetzt (entschieden 7.12.2026 von Wolfgang Preier, O-82):

| Stufe | Aktionen | Schutz |
|---|---|---|
| 1 | Lesen, Suche, Navigation | angemeldete Sitzung (Passkey), Leerlauf 30 min, ShopLab auf eigenem PC optional 120 min, insgesamt maximal 12 h |
| 2 | Stammdaten, Texte, Bilder, gewöhnliche Änderungen | Rollenrechte, jede Änderung im Audit-Protokoll und als ADMIN_AKTION im Journal |
| 3 | Preisfreigabe außerhalb der Schutzregel, Storno, Rechnung, Gutschrift, Erstattung bis 1.000 € | **erneute Passkey-Bestätigung** oder eine **Freigabesitzung** von höchstens 15 Minuten |
| 4 | Bankverbindung von PPC, Auszahlungskonten, Erstattung über 1.000 €, Schlüssel, neue Admin-Zugänge, Massenlöschung | **Transaktionsbestätigung:** Der Server legt den Vorgang unveränderbar fest (z. B. Empfänger, IBAN, Betrag, Währung, Auftragsnummer), erzeugt daraus die WebAuthn-Challenge und zeigt ihn auf einem **zweiten Gerät** (Handy-Browser) zur Kontrolle an; Bestätigung mit **Hardware-Schlüssel** (FIDO2, nicht synchronisierbar); **Ausführung nach 24 h Wartezeit** mit Mail an eine zweite Adresse; die Bestätigung gilt nur für genau diesen Vorgang |

Ein übernommener Admin-PC kann versuchen, einen anderen als den angezeigten Vorgang bestätigen zu lassen. Darum zeigt Stufe 4 den Vorgang auf einem zweiten Gerät, und die Wartezeit erlaubt den Abbruch. **Zeitlich beschränkte Admin-Rechte:** Stufe 3 und 4 sind nur nach ausdrücklichem Freischalten aktiv und fallen nach 15 Minuten zurück.

## 5. Restrisiken ehrlich bewerten (RV-012)

Ab 1.0.5 gilt für jede Maßnahme in Kap. 31 und 32:

| Spalte | Frage |
|---|---|
| verhindert | Welche konkrete Bedrohung wird verhindert? |
| erkennt | Welche Bedrohung wird nur erkennbar? |
| begrenzt | Welche Folgen werden begrenzt? |
| Prüfung | Wie wird die Wirksamkeit geprüft (Szenario-Nummer)? |
| nicht umkehrbar | Welcher Schaden bleibt trotzdem? |
| Status | geplant / umgesetzt / **getestet** |

**Eine Maßnahme senkt die Bewertung erst, wenn ihr Status „getestet“ ist.** Bis dahin gilt die Bewertung „ohne Bollwerk“. Die Werte „mit Bollwerk“ in Kap. 32 sind Zielwerte, keine Ist-Werte.

| Ereignis | Rest nach allen Maßnahmen | nicht umkehrbar |
|---|---|---|
| Hypervisor oder Proxmox-Cluster übernommen | E 1, **A 5** | Datenabfluss aller Kundendaten |
| Fehler in der Zahlungslogik | E 2, A 4 | Doppelte Auszahlungen bis zur Erkennung im Abgleich |
| Signaturschlüssel entwendet | E 1, A 4 | gefälschte Siegel bis zum Widerruf; Vertrauen |
| fehlerhafte Migration | E 2, A 4 | Ausfallzeit; Korrektur vorwärts nötig |
| Datenabfluss | E 2, **A 5** | **kann durch kein Backup rückgängig gemacht werden**; Meldepflicht Art 33 DSGVO binnen 72 h |
| Ausfall des Betreibers über mehrere Tage | E 3, A 3 | verpasste Fristen, wenn nichts vorbereitet ist |

## 6. Zusätzliche Sicherheitsmaßnahmen

| Maßnahme | Begründung | Priorität | Szenario |
|---|---|---|---|
| automatische Sperre weiterer Bestellungen bei Integritätsfehler (Schreibstopp, Kap. 40) | keine neuen fehlerhaften Vorgänge | sehr hoch | SIC-01 |
| täglicher unabhängiger Abgleich Bank ↔ Stripe ↔ Journal ↔ BMD-Export | findet unbemerkte Abweichungen | sehr hoch | SIC-02 |
| getrennte Freigabe für Änderungen an Auszahlungskonten (Stufe 4) | keine einfache Umleitung von Geld | sehr hoch | SIC-03 |
| Schlüsselwechsel- und Wiederherstellungstest jährlich | Siegel bleiben langfristig prüfbar | sehr hoch | SIC-04 |
| Sicherung außerhalb der RZ-Administrationsdomäne (D3) | keine gemeinsame Kompromittierung | sehr hoch | SIC-05 |
| Rückfallschutz für signierte Releases: der Updater nimmt eine ältere Version nur mit gesonderter, signierter Rückfallfreigabe an | alte, gültig signierte Version kann verwundbar sein | hoch | SIC-06 |
| ausgehende Verbindungen je Dienst nur zu einer Liste erlaubter Ziele | weniger Datenabfluss und SSRF | hoch | SIC-07 |
| strenge Prüfung aller Lieferantendaten (XML, CSV, PDF, Bilder, Feeds): Größe, Schema, Bild neu kodieren, PDF nicht ausführen | fremde Daten sind nicht vertrauenswürdig | hoch | SIC-08 |
| Berechtigung für **jede** Kundenressource (Beleg, Gerät, Bestellung), automatisch mit zwei Testkunden geprüft | kein Zugriff auf Fremdes | hoch | SIC-09 |
| zeitlich begrenzte Admin-Rechte (Abschnitt 4) | begrenzt übernommene Sitzungen | hoch | SIC-10 |
| **Notfallhandbuch** auf Papier und auf einem verschlüsselten Datenträger **außerhalb des RZ** | muss bei Totalausfall verfügbar sein | hoch | SIC-11 |
| **zweiter Notfallzugang** (Vertrauensperson, versiegelter Umschlag mit Hardware-Schlüssel und Anleitung, z. B. im Bankschließfach) | Abhängigkeit von einer Person | hoch | SIC-12 |

**Der Betreiber als Risiko:** Ist Wolfgang mehrere Tage nicht erreichbar, muss das System **nicht verkaufen**, aber sicher bleiben: Zahlungseingänge werden gespeichert; Rücktritte bekommen eine automatische Eingangsbestätigung, und die 14-Tage-Frist erscheint ab Tag 7 als Warnung an Wolfgang und ab Tag 10 an den Notfallzugang; eingehende Mails werden beantwortet („Eingang bestätigt, Antwort folgt“); Integrität wird weiter geprüft. Ein Schalter „Urlaub/Abwesenheit“ schließt die Kasse für neue Bestellungen mit Hinweis.

**Unveränderbare Sicherungen (Ergänzung zu Kap. 30):** `git clone --mirror` übernimmt auch Löschungen und umgeschriebene Referenzen. Deshalb zusätzlich **täglich inkrementelle, deduplizierte Sicherungen mit unveränderbaren Ständen** (z. B. restic oder Borg mit Nur-Anhängen-Modus, Objektsperre am Ziel), auch für Git-LFS-Dateien, Release-Artefakte, Build-Werkzeuge (Rust-Toolchain, Abhängigkeiten über `cargo vendor`) und Konfigurationen. Zu jeder der drei bereitgehaltenen Programmversionen werden **Konfiguration und Datenbankschema-Version** mit aufbewahrt.

## 7. Releases: Prüfung nach Art der Änderung (RV-024)

Ergänzt Kap. 36. Eine einzige Zeile kann gefährlicher sein als eine Major-Version. Die Mindestprüfung richtet sich nach dem **berührten Bereich**, nicht nach der Versionsnummer; auch ein Sofort-Fix (K1/K2) durchläuft sie:

| Berührter Bereich | Mindestprüfung vor Auslieferung |
|---|---|
| Text, CSS, Tippfehler | Build und Darstellungsprüfung |
| Suche | Einheiten- und Schnittstellentests |
| Preisberechnung, Rabatte | vollständige Kalkulations- und Regressionstests |
| Zahlung | Zahlungs- **und Erstattungsabläufe** gegen Simulator |
| Anmeldung, Rechte | Sicherheits- und Berechtigungstests |
| Journal | Integritäts-, Wiederanlauf- und **Rückfalltest** |
| Datenbankschema | Migration vor und zurück mit einer Kopie des echten Bestands |
| Kryptografie-Bibliothek | Kompatibilitäts- und Sicherheitstests, alte Siegel prüfen |

**Rückfalltest nach Risiko:** Er läuft bei jeder Änderung an Journal, Schema, Zahlung oder Kryptografie, zusätzlich bei jeder Major-Version und auf Wunsch. Die CI erkennt den Bereich an den geänderten Pfaden.

## 8. Drei Teststufen für externe Schnittstellen (RV-025)

Ein Simulator beweist die eigene Verarbeitung, nicht das Verhalten des echten Partners.

| Stufe | Was | Wann |
|---|---|---|
| T1 Simulation | `stripe-sim`, EBICS-Simulator, virtueller Passkey, M-Con-Simulator | bei jeder Änderung |
| T2 Partner-Testumgebung | Stripe-Testmodus, EBICS-Testzugang der Sparkasse, ecosio-Test, echte Browser (Chrome, Safari, Firefox, Edge) mit echten Passkeys | vor jedem Start und bei Änderung der Schnittstelle |
| T3 kontrollierte Abnahme | kleine echte Zahlung und Erstattung, echte Überweisung von 1 €, eine echte E-Rechnung an die Steuerberatung | vor jedem Start, danach jährlich |

## 9. Überwachung und Statusseite (RV-026)

| Farbe | Bedeutung |
|---|---|
| Grün | Funktion geprüft und verfügbar |
| Orange | eingeschränkter Betrieb |
| Rot | Funktion nicht verfügbar |
| **Grau** | Zustand unbekannt: Prüfung fehlt oder ist älter als ihr doppeltes Intervall |
| **Blau** | geplante Wartung (vorher angekündigt) |

Die Überwachung unterscheidet **fehlende Aktivität** von **fehlgeschlagener Verarbeitung**: Keine Journal-Quittung ohne neue Bestellung ist kein Fehler. Deshalb schreibt `ppc-probe` selbst regelmäßig eine Testbestellung im Probe-Mandanten und erwartet deren Quittung. Jede Probe hat ein **Zeitlimit** unter ihrem Intervall und einen **Überschneidungsschutz** (läuft die vorige noch, wird die neue übersprungen und als Grau gezählt).

## 10. Lokale KI: optional, nie Voraussetzung (RV-027)

| Aufgabe | Umsetzung |
|---|---|
| Preise, Steuern, Rabatte | deterministischer Rust-Code in ppc-core |
| Kompatibilität | strukturierte Produktmerkmale und feste Regeln; KI nur als Erklärung |
| Lieferzeit | Regelwerk und Routing |
| Rechnungen | festes Datenmodell (Kap. 40) und Typst |
| Standardmails | versionierte Vorlagen; KI-Text nur als Vorschlag |
| Suche | Volltext (`pg_trgm`) **und** KI; fällt die KI aus, bleibt die Volltextsuche |
| eingehende Bestellmails | KI als **Entwurfsersteller** |
| Angebote, Konfigurator | KI-Vorschlag, verbindliche Berechnung durch ppc-core |
| Datenblätter | KI mit Quellenangabe, Freigabe durch Wolfgang |
| Kundenberatung | KI mit begrenzten Werkzeugrechten |

**Strukturierte Prüfung:** Eine KI-Antwort, die zu einer Bestellung oder einem Angebot führt, besteht aus **verifizierten Artikel-IDs, Mengen und Regeln**, nicht aus freiem Text. ppc-core prüft Kompatibilität, Verfügbarkeit und Preis selbst; es reicht nicht, dass alle Zahlen aus der Datenbank stammen (zwei richtige Preise können vertauscht sein).

**RAG:** Nur veränderte Inhalte werden neu eingebettet (Inhalts-Hash je Produkt und Dokument). Preise, Bestände, Rabatte und Kundendaten stehen **nie** im Vektorspeicher; die KI fragt sie über MCP-Werkzeuge ab.

**Datenschutzmodell:** Lokal heißt nicht frei von Pflichten. Die KI verarbeitet Kundenmails und Anfragen (Personendaten). Daher: Verarbeitung nur auf dem eigenen Server, Protokolle 90 Tage (Kap. 39, Klasse C), keine Verwendung zum Training, Eintrag im Verarbeitungsverzeichnis (Kap. 22). **Prompt-Injection:** Eingehende Texte gelten als Daten; die KI hat nur Lese- und Entwurfsrechte; nichts wird ohne Prüfung durch ppc-core oder Wolfgang wirksam.

## 11. Rechtliche Nachprüfungen (RV-028)

Ein Eintrag im Rechtsregister beweist nicht, dass die Anforderung im Code umgesetzt ist. Je Thema gibt es deshalb einen Prüfpunkt V-25 bis V-38 (Kap. 17) mit Testfall:

| Thema | Prüfbedarf |
|---|---|
| DSGVO | pseudonyme Daten bleiben personenbezogen; Aufbewahrung nach Zweck (Kap. 39) |
| FAGG | Rückzahlung, Fristen, Dienstleistungen, digitale Inhalte, Rücksendekosten getrennt behandeln |
| Umsatzsteuer | die UID allein entscheidet nicht über Steuerfreiheit oder Unternehmereigenschaft (Prüfung über VIES, Plausibilität, Nachweis) |
| OSS | **10 Jahre** Aufbewahrung; Leistungsort; Schwelle 10.000 € für Fernverkäufe und elektronische Dienstleistungen gemeinsam |
| BaFG | Ausnahme für Kleinstunternehmen und Rolle bei erfassten Produkten getrennt beurteilen |
| CRA | **je Produkt**: Ist PPC Hersteller, Händler, Einführer oder nur Betreiber? Meldepflichten für aktiv ausgenutzte Schwachstellen getrennt; nicht pauschal auf interne Shop-Dienste anwenden |
| Data Act | Wechsel- und Portabilitätspflichten für Hosting-Dienste |
| DSA | Hosting getrennt vom eigenen Warenverkauf |
| NISG 2026 / NIS-2 | alle RZ- und IT-Dienstleistungen, nicht nur den Shop |
| Entsorgung | Rücknahmepflicht des Händlers und entgeltliche Abfallübernahme getrennt |
| GPS | Verhältnismäßigkeit, DSFA, Beschäftigtendatenschutz |
| Passwortsafe | Haftung, Aufbewahrung, Zugriff auf fremde Zugangsdaten, Vertrag |
| Newsletter, Bewertungen | Rechtsgrundlage auch für Bewertungsaufforderungen (§ 174 TKG 2021) |
| Gewährleistung | freiwillige Gutschriften (z. B. 10 % bei Defekt) von gesetzlichen Ansprüchen abgrenzen |
| Lizenzen | **nur eigene** Texte unter CC0; fremde Produktbilder, Herstellerunterlagen und AGB-Vorlagen behalten ihre Lizenz und werden gekennzeichnet |

Co-Autor: OpenAI Codex
