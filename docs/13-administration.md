# 13 Administration (Windows-App)

## Entscheidung vom 20.12.2026 · Co-Autor OpenAI Codex

Administratoren verwalten Zugänge interaktiv an der Serverkonsole oder per SSH mit Terminal. Dafür ist der berechtigte Wechsel zum Dienstkonto erforderlich. Die Weboberfläche bleibt für die Kontenverwaltung schreibgeschützt. Nur die Bindung eines vorher genehmigten Passkeys per Einmalcode bleibt im Browser möglich. Die dritte Fehlanmeldung sperrt zehn Minuten. Die zehnte Sperre bleibt bis zur manuellen Freigabe bestehen und erzeugt eine Mail- und Ticketaufgabe. [Betriebsanleitung](https://github.com/WPreier/PPCShop/blob/main/docs/console.md). Ältere Webfreigaben für Konten und Passkeys sind historisch. Die übrigen Fachfreigaben bleiben getrennt zu behandeln.

## Aufbau

Die Admin-App ist eine Windows-Anwendung in WPF, C#, .NET 10 LTS, MVVM. Sie ist **strikt vom Kern getrennt**: Sie spricht **nur** mit der Admin-API und dem Admin-MCP von ppc-core. Auf dem Arbeitsplatz liegen keine Datenbank-Zugangsdaten und keine Geschäftslogik, nur Darstellung und Eingabe.

Diese Trennung hält zwei Wege offen:
- KI-Werkzeuge im Büro können dieselben Funktionen über den Admin-MCP nutzen.
- Admin-App und CurdCMS können später zu einem Produkt zusammenwachsen, ohne den Kern zu ändern. Die Template-Sprache wird dann Liquid ([03](03-webseiten-seda.md)).

| Bereich | Funktionen |
|---|---|
| **Offene Punkte** (Startseite, seit 1.0.18) | alles, was ein Admin entscheiden muss: offene Bestellungen und Freigaben, Preisfreigaben, Mindestlager unterschritten, Lieferantenprobleme, Zahlungen, Fristen, Pflichten; je Punkt Frist, Priorität, Schaltflächen für die Entscheidung und Link zum Ticket im IT-Ticketsystem ([48](48-admin-aufgaben-lager-lieferanten.md)) |
| Katalog | Produkte, Merkmale, Kategorien, Artikelgruppen, Bilder, 3D-Modelle, Pflichtangaben, Kompatibilitätsmerkmale, Zuordnung zu Händlerartikeln, Seiten neu erzeugen, Prüfung „veröffentlichbar“ |
| Pakete | Paket-Editor: Stückliste aus Produkten und Dienstleistungen, Wahlpositionen, automatischer Preis, Kompatibilitätsprüfung, Vorschau |
| Beschaffung | **Lieferanten mit Kategorie** (bevorzugt, nur wenn nötig, vermeiden; je Artikel abweichend), **Lagerregel je Artikel und Lager** (Mindestlager oder „extern genügt“), Nachbestellvorschläge, Feeds, Laufprotokolle, Lieferantenbestellungen mit Bestellversuchen, Wareneingang mit Seriennummern und Etikettendruck auf dem DYMO LabelWriter 5XL am LAN ([09](09-lieferung.md)), Reklamationen beim Lieferanten |
| Preise | Regeln, Vorschläge freigeben, Kundenkonditionen, **Zahlart-Rabatte je Artikel, Gruppe, Kunde**, Aktionen, **Marktpreise mit Verlauf** |
| Kunden | Konten, Firmen und Firmenbenutzer, Freigabe für Rechnungskauf, Kreditlimit, UID-Prüfungen, SEPA-Mandate, Sperren, Direktkunden, DSGVO-Anfragen |
| Aufträge | Bestellungen, Angebote, Rechnungen, offene Posten, Skonto, **Mahnwesen**, Zahlungsabgleich (camt, Stripe), Rückbuchungen |
| Verträge | Abos, Hosting, Colocation: anlegen, ändern, verlängern, kündigen, sperren; Abrechnungslauf; Hosting-Hardware und Colocation-Geräte |
| Lieferung | Touren planen und freigeben, Zustell-Konten und Passkeys sperren, Pakete, Lieferstörungen |
| Rückgaben | Widerrufe, Abholungen, Datenlöschung, Entsorgung, Gutschriften, Guthaben, Rücküberweisungen |
| Support | Liste der verknüpften Tickets im Ticketsystem, Erfassung von Widerrufen und Gewährleistungsfällen aus Tickets |
| Marketing | Newsletter schreiben und versenden (nur an bestätigte Empfänger), Alarme, Feeds |
| Belege | Archiv, Vorlagen mit Vorschau und Freigabe, Papierausnahmen |
| Journal | nur lesen: Ereignisse je Einheit, Charge, Vorgang, Vertrag; Ergebnis von ppc-verify; Siegel; Storno als eigene Aktion |
| Buchführung | Monatsabschluss, BuErf-Paket, OSS-Meldedaten, Inventur, Status der Brücke |
| Statistik | Besuche, Suchbegriffe, Umsatz, Ertrag je Einheit ([21](21-marketing.md)) |
| Betrieb | Dienststatus, Feed- und Crawler-Alarme, Siegel, Zertifikatsabläufe, seda-Speicher |

## Sicherheit

1. Verbindung zu `admin.ppcshop.online` über TLS 1.3 mit X25519MLKEM768. Erreichbar **nur aus dem lokalen Büronetz** (O-30, 8.12.2026). Von außen nur über das VPN des Büros direkt ins Büronetz; das ist Infrastruktur des Büros, nicht des Shops. Externe Zugriffe laufen über ein Internet-Transportnetz ohne Verbindung zum Admin-Netz. Keine eigenen Zertifikate.
2. Anmeldung mit **Passkey** (Windows Hello oder FIDO2-Schlüssel) über die WebAuthn-Schnittstelle von Windows.
3. **Entschieden 7.12.2026 (O-82, Wolfgang Preier):** Es gelten die **vier Admin-Stufen** aus [41](41-architektur-sicherheit-pruefung.md), Abschnitt 4. Stufe 1 (Lesen) und Stufe 2 (gewöhnliche Änderungen, Audit und ADMIN_AKTION im Journal) ohne erneute Bestätigung; Stufe 3 (Preisfreigabe, Storno, Rechnung, Erstattung bis 1.000 €) mit erneuter Passkey-Bestätigung oder Freigabesitzung bis 15 min; Stufe 4 (Bankverbindung, Auszahlungskonten, Erstattung über 1.000 €, Schlüssel, Admin-Zugänge, Massenlöschung) mit servergebundener Transaktionsbestätigung, Kontrolle am zweiten Gerät, nicht synchronisierbarem Hardware-Schlüssel und 24 h Wartezeit. Die frühere Regel „jede ändernde Aktion mit Passkey bestätigt“ entfällt.
4. Kritische Aktionen verlangen eine Begründung und, sobald es mehrere Personen gibt, eine zweite Person:
   - Preisfreigabe außerhalb der Schutzregel
   - Storno
   - Rücküberweisung von Guthaben
   - Bestellfreigabe über der Bestellgrenze
   - Freigabe für Rechnungskauf, Kreditlimit
   - Sperre und Entsperrung
   - Freigabe einer Belegvorlage
5. Rollen für spätere Mitarbeiter: Verwaltung, Zustellung, Buchhaltung (nur lesen), Technik.
6. Verteilung als MSIX-Paket, signiert mit einem **OV-Code-Signing-Zertifikat von DigiCert oder GlobalSign** (Entscheidung 6.12.2026, O-41). Der Schlüssel liegt nach den Regeln des CA/Browser-Forums auf einem Hardware-Token bzw. im Cloud-HSM des Anbieters (DigiCert KeyLocker bzw. GlobalSign-Cloud-Signatur), nie als Datei. Die Laufzeit ist begrenzt (höchstens rund 15 Monate), daher jährlicher Wechsel im Betriebshandbuch. Signiert wird beim Release-Bau auf dem Build-Rechner; zusätzlich signiert ppc-signer das Release-Manifest. Bau per PowerShell. Das ist kein Widerspruch zu „keine eigene PKI“: Das Zertifikat stammt von einer öffentlichen Stelle.

## Stand der Umsetzung (1.0.30, PPCShop 0.7.0)

Gebaut im Repository PPCShop als Crate `ppc-admin` (Migration 0010, Doku `docs/admin-api.md`): Passkey-Anmeldung mit eigener WebAuthn-Prüfung auf AWS-LC, die vier Admin-Stufen, Sitzungen, Vorgänge der Stufe 4 mit zweitem Gerät und 24 h Wartezeit, Zugriff nur aus dem Büronetz, Maschinenzugang nur lesend.

**Bestätigt von Wolfgang Preier am 16.12.2026 (Auslegungen A-ADM-01 bis A-ADM-07):**

1. A-ADM-01: Erstzugang über die Server-Konsole (`ppc-admin einrichten`, Bestätigung `server_konsole`), nur solange kein gültiger Passkey existiert.
2. A-ADM-02: eigene WebAuthn-Prüfung statt `webauthn-rs`; die Attestierung wird gelesen, aber noch nicht gegen FIDO MDS3 geprüft; „Hardware-Schlüssel“ heißt Flag BE = 0.
3. A-ADM-03: Fristen: Sitzung höchstens 12 h, Challenge 5 min, Einzelbestätigung 5 min, Vorgang binnen 1 h bestätigen und danach 7 Tage ausführbar, Einrichtungscode 24 h, Sperre nach 5 Fehlversuchen in 15 min.
4. A-ADM-04: Konto sperren und Passkey widerrufen sind Stufe 3, Entsperren ist Stufe 4.
5. A-ADM-05: Bestätigen darf jedes Konto der Stufe 4 mit Hardware-Schlüssel, auch das anlegende, solange es nur eine Person gibt (Punkt 4 oben).
6. A-ADM-06: TLS 1.3 mit X25519MLKEM768 vor `ppc-admin` ist noch nicht gebaut; der Dienst lauscht bis dahin per HTTP auf `127.0.0.1:8095`. Vor Stufe 0 nötig.
7. A-ADM-07: Die Mail an die zweite Adresse bei Stufe 4 wird nur als `admin.mitteilung` angelegt, bis es den Mailversand gibt.

Offen: TLS vor dem Dienst, MDS3-Prüfung, Fachendpunkte (AP-6), Admin-MCP, die Windows-App selbst.

## Admin-MCP

Der Admin-MCP bietet dieselben Funktionen wie die Admin-API als MCP-Werkzeuge, mit derselben Anmeldung und derselben Bestätigung je Admin-Stufe ([41](41-architektur-sicherheit-pruefung.md), O-82). Lesende Werkzeuge (Berichte, Suche, Status) dürfen KI-Assistenten im Büro ohne Bestätigung nutzen, ändernde nie ohne Passkey.

## Tests

Die Admin-App wird über FlaUI getestet. Dieselben Abläufe stehen in `ppc-test-mcp` als Werkzeug `admin_aktion` zur Verfügung (mit Test-Passkey auf Staging).
