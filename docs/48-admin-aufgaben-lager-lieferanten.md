# 48 Admin-Aufgaben, Mindestlager und Lieferantenwahl

Fassung 1.0.18 · neu am 9. Dezember 2026 · Vorgabe Wolfgang Preier vom 9.12.2026, 13:33 Uhr. Ergänzt [42](42-geschaeftsregeln-ablaeufe.md) (Abschnitte 4 und 7), [47](47-ablaeufe-rueckfaelle.md) (A-06, A-13, A-26), [07](07-import-preis.md), [11](11-support-nachverfolgung.md) und [13](13-administration.md). Grafik: [24 Lieferantenwahl](../diagramme/24_lieferantenwahl.png).

> **Verbindlich (seit 1.0.18):** Wo dieses Kapitel und ältere Kapitel sich unterscheiden, gilt dieses Kapitel. Das betrifft vor allem die Beschaffungsregel in Kap. 42 Abschnitt 4: Die **Lieferantenkategorie** kommt jetzt **vor** dem Preis.

## 1. Worum es geht

Drei Vorgaben vom 9.12.2026 hängen zusammen:

1. **Alles, was der Admin entscheiden muss, steht an einem Ort**: auf der Seite „Offene Punkte“ der Admin-App, und zusätzlich als Ticket im IT-Ticketsystem.
2. **Jeder Artikel hat eine Lagerregel**: einen Mindestlagerstand je Lager, oder die Angabe, dass es reicht, wenn ein zugelassener Lieferant Bestand hat.
3. **Lieferanten haben Kategorien** (bevorzugt, nur wenn nötig, vermeiden). Bestellt wird in dieser Reihenfolge. Lehnt ein Lieferant ab, wählt der Shop automatisch den nächsten. Bleibt keiner übrig, wird die Position storniert und der Kunde sofort informiert, mit Wahlmöglichkeiten.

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
| Ticket | Ticketnummer im IT-Ticketsystem und Link |
| Status | offen, in Arbeit (wer), erledigt (Entscheidung, wer, wann), hinfällig (Grund, z. B. Kunde hat selbst storniert) |

Es gibt **höchstens einen offenen Punkt je Typ und Bezug**. Tritt dieselbe Lage erneut auf (z. B. Mindestlager wieder unterschritten), wird der bestehende Punkt aktualisiert, nicht ein zweiter angelegt.

### 2.3 Ticket im IT-Ticketsystem

Jeder offene Punkt erzeugt über die Ticketschnittstelle ([11](11-support-nachverfolgung.md)) ein Ticket:

- `POST /tickets` mit `shop_ref` = Nummer des offenen Punkts (Idempotenz: kein doppeltes Ticket), Kategorie „Admin-Entscheidung“, Priorität wie oben, Bezug, Frist und Link auf die Admin-Seite. Personendaten nur so weit nötig (Kundennummer statt Name, wo möglich).
- Ändert sich der Punkt (Frist, Priorität, erledigt), schreibt der Shop einen Kommentar; ist er erledigt, wird das Ticket mit der Entscheidung geschlossen.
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
| **Kein Lieferant mehr verfügbar** | Abschnitt 5 | nur Hinweis, Kunde ist schon informiert; ggf. Ersatzartikel anlegen | – |
| **Lieferant bestätigt nicht** | A-13, 1 Werktag ohne Bestätigung | Abgleich, als abgelehnt werten | 1 Werktag |
| **Lieferung überfällig** | A-14 | beim Lieferanten nachfragen, Kunde informieren | täglich |
| **Ausweichen auf „vermeiden“** | Abschnitt 4: Bestellung ginge nur noch an einen Lieferanten der Kategorie „vermeiden“ | Hinweis; bestellt wird trotzdem automatisch (Vorgabe) | – |
| **Deckungsbeitrag unter 5 %** | A-13 nach Lieferantenwechsel | Hinweis | – |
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
| OK | Entscheidung mit Passkey, Ereignis im Journal, Ticket geschlossen. |

