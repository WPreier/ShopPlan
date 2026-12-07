# 11 Support, Mails und Nachverfolgung

## Tickets über das Ticketsystem

Tickets werden im **externen Ticketsystem** bearbeitet. Der Shop führt keine eigene Ticketverwaltung. Er kennt nur die Verknüpfung zwischen Ticket und Kunde, Bestellung, Vertrag oder Gerät (Schema `ticket`).

| Eingang | Weg |
|---|---|
| Kontaktformular | tannbru → M-Con → Postfach, das Ticketsystem verarbeitet |
| Kundenkonto | „Frage zu dieser Bestellung / diesem Gerät“: ppc-core übergibt an das Ticketsystem mit Kundennummer, Bestellung, Seriennummer |
| Mail, Telefon | direkt im Ticketsystem |
| MCP | Werkzeug `ticket_uebergeben` (Stub, siehe unten) |

### Schnittstelle zum Ticketsystem (Stub, offen)

Die Schnittstelle ist bewusst offen gelassen (O-24). Der Shop bringt einen Adapter mit festem Vertrag mit, der vorerst nur protokolliert und eine Mail an das Support-Postfach schickt:

| Funktion | Eingabe | Ausgabe |
|---|---|---|
| `ticket_anlegen` | Kundennummer, Betreff, Text, Bezug (Bestellung, Vertrag, Seriennummer), Anhänge | Ticket-ID oder „angenommen per Mail“ |
| `ticket_status` | Ticket-ID | Status, letzte Änderung |
| `tickets_des_kunden` | Kundennummer | Liste mit ID, Betreff, Status, Link |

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
