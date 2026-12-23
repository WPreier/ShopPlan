# 35 Verkaufs- und Firmenfunktionen (Entscheidungen zu SV-01 bis SV-24)

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (A-04 bis A-08, A-23, A-24).

> **Verbindlich (seit 1.0.5):** CSV: der angemeldete Kunde lädt sie selbst in seinen Warenkorb (O-84 entschieden). Jeder Auftrag hat eine Auftragsakte mit parallelen Teilzuständen; Startseite der Admin-App ist die zentrale Aufgabenliste ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 6, 7, 9).

Grundlage ist der Vergleich mit den europäischen Shopsystemen im Review 0.0.4, Abschnitt 11. Wolfgang Preier hat am 6.12.2026 (23:33 Uhr) zu jedem Punkt entschieden und am **8.12.2026 (22:31 Uhr) alle Punkte noch einmal bestätigt** (Fassung 1.0.12). Dabei kamen vier Präzisierungen: SV-07 wird **später** umgesetzt, SV-11 **nicht in der ersten Fassung, aber vorbereitet**, SV-16 **derzeit ein Lager plus Distributoren**, SV-17 **folgt demselben Ablauf wie SV-10**; dazu: **Freigaben im Firmenkonto darf auch der Firmen-Admin erteilen**, nicht nur der Chef. Präzisiert am 8.12.2026, 22:48 (Fassung 1.0.13): **Kunden-Admin und PPC-Admin sind bei Freigaben dem Entscheider des Kunden gleichgestellt**; welche Accounts entscheiden, wird beim Kunden hinterlegt und im Kundenkonto angezeigt. Dieses Kapitel beschreibt die Umsetzung.

## Übersicht der Entscheidungen

| Nr. | Thema | Entscheidung | Umsetzung |
|---|---|---|---|
| SV-01 | Gastbestellung | **nein**: Kauf nur mit Kundenkonto; jedes Konto wird vor der ersten Bestellung **bestätigt**. Bestätigt 8.12.2026: Laufkundschaft wird bewusst in Kauf genommen (wenig Umsatz, viel Aufwand) | unten „Kontobestätigung“ |
| SV-02 | Angebotsanfrage aus dem Warenkorb | **ja, auch ohne Anmeldung**; lokaler KI-Agent erstellt PDF und freundliche Mail | unten, [34](34-ki-lokal.md) |
| SV-03 | Schnellbestellung | **per API und Mail** (KI liest), später Telefon und WhatsApp mit KI; **CSV-Upload in den eigenen Warenkorb auf der Webseite** (O-84, 8.12.2026) | unten |
| SV-04 | Merk- und Bestelllisten | **ja**, beliebig viele je Kunde; jede Liste hat eine virtuelle Artikelnummer **`<Kundennummer>-L-<laufende Nummer>`** | unten |
| SV-05 | Budgets und Freigaben im Firmenkonto | **ja**: Budget 0 (jede Bestellung braucht Freigabe), Budget je Mitarbeiter und Monat (z. B. 1.000 €) oder je Firma und Monat; Freigabe durch **Entscheider** (Accounts mit hinterlegtem Freigaberecht), **Kunden-Admin** oder **PPC-Admin**, alle gleichgestellt (8.12.2026); Mail mit PDF und KI-Text an die Entscheider | unten |
| SV-06 | Kundenpreise, eigenes Sortiment | Kundenpreise **ja**; kundenindividuelles Sortiment **nein** | vorhanden ([07](07-import-preis.md)) |
| SV-07 | OCI-Punchout, cXML | **später** (8.12.2026): nicht im Start, für eine spätere Fassung vorgesehen; bräuchte kundenindividuelle Anbindung | Erweiterung X-10 ([43](43-erweiterungskatalog.md)) |
| SV-08 | Gutscheine und Aktionscodes | **ja**: jeder Gutschein ist eine **virtuelle Artikelnummer** (Gutschrift absolut oder in Prozent); **Aktionscodes** legt nur der Admin zentral an, sie gelten für alle (z. B. `BlackFriday27`, `Muttertag28`: −10 % auf alles für einen Tag) | unten |
| SV-09 | Staffelpreise | **ja, erst ab Mengen über 10 Stück** | unten |
| SV-10 | Zubehör, „passt dazu“ | **unbedingt**: vom Admin angestoßen (RAM zum PC, Papier zum Drucker) und aus dem Kaufverhalten durch die KI ergänzt; **gilt gleich für Zusatzleistungen** (SV-17) | [34](34-ki-lokal.md) |
| SV-11 | Produktvergleich | **Vergleichslisten** für PC, Laptop, Server, NAS, Drucker; **nicht in der ersten Fassung, für die nächste Version vorbereitet** (8.12.2026): Merkmalsvorlagen und Werte im Katalog ab Start, Anzeige in der nächsten Version | unten, O-66 |
| SV-12 | Bewertungen | **ja: 1 bis 5 Pinguine** und Textbewertungen, für jeden sichtbar | unten |
| SV-13 | Suche | **KI-unterstützt mit lokalem Modell** (ollama) und täglich aktualisierter RAG | [34](34-ki-lokal.md) |
| SV-14 | Sprachen | **Alle lebenden europäischen Sprachen, ohne Bulgarisch und Griechisch (Schriftzeichen), ohne Esperanto und Latein** (23.12.2026) | unten |
| SV-15 | Streckengeschäft | **nein** | – |
| SV-16 | Lager | **derzeit ein Lager (Pilgersdorf) und die Distributoren** (8.12.2026); das Datenmodell kann mehrere Läger und Lagerorte, Distributoren als **externe Lagerorte** | unten |
| SV-17 | Zusatzleistungen | **gleicher Ablauf wie SV-10** (8.12.2026): Zusatzleistungen werden wie Zubehör im Block „passt dazu“ angeboten, vom Admin gepflegt und von der KI ergänzt; **bei jedem Artikel sinnvolle Zusatzleistungen** (Toner: Entsorgung und Einbau, Druckerreinigung …); **Drucker, PCs, Laptops, Server nur komplett mit Einrichtung und frei Haus Lieferung vor Ort**, dazu optionale Zusatzleistungen | unten |
| SV-18 | Ankauf, Inzahlungnahme | **kein Thema für den Shop**, wird einzeln verhandelt | – |
| SV-19 | Regelwerk für Abläufe | **jeder Ablauf ist fest vorgegeben und in der Admin-App dokumentiert und sichtbar**; selbst ändern vielleicht später | unten |
| SV-20 | Mailvorlagen | **erstellt die KI**; passt eine nicht, wird eine andere gewählt | [34](34-ki-lokal.md) |
| SV-21 | Betriebszeiten | Shop **24 × 7**; persönliche Ansprache **Mo bis Fr (Werktage) 9 bis 17 Uhr**; mit KI-Agent wieder 24 × 7 | unten |
| SV-22 | Marktplätze | **nein** | – |
| SV-23 | Mehrere Lieferadressen, Packstationen | **ja, beides** | unten |
| SV-24 | Grundpreis | **derzeit nicht** | Hinweis unten |

