# 47 Abläufe und Rückfälle (Katalog aller Workflows)

Die in A-09 gezeigte Stripe-Variante ist ein Beispiel für Phase 3. Für Zugänge, alternative Zahlarten und Grenzwerte gilt [53](53-vertriebsphasen.md). Bei jedem erneuten Versuch neu prüfen, Fristen und Erstattungen anbieterbezogen behandeln.

> **Neu in 1.0.14 (Vorgabe Wolfgang Preier, 9.12.2026, 00:10):** Jeder Ablauf im Shop wird hier mit seinem **Rückfall** beschrieben: was passiert, wenn der Kunde abbricht, wenn eine Zeit abläuft, wenn ein Fehler auftritt, und wie der Ablauf **ordnungsgemäß abgeschlossen** wird. Die Kasse (A-05) ist das ausführlichste Beispiel, weil sich dort alle Regeln treffen. Die anderen Kapitel beschreiben *was* ein Ablauf tut; dieses Kapitel beschreibt *wie er sauber endet*. Wo sich ein Kapitel und dieses Kapitel widersprechen, gilt dieses Kapitel; der Widerspruch ist ein Fehler und wird in der nächsten Fassung behoben.

![Übersicht der Abläufe](../diagramme/12_ablaeufe_uebersicht.png)

## 1. Begriffe

| Begriff | Bedeutung |
|---|---|
| **Ablauf** (Workflow) | eine Folge von Schritten mit einem klaren Anfang (Auslöser) und einem klaren Ende (Abschluss). Jeder Ablauf hat eine Nummer **A-xx**. |
| **Zustand** | wo ein Ablauf gerade steht, z. B. „Zahlung ausstehend“. Zustände stehen in PostgreSQL, nie nur im Browser oder im Arbeitsspeicher eines Dienstes. |
| **Übergang** | der Wechsel von einem Zustand in den nächsten. Jeder fachlich wichtige Übergang ist ein Journal-Ereignis ([06](06-journal.md)). |
| **Rückfall** (Fallback) | der vorher festgelegte Weg, wenn der normale Weg nicht weitergeht. Es gibt vier Arten (siehe unten). |
| **Ausgleich** (Kompensation) | ein Schritt, der einen früheren Schritt fachlich aufhebt, ohne ihn zu löschen: eine Stornierung hebt eine Bestellung auf, eine Gutschrift hebt eine Rechnung auf. Das Journal wird nie geändert, nur ergänzt. |
| **Frist** | eine Zeitgrenze, nach der ein Ablauf von selbst weitergeht (z. B. Reservierung freigeben). Fristen prüft der Fristenlauf in ppc-core jede Minute. |
| **Aufgabe** | ein Eintrag in „Meine Aufgaben“ der Admin-App ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 7), wenn ein Mensch entscheiden muss. |

### Die vier Arten von Rückfällen

| Art | Kurzzeichen | Beispiel | Grundsatz |
|---|---|---|---|
| **Abbruch** durch Kunden oder Mitarbeiter | **AB** | Kunde schließt die Zahlungsseite, klickt „Bestellung zurückziehen“ | Was noch nicht verbindlich ist, verschwindet ohne Spuren im Journal; was verbindlich ist, wird ausgeglichen (Storno, Gutschrift), nie gelöscht. |
| **Zeitüberschreitung** | **ZU** | Kunde zahlt nicht binnen 24 h; Partner antwortet nicht binnen 30 s | Jeder wartende Zustand hat eine Frist und eine festgelegte Folge. Kein Zustand wartet ewig. |
| **Fehler** | **FE** | Preis hat sich geändert, Bank lehnt ab, Server fällt aus | Unterschieden wird **fachlich** (der Kunde kann etwas tun), **Partner** (Bank, Stripe, Paketdienst) und **technisch** (eigener Dienst). Fachliche Fehler sieht der Kunde mit Lösungsweg; technische nie als Rohtext. |
| **Ordnungsgemäßer Abschluss** | **OK** | Ware übergeben, Rechnung bezahlt, Daten archiviert | Ein Ablauf ist erst fertig, wenn alle Teilzustände der Auftragsakte ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 6) einen Endzustand haben und Reservierungen, Sperren und Fristen aufgeräumt sind. |

![Rückfall-Muster für jeden Ablauf](../diagramme/15_rueckfall_muster.png)

## 2. Grundregeln für jeden Ablauf

Diese Regeln gelten immer. Bei den einzelnen Abläufen steht nur noch, was davon abweicht oder dazukommt.

| Nr. | Regel | Warum |
|---|---|---|
| G-01 | **Jeder Schritt ist wiederholbar** (idempotent). Ein Schritt hat einen Schlüssel; wird er doppelt ausgelöst (Doppelklick, doppelter Webhook, Neustart), entsteht nichts doppelt. Die Eindeutigkeit sichern UNIQUE-Regeln in PostgreSQL ([40](40-ausfallmodell-integritaet.md)). | Netze und Menschen wiederholen Dinge. |
| G-02 | **Geschäftsdaten und Journal-Ereignis in derselben Transaktion** (`journal.buchen()`, [06](06-journal.md)). Entweder beides oder nichts. | Kein Zustand ohne Nachweis, kein Nachweis ohne Zustand. |
| G-03 | **Äußere Wirkungen in drei Schritten:** `beabsichtigt` → Aufruf beim Partner mit Schlüssel → `bestätigt` oder `abgelehnt`. Bleibt die Antwort aus, heißt der Zustand `unklar`. Ein **Abgleichlauf** fragt beim Partner nach; es wird **nie blind wiederholt**. Nach 24 h ohne Klärung entsteht eine Aufgabe ([40](40-ausfallmodell-integritaet.md)). | Geld und Pakete darf es nicht doppelt geben. |
| G-04 | **Jede Reservierung hat ein Ablaufdatum** (Ware, Gutschein, Aktionscode, Budget, Lieferfenster). Der Fristenlauf gibt abgelaufene Reservierungen frei und schreibt das Ereignis. | Sonst blockieren verlassene Vorgänge Ware und Geld. |
| G-05 | **Der Kunde sieht immer, wo er steht und was als Nächstes kommt** (Konto → „Meine Bestellungen“, Auftragsakte). Jede Mail verweist auf diese Seite. | Unklarheit erzeugt Anrufe und Misstrauen. |
| G-06 | **Abbrechen ist immer möglich, solange nichts unterwegs ist**, und der Knopf heißt klar, was er tut („Bestellung zurückziehen“, „Rücksendung abbrechen“). | Kundenfreundlich und rechtlich sauber. |
| G-07 | **Bei Schreibstopp** ([40](40-ausfallmodell-integritaet.md)) bleibt jeder Ablauf in seinem letzten gespeicherten Zustand stehen. Lesen geht weiter, Schreiben wird mit einem freundlichen Hinweis abgelehnt („Wir speichern gerade nichts. Ihr Warenkorb bleibt erhalten.“). Nach dem Ende laufen Fristen weiter; Fristen, die während des Stopps abgelaufen wären, werden um die Dauer des Stopps verlängert. | Kein Kunde verliert etwas, weil PPC einen Fehler hat. |
| G-08 | **Neu prüfen statt vertrauen:** Bevor ein Schritt etwas Verbindliches tut (bestellen, freigeben, zahlen, versenden), prüft er die Regeln **neu** mit den aktuellen Daten, nicht mit dem, was vorher angezeigt wurde. Ergebnis anders → der Mensch entscheidet neu. | Zwischen Anzeigen und Klicken kann sich alles ändern. |
| G-09 | **Ein Mensch, wenn die Maschine nicht weiter weiß:** Jeder Ablauf endet im schlimmsten Fall als Aufgabe für einen Admin, nie in einem stillen Hängenbleiben. | Wolfgang will alles an einem Ort sehen. |
| G-10 | **Mitteilungen sind selbst ein Ablauf (A-28):** „angenommen“ ist nicht „zugestellt“. Rechtlich wichtige Mitteilungen liegen zusätzlich im Konto. | Mails gehen verloren. |
| G-11 | **Jede Admin-Entscheidung ist ein offener Punkt** (neu 1.0.18, [48](48-admin-aufgaben-lager-lieferanten.md)): Wartet ein Ablauf auf einen Admin, steht er auf der Seite „Offene Punkte“ und als Ticket im IT-Ticketsystem (IT-Ticket-ID mit Link bei jeder Admin-Aktion; Ticket wird automatisch geschlossen, sobald im Shop erledigt), mit Frist und dem, was nach der Frist automatisch passiert. „Aufgabe“ heißt in diesem Kapitel immer ein solcher offener Punkt. | Nichts bleibt liegen, weil es niemand gesehen hat. |

### Zeitgrenzen auf einen Blick

**Entschieden 9.12.2026, 01:04 (Wolfgang Preier, O-91).** Werte mit „Vorschlag“ warten noch auf eine Bestätigung.

| Zeitgrenze | Wert | Folge bei Ablauf | Ablauf |
|---|---|---|---|
| Sitzung | **solange sie aktiv ist**, **höchstens 12 h** (O-91, präzisiert 9.12.2026 01:59): Sie endet beim Abmelden, wenn der Server das Ende erkennt (Abschiedssignal ohne Folgeanfrage binnen 2 min, oder 1 h ohne Lebenszeichen, O-98) oder nach 12 h | **Warenkorb wird mit der Sitzung gelöscht**; erneute Anmeldung mit Passkey; Bestelllisten bleiben im Konto | A-03 |
| Warenkorb | **gehört zur Sitzung** und endet mit ihr (höchstens 12 h); Preise werden bei jedem Öffnen neu berechnet | gelöscht; wer etwas aufheben will, legt es in eine Bestellliste | A-04 |
| Warenkorb-Link aus MCP oder Mail-Bestellung | 7 Tage ([04](04-dienste-api-mcp.md)) | Link ungültig, Inhalt bleibt als Bestellliste „Entwurf“ im Konto | A-04, A-24 |
| **Kassenstand** (geprüfte Fassung des Warenkorbs) | **30 min** | beim nächsten Klick neue Prüfkette, Unterschiede werden angezeigt | A-05 |
| Stripe-Zahlungsseite | **30 min** (kürzeste Zeit, die Stripe erlaubt [T-14]) | Sitzung verfällt, Kunde kann neu zahlen oder Zahlart wechseln | A-09 |
| Bestellung mit Online-Zahlung, nicht bezahlt | **24 h** | Bestellung erlischt, Reservierungen frei | A-06, A-09 |
| Vorkasse per Überweisung | **3 Werktage**, Erinnerung nach 2 Werktagen | Bestellung erlischt, späte Zahlung → Guthaben | A-10 |
| Firmenfreigabe | Erinnerung nach 2 Werktagen, verfällt nach 14 Tagen ([35](35-verkauf-firmenfunktionen.md)) | Bestellung erlischt | A-07 |
| PPC-Bestellfreigabe | **2 Werktage**: nach 1 Werktag Aufgabe „dringend“, nach 2 Werktagen erlischt die Bestellung | Bestellung erlischt, Kunde informiert | A-08 |
| Partner-Aufruf (Stripe, Bank, Paketdienst) | 30 s je Aufruf, danach `unklar` | Abgleichlauf alle 5 min, nach 24 h Aufgabe | G-03 |
| Angebot | 14 Tage ([42](42-geschaeftsregeln-ablaeufe.md)) | ANGEBOT_ABGELAUFEN | A-23 |
| Rücktrittsfrist Privat | 14 Tage ab Übergabe (§ 11 FAGG) | Rücktritt nur noch als Kulanz | A-18 |
| Erstattung nach Rücktritt | spätestens 14 Tage (§ 14 FAGG) | Aufgabe „Frist läuft ab“ 3 Tage vorher | A-20 |
| Mahnstufen | Tag 3, 14, 28, 35 ([08](08-zahlung.md)) | nächste Stufe, dann Kundensperre | A-21 |
| Rückgabe angemeldet, Ware nicht abgegeben | **30 Werktage, höchstens 7 Wochen** | Rückgabe erlischt, Kunde informiert | A-19 |
| Zustellversuch erfolglos | **2 Versuche**, dann Abholung im Büro oder Paket | A-15 Rückfall | A-15 |

