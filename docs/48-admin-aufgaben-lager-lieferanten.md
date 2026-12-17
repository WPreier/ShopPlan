# 48 Admin-Aufgaben, Mindestlager und Lieferantenwahl

Fassung 1.0.19 · neu am 9. Dezember 2026 · Vorgaben Wolfgang Preier vom 9.12.2026, 13:33 und 14:04 Uhr. Ergänzt [42](42-geschaeftsregeln-ablaeufe.md) (Abschnitte 4 und 7), [47](47-ablaeufe-rueckfaelle.md) (A-06, A-13, A-26), [07](07-import-preis.md), [11](11-support-nachverfolgung.md) und [13](13-administration.md). Grafik: [24 Lieferantenwahl](../diagramme/24_lieferantenwahl.png).

> **Verbindlich (seit 1.0.18):** Wo dieses Kapitel und ältere Kapitel sich unterscheiden, gilt dieses Kapitel. Das betrifft vor allem die Beschaffungsregel in Kap. 42 Abschnitt 4: Die **Lieferantenkategorie** kommt jetzt **vor** dem Preis.

## 1. Worum es geht

Drei Vorgaben vom 9.12.2026 hängen zusammen:

1. **Alles, was der Admin entscheiden muss, steht an einem Ort**: auf der Seite „Offene Punkte“ der Admin-App, und zusätzlich als Ticket im IT-Ticketsystem.
2. **Jeder Artikel hat eine Lagerregel**: einen Mindestlagerstand je Lager, oder die Angabe, dass es reicht, wenn ein zugelassener Lieferant Bestand hat.
3. **Lieferanten haben Kategorien** (bevorzugt, nur wenn nötig, vermeiden). Bestellt wird in dieser Reihenfolge. Lehnt ein Lieferant ab, wählt der Shop automatisch den nächsten und legt die Ablehnung dem Admin vor. Keine Antwort binnen 24 Stunden und „kein Lieferant mehr“ legt der Shop ebenfalls dem Admin vor; bei „kein Lieferant mehr“ entscheidet der Admin (seit 1.0.19).

Begriffe: **Lieferant** heißt hier jeder Distributor oder Händler, bei dem PPC einkauft. **Zugelassen** ist ein Lieferant für einen Artikel, wenn die Zuordnung Händlerartikel ↔ Artikel bestätigt ist ([07](07-import-preis.md)) und der Lieferant nicht gesperrt ist.

## 2. Seite „Offene Punkte“ (Admin-Aufgaben)

### 2.1 Grundsatz

Die Startseite der Admin-App ([13](13-administration.md), [42](42-geschaeftsregeln-ablaeufe.md) Abschnitt 7) heißt **„Offene Punkte“**. Jeder Ablauf, der eine Entscheidung oder Handlung eines Admins braucht, legt dort automatisch einen Eintrag an. Kein Ablauf darf auf einen Admin warten, ohne dass ein offener Punkt existiert. Das ist eine neue Grundregel, die für alle Abläufe in Kap. 47 gilt (**G-11**).

Dieselbe Liste gibt es als Webseite `admin.ppcshop.online/offene-punkte` (nur Büronetz bzw. Büro-VPN, O-30) und über den Admin-MCP (nur lesen; entscheiden nur mit Passkey).

### 2.2 Inhalt eines offenen Punkts

| Feld | Inhalt |
|---|---|
| Nummer | `OP-<Jahr>-<laufend>`, eindeutig |
| Typ | aus dem Katalog in 2.4 |
| Bezug | Auftrag, Auftragszeile, Artikel, Lager, Lieferant, Kunde, Vertrag, Release (mit Link) |
| Worum es geht | ein Satz, erzeugt aus dem Ablauf |
| Was zu tun ist | die möglichen Entscheidungen als Schaltflächen (z. B. „freigeben“, „ablehnen“, „nachbestellen“) |
| Frist | Zeitpunkt, bis wann entschieden sein muss, und was danach automatisch passiert |
| Priorität | normal, dringend (Frist in weniger als 1 Werktag oder Kunde wartet), kritisch (gesetzliche Frist, Sicherheit) |
| Admin-Stufe | welche Stufe die Entscheidung braucht ([41](41-architektur-sicherheit-pruefung.md)) |
| IT-Ticket | **IT-Ticket-ID** aus dem IT-Ticketsystem, angezeigt als Link „IT-Ticket &lt;ID&gt;“ |
| Status | offen, in Arbeit (wer), erledigt (Entscheidung, wer, wann), hinfällig (Grund, z. B. Kunde hat selbst storniert) |

