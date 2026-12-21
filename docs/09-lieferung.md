# 09 Lieferung

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (A-15, A-16).

## Lieferarten

| Lieferart | Gebiet | Kosten | Nachweis |
|---|---|---|---|
| Zustellung durch PPC | Zustellgebiet (bis **2,5 Stunden** durchschnittliche Fahrzeit von der Kunden-PLZ nach Pilgersdorf), **ab 100 € netto Warenwert**; auch EU-Firmen im Ausland nach Freigabe | Laufkundschaft laut **Zustellstaffel** (unten); **Kunden mit Abnahmevertrag 0 €** ohne Mindestwert | Unterschrift des Empfängers (QR-Code oder Gerät des Zustellers) oder Abstellen mit Foto |
| Nahbereich auf Anfrage | höchstens 30 km oder 30 Minuten Fahrzeit, auch unter 100 €; nur auf Anfrage des Kunden in der Kasse („Persönliche Zustellung anfragen“) und nach Bestätigung durch den Admin | 0 €, nicht verrechnet | wie oben; keine Zeiterfassung, kein Leistungsnachweis |
| Abholung in Pilgersdorf | alle (außer EU-Firmen) | 0 € | Unterschrift des Abholers |
| Paket Österreich | außerhalb des Zustellgebiets **und ausnahmslos jede Bestellung unter 100 € netto** (außer Nahbereich auf Anfrage) | 25 € + 10 € je kg und Paket | Etikett, Sendungsnummer, Zustellnachweis des Paketdienstes |

Keine Pakete ins EU-Ausland. Als Versender betrifft die Paketsteuer PPC nicht (Schwelle 100 Mio. €); fällt sie beim Einkauf an, ist sie Teil des Gestehungspreises ([07](07-import-preis.md)).

## Zustellstaffel (Vorgabe 7.12.2026)

Gilt für **Laufkundschaft**, also alle Kunden **ohne Abnahmevertrag** (Entscheidung 7.12.2026, O-72).

**Kunden mit Abnahmevertrag** (fixe Kunden, die PPC seit Jahren betreut): **keine Zustellkosten**, gleich welcher Aufwand und welche Fahrzeit, auch unter 100 € und auch für Drucker, PCs, Laptops und Server. In der Admin-App ist das die Zustellregel „Abnahmevertrag: frei“ je Kunde, mit Vertragsnummer und Gültigkeit; sie geht der Staffel immer vor. Der Aufwand wird intern trotzdem erfasst (Fahrzeit, Tour), aber nicht verrechnet. Weitere eigene Regeln (z. B. Pauschale) bleiben möglich.

| Warenwert netto je Lieferung | kostenlose Zustellung bis Fahrzeit | darüber |
|---|---|---|
| unter 100 € | – | **Paket** (25 € + 10 €/kg), Ausnahme Nahbereich auf Anfrage |
| ab 100 € | **30 Minuten** | 50 € je Stunde Fahrzeit über der Grenze |
| ab 200 € | **60 Minuten** | 50 € je Stunde Fahrzeit über der Grenze |
| ab 500 € | **2,5 Stunden** (frei Haus im ganzen Zustellgebiet) | – |
| über 2,5 Stunden Fahrzeit | – | Paket bzw. Angebot (Geräte mit Einrichtung, O-68) |

**Fahrzeit:** durchschnittliche Fahrzeit **von der PLZ des Kunden nach Pilgersdorf**, einfache Strecke, **ohne Stau und Tageszeit**. Sie wird je PLZ einmal mit dem Routendienst Valhalla (OSM-Daten, ohne Verkehrsdaten) vom Mittelpunkt des PLZ-Gebiets berechnet und als **feste PLZ-Tabelle** gespeichert; neu berechnet nur bei einer OSM-Aktualisierung, Änderungen werden betroffenen Kunden mitgeteilt. Die Fahrzeit wird auf volle 5 Minuten gerundet.

**Aufpreis über der Grenze** (bestätigt 7.12.2026, O-72): 50 € netto je Stunde für die einfache Fahrzeit über der Freigrenze, abgerechnet je angefangene Viertelstunde (12,50 €). Für Laufkundschaft gilt das auch für Drucker, PCs, Laptops und Server. Beispiel: 250 € Warenwert, PLZ mit 90 Minuten Fahrzeit → 30 Minuten über der Grenze → 25 € netto.

