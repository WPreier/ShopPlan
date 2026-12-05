# 01 Anforderungen

## Geschäftsmodell

| Bereich | Beispiele | Art |
|---|---|---|
| Komplettsysteme | je zwei Mini-PCs, Laptops, Convertibles, Macs | Ware, Beschaffung auf Bestellung |
| Speicher und Server | NAS, Server für Proxmox, Hyper-V, SAN, Veeam- bzw. Proxmox-Backup | Ware, oft mit Einrichtung, meist per Angebot |
| Peripherie | Monitore, Drucker, Tastaturen, Mäuse, Zubehör | Ware |
| Hosting | Hosting bei Malama GmbH | Dienstleistung, wiederkehrend |
| Eigene Software | IT-Helpdesk, Webserver, Windows-CMS, CMS-Templates, KI-Agent-Hosting | Abonnement |

Keine Einzelteile, keine Marktplätze, kein Bargeld, kein PayPal.

## Kunden-, Steuer- und Lieferregeln

| Fall | Umsatzsteuer | Lieferung | Versandkosten | Zahlung |
|---|---|---|---|---|
| Privatkunde AT, Adresse ≤ 200 km | 20 %, brutto | Zustellung durch PPC oder Abholung | 0 € | online vor Lieferung |
| Privatkunde AT, Adresse > 200 km | 20 %, brutto | Paket oder Abholung | 25 € + 10 €/kg je Paket | online vor Lieferung |
| Firma AT | 20 %, brutto | wie Privatkunde AT | wie Privatkunde AT | auf Rechnung mit Skonto nach Freigabe, sonst online |
| Direktkunde (bekannt, ohne Online-Konto) | wie Firma oder Privat | wie oben | wie oben | auf Rechnung, Bestellung legt PPC an |
| Firma EU mit UID Stufe 2, Adresse im EU-Ausland ≤ 200 km | steuerfreie ig Lieferung, netto | nur Zustellung durch PPC, Einzelfreigabe | 0 € | Rechnung nach Freigabe oder Vorkasse |
| Firma EU ohne gültige UID-Bestätigung | wie Privatkunde | wie Privatkunde | wie Privatkunde | online vor Lieferung |
| Firma EU, Abholung | keine Belieferung | nicht angeboten | – | – |
| Privatkunde mit Wohnsitz im Ausland | 20 %, brutto | Abholung in Pilgersdorf oder Lieferadresse in AT | wie AT | online vor Lieferung |

Begründungen:
1. **EU-Firmen holen nicht ab**, weil PPC sonst nicht nachweisen kann, dass die Ware Österreich verlassen hat.
2. **Keine Pakete ins EU-Ausland** wegen der Pflichten der Verpackungsverordnung (PPWR) je Zielland.
3. **Privatpersonen aus dem Ausland werden nicht ausgeschlossen** (Geoblocking-Verordnung), sie kaufen zu gleichen Bedingungen mit Abholung.
4. **Zustellung an EU-Firmen** erfordert eine Einzelfreigabe (offener Punkt O-03).
5. **„200 km“** bezeichnet den Umkreis um Pilgersdorf. Ob Luftlinie oder Straßenkilometer gilt, wird festgelegt (O-20). Technisch ist es eine PLZ-Liste, die aus der Festlegung erzeugt wird.

## Funktionale Anforderungen

