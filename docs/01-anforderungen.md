# 01 Anforderungen

## Eckdaten (Mengengerüst)

Angaben von Wolfgang Preier vom 5.12.2026 als Obergrenzen für die Auslegung:

| Größe | Wert |
|---|---|
| Artikel | bis 1.000 |
| Medien je Artikel | bis 10 Bilder, 1 3D-Ansicht, ausführliche Beschreibung |
| Preisänderungen | bei manchen Artikeln bis 10 je Tag durch die Distributoren |
| Kunden und Bestellungen | bis 100 Kunden je Tag, je eine vollständige Bestellung mit einem Produkt |
| Umsatz | bis 100.000 € **pro Jahr** (geklärt 6.12.2026, O-27). Damit liegt PPC über der Kleinunternehmergrenze (Umsatzsteuer wie bisher mit UID) und weit unter 2 Mio. €. Kleinstunternehmen im Sinne des BaFG ist PPC nur, solange **weniger als 10 Personen** beschäftigt sind (V-28). Die 100 Bestellungen pro Tag bleiben die Spitzenlast für die Auslegung, nicht der Durchschnitt. |
| Kundenmix | rund 90 % Firmen, 10 % Privatpersonen |
| Personal | Wolfgang Preier (Admin) und **Mitarbeiter** (bestätigt 8.12.2026, O-54); Rollen und Rechte je Person in der Admin-App, Beschäftigtendatenschutz bei der Zustellung (V-30) |

Daraus abgeleitet:
- bis 10.000 Seitenneuerzeugungen je Tag (Preisänderungen), jeweils nur die betroffene Seite
- Medien grob 4 bis 12 GB (Bilder in zwei Größen als WebP/AVIF, 3D-Modelle als GLB)
- Lasttest: 100 Bestellungen in einer Stunde, 50 gleichzeitige Besucher, Spitzen beim Newsletter-Versand

## Unternehmen

| Angabe | Wert |
|---|---|
| Inhaber | Ing. Wolfgang Preier, Einzelunternehmen „Penguin Power Communication“ (PPC) |
| Sitz | Sportplatzgasse 3, 7441 Pilgersdorf |
| UID | ATU44653709 |
| Gewerbebehörde | Bezirkshauptmannschaft Oberpullendorf; Mitglied der WK Burgenland |
| Gewerbe | GISA 10457535 Handelsgewerbe und Handelsagentengewerbe; GISA 10457719 Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik; beide freie Gewerbe, Standort Pilgersdorf (O-28 erledigt, Auszüge im Drive) |
| Bank | Sparkasse (George), EBICS ab 2027 (O-14), bis dahin Dateiaustausch über George (O-87); weitere EBICS-Banken: Raiffeisen Burgenland Mitte, Bank Austria |

## Geschäftsmodell

| Bereich | Beispiele | Art |
|---|---|---|
| Komplettsysteme | Mini-PCs, Laptops, Convertibles, Macs | Ware, Beschaffung auf Bestellung |
| Pakete | Laptop-Paket, Arbeitsplatz-Paket, NAS-Paket, Server-Paket | aus Produkten und Dienstleistungen zusammengesetzt, automatisch ausgepreist ([07](07-import-preis.md)) |
| Speicher und Server | NAS, Server für Proxmox, Hyper-V, Backup | Ware, oft mit Einrichtung |
| Peripherie | Monitore, Drucker, Tastaturen, Mäuse, Zubehör | Ware |
| Hosting | Dienstleistung, Colocation (keine Miete, kein Leasing) | wiederkehrender Vertrag ([19](19-abos-hosting.md)) |
| Eigene Software | IT-Helpdesk, Webserver, Windows-CMS, CMS-Templates, KI-Agent-Hosting | Abo ([19](19-abos-hosting.md)) |
| Dienstleistungen | Einrichtung, Vor-Ort-Service, Datenlöschung, Entsorgung | Stunden- oder Pauschalpreis |

Keine Einzelteile als Marktplatz, kein Bargeld. Zahlarten nur gemäß [53](53-vertriebsphasen.md).