**Information des Kunden:**
1. **Kundenkonto → „Meine Zustellregel“**: je Lieferadresse PLZ, Fahrzeit, die geltende Staffel bzw. „Abnahmevertrag: keine Zustellkosten“, und was eine Bestellung ab 100, 200 und 500 € kostet. Die Seite ist immer aktuell und wird bei jeder Änderung neu erzeugt (ZUSTELLREGEL_GEAENDERT, Mail an den Kunden).
2. **Warenkorb und Kasse**: konkrete Zustellkosten für die gewählte Adresse und der Hinweis „noch 37 € bis zur kostenlosen Zustellung“.
3. **Produktseite**: kurzer Hinweis mit Verweis auf die Staffel; angemeldet mit dem Wert für die eigene Adresse.
4. **Rechtstext R-07** (Versand und Lieferung) enthält die Staffel und die Berechnung der Fahrzeit.

## Zustellseite im Browser

**Vorgabe (7.12.2026):** Alle Handy-Apps werden auf später verschoben ([25](25-kunden-app.md)). Die Zustellung bekommt **keine App**, sondern eine **einfache Webseite im Browser** (`konto.ppcshop.at/zustellung`), ebenso die Seiten hinter dem QR-Code. Die Entscheidung O-53 (native App mit Rolle Zusteller) ist damit aufgehoben.

Was ein Browser kann und was nicht, bestimmt den Umfang:

| Funktion | Umsetzung im Browser | Unterschied zur früher geplanten App |
|---|---|---|
| Anmeldung | **Passkey** am Handy (Face ID, Fingerabdruck); Passkey identifiziert den Zusteller, **nicht das Gerät** (Gerät wird getrennt registriert, Korrektur 1.0.5); nur freigegebene Zusteller; jedes Handy in der Admin-App einzeln sperrbar | gleich |
| **Zusteller-ID** | jede Person hat eine Zusteller-ID; jede Zustellaktion wird mit der Passkey-Bestätigung (WebAuthn-Signatur über die Daten der Aktion) verbunden | statt eigenem Geräteschlüssel dient der **Passkey** als Gerätebindung; keine eigene PKI |
| **Passwortsafe für Zutritt** | Zugangsdaten liegen verschlüsselt auf dem Server. Entschlüsselt wird im Browser mit einem Schlüssel, der aus dem **Passkey abgeleitet** wird (WebAuthn-Erweiterung PRF; Safari ab iOS 18, Chrome ab Android 14 mit Google-Passwortmanager, zu prüfen in Woche 17). Angezeigt wird nur, was zum aktuellen Auftrag gehört; jeder Abruf protokolliert; nach dem Schließen nichts gespeichert. Ohne PRF-Unterstützung: Freigabe über den Server nach Passkey-Bestätigung, nur für den laufenden Auftrag. | gleich sicher mit PRF, sonst etwas schwächer (Server sieht den Klartext kurz) |
| **Zeiterfassung mit GPS** | Start und Stopp auf der Seite; Standort bei jedem Schritt (Start, Ankunft, Übergabe, Stopp) und, **solange die Seite offen ist**, laufend | kein Standort bei gesperrtem Handy |
| **Standort während der Fahrt** | alle 5 Minuten, **solange die Zustellseite geöffnet ist** (Bildschirm bleibt mit der Wake-Lock-Funktion an, Handy in der Halterung). Ist die Seite zu, zeigt die Live-Verfolgung den letzten bekannten Punkt und die Schätzung aus der Tourenreihenfolge. | Hintergrund-Standort entfällt |
| Tourenliste | aus der Zustell-API; Navigation per Link zur Karten-App | gleich |
| Scannen | QR-Etiketten und Seriennummern mit der Kamera im Browser (Barcode-Erkennung als WebAssembly aus Rust) | gleich |
| Foto | Kamera, verkleinert, sofort hochgeladen, nicht gespeichert | gleich |
| Rücknahme, Altgeräte, Altbatterien, Datenlöschung | eigene Abläufe mit Zustandsfotos und Entscheidung | gleich |
| Lieferschein-PDF | ppc-docgen nach Bestätigung, Versand per M-Con | gleich |
| ohne Netz | Hinweis „keine Verbindung“; keine Geschäftsdaten im Gerät | gleich |