Es gibt **höchstens einen offenen Punkt je Typ und Bezug**. Tritt dieselbe Lage erneut auf (z. B. Mindestlager wieder unterschritten), wird der bestehende Punkt aktualisiert, nicht ein zweiter angelegt.

### 2.3 Ticket im IT-Ticketsystem

Jeder offene Punkt erzeugt über die Ticketschnittstelle ([11](11-support-nachverfolgung.md)) ein Ticket:

- `POST /tickets` mit `shop_ref` = Nummer des offenen Punkts (Idempotenz: kein doppeltes Ticket), Kategorie „Admin-Entscheidung“, Priorität wie oben, Bezug, Frist und Link auf die Admin-Seite. Personendaten nur so weit nötig (Kundennummer statt Name, wo möglich).
- Die Antwort enthält die **IT-Ticket-ID**. Der Shop speichert sie beim offenen Punkt **und bei jeder Admin-Aktion**, die zu diesem Punkt gehört (Tabelle `aufgabe.admin_aktion`, im Journal im Feld `ticket_id` von ADMIN_AKTION bzw. AUFGABE_ABGESCHLOSSEN). Überall, wo die Aktion angezeigt wird (offene Punkte, Auftragsakte, Kundenakte, Verlauf, Journal-Ansicht), steht ein Link **„IT-Ticket &lt;ID&gt;“** ins Ticketsystem.
- Ändert sich der Punkt (Frist, Priorität), schreibt der Shop einen Kommentar ins Ticket.
- **Wird die Tätigkeit im Shop-Admin erledigt, merkt der Shop den Abschluss vor** und kennzeichnet es als **erledigt**, mit Entscheidung, Admin und Zeitpunkt als Abschlusskommentar (in einem Aufruf `PATCH /tickets/{id}` mit Status `erledigt` und `kommentar`, Kap. 11). Wird der Punkt „hinfällig“, wird der Abschluss ebenfalls vorgemerkt (Befehl `hinfaellig`, Antwort `erledigt`), mit dem Grund. Meldet das Ticketsystem eine Rückfrage (`ticket.antwort`) oder einen Abschluss ohne Entscheidung im Shop, bleibt der offene Punkt offen und das Ticket wird mit `offen` wieder geöffnet, solange es nicht endgültig geschlossen ist; sonst legt der Shop ein neues Ticket an.
- Admin-Aktionen ohne offenen Punkt (z. B. eine spontane Preisänderung) bekommen auf Wunsch ein Ticket; die Admin-App fragt „IT-Ticket anlegen?“, Standard ja ab Admin-Stufe 2.
- **Entschieden wird immer im Shop**, weil nur dort Admin-Stufe, Passkey und Journal greifen. Schließt jemand das Ticket im Ticketsystem, ohne im Shop zu entscheiden, bleibt der offene Punkt offen und der Shop öffnet das Ticket wieder mit dem Hinweis „Entscheidung im Shop fehlt“.
- Ist das Ticketsystem nicht erreichbar, steht der Punkt trotzdem sofort auf der Seite; das Ticket wird aus der Warteschlange nachgereicht (Kap. 11, Ausfall).

### 2.4 Katalog der Typen