## Privatkunde und Firmenkunde

Im Shop sehen beide fast dasselbe. Rechtlich und steuerlich gibt es aber Unterschiede, die der Shop automatisch anwendet. Ein Konto wird zur Firma, wenn eine UID angegeben und geprüft ist oder PPC es als Firma freigibt ([20](20-kundenkonto.md)).

| Thema | Privatperson (Verbraucher) | Firma (Unternehmer) |
|---|---|---|
| Rücktritt 14 Tage, Widerrufsbutton | ja (FAGG) | nein |
| Gewährleistung | zwingend 2 Jahre, nicht einschränkbar | in AGB einschränkbar; Rügepflicht § 377 UGB |
| Preisanzeige | brutto Pflicht | netto erlaubt; Shop zeigt beides |
| Steuer im EU-Ausland | AT 20 % bei Ware (Abholung/Lieferung in AT); bei elektronischen Leistungen ggf. Steuer des Wohnsitzlandes (OSS) | mit UID: steuerfreie ig Lieferung bzw. Reverse Charge |
| Verzugszinsen | 4 % (§ 1000 ABGB) | 9,2 %-Punkte über Basiszins, 40 € Pauschale (§§ 456, 458 UGB) |
| Zahlung auf Rechnung | nein | nach Freigabe |
| Leasing, Miete | nicht angeboten (O-38) | nicht angeboten (O-38) |
| AGB | strengere Kontrolle (§ 6 KSchG) | Unternehmer-AGB |

## Kunden-, Steuer- und Lieferregeln

Je Land und Produkt gilt die Schnittmenge aus den folgenden Beschränkungen und [53](53-vertriebsphasen.md). Bei persönlich freigeschalteten Direktkunden gilt für die Zahlung ausschließlich die Direktkundenzeile. Die steuerliche und verbraucherrechtliche Einstufung bleibt erhalten.

| Fall | Umsatzsteuer | Lieferung | Versandkosten | Zahlung |
|---|---|---|---|---|
| Privat AT, im Zustellgebiet, ab 100 € netto | 20 %, brutto | Zustellung durch PPC oder Abholung | laut Zustellstaffel ([09](09-lieferung.md)): ab 100 € frei bis 30 min, ab 200 € bis 60 min, ab 500 € bis 2,5 h, darüber 50 €/h | Phase 3 nach Kapitel 53 |
| Privat AT, unter 100 € netto oder außerhalb des Zustellgebiets | 20 %, brutto | **ausnahmslos Paket** oder Abholung (Ausnahme Nahbereich, siehe unten) | 25 € + 10 €/kg je Paket | Phase 3 nach Kapitel 53 |
| Firma AT | 20 %, netto ausgewiesen | wie Privat AT | wie Privat AT | Phase 2 nach Anmeldung gemäß [53](53-vertriebsphasen.md) |
| Direktkunde (persönlich freigeschaltet) | wie Firma oder Privat | wie oben | wie oben | ab Phase 1 nur Rechnung, Webshop oder PPC-Erfassung |
| Firma EU mit UID Stufe 2, im Zustellgebiet, ab 100 € netto | steuerfreie ig Lieferung | nur Zustellung durch PPC, Einzelfreigabe | laut Zustellstaffel | Rechnung nach Freigabe oder Vorkasse |
| Firma EU, unter 100 € netto | nicht lieferbar (keine Pakete ins EU-Ausland, keine Abholung) | – | – | – |
| Firma EU, Dienstleistung, Abo, Hosting | Reverse Charge | – | – | Rechnung, SEPA-Lastschrift (B2B) |
| Firma EU ohne gültige UID | wie Privatkunde | wie Privatkunde | wie Privatkunde | online vor Lieferung |
| Firma EU, Abholung | keine Belieferung | nicht angeboten | – | – |
| Privat mit Wohnsitz im EU-Ausland, Ware | 20 %, brutto | Abholung oder Lieferadresse in AT | wie AT | online vor Lieferung |
| Privat mit Wohnsitz im EU-Ausland, Abo oder Hosting | Steuer des Wohnsitzlandes über OSS, sobald die Schwelle überschritten ist ([12](12-buchfuehrung-bmd.md)) | – | – | Phase 3 nach Kapitel 53 |