Abweichende Seriennummern blockieren die Übergabe.

**Arbeitsrecht und Datenschutz (8.12.2026: PPC hat bereits Mitarbeiter, O-54):** Bevor Mitarbeiter die Zustellseite mit Standort nutzen, brauchen GPS-Erfassung und Zeiterfassung eine Betriebsvereinbarung bzw. ohne Betriebsrat die Zustimmung jedes Mitarbeiters (§ 96 und § 96a ArbVG, § 10 AVRAG) und eine Information nach Art 13 DSGVO ([22](22-datenschutz.md), O-54).

## Übergabe und Unterschrift

### Das Paket-Etikett

Jedes Paket bekommt beim Packen **ein festes QR-Etikett** (siehe „Etiketten“ unten). Der QR-Code enthält nur die Adresse der Paketseite mit einer nicht erratbaren Paket-ID, z. B. `konto.ppcshop.at/p/7Q4M-K2XD-9RTA`.

| Wer scannt | Was er sieht und tun kann |
|---|---|
| jemand ohne Berechtigung (normale Kamera) | **Korrektur 1.0.5:** nur PPC-Kontakt und Hinweis „anmelden für mehr“, **keine Kundendaten** (kein Name, keine Adresse, kein Gewicht, kein Inhalt). Name, Adresse und Pflichthinweise stehen gedruckt auf dem Versandetikett. Die Paket-ID ist zufällig, widerrufbar, und für die Übergabe gibt es zusätzlich einen einmaligen Übergabecode ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 2). |
| **Zusteller**, im Browser mit Passkey angemeldet (Zusteller-ID) | die Zustellung dieses Pakets: Übergabe, Abstellen, Rücknahme |
| **Empfänger**, im Browser angemeldet (Paket gehört zu seinem Konto) | Empfang bestätigen, später zurückgeben |

Der Code hat also nur zusammen mit dem Passkey des Zustellers bzw. mit dem Konto des Empfängers eine Bedeutung. Gescannt wird mit der normalen Handy-Kamera; es öffnet sich immer eine Webseite, keine App.

### Variante A: Übergabe mit dem QR-Code (Standard)

1. Der Zusteller scannt den QR-Code am Paket (Kamera oder Scan auf der Zustellseite).
2. Auf seinem Handy öffnet sich die **Signierseite** mit Lieferadresse, Positionen und Seriennummern. Der Empfänger unterschreibt dort mit Name in Druckbuchstaben und Unterschrift.
3. **Oder:** Der Empfänger scannt **selbst** denselben QR-Code mit seinem Handy, meldet sich im Browser an und bestätigt den Empfang mit seinem Passkey. Ein Zusteller-Handy ist dafür nicht nötig.
4. ppc-core speichert Unterschrift bzw. Passkey-Bestätigung, Name, Zeitpunkt, Standort, Zusteller-ID und den Hash der angezeigten Daten; UEBERGABE. Der Lieferschein (PDF) geht an Kunde und Zusteller.

Derselbe Ablauf gilt für **Pakete über einen Paketdienst** (der Empfänger bestätigt beim Auspacken im Browser), für die **Abholung durch den Kunden** in Pilgersdorf (ABHOLUNG_DURCH_KUNDE) und für **Rückgaben** (der Kunde scannt das Etikett am zurückgehenden Paket).

**Erneuter Scan nach der Zustellung:** Die Seite meldet „Dieses Paket wurde bereits zugestellt.“ und bietet an:
- **Zustellung stornieren** (nur Zusteller bzw. PPC, z. B. bei Verwechslung; mit Begründung; ZUSTELLUNG_STORNIERT, Original bleibt im Journal sichtbar)
- **Zurückgeben** (Empfänger; startet Rückgabe bzw. Rücktritt, [10](10-rueckgaben-guthaben.md); PAKET_ZURUECKGEGEBEN)

### Varianten B und C (unverändert)

**Variante B: Unterschrift am Gerät des Zustellers** ohne QR-Scan, z. B. wenn das Etikett fehlt; gleiche Signierseite, gleicher Nachweis.