## 3. Übersicht aller Abläufe

| Nr. | Ablauf | Auslöser | Ergebnis | Hauptkapitel | Grafik |
|---|---|---|---|---|---|
| A-01 | Registrierung | Kunde füllt Formular aus | Konto (unbestätigt) | [20](20-kundenkonto.md) | [12](../diagramme/12_ablaeufe_uebersicht.png) |
| A-02 | Kontobestätigung | Kunde wählt Weg (Admin, WhatsApp, UID, KI-Anruf) | Konto bestätigt | [35](35-verkauf-firmenfunktionen.md) | [12](../diagramme/12_ablaeufe_uebersicht.png) |
| A-03 | Anmeldung und Sitzung | Kunde meldet sich an | Sitzung | [20](20-kundenkonto.md), [14](14-sicherheit-pqc.md) | – |
| A-04 | Warenkorb | Artikel hinzufügen | geprüfter Warenkorb | [35](35-verkauf-firmenfunktionen.md), [42](42-geschaeftsregeln-ablaeufe.md) | [13](../diagramme/13_kasse_ablauf.png) |
| **A-05** | **Kasse (Checkout)** mit Prüfkette K-01 bis K-20 | „Zur Kasse“ | Bestellung eingegangen | dieses Kapitel | [13](../diagramme/13_kasse_ablauf.png), [14](../diagramme/14_kasse_preisaenderung.png) |
| A-06 | Bestellung annehmen | Bestellbutton | Auftrag angenommen oder erloschen | [42](42-geschaeftsregeln-ablaeufe.md) | [16](../diagramme/16_bestellung_zustaende.png) |
| A-07 | Firmenfreigabe (Budget) | Budget überschritten oder Budget 0 | freigegeben oder abgelehnt | [35](35-verkauf-firmenfunktionen.md) | [18](../diagramme/18_freigaben.png) |
| A-08 | PPC-Bestellfreigabe (Bestellgrenze) | kumulierte Grenze überschritten | freigegeben oder abgelehnt | [08](08-zahlung.md) | [18](../diagramme/18_freigaben.png) |
| A-09 | Online-Zahlung gemäß [53](53-vertriebsphasen.md) | Kreditkarte (Firmen) oder Karte, Klarna, PayPal (Private) über Stripe je Phase | Zahlung eingegangen | [08](08-zahlung.md) | [17](../diagramme/17_zahlung_online.png) |
| A-10 | Überweisung, Vorkasse und Rechnung | Bestellung mit Überweisung | Zahlung gutgeschrieben | [08](08-zahlung.md) | [17](../diagramme/17_zahlung_online.png) |
| A-11 | SEPA-Lastschrift (Mandat, Einzug, Rücklastschrift) | Mandat, fällige Forderung | Einzug gutgeschrieben | [08](08-zahlung.md) | – |
| A-12 | Kundenguthaben | Gutschrift, Überzahlung | ausgezahlt oder verrechnet | [10](10-rueckgaben-guthaben.md) | [19](../diagramme/19_rueckgabe_erstattung.png) |
| A-13 | Beschaffung beim Distributor | Auftrag ohne eigenen Bestand | Ware unterwegs | [07](07-import-preis.md), [42](42-geschaeftsregeln-ablaeufe.md) | – |
| A-14 | Wareneingang und Eingangskontrolle | Lieferung kommt an | Bestand gebucht | [07](07-import-preis.md) | – |
| A-15 | Zustellung mit eigener Tour | Ware bereit, Lieferart Zustellung | übergeben | [09](09-lieferung.md) | – |
| A-16 | Paketversand | Ware bereit, Lieferart Paket | zugestellt | [09](09-lieferung.md) | – |
| A-17 | Rechnung und E-Rechnung | Lieferung bzw. Leistung | Rechnung zugestellt | [12](12-buchfuehrung-bmd.md) | – |
| A-18 | Widerruf (Rücktritt nach FAGG) | Widerrufsbutton, Mail, Brief | Rücktritt erfasst | [10](10-rueckgaben-guthaben.md) | [19](../diagramme/19_rueckgabe_erstattung.png) |
| A-19 | Rückgabe und Reklamation | Kunde meldet Rückgabe | Ware zurück, geprüft | [10](10-rueckgaben-guthaben.md) | [19](../diagramme/19_rueckgabe_erstattung.png) |
| A-20 | Erstattung | Rücktritt, Rückgabe, Storno nach Zahlung | Geld beim Kunden | [08](08-zahlung.md), [42](42-geschaeftsregeln-ablaeufe.md) | [19](../diagramme/19_rueckgabe_erstattung.png) |
| A-21 | Mahnung und Kundensperre | Forderung fällig und offen | bezahlt, gesperrt oder abgeschrieben | [08](08-zahlung.md) | [20](../diagramme/20_mahnung_sperre.png) |
| A-22 | Abo und Hosting: Abschluss, Abrechnung, Änderung, Kündigung | Vertrag | Vertrag beendet | [19](19-abos-hosting.md) | [21](../diagramme/21_vertrag_abo.png) |
| A-23 | Angebot (Anfrage, Erstellung, Annahme) | „Angebot anfordern“ | Angebot angenommen oder abgelaufen | [35](35-verkauf-firmenfunktionen.md) | – |
| A-24 | Schnellbestellung (Mail, CSV, API) | Mail, Datei, API-Aufruf | Warenkorb-Entwurf | [35](35-verkauf-firmenfunktionen.md) | – |
| A-25 | Import und Preisänderung | Preisliste des Distributors | neuer Preis veröffentlicht | [07](07-import-preis.md) | [06](../diagramme/06_import_preis.png) |
| A-26 | Manuelle Preisfreigabe | Preis außerhalb der Schutzregel | freigegeben oder verworfen | [07](07-import-preis.md), [41](41-architektur-sicherheit-pruefung.md) | [06](../diagramme/06_import_preis.png) |
| A-27 | Monatsabschluss und Übergabe an die Steuerberatung | Monatsende | BuErf-Paket übergeben | [12](12-buchfuehrung-bmd.md) | [08](../diagramme/08_bmd_uebergabe.png) |
| A-28 | Mitteilungen (Mail, Konto, WhatsApp) | jedes Ereignis mit Mitteilung | zugestellt oder Aufgabe | [11](11-support-nachverfolgung.md), [42](42-geschaeftsregeln-ablaeufe.md) | – |
| A-29 | Schreibstopp und Wechsel des Schreibknotens | D2 nicht synchron, D1 ausgefallen | wieder schreibfähig | [40](40-ausfallmodell-integritaet.md) | [22](../diagramme/22_schreibstopp.png) |
| A-30 | Release und Rückfall auf die Vorversion | erster Dienstag im Monat | neue Version läuft | [36](36-release-zyklus-rueckfall.md) | – |
| A-31 | Reklamation beim Lieferanten (RMA) | Defekt | Gutschrift, Tausch oder Ablehnung | [10](10-rueckgaben-guthaben.md) | – |
| A-32 | Datenlöschung und Aufbewahrung | Frist erreicht, Antrag | gelöscht oder gesperrt | [39](39-datenklassen-loeschung.md) | – |
| A-33 | Support-Ticket | Kunde schreibt | gelöst | [11](11-support-nachverfolgung.md) | – |
| A-34 | Schwachstelle (SW-xx) und Sicherheitsvorfall (VF-xx) | Meldung, Feed, Erkennung | behoben, gemeldet | [46](46-lieferkette-sicherheitsnachweise.md), [44](44-herstellerpflichten-konformitaet.md) | – |
| A-35 | Herstellerpflichten (H-xx) und Verpackung (P-xx) | Inverkehrbringen, Meldefristen | Nachweis abgelegt | [44](44-herstellerpflichten-konformitaet.md), [45](45-ppwr-verpackung.md) | – |
| A-36 | Inventur und Bestandskorrektur | Stichtag | Bestand bestätigt | [12](12-buchfuehrung-bmd.md) | – |

Die Abläufe A-34 und A-35 sind in ihren Kapiteln bereits mit Fristen und Rückfällen beschrieben; hier stehen nur die Verbindungen zu den anderen Abläufen.

## 4. Konto: A-01 Registrierung, A-02 Kontobestätigung, A-03 Anmeldung

### A-01 Registrierung