## Kontobestätigung (SV-01)

Bestellen kann nur, wer ein Konto hat **und** bestätigt ist. Ansehen, Suchen, Listen anlegen und Angebote anfragen geht ohne Bestätigung.

| Kundenart | Wege der Bestätigung (einer genügt) |
|---|---|
| **Privat** | (1) **manuell durch einen Admin** (z. B. nach Rückruf), (2) **per WhatsApp** (Kunde schickt einen angezeigten Code an die WhatsApp-Nummer von PPC; die Nummer muss zur angegebenen Telefonnummer passen), (3) **per KI-Anruf** (später: der KI-Agent ruft die angegebene Nummer an, nennt sich als KI und lässt einen Code bestätigen) |
| **Firma** | (1) **manuell durch einen Admin**, (2) **per WhatsApp** wie oben, (3) **mit UID**: gültige UID in Stufe 2 mit passendem Namen und passender Anschrift |

**Anzeige:** Genau diese Wege stehen bei der Registrierung, im Konto („Ihr Konto ist noch nicht bestätigt. So geht es: …“) und in der Kasse. Bis zur Bestätigung zeigt der Bestellbutton den Grund statt „Zahlungspflichtig bestellen“.

Journal: KONTO_BESTAETIGT mit Weg (ADMIN, WHATSAPP, KI_ANRUF, UID), Zeitpunkt und bei Admin der Person.

## Angebotsanfrage aus dem Warenkorb (SV-02)