| Typ | Auslöser | Mögliche Entscheidungen | Frist und Automatik |
|---|---|---|---|
| **Bestellung wartet auf PPC-Freigabe** | A-08 | freigeben, ablehnen, Angebot statt Bestellung | 2 Werktage, „dringend“ nach 1; danach erlischt die Bestellung (O-91) |
| **Firmenfreigabe überfällig** (nur Hinweis) | A-07, 10 Tage ohne Entscheidung beim Kunden | Kunden erinnern, nichts tun | Bestellung erlischt nach 14 Tagen |
| **Offene Bestellung ohne Fortschritt** | Auftrag angenommen, aber nach 2 Werktagen weder bestellt noch kommissioniert | Ursache klären, Lieferant wählen | täglich neu bewertet |
| **Storno-Anfrage** | A-06 „AB nach Annahme“ bei bestellter Ware | Storno beim Lieferanten, Lagerware, ablehnen | 1 Werktag |
| **Preisfreigabe** | A-26 | Preis freigeben, ablehnen | 24 h; Artikel bis dahin „vorübergehend nicht bestellbar“, wenn der Mindestaufschlag unterschritten ist (**O-94 entschieden**) |
| **Mindestlager unterschritten** | Abschnitt 3 | nachbestellen (Menge, Lieferant vorgeschlagen), Mindestlager ändern, ignorieren bis Datum | sofort sichtbar; „dringend“, wenn der freie Bestand 0 ist |
| **Lieferant hat abgelehnt** | Abschnitt 5.1 | Ersatz bestätigen, anderen Lieferanten wählen, Ersatz stornieren, Lieferant sperren | 1 Werktag; Ersatzbestellung läuft schon |
| **Kein Lieferant mehr** | Abschnitt 5.4 | trotzdem woanders bestellen, Alternative vorschlagen, Kunden fragen, stornieren, warten | 1 Werktag, dann kritisch; **keine** automatische Stornierung |
| **Lieferant antwortet nicht** | A-13, **24 Stunden** ohne Bestätigung | Ergebnis des Abgleichs bestätigen, als abgelehnt werten (dann Ersatz), nachfragen | dringend |
| **Lieferung überfällig** | A-14 | beim Lieferanten nachfragen, Kunde informieren | täglich |
| **Ausweichen auf „vermeiden“** | Abschnitt 4: Bestellung ginge nur noch an einen Lieferanten der Kategorie „vermeiden“ | Hinweis; bestellt wird trotzdem automatisch (Vorgabe) | – |
| Zahlungen | unklare Zahlung, Zahlungsabweichung, Rückbuchung (A-09 bis A-12) | zuordnen, erstatten | je Ablauf |
| Rückabwicklung | Widerruf mit Fehlern, RMA, Erstattung fehlgeschlagen (A-18 bis A-20, A-31) | je Ablauf | gesetzliche Fristen |
| Ware | Eingangsabweichung, Transportschaden, doppelte Seriennummer, Inventurdifferenz (A-14, A-36) | je Ablauf | – |
| Pflichten | Pflichtenkalender, Schwachstellen SW, Vorfälle VF, Rückruf ([44](44-herstellerpflichten-konformitaet.md), [46](46-lieferkette-sicherheitsnachweise.md)) | je Ablauf | gesetzlich, z. B. 24 h (kritisch) |
| Betrieb | Feed-Fehler, Siegel, Integritätswarnung, Schreibstopp, Release | je Ablauf | – |

Der Katalog ist im Code als Aufzählung festgelegt; die Tabelle hier und die Hilfe in der Admin-App werden daraus erzeugt. Ein neuer Ablauf, der einen Admin braucht, ist erst fertig, wenn er einen Typ in diesem Katalog hat (Abnahmekriterium).

### 2.5 Rückfälle der Seite selbst

| Rückfall | Was passiert |
|---|---|
| AB | Ein Admin übernimmt einen Punkt („in Arbeit“) und gibt ihn zurück: Status wieder offen, Vermerk. |
| ZU | Frist läuft ab: die im Typ festgelegte Automatik greift (z. B. Bestellung erlischt). Gibt es keine Automatik, steigt die Priorität auf „dringend“ und Wolfgang bekommt eine Mail. |
| FE | Ticketsystem nicht erreichbar: Warteschlange (2.3). Admin-App nicht erreichbar: Webseite oder Admin-MCP. |
| OK | Entscheidung mit Passkey, Ereignis im Journal mit IT-Ticket-ID, Ticket automatisch geschlossen und als erledigt gekennzeichnet. |

Journal: AUFGABE_ANGELEGT und AUFGABE_ABGESCHLOSSEN (Typ, Bezug, Entscheidung, Dauer). So ist nachweisbar, wie schnell reagiert wurde (z. B. bei Meldefristen nach [46](46-lieferkette-sicherheitsnachweise.md)).

## 3. Lagerregel je Artikel

### 3.1 Zwei Arten

Jeder lagerfähige Artikel bekommt **je Lager** eine Lagerregel (Schema `lager`, Tabelle `artikel_lagerregel`):

| Art | Bedeutung | Pflichtfelder |
|---|---|---|
| **Mindestlager** | PPC hält den Artikel selbst vorrätig. Fällt der **freie Bestand** (Bestand minus Reservierungen und feste Zuordnungen) unter den Mindestlagerstand, entsteht der offene Punkt „Mindestlager unterschritten“. | Mindestlagerstand (≥ 1), Zielbestand für den Nachbestellvorschlag, Verpackungseinheit |
| **Extern genügt** | PPC hält keinen eigenen Bestand vor. Es genügt, wenn **mindestens ein zugelassener Lieferant** einen Lagerstand > 0 meldet. | – (Mindestlagerstand 0) |