**Schritte:** (1) Formular mit Kontoart (Privat oder Firma), Name, Mail, Telefon, Anschrift, bei Firmen UID (optional); ALTCHA gegen Missbrauch. (2) Mail mit Bestätigungslink (Double-Opt-in, Link öffnet eine Seite mit Schaltfläche, erst der POST wirkt; [42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 9). (3) Anlage des ersten Zugangs: Passkey (bevorzugt) oder Passwort mit TOTP. (4) Konto besteht, **unbestätigt** (A-02).

| Rückfall | Was passiert |
|---|---|
| AB | Formular verlassen: nichts gespeichert. Mail-Link nicht geklickt: siehe ZU. |
| ZU | Bestätigungslink gilt 24 h (Vorschlag). Danach wird der Entwurf nach 7 Tagen gelöscht (Datenklasse „Entwurf“, [39](39-datenklassen-loeschung.md)); die Mail-Adresse ist wieder frei. |
| FE fachlich | Mail-Adresse schon vorhanden: Hinweis „Für diese Adresse gibt es schon ein Konto“ **erst in der Mail**, nicht im Formular (sonst lässt sich prüfen, wer Kunde ist). UID ungültig: Konto wird trotzdem angelegt, UID-Bestätigung (A-02 Weg 3) ist dann nicht möglich. |
| FE technisch | Mail nicht angenommen (A-28): Hinweis auf der Seite mit „Erneut senden“ (höchstens 3-mal je Stunde). |
| OK | KUNDE_ANGELEGT; Willkommensmail mit den Wegen der Bestätigung. |

### A-02 Kontobestätigung (SV-01)

**Schritte:** Kunde wählt einen Weg ([35](35-verkauf-firmenfunktionen.md)): Admin, WhatsApp-Code, UID (nur Firma, Stufe 2 mit Name und Anschrift) oder später KI-Anruf. **Ergebnis:** KONTO_BESTAETIGT mit Weg.

| Rückfall | Was passiert |
|---|---|
| AB | Kunde bricht den WhatsApp-Weg ab: Code verfällt nach 15 min, kann neu angefordert werden (höchstens 5 je Tag). |
| ZU | Unbestätigte Konten bleiben bestehen (Ansehen, Listen, Angebote gehen); nach 12 Monaten ohne Anmeldung Erinnerung, nach 24 Monaten Löschung ([39](39-datenklassen-loeschung.md)). |
| FE fachlich | WhatsApp-Nummer passt nicht zur Telefonnummer: Hinweis, Weg „Admin“ wird angeboten. UID-Abfrage nennt anderen Namen: keine Bestätigung, Aufgabe für Admin. |
| FE Partner | VIES nicht erreichbar: Wiederholung nach dem Muster G-03 (stündlich, 24 h), Kunde sieht „UID-Prüfung läuft“. |
| OK | KONTO_BESTAETIGT; Bestellbutton zeigt jetzt „Zahlungspflichtig bestellen“. |
| Widerruf der Bestätigung | Admin kann die Bestätigung zurücknehmen (z. B. Betrugsverdacht): KONTO_BESTAETIGUNG_ENTZOGEN. Offene Kassen fallen bei der Prüfkette (K-01) heraus; bereits eingegangene Bestellungen gehen in eine Aufgabe. |

### A-03 Anmeldung und Sitzung

**Schritte:** Passkey (WebAuthn) oder Passwort mit TOTP → Sitzung im Schema `kurz.sitzung` (UNLOGGED, [05](05-daten-postgresql.md)), Cookie `SameSite=Strict`, **ohne Ablaufdatum** (Sitzungscookie, der Browser löscht ihn beim Schließen).

**Wie der Server das Ende einer Sitzung erkennt (Vorgabe 9.12.2026, 01:59):**

1. **Abmelden:** sofort.
2. **Abschiedssignal (Normalfall):** Beim Verlassen einer Shopseite sendet der Browser ein kurzes Signal (`pagehide` mit `navigator.sendBeacon`). Folgt binnen **2 Minuten** keine weitere Anfrage dieser Sitzung (also kein Wechsel auf eine andere Shopseite), gilt die Sitzung als beendet (O-98, entschieden 9.12.2026 02:17).
3. **Lebenszeichen (Sicherheitsnetz):** Jede geöffnete Shopseite sendet alle 5 Minuten ein kleines Lebenszeichen (ohne JavaScript zählt jeder Seitenaufruf). Das Abschiedssignal ist nur „nach bestem Bemühen“ und fehlt bei Absturz, leerem Akku, Netzverlust oder wenn das Handy den Browser beendet. Bleibt jedes Lebenszeichen **1 Stunde** aus, gilt die Sitzung ebenfalls als beendet (O-98). Die Stunde ist bewusst großzügig: Handy-Browser frieren Tabs im Hintergrund ein, und ein kurzer Wechsel in eine andere App soll den Warenkorb nicht kosten.
4. **Höchstdauer:** 12 Stunden nach der Anmeldung, auch wenn der Browser die ganze Zeit offen ist.
5. **Technisch:** Datenbankwechsel (A-29) beendet alle Sitzungen.

In allen fünf Fällen löscht der Fristenlauf **Sitzung und Warenkorb gemeinsam**. Der Warenkorb enthält nie Reservierungen (die entstehen erst mit dem Bestellbutton), daher wird dabei nichts freigegeben. Eine schon abgeschickte Bestellung ist kein Warenkorb mehr und bleibt.

| Rückfall | Was passiert |
|---|---|
| AB | Abmelden löscht Sitzung und Warenkorb sofort. Vorher fragt der Shop, wenn der Warenkorb nicht leer ist: „Warenkorb als Bestellliste aufheben?“ |
| ZU | Abschiedssignal ohne Folgeanfrage binnen 2 min, 1 h ohne Lebenszeichen oder 12 h erreicht: Sitzung und Warenkorb werden gelöscht. Eine Viertelstunde vor Ablauf der 12 h zeigt eine offene Seite den Hinweis „Ihre Sitzung endet um … Uhr – Warenkorb als Bestellliste aufheben?“. Eine offene Kasse kann nicht mehr bestellt werden (der Kassenstand gehört zur Sitzung). |
| FE fachlich | Fünf falsche Versuche: 15 min Pause für dieses Konto und diese Adresse (sedat zählt zusätzlich je IP, [28](28-eingang-sedat-cluster.md)). Passkey verloren: Wiederherstellung nur über Admin nach Rückruf ([20](20-kundenkonto.md)). |
| FE technisch | Datenbank-Wechsel (A-29): UNLOGGED-Tabellen sind nach einem Wechsel leer, alle Kunden müssen sich neu anmelden; damit enden auch alle Warenkörbe. Das ist gewollt und wird auf der Statusseite erklärt; Bestelllisten bleiben. |
| OK | Anmeldung; keine Journal-Ereignisse (Sitzungen sind keine Geschäftsvorfälle), aber Sicherheitsprotokoll ([14](14-sicherheit-pqc.md)). |

## 5. A-04 Warenkorb

Der Warenkorb ist **noch kein Geschäftsvorfall**. Er gehört **zur Sitzung** (Tabelle `kurz.warenkorb` mit Verweis auf `kurz.sitzung`, gelöscht mit ihr, Vorgabe 9.12.2026) und steht nicht im Journal. Wer Artikel über das Ende der Sitzung hinaus oder auf einem anderen Gerät braucht, nutzt eine **Bestellliste** im Konto (SV-04); sie lässt sich mit einem Klick in den Warenkorb übernehmen.

**Schritte:** Artikel, Paket, Liste (`<Kundennummer>-L-n`), Gutschein, Aktionscode oder CSV hinzufügen. Bei jedem Hinzufügen berechnet ppc-core den **verbindlichen Preis** ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 3) und merkt sich Preis und Preisversion je Position („Preis beim Hinzufügen“). Jedes spätere Öffnen rechnet neu und zeigt Unterschiede an.

| Rückfall | Was passiert |
|---|---|
| AB | Position entfernen, Menge ändern, Warenkorb leeren (mit Rückfrage), in eine Liste verschieben. Keine Spuren im Journal. |
| ZU | Der Warenkorb endet mit der Sitzung (A-03). Gutscheine und Aktionscodes sind im Warenkorb **nicht reserviert**; reserviert wird erst mit dem Bestellbutton. |
| FE fachlich | Artikel nicht mehr erhältlich, gesperrt (Rückruf, [44](44-herstellerpflichten-konformitaet.md)) oder für die Kontoart nicht bestellbar (Pakete nur für Firmen): Position bleibt sichtbar, ausgegraut, mit Grund und Vorschlag (Nachfolger, ähnliche Artikel, auf Liste setzen). |
| FE technisch | ppc-core nicht erreichbar: die statische Seite zeigt den zuletzt veröffentlichten Preis mit Preisversion und dem Hinweis, dass in der Kasse neu gerechnet wird. |
| OK | Weiter zur Kasse (A-05). |

## 6. A-05 Kasse (Checkout) im Detail

![Ablauf der Kasse](../diagramme/13_kasse_ablauf.png)

Die Kasse ist der Ort, an dem aus einem unverbindlichen Warenkorb eine verbindliche Bestellung wird. Deshalb gilt hier die Regel G-08 („neu prüfen statt vertrauen“) besonders streng. Zwischen dem Öffnen der Kasse und dem Klick auf „Zahlungspflichtig bestellen“ können Minuten oder Stunden vergehen. In dieser Zeit kann sich ändern:

- der **Preis** eines Artikels (bis zu 10 Preisänderungen je Artikel und Tag aus den Distributor-Daten, [07](07-import-preis.md));
- die **Verfügbarkeit** und Lieferzeit (eigener Bestand von einer anderen Bestellung verbraucht, Distributor ausverkauft);
- die **Gültigkeit** eines Aktionscodes (z. B. `BlackFriday27` gilt bis Mitternacht), eines Gutscheins (in einem zweiten Fenster eingelöst) oder eines Angebots (Ablauf nach 14 Tagen);
- das **Budget** der Firma (ein Kollege hat inzwischen bestellt) und der Stand der **Bestellgrenze** (eine andere Bestellung ist inzwischen offen);
- der **Status des Kunden** (gesperrt nach Mahnung, Bestätigung entzogen, Mandat widerrufen);
- die **Steuer** (UID inzwischen ungültig, Lieferland geändert);
- die **Betriebszeiten** und freien Lieferfenster.

### 6.1 Der Kassenstand

Die Kasse arbeitet mit einem **Kassenstand**: einer geprüften, nummerierten Fassung des Warenkorbs mit allen Preisen, Kosten, Rabatten, Steuern, Zahlarten und Prüfergebnissen. Er hat eine **Versionsnummer** und eine **Prüfsumme** über alles, was der Kunde sieht.

1. Beim Öffnen der Kasse und nach jeder Änderung läuft die **Prüfkette** (6.2) und erzeugt einen neuen Kassenstand.
2. Die Seite zeigt genau diesen Kassenstand. Das Formular des Bestellbuttons trägt Versionsnummer und Prüfsumme.
3. Beim Klick auf **„Zahlungspflichtig bestellen“** läuft die Prüfkette **noch einmal**, in derselben Datenbank-Transaktion, in der die Bestellung angelegt wird. Budget, Bestellgrenze, Gutschein und Bestand werden dabei mit Zeilensperren (`SELECT … FOR UPDATE`) gelesen, damit zwei gleichzeitige Bestellungen dasselbe Budget nicht doppelt verbrauchen.
4. **Stimmt die neue Prüfsumme mit der angezeigten überein**, entsteht die Bestellung (A-06).
5. **Weicht sie ab**, entsteht **keine** Bestellung. Der Kunde sieht den neuen Kassenstand mit allen Unterschieden markiert (6.3) und entscheidet neu. Ein stilles Anpassen gibt es nicht, auch nicht zugunsten des Kunden, wenn sich dadurch an anderer Stelle etwas ändert.
6. Ein Kassenstand gilt 30 min (O-91). Ein älterer Kassenstand wird beim Klick immer neu berechnet, auch wenn sich nichts geändert hätte; der Kunde merkt davon nur etwas, wenn es Unterschiede gibt.

Rechtlicher Hintergrund: Unmittelbar vor der Bestellung müssen Verbraucher die wesentlichen Merkmale, den **Gesamtpreis** einschließlich Steuern und aller Liefer- und sonstigen Kosten klar sehen, und der Bestellbutton muss eindeutig auf die Zahlungspflicht hinweisen (§ 8 Abs 1 und 2 FAGG, Art. 8 Abs. 2 Verbraucherrechte-Richtlinie 2011/83/EU). Ein Preis, der sich nach dem Klick ändert, wäre nicht der angezeigte Gesamtpreis. Der Kassenstand stellt sicher, dass der Kunde genau das bestellt, was er gesehen hat. Bei Firmen gilt dieselbe Technik, weil sie Streit vermeidet.

### 6.2 Die Prüfkette K-01 bis K-20

Die Prüfkette läuft **immer vollständig und immer in dieser Reihenfolge**. Spätere Schritte hängen von früheren ab (eine Preisänderung ändert den Warenwert, der Warenwert die Lieferkosten, die Lieferkosten den Gesamtbetrag, der Gesamtbetrag Budget und Bestellgrenze). Deshalb wird nach jeder Entscheidung des Kunden die **ganze** Kette neu gerechnet, nicht nur der betroffene Schritt.

Jeder Schritt liefert eines von fünf Ergebnissen:

| Ergebnis | Bedeutung | Bestellbutton |
|---|---|---|
| **in Ordnung** | nichts zu tun | aktiv |
| **Hinweis** | der Kunde soll es sehen, muss aber nichts tun (z. B. Preis gesunken, Gesamtbetrag dadurch niedriger) | aktiv |
| **Bestätigung nötig** | der Kunde muss sich entscheiden (z. B. Preis gestiegen) | aus, bis entschieden |
| **Hindernis** | so geht es nicht (z. B. Konto gesperrt, Artikel nicht lieferbar) | aus, mit Grund und Lösungsweg |
| **Umleitung** | die Bestellung geht, braucht danach aber eine Freigabe | aktiv, mit Hinweis „Freigabe nötig“ |

