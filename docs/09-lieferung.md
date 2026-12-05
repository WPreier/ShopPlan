# 09 Lieferung

## Lieferarten

| Lieferart | Gebiet | Kosten | Nachweis |
|---|---|---|---|
| Zustellung durch PPC | ≤ 200 km um Pilgersdorf, auch EU-Firmen im Ausland nach Freigabe | 0 € | Unterschrift des Empfängers (QR-Code oder Gerät des Zustellers) oder Abstellen mit Foto |
| Abholung in Pilgersdorf | alle (außer EU-Firmen) | 0 € | Unterschrift des Abholers |
| Paket Österreich | > 200 km innerhalb Österreichs | 25 € + 10 € je kg und Paket | Etikett, Sendungsnummer, Zustellnachweis des Paketdienstes |

Keine Pakete ins EU-Ausland. Die Paketsteuer betrifft PPC nicht (Schwelle 100 Mio. €).

## Zustell-PWA

Die Zustell-App ist eine Web-App, die auf iPhone und Android wie eine App installiert wird. Sie ist im Kern ein einfacher Browser für die Zustell-Seiten: **nur online, ohne lokale Daten**. Ein Offline-Betrieb ist nicht vorgesehen. Die Dateien liefert seda, die Daten kommen von der Zustell-API unter `konto.<shop>`.

| Funktion | Umsetzung |
|---|---|
| Anmeldung | **Passkey** auf dem Gerät (Face ID, Fingerabdruck); nur freigegebene Zustell-Konten; jedes Gerät bzw. jeder Passkey in der Admin-App einzeln sperrbar |
| Tourenliste | Liste aus der Zustell-API; Navigation per Link zur Karten-App |
| Seriennummern scannen | Kamera über `getUserMedia`, Barcode-Erkennung mit einer eingebundenen JavaScript-Bibliothek (Safari kennt `BarcodeDetector` nicht) |
| Übergabe | siehe unten |
| Foto | Kamera, verkleinert, sofort hochgeladen, nicht im Gerät gespeichert |
| Rücknahme, Altgeräte, Altbatterien, Datenlöschung | eigene Abläufe mit Zustandsfotos und Entscheidung |
| Lieferschein-PDF | erzeugt ppc-docgen nach Bestätigung, Versand per M-Con |
| ohne Netz | Hinweis „keine Verbindung“, nichts wird gespeichert; Papierausnahme: Ausdruck unterschreiben lassen, Foto später hochladen, QR-Code auf dem Ausdruck ordnet zu |

Abweichende Seriennummern blockieren die Übergabe. Der Standort wird nur im Moment der Bestätigung gespeichert.

## Übergabe und Unterschrift

**Variante A: QR-Code (Standard).**
1. Der Zusteller öffnet die Lieferung und scannt die Seriennummern.
2. Die App zeigt einen **QR-Code** mit einem Einmal-Link `konto.<shop>/q/{token}` (15 Minuten gültig, nur für diese Lieferung).
3. Der Empfänger scannt ihn mit seinem eigenen Handy. Es öffnet sich die **Signierseite** mit Lieferadresse, Positionen und Seriennummern.
4. Der Empfänger bestätigt mit Name in Druckbuchstaben und Unterschrift auf der Zeichenfläche. Hat er ein Kundenkonto mit Passkey, kann er stattdessen mit seinem **Passkey** bestätigen.
5. ppc-core speichert Unterschrift, Name, Zeitpunkt und Hash der angezeigten Daten; UEBERGABE. Lieferschein-PDF geht an Kunde und Zusteller.

**Variante B: Unterschrift am Gerät des Zustellers**, wenn der Empfänger kein Handy nutzen will. Gleiche Signierseite, gleicher Nachweis.

**Variante C: Abstellen.** Nur wenn der Kunde bei der Bestellung eine **Abstellgenehmigung** mit Ort erteilt hat (EINWILLIGUNG_ERTEILT). Der Zusteller macht ein Foto der abgestellten Ware und bestätigt mit seinem Passkey als Absteller; ABGESTELLT. Der Kunde bekommt sofort eine Mail mit Foto.

**Nachweis innergemeinschaftliche Lieferung:** Bei EU-Firmen ist nur Variante A oder B zulässig. Der Lieferschein enthält Lieferadresse im anderen Mitgliedstaat, UID des Empfängers und Unterschrift.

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

## Etiketten und Druck

| Etikett | Inhalt | Wo |
|---|---|---|
| Seriennummer und Wareneingang | interne Einheiten-ID als Barcode, Artikel, Charge | Admin-App beim Wareneingang |
| Packstück | Packstück-ID, Auftrag, Inhalt | Admin-App beim Packen |
| Paketdienst | Etikett des Paketdienstes | Admin-App |
| Lieferschein bei Abholung | PDF/A | Admin-App |

Gedruckt wird über den Windows-Druckdialog der Admin-App auf einem Etikettendrucker (Modell O-34).

## Rechtlich offen

| Punkt | Klärung |
|---|---|
| Werkverkehr bei eigener Zustellung ins Ausland (GütbefG) | WKO (O-08) |
| PPWR-Pflichten bei eigener Zustellung an EU-Firmen | WKO (O-03) |