Journal: AUFGABE_ANGELEGT und AUFGABE_ABGESCHLOSSEN (Typ, Bezug, Entscheidung, Dauer). So ist nachweisbar, wie schnell reagiert wurde (z. B. bei Meldefristen nach [46](46-lieferkette-sicherheitsnachweise.md)).

## 3. Lagerregel je Artikel

### 3.1 Zwei Arten

Jeder lagerfähige Artikel bekommt **je Lager** eine Lagerregel (Schema `lager`, Tabelle `artikel_lagerregel`):

| Art | Bedeutung | Pflichtfelder |
|---|---|---|
| **Mindestlager** | PPC hält den Artikel selbst vorrätig. Fällt der **freie Bestand** (Bestand minus Reservierungen und feste Zuordnungen) unter den Mindestlagerstand, entsteht der offene Punkt „Mindestlager unterschritten“. | Mindestlagerstand (≥ 1), Zielbestand für den Nachbestellvorschlag, Verpackungseinheit |
| **Extern genügt** | PPC hält keinen eigenen Bestand vor. Es genügt, wenn **mindestens ein zugelassener Lieferant** einen Lagerstand > 0 meldet. | – (Mindestlagerstand 0) |

Ein neuer Artikel ist erst **veröffentlichbar** ([13](13-administration.md)), wenn für jedes Lager eine Lagerregel eingetragen ist. Derzeit gibt es ein Lager (SV-16); weitere Läger bekommen ihre eigene Regel ([38](38-mehrere-laeger-aufwand.md)). Dienstleistungen, Abos und Pakete haben keine Lagerregel; Pakete erben die Verfügbarkeit ihrer Bestandteile.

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

Der Admin bestätigt mit einem Klick, ändert Menge oder Lieferant, oder stellt den Punkt bis zu einem Datum zurück. Eine **automatische Nachbestellung ohne Bestätigung** ist vorbereitet, aber zum Start aus (Vorschlag **O-101**).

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

**Folge für den Verkaufspreis:** Die Kalkulation ([07](07-import-preis.md), A-25) rechnet mit dem Lieferanten, den diese Regel **heute** wählen würde, nicht mit dem billigsten aller Lieferanten. Sonst würde der Shop mit dem Preis eines Lieferanten werben, bei dem er gar nicht bestellt (Vorschlag **O-99**).

## 5. Ablehnung durch einen Lieferanten

### 5.1 Ablauf (neu in A-13)

Ein Lieferant „lehnt ab“, wenn er die Bestellung ausdrücklich ablehnt (aus welchem Grund auch immer: kein Bestand, Artikel ausgelaufen, Kreditlimit, Fehler), wenn er nur einen Teil bestätigt (der Rest gilt als abgelehnt), oder wenn er nach 1 Werktag nicht bestätigt **und** der Abgleich ergibt, dass keine Bestellung bei ihm besteht (G-03: nie blind doppelt bestellen).

```
Bestellung an Lieferant L1 (Kategorie 1)
   │ abgelehnt
   ▼
nächster Kandidat in Kategorie 1? ── ja ──► Bestellung an L2
   │ nein
   ▼
nächster Kandidat in Kategorie 2, dann 3? ── ja ──► Bestellung an L3
   │ nein
   ▼
kein Lieferant mehr: Zeile nicht lieferbar (5.3)
```

Jeder Wechsel geschieht **automatisch und sofort**, ohne auf den Admin zu warten. Journal je Schritt: LIEFERANTENBESTELLUNG_ABGELEHNT (Lieferant, Grund), LIEFERANT_GEWECHSELT (von, nach, Kategorie).

### 5.2 Folgen eines Wechsels

