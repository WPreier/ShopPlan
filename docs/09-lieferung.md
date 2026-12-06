# 09 Lieferung

## Lieferarten

| Lieferart | Gebiet | Kosten | Nachweis |
|---|---|---|---|
| Zustellung durch PPC | Zustellgebiet (rund 200 Straßenkilometer oder 2,5 Stunden Fahrzeit um Pilgersdorf), **ab 100 € netto Warenwert**; auch EU-Firmen im Ausland nach Freigabe | 0 € | Unterschrift des Empfängers (QR-Code oder Gerät des Zustellers) oder Abstellen mit Foto |
| Nahbereich auf Anfrage | höchstens 30 km oder 30 Minuten Fahrzeit, auch unter 100 €; nur auf Anfrage des Kunden in der Kasse („Persönliche Zustellung anfragen“) und nach Bestätigung durch den Admin | 0 €, nicht verrechnet | wie oben; keine Zeiterfassung, kein Leistungsnachweis |
| Abholung in Pilgersdorf | alle (außer EU-Firmen) | 0 € | Unterschrift des Abholers |
| Paket Österreich | außerhalb des Zustellgebiets **und ausnahmslos jede Bestellung unter 100 € netto** (außer Nahbereich auf Anfrage) | 25 € + 10 € je kg und Paket | Etikett, Sendungsnummer, Zustellnachweis des Paketdienstes |

Keine Pakete ins EU-Ausland. Als Versender betrifft die Paketsteuer PPC nicht (Schwelle 100 Mio. €); fällt sie beim Einkauf an, ist sie Teil des Gestehungspreises ([07](07-import-preis.md)).

## Zustell-App

**Vorgabe (6.12.2026):** Die Zustellung bekommt zusätzlich eine eindeutige Zusteller-ID, Zugriff auf einen gesicherten Passwortsafe für die Zutrittskontrolle, eine Zeiterfassung mit GPS und die Standortmeldung alle 5 Minuten während der Zustellfahrt. Alles so weit wie möglich online.

**Folge für die Technik:** Eine Web-App (PWA) darf auf iPhone und Android den Standort nur abfragen, solange sie im Vordergrund offen ist; eine Meldung alle 5 Minuten bei gesperrtem Handy ist damit nicht möglich. Auch den Schlüsselbund des Handys erreicht eine Web-App nicht. Deshalb werden die Zustellfunktionen eine **Rolle „Zusteller“ in der nativen PPC-App** ([25](25-kunden-app.md)). Es ist dieselbe App, die Kunden nutzen; sie zeigt je nach Anmeldung die Funktionen für Kunde, Zusteller oder beide. Die bisherige Zustell-PWA bleibt als **Notweg im Browser** (alles außer Hintergrund-Standort und Passwortsafe). **Entschieden am 6.12.2026** (O-53).

