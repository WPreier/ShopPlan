# 09 Lieferung

## Lieferarten

| Lieferart | Gebiet | Kosten | Nachweis |
|---|---|---|---|
| Zustellung durch PPC | ≤ 200 km um Pilgersdorf, auch EU-Firmen im Ausland nach Freigabe | 0 € | Zustell-App: Scan, Unterschrift, Lieferschein-PDF |
| Abholung in Pilgersdorf | alle (außer EU-Firmen) | 0 € | Zustell-App am Abholort |
| Paket Österreich | > 200 km innerhalb Österreichs | 25 € + 10 € je kg und Paket | Etikett, Sendungsnummer, Zustellnachweis des Paketdienstes |

Keine Pakete ins EU-Ausland. Privatkunden im Ausland holen ab oder geben eine Lieferadresse in Österreich an. Abweichungen werden persönlich geklärt.

Die Paketsteuer ab 1.10.2026 betrifft PPC nicht. Sie gilt nur für Versandhändler mit mehr als 100 Mio. € Versandhandelsumsatz in Österreich.

## Zustell-App (PWA)

Die Zustell-App ist eine Web-App, die sich auf dem Smartphone oder Tablet wie eine App installieren lässt. Sie wird von seda ausgeliefert und spricht mit der Zustell-API über sedat. Jedes Gerät hat ein eigenes Client-Zertifikat und ist in der Admin-App einzeln sperrbar.

| Funktion | Umsetzung im Browser |
|---|---|
| Tourenliste, Zeitfenster, Navigation | Liste aus der Zustell-API; Navigation per Link zur Karten-App |
| Seriennummern scannen | Kamera über `getUserMedia`, Barcode-Erkennung (`BarcodeDetector`, Rückfall auf eine kleine eingebundene Bibliothek) |
| Unterschrift | Zeichenfläche (`canvas`), Name in Druckbuchstaben |
| Foto der Ware | Kamera, verkleinert, ohne Personen |
| Lieferschein-PDF | erzeugt ppc-core sofort nach Bestätigung, Versand per M-Con |
| Rücknahme, Abholung, Altgeräte, Altbatterien | eigene Abläufe mit Zustandsfotos und Entscheidung (einlagern, an Lieferanten, entsorgen) |
| Papierausnahme | Foto des unterschriebenen Ausdrucks; QR-Code ordnet den Vorgang zu |
| Offline | Service Worker; Bestätigungen verschlüsselt in IndexedDB (Schlüssel über WebCrypto, nicht exportierbar); Übertragung bei Verbindung |

Abweichende Seriennummern blockieren die Bestätigung. Im Gerät wird nichts geändert, nur übertragen. Das Journal speichert Gerätezeit und Empfangszeit getrennt. Der Standort wird nur im Moment der Bestätigung gespeichert.

**Nachweis innergemeinschaftliche Lieferung:** Der Lieferschein enthält:
- die Lieferadresse im anderen Mitgliedstaat
- die UID des Empfängers
- die Unterschrift

Zusammen mit der Rechnung ist er der Beleg, dass die Ware Österreich verlassen hat.

## Tourenplanung

ppc-core bildet aus offenen Lieferungen Touren je Tag, nach PLZ-Gebiet und Zeitfenster. Die Admin-App zeigt sie zur Freigabe. Am Morgen erhält jeder Kunde eine Mail mit dem Zeitfenster (über M-Con).

## Paket Österreich

1. **Gewicht** inklusive Verpackung je Packstück; Rundung nach O-02.
2. **Etikett und Sendungsnummer** über die Schnittstelle des Paketdienstes (Anbieter offen, O-15).
3. **PAKET_VERSANDT** ins Journal mit:
   - Packstück-ID, Inhalt mit Seriennummern
   - Verpackungsmaterialien und Gewicht
   - Paketdienst und Sendungsnummer
4. **Versandverpackungen** werden in Österreich lizenziert (Verpackungsverordnung, PPWR). Die Erleichterungen für Kleinstunternehmen werden geprüft (O-04).
5. **Sendungsstatus** wird regelmäßig vom Paketdienst abgefragt und im Konto angezeigt ([11](11-support-nachverfolgung.md)).

## Rechtlich offen

| Punkt | Klärung |
|---|---|
| Werkverkehr bei eigener Zustellung ins Ausland (GütbefG) | WKO (O-08) |
| PPWR-Pflichten bei eigener Zustellung an EU-Firmen | WKO (O-03) |
