# 11 Support, Mails und Nachverfolgung

## Tickets über das Ticketsystem

Tickets werden im **externen Ticketsystem** bearbeitet. Der Shop führt keine eigene Ticketverwaltung. Er kennt nur die Verknüpfung zwischen Ticket und Kunde, Bestellung, Vertrag oder Gerät (Schema `ticket`).

| Eingang | Weg |
|---|---|
| Kontaktformular | tannbru → M-Con → Postfach, das Ticketsystem verarbeitet |
| Kundenkonto | „Frage zu dieser Bestellung / diesem Gerät“: ppc-core übergibt an das Ticketsystem mit Kundennummer, Bestellung, Seriennummer |
| Mail, Telefon | direkt im Ticketsystem |
| MCP | Werkzeug `ticket_uebergeben` (Stub, siehe unten) |
| Admin-Entscheidungen (seit 1.0.18) | jeder offene Punkt der Admin-Seite erzeugt ein Ticket der Kategorie „Admin-Entscheidung“; die IT-Ticket-ID wird bei jeder zugehörigen Admin-Aktion gespeichert und als Link „IT-Ticket <ID>“ angezeigt; entschieden wird im Shop, danach schließt der Shop das Ticket automatisch als erledigt (über `PATCH /tickets/{ticket_id}` mit Status `erledigt` und Kommentar, umgesetzt in 1.0.20) ([48](48-admin-aufgaben-lager-lieferanten.md) Abschnitt 2.3) |

### Ticketschnittstelle (O-24, umgesetzt in 1.0.20)

Die Gegenseite im IT-Ticketsystem ist seit 9.12.2026 gebaut (Fassung 1.0.20 dieses Plans). Der Shop spricht eine kleine, versionierte HTTP-Schnittstelle in **beide Richtungen**. Die Schlüssel trägt Wolfgang Preier auf beiden Servern ein; sie stehen nie im Git.

**Shop → Ticketsystem** (Basis `/api/v1/partner/shop`, nur diese Routen, alle signiert):

| Aufruf | Inhalt | Antwort |
|---|---|---|
| `GET /health` | – | `status: ok` (prüft Erreichbarkeit und Signatur) |
| `POST /tickets` | `shop_ref` (1–64 Zeichen, eindeutig, Idempotenz), `kunde` mit `nummer` und optional `name`, `kategorie` (`admin_entscheidung`, `bestellung`, `kunde`), `prioritaet` (`P1`–`P4`), `betreff`, `text`, optional `bezug` (`art`, `id`, `url`, z. B. Bestellung B-77) und `fristhinweis` (Datum). Unbekannte Felder werden abgelehnt. | 201 mit Ticket; gleiche `shop_ref` noch einmal: 200 mit demselben Ticket und `neu: false` |
| `GET /tickets/{ticket_id}` | – | Ticket (siehe unten) |
| `GET /tickets?kunde={kundennummer}` | – | Liste der Tickets dieses Kunden |
| `POST /tickets/{ticket_id}/kommentare` | `text`, optional `autor` | 201; geschlossenes Ticket: 409 |
| `PATCH /tickets/{ticket_id}` | `status` (`erledigt`, `hinfaellig`, `offen` zum Wiederöffnen), optional `kommentar` (Entscheidung, Admin, Zeitpunkt) | Ticket mit neuem Status; zweiter gleicher Aufruf ändert nichts; geschlossenes Ticket wieder öffnen: 409 („geschlossen bleibt geschlossen“, neues Ticket anlegen) |
| `DELETE /kunden/{kundennummer}` | Löschantrag nach Kap. 39 | Anzahl der Tickets, deren Kundenbezug entfernt wurde |

Ein Ticket kommt immer in derselben Form zurück: `ticket_id` (Form `JJ-NNNN`, z. B. `26-0091`), `nummer`, `shop_ref`, `status` (`offen`, `in_arbeit`, `inaktiv`, `abgelaufen`, `erledigt`, `geschlossen`), `prioritaet`, `kategorie`, `betreff`, `link`, `erstellt`, `geaendert`, `geschlossen`, `neu`. Der Shop speichert `ticket_id` und `link` an der Admin-Aktion und zeigt den Link „IT-Ticket <ticket_id>“ (Kap. 48 Abschnitt 2.3). Der Link führt auf die Ticketseite für Mitarbeiter, nicht für Kunden.

`erledigt` und `hinfaellig` merken den Abschluss vor; das Ticketsystem schließt und archiviert vorgemerkte Tickets am nächsten Werktag um 23:00 Uhr. Beide Befehle ergeben in der Antwort `erledigt`. Den Unterschied aus dem eigenen Entscheidungsprotokoll lesen. Erst `geschlossen` ist endgültig.

**Ticketsystem → Shop** (Webhook an `https://konto.ppcshop.online/hooks/tickets`, hinter sedat, signiert mit dem zweiten Schlüssel). Körper `{ id, event, zeit, daten }`; `daten` enthält `ticket_id`, `shop_ref` und je nach Ereignis `status`, `vorher`, `fazit` oder `text`:

| Ereignis | Wann |
|---|---|
| `ticket.status_geaendert` | neuer Status im Ticketsystem (nicht, wenn der Shop ihn selbst gesetzt hat) |
| `ticket.antwort` | Rückfrage eines Mitarbeiters, mit Text → offener Punkt bzw. Aufgabe in der Admin-App |
| `ticket.geschlossen` | Ticket geschlossen, mit Fazit |
| `ticket.frist` | Frist des Tickets abgelaufen → Aufgabe in der Admin-App (Kap. 42) |

Antwortet der Shop nicht mit 2xx, wiederholt das Ticketsystem nach 1, 2, 4 … Minuten, höchstens alle 6 Stunden; die `id` bleibt gleich, der Shop verwirft Doppelte (Kap. 40).