**Variante C: Abstellen.** Nur mit **Abstellgenehmigung** des Kunden (EINWILLIGUNG_ERTEILT). Foto der abgestellten Ware, Bestätigung mit dem Passkey des Zustellers; ABGESTELLT. Der Kunde bekommt sofort eine Mail mit Foto.

### Ohne lesbaren Code

Ist kein Etikett am Paket, ist es nicht verfügbar oder nicht lesbar, kann das Paket im **Kundenkonto im Browser** zugestellt (Empfang bestätigt), storniert oder zurückgegeben werden. Dort erscheint auch **derselbe QR-Code** zum Herunterladen, Speichern oder Drucken.

**Nachweis innergemeinschaftliche Lieferung:** Bei EU-Firmen nur mit Unterschrift oder Passkey-Bestätigung des Empfängers (A oder B), nicht mit Abstellen. Der Lieferschein enthält Lieferadresse im anderen Mitgliedstaat, UID des Empfängers und Unterschrift.

## Live-Verfolgung und Alarme

| Punkt | Umsetzung |
|---|---|
| Standort | während der Zustellfahrt alle 5 Minuten von der geöffneten Zustellseite; gilt als Standort aller Pakete der Tour; ist die Seite zu, letzter Punkt und Schätzung |
| Anzeige | Karte im Konto im Browser, nur für den Empfänger des jeweiligen Pakets und nur während der Fahrt |
| geschätzte Ankunft | aus Standort, Reihenfolge der Tour und Fahrzeit; Fahrzeiten aus dem eigenen Routendienst **Valhalla** mit lokal gehosteten OSM-Daten für Mitteleuropa, angebunden über die austauschbare Schnittstelle `RoutePlanner` (O-55 entschieden, [28](28-eingang-sedat-cluster.md)) |
| **Alarme** | der Kunde setzt sie im Konto, z. B. „**15 Minuten bevor das Paket bei mir zu Hause ist**“ oder „**30 Minuten bevor es bei xyz ist**“ (eigener Ort, z. B. Büro); Benachrichtigung per Mail oder Web-Push (mit Einwilligung) |
| Schutz des Zustellers | kein Standort vor Fahrtbeginn und nach der letzten Zustellung; Kunden sehen den Standort erst, wenn ihr Paket auf der Tour ist |
| Aufbewahrung | Standortpunkte 30 Tage, danach nur Zeitpunkt der Übergabe |

## Tourenplanung

ppc-core bildet aus offenen Lieferungen Touren je Tag, nach PLZ-Gebiet und Zeitfenster. Die Admin-App zeigt sie zur Freigabe. Am Morgen erhält jeder Kunde eine Mail mit dem Zeitfenster.

## Paket Österreich

1. **Gewicht** inklusive Verpackung je Packstück, **exakt** mit der eigenen Waage gewogen (O-02 entschieden).
2. **Etikett und Sendungsnummer** über die Schnittstelle des Paketdienstes (O-15, ab 2027). **Bis dahin (Vorschlag O-87):** Etikett im Geschäftskundenportal des Paketdienstes erstellen, Sendungsnummer in der Admin-App erfassen (Prüfung des Formats je Paketdienst); der Sendungsstatus wird bis zur Schnittstelle über den Link des Paketdienstes angezeigt.
3. **PAKET_VERSANDT** ins Journal mit Packstück-ID, Inhalt mit Seriennummern, Verpackungsmaterialien und Gewicht, Paketdienst und Sendungsnummer.
4. **Versandverpackungen** werden lizenziert (O-04).
5. **Sendungsstatus** wird regelmäßig abgefragt und im Konto angezeigt.

## Lieferstörungen

| Fall | Ablauf |
|---|---|
| Distributor liefert später | neue Prognose, Mail an Kunden mit neuem Termin; bei mehr als 14 Tagen Verzug Angebot zum kostenlosen Storno |
| Distributor kann nicht liefern | andere Quelle suchen (Preis gleich, Marge sinkt); sonst Storno durch PPC mit sofortiger Erstattung, Mail an Kunden |
| Teillieferung | nur mit Zustimmung des Kunden bzw. laut AGB bei Firmen; Teilrechnung nur bei Firmen |
| Rückstand | Position bleibt offen, Zeitleiste im Konto zeigt den Stand |
| Ware beschädigt angekommen | Wareneingang lehnt ab, Reklamation beim Lieferanten ([10](10-rueckgaben-guthaben.md)), neue Prognose |