| Nr. | Prüfung | Grundlage | Mögliche Ergebnisse |
|---|---|---|---|
| K-01 | **Konto:** bestätigt (SV-01), nicht gesperrt (Kundensperre, A-21), Benutzer darf bestellen (Rolle nicht Leser oder Buchhaltung) | [35](35-verkauf-firmenfunktionen.md), [08](08-zahlung.md), [20](20-kundenkonto.md) | Hindernis mit Weg zur Bestätigung bzw. zur offenen Rechnung |
| K-02 | **Artikel bestellbar:** aktiv, nicht gesperrt (Rückruf, Sicherheitswarnung, [44](44-herstellerpflichten-konformitaet.md)), für die Kontoart erlaubt (Pakete nur Firma) | [07](07-import-preis.md), [10](10-rueckgaben-guthaben.md) | Hindernis je Position |
| K-03 | **Preis je Position** neu von ppc-core, verglichen mit dem zuletzt angezeigten Preis | [42](42-geschaeftsregeln-ablaeufe.md) | Hinweis (gesunken) oder Bestätigung nötig (gestiegen), siehe 6.3 |
| K-04 | **Angebotspreis:** Positionen aus einem Angebot behalten ihren Preis bis zum Ablauf (14 Tage); ist das Angebot inzwischen abgelaufen, gilt der Listenpreis | [42](42-geschaeftsregeln-ablaeufe.md), A-23 | Bestätigung nötig |
| K-05 | **Menge:** Höchstmenge je Artikel und Kunde, Verpackungseinheit, Mindestmenge | [08](08-zahlung.md) | Bestätigung nötig (Menge wird auf das Erlaubte gesetzt) |
| K-06 | **Staffelpreis** (ab 11 Stück): Menge geändert → Staffel neu | [35](35-verkauf-firmenfunktionen.md) | Hinweis oder Bestätigung |
| K-07 | **Verfügbarkeit und Lieferzeit:** eigener Bestand frei, sonst Lieferant laut Auswahlregel mit Kategorien; Lagerregel des Artikels („Mindestlager“ oder „extern genügt“); zugesagter Termin noch haltbar | [48](48-admin-aufgaben-lager-lieferanten.md), Abschnitte 3 und 4 | Hinweis (später lieferbar) oder Bestätigung (Termin nicht mehr haltbar, Teillieferung?) |
| K-08 | **Pflicht-Zusatzleistungen:** Drucker, PC, Laptop, Server nur mit Einrichtung und Zustellung vor Ort | [09](09-lieferung.md) | Hindernis, wenn entfernt; Hinweis, wenn automatisch ergänzt |
| K-09 | **Aktionscode:** gültig (Zeitraum, Mindestwert, ausgenommene Artikel), höchstens einer je Bestellung | [35](35-verkauf-firmenfunktionen.md) | Bestätigung nötig, wenn abgelaufen oder Mindestwert unterschritten |
| K-10 | **Gutscheine:** noch nicht eingelöst, Restwert | [35](35-verkauf-firmenfunktionen.md) | Bestätigung nötig |
| K-11 | **Mindestdeckungsbeitrag** 5 % nach allen Vergünstigungen | [42](42-geschaeftsregeln-ablaeufe.md), O-83 | bei Unterschreitung: Aktionscode wirkt nur bis zur Grenze (Hinweis); nie ein Hindernis für den Kunden |
| K-12 | **Lieferart nach Zustellstaffel:** Warenwert unter 100 € → Paket; ab 100/200/500 € Zustellung frei bis 30/60/150 min Fahrzeit; Abnahmevertrag 0 € | [09](09-lieferung.md) | Bestätigung nötig, wenn sich Lieferart oder Lieferkosten ändern |
| K-13 | **Zustellgebiet** (bis 2,5 h Fahrzeit) und **Lieferadresse** (Packstation nur bei Paket) | [09](09-lieferung.md), [35](35-verkauf-firmenfunktionen.md) | Hindernis mit Vorschlag (andere Adresse, Paket) |
| K-14 | **Lieferkosten** neu berechnet (Paket 25 € + 10 €/kg; Fahrzeit über der Freigrenze 50 €/h je angefangene 15 min) | [09](09-lieferung.md) | Bestätigung nötig, wenn höher |
| K-15 | **Lieferfenster und Betriebszeiten:** gewählter Termin noch frei | [35](35-verkauf-firmenfunktionen.md) | Bestätigung (neuer Termin wählen) |
| K-16 | **Steuer:** Leistungsort, UID gültig (Stufe 2), OSS-Satz des Lieferlands | [12](12-buchfuehrung-bmd.md) | Bestätigung nötig, wenn sich der Bruttobetrag ändert |
| K-17 | **Zahlarten:** nach [53](53-vertriebsphasen.md) für Phase, Kundengruppe und Bruttoauftragswert zugelassen, bei Karte, Klarna und PayPal über Stripe anfangs maximal 100.000 Cent; Überweisung und SEPA ohne Online-Limit auch bei Sofortannahme (Rechnung nur nach Freigabe, Lastschrift nur mit gültigem Mandat), **Zahlart-Rabatt** neu | [08](08-zahlung.md) | Bestätigung nötig, wenn die gewählte Zahlart wegfällt oder der Rabatt sich ändert |
| K-18 | **Budget der Firma** (Budget 0, je Mitarbeiter, je Firma und Monat) | [35](35-verkauf-firmenfunktionen.md), A-07 | Umleitung „Firmenfreigabe nötig“ |
| K-19 | **Bestellgrenze von PPC** kumuliert (offene Bestellungen + offene Forderungen + dieser Kassenstand, Standard 1.000 €); **entfällt bei Kunden mit Sofortannahme** (O-92), K-17 bleibt zwingend | [08](08-zahlung.md), [42](42-geschaeftsregeln-ablaeufe.md), A-08 | Umleitung „Freigabe durch PPC nötig“ |
| K-20 | **Pflichtinformationen vollständig:** AGB, Rücktrittsbelehrung (Privat), Vertragsunterlagen für Abo und Hosting, Zustimmung zum vorzeitigen Beginn (§ 18 FAGG) wo nötig | [24](24-rechtstexte.md), [19](19-abos-hosting.md) | Bestätigung nötig (Häkchen) |

**Wichtig bei Preissenkungen:** Ein niedrigerer Artikelpreis ist nicht immer günstiger für den Kunden. Fällt der Warenwert dadurch unter 100 €, wechselt die Lieferart von „Zustellung frei“ auf „Paket 25 € + 10 €/kg“ (K-12, K-14), und der Gesamtbetrag kann **steigen**. Deshalb entscheidet nicht der einzelne Preis, sondern der **Gesamtbetrag und jede einzelne Kostenzeile**: Steigt irgendeine Zeile oder der Gesamtbetrag, braucht es eine Bestätigung; sinkt alles, genügt ein Hinweis.

![Preisänderung in der Kasse](../diagramme/14_kasse_preisaenderung.png)

### 6.3 Preisänderung in der Kasse: was der Kunde sieht und tun kann

Ändert sich ein Preis (K-03) oder eine andere Zeile, zeigt die Kasse über der Positionsliste einen deutlichen Kasten:

> **Seit Sie die Kasse geöffnet haben, hat sich etwas geändert.** Bitte prüfen Sie die markierten Zeilen. Es wurde noch nichts bestellt.

Jede geänderte Position zeigt **alten Preis (durchgestrichen), neuen Preis, Unterschied in Euro und Prozent** und den Grund, soweit bekannt („Preis des Lieferanten gestiegen“, „Aktion beendet“). Darunter stehen die **Folgen** in Klartext, z. B. „Durch die Änderung steigen die Lieferkosten von 0,00 € auf 35,00 €, weil der Warenwert unter 100 € fällt“ oder „Die Bestellung braucht jetzt die Freigabe Ihrer Firma, weil Ihr Monatsbudget überschritten wird“.

Der Kunde hat **je Position** und **für den ganzen Warenkorb** diese Möglichkeiten:

| Möglichkeit | Wirkung je Position | Wirkung für alles |
|---|---|---|
| **Neuen Preis annehmen** | Position bleibt, neuer Preis gilt | „Alle Änderungen annehmen“ |
| **Position löschen** | Position verschwindet aus dem Warenkorb | – |
| **In eine Bestellliste verschieben** | Position wandert in eine Merk- und Bestellliste (SV-04): bestehende Liste wählen oder neue Liste „Aus der Kasse vom <Datum>“; die Liste zeigt immer den aktuellen Preis | „Alles in eine Liste verschieben“ (Warenkorb danach leer) |
| **Menge ändern** | z. B. auf die Höchstmenge oder in eine günstigere Staffel | – |
| **Alles löschen** | – | Warenkorb leeren (mit Rückfrage „Wirklich alle Positionen entfernen?“) |
| **Angebot anfordern** | – | aus dem Kassenstand wird eine Angebotsanfrage (A-23); sinnvoll bei großen Beträgen, weil ein Angebot den Preis 14 Tage hält |

**Nach jeder Entscheidung läuft die ganze Prüfkette K-01 bis K-20 neu.** Das ist nötig, weil jede Entscheidung Folgen hat:

| Entscheidung des Kunden | Mögliche Folge, die neu geprüft wird |
|---|---|
| Position gelöscht oder verschoben | Warenwert sinkt → Zustellstaffel (K-12), Lieferkosten (K-14), Mindestwert des Aktionscodes (K-09), Staffelpreis anderer Positionen derselben Gruppe (K-06), Pflicht-Zusatzleistung ohne Hauptartikel (K-08: Einrichtung ohne Drucker wird mit entfernt, nach Rückfrage) |
| Neuen (höheren) Preis angenommen | Warenwert steigt → Budget (K-18), Bestellgrenze (K-19), Zahlart-Grenzen (K-17) |
| Menge geändert | Höchstmenge (K-05), Staffel (K-06), Verfügbarkeit (K-07), Gewicht und damit Paketkosten (K-14) |
| Alles in eine Liste verschoben | Warenkorb leer; Gutscheine und Aktionscode bleiben bis zum Ende der Sitzung im (leeren) Warenkorb gemerkt |

Erst wenn kein Schritt mehr „Bestätigung nötig“ oder „Hindernis“ meldet, wird der Bestellbutton aktiv. Ein Kreislauf ist ausgeschlossen, weil die Prüfkette nur vorwärts rechnet und Kundenentscheidungen die Zahl der offenen Punkte nur verkleinern.

### 6.4 Abbruch, Zeitüberschreitung und Fehler in der Kasse

| Fall | Art | Was passiert | Journal |
|---|---|---|---|
| Kunde verlässt die Kasse (Zurück, anderer Link) | AB | Nichts. Warenkorb bleibt in der Sitzung, Kassenstand verfällt. | – |
| Kunde schließt den Browser | AB | Sitzung endet 2 min nach dem Abschiedssignal (ohne Signal nach 1 h ohne Lebenszeichen); Warenkorb und Kassenstand werden gelöscht. | – |
| Kunde klickt „Warenkorb leeren“ | AB | Rückfrage, dann leer. | – |
| Sitzung endet (Abschiedssignal + 2 min, 1 h ohne Lebenszeichen oder 12 h) | ZU | Warenkorb gelöscht; nach erneuter Anmeldung leerer Warenkorb, Hinweis auf die Bestelllisten. | – |
| Kassenstand älter als 30 min | ZU | Klick auf den Bestellbutton rechnet neu; bei Unterschieden 6.3, sonst Bestellung. | – |
| Doppelklick oder zweimal abgeschickt | FE | Der Schlüssel des Kassenstands ist eindeutig (G-01): der zweite Klick zeigt dieselbe Bestellung. | einmal BESTELLUNG_EINGEGANGEN |
| Kasse in zwei Fenstern | FE | Beide Fenster haben denselben Warenkorb. Wer zuerst bestellt, gewinnt; das andere Fenster zeigt beim Klick „Dieser Warenkorb wurde soeben bestellt (Bestellung …)“. | einmal |
| Zwei Kollegen verbrauchen dasselbe Firmenbudget gleichzeitig | FE | Zeilensperre auf das Budget (6.1, Schritt 3): der zweite bekommt die Umleitung „Firmenfreigabe nötig“. | – |
| Gutschein in einem anderen Fenster eingelöst | FE | K-10 meldet „bereits eingelöst“, Bestätigung nötig. | – |
| Artikel wird während der Kasse gesperrt (Rückruf) | FE | K-02 Hindernis; Position kann gelöscht oder auf eine Liste verschoben werden. | – |
| ppc-core oder Datenbank kurz nicht erreichbar | FE technisch | Bestellbutton zeigt „Die Kasse ist gerade nicht verfügbar. Ihr Warenkorb bleibt erhalten.“ Nichts wird belastet, weil die Zahlungsseite erst **nach** der gespeicherten Bestellung entsteht. | – |
| Schreibstopp (A-29) | FE technisch | wie oben (G-07). | – |
| Bestellbutton geklickt, Antwort kommt nicht an (Netz weg) | FE | Kunde lädt neu oder öffnet „Meine Bestellungen“: die Bestellung ist da oder nicht; ein erneuter Klick erzeugt dank Schlüssel keine zweite. | höchstens einmal |