Ein neuer Artikel ist erst **veröffentlichbar** ([13](13-administration.md)), wenn für jedes **aktive Verkaufslager** eine Lagerregel eingetragen ist (ein reines Ersatzteil-Depot mit `verkauf = false` braucht keine; so umgesetzt in PPCShop 0.6.0). Derzeit gibt es ein Lager (SV-16); weitere Läger bekommen ihre eigene Regel ([38](38-mehrere-laeger-aufwand.md)). Dienstleistungen, Abos und Pakete haben keine Lagerregel; Pakete erben die Verfügbarkeit ihrer Bestandteile.

### 3.2 Was der Kunde sieht (Verfügbarkeit, K-07)

| Lage | Anzeige | Bestellbar |
|---|---|---|
| Freier eigener Bestand > 0 | „Auf Lager“ mit Menge bis 10, darüber „mehr als 10“ | ja |
| Eigener Bestand 0, ein zugelassener Lieferant > 0 | „Lieferbar in x bis y Tagen“ (Prognose, [07](07-import-preis.md)) | ja |
| Eigener Bestand 0, alle zugelassenen Lieferanten 0 oder ohne aktuelle Meldung (älter als 48 h, A-25) | „Derzeit nicht bestellbar“, Knopf „Benachrichtigen, wenn lieferbar“ | nein |
| Artikel gesperrt (Rückruf, Preisfreigabe ausstehend, O-94) | „Vorübergehend nicht bestellbar“ | nein |

Die Prüfkette in der Kasse (K-07 Verfügbarkeit, [47](47-ablaeufe-rueckfaelle.md)) rechnet genau mit dieser Tabelle.

### 3.3 Nachbestellvorschlag

Beim Punkt „Mindestlager unterschritten“ schlägt der Shop vor:

- **Menge** = Zielbestand − freier Bestand − bereits offene Lieferantenbestellungen, aufgerundet auf die Verpackungseinheit.
- **Lieferant** nach der Reihenfolge in Abschnitt 4.

Der Admin bestätigt mit einem Klick, ändert Menge oder Lieferant, oder stellt den Punkt bis zu einem Datum zurück. Eine **automatische Nachbestellung ohne Bestätigung** ist vorbereitet, aber zum Start aus (**O-101, entschieden 9.12.2026**).

**Wann der Punkt entsteht (bestätigt von Wolfgang Preier am 11.12.2026):** nur, wenn der freie Bestand unter dem Mindestlagerstand liegt **und** auch frei + offen bestellt darunter liegt. Ist schon genug nachbestellt, öffnet eine neue Reservierung den Punkt nicht wieder. Bei freiem Bestand 0 ist der Punkt „dringend“; ist die Lage behoben, wird er „hinfällig“. Die Bestätigung legt eine Lieferantenbestellung an (`einkauf.bestellung`, Status „angelegt“, LIEFERANTENBESTELLUNG_ANGELEGT); der Versand an den Lieferanten folgt mit A-13.

## 4. Lieferantenkategorien und Reihenfolge

### 4.1 Kategorien

Jeder Lieferant hat genau eine Kategorie; je Artikel kann sie abweichend festgelegt werden (z. B. ein sonst bevorzugter Distributor ist für Drucker zu vermeiden):

| Kategorie | Bedeutung |
|---|---|
| **1 bevorzugt** | erste Wahl |
| **2 nur wenn nötig** | nur, wenn kein bevorzugter Lieferant liefern kann |
| **3 vermeiden** | nur, wenn sonst gar keiner liefern kann; erzeugt einen Hinweis auf der Seite „Offene Punkte“ |

Weitere Kategorien sind möglich (die Vorgabe lautet „mindestens drei“); die Reihenfolge ist eine Zahl, neue Kategorien lassen sich dazwischen einfügen. Änderungen einer Kategorie: Admin-Stufe 2, Journal LIEFERANTENKATEGORIE_GEAENDERT.

### 4.2 Auswahlregel (ersetzt Kap. 42 Abschnitt 4)

Für jede Auftragszeile, die nicht aus eigenem Bestand bedient wird, und für jeden Nachbestellvorschlag:

1. **Kandidaten:** alle zugelassenen Lieferanten des Artikels mit Lagerstand > 0 (oder bestätigter Lieferzeit) und aktueller Meldung, die diese Zeile **noch nicht abgelehnt** haben.
2. **Kategorie zuerst:** nur Kandidaten der besten vorhandenen Kategorie.
3. **Innerhalb der Kategorie** wie bisher: unter denen, die den zugesagten Liefertermin halten, der niedrigste effektive Einkaufspreis; hält keiner den Termin, der schnellste.
4. Bleibt in der Kategorie keiner, weiter mit der nächstschlechteren Kategorie, wieder ab Schritt 3.