| Regel | Festlegung |
|---|---|
| Signatur | Kopfzeilen `X-PPC-Zeit` (Unix-Sekunden), `X-PPC-Nonce` (16–128 Zeichen `A-Z a-z 0-9 _ -`), `X-PPC-Signatur` = HMAC-SHA-256 (Hex) über `METHODE\nPFAD_MIT_ABFRAGE\nZEIT\nNONCE\nSHA256_HEX(KÖRPER)`; Zeitfenster 300 s; Nonce 24 h gespeichert |
| Schlüssel | je Richtung ein eigener Schlüssel, mindestens 32 Zeichen; ohne Schlüssel ist die Schnittstelle aus |
| Netz | TLS 1.3; nur erlaubte Quell-Adressen (leere Liste sperrt); 120 Anfragen pro Minute |
| Idempotenz | `shop_ref` bzw. Webhook-`id` dauerhaft eindeutig (Kap. 40) |
| Datenschutz | E-Mail und Telefon des Kunden gehen **nicht** ins Ticketsystem, der Kontakt läuft über den Shop; der Text enthält nur, was der Admin zur Entscheidung braucht; Löschung nach Kap. 39 über `DELETE /kunden/…`; AV-Vertrag nötig, wenn das Ticketsystem für PPC von Dritten betrieben wird |
| Anhänge | noch nicht; Belege bleiben im Shop und werden über den Bezug verlinkt |
| Ausfall | ist das Ticketsystem nicht erreichbar, legt der Shop das Ticket in eine Warteschlange und schickt zusätzlich eine Mail an das Support-Postfach; die Statusseite zeigt Orange |
| Version | `/api/v1/…`; Testsimulator `ticket-sim` im Shop (Kap. 31) bildet genau diese Aufrufe nach |

Im öffentlichen MCP gibt es `ticket_uebergeben` als Stub: ohne Anmeldung keine Personendaten; das Werkzeug antwortet mit dem Kontaktweg und einem Link zum Kontaktformular. Die Schnittstelle oben ist dafür der Adapter.

**Rechtliches:** Rücktrittserklärungen und Gewährleistungsfälle, die über das Ticketsystem eingehen, müssen im Shop erfasst werden (Fristen, Journal). Das geschieht zum Start manuell in der Admin-App, später über die Schnittstelle.

## KI-Assistent im Support (optional, später)

Ein lokaler Assistent darf Antworten vorschlagen (Lieferzeit, Rückgabe, Kompatibilität). Er kennzeichnet sich als KI (Art 50 KI-VO), übergibt auf Wunsch an einen Menschen und sagt nichts zu Preisen, Rabatten, Recht oder Kulanz, was nicht aus den Daten stammt.

## Mails

Alle Mails gehen über M-Con. Der Shopvertrag mit HMAC v2, Idempotenz, Statusabgleich und Webhook steht in [55](55-technik-phase-1.md) (AP-12). **Texte und Anhänge erzeugt ppc-core** (askama für den Text, ppc-docgen für PDFs) und übergibt sie fertig über die HMAC-API. M-Con bleibt unverändert; Anhänge kann es bereits.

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

Co-Autor: OpenAI Codex

Für IF-11 gilt der [PPCShop-Vertrag mit M-Con](https://github.com/WPreier/PPCShop/blob/main/docs/schnittstellen/m-con.md). MAIL_ZUGESTELLT setzt einen gesonderten Nachweis voraus. Der Rückläuferweg ist bis zur Abnahme von AP-12 offen.

RF-30: Bei endgültigem Status `geschlossen` oder 409 zuerst den aktuellen Zustand lesen. Bleibt die Fachaufgabe offen, für die nächste Ticketgeneration eine neue `shop_ref` dauerhaft speichern. Alle Wiederholungen dieser Generation verwenden dieselbe Referenz. Doppelte Abschlussmeldungen des Vorgängers lösen kein weiteres Ticket aus. Der Shop speichert den Entscheidungsgrund selbst.

## O-24 · Vertragsabgleich 17.12.2026

Geprüft an [KMBHelp Schnittstellen](https://github.com/WPreier/KMBHelp/blob/1a70eaa2c5c91f7c951a3e85cb6b93fbb80b5d77/docs/schnittstellen.md) und [Statusabbildung im Code](https://github.com/WPreier/KMBHelp/blob/1a70eaa2c5c91f7c951a3e85cb6b93fbb80b5d77/apps/api/src/partner-shop.ts). Für den Partnerzugang PARTNER_SHOP_SECRET und PARTNER_SHOP_IP_ALLOWLIST prüfen. Für den Rückweg PARTNER_SHOP_WEBHOOK_URL und PARTNER_SHOP_WEBHOOK_SECRET setzen. Fehlt die Rückwegkonfiguration, sammelt der Worker keine Ereignisse. Eigene Shop-Änderungen werden nicht zurückgemeldet. Antwort sofort speichern, nach Unterbrechung GET je Ticket abgleichen. Fehlende Rückfragen separat im Helpdesk prüfen.

Abnahme mit Testkunde und eindeutiger Referenz. Health prüfen, Anlage nach verlorener Antwort mit gleicher Referenz und neuer Nonce wiederholen (201, dann 200 und neu=false). GET und Kundenliste vergleichen. Kommentar nach unklarer Antwort nicht blind doppeln. Beide Abschlussgründe, Rücknahme, Archivierung, 409, neue Generation und doppelte Webhook-ID prüfen. Webhook erst nach dauerhafter Verarbeitung quittieren. GET auf fremdes Ticket muss 404 ergeben. DELETE am Testkunden entfernt den Kundenbezug. Die Freigabe erfordert einen realen Test beider Richtungen.