1. Schaltfläche „Angebot anfordern“ im Warenkorb, **auch ohne Anmeldung**: Name, Firma (optional), Mail, Telefon (optional), Anmerkung; ALTCHA gegen Missbrauch; höchstens 3 Anfragen je Mail-Adresse und Tag.
2. ppc-core erzeugt das Angebot mit Nummer, Positionen, Preisen (für unbekannte Kunden die öffentlichen Preise), Gültigkeit (Vorschlag 14 Tage, „freibleibend“) und die Zusatzleistungen; ppc-docgen das PDF/A.
3. ppc-ki schreibt die Begleitmail ([34](34-ki-lokal.md)); M-Con versendet.
4. Annahme über einen Link: ohne Konto führt er zur Registrierung; nach Bestätigung (SV-01) liegt das Angebot als Warenkorb bereit.
5. Angebote über 1.000 € und Angebote mit Anmerkungen gehen vor dem Versand in die Freigabe der Admin-App.

Journal: ANGEBOT_ANGEFRAGT, ANGEBOT_ERSTELLT, ANGEBOT_ANGENOMMEN, ANGEBOT_ABGELAUFEN.

## Schnellbestellung (SV-03)

| Weg | Ablauf | Sicherheit |
|---|---|---|
| **API** | signierte Bestellschnittstelle für Firmen (O-31), über MCP oder REST | Schlüssel je Firma, Freigaben wie im Konto |
| **Mail** | Kunde schickt Artikelnummern und Mengen an `bestellung@ppcshop.at`; ppc-ki liest, ppc-core legt **nur einen Entwurf (Bestellliste „Entwurf“)** im Konto an; der Kunde bekommt einen Link und bestellt nach Anmeldung mit Passkey; **der Admin wird über jede Mail-Bestellung informiert** | Mail allein löst nie eine Bestellung aus (Absender sind fälschbar); unbekannte Absender bekommen nur einen Hinweis |
| Telefon, WhatsApp | später mit KI-Agent, gleiche Regel: nur Entwurf, Bestellung im Konto | – |
| **CSV (8.12.2026, O-84)** | der angemeldete Kunde lädt eine CSV-Datei (Artikelnummer, Menge) **selbst auf der Webseite in seinen Warenkorb** hoch; keine CSV per Mail; der Kunde sieht den Warenkorb und bestellt wie sonst | die Datei wird nicht als geprüft angesehen; nur Artikelnummer und Menge werden gelesen, Größe und Zeilenzahl begrenzt, keine Formeln |

## Merk- und Bestelllisten (SV-04)

| Punkt | Festlegung |
|---|---|
| Anzahl | beliebig viele Listen je Kunde (bei Firmen je Benutzer und geteilt für die Firma) |
| Nummer | virtuelle Artikelnummer **`<Kundennummer>-L-<laufende Nummer>`**, z. B. `K10042-L-3` |
| Nutzung | ganze Liste in den Warenkorb, einzelne Positionen, Mengen ändern; die Nummer kann auch in einer Mail- oder API-Bestellung stehen |
| Preise | immer aktuell aus ppc-core, nicht eingefroren |
| Journal | nur bei Bestellung (Listen selbst sind keine Geschäftsvorfälle) |

## Budgets und Freigaben (SV-05)

| Budgetart | Wirkung |
|---|---|
| **Budget 0** | jede Bestellung des Benutzers braucht eine Freigabe |
| **je Mitarbeiter und Monat** (z. B. 1.000 €) | Bestellungen bis zum Rest des Monatsbudgets gehen sofort durch |
| **je Firma und Monat** | gemeinsamer Topf aller Besteller |
| Bestellgrenze 1.000 € je Warenkorb ([08](08-zahlung.md)) | gilt zusätzlich, ist die Grenze von **PPC** und braucht die Freigabe durch PPC |

**Freigabe (Vorgabe 8.12.2026, 22:48, Fassung 1.0.13):**

| Wer | darf freigeben | Grundlage |
|---|---|---|
| **Entscheider** des Kunden | ja | Account mit dem Merkmal **Freigaberecht**, beim Kunden hinterlegt; der Inhaber hat es bei der Anlage, weitere Accounts bekommen es vom Inhaber oder vom PPC-Admin |
| **Kunden-Admin** | ja, dem Entscheider gleichgestellt | Rolle Admin im Firmenkonto ([20](20-kundenkonto.md)); Kunden-Admins sind selten die Entscheider, dürfen aber freigeben |
| **PPC-Admin** | ja, dem Entscheider gleichgestellt | persönliche Vereinbarung mit dem Chef des Kunden; Klausel in den AGB für Unternehmer (R-03, [24](24-rechtstexte.md)); Freigabe in der Admin-App mit Admin-Stufe 2, Audit-Eintrag |
| Besteller, Buchhaltung, Leser | nein | – |