Begründungen:
1. **EU-Firmen holen nicht ab**, weil sonst der Nachweis fehlt, dass die Ware Österreich verlassen hat.
2. **Keine Pakete ins EU-Ausland** wegen der Verpackungspflichten (PPWR) je Zielland.
3. **Privatpersonen aus dem Ausland werden nicht ausgeschlossen** (Geoblocking-Verordnung).
4. **Zustellgebiet** (Vorgabe 6.12.2026, O-20 geklärt; Berechnung geändert 7.12.2026): Adressen mit höchstens **2,5 Stunden durchschnittlicher Fahrzeit von der Kunden-PLZ nach Pilgersdorf ohne Stau** (rund 200 Straßenkilometer), berechnet mit dem Routendienst ([28](28-eingang-sedat-cluster.md)); technisch eine daraus erzeugte PLZ-Liste, die bei jeder Datenaktualisierung neu berechnet wird.
5. **Zustellung durch PPC erst ab 100 € netto Warenwert.** Kleinbestellungen darunter (seltene Kunden, Laufkundschaft) gehen **ausnahmslos als Paket** mit Versandkosten. **Zustellstaffel** (Vorgabe 7.12.2026) für Laufkundschaft; **Kunden mit Abnahmevertrag zahlen keine Zustellkosten**, gleich welcher Aufwand. Staffel: ab 100 € kostenlos bis 30 Minuten Fahrzeit, sonst 50 € je Stunde; ab 200 € bis 60 Minuten; ab 500 € frei Haus bis 2,5 Stunden. Jeder Kunde sieht seine Regel im Kundenkonto ([09](09-lieferung.md)).
6. **Nahbereich** (höchstens 30 km oder 30 Minuten Fahrzeit): Auf **Anfrage des Kunden** und nach **manueller Bestätigung durch den Admin** stellt PPC auch Kleinbestellungen **kostenlos** zu. Das ist eine persönliche, nicht verrechnete Gefälligkeit ohne Leistungsnachweis und ohne Zeiterfassung. Der Verkauf selbst wird wie jeder andere belegt und ins Journal geschrieben (BAO).
7. **Drucker, PCs, Laptops und Server** gibt es nur mit Einrichtung und Lieferung vor Ort, also nur im Zustellgebiet; außerhalb führt der Shop zur Angebotsanfrage (O-68 geklärt). Die Zustellkosten folgen für Laufkundschaft auch hier der Staffel; mit Abnahmevertrag frei (O-72 entschieden).

## Funktionale Anforderungen

