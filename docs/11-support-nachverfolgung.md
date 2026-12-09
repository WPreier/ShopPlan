# 11 Support, Mails und Nachverfolgung

## Tickets über das Ticketsystem

Tickets werden im **externen Ticketsystem** bearbeitet. Der Shop führt keine eigene Ticketverwaltung. Er kennt nur die Verknüpfung zwischen Ticket und Kunde, Bestellung, Vertrag oder Gerät (Schema `ticket`).

| Eingang | Weg |
|---|---|
| Kontaktformular | tannbru → M-Con → Postfach, das Ticketsystem verarbeitet |
| Kundenkonto | „Frage zu dieser Bestellung / diesem Gerät“: ppc-core übergibt an das Ticketsystem mit Kundennummer, Bestellung, Seriennummer |
| Mail, Telefon | direkt im Ticketsystem |
| MCP | Werkzeug `ticket_uebergeben` (Stub, siehe unten) |
| Admin-Entscheidungen (seit 1.0.18) | jeder offene Punkt der Admin-Seite erzeugt ein Ticket der Kategorie „Admin-Entscheidung“; die IT-Ticket-ID wird bei jeder zugehörigen Admin-Aktion gespeichert und als Link „IT-Ticket <ID>“ angezeigt; entschieden wird im Shop, danach schließt der Shop das Ticket automatisch als erledigt (dafür braucht die Schnittstelle `PATCH /tickets/{ticket_id}` mit Status „erledigt“ und Abschlusskommentar) ([48](48-admin-aufgaben-lager-lieferanten.md) Abschnitt 2.3) |

### Ticketschnittstelle (Vorschlag O-24, 8.12.2026)

Wolfgang Preier setzt die Gegenseite im externen Ticketsystem selbst um. Der Shop braucht dafür eine kleine, versionierte HTTP-Schnittstelle in **beide Richtungen**:

**Shop → Ticketsystem** (Basis `/api/v1/partner/shop`, Dienstkonto mit eigener Rolle, nur diese Routen):

| Aufruf | Inhalt | Antwort |
|---|---|---|
| `POST /tickets` | `shop_ref` (eindeutig, Idempotenz), Kunde (Kundennummer, Name, Mail, Telefon; nur so viel wie nötig), Kategorie, Priorität, Betreff, Text, Bezug (Bestellnummer, Vertrag, Seriennummer, Gerät), Anhänge (max. 10 MB, Typen begrenzt), Fristhinweis (z. B. „Rücktritt“, „Gewährleistung“) | `ticket_id`, Ticketnummer, Status, Link für den Kunden |
| `GET /tickets/{ticket_id}` | – | Status, letzte Änderung, öffentliche Antworten |
| `GET /tickets?kunde={kundennummer}` | – | Liste für das Kundenkonto (ID, Betreff, Status, Link) |
| `POST /tickets/{ticket_id}/kommentare` | Nachricht des Kunden aus dem Konto | Kommentar-ID |
| `PATCH /tickets/{ticket_id}` (neu 1.0.19) | Status (`erledigt`, `hinfällig`, `offen` zum Wiederöffnen), Abschlusskommentar mit Entscheidung, Admin, Zeitpunkt | neuer Status |
| `DELETE /kunden/{kundennummer}` | Löschantrag nach Kap. 39 | Liste: gelöscht bzw. gesperrt bis |

**Ticketsystem → Shop** (Webhook an `konto.ppcshop.online/hooks/tickets`, hinter sedat): `ticket.status_geaendert`, `ticket.antwort`, `ticket.geschlossen`, `ticket.frist` (Rücktritt oder Gewährleistung erkannt → Aufgabe in der Admin-App, Kap. 42).

| Regel | Festlegung |
|---|---|
| Sicherheit | TLS 1.3 (hybrid), jede Anfrage **HMAC-SHA-256** über Methode, Pfad, Zeitstempel, Nonce und Inhalt; Zeitfenster 5 min; Nonce 24 h gespeichert; je Richtung eigener Schlüssel; nur erlaubte Quell-Adressen |
| Idempotenz | `shop_ref` bzw. `ereignis_id` dauerhaft eindeutig (Kap. 40) |
| Datenschutz | nur nötige Daten; Löschung nach Kap. 39 über `DELETE /kunden/…`; AV-Vertrag nötig, wenn das Ticketsystem für PPC von Dritten betrieben wird |
| Ausfall | ist das Ticketsystem nicht erreichbar, legt der Shop das Ticket in eine Warteschlange und schickt zusätzlich eine Mail an das Support-Postfach; die Statusseite zeigt Orange |
| Version | `/api/v1/…`, OpenAPI-Beschreibung von beiden Seiten; Testsimulator `ticket-sim` im Shop (Kap. 31) |