Wolfgang kann im Einzelfall anders wählen (Admin-Stufe 2, Begründung im Journal).

**Folge für den Verkaufspreis:** Die Kalkulation ([07](07-import-preis.md), A-25) rechnet mit dem Lieferanten, den diese Regel **heute** wählen würde, nicht mit dem billigsten aller Lieferanten. Sonst würde der Shop mit dem Preis eines Lieferanten werben, bei dem er gar nicht bestellt (**O-99, entschieden 9.12.2026**).

## 5. Ablehnung, keine Antwort, kein Lieferant

> **Verbindlich (seit 1.0.19, Vorgabe 9.12.2026, 14:04):** Ablehnung, keine Antwort binnen 24 Stunden und „kein Lieferant mehr“ werden **jeweils dem Admin vorgelegt**, als offener Punkt mit IT-Ticket. Bei „kein Lieferant mehr“ entscheidet der Admin, wie es weitergeht; der Shop storniert nicht mehr von selbst.

### 5.1 Ablehnung durch einen Lieferanten (A-13)

Ein Lieferant „lehnt ab“, wenn er die Bestellung ausdrücklich ablehnt (aus welchem Grund auch immer: kein Bestand, Artikel ausgelaufen, Kreditlimit, Fehler) oder nur einen Teil bestätigt (der Rest gilt als abgelehnt).

1. Der Shop **wählt sofort automatisch** den nächsten Lieferanten, zuerst in derselben Kategorie, sonst in der nächstschlechteren (Abschnitt 4), damit keine Zeit verloren geht.
2. **Gleichzeitig** wird die Ablehnung dem Admin vorgelegt: offener Punkt „Lieferant hat abgelehnt“ mit IT-Ticket. Er zeigt Lieferant, Grund, Auftragszeile und den automatisch gewählten Ersatz.
3. Der Admin bestätigt den Ersatz (Punkt erledigt, Ticket geschlossen) oder greift ein: anderen Lieferanten wählen, Ersatzbestellung stornieren, Lieferant oder Zuordnung sperren.

```
Bestellung an Lieferant L1 (Kategorie 1)
   │ abgelehnt ──────────────► offener Punkt + IT-Ticket „Lieferant hat abgelehnt“
   ▼
nächster Kandidat in Kategorie 1? ── ja ──► Bestellung an L2 (automatisch)
   │ nein
   ▼
nächster Kandidat in Kategorie 2, dann 3? ── ja ──► Bestellung an L3 (automatisch)
   │ nein
   ▼
kein Lieferant mehr ─────────► offener Punkt + IT-Ticket, Admin entscheidet (5.4)
```

Journal je Schritt: LIEFERANTENBESTELLUNG_ABGELEHNT (Lieferant, Grund), LIEFERANT_GEWECHSELT (von, nach, Kategorie).

### 5.2 Keine Antwort binnen 24 Stunden

Bestätigt ein Lieferant eine Bestellung nicht binnen **24 Stunden** (Uhrzeit, nicht Werktage), wird das dem Admin vorgelegt: offener Punkt „Lieferant antwortet nicht“ mit IT-Ticket, Priorität dringend. Vorher läuft der Abgleich (G-03); sein Ergebnis steht im Punkt:

| Ergebnis des Abgleichs | Vorschlag im offenen Punkt | Automatik |
|---|---|---|
| Bestellung beim Lieferanten vorhanden | „bestätigt“ eintragen | keine; Admin bestätigt |
| keine Bestellung beim Lieferanten | „als abgelehnt werten“ → Ersatz nach 5.1 | keine; erst der Admin löst den Wechsel aus |
| unklar | beim Lieferanten nachfragen (Telefon, Mail) | **kein** Wechsel, sonst droht eine Doppelbestellung |

### 5.3 Folgen eines Wechsels

| Folge | Regel |
|---|---|
| Einkaufspreis höher | Verkaufspreis bleibt (Vertrag geschlossen, A-13); im offenen Punkt steht der neue Deckungsbeitrag, unter 5 % rot markiert |
| Liefertermin hält nicht mehr | Mail an den Kunden mit neuem Termin und den Möglichkeiten „warten“, „Teillieferung“, „Position stornieren“ (wie bisher A-13) |
| Lieferant der Kategorie „vermeiden“ | im offenen Punkt hervorgehoben |
| Teilbestätigung | bestätigte Menge bleibt beim ersten Lieferanten, der Rest läuft durch die Auswahl |

### 5.4 Kein Lieferant mehr: der Admin entscheidet