| Folge | Regel |
|---|---|
| Einkaufspreis höher | Verkaufspreis bleibt (Vertrag geschlossen, A-13); offener Punkt „Deckungsbeitrag unter 5 %“ nur als Hinweis |
| Liefertermin hält nicht mehr | Mail an den Kunden mit neuem Termin und den Möglichkeiten „warten“, „Teillieferung“, „Position stornieren“ (wie bisher A-13) |
| Lieferant der Kategorie „vermeiden“ | Hinweis auf „Offene Punkte“ |
| Teilbestätigung | bestätigte Menge bleibt beim ersten Lieferanten, der Rest läuft durch die Auswahl |

### 5.3 Kein Lieferant mehr

Bleibt nach allen Kategorien kein Lieferant übrig und ist kein eigener Bestand frei, wird die **betroffene Auftragszeile storniert** (AUFTRAGSZEILE_NICHT_LIEFERBAR, BESTELLUNG_STORNIERT für die Zeile) und der Kunde **sofort** informiert: per Mail, im Kundenkonto und, bei Firmen mit Freigabe, auch an den Freigeber. Die Mail nennt die Zeile, den Grund in einfachen Worten und diese Möglichkeiten:

| Möglichkeit | Wann angeboten | Was passiert |
|---|---|---|
| **Anderes Produkt wählen** | immer | Link auf Vorschläge (Nachfolger, ähnliche Artikel, „passt dazu“); das neue Produkt kommt mit **aktuellem** Preis als neue Zeile in diesen Auftrag (eigene kurze Kasse mit Prüfkette, K-01 bis K-20). Preisdifferenz: Mehrbetrag wird nachbelastet bzw. auf die Rechnung gesetzt, Minderbetrag gutgeschrieben |
| **Gutschrift erhalten** | wenn schon bezahlt (Vorkasse, Stripe, eingezogene Lastschrift) | Gutschrift über die Zeile (GUTSCHRIFT_ERSTELLT). Der Kunde wählt: **Guthaben im Kundenkonto** oder **Rückzahlung** auf dem ursprünglichen Zahlungsweg (A-20). Bei Verbrauchern ist die Rückzahlung der Standard; Guthaben nur, wenn sie es ausdrücklich wählen |
| **Zeile stornieren** | Kauf auf Rechnung oder SEPA, noch nicht bezahlt | Zeile bleibt storniert, Rechnung bzw. Lastschrift wird um die Zeile gekürzt |
| **Ganzen Auftrag stornieren** | Kauf auf Rechnung oder SEPA, solange noch nichts versandt ist; bei bezahlten Aufträgen ebenfalls, dann mit Gutschrift über alles | übrige Zeilen werden beim Lieferanten storniert, wo möglich; schon gelieferte Ware folgt A-18/A-19 |

Die übrigen Zeilen des Auftrags laufen weiter, solange der Kunde nichts anderes wählt.

**Frist für die Wahl:** 14 Tage. Wählt der Kunde nicht, bleibt es bei der stornierten Zeile; ist schon bezahlt, wird **zurückgezahlt** (bei Firmen auf Wunsch als Guthaben) (Vorschlag **O-100**). Erinnerung nach 7 Tagen.

Pakete: Fällt ein Bestandteil eines Pakets aus, betrifft das die ganze Paketzeile; der Shop schlägt zuerst ein gleichwertiges Paket mit Ersatzbestandteil vor (Kompatibilitätsprüfung).

Auf der Seite „Offene Punkte“ erscheint ein Hinweis „Kein Lieferant mehr verfügbar“, damit der Admin den Artikel prüft (Zuordnungen, neuer Lieferant, Artikel auslaufen lassen).

### 5.4 Rückfälle

| Rückfall | Was passiert |
|---|---|
| AB durch Kunden während der Suche | wie A-06 „AB nach Annahme“; laufende Lieferantenbestellungen werden storniert, wo möglich |
| ZU: Lieferant bestätigt nicht | 1 Werktag, dann Abgleich; ergibt er „keine Bestellung“, gilt das als Ablehnung (5.1); ergibt er „unklar“, offener Punkt, **kein** Wechsel (sonst Gefahr der Doppelbestellung) |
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
| `aufgabe.offener_punkt` | nummer, typ, bezug, frist, prioritaet, admin_stufe, ticket_id, status, entscheidung |