1. **Sichtbar im Kundenkonto:** Die Seite „Freigaben“ im Firmenkonto zeigt, **welche Accounts das Freigaberecht haben** (Name, Rolle, seit wann, eingetragen von), und den festen Hinweis: „Freigaben können außerdem alle Kunden-Admins und PPC im Auftrag erteilen.“ So entsteht keine Verwirrung, wer entscheidet. Jede Änderung am Freigaberecht ist ein Journal-Ereignis (FREIGABERECHT_GEAENDERT) und geht als Mail an den Inhaber.
2. **Benachrichtigung:** Die Mail mit PDF der Bestellung und freundlichem KI-Text geht an die **Entscheider**; Kunden-Admins bekommen sie nur, wenn sie das im Konto einstellen. PPC-Admins sehen offene Freigaben ihrer Kunden in der Aufgabenliste der Admin-App.
3. **Entscheidung:** Freigegeben wird über den Link nach Anmeldung mit Passkey (Kunde) bzw. in der Admin-App (PPC), abgelehnt mit Begründung. Die erste Entscheidung gilt, die anderen sehen sie sofort.
4. **Nachvollziehbar:** Das Journal hält fest, **wer** entschieden hat (Benutzer und Art: Entscheider, Kunden-Admin, PPC-Admin). Die Bestellung und die Mail an Besteller und Entscheider zeigen es im Klartext, z. B. „freigegeben von PPC (Wolfgang Preier) im Auftrag“.
5. **Eigene Bestellung:** Wer selbst bestellt, kann die eigene Bestellung nicht freigeben, außer er ist der einzige Freigabeberechtigte der Firma. Bestellt ein PPC-Admin im Auftrag des Kunden, gibt ein anderer Berechtigter frei.
6. **Fristen:** Erinnerung nach 2 Werktagen; nach 14 Tagen verfällt die Anfrage. Journal: FIRMENFREIGABE_ANGEFORDERT, FIRMENFREIGABE_ERTEILT, FIRMENFREIGABE_ABGELEHNT, FREIGABERECHT_GEAENDERT (getrennt von BESTELLFREIGABE_* der PPC-Bestellgrenze, die nur PPC erteilt).

## Gutscheine und Aktionscodes (SV-08)

| Art | Festlegung |
|---|---|
| **Gutschein** | eigene virtuelle Artikelnummer; Wert **absolut** (z. B. 50 €) oder **in Prozent**; einlösbar im Warenkorb als Gutschrift-Position |
| **Aktionscode** | nur vom Admin angelegt, gilt für alle Kunden, z. B. `BlackFriday27` −10 % auf alles, gültig an einem Tag; Bedingungen (Zeitraum, ausgenommene Artikel wie Gutscheine und Zusatzleistungen, Mindestwert) je Code |
| Kombinierbarkeit | höchstens ein Aktionscode je Bestellung; Gutscheine zusätzlich |
| Preisangaben | wer mit einer Ermäßigung wirbt („−10 % auf alles“), muss als Bezug den **niedrigsten Preis der letzten 30 Tage** nennen (§ 9a PrAG); die Kasse rechnet das aus dem Journal |
| Umsatzsteuer | verkaufte Wertgutscheine sind meist **Mehrzweckgutscheine** (USt erst beim Einlösen); Rabattgutscheine sind Preisnachlass. Buchung mit der Steuerberatung abstimmen (V-01, O-67) |
| Journal | GUTSCHEIN_AUSGEGEBEN, GUTSCHEIN_EINGELOEST, AKTIONSCODE_ANGELEGT |

## Staffelpreise (SV-09)

Staffeln nur **ab Mengen über 10 Stück** (z. B. ab 11, ab 25, ab 50), je Artikel oder Artikelgruppe. Die Produktseite zeigt die Staffel nur bei Artikeln, die eine haben. Zahlart-Rabatte und Kundenpreise wirken zusätzlich nach der festen Reihenfolge in [07](07-import-preis.md).

## Vergleichslisten (SV-11): vorbereitet, Anzeige in der nächsten Version

**Erste Fassung:** Merkmalsvorlagen (Punkt 1) und Werte (Punkt 2) sind Teil des Katalogs ab Woche 4, damit die Daten von Anfang an gesammelt werden. **Nächste Version:** Anzeige (Punkt 3), nach Abstimmung der Gestaltung (O-66).