| ID | Anforderung |
|---|---|
| F-01 | Jedes Produkt hat mehrere Bezugsquellen mit Einkaufspreis, Lagerstand, Lieferzeit und Konditionen. |
| F-02 | Preise und Lagerstände werden je Produkt stündlich, täglich oder wöchentlich automatisch aktualisiert. |
| F-03 | Aus den Bezugsquellen entsteht ein Gestehungspreis, daraus mit produktabhängigem Aufschlag der Verkaufspreis. |
| F-04 | Rabatte und Aufschläge je Produkt und je Kunde; je Zahlungsart nur Rabatte. |
| F-05 | Jede Transaktion eines Produkts wird mit Charge (oder Eingangsdatum + Lieferant), allen Kosten, Erlös, Spesen und Rabatten chronologisch und unveränderlich gespeichert. |
| F-06 | Die Anwendung kann Journalwerte weder ändern noch löschen. |
| F-07 | Jeder Papierbeleg hat ein PDF; Papier nur ausnahmsweise, sofort gescannt und dem Vorgang zugeordnet. |
| F-08 | Jede Zustellung, Abholung und Rücknahme wird ausnahmslos elektronisch in der Zustell-App bestätigt. |
| F-09 | Rückgaben werden kostenlos abgeholt; übersteigen die Abholkosten den Einkaufswert, wird ohne Abholung gutgeschrieben und entsorgt. |
| F-10 | Gutschrift ohne Angabe von Gründen zum Verkaufspreis, bei Defekt Verkaufspreis + 10 %. |
| F-11 | Gutschriften werden ausgezahlt oder auf Wunsch als Kundenguthaben geführt. |
| F-12 | Monatliche Übergabe aller Bewegungen mit allen PDFs an KMB als BuErf-Paket. |
| F-13 | Alle Kundenkonten mit Zwei-Faktor-Anmeldung. |
| F-14 | Paketversand nur innerhalb Österreichs; jedes Packstück mit Inhalt, Materialien und Gewicht im Journal. |
| F-15 | Webseiten statisch; seda lädt bei Bedarf und entlädt nach einstellbarer Zeit. |
| F-16 | Formulare über HTTP-Bridges; keine Geheimnisse und keine Geschäftslogik im Browser. |
| F-17 | Administration als Windows-App ohne direkten Datenbankzugriff. |
| F-18 | Importmodule als Linux-Binaries in Rust; kein Python, kein PHP. |
| F-19 | Alle Verbindungen und Signaturen hybrid post-quanten-sicher, wo verfügbar. |
| F-20 | Online-Zahlung über Stripe und Mollie, Überweisung per EPC-QR; österreichische Anbieter als Option. |
| F-21 | Support mit Tickets, Verknüpfung zum Vorgang, Benachrichtigungen; Sendungs- und Auftragsverfolgung im Konto. |
| F-22 | MCP-Schnittstelle für Suche, Produktinformation und (angemeldet) Bestellstatus. |
| F-23 | Jede Funktion, jede API und jedes MCP-Werkzeug ist automatisch testbar; ein KI-Agent kann den gesamten Shop prüfen. |
| F-24 | Alle Pflichtangaben je Produkt (GPSR, Energieetikett, Ladegerät, Gewährleistung, Haltbarkeitsgarantie) werden aus Produktdaten erzeugt; ohne Pflichtfelder keine Veröffentlichung. |

## Nicht-funktionale Anforderungen

| Bereich | Anforderung |
|---|---|
| Ordnungsmäßigkeit | §§ 131, 132 BAO: vollständig, richtig, zeitfolgerichtig, unveränderbar, 7 Jahre aufbewahrt |
| Prüfbarkeit | unabhängiges Prüfprogramm, auch für KMB oder Betriebsprüfung ausführbar |
| Datenschutz | Personendaten getrennt vom Journal, Löschkonzept, nur notwendige Cookies |
| Speicher | seda überschreitet nie sein Budget |
| Verfügbarkeit | Ausfall von Import, Preisdienst, KI oder Redis stoppt den Verkauf nicht bzw. kostet nur Sitzungen |
| Unabhängigkeit | jede Fremdkomponente austauschbar; Zahlungsanbieter über Adapter |
| Testbarkeit | Testuhr, Testdoppel für alle Partner, keine Testfunktionen in Produktions-Builds |
| Wartbarkeit | eine Person kann jede Komponente bauen, testen, ausliefern |