Bleibt nach allen Kategorien kein Lieferant übrig und ist kein eigener Bestand frei, legt der Shop den offenen Punkt „Kein Lieferant mehr“ mit IT-Ticket an (Priorität dringend, Frist **1 Werktag**). Die Auftragszeile bekommt den Teilzustand „Beschaffung: wartet auf Entscheidung“; **nichts wird automatisch storniert**. Der Kunde sieht im Konto „Ihre Bestellung wird gerade geprüft“, ohne weitere Mail.

Der Admin wählt eine dieser Entscheidungen:

| Entscheidung | Was passiert |
|---|---|
| **Trotzdem woanders bestellen** | bei einem Lieferanten außerhalb der Auswahl (nicht zugeordnet, gesperrt, ohne gemeldeten Bestand oder neu). Der Admin wählt Lieferant und Einkaufspreis; Admin-Stufe 2, Begründung im Journal; danach weiter wie A-13 |
| **Alternative vorschlagen** | der Admin wählt einen oder mehrere Ersatzartikel; der Kunde bekommt eine Mail mit diesen Vorschlägen zum **aktuellen** Preis (eigene kurze Kasse mit Prüfkette K-01 bis K-20) und kann annehmen oder ablehnen; lehnt er ab oder antwortet nicht binnen 14 Tagen, gilt „Stornieren“ |
| **Kunden fragen** | Mail mit den Möglichkeiten aus der Tabelle unten; der Kunde wählt |
| **Stornieren** | Zeile storniert (AUFTRAGSZEILE_NICHT_LIEFERBAR, BESTELLUNG_STORNIERT für die Zeile), Kunde sofort informiert; bereits Bezahltes nach O-100 |
| **Warten** | z. B. Lieferant meldet Ware in 2 Wochen; Admin setzt ein Datum, Kunde bekommt den neuen Termin mit „warten“, „Position stornieren“ |

Möglichkeiten für den Kunden (bei „Kunden fragen“ und in jeder Storno-Mail):

| Möglichkeit | Wann angeboten | Was passiert |
|---|---|---|
| **Anderes Produkt wählen** | immer | Vorschläge (vom Admin gewählt oder Nachfolger, ähnliche Artikel, „passt dazu“); neue Zeile mit **aktuellem** Preis; Mehrbetrag nachbelastet bzw. auf die Rechnung, Minderbetrag gutgeschrieben |
| **Gutschrift erhalten** | wenn schon bezahlt (Vorkasse, Stripe, eingezogene Lastschrift) | GUTSCHRIFT_ERSTELLT; der Kunde wählt **Guthaben im Kundenkonto** oder **Rückzahlung** auf dem ursprünglichen Zahlungsweg (A-20). Bei Verbrauchern ist die Rückzahlung der Standard |
| **Zeile stornieren** | Kauf auf Rechnung oder SEPA, noch nicht bezahlt | Rechnung bzw. Lastschrift wird um die Zeile gekürzt |
| **Ganzen Auftrag stornieren** | solange noch nichts versandt ist (bei bezahlten Aufträgen mit Gutschrift über alles) | übrige Zeilen werden beim Lieferanten storniert, wo möglich; schon Geliefertes folgt A-18/A-19 |

Die übrigen Zeilen laufen weiter, solange der Kunde nichts anderes wählt. **Frist für die Wahl des Kunden:** 14 Tage, Erinnerung nach 7 Tagen; wählt er nicht, bleibt die Zeile storniert und Bezahltes wird zurückgezahlt, Firmen auf Wunsch als Guthaben (**O-100, entschieden 9.12.2026**). Antwort des Kunden und Fristablauf erzeugen wieder einen offenen Punkt bzw. aktualisieren den bestehenden.

**Entscheidet der Admin nicht binnen 1 Werktag:** Priorität „kritisch“, Mail an Wolfgang, Kommentar im IT-Ticket. Nach 2 Werktagen bekommt der Kunde automatisch die Mail „Lieferung verzögert sich, wir melden uns bis …“ (Datum = heute + 2 Werktage); storniert wird weiterhin nur durch den Admin oder den Kunden.

Pakete: Fällt ein Bestandteil eines Pakets aus, betrifft das die ganze Paketzeile; der offene Punkt schlägt zuerst ein gleichwertiges Paket mit Ersatzbestandteil vor (Kompatibilitätsprüfung).