| Funktion | Umsetzung |
|---|---|
| Anmeldung | Passkey auf dem Gerät; nur freigegebene Zusteller; jedes Gerät in der Admin-App einzeln sperrbar |
| **Zusteller-ID** | jede Person hat eine eindeutige Zusteller-ID; das Handy erzeugt bei der Freischaltung einen **Geräteschlüssel** im sicheren Speicher (Secure Enclave bzw. StrongBox). Jede Zustellaktion ist mit Zusteller-ID und Geräteschlüssel signiert. Das ist keine eigene PKI: PPC speichert nur den öffentlichen Schlüssel je Gerät, wie bei einem Passkey. |
| **Passwortsafe für Zutritt** | Zugangsdaten zu Kundenstandorten (Türcodes, Schlüsselsafe, Alarmanlage, WLAN) liegen verschlüsselt auf dem Server. Der Schlüssel zum Entschlüsseln liegt nur im sicheren Speicher des freigegebenen Handys und wird mit Face ID bzw. Fingerabdruck freigegeben. Angezeigt wird nur, was zum aktuellen Auftrag gehört, und nur während des Einsatzes. Jeder Abruf wird protokolliert (wer, wann, welcher Eintrag). Auf dem Handy bleibt nach dem Schließen nichts lesbar gespeichert. |
| **Zeiterfassung mit GPS** | Start und Stopp in der App; während der Nutzung wird der Standort mitgeschrieben. Zu jedem Abschnitt lassen sich **Kunde, Tätigkeit und Ort** hinzufügen. Daraus entstehen Arbeitszeitaufzeichnung und Leistungsnachweis für Dienstleistungen nach Aufwand (z. B. „PC nach Aufwand“, Einrichtung vor Ort); in der Admin-App direkt als Rechnungsposition übernehmbar. |
| **Standort der Pakete** | während einer Zustellfahrt meldet die App **alle 5 Minuten** den Standort. Er gilt für alle Pakete der Tour ([Live-Verfolgung](#live-verfolgung-und-alarme)). Außerhalb einer Fahrt oder Zeiterfassung wird kein Standort erfasst. |
| Tourenliste | aus der Zustell-API; Navigation per Link zur Karten-App |
| Scannen | QR-Etiketten und Seriennummern mit der Kamera |
| Foto | Kamera, verkleinert, sofort hochgeladen, nicht im Gerät gespeichert |
| Rücknahme, Altgeräte, Altbatterien, Datenlöschung | eigene Abläufe mit Zustandsfotos und Entscheidung |
| Lieferschein-PDF | erzeugt ppc-docgen nach Bestätigung, Versand per M-Con |
| ohne Netz | Hinweis „keine Verbindung“; keine Geschäftsdaten im Gerät. Standortpunkte einer laufenden Fahrt werden kurz im Speicher gehalten und beim nächsten Netzkontakt gesendet. |

Abweichende Seriennummern blockieren die Übergabe.

**Arbeitsrecht und Datenschutz:** Heute ist Wolfgang Preier der einzige Zusteller. Sobald Mitarbeiter die App nutzen, brauchen GPS-Erfassung und Zeiterfassung eine Betriebsvereinbarung bzw. ohne Betriebsrat die Zustimmung jedes Mitarbeiters (§ 96 und § 96a ArbVG, § 10 AVRAG) und eine Information nach Art 13 DSGVO ([22](22-datenschutz.md), O-54).

## Übergabe und Unterschrift

### Das Paket-Etikett

Jedes Paket bekommt beim Packen **ein festes QR-Etikett** (siehe „Etiketten“ unten). Der QR-Code enthält nur die Adresse der Paketseite mit einer nicht erratbaren Paket-ID, z. B. `konto.<shop>/p/7Q4M-K2XD-9RTA`.

| Wer scannt | Was er sieht und tun kann |
|---|---|
| jemand ohne Berechtigung (normale Kamera) | die **Paketseite als Versandetikett**: Empfängername und Lieferadresse, Gewicht, Größe, Art des Inhalts und vorgeschriebene Sicherheitshinweise (z. B. Lithium-Batterien). Keine Positionen, keine Preise, keine Seriennummern. |
| **Zusteller** mit der App (Zusteller-ID und Geräteschlüssel) | die Zustellung dieses Pakets: Übergabe, Abstellen, Rücknahme |
| **Empfänger** mit der App (angemeldet, Paket gehört zu seinem Konto) | Empfang bestätigen, später zurückgeben |
| **Empfänger** im Browser, angemeldet | wie in der App |

Der Code hat also nur zusammen mit dem Schlüssel und der ID am Handy des Zustellers bzw. mit dem Konto des Empfängers eine Bedeutung.

### Variante A: Übergabe mit dem QR-Code (Standard)

1. Der Zusteller scannt mit der App den QR-Code am Paket.
2. Auf seinem Handy öffnet sich die **Signierseite** mit Lieferadresse, Positionen und Seriennummern. Der Empfänger unterschreibt dort mit Name in Druckbuchstaben und Unterschrift.
3. **Oder:** Der Empfänger hat selbst die PPC-App. Dann scannt **er** denselben QR-Code an derselben Stelle und bestätigt den Empfang mit seinem Passkey. Ein Zusteller-Handy ist dafür nicht nötig.
4. ppc-core speichert Unterschrift bzw. Passkey-Bestätigung, Name, Zeitpunkt, Standort, Zusteller-ID und den Hash der angezeigten Daten; UEBERGABE. Der Lieferschein (PDF) geht an Kunde und Zusteller.

Derselbe Ablauf gilt für **Pakete über einen Paketdienst** (der Empfänger bestätigt beim Auspacken mit der App oder im Browser), für die **Abholung durch den Kunden** in Pilgersdorf (ABHOLUNG_DURCH_KUNDE) und für **Rückgaben** (der Kunde scannt das Etikett am zurückgehenden Paket).

**Erneuter Scan nach der Zustellung:** Die App meldet „Dieses Paket wurde bereits zugestellt.“ und bietet an:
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
| Standort | während der Zustellfahrt alle 5 Minuten von der Zusteller-App; gilt als Standort aller Pakete der Tour |
| Anzeige | Karte in der App und im Konto im Browser, nur für den Empfänger des jeweiligen Pakets und nur während der Fahrt |
| geschätzte Ankunft | aus Standort, Reihenfolge der Tour und Fahrzeit; Fahrzeiten aus dem eigenen Routendienst **Valhalla** mit lokal gehosteten OSM-Daten für Mitteleuropa, angebunden über die austauschbare Schnittstelle `RoutePlanner` (O-55 entschieden, [28](28-eingang-sedat-cluster.md)) |
| **Alarme** | der Kunde setzt sie in App oder Web, z. B. „**15 Minuten bevor das Paket bei mir zu Hause ist**“ oder „**30 Minuten bevor es bei xyz ist**“ (eigener Ort, z. B. Büro); Benachrichtigung per Push oder Mail |
| Schutz des Zustellers | kein Standort vor Fahrtbeginn und nach der letzten Zustellung; Kunden sehen den Standort erst, wenn ihr Paket auf der Tour ist |
| Aufbewahrung | Standortpunkte 30 Tage, danach nur Zeitpunkt der Übergabe |

## Tourenplanung

ppc-core bildet aus offenen Lieferungen Touren je Tag, nach PLZ-Gebiet und Zeitfenster. Die Admin-App zeigt sie zur Freigabe. Am Morgen erhält jeder Kunde eine Mail mit dem Zeitfenster.

## Paket Österreich

1. **Gewicht** inklusive Verpackung je Packstück; Rundung nach O-02.
2. **Etikett und Sendungsnummer** über die Schnittstelle des Paketdienstes (O-15).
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
| Einheit (beim Wareneingang auf Gerät oder Verpackung) | der **Artikelseite** dieser Einheit (`www.<shop>/a/…` mit Einheiten-ID); der Besitzer sieht angemeldet zusätzlich Seriennummer, Gewährleistung, Tickets |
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