| ID | Anforderung |
|---|---|
| F-01 | Jedes Produkt hat mehrere Bezugsquellen mit Einkaufspreis, Lagerstand, Lieferzeit und Konditionen. |
| F-02 | Preise und Lagerstände werden je Produkt bis zu stündlich automatisch aktualisiert. |
| F-03 | Aus den Bezugsquellen entsteht ein Gestehungspreis, daraus mit Aufschlag der Verkaufspreis (Aufschlag ist nicht Marge, [42](42-geschaeftsregeln-ablaeufe.md)). |
| F-04 | Rabatte und Aufschläge je Produkt, Artikelgruppe und Kunde; je Zahlart nur Rabatte, ebenfalls je Produkt, Artikelgruppe und Kunde. |
| F-05 | Jede Transaktion eines Produkts wird mit Charge (oder Eingangsdatum + Lieferant), allen Kosten, Erlös, Spesen und Rabatten chronologisch und unveränderlich gespeichert. |
| F-06 | Die Anwendung kann Journalwerte weder ändern noch löschen. |
| F-07 | Jeder Papierbeleg hat ein PDF; Papier nur ausnahmsweise, sofort gescannt und zugeordnet. |
| F-08 | Jede Zustellung, Abholung und Rücknahme wird elektronisch bestätigt: Unterschrift des Empfängers über QR-Code oder am Gerät des Zustellers, oder Abstellen mit Foto und Bestätigung des Zustellers. |
| F-09 | Rückgaben werden kostenlos abgeholt; übersteigen die Abholkosten den Einkaufswert, wird ohne Abholung gutgeschrieben und entsorgt. |
| F-10 | Gutschrift ohne Angabe von Gründen zum Verkaufspreis, bei Defekt Verkaufspreis + 10 %. |
| F-11 | Erstattungen bevorzugt per Überweisung aufs Bankkonto, wenn zulässig und vereinbart; sonst über den ursprünglichen Zahlungsanbieter. Jedes Zahlungs-Plugin kann erstatten. Kundenguthaben ist ein Angebot, nie Voraussetzung für gesetzliche Rückzahlungen ([42](42-geschaeftsregeln-ablaeufe.md)). |
| F-11a | Bestellgrenze je Kunde (Standard 1.000 €), **kumuliert** über offene Bestellungen, offene Forderungen und neuen Warenkorb; darüber Freigabe durch PPC. |
| F-11b | Wareneingangskontrolle mit Datum, Uhrzeit, Kontrolleur und Anmerkung; Entscheidung bei Schaden. |
| F-11c | Löschung des Kundenkontos jederzeit auf Wunsch nach den Regeln von [39](39-datenklassen-loeschung.md): Klasse B und C sofort löschen, Pflichtbelege (Klasse A) bis zum Fristende sperren. |
| F-12 | Monatliche Übergabe aller Bewegungen mit allen PDFs an die Steuerberatung als BuErf-Paket. |
| F-13 | Alle Kundenkonten mit Zwei-Faktor-Anmeldung oder Passkey. |
| F-14 | Paketversand nur innerhalb Österreichs; jedes Packstück mit Inhalt, Materialien und Gewicht im Journal. |
| F-15 | Webseiten statisch über seda. |
| F-16 | Dynamik nur über eigene Dienste hinter sedat als einzigem öffentlichem Eingang (O-60); keine Geheimnisse und keine Geschäftslogik im Browser. |
| F-17 | Administration als Windows-App, die nur über Admin-API und Admin-MCP arbeitet. |
| F-18 | Importmodule und Crawler als Linux-Binaries in Rust; kein Python, kein PHP. |
| F-19 | Alle Verbindungen mit hybridem, post-quanten-sicherem Schlüsselaustausch; Siegel hybrid signiert. |
| F-20 | Phase 1 nur persönlich freigeschaltete Direktkunden auf Rechnung. Phase 2 zusätzlich angemeldete Firmen mit Rechnung, Direktüberweisung, SEPA-Lastschrift und Kreditkarte über Stripe. Phase 3 zusätzlich Laufkundschaft und Privatkunden mit Direktüberweisung und SEPA-Lastschrift ohne Online-Limit sowie Karte, Klarna und PayPal über Stripe bis einschließlich 1.000 € brutto je Bestellung. Maßgeblich ist [53](53-vertriebsphasen.md). |
| F-20a | Harte Online-Grenze für Karte, Klarna und PayPal über Stripe zusätzlich zu F-11a, keine Ausnahme durch Kundenfreigabe; Direktüberweisung und SEPA-Lastschrift ohne Online-Limit. |
| F-21 | Tickets im externen Ticketsystem, verknüpft mit Kunde, Bestellung und Gerät; Sendungs- und Auftragsverfolgung im Konto. |
| F-22 | MCP-Schnittstelle (anonym) für Suche, Produktinformation, Vergleich, Liefergebiet, Kompatibilität und Vorbereitung eines Warenkorbs. |
| F-23 | Jede Funktion, jede API und jedes MCP-Werkzeug ist automatisch testbar. |
| F-24 | Alle Pflichtangaben je Produkt werden aus Produktdaten erzeugt; ohne Pflichtfelder keine Veröffentlichung. |
| F-25 | Abos und Hosting (Dienstleistung, Colocation; keine Miete, kein Leasing) mit Vertrag, wiederkehrender Rechnung, Verlängerung, Kündigung und Leistungssperre. |
| F-26 | SEPA-Mandate (CORE und B2B), SEPA-Lastschrift, Erstattungen per SEPA-Überweisung. |
| F-27 | Mahnwesen mit Stufen, Verzugszinsen und Kundensperre bei Nichtzahlung. |
| F-28 | EU-OSS: Leistungsort, Steuersatz des Wohnsitzlandes, Schwellenwert, Meldedaten. |
| F-29 | Rechnung, Gutschrift, Lieferschein und Bestätigung als PDF/A aus grafisch gestaltbaren Vorlagen; Rechnung zusätzlich als E-Rechnung (ebInterface 6.1, Peppol). |
| F-30 | Pakete aus vorhandenen Produkten in der Admin-App erstellen, automatisch auspreisen. |
| F-31 | Kompatibilitätsprüfung auf Produktseite und im Warenkorb. |
| F-32 | Lieferzeitprognose bei Produktauswahl und im Warenkorb, nicht in Übersichten. |
| F-33 | Preisvergleich-Feeds ausgeben; Marktpreise von Lieferanten, Portalen und Mitbewerbern erfassen und in der Admin-App zeigen. |
| F-34 | Newsletter, Preis- und Verfügbarkeitsalarme mit Double-Opt-in, im Konto jederzeit ohne Rückfrage sperr- und löschbar. |
| F-35 | Kundenakte: alle Aktivitäten, Käufe, Belege, Tickets, Verträge und Geräte mit Seriennummern, solange das Konto besteht und Belege bis zum Ende ihrer gesetzlichen Frist; **lebenslang nur auf Wahl des Kunden** ([39](39-datenklassen-loeschung.md)). |
| F-36 | Öffentliche Siegel des Journals. |
| F-37 | Statistik ausschließlich aus Server-Logs, keine Cookies außer technisch nötigen. |
| F-38 | Datenlöschung und Entsorgung als Leistung mit Löschnachweis: Handys, Tablets und Peripherie kostenlos; PCs, Notebooks, Server, NAS 105 € netto je Datenträger; Entsorgung ab 10 kg 50 € netto (O-35, [10](10-rueckgaben-guthaben.md)). |
| F-39 | Gesamter Code und Dokumentation als Open Source veröffentlicht. |