## Etiketten

**Vorgabe (6.12.2026):** Es gibt **nur eine Art von Etikett**: einen **QR-Code** mit dem **Pinguin-Logo in der Mitte**, wieder ablösbar und gut haftend.

| Verwendung | Der QR-Code führt zu |
|---|---|
| Einheit (beim Wareneingang auf Gerät oder Verpackung) | der **Artikelseite** dieser Einheit (`www.ppcshop.at/a/…` mit Einheiten-ID); der Besitzer sieht angemeldet zusätzlich Seriennummer, Gewährleistung, Tickets |
| Paket (beim Packen) | der **Paketseite** (siehe oben) |

| Eigenschaft | Festlegung |
|---|---|
| Drucker | **DYMO® LabelWriter™ 5XL** (Entscheidung 6.12.2026, O-34), 300 dpi, Etiketten bis 104 mm Breite, **direkt am LAN** (Ethernet) beim **Lagereingang**, derzeit an der Geschäftsadresse in Pilgersdorf |
| Etiketten | nur **Original-DYMO-LabelWriter-Etiketten** (der 5XL erkennt Größe und Typ über die automatische Etikettenerkennung und druckt nur damit) |
| Einheiten-Etikett | **DYMO 11354** (57 × 32 mm, **wiederablösbar**): QR-Code 28 × 28 mm mit Pinguin-Logo links, rechts ID in Klarschrift und Kurzname des Artikels |
| Paket-Etikett | gleiches Etikett 11354 (ein Etikettentyp im Drucker, kein Rollenwechsel); größere ablösbare Originaletiketten werden mit den Mustern geprüft |
| Versandetikett des Paketdienstes | auf demselben Drucker: DYMO-Versandetikett 104 × 159 mm (4 × 6 Zoll), PDF aus der Schnittstelle des Paketdienstes; dafür Rolle wechseln oder einen zweiten 5XL vorsehen (Entscheidung nach Paketmenge) |
| Code | QR-Code mit Fehlerkorrektur H (30 %), damit das Logo in der Mitte (höchstens 20 % der Fläche) die Lesbarkeit nicht stört |
| Treiber und Software | **Windows-Treiber von DYMO** auf den Admin-PCs, Drucker als Netzwerkdrucker (TCP/IP) mit fester Adresse eingerichtet; die **Admin-App** (WPF) zeichnet das Etikett selbst in 300 dpi (QR, Logo, Text) und druckt über die normale Windows-Druckschnittstelle (`System.Printing`) mit dem Papierformat des eingelegten Etiketts; **DYMO Connect** wird nur für Firmware-Updates und Wartung gebraucht. Kein Linux-Treiber nötig, weil nur die Admin-App druckt. |
| Prüfung | nach dem Druck liest die Admin-App den Inhalt des Etiketts aus dem eigenen Druckbild zurück (gleicher QR-Inhalt); Druckerstatus (offline, Etiketten leer) erscheint in der Admin-App |
| Netz | Drucker im eigenen Netzsegment der Geräte, nur von den Admin-PCs erreichbar, ohne Internetzugang ([32](32-selbstangriff-sicherheit.md)); Firmware-Stand im Betriebshandbuch |
| Material testen | Haftung und Ablösbarkeit von 11354 auf Kartonage, Folie und Gerätegehäusen in Woche 10 prüfen |

**Grenze:** Paketdienste verlangen ihr **eigenes Versandetikett** mit ihrem Barcode. Bei Paketversand klebt deshalb zusätzlich das Etikett des Paketdienstes am Paket. Das PPC-Etikett bleibt daneben. Vorgeschriebene Gefahrgut-Kennzeichen (z. B. Lithium-Batterie-Zeichen) müssen beim Paketversand ebenfalls als eigenes Zeichen sichtbar sein; sie lassen sich nicht nur über den QR-Code abbilden (O-56).

## Rechtlich offen

| Punkt | Klärung |
|---|---|
| Werkverkehr bei eigener Zustellung ins Ausland (GütbefG) | WKO (O-08) |
| PPWR-Pflichten bei eigener Zustellung an EU-Firmen | WKO (O-03) |

<!-- Co-author: OpenAI Codex -->