Im öffentlichen MCP gibt es `ticket_uebergeben` als Stub: ohne Anmeldung keine Personendaten; das Werkzeug antwortet mit dem Kontaktweg und einem Link zum Kontaktformular. Sobald Ticketsystem eine API hat, wird nur der Adapter getauscht.

**Rechtliches:** Rücktrittserklärungen und Gewährleistungsfälle, die über das Ticketsystem eingehen, müssen im Shop erfasst werden (Fristen, Journal). Das geschieht zum Start manuell in der Admin-App, später über die Schnittstelle.

## KI-Assistent im Support (optional, später)

Ein lokaler Assistent darf Antworten vorschlagen (Lieferzeit, Rückgabe, Kompatibilität). Er kennzeichnet sich als KI (Art 50 KI-VO), übergibt auf Wunsch an einen Menschen und sagt nichts zu Preisen, Rabatten, Recht oder Kulanz, was nicht aus den Daten stammt.

## Mails

Alle Mails gehen über M-Con. **Texte und Anhänge erzeugt ppc-core** (askama für den Text, ppc-docgen für PDFs) und übergibt sie fertig über die HMAC-API. M-Con bleibt unverändert; Anhänge kann es bereits.

| Mail | Auslöser | Anhang |
|---|---|---|
| Konto bestätigen | Registrierung | – |
| Opt-in bestätigen | Newsletter, Alarm | – |
| Bestellbestätigung | Bestellung | Bestellung (PDF/A), AGB, Rücktrittsbelehrung, Muster-Formular |
| Vertragsbestätigung | Abo, Hosting | Vertrag, Leistungsbeschreibung, AGB, ggf. AV-Vertrag |
| Zahlung eingegangen | ZAHLUNG_EINGEGANGEN | – |
| Rechnung | RECHNUNG_ERSTELLT | Rechnung (PDF/A), E-Rechnung (ebInterface) nach Wahl des Kunden |
| Vorabinformation Lastschrift | Lastschrift geplant | – |
| Zahlungserinnerung, Mahnung | Mahnwesen | Mahnung (PDF/A) |
| Sperrankündigung, Sperre | Mahnwesen | – |
| Zustellung heute, Zeitfenster | Tourenfreigabe | – |
| Übergabe bestätigt, abgestellt | UEBERGABE, ABGESTELLT | Lieferschein (PDF/A), Foto bei Abstellung |
| Paket versandt | PAKET_VERSANDT | Link zur Sendungsverfolgung |
| Lieferverzug | neue Prognose | – |
| Eingang Ihres Widerrufs | RUECKTRITT_ERKLAERT | Bestätigung (PDF/A) |
| Gutschrift, Erstattung | GUTSCHRIFT_ERSTELLT | Gutschrift (PDF/A) |
| Löschprotokoll | DATENLOESCHUNG | Protokoll (PDF/A) |
| Preis- oder Verfügbarkeitsalarm | Alarm ausgelöst | – |
| Newsletter | Versand | – (Abmeldelink) |
| Verlängerung, Preisanpassung, Kündigungsbestätigung | Vertrag | Bestätigung (PDF/A) |

Der Hash jeder rechtlich relevanten Mail kommt als **MAIL_ANGENOMMEN** ins Journal (aus `content_sha256` der M-Con-Antwort und dem Webhook `sent`); `sent` heißt nur „vom eigenen Server angenommen“. Meldet der Empfängerserver die Annahme, folgt MAIL_ZUGESTELLT (Korrektur 1.0.5, [42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 8). SPF, DKIM und DMARC sind gesetzt.

## Auftrags- und Sendungsverfolgung

Das Konto zeigt je Bestellung und je Vertrag eine Zeitleiste aus den Journal-Ereignissen: bestellt, bezahlt, beim Lieferanten bestellt, eingetroffen, Tour geplant, zugestellt oder versandt, Rechnung, Rückgabe, Gutschrift, Tickets.

| Quelle | Aktualisierung |
|---|---|
| eigene Ereignisse | sofort |
| Lieferant | mit Feed bzw. DESADV |
| Paketdienst | alle 2 Stunden bzw. Webhook |
| Ticketsystem | über die Schnittstelle, sobald vorhanden |
