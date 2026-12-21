# 20 Kundenkonto, Firmen und Kundenakte

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (A-01 bis A-03).

## Kontoarten

| Art | Merkmal | Regeln |
|---|---|---|
| Privat | keine UID | Verbraucherregeln ([01](01-anforderungen.md)) |
| Firma | UID geprüft (Stufe 2) oder von PPC als Firma freigegeben (z. B. ohne UID: Kleinunternehmer, Verein) | Unternehmerregeln; Nettopreise zuerst; Rechnungskauf nach Freigabe |
| Direktkunde | Von PPC ausgewählt, geschlossener Zugang ab Phase 1 | Persönliche Einladung und bestätigtes Konto für Webkauf, alternativ PPC-Erfassung ohne Webkonto. Nur Rechnung. Historie bleibt bei späterer Firmenzuordnung erhalten. |

Phase 1 nur per persönlicher Freigabe, ab Phase 2 Firmenregistrierung und Anmeldung, ab Phase 3 öffentliche Privatkundenregistrierung einschließlich Laufkundschaft. Siehe [53](53-vertriebsphasen.md). Unterschiede entstehen nur durch die Regeln im Hintergrund.

**Bestellen nur mit bestätigtem Konto (SV-01, 6.12.2026):** Privat per Admin, WhatsApp oder KI-Anruf; Firma per Admin, WhatsApp oder UID. Die Wege werden genau so angezeigt ([35](35-verkauf-firmenfunktionen.md)).

## Firmenkonten mit mehreren Benutzern

| Rolle | Darf |
|---|---|
| Inhaber | alles, Benutzer verwalten, Zahlarten, Mandate, Freigaberecht vergeben; hat selbst das Freigaberecht |
| Admin (Kunden-Admin) | Benutzer und Budgets verwalten, Lieferadressen; **darf Bestellungen freigeben, dem Entscheider gleichgestellt** (8.12.2026); keine Zahlarten und Mandate |
| Besteller | Warenkorb, Bestellung bis zu einem Limit; darüber Freigabe nötig |
| Entscheider | keine eigene Rolle, sondern das Merkmal **Freigaberecht** an einem Account (jede Rolle außer Leser); beim Kunden hinterlegt und auf der Seite „Freigaben“ im Konto für alle Benutzer der Firma sichtbar |
| Buchhaltung | Rechnungen, Belege, offene Posten, Mandate ansehen |
| Leser | alles ansehen, nichts ändern |

Weitere Firmenfunktionen:
- mehrere Lieferadressen (Standorte) und Rechnungsadressen
- Bestellnummer des Kunden (PO) und Kostenstelle je Bestellung, auf der Rechnung gedruckt
- Rahmenkonditionen und Zahlart-Rabatte je Firma
- Wiederbestellung früherer Bestellungen und Pakete
- **Merk- und Bestelllisten** mit eigener Nummer `<Kundennummer>-L-<n>` (SV-04)
- **Budgets** (0, je Mitarbeiter und Monat, je Firma und Monat) mit Freigabe durch Entscheider, Kunden-Admin oder PPC-Admin (gleichgestellt, SV-05, [35](35-verkauf-firmenfunktionen.md))
- Packstationen als Lieferadresse für Paketversand (SV-23)
- später: signierte MCP-Bestellschnittstelle (O-31)

## Anmeldung

Passkey bevorzugt, alternativ Passwort mit TOTP ([04](04-dienste-api-mcp.md)). Jeder Benutzer hat seine eigenen Anmeldedaten; geteilte Konten gibt es nicht.

## Kundenakte

Jedes Konto kann alles nachvollziehen, solange es besteht; Belege bis zum Ende ihrer gesetzlichen Frist. **Lebenslang** nur, wenn der Kunde die „Lebenslange Kundenakte“ wählt (Korrektur 1.0.5, [39](39-datenklassen-loeschung.md)):

| Bereich | Inhalt |
|---|---|
| Aktivitäten | Anmeldungen, Änderungen an Konto, Adressen, Benutzern, Mandaten, Einwilligungen (wer, wann, was) |
| Bestellungen | alle Bestellungen mit Zeitleiste, Positionen, Preisen, Rabatten |
| Belege | Rechnungen, E-Rechnungen, Gutschriften, Lieferscheine, Übergabenachweise, Mahnungen, Löschprotokolle als Download |
| Verträge | Abos, Hosting, Colocation mit Laufzeit, Kündigungsfrist, Rechnungen; Kündigen mit einem Klick |
| Geräte | jedes gekaufte Gerät und jedes Colocation-Gerät mit **Seriennummer**, Kaufdatum, Lieferant (intern), **Gewährleistungsende**, Herstellergarantie, **Update-Zeitraum**, zugehörige Tickets und Reklamationen; Erinnerung vor Gewährleistungsende; **Fremdgeräte und bestehende Anlagen** mit Anschaffungsdatum, Quelle (Händler, Beleg) und **Wartungsverträgen** (Anbieter, Leistung, Laufzeit); für das Anlagenverzeichnis zusätzlich Unterstützungsende mit Quelle; Nachbestell-Codes ([37](37-servicedienste-ideen.md)) |
| **Meine Zustellregel** | je Lieferadresse PLZ, Fahrzeit nach Pilgersdorf, geltende Zustellstaffel bzw. eigene Zustellregel, Kosten bei 100, 200 und 500 € Warenwert; Mail bei jeder Änderung ([09](09-lieferung.md)) |
| Berichte | Quartalsberichte „IT-Sicherheits- und Update-Bericht“ (Abo Anlagenverzeichnis) mit Siegel und Prüflink |
| Tickets | Liste der Tickets aus dem Ticketsystem mit Status und Link |
| Zahlungen | offene Posten, Kundenguthaben mit Bewegungen, Mandate, hinterlegtes Konto für Rücküberweisungen, Bestellgrenze |
| Alarme und Newsletter | aktive Alarme und Anmeldungen, jederzeit sperren oder löschen ohne Rückfrage ([21](21-marketing.md)) |
| Datenschutz | Auskunft als Download, Löschantrag |

