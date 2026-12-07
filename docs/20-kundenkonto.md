# 20 Kundenkonto, Firmen und Kundenakte

## Kontoarten

| Art | Merkmal | Regeln |
|---|---|---|
| Privat | keine UID | Verbraucherregeln ([01](01-anforderungen.md)) |
| Firma | UID geprüft (Stufe 2) oder von PPC als Firma freigegeben (z. B. ohne UID: Kleinunternehmer, Verein) | Unternehmerregeln; Nettopreise zuerst; Rechnungskauf nach Freigabe |
| Direktkunde | ohne Online-Konto, von PPC angelegt | kann später ein Online-Konto bekommen; die Historie bleibt erhalten |

Der Shop zeigt beiden dieselbe Oberfläche. Unterschiede entstehen nur durch die Regeln im Hintergrund.

**Bestellen nur mit bestätigtem Konto (SV-01, 6.12.2026):** Privat per Admin, WhatsApp oder KI-Anruf; Firma per Admin, WhatsApp oder UID. Die Wege werden genau so angezeigt ([35](35-verkauf-firmenfunktionen.md)).

## Firmenkonten mit mehreren Benutzern

| Rolle | Darf |
|---|---|
| Inhaber | alles, Benutzer verwalten, Zahlarten, Mandate |
| Besteller | Warenkorb, Bestellung bis zu einem Limit; darüber Freigabe nötig |
| Freigeber | Bestellungen anderer freigeben |
| Buchhaltung | Rechnungen, Belege, offene Posten, Mandate ansehen |
| Leser | alles ansehen, nichts ändern |

Weitere Firmenfunktionen:
- mehrere Lieferadressen (Standorte) und Rechnungsadressen
- Bestellnummer des Kunden (PO) und Kostenstelle je Bestellung, auf der Rechnung gedruckt
- Rahmenkonditionen und Zahlart-Rabatte je Firma
- Wiederbestellung früherer Bestellungen und Pakete
- **Merk- und Bestelllisten** mit eigener Nummer `<Kundennummer>-L-<n>` (SV-04)
- **Budgets** (0, je Mitarbeiter und Monat, je Firma und Monat) mit Freigabe per Mail an den Freigeber (SV-05)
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
| Geräte | jedes gekaufte Gerät und jedes Colocation-Gerät mit **Seriennummer**, Kaufdatum, Lieferant (intern), **Gewährleistungsende**, Herstellergarantie, **Update-Zeitraum**, zugehörige Tickets und Reklamationen; Erinnerung vor Gewährleistungsende; **Fremdgeräte und bestehende Anlagen** mit Anschaffungsdatum, Quelle (Händler, Beleg) und **Wartungsverträgen** (Anbieter, Leistung, Laufzeit); für den Digitalen Zwilling zusätzlich Unterstützungsende mit Quelle; Nachbestell-Codes ([37](37-servicedienste-ideen.md)) |
| **Meine Zustellregel** | je Lieferadresse PLZ, Fahrzeit nach Pilgersdorf, geltende Zustellstaffel bzw. eigene Zustellregel, Kosten bei 100, 200 und 500 € Warenwert; Mail bei jeder Änderung ([09](09-lieferung.md)) |
| Berichte | Quartalsberichte „IT-Sicherheits- und Update-Bericht“ (Abo Digitaler Zwilling) mit Siegel und Prüflink |
| Tickets | Liste der Tickets aus dem Ticketsystem mit Status und Link |
| Zahlungen | offene Posten, Kundenguthaben mit Bewegungen, Mandate, hinterlegtes Konto für Rücküberweisungen, Bestellgrenze |
| Alarme und Newsletter | aktive Alarme und Anmeldungen, jederzeit sperren oder löschen ohne Rückfrage ([21](21-marketing.md)) |
| Datenschutz | Auskunft als Download, Löschantrag |

Die Geräteakte entsteht aus dem Journal (Einheit, Seriennummer, Verkauf, Übergabe, Rückgabe) und ist eine neu aufbaubare Sicht.

## Aufbewahrung

> **Korrektur 1.0.5:** Verbindlich sind die Datenklassen und Regeln in [39](39-datenklassen-loeschung.md) (Vorschlag O-78). Abweichend vom Text unten wird die Zuordnung `customer_ref` → Kunde beim Löschantrag **gesperrt** statt gelöscht, Fristen gelten je Dokumentart (OSS 10 Jahre), und ein Löschregister verhindert das Wiederaufleben durch Sicherungen.

- Solange das Konto besteht, bleibt die Akte vollständig.
- Belege werden mindestens 7 Jahre aufbewahrt (§ 132 BAO), auch wenn das Konto früher geschlossen wird.
- **Löschung auf Wunsch (Vorgabe 6.12.2026):** Der Kunde kann sein Konto jederzeit mit allen verbundenen Daten löschen lassen, auch vor Ablauf der Fristen. Ablauf:
  1. Antrag im Konto („Konto und alle Daten löschen“) mit Passkey-Bestätigung oder schriftlich; offene Bestellungen, Verträge, Guthaben und offene Posten werden vorher angezeigt und abgeschlossen (Guthaben wird zurücküberwiesen).
  2. Gelöscht werden Kundenakte, Adressen, Benutzer, Passkeys, Geräteakte, Tickets-Verknüpfungen, Alarme, Einwilligungen (bis auf den Nachweis), Push-Token, Nachbestell-Codes, selbst eingetragene Geräte und **die Zuordnung `customer_ref` → Kunde**.
  3. Das Journal bleibt unverändert und prüfbar, ist aber keiner Person mehr zuordenbar (KUNDE_GELOESCHT ohne Personendaten).
  4. Bestätigung per Mail an die letzte Adresse, danach wird auch diese gelöscht.
- **Grenze:** Rechnungen und andere Buchungsbelege muss PPC 7 Jahre aufbewahren (§ 132 BAO, § 11 UStG); auf ihnen stehen Name und Anschrift. Sie bleiben im WORM-Archiv, getrennt vom gelöschten Konto, und werden nur für Steuer und Prüfung verwendet. Das erlaubt Art 17 Abs 3 lit b DSGVO. Mehr bleibt nicht..