### 5.5 Rückfälle

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden während der Suche | wie A-06 „AB nach Annahme“; laufende Lieferantenbestellungen werden storniert, wo möglich; offene Punkte dazu werden „hinfällig“ und ihre Tickets geschlossen |
| ZU: Lieferant antwortet nicht | 24 h, Abgleich, dann offener Punkt (5.2) |
| ZU: Admin entscheidet nicht | 5.4 letzter Absatz |
| FE: Schnittstelle des Lieferanten gestört | Bestellung `unklar`, Abgleich; Mail-Vorlage als Rückfallweg ([07](07-import-preis.md)) |
| FE: Mail an den Kunden nicht zustellbar | offener Punkt „Kunde nicht erreichbar“, zusätzlich Anzeige im Konto |
| OK | Lieferant bestätigt; Liefertermin in der Auftragsakte |

## 6. Datenmodell (Auszug)

| Tabelle | Inhalt |
|---|---|
| `lager.artikel_lagerregel` | artikel_id, lager_id, art (`mindestlager` / `extern_genuegt`), mindestbestand, zielbestand, verpackungseinheit |
| `einkauf.lieferant` | lieferant_id, name, kategorie (1, 2, 3 …), gesperrt |
| `einkauf.lieferant_artikel` | lieferant_id, artikel_id, zugelassen, kategorie_abweichend, letzte_meldung, lagerstand, lieferzeit |
| `einkauf.bestellversuch` | auftragszeile_id, lieferant_id, zeitpunkt, ergebnis (`bestätigt`, `abgelehnt`, `unklar`), grund |
| `einkauf.bestellung` | Lieferantenbestellung aus dem Nachbestellvorschlag (seit PPCShop 0.6.0) |
| `aufgabe.offener_punkt` (umgesetzt als `aufgabe.punkt`) | nummer (`OP-<Jahr>-<laufend>`), typ, bezug, frist, prioritaet, admin_stufe, it_ticket_id, ticket_status, status, entscheidung |
| `aufgabe.admin_aktion` | aktion_id, offener_punkt (optional), admin, zeitpunkt, aktion, it_ticket_id, journal_event_id |

## 7. Tests

| Nr. | Szenario | Erwartung |
|---|---|---|
| RF-22 | Bevorzugter Lieferant lehnt ab, zweiter bevorzugter liefert | automatischer Wechsel in Kategorie 1 **und** offener Punkt „Lieferant hat abgelehnt“ mit IT-Ticket; Admin bestätigt, Ticket automatisch geschlossen |
| RF-23 | Alle bevorzugten lehnen ab, „nur wenn nötig“ liefert später als zugesagt | Wechsel in Kategorie 2, Mail mit neuem Termin und drei Möglichkeiten |
| RF-24 | Nur noch ein Lieferant „vermeiden“ | Bestellung dort, im offenen Punkt hervorgehoben |
| RF-25 | Kein Lieferant mehr, Kunde hat per Stripe bezahlt | **keine** automatische Stornierung; offener Punkt mit IT-Ticket; Admin wählt „Kunden fragen“; Verbraucher ohne Wahl nach 14 Tagen: Rückzahlung |
| RF-26 | Kein Lieferant mehr, Admin wählt „trotzdem woanders bestellen“ bei nicht zugeordnetem Lieferanten | Admin-Stufe 2, Begründung im Journal, Bestellung läuft weiter wie A-13 |
| RF-27 | Lieferant antwortet 24 h nicht, Abgleich „unklar“ | offener Punkt „dringend“ mit IT-Ticket, kein Wechsel, keine Doppelbestellung |
| RF-28 | Freier Bestand fällt unter Mindestlager | ein offener Punkt mit Mengen- und Lieferantenvorschlag, Ticket angelegt; zweites Unterschreiten aktualisiert denselben Punkt |
| RF-29 | Artikel „extern genügt“, alle Lieferanten melden 0 | Kasse zeigt „derzeit nicht bestellbar“ (K-07) |
| RF-30 | Ticket im Ticketsystem geschlossen, im Shop nicht entschieden | Punkt bleibt offen. Nur vorgemerkten Abschluss zurücknehmen. Bei endgültigem Abschluss (409) genau ein Folgeticket mit neuer stabiler shop_ref und Bezug zum Vorgänger anlegen |
| RF-31 | Preisfreigabe ausstehend, Mindestaufschlag unterschritten | Artikel „vorübergehend nicht bestellbar“ bis zur Freigabe (O-94) |
| RF-32 | Kein Lieferant mehr, Admin entscheidet 2 Werktage nicht | Priorität kritisch nach 1 Werktag, Mail an Wolfgang; nach 2 Werktagen Verzögerungs-Mail an den Kunden; keine Stornierung |
| RF-33 | Admin erledigt einen offenen Punkt | IT-Ticket automatisch geschlossen und „erledigt“; IT-Ticket-ID mit Link bei der Admin-Aktion, in der Auftragsakte und im Journal |