Die Geräteakte entsteht aus dem Journal (Einheit, Seriennummer, Verkauf, Übergabe, Rückgabe) und ist eine neu aufbaubare Sicht.

## Aufbewahrung

**Entschieden 7.12.2026 (O-78, Wolfgang Preier):** Es gelten ausschließlich die Datenklassen und die zehn Regeln aus [39](39-datenklassen-loeschung.md). Für das Kundenkonto heißt das:

- Die Akte zeigt alles, solange das Konto besteht; Belege bis zum Ende ihrer gesetzlichen Frist (7 Jahre, OSS 10 Jahre). Lebenslang nur, wenn der Kunde „Lebenslange Kundenakte“ wählt.
- **Löschantrag** (im Konto mit Passkey oder schriftlich): offene Bestellungen, Verträge, offene Posten und Guthaben werden vorher angezeigt und abgeschlossen (Guthaben wird zurücküberwiesen). Konto, Benutzer, Passkeys, Adressen, Listen, Anlagenverzeichnis, Alarme, Zustellregel und Bankverbindung (Klasse B) sowie kurzlebige Daten (Klasse C) werden sofort gelöscht. Belege und Journal (Klasse A) werden **gesperrt**; die Zuordnung `customer_ref` → Kunde bleibt gesperrt bis zum Ende der längsten Frist. Der Kunde bekommt eine Bestätigung mit der Liste, was gelöscht und was bis wann gesperrt ist.
- **Inaktive Konten:** nach 3 Jahren ohne Anmeldung, Bestellung und Vertrag eine Mail, nach weiteren 60 Tagen wie ein Löschantrag; Abnahmevertrag ausgenommen.
- Ein **Löschregister** verhindert, dass eine Wiederherstellung aus einer Sicherung ein gelöschtes Konto zurückbringt.

Co-Autor: OpenAI Codex

## Direktkunden · AP-14

Co-author OpenAI Codex. Entscheidung Wolfgang Preier vom 21.12.2026. PPCShop startet ohne Altdaten. O-40 ist hier nicht anwendbar und keine Startbedingung. Für spätere Shops bleibt die Übernahme optional. ShopLab 0.8.25 erfasst Direktkunden manuell mit neuer Nummer, Kontakten, Adressen und Konditionen. Eine Testfreigabe für Rechnungskauf erfordert einen Passkey.

Co-author OpenAI Codex. ShopLab 0.8.26 ermöglicht persönliche Einladungen nach Rechnungsfreigabe. Der Administrator bestätigt Kontakt und Fassung mit Passkey. Die Kontaktperson richtet im Shop einen auffindbaren Passkey ein. Änderungen und Sperren beenden Sitzungen und offene Einladungen.

Co-author OpenAI Codex. ShopLab 0.8.28 verbindet Kundenpreise, Adressauswahl, Kreditrahmen und externen Testbestand mit Testbestellungen auf Rechnung. Eine Bestätigung und die letzten 50 Bestellungen sind pro Kontakt abrufbar. Nur österreichische Adressen, keine Fakturierung, Mail, Zahlung oder Auslieferung.

Nur für spätere Shops mit Datenübernahme gilt: O-40 ist vor dem ersten Echtdatenlauf zu klären. Quellsystem und verantwortliche Person je Datenbestand, CSV-Feldzuordnung gemäß Kapitel 55, Stichtag, Nummernkreise und Abstimmung mit der Steuerberatung festhalten. Alt-Kundennummer dauerhaft eindeutig auf die Shop-ID abbilden. Offene Posten mit Wertstellung, Währung und Restbetrag sowie laufende Verträge mit nächstem Abrechnungstag und letztem fakturierten Zeitraum separat zuordnen. Doppelte Fakturierung an der Zeitgrenze ausschließen.

Erst Probelauf mit synthetischen Daten, dann kontrollierte Stichtagsübernahme einschließlich zwischenzeitlicher Änderungen. Differenzen vor Freigabe klären. Keine Einladung vor bestätigter Identität und Abstimmung der Summen. Kein automatischer Versand von Altbelegen. ALT-01 bis ALT-03 prüfen Abbruch und Wiederanlauf. Siehe [55](55-technik-phase-1.md).