### 6.5 Was beim Klick auf „Zahlungspflichtig bestellen“ in einer Transaktion geschieht

1. Prüfkette K-01 bis K-20 neu, mit Zeilensperren auf Budget, Bestellgrenze, Gutscheine, Bestand.
2. Prüfsumme vergleichen; bei Abweichung: Abbruch der Transaktion, Anzeige 6.3.
3. Bestellung anlegen mit allen Positionen, Preisen, Kosten, Rabatten, Steuern und dem Kassenstand als unveränderlichem Anhang.
4. **Reservierungen** anlegen, jede mit Ablaufzeit (G-04): eigener Bestand, Gutscheinwert, Aktionscode-Nutzung, Budgetanteil, Lieferfenster.
5. Journal: BESTELLUNG_EINGEGANGEN (mit Prüfsumme des Kassenstands), bei Umleitung zusätzlich FIRMENFREIGABE_ANGEFORDERT bzw. BESTELLFREIGABE_ANGEFORDERT.
6. Eingangsbestätigung als Mitteilung vormerken (A-28). Bei Online-Zahlung: Zahlungsvorgang `beabsichtigt` vormerken (A-09).
7. Commit. Erst danach den freigegebenen Zahlungsweg starten. Bei Rechnung kein Zahlungsvorgang an der Kasse.

Die Eingangsbestätigung ist **noch keine Annahme** ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 5). Die Annahme (AUFTRAG_ANGENOMMEN) folgt in A-06.

## 7. A-06 Bestellung annehmen

![Zustände einer Bestellung](../diagramme/16_bestellung_zustaende.png)

Nach dem Bestellbutton hat die Bestellung den Vertragszustand **eingegangen**. Ob und wann sie **angenommen** wird, hängt von Freigaben und Zahlart ab (**entschieden 9.12.2026, O-92**):

| Fall | Annahme (AUFTRAG_ANGENOMMEN) |
|---|---|
| **Kunde mit Sofortannahme** (Merkmal je Kunde, siehe unten) | **sofort, automatisch**, auf Rechnung oder SEPA-Einzug |
| Firma auf Rechnung oder Lastschrift, keine Freigabe nötig | sofort |
| Firmenfreigabe nötig (A-07) | nach FIRMENFREIGABE_ERTEILT |
| PPC-Bestellfreigabe nötig (A-08) | nach BESTELLFREIGABE_ERTEILT (bei beidem: nach der zweiten Freigabe) |
| Online-Zahlung (Stripe) | wenn die Zahlung `eingegangen` ist (A-09) |
| Vorkasse per Überweisung | wenn die Zahlung `eingegangen` ist (A-10) |

**Sofortannahme (Vorgabe 9.12.2026):** Manche Kunden brauchen weder Vorauszahlung noch Freigabe. Für sie gilt der normale Bestellvorgang mit Bestätigung von AGB, ARA-Hinweis (Entsorgung der Verpackung, [45](45-ppwr-verpackung.md)), Zustimmung zur elektronischen Zustellung von Rechnungen und Mitteilungen und den übrigen Pflichtinformationen (K-20), danach aber **sofortige automatische Annahme** auf Rechnung oder SEPA-Einzug. Das Merkmal „Sofortannahme“ setzt ein PPC-Admin je Kunde (Admin-Stufe 3, Journal KUNDENREGEL_GEAENDERT); für diese Kunden entfällt die PPC-Bestellgrenze (K-19). Firmenbudgets (K-18) gelten nur, wenn der Kunde selbst welche eingerichtet hat. Die Kasse zeigt statt „Freigabe nötig“ gleich „Ihre Bestellung wird sofort ausgeführt“.

Bis zur Annahme ist die Bestellung ein **Angebot des Kunden**. Das macht den Abbruch einfach und rechtlich sauber: Erlischt die Bestellung vor der Annahme, ist nie ein Vertrag entstanden, es braucht keine Stornorechnung und keine Erstattung.

| Rückfall | Was passiert | Journal |
|---|---|---|
| AB vor Annahme | Kunde klickt in „Meine Bestellungen“ **„Bestellung zurückziehen“**. Alle Reservierungen werden frei (Bestand, Gutschein, Aktionscode, Budget, Lieferfenster), eine offene Stripe-Sitzung wird beendet. Auf Wunsch kommen die Positionen zurück in den Warenkorb. | BESTELLUNG_ZURUECKGEZOGEN |
| AB nach Annahme, vor Versand | „Stornierung anfragen“: bei Ware aus eigenem Bestand kostenlos; bei bereits beim Distributor bestellter Ware entscheidet der Admin (Aufgabe), bei Privatkunden ohnehin über das Rücktrittsrecht (A-18). Bereits gezahltes Geld → A-20. | STORNO_ANGEFRAGT, BESTELLUNG_STORNIERT |
| AB nach Versand | Rücksendung bzw. Rücktritt (A-18, A-19). | – |
| ZU | Fristen aus der Tabelle in Abschnitt 2 (Online 24 h, Vorkasse 3 Werktage, Firmenfreigabe 14 Tage, PPC-Freigabe 2 Werktage). Danach erlischt die Bestellung wie beim Zurückziehen; Mail an den Kunden mit Link „Erneut in den Warenkorb“. | BESTELLUNG_ERLOSCHEN (Grund) |
| FE: Freigabe abgelehnt | Bestellung erlischt, Mail mit Begründung an den Besteller. | FIRMENFREIGABE_ABGELEHNT bzw. BESTELLFREIGABE_ABGELEHNT, BESTELLUNG_ERLOSCHEN |
| FE: Annahme nicht möglich (Ware doch nicht beschaffbar) | Admin-Aufgabe; der Kunde bekommt einen Vorschlag (Ersatzartikel, späterer Termin) oder die Bestellung wird abgelehnt. | BESTELLUNG_ABGELEHNT |
| OK | Auftragsbestätigung als PDF/A an den Kunden und ins Konto; Reservierungen werden zu festen Zuordnungen (keine Ablaufzeit mehr); Beschaffung (A-13) bzw. Kommissionierung beginnt. | AUFTRAG_ANGENOMMEN |

**Späte Zahlung nach dem Erlöschen:** Kommt eine Überweisung für eine erloschene Bestellung, wird der Betrag dem **Kundenguthaben** gutgeschrieben (A-12). Der Kunde bekommt eine Mail mit zwei Schaltflächen: „Bestellung erneut aufgeben“ (neue Kasse mit aktuellen Preisen, das Guthaben als Zahlart) und „Betrag zurücküberweisen“. Eine Stripe-Zahlung kann nach dem Ablauf der Zahlungsseite nicht mehr ankommen; trifft trotzdem eine ein (Fehler beim Anbieter), wird sie sofort erstattet (A-20) und eine Aufgabe angelegt.

## 8. Freigaben: A-07 Firmenfreigabe und A-08 PPC-Bestellfreigabe

![Freigaben](../diagramme/18_freigaben.png)

Beide Freigaben sind **getrennt**: Die Firmenfreigabe schützt den Kunden vor eigenen Mitarbeitern (Budget), die PPC-Freigabe schützt PPC vor zu großem offenem Risiko (Bestellgrenze). Braucht eine Bestellung beide, wird zuerst die Firmenfreigabe eingeholt; erst danach fragt ppc-core PPC, damit Wolfgang nichts prüft, was die Firma ohnehin ablehnt.

### A-07 Firmenfreigabe

**Schritte:** FIRMENFREIGABE_ANGEFORDERT → Mail mit PDF an alle Accounts mit Freigaberecht (Kunden-Admins auf Wunsch), Eintrag in der Aufgabenliste der PPC-Admins → erste Entscheidung gilt ([35](35-verkauf-firmenfunktionen.md)).

| Rückfall | Was passiert |
|---|---|
| AB durch Besteller | „Bestellung zurückziehen“ (A-06); die Freigabeanfrage wird geschlossen, Entscheider sehen „zurückgezogen“. |
| ZU | Erinnerung nach 2 Werktagen an alle Freigabeberechtigten, nach 14 Tagen erlischt die Bestellung. |
| FE: Freigabe würde die Bestellgrenze von PPC überschreiten | geht nach der Firmenfreigabe automatisch in A-08. |
| FE: **Preis hat sich während der Wartezeit geändert** | **Der Preis ist mit dem Bestellbutton festgeschrieben** (entschieden 9.12.2026, O-93): Zwischen Bestellung und Freigabe ändert er sich nicht mehr, auch wenn der Einkaufspreis steigt; das Risiko trägt PPC. Wird Distributor-Ware in der Wartezeit knapp, bleibt der Preis trotzdem; ist sie gar nicht mehr lieferbar, gilt A-13 (neuer Termin, Teillieferung oder Storno der Position). |
| FE: Entscheider verliert das Freigaberecht während der Anfrage | Seine Entscheidung wird nicht mehr angenommen (Prüfung beim Klick, G-08); die anderen Berechtigten bleiben zuständig. |
| FE: Eigene Bestellung | Selbstfreigabe gesperrt, außer einziger Berechtigter ([35](35-verkauf-firmenfunktionen.md), Punkt 5). |
| OK | FIRMENFREIGABE_ERTEILT mit Art der Person (Entscheider, Kunden-Admin, PPC-Admin); Budget wird belastet; weiter mit A-08 oder A-06. |

### A-08 PPC-Bestellfreigabe

**Schritte:** BESTELLFREIGABE_ANGEFORDERT → Aufgabe in der Admin-App mit Kundenakte (offene Posten, Zahlungsverhalten, Bonität soweit vorhanden) → Freigabe mit Passkey.

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden | Zurückziehen wie A-06. |
| ZU | Aufgabe „dringend“ nach 1 Werktag; nach 2 Werktagen erlischt die Bestellung mit Mail „Wir konnten Ihre Bestellung leider nicht rechtzeitig prüfen“ (O-91). |
| FE: Zwischenzeit verändert die Lage (Kunde zahlt eine offene Rechnung) | Beim Öffnen der Aufgabe rechnet ppc-core die kumulierte Grenze neu; liegt sie jetzt darunter, wird automatisch freigegeben (BESTELLFREIGABE_ERTEILT, „automatisch, Grenze wieder eingehalten“). |
| FE: Teilfreigabe gewünscht | Admin kann eine geringere Menge vorschlagen; das wird dem Kunden als geänderte Bestellung zur Bestätigung geschickt (wie 6.3). |
| OK | BESTELLFREIGABE_ERTEILT; weiter mit A-06. |

## 9. Zahlung: A-09 bis A-12

![Online-Zahlung und Überweisung](../diagramme/17_zahlung_online.png)

### A-09 Online-Zahlung über Stripe

**Schritte:** (1) Zahlungsvorgang `beabsichtigt` (in der Bestell-Transaktion). (2) `ppc-pay` legt über das Plugin `pay-stripe` eine Checkout Session an, mit dem Schlüssel des Zahlungsvorgangs als Idempotency-Key und einer Ablaufzeit von 30 min. (3) Kunde zahlt bei Stripe. (4) Webhook an `ppc-payhook`, Plugin prüft die Signatur. (5) `ppc-pay` fragt den Status bei Stripe nach. (6) ZAHLUNG_EINGEGANGEN, Zahlungsstatus `eingegangen` → A-06 Annahme. (7) Später Auszahlung auf das Bankkonto → `gutgeschrieben` (A-27-Abgleich).