1. Je Artikelgruppe (PC, Laptop, Server, NAS, Drucker) gibt es eine **Merkmalsvorlage** mit den Vergleichsfeldern (z. B. Prozessor, RAM, Speicher, Bildschirm, Gewicht, Anschlüsse, Garantie, Energieverbrauch).
2. Die Werte kommen aus den Katalogmerkmalen (Feed, Datenblatt); fehlende Werte pflegt der Admin in einer Tabellenansicht der Admin-App.
3. Anzeige: statische Vergleichsseite je Gruppe (alle aktuellen Modelle als Tabelle) und Auswahl von 2 bis 4 Artikeln zum direkten Vergleich, ohne Cookies (Auswahl in der Adresse der Seite).

## Bewertungen (SV-12)

| Punkt | Festlegung |
|---|---|
| Form | **1 bis 5 Pinguine** und optional Text; Durchschnitt und Verteilung auf der Produktseite; alle Texte für jeden sichtbar |
| Wer darf | nur Kunden, die den Artikel **gekauft und erhalten** haben (aus dem Journal); Einladung per Mail 14 Tage nach Zustellung |
| Echtheit | Seit der EmpCo-Umsetzung muss der Shop angeben, **ob und wie** er die Echtheit prüft: Hinweis „Nur Käufer dieses Artikels können bewerten“ an jeder Bewertung („verifizierter Kauf“) |
| Veröffentlichung | **alle** Bewertungen, auch negative; gelöscht wird nur Rechtswidriges (Beleidigung, Personendaten, Werbung) nach festen Regeln, die öffentlich sind ([24](24-rechtstexte.md)); keine gekauften Bewertungen, keine Gegenleistung |
| Antwort | PPC kann öffentlich antworten |
| Name | Vorname und Anfangsbuchstabe oder „Firmenkunde“; Kunde wählt |
| Journal | BEWERTUNG_ABGEGEBEN, BEWERTUNG_ENTFERNT (mit Grund) |

## Läger, Lagerorte, Verfügbarkeit (SV-16)

| Begriff | Bedeutung |
|---|---|
| **Lager** | Standort mit Anschrift: **derzeit genau eines (Pilgersdorf)**, bestätigt 8.12.2026; weitere anlegbar. Umlagerung mit Transit, Lagerwahl beim Versand und Inventur je Lager werden erst mit dem zweiten Lager gebaut (2 bis 3 Tage, [38](38-mehrere-laeger-aufwand.md)) |
| **Lagerort** | Platz im Lager (Regal, Fach), optional |
| **Externes Lager** | jeder **Distributor** ist ein externer Lagerort; Bestand und Lieferzeit kommen aus seinem Feed |
| Verfügbarkeit | je Artikel: eigener Bestand je Lager, reserviert, frei; externer Bestand je Distributor mit Lieferzeit; die Lieferprognose ([07](07-import-preis.md)) nimmt die schnellste Quelle |
| Umlagerung | zwischen Lägern mit Scan; Journal UMLAGERUNG |
| Seriennummer | jede Einheit hat genau einen Lagerort; Wareneingang bucht in einen Lagerort |

## Zusatzleistungen (SV-17)

**Gleicher Ablauf wie Zubehör (SV-10, Vorgabe 8.12.2026):** Zubehör und Zusatzleistungen sind zwei Arten derselben **Ergänzung**. Der Admin legt sie je Artikelgruppe oder Artikel an, die KI schlägt aus dem Kaufverhalten weitere vor (nur als Vorschlag in der Admin-App, [34](34-ki-lokal.md)), und die Produktseite, der Warenkorb und die Angebote zeigen beide im selben Block „passt dazu“. Pflicht-Leistungen (Punkt 2) erscheinen dort als enthalten und nicht abwählbar.

1. Jeder Artikel kann **Zusatzleistungen** haben, gepflegt je Artikelgruppe mit Ausnahmen je Artikel. Beispiele: Toner → Einbau, Entsorgung der leeren Kartusche, Druckerreinigung; Monitor → Aufstellung, Kalibrierung; Netzwerk → Einrichtung; Papier → keine.
2. **Drucker, PCs, Laptops und Server gibt es nur komplett**: Einrichtung und **Lieferung vor Ort** sind nicht abwählbar; die Einrichtung ist im Preis enthalten, die Zustellkosten folgen seit 7.12.2026 für Laufkundschaft der **Zustellstaffel**; Kunden mit Abnahmevertrag zahlen keine Zustellkosten ([09](09-lieferung.md), O-72). Dazu optionale Zusatzleistungen (z. B. Datenübernahme, Schulung, Altgerät mitnehmen, Datenlöschung).
3. Zusatzleistungen sind Positionen mit eigener Artikelnummer, Preis netto zzgl. USt (Stundensatz 105 € oder Pauschale), erscheinen auf der Rechnung und werden über die Zeiterfassung der Zustellseite nachgewiesen.
4. „Vor Ort“ heißt Lieferung durch PPC selbst. Diese Geräte sind daher nur im Zustellgebiet bestellbar (rund 200 Straßenkilometer oder 2,5 Stunden Fahrzeit, [01](01-anforderungen.md)); außerhalb führt der Shop zur Angebotsanfrage (O-68 geklärt).