## Nicht-funktionale Anforderungen

| Bereich | Anforderung |
|---|---|
| Ordnungsmäßigkeit | §§ 131, 132 BAO: vollständig, richtig, zeitfolgerichtig, unveränderbar, aufbewahrt je Dokumentart (7 Jahre, OSS 10 Jahre, [39](39-datenklassen-loeschung.md)) |
| Prüfbarkeit | unabhängiges, öffentliches Prüfprogramm |
| Datenschutz | Personendaten getrennt vom Journal, Löschkonzept ([22](22-datenschutz.md)), nur notwendige Cookies |
| Speicher | seda überschreitet nie sein Budget; Validierung lehnt zu große Inhalte ab |
| Verfügbarkeit | Ausfall von Import, Crawler, Preisdienst oder KI stoppt den Verkauf nicht; Datenbank siehe Ausfallmodell [40](40-ausfallmodell-integritaet.md) |
| Unabhängigkeit | jede Fremdkomponente austauschbar; Zahlungsanbieter über Adapter |
| Testbarkeit | Testuhr, Testdoppel für alle Partner, keine Testfunktionen in Produktions-Builds |
| Wartbarkeit | eine Person kann jede Komponente bauen, testen, ausliefern |
| Offenheit | keine Geheimnisse, Kundendaten oder Zugangsdaten im Repository; alles andere öffentlich |
| Barrierefreiheit | WCAG 2.2 AA als Ziel ([23](23-gestaltung.md)); nach BaFG keine Pflicht, weil PPC Kleinstunternehmen ist (unter 10 Beschäftigte, unter 2 Mio. € Jahresumsatz); freiwillig trotzdem umgesetzt |

Co-Autor: OpenAI Codex
