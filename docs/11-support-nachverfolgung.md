# 11 Support, Mails und Nachverfolgung

## Tickets

Jede Kundenanfrage wird ein Ticket, egal über welchen Weg sie kommt:

| Eingang | Umsetzung |
|---|---|
| Kontaktformular | ppc-contact (bestehend) übergibt an M-Con; M-Con meldet über seine signierte Webhook-Outbox an ppc-support |
| Konto | „Frage zu dieser Bestellung“, Rückgabe, Reklamation; das Ticket ist automatisch mit dem Vorgang verknüpft |
| Mail | eigenes Support-Postfach; ein kleines Rust-Modul holt Mails über IMAP und ordnet Antworten über die Ticket-ID im Betreff und im Header zu |
| MCP | `ticket_anlegen` für angemeldete Kunden |
| Telefon | PPC legt das Ticket in der Admin-App an |

| Eigenschaft | Umsetzung |
|---|---|
| Status | neu, in Arbeit, wartet auf Kunde, wartet auf Lieferant, gelöst, geschlossen |
| Zuordnung | Kunde, Bestellung, Einheit (Seriennummer), Rückgabe |
| Fristen | Reaktionsziel je Kategorie; Erinnerung in der Admin-App |
| Benachrichtigung | Mail bei jeder Statusänderung und Antwort, Verlauf im Konto |
| Anhänge | Fotos und PDFs, Virenprüfung, nur in der App-Zone gespeichert |
| Rechtliches | Rücktrittserklärungen und Gewährleistungsfälle in Tickets werden erkannt und zusätzlich als Journal-Ereignis erfasst (Fristen) |

**Eigenes IT-Helpdesk-Produkt:** PPC verkauft selbst eine IT-Helpdesk-Software. Hat sie eine API, kann ppc-support Tickets dorthin spiegeln, statt eine zweite Ticketverwaltung zu führen (O-24). Der Shop braucht nur die Verknüpfung zu Bestellung und Kunde.

## KI-Assistent im Support (optional)

Ein lokaler Assistent darf Antworten auf häufige Fragen vorschlagen:
- Lieferzeit
- Rückgabe
- Kompatibilität
- Status einer Bestellung

Dafür gilt:
1. Er kennzeichnet sich deutlich als KI, bevor der Kunde mit ihm schreibt (Art 50 KI-Verordnung, seit 2.8.2026).
2. Auf Wunsch und bei Rechtsfragen übergibt er an einen Menschen.
3. Er sagt nichts zu Preisen, Rabatten, Rechtsauskünften oder Kulanz, was nicht aus den Daten stammt.
4. Gespräche werden als Ticket gespeichert.

## Mails

Alle Mails gehen über M-Con. M-Con bestätigt erst, wenn Nachricht und .eml im Archiv sind. Für den Shop bekommt M-Con zwei Erweiterungen:
- Vorlagen für Transaktionsmails
- PDF-Anhänge über die HMAC-API

| Mail | Auslöser | Anhang |
|---|---|---|
| Konto bestätigen | Registrierung | – |
| Bestellbestätigung | Bestellung | Bestellung (PDF/A), AGB, Rücktrittsbelehrung, Muster-Formular |
| Zahlung eingegangen | ZAHLUNG_EINGEGANGEN | – |
| Rechnung | RECHNUNG_ERSTELLT | Rechnung (PDF/A, mit EPC-QR bei Überweisung) |
| Zustellung heute, Zeitfenster | Tourenfreigabe | – |
| Übergabe bestätigt | UEBERGABE | Lieferschein (PDF/A) |
| Paket versandt | PAKET_VERSANDT | – (Link zur Sendungsverfolgung) |
| Eingang Ihres Rücktritts | RUECKTRITT_ERKLAERT | Bestätigung (PDF/A) |
| Gutschrift, Erstattung | GUTSCHRIFT_ERSTELLT | Gutschrift (PDF/A) |
| Ticket angelegt, Antwort, Status | Support | – |
| Zahlungserinnerung | offene Rechnung | Rechnung |

Der Hash jeder rechtlich relevanten Mail (Bestätigung, Rücktritt, Rechnung) kommt als MAIL_ZUGESTELLT ins Journal. Damit ist die Bestätigung auf einem dauerhaften Datenträger nachweisbar.

SPF, DKIM und DMARC sind am Mailserver bzw. im DNS gesetzt.

## Auftrags- und Sendungsverfolgung

Das Konto zeigt je Bestellung eine Zeitleiste aus den Journal-Ereignissen: bestellt, bezahlt, beim Lieferanten bestellt, eingetroffen, Tour geplant (mit Zeitfenster), zugestellt oder versandt (mit Sendungsstatus), Rechnung, Rückgabe, Gutschrift.

| Quelle | Aktualisierung |
|---|---|
| eigene Ereignisse | sofort |
| Lieferant (Liefertermin, Lieferavis) | mit dem Feed bzw. DESADV |
| Paketdienst | Abfrage alle 2 Stunden bzw. Webhook, falls angeboten |

Dieselbe Zeitleiste liefern `GET /api/sendung/{id}` und das MCP-Werkzeug `bestellstatus`.