| Rückfall | Was passiert | Journal |
|---|---|---|
| AB: Kunde schließt die Stripe-Seite oder klickt „Zurück“ | Rücksprungseite zeigt „Zahlung nicht abgeschlossen“ mit „Erneut zahlen“, „Andere Zahlart wählen“ (neuer Zahlungsvorgang, gleiche Bestellung, Zahlart-Rabatt neu nach K-17 – ändert sich der Betrag, wird bestätigt) und „Bestellung zurückziehen“. | – |
| ZU: Stripe-Sitzung verfällt nach 30 min | Ereignis `checkout.session.expired`; Zahlungsvorgang `abgelaufen`. Die Bestellung bleibt bis 24 h „Zahlung ausstehend“; eine Erinnerungsmail nach 2 h mit Link. Danach erlischt sie (A-06). | ZAHLUNG_ABGELAUFEN |
| ZU: Webhook kommt nicht | Abgleichlauf alle 5 min fragt Stripe nach allen Vorgängen in `beabsichtigt` oder `unklar`; nach 24 h Aufgabe. | – |
| FE: Karte abgelehnt, 3-D Secure nicht bestanden | Stripe zeigt den Grund; Kunde kann es erneut versuchen oder die Zahlart wechseln. | ZAHLUNG_ABGELEHNT (nur bei endgültigem Ergebnis) |
| FE: Webhook doppelt | UNIQUE (`anbieter`, `ereignis_id`): zweiter wird ignoriert. | einmal |
| FE: Webhook mit falscher Signatur | verworfen, Sicherheitsprotokoll, Zählwert in der Überwachung ([33](33-ueberwachung-statusseite.md)). | – |
| FE: Betrag bei Stripe ≠ Betrag der Bestellung | Annahme gesperrt, Aufgabe „Zahlungsabweichung prüfen“. | ZAHLUNG_ABWEICHUNG |
| FE: Kunde zahlt, Browser stürzt vor dem Rücksprung ab | ohne Bedeutung: der Webhook bzw. der Abgleich setzt den Status; der Kunde sieht ihn in „Meine Bestellungen“ und bekommt die Mail. | – |
| FE: Rückbuchung (Chargeback) später | A-21-Zweig „Rückbuchung“ ([08](08-zahlung.md)): Zahlungsstatus `zurückgebucht`, Lieferung gestoppt, falls noch nicht versandt, sonst Forderung und Aufgabe. | RUECKBUCHUNG_KARTE |
| OK | `eingegangen` → Annahme; Versand erlaubt; `gutgeschrieben` nach der Auszahlung. | ZAHLUNG_EINGEGANGEN |

### A-10 Überweisung, Vorkasse und Rechnung

**Schritte:** EPC-QR-Code mit Referenz (Rechnungs- oder Bestellnummer mit Prüfziffer) → Kontoauszug camt.053 (bis 2027 aus George hochgeladen, danach EBICS) → Abgleich über Referenz, sonst Vorschlag über Betrag und Name → ZAHLUNG_EINGEGANGEN.

| Rückfall | Was passiert |
|---|---|
| AB | Bei Vorkasse: „Bestellung zurückziehen“ bis zum Zahlungseingang. |
| ZU Vorkasse | Erinnerung nach 2 Werktagen, nach 3 Werktagen erlischt die Bestellung (O-91); späte Zahlung → Guthaben (Abschnitt 7). |
| ZU Rechnung | Fälligkeit, dann A-21. |
| FE: Teilzahlung | Restforderung bleibt offen; bei Vorkasse wird erst nach vollständiger Zahlung angenommen; Mail mit Restbetrag und QR-Code. |
| FE: Überzahlung | Überschuss ins Kundenguthaben (A-12), Mail mit „Auszahlen“ oder „stehen lassen“. |
| FE: Zahlung ohne erkennbare Referenz | Vorschlag in der Aufgabenliste; nie automatisch zugeordnet, wenn Betrag **und** Name nicht eindeutig sind. |
| FE: Skonto-Frist überschritten | Restforderung (Skonto ist ein Zahlart-Rabatt mit Frist, [08](08-zahlung.md)). |
| FE: Kontoauszug doppelt hochgeladen | Nachrichten-ID erkannt, abgelehnt ([08](08-zahlung.md)). |
| OK | ZAHLUNG_EINGEGANGEN (auf dem eigenen Konto ist das zugleich `gutgeschrieben`). |

### A-11 SEPA-Lastschrift

**Schritte:** Mandat im Konto (MANDAT_ERTEILT) → Vorabinformation per Mail → pain.008 → Einzug → Gutschrift auf dem Konto oder Rücklastschrift.

| Rückfall | Was passiert |
|---|---|
| AB | Mandat jederzeit im Konto widerrufbar (MANDAT_WIDERRUFEN); offene Forderungen bekommen eine andere Zahlart (Mail mit QR-Code). Laufende Kassen prüfen das in K-17. |
| ZU | Datei bis 2027 von Wolfgang in George hochzuladen: Aufgabe am Vortag der Fälligkeit; wird sie nicht rechtzeitig eingereicht, verschiebt ppc-bank das Fälligkeitsdatum und schickt eine neue Vorabinformation. |
| FE: Rücklastschrift (z. B. Deckung, Widerspruch) | Zahlungsstatus `zurückgebucht`, Bankspesen als Forderung laut AGB, Mail an den Kunden, zweiter Einzug nur mit neuer Vorabinformation; nach zweiter Rücklastschrift kein Einzug mehr, Mahnung (A-21). |
| FE: Datei abgelehnt (pain.002) | Aufgabe mit dem Rückgabecode ([31](31-schnittstellentests-risiko.md)); keine automatische Wiederholung. |
| OK | Gutschrift auf dem Konto; Forderung ausgeglichen. |

### A-12 Kundenguthaben

**Schritte:** GUTHABEN_ZUGANG (aus Gutschrift, Überzahlung, späte Zahlung) → Standard: Rücküberweisung (pain.001, Freigabe in der Admin-App) → GUTHABEN_AUSZAHLUNG; auf Wunsch stehen lassen und beim nächsten Kauf verrechnen.

| Rückfall | Was passiert |
|---|---|
| AB | Kunde kann „stehen lassen“ jederzeit in „auszahlen“ ändern (und umgekehrt, solange die Auszahlung nicht eingereicht ist). |
| ZU | Guthaben verfällt nie ([10](10-rueckgaben-guthaben.md)). |
| FE: keine IBAN bekannt | Mail mit Formular für die IBAN (Anmeldung mit Passkey nötig, weil es um Geld geht). |
| FE: Rücküberweisung kommt zurück (falsche IBAN) | Betrag wieder ins Guthaben, Aufgabe, Mail. |
| OK | Guthaben 0 oder bewusst stehen gelassen. |

## 10. Ware: A-13 Beschaffung, A-14 Wareneingang, A-36 Inventur

### A-13 Beschaffung beim Distributor

**Schritte:** Auftrag angenommen, kein freier eigener Bestand → Auswahlregel mit **Lieferantenkategorien** (bevorzugt, nur wenn nötig, vermeiden; [48](48-admin-aufgaben-lager-lieferanten.md) Abschnitt 4) wählt den Lieferanten → Bestellung beim Distributor `beabsichtigt` → Portal, Mail oder Schnittstelle → `bestätigt` mit Liefertermin.

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden | siehe A-06 „AB nach Annahme“: noch nicht beim Distributor bestellt → kostenlos; schon bestellt → Admin entscheidet (Storno beim Distributor oder Lagerware). |
| ZU: Lieferant bestätigt nicht binnen 24 Stunden | Abgleich (G-03), dann **dem Admin vorgelegt**: offener Punkt mit IT-Ticket; Wechsel nur durch den Admin, bei „unklar“ nie ([48](48-admin-aufgaben-lager-lieferanten.md) 5.2). |
| FE: Lieferant lehnt ab (aus welchem Grund auch immer) | **automatisch** der nächste Lieferant (zuerst dieselbe Kategorie, sonst die nächstschlechtere) **und** dem Admin vorgelegt: offener Punkt mit IT-Ticket ([48](48-admin-aufgaben-lager-lieferanten.md) 5.1). Hält keiner den zugesagten Termin, Mail an den Kunden mit neuem Termin und „warten“, „Teillieferung“, „Position stornieren“. |
| FE: kein Lieferant mehr übrig | **dem Admin vorgelegt** (offener Punkt mit IT-Ticket, Frist 1 Werktag); der Admin entscheidet: trotzdem woanders bestellen, Alternative vorschlagen, Kunden fragen, stornieren oder warten. Keine automatische Stornierung ([48](48-admin-aufgaben-lager-lieferanten.md) 5.4). |
| FE: Einkaufspreis gestiegen nach der Annahme | **Der Verkaufspreis bleibt**, das Risiko trägt PPC (der Vertrag ist geschlossen). Fällt der Deckungsbeitrag unter 5 %, entsteht nur eine Aufgabe zur Information. |
| OK | Ware unterwegs, Liefertermin in der Auftragsakte. |

### A-14 Wareneingang und Eingangskontrolle

**Schritte:** Lieferung kommt → Abgleich mit Bestellung beim Distributor → Sichtprüfung, Seriennummern erfassen, Gewicht (Waage, O-02) → Bestand gebucht (WARENEINGANG), Zuordnung zu Kundenaufträgen.

| Rückfall | Was passiert |
|---|---|
| ZU: Lieferung überfällig | Aufgabe am Tag nach dem Liefertermin; Kunde wird informiert, wenn sein Termin gefährdet ist. |
| FE: Menge falsch, Artikel falsch | Abweichung erfassen, RMA bzw. Reklamation beim Distributor (A-31); nur die richtige Menge wird gebucht. |
| FE: Transportschaden | Fotos, Vermerk auf dem Lieferschein, Ware gesperrt, A-31. |
| FE: Seriennummer schon im Journal vorhanden | Sperre, Aufgabe (möglicher Fehler oder Fälschung). |
| OK | WARENEINGANG; Aufträge mit vollständiger Ware gehen in A-15 oder A-16. |

### A-36 Inventur und Bestandskorrektur

| Rückfall | Was passiert |
|---|---|
| AB | Inventur unterbrochen: Zählstand bleibt gespeichert, Fortsetzung jederzeit; Bewegungen während der Zählung werden mitgeschrieben und eingerechnet. |
| FE: Differenz | Korrektur nur mit Begründung und Admin-Stufe 3 ([41](41-architektur-sicherheit-pruefung.md)); BESTAND_KORRIGIERT. |
| OK | Inventurliste im BuErf-Paket ([12](12-buchfuehrung-bmd.md)). |

## 11. Lieferung: A-15 Zustellung, A-16 Paket

### A-15 Zustellung mit eigener Tour

**Schritte:** Tourenplanung → Mail mit Zeitfenster → Fahrt mit Live-Verfolgung → Übergabe mit QR-Code (Variante A) und Unterschrift ([09](09-lieferung.md)) → UEBERGABE, Gefahrübergang.

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden | Termin verschieben bis zum Vortag 12:00 im Konto; danach telefonisch. Storno nur nach A-06. |
| ZU: Fahrer verspätet sich | Live-Verfolgung zeigt die neue Zeit; über 30 min Verspätung: automatische Nachricht an den Kunden. |
| FE: Kunde nicht angetroffen | Foto des Orts, Nachricht, neuer Termin. Nach dem zweiten erfolglosen Versuch: Abholung im Büro oder Paketversand auf Kosten laut AGB (O-91). |
| FE: Übergabe abgelehnt (Schaden, falsche Ware) | Ware fährt zurück, RUECKNAHME mit Fotos; Ersatz oder Storno, Kosten trägt PPC. |
| FE: QR-Code nicht lesbar | Varianten B, C oder Zifferncode ([09](09-lieferung.md)). |
| FE: Einrichtung vor Ort scheitert | Teilübergabe: Ware übergeben, Leistung „Einrichtung“ offen, neuer Termin; Rechnung erst nach Abschluss der Leistung oder als Teilrechnung (Vorschlag). |
| OK | UEBERGABE; Rechnung (A-17); bei Privat startet die Rücktrittsfrist. |

### A-16 Paketversand

**Schritte:** Sendung beim Paketdienst `beabsichtigt` → Etikett → Tagesabschluss → Statusmeldungen (Webhook bzw. Abruf) → zugestellt.