## 7. Tests

| Nr. | Szenario | Erwartung |
|---|---|---|
| RF-22 | Bevorzugter Lieferant lehnt ab, zweiter bevorzugter liefert | automatischer Wechsel in Kategorie 1, kein offener Punkt außer Hinweis bei DB < 5 % |
| RF-23 | Alle bevorzugten lehnen ab, „nur wenn nötig“ liefert später als zugesagt | Wechsel in Kategorie 2, Mail mit neuem Termin und drei Möglichkeiten |
| RF-24 | Nur noch ein Lieferant „vermeiden“ | Bestellung dort, Hinweis auf „Offene Punkte“ |
| RF-25 | Kein Lieferant mehr, Kunde hat per Stripe bezahlt | Zeile storniert, Mail sofort, Kunde wählt Guthaben; Verbraucher ohne Wahl nach 14 Tagen: Rückzahlung |
| RF-26 | Kein Lieferant mehr, Firma auf Rechnung, 3 Zeilen | Kunde storniert ganzen Auftrag; übrige Lieferantenbestellungen storniert |
| RF-27 | Lieferant antwortet nicht, Abgleich „unklar“ | kein Wechsel, offener Punkt, keine Doppelbestellung |
| RF-28 | Freier Bestand fällt unter Mindestlager | ein offener Punkt mit Mengen- und Lieferantenvorschlag, Ticket angelegt; zweites Unterschreiten aktualisiert denselben Punkt |
| RF-29 | Artikel „extern genügt“, alle Lieferanten melden 0 | Kasse zeigt „derzeit nicht bestellbar“ (K-07) |
| RF-30 | Ticket im Ticketsystem geschlossen, im Shop nicht entschieden | Punkt bleibt offen, Ticket wird wieder geöffnet |
| RF-31 | Preisfreigabe ausstehend, Mindestaufschlag unterschritten | Artikel „vorübergehend nicht bestellbar“ bis zur Freigabe (O-94) |

Die Simulatoren in ShopTest bekommen dafür einen **virtuellen Distributor** (Bestellung annehmen, ablehnen, teilweise bestätigen, schweigen), nach demselben Muster wie Bank und Paketdienst ([31](31-schnittstellentests-risiko.md)).

## 8. Entscheidungen und offene Punkte

| Nr. | Frage | Stand |
|---|---|---|
| O-94 | „Vorübergehend nicht bestellbar“ bei unterschrittenem Mindestaufschlag und ausstehender Preisfreigabe | **entschieden 9.12.2026:** ja; dazu Seite „Offene Punkte“ mit Ticket für alle Admin-Entscheidungen |
| O-99 | Kalkulation mit dem Lieferanten, den die Auswahlregel heute wählen würde | Vorschlag |
| O-100 | Wenn der Kunde bei „kein Lieferant mehr“ binnen 14 Tagen nicht wählt: Zeile bleibt storniert, Rückzahlung (Firmen auf Wunsch Guthaben) | Vorschlag |
| O-101 | Automatische Nachbestellung beim Mindestlager ohne Bestätigung | Vorschlag: zum Start aus, später je Artikel einschaltbar |

## 9. Umsetzung

Modulwoche 4 (Katalog, Import, Preis) für Kategorien, Lagerregel, Auswahlregel und virtuellen Distributor; Woche 5 (Admin-App) für die Seite „Offene Punkte“ mit Ticket als Rahmen, der mit jedem Ablauf wächst; Woche 9 (Kasse) für K-07 sowie Ablehnung, Wechsel und Kundenmitteilung ([17](17-umsetzungsplan.md)).
