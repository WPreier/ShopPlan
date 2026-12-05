# 04 Formulare, Bridges und MCP

## Muster jeder Bridge

Alle Bridges folgen ppc-contact:

1. Annahme nur von sedat (PROXY-Protokoll, Allowlist). Forwarded-Header bestimmen nie die Client-Adresse.
2. Strenge Prüfung von Origin oder Referer, Rate-Limit je IP (Token-Bucket und Zeitfenster), ALTCHA bei Formularen, die Bots anziehen.
3. Feste Schemata für alle Felder, unbekannte Felder werden abgelehnt.
4. Aufruf von ppc-core über mTLS mit Idempotenz-Schlüssel. Bridges halten keine Geschäftsdaten.
5. Seiten mit Daten (Konto, Warenkorb, Kasse, Bestätigung, Tickets) werden serverseitig mit askama gerendert. Fehler im Template fallen beim Bauen auf.

![Weg einer Bestellung](../diagramme/02_anfragefluss.png)

## Endpunkte

| Bridge | Pfad | Zweck |
|---|---|---|
| ppc-account | `POST /api/konto/registrieren` | Konto anlegen, E-Mail bestätigen, zweiten Faktor einrichten (Pflicht) |
| | `POST /api/konto/anmelden`, `/api/konto/mfa` | Passwort, dann TOTP oder Passkey |
| | `/api/konto/passkey/*` | Passkey registrieren und verwenden |
| | `GET /api/konto` | Übersicht: Bestellungen, Status, Belege, Guthaben, Tickets, Adressen |
| | `POST /api/konto/widerruf` | Widerrufsbutton (§ 13a FAGG), sofortige Eingangsbestätigung mit Zeitpunkt |
| | `POST /api/konto/auskunft`, `/api/konto/loeschen` | DSGVO |
| ppc-shop | `GET /api/preise`, `/api/lager` | Kundenpreise und Lagerstand der sichtbaren Artikel |
| | `GET /api/suche` | Volltextsuche (serverseitig gerenderte Trefferliste) |
| | `POST /api/warenkorb` | hinzufügen, ändern, entfernen; Variante mit/ohne Netzteil |
| | `GET /api/kasse` | Zusammenfassung mit allen Pflichtinformationen, neu berechnet |
| | `POST /api/kasse/bestellen` | „Zahlungspflichtig bestellen“ |
| | `POST /api/angebot` | Angebotsanfrage (Server, Sonderkonfiguration) |
| | `POST /api/rueckgabe` | Rückgabe anmelden, Abholung anfordern |
| | `GET /api/sendung/{id}` | Status von Auftrag und Sendung (angemeldet) |
| ppc-payhook | `POST /api/zahlung/stripe`, `POST /api/zahlung/mollie` | Webhooks (Kapitel [08](08-zahlung.md)) |
| ppc-support | `POST /api/support/ticket`, `GET /api/support/ticket/{id}`, `POST /api/support/ticket/{id}/antwort` | Tickets ([11](11-support-nachverfolgung.md)) |
| ppc-contact | `/api/contact`, `/api/challenge` | Kontaktformular (bestehend); Nachricht wird zusätzlich Ticket |
| ppc-mcp | `/mcp` | MCP-Server (siehe unten) |

Die OpenAPI-Beschreibungen entstehen je Modul im Repository `ppcshop` und sind Grundlage der Vertragstests.

## Sitzungen und Schutz

| Thema | Umsetzung |
|---|---|
| Sitzung | Zufalls-ID mit 256 Bit, Cookie `__Host-ppc`, Secure, HttpOnly, SameSite=Strict; Inhalt in Redis; 30 min Leerlauf, max. 12 h |
| CSRF | SameSite=Strict, Origin-Prüfung, Token in serverseitig gerenderten Formularen |
| Passwort | Argon2id; Abgleich mit Liste geleakter Passwörter (offline) |
| Zweiter Faktor | TOTP oder Passkey, zehn Wiederherstellungscodes; E-Mail-Code nur als Rückfall mit Verzögerung |
| Kontosperre | steigende Wartezeit je Konto und je IP; Mail an Kunden |
| Cookies | nur das Sitzungscookie nach Anmeldung; kein Banner nötig |
| Direktkunden | ohne Online-Konto; Bestellungen legt PPC in der Admin-App an |

## Kasse im Detail

1. **Kundentyp und Adresse** bestimmen Steuer, Lieferarten und Zahlarten nach der Regel-Tabelle in [01](01-anforderungen.md).
2. **UID-Prüfung Stufe 2** über FinanzOnline (Rückfall VIES) bei EU-Firmen. Das Ergebnis wird mit Zeitpunkt und Abfrage-ID gespeichert. Ohne gültiges Ergebnis gibt es keine Steuerbefreiung.
3. **Pflichtinformationen** werden vor dem Button vollständig angezeigt:
   - § 4 FAGG
   - ab 27.9.2026 der Gewährleistungs-Hinweis
   - Rücktrittsrecht bzw. Ausnahme
4. **Preisprüfung**: Weicht ein Preis vom Seitenpreis ab, zeigt die Kasse den Unterschied, der Kunde bestätigt.
5. **Bestellen** erzeugt in einer Transaktion:
   - Auftrag
   - Belegnummer
   - Journal-Ereignis VERKAUF über ppc-ledger
   - Zahlungsauftrag
6. **Bestätigung** über M-Con: PDF/A mit Bestelldaten, AGB, Rücktrittsbelehrung und Muster-Formular. Der Hash der .eml geht ins Journal.

## MCP-Server `ppc-mcp`

Der Shop bietet eine MCP-Schnittstelle (Streamable HTTP über sedat). KI-Assistenten von Kunden können damit suchen, vergleichen und den Bestellstatus abfragen.

| Werkzeug | Anmeldung | Inhalt |
|---|---|---|
| `produkt_suchen` | nein | Treffer mit Bruttopreis, Lieferbarkeit, Link |
| `produkt_details` | nein | technische Daten und alle Pflichtangaben wie auf der Seite |
| `vergleichen` | nein | bis zu vier Produkte nebeneinander |
| `liefergebiet_pruefen` | nein | PLZ: Zustellung, Paket oder nur Abholung |
| `bestellstatus` | ja | Status von Auftrag, Zahlung und Sendung eigener Bestellungen |
| `rueckgabe_anmelden` | ja | wie im Konto, mit denselben Fristen |
| `ticket_anlegen` | ja | Support-Ticket zu eigener Bestellung |

Regeln:
1. **Anmeldung** über OAuth 2.1 nach der MCP-Spezifikation. Sie nutzt dieselben Konten und denselben zweiten Faktor wie der Shop.
2. **Bestellungen** werden über MCP nicht abgeschlossen. Ein Kauf braucht den Bestellbutton im Shop, damit alle Pflichtinformationen gezeigt und bestätigt werden.
3. **Schutz** wie bei den Bridges: Rate-Limits, keine Daten fremder Kunden. Jede Antwort trägt Quelle und Zeitpunkt.
4. **Testwerkzeuge** gibt es nur in `ppc-test-mcp` auf Staging ([tests/testclient.md](../tests/testclient.md)).