| Rückfall | Was passiert |
|---|---|
| AB | Sendung löschen, solange sie nicht im Tagesabschluss ist; danach nur Rücksendung. |
| ZU: keine Statusmeldung 3 Werktage | Nachfrage beim Paketdienst; nach 7 Werktagen Nachforschungsantrag, Aufgabe. |
| FE: Paketdienst nicht erreichbar beim Anlegen | `unklar` → Abgleich über den Idempotency-Key (der Simulator in ShopTest prüft genau das, [31](31-schnittstellentests-risiko.md)); nie ein zweites Etikett ohne Abgleich. |
| FE: unzustellbar, Rücklauf | Ware zurück an PPC; Kunde wird gefragt: neu senden (Kosten laut AGB) oder Storno mit Erstattung. |
| FE: verloren, beschädigt | Ersatz an den Kunden sofort (Gefahr trägt bei Privat PPC bis zur Übergabe), Schadensmeldung beim Paketdienst parallel. |
| OK | PAKET_ZUGESTELLT laut Paketdienst; bei Privat startet die Rücktrittsfrist. |

## 12. A-17 Rechnung und E-Rechnung

| Rückfall | Was passiert |
|---|---|
| FE: Fehler in einer Rechnung | Eine Rechnung wird nie geändert: Storno-Rechnung (Gutschrift) und neue Rechnung, beide im Journal ([12](12-buchfuehrung-bmd.md), [40](40-ausfallmodell-integritaet.md)). |
| FE: Peppol-Versand scheitert | `unklar` → Abgleich beim Zugangspunkt; Rechnung liegt immer zusätzlich im Konto als PDF/A. |
| FE: Signatur oder Zeitstempel nicht verfügbar | Rechnung wird erst ausgestellt, wenn ppc-signer verfügbar ist; Warteschlange in PostgreSQL, Aufgabe nach 1 h. |
| OK | RECHNUNG_ERSTELLT (VERKAUF), Mitteilung (A-28), Fälligkeit beginnt. |

## 13. Rückabwicklung: A-18 Widerruf, A-19 Rückgabe, A-20 Erstattung, A-31 RMA

![Rückgabe und Erstattung](../diagramme/19_rueckgabe_erstattung.png)

### A-18 Widerruf (Rücktritt nach FAGG)

**Schritte:** Widerrufsbutton „Vertrag widerrufen“ im Fuß jeder Seite, ohne Anmeldung, oder Mail, Telefon, Brief → Formular (Name, Bestell- oder Vertragsnummer, Mail) → keine Kontodaten oder Änderung des Zahlungswegs → „Widerruf bestätigen“ → sofortige Eingangsbestätigung mit PDF (§ 13a FAGG) → RUECKTRITT_ERKLAERT → A-19 Rücknahme und A-20 Erstattung.

| Rückfall | Was passiert |
|---|---|
| AB | Kunde nimmt den Widerruf zurück: nur mit Zustimmung von PPC (der Rücktritt ist eine einseitige Erklärung und wirkt sofort); Admin-Aufgabe. |
| ZU: Frist abgelaufen | Der Button nimmt die Erklärung trotzdem an und bestätigt den Eingang; ppc-core prüft die Frist und schlägt Kulanz oder Ablehnung vor (Aufgabe), weil die Frist bei fehlender Belehrung bis zu 12 Monate länger läuft (§ 12 FAGG). |
| FE: Bestellnummer unbekannt | Erklärung wird trotzdem gespeichert und bestätigt; Aufgabe „Zuordnen“. Ein Widerruf darf nicht an einem Tippfehler scheitern. |
| FE: Firma widerruft | Kein gesetzliches Rücktrittsrecht; Antwort mit Hinweis und Angebot der Rückgabe nach den Regeln von PPC (Kap. 10). |
| OK | Rücktritt erfasst, Frist für die Erstattung (14 Tage) läuft. |

### A-19 Rückgabe und Reklamation

**Schritte:** Anmeldung im Konto oder über Support → Abholkosten gegen Einkaufswert → Abholung oder Entsorgung → Prüfung der Einheit → Gutschrift ([10](10-rueckgaben-guthaben.md)).

| Rückfall | Was passiert |
|---|---|
| AB | „Rücksendung abbrechen“ bis zur Abholung. |
| ZU | Ware nicht binnen 30 Werktagen (höchstens 7 Wochen) abgegeben bzw. Abholung zweimal erfolglos: Rückgabe erlischt mit Mail (O-91); beim Widerruf bleibt das Recht unberührt, die Erstattung darf aber bis zum Erhalt der Ware zurückgehalten werden (§ 14 Abs 3 FAGG). |
| FE: Ware beschädigt oder unvollständig zurück | Wertminderung nur, wenn sie über die Prüfung hinausgeht (§ 15 FAGG); Abzug mit Fotos begründet; Aufgabe vor der Erstattung. |
| FE: Datenträger mit Kundendaten | nur mit Löschauftrag oder Rückgabe an den Kunden; nie ohne Vermerk weiterverkauft ([10](10-rueckgaben-guthaben.md)). |
| OK | GUTSCHRIFT_ERSTELLT; Einheit geprüft: Wiederverkauf, RMA (A-31) oder Entsorgung. |

### A-20 Erstattung

**Schritte:** Betrag ermitteln (Verkaufspreis, anteilige Rabatte, ursprüngliche Lieferkosten bei Rücktritt) → Kundenguthaben → Auszahlung per Überweisung (Standard, wenn vereinbart) oder über das ursprüngliche Zahlungsmittel ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 1).

| Rückfall | Was passiert |
|---|---|
| ZU | Aufgabe 3 Tage vor Ablauf der 14-Tage-Frist; Überwachung zählt Erstattungen nahe der Frist. |
| FE: Stripe-Erstattung `unklar` | Abgleich, nie zweite Erstattung ohne Abgleich (G-03). |
| FE: Karte abgelaufen | Stripe leitet die Erstattung in der Regel an das neue Konto weiter; scheitert sie, Überweisung nach Rückfrage. |
| OK | GUTHABEN_AUSZAHLUNG bzw. ERSTATTUNG_AUSGEFUEHRT; Mail. |

### A-31 Reklamation beim Lieferanten (RMA)

| Rückfall | Was passiert |
|---|---|
| ZU | Erinnerung in der Admin-App, wenn der Lieferant nicht reagiert (Vorschlag: 10 Werktage). |
| FE: abgelehnt | Einheit zurück; Entscheidung Wiederverkauf als Rückläufer, Ersatzteil oder Entsorgung; Kosten in den Ertrag je Einheit. |
| OK | LIEFERANTENGUTSCHRIFT oder Tausch (neue Seriennummer verknüpft). |

## 14. A-21 Mahnung und Kundensperre

![Mahnung und Sperre](../diagramme/20_mahnung_sperre.png)

**Schritte:** Fälligkeit → Tag 3 freundliche Erinnerung → Tag 14 1. Mahnung → Tag 28 2. Mahnung mit Ankündigung der Sperre → Tag 35 Kundensperre (Bestellstopp, bei Verträgen Leistungssperre nach [19](19-abos-hosting.md)) → danach Inkasso oder Abschreibung nach Entscheidung des Admins ([08](08-zahlung.md)).

| Rückfall | Was passiert |
|---|---|
| AB: Zahlung kommt | jede Stufe endet sofort; Sperre automatisch aufgehoben (KUNDE_ENTSPERRT). |
| AB: Kunde widerspricht der Forderung | Mahnlauf für diese Forderung angehalten, Aufgabe (Reklamation prüfen). |
| ZU | jede Stufe ist eine Frist im Fristenlauf. |
| FE: Mahnmail abgewiesen | A-28; die Mahnung liegt im Konto; ab der 2. Mahnung zusätzlich Brief (Vorschlag). |
| FE: Teilzahlung | Mahnstufe bleibt, Betrag reduziert. |
| OK | Forderung ausgeglichen oder abgeschrieben (FORDERUNG_ABGESCHRIEBEN, Admin-Stufe 3). |

Eine Kundensperre wirkt sofort auf alle offenen Kassen (K-01) und auf Bestellungen vor der Annahme (Annahme gesperrt, Aufgabe).

## 15. A-22 Abo und Hosting

![Vertrag: Abo und Hosting](../diagramme/21_vertrag_abo.png)

**Schritte:** Abschluss im Shop (Artikel mit Vertragsvorlage) oder per Angebot → bei Privat Zustimmung zum vorzeitigen Beginn → Vertragsbestätigung PDF/A → tägliche Abrechnung → Verlängerung, Änderung, Kündigung → Ende mit Datenrückgabe ([19](19-abos-hosting.md)).

| Rückfall | Was passiert |
|---|---|
| AB beim Abschluss | wie Kasse (A-05); ein Vertrag entsteht erst mit der Annahme (A-06). |
| AB: Rücktritt Privat | anteilige Zahlung bei vorzeitigem Beginn (§ 16 FAGG); A-18. |
| AB: Kündigung | „Vertrag kündigen“ im Konto mit einem Klick, sofortige Bestätigung mit Enddatum. Zurücknehmen bis zum Enddatum möglich (KUENDIGUNG_ZURUECKGENOMMEN). |
| ZU: Verlängerung | Erinnerung vor Ablauf der Kündigungsfrist; ohne Kündigung verlängert sich der Vertrag laut Vertrag. |
| ZU: Ende | Datenrückgabe-Frist laut Vertrag; danach Löschung mit Protokoll (A-32), Hardware-Rückgabe bei Colocation mit Termin. |
| FE: Zahlung bleibt aus | A-21, Leistungssperre ab der 2. Mahnung mit Frist; **Daten bleiben**, Strom bei Colocation bleibt. |
| FE: Indexanpassung | Ankündigung mit Frist; Kunde kann laut Vertrag kündigen. |
| FE: Upgrade während laufender Abrechnung | anteilig tagesgenau; Downgrade zum Periodenende. |
| OK | VERTRAG_BEENDET, Daten zurückgegeben oder gelöscht, letzte Rechnung bezahlt. |

## 16. A-23 Angebot und A-24 Schnellbestellung

### A-23 Angebot

**Schritte:** Anfrage (auch ohne Konto, ALTCHA, höchstens 3 je Mail und Tag) → Angebot mit Gültigkeit 14 Tage → über 1.000 € oder mit Anmerkung zuerst Freigabe in der Admin-App → Versand → Annahme über Link → Warenkorb mit gesicherten Preisen → Kasse (A-05, K-04).

| Rückfall | Was passiert |
|---|---|
| AB | Kunde lehnt ab (Link „Kein Interesse“) oder lässt verfallen. |
| ZU | ANGEBOT_ABGELAUFEN; Annahme danach öffnet einen Warenkorb mit aktuellen Preisen und dem Hinweis auf die Änderung (wie 6.3). |
| FE: Angebotspreis unter Mindestaufschlag | Angebot geht vor dem Versand in die Freigabe. |
| FE: Ware nicht mehr verfügbar bei Annahme | K-07 in der Kasse. |
| OK | ANGEBOT_ANGENOMMEN → Bestellung. |

### A-24 Schnellbestellung (Mail, CSV, API)

Alle drei Wege erzeugen **nur einen Warenkorb-Entwurf**; bestellt wird immer in der Kasse (A-05). Damit gelten alle Rückfälle der Kasse automatisch.

| Rückfall | Was passiert |
|---|---|
| ZU | Entwurf-Link 7 Tage; danach bleibt der Entwurf im Konto, bis der Kunde ihn löscht. |
| FE: unbekannte Artikelnummer, Menge unlesbar | Zeile im Entwurf als „nicht erkannt“ mit Originaltext; nichts wird erraten. |
| FE: Mail von unbekanntem Absender | nur Hinweis an den Absender, kein Entwurf; Admin informiert. |
| FE: CSV zu groß, Formeln | Abweisung mit Grund; nur Artikelnummer und Menge werden gelesen. |
| OK | Entwurf im Warenkorb; der Admin ist bei Mail-Bestellungen informiert. |

## 17. Katalog und Preis: A-25 Import, A-26 Preisfreigabe