Die Simulatoren in ShopTest bekommen dafür einen **virtuellen Distributor** (Bestellung annehmen, ablehnen, teilweise bestätigen, schweigen), nach demselben Muster wie Bank und Paketdienst ([31](31-schnittstellentests-risiko.md)).

## 8. Entscheidungen und offene Punkte

| Nr. | Frage | Stand |
|---|---|---|
| O-94 | „Vorübergehend nicht bestellbar“ bei unterschrittenem Mindestaufschlag und ausstehender Preisfreigabe | **entschieden 9.12.2026:** ja; dazu Seite „Offene Punkte“ mit Ticket für alle Admin-Entscheidungen |
| O-99 | Kalkulation mit dem Lieferanten, den die Auswahlregel heute wählen würde | **entschieden 9.12.2026:** ja |
| O-100 | Wenn der Kunde binnen 14 Tagen nicht wählt: Zeile bleibt storniert, Rückzahlung (Firmen auf Wunsch Guthaben) | **entschieden 9.12.2026:** ja |
| O-101 | Automatische Nachbestellung beim Mindestlager ohne Bestätigung | **entschieden 9.12.2026:** zum Start aus, später je Artikel einschaltbar |

## 9. Umsetzung

Modulwoche 4 (Katalog, Import, Preis) für Kategorien, Lagerregel, Auswahlregel und virtuellen Distributor; Woche 5 (Admin-App) für die Seite „Offene Punkte“ mit Ticket als Rahmen, der mit jedem Ablauf wächst; Woche 9 (Kasse) für K-07 sowie Ablehnung, Wechsel und Kundenmitteilung ([17](17-umsetzungsplan.md)).

**Stand der Umsetzung (1.0.29, PPCShop 0.6.0, Doku `docs/lager-kompat.md`):**

| Abschnitt | gebaut | offen |
|---|---|---|
| §2 Offene Punkte | Crate `ppc-aufgabe`: Typenkatalog als Aufzählung im Code (`ppc-core aufgabentypen` gibt die Tabelle aus), Nummer `OP-<Jahr>-<laufend>`, höchstens ein offener Punkt je Typ und Bezug (eine neue Meldung aktualisiert ihn, RF-28), Status offen / in Arbeit / zurückgestellt / erledigt / hinfällig, Abschluss mit Dauer und IT-Ticket-ID (AUFGABE_ANGELEGT, AUFGABE_ABGESCHLOSSEN); Spalte `ticket_status` als Warteschlange (`ausstehend` → `angelegt` → `schliessen`). Angebunden: „Preisfreigabe“ (A-26) und „Mindestlager unterschritten“ | Client zum IT-Ticketsystem (`POST /tickets`, `PATCH /tickets/{id}`, Webhook) mit `ticket-sim` (Arbeitspaket AP-4); Seite in der Admin-App (Woche 5, AP-6); weitere Typen mit ihren Abläufen |
| §3 Lagerregel | Crate `ppc-lager`: Lagerregel je Artikel und Lager (Admin-Stufe 2), Verfügbarkeit K-07 genau nach §3.2 mit „aktuell“ = höchstens doppeltes Feed-Intervall und 48 h, Kategorie vor Lieferzeit, Spanne x + 2 Tage bis zur Lieferprognose; Nachbestellvorschlag und Bestätigung; RF-29 im Test | Pakete erben die Verfügbarkeit (Woche 8); automatische Nachbestellung bleibt aus (O-101) |
| §4 Auswahlregel | Lieferantenwahl nach Kategorie in `ppc-preis` (PPCShop 0.5.0) | – |
| §5 Ablehnung, Wechsel | – | Woche 9 und virtueller Distributor (AP-9) |

Abweichungen vom Datenmodell in §6: Die offenen Punkte stehen in `aufgabe.punkt` (mit Zähler `aufgabe.zaehler` für die Nummer). Eine eigene Tabelle `aufgabe.admin_aktion` gibt es bisher nicht: `journal.admin_aktion` (PPCShop 0.2.1) hält Stufe, Bestätigung und IT-Ticket-ID jeder Admin-Aktion, der Bezug zum offenen Punkt läuft über die IT-Ticket-ID und die Journal-Ereignisse. Ob die Admin-API (AP-3) eine eigene Verknüpfung braucht, wird dort entschieden.

Co-Autor: OpenAI Codex