## Abläufe sichtbar machen (SV-19)

Jeder Ablauf (Bestellung, Zahlung, Freigabe, Lieferung, Rücktritt, Rückgabe, Mahnung, Abo, Angebot …) ist im Code als **Zustandsmodell** beschrieben (Zustände, Übergänge, Auslöser, Mails, Journal-Ereignisse). Aus dieser einen Beschreibung entstehen beim Bauen:
- die Ablaufansicht in der Admin-App (Diagramm und Liste der Schritte),
- die Dokumentation im Repository,
- die Testfälle für alle Übergänge.

Dadurch kann die Dokumentation nie vom Code abweichen. Ändern durch den Admin ist vorerst nicht vorgesehen.

## Sprachen (SV-14)

Entscheidung Wolfgang Preier vom 23.12.2026, am selben Tag erweitert: alle lebenden europäischen Sprachen, ohne Bulgarisch und Griechisch wegen der Schriftzeichen und ohne Esperanto und Latein. Umgesetzt sind 31 Sprachen: die 22 Amtssprachen der EU in lateinischer Schrift, dazu Norwegisch, Isländisch, Luxemburgisch, Albanisch, Bosnisch, Serbisch (lateinisch), Türkisch, Katalanisch und Galicisch.

Nicht enthalten sind Sprachen in anderer Schrift (zum Beispiel Ukrainisch, Mazedonisch) und kleinere Regionalsprachen (zum Beispiel Baskisch, Walisisch). Die kleineren Regionalsprachen sind eine Annahme und lassen sich ergänzen.

| Bereich | Stand PPCShop 0.8.31 |
|---|---|
| Testshop, Siegel-Seite, Administration | in allen 31 Sprachen übersetzt |
| Programmmeldungen, Belege mit E-Rechnung | Deutsch und Englisch |

Vor dem Verkauf in einer Sprache müssen Muttersprachler die Übersetzungen prüfen. Journal, Hash-Vertrag und Siegel werden nicht übersetzt. Einzelheiten und Abgrenzung: [Sprachen im Repository PPCShop](https://github.com/WPreier/PPCShop/blob/main/docs/sprachen.md).

## Betriebszeiten (SV-21)

| Punkt | Festlegung |
|---|---|
| Shop | 24 Stunden, 7 Tage |
| Persönlich | Montag bis Freitag an Werktagen, 9 bis 17 Uhr; Anzeige im Fuß jeder Seite und in der App („Jetzt erreichbar“ bzw. „ab Montag 9 Uhr“) |
| Außerhalb | KI-Suche beantwortet Fragen; Anliegen werden als Ticket aufgenommen; ab Telefon- und WhatsApp-Agent 24 × 7 |
| Betriebsurlaub | in der Admin-App eintragen; verschiebt die Lieferprognose und zeigt einen Hinweis; Bestellungen bleiben möglich |

## Lieferadressen und Packstationen (SV-23)

Beliebig viele Lieferadressen je Konto (bei Firmen je Standort). **Packstationen und Abholstellen** sind als Lieferadresse für **Paketversand** möglich. Für Artikel mit Einrichtung und Lieferung vor Ort (SV-17) und für die Übergabe mit Unterschrift sind sie nicht wählbar.

## Grundpreis (SV-24)

Derzeit kein Grundpreis. Hinweis: Wird Ware nach Länge oder Menge verkauft (z. B. Kabel als Meterware, Toner in Packungen mit verschiedenem Inhalt), verlangt das Preisauszeichnungsgesetz den Grundpreis. Das Katalogfeld ist vorgesehen; die Seitenvorlage zeigt ihn, sobald er gepflegt ist.

Szenarien: VK-01 bis VK-20 in [tests/szenarien.md](../tests/szenarien.md).

<!-- Co-author: OpenAI Codex -->