**A-25 Import:** Preisliste des Distributors → Prüfung (Format, Plausibilität) → Kalkulation → Schutzregeln (±5 % gegen den zuletzt manuell freigegebenen Referenzpreis, Mindestaufschlag) → automatische Veröffentlichung oder A-26 → `NOTIFY` leert den Preis-Cache in ppc-core → statische Seiten werden neu erzeugt (seda).

| Rückfall | Was passiert |
|---|---|
| ZU: Liste bleibt aus | Artikel des Distributors werden nach 48 h als „Verfügbarkeit wird geprüft“ angezeigt (Vorschlag); Preise bleiben. |
| FE: Datei kaputt oder halb | ganzer Import verworfen (eine Transaktion), alter Stand bleibt, Aufgabe. |
| FE: unplausibler Sprung (Preis 0 oder mehr als 20 % gegen den aktuellen Preis, seit 1.0.28) | nie automatisch veröffentlicht, A-26; nur dieser Artikel, der übrige Lauf geht weiter. |
| FE: seda-Seiten nicht neu erzeugt | Kasse rechnet ohnehin neu (K-03); Überwachung meldet veraltete Preisversionen. |
| OK | PREIS_VEROEFFENTLICHT mit Preisversion; laufende Kassen sehen die Änderung bei der nächsten Prüfung. |

**A-26 Manuelle Preisfreigabe:** Admin-Stufe 3 (Passkey oder Freigabesitzung bis 15 min, [41](41-architektur-sicherheit-pruefung.md)). Nicht freigegeben nach 24 h → der alte Preis bleibt; ist der Einkaufspreis gestiegen und der Mindestaufschlag unterschritten, wird der Artikel bis zur Entscheidung auf „vorübergehend nicht bestellbar“ gesetzt (**entschieden 9.12.2026, O-94**), damit nicht mit Verlust verkauft wird. Die Preisfreigabe steht als offener Punkt auf der Admin-Seite und als Ticket ([48](48-admin-aufgaben-lager-lieferanten.md)).

## 18. Betrieb: A-27 Monatsabschluss, A-28 Mitteilungen, A-29 Schreibstopp, A-30 Release, A-32 Löschung, A-33 Support

### A-27 Monatsabschluss und Übergabe an die Steuerberatung

| Rückfall | Was passiert |
|---|---|
| ZU: Monatsexport nicht freigegeben | Erinnerung am 5. und 10. des Folgemonats; die UVA-Frist (15. des übernächsten Monats) steht in der Aufgabe. |
| FE: Abstimmung Stripe, Bank, Journal geht nicht auf | Export gesperrt, Differenzliste als Aufgabe; kein Export mit bekannter Differenz. |
| FE: Korrektur nach dem Export | nur als Korrekturbuchung im neuen Monat mit Verweis; der alte Export bleibt im WORM unverändert. |
| OK | BuErf-Paket übergeben und im WORM gesiegelt ([12](12-buchfuehrung-bmd.md)). |

### A-28 Mitteilungen

| Rückfall | Was passiert |
|---|---|
| ZU: M-Con nimmt nicht an | Wiederholung mit Abstand (1, 5, 15, 60 min), dann Aufgabe. |
| FE: abgewiesen (Bounce) | Aufgabe; Hinweis im Konto „Ihre Mail-Adresse ist nicht erreichbar“; rechtlich wichtige Mitteilungen liegen immer im Konto. |
| OK | MAIL_ANGENOMMEN, wenn bekannt MAIL_ZUGESTELLT. |

### A-29 Schreibstopp und Wechsel des Schreibknotens

![Schreibstopp](../diagramme/22_schreibstopp.png)

Ist der synchrone Standby D2 länger als 60 s nicht synchron, stoppt D1 das Schreiben ([40](40-ausfallmodell-integritaet.md)). Für Kunden gilt G-07. Der Wechsel auf D2 erfolgt **manuell** mit Abschottung (Fencing) und neuer Generationsnummer.

| Rückfall | Was passiert |
|---|---|
| AB | Admin kann den Wechsel abbrechen, solange D1 nicht abgeschottet ist. |
| ZU | Statusseite zeigt den Stopp nach 2 min; Alarm an Wolfgang sofort. |
| FE: beide Knoten weg | Wiederherstellung aus D3 (WAL-Archiv), danach Abgleich mit Stripe, Bank, Paketdienst und Mail-Ausgang für alle Vorgänge, die nach dem letzten archivierten Stand liegen. |
| OK | Schreiben wieder möglich; Fristen um die Dauer des Stopps verlängert; Bericht im Betriebsbuch. |

### A-30 Release und Rückfall

Erster Dienstag im Monat, 20:00 ([36](36-release-zyklus-rueckfall.md)). Rückfall auf die Vorversion, wenn die Abnahmeprüfungen nach dem Start scheitern. Datenbankänderungen sind deshalb immer **in zwei Schritten** gebaut (erst erweitern, eine Version später aufräumen), damit die Vorversion mit dem neuen Schema läuft. Laufende Kassen merken davon nur, dass der Kassenstand neu gerechnet wird.

### A-32 Datenlöschung und Aufbewahrung

Fristen und Klassen in [39](39-datenklassen-loeschung.md). Rückfall: Daten mit gesetzlicher Aufbewahrung (7 Jahre BAO) werden **gesperrt** statt gelöscht; ein Löschantrag wird dann mit Begründung beantwortet. Ein Löschlauf, der scheitert, wird nicht still wiederholt, sondern als Aufgabe gemeldet.

### A-33 Support-Ticket

Tickets laufen über das Ticketsystem ([11](11-support-nachverfolgung.md)). Rückfall: Ticketsystem nicht erreichbar → Mail-Eingang bleibt bestehen und wird nachträglich übernommen; Antwortfristen nach Betriebszeiten (SV-21).

## 19. A-34 und A-35: Verbindungen zu Sicherheit und Herstellerpflichten

| Auslöser in A-34/A-35 | Wirkung auf andere Abläufe |
|---|---|
| Rückruf oder Sicherheitswarnung zu einem Produkt ([44](44-herstellerpflichten-konformitaet.md)) | Artikel sofort gesperrt → K-02 in allen offenen Kassen, Bestellungen vor der Annahme bekommen eine Aufgabe, bereits gelieferte Einheiten werden über Seriennummer und Journal gefunden und die Kunden informiert. |
| Schwachstelle in eigener Software (SW-xx, [46](46-lieferkette-sicherheitsnachweise.md)) | Release außer der Reihe möglich (A-30); Meldung an Kunden mit betroffener Version. |
| Sicherheitsvorfall (VF-xx) | kann einen Schreibstopp auslösen (A-29); Meldepflichten mit Fristen nach NIS-2 bzw. CRA in [44](44-herstellerpflichten-konformitaet.md). |
| Verpackungsmeldung, Pfand (P-xx, [45](45-ppwr-verpackung.md)) | Pfand für Mehrwegkisten wird in der Kasse als eigene Zeile geführt, sobald O-90 entschieden ist. |

## 20. Tests der Rückfälle

Jeder Rückfall in diesem Kapitel bekommt mindestens ein Testszenario in [tests/szenarien.md](../tests/szenarien.md). Die neuen Szenarien heißen **RF-01 ff.** (Rückfall) und werden mit den Simulatoren aus ShopTest (virtuelle Bank, virtueller Paketdienst, [31](31-schnittstellentests-risiko.md)) und einer gesteuerten Uhr ausgeführt, damit Fristen von Tagen in Sekunden ablaufen.

| Nr. | Szenario | Ablauf |
|---|---|---|
| RF-01 | Preis steigt zwischen Kasse-Öffnen und Klick; Kunde nimmt an | A-05 |
| RF-02 | Preis steigt; Kunde verschiebt die Position in eine neue Bestellliste; Warenwert fällt unter 100 €; Lieferart wechselt auf Paket; Kunde muss erneut bestätigen | A-05 |
| RF-03 | Preis sinkt, Warenwert fällt unter 100 €, Gesamtbetrag steigt wegen Paketkosten: Bestätigung nötig, kein Hinweis allein | A-05 |
| RF-04 | Aktionscode läuft um Mitternacht ab, während die Kasse offen ist | A-05 |
| RF-05 | Zwei Kollegen bestellen gleichzeitig gegen dasselbe Firmenbudget | A-05, A-07 |
| RF-06 | Doppelklick auf den Bestellbutton, auch mit 2 Browserfenstern | A-05 |
| RF-07 | Stripe-Seite geschlossen; nach 30 min verfällt sie; nach 24 h erlischt die Bestellung; Reservierungen sind frei | A-09, A-06 |
| RF-21 | Kunde mit Sofortannahme bestellt 3.000 € auf Rechnung: keine PPC-Freigabe, sofort AUFTRAG_ANGENOMMEN, AGB/ARA/elektronische Zustellung bestätigt | A-05, A-06 |
| RF-08 | Webhook kommt nie; Abgleichlauf findet die Zahlung | A-09 |
| RF-09 | Vorkasse wird am 4. Werktag bezahlt: Guthaben und Mail mit zwei Möglichkeiten | A-10, A-12 |
| RF-10 | Firmenfreigabe nach 14 Tagen verfallen | A-07 |
| RF-11 | Firmenfreigabe nötig und danach PPC-Freigabe: Reihenfolge, Mails | A-07, A-08 |
| RF-12 | Einkaufspreis steigt während der Firmenfreigabe um 8 %: Verkaufspreis bleibt festgeschrieben | A-07 |
| RF-13 | Paketdienst antwortet beim Anlegen nicht: kein zweites Etikett | A-16 |
| RF-14 | Widerruf mit falscher Bestellnummer: trotzdem bestätigt, Aufgabe | A-18 |
| RF-15 | Erstattung bei abgelaufener Karte | A-20 |
| RF-16 | Zahlung während der 2. Mahnung: Sperre wird nicht gesetzt | A-21 |
| RF-17 | Schreibstopp während der Kasse: Warenkorb bleibt, nichts belastet | A-29, A-05 |
| RF-18 | Kundensperre während einer offenen Kasse | A-21, A-05 |
| RF-19 | Rückruf eines Artikels mit offenen Kassen und Bestellungen | A-35, A-05 |
| RF-20 | Release mit Rückfall während offener Kassen | A-30 |
| RF-22 bis RF-33 | Lieferantenwechsel, kein Lieferant mehr, Mindestlager, offene Punkte mit Ticket, O-94 ([48](48-admin-aufgaben-lager-lieferanten.md) Abschnitt 7) | A-13, A-26 |

## 21. Entscheidungen und offene Punkte aus diesem Kapitel

| Nr. | Frage | Stand |
|---|---|---|
| O-91 | Zeitgrenzen | **entschieden 9.12.2026:** Sitzung solange aktiv, höchstens 12 h, Warenkorb endet mit der Sitzung (präzisiert 01:59); Kassenstand 30 min; Stripe 30 min; Online-Bestellung 24 h; Vorkasse 3 Werktage; PPC-Freigabe 2 Werktage; Rückgabe 30 Werktage (höchstens 7 Wochen); Zustellung 2 Versuche |
| O-92 | Annahme erst nach Zahlung bzw. Freigabe | **entschieden 9.12.2026:** ja; zusätzlich Kunden mit **Sofortannahme** (normale Kasse mit AGB, ARA-Hinweis, elektronischer Zustellung, dann sofortige automatische Annahme auf Rechnung oder SEPA-Einzug) |
| O-93 | Preis während der Freigabe | **entschieden 9.12.2026:** Preis wird mit dem Bestellbutton festgeschrieben und ändert sich bis zur Freigabe nicht mehr |
| O-94 | „Vorübergehend nicht bestellbar“, wenn der Mindestaufschlag unterschritten ist und die Preisfreigabe aussteht (A-26) | **entschieden 9.12.2026:** ja; alle Admin-Entscheidungen als offene Punkte mit Ticket ([48](48-admin-aufgaben-lager-lieferanten.md)) |

Co-Autor: OpenAI Codex
