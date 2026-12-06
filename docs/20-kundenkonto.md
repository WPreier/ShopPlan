# 20 Kundenkonto, Firmen und Kundenakte

## Kontoarten

| Art | Merkmal | Regeln |
|---|---|---|
| Privat | keine UID | Verbraucherregeln ([01](01-anforderungen.md)) |
| Firma | UID geprüft (Stufe 2) oder von PPC als Firma freigegeben (z. B. ohne UID: Kleinunternehmer, Verein) | Unternehmerregeln; Nettopreise zuerst; Rechnungskauf nach Freigabe |
| Direktkunde | ohne Online-Konto, von PPC angelegt | kann später ein Online-Konto bekommen; die Historie bleibt erhalten |

Der Shop zeigt beiden dieselbe Oberfläche. Unterschiede entstehen nur durch die Regeln im Hintergrund.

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
- später: signierte MCP-Bestellschnittstelle (O-31)

## Anmeldung

Passkey bevorzugt, alternativ Passwort mit TOTP ([04](04-dienste-api-mcp.md)). Jeder Benutzer hat seine eigenen Anmeldedaten; geteilte Konten gibt es nicht.

## Kundenakte

Jedes Konto kann **lebenslang, mindestens 7 Jahre rückwirkend**, alles nachvollziehen:

| Bereich | Inhalt |
|---|---|
| Aktivitäten | Anmeldungen, Änderungen an Konto, Adressen, Benutzern, Mandaten, Einwilligungen (wer, wann, was) |
| Bestellungen | alle Bestellungen mit Zeitleiste, Positionen, Preisen, Rabatten |
| Belege | Rechnungen, E-Rechnungen, Gutschriften, Lieferscheine, Übergabenachweise, Mahnungen, Löschprotokolle als Download |
| Verträge | Abos, Miete, Leasing, Colocation mit Laufzeit, Kündigungsfrist, Rechnungen; Kündigen mit einem Klick |
| Geräte | jedes gekaufte, gemietete oder geleaste Gerät mit **Seriennummer**, Kaufdatum, Lieferant (intern), **Gewährleistungsende**, Herstellergarantie, **Update-Zeitraum**, zugehörige Tickets und Reklamationen; Erinnerung vor Gewährleistungsende |
| Tickets | Liste der Tickets aus dem Ticketsystem mit Status und Link |
| Zahlungen | offene Posten, Gutschriften mit Auszahlungsstatus, Mandate, hinterlegtes Konto für Auszahlungen |
| Alarme und Newsletter | aktive Alarme und Anmeldungen, jederzeit sperren oder löschen ohne Rückfrage ([21](21-marketing.md)) |
| Datenschutz | Auskunft als Download, Löschantrag |

Die Geräteakte entsteht aus dem Journal (Einheit, Seriennummer, Verkauf, Übergabe, Rückgabe) und ist eine neu aufbaubare Sicht.

## Aufbewahrung

- Solange das Konto besteht, bleibt die Akte vollständig.
- Belege werden mindestens 7 Jahre aufbewahrt (§ 132 BAO), auch wenn das Konto früher geschlossen wird.
- Schließt der Kunde das Konto, werden Personendaten gelöscht, sobald keine Aufbewahrungspflicht mehr besteht. Vorher sind sie gesperrt und nur für Pflichten nutzbar ([22](22-datenschutz.md)).
