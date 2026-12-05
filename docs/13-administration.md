# 13 Administration (Windows-App)

## Aufbau

Die Admin-App verwendet denselben Stack wie CurdCMS: WPF, C#, .NET 10 LTS, MVVM. Modelle, Validierung und API-Client liegen in einer gemeinsamen Bibliothek. Die App spricht **nur** mit der Admin-API von ppc-core. Auf dem Arbeitsplatz liegen keine Datenbank-Zugangsdaten.

| Bereich | Funktionen |
|---|---|
| Katalog | Produkte, Merkmale, Kategorien, Bilder, Pflichtangaben (GPSR, Energie, Ladegerät, Garantie, Updates), Zuordnung zu Händlerartikeln, Seiten neu erzeugen, Prüfung „veröffentlichbar“ |
| Beschaffung | Feeds, Laufprotokolle, Staging-Fehler, Lieferantenbestellungen, Wareneingang mit Seriennummern und Charge |
| Preise | Regeln, Vorschläge freigeben oder ablehnen, Kundenkonditionen, Zahlart-Rabatte, Aktionen mit 30-Tage-Tiefstpreis |
| Kunden | Konten, Freigabe für Rechnungskauf, UID-Prüfungen, Direktkunden anlegen und für sie bestellen, DSGVO-Anfragen |
| Aufträge | Bestellungen, Angebote, Rechnungen, offene Posten, Skonto, Zahlungserinnerungen, Zahlungsabgleich (camt, Stripe, Mollie) |
| Lieferung | Touren planen und freigeben, Zustellgeräte verwalten und sperren, Pakete in AT |
| Rückgaben | Rücktritte, Abholungen, Entsorgung, Gutschriften, Guthaben, Auszahlungen |
| Support | Tickets, Antworten, Vorlagen, Fristen |
| Belege | Archiv durchsuchen, Papierausnahmen und offene Scans |
| Journal | nur lesen: Ereignisse je Einheit, Charge, Vorgang; Ergebnis von ppc-verify; Storno als eigene Aktion |
| Buchführung | Monatsabschluss, BuErf-Paket, Kontrollliste, Status der Brücke |
| Betrieb | Dienststatus, Feed-Alarme, Siegel, Sicherungen, Zertifikatsabläufe, seda-Cache |

## Sicherheit

1. Verbindung nur über WireGuard mit Rosenpass, darin mTLS mit Gerätezertifikat (Schlüssel im TPM).
2. Anmeldung mit Windows Hello oder FIDO2-Schlüssel.
3. **Jede ändernde Aktion wird signiert**, mit Ed25519 und ML-DSA-65. .NET 10 bringt ML-DSA mit (Windows 11 24H2/25H2, Windows Server 2025). ppc-core prüft beide Signaturen und schreibt ADMIN_AKTION ins Journal.
4. Kritische Aktionen verlangen eine zweite Bestätigung mit Begründung:
   - Preisfreigabe außerhalb der Schutzregel
   - Storno
   - Auszahlung von Guthaben
   - Freigabe für Rechnungskauf
   - Sperre eines Zustellgeräts
5. Verteilung als signiertes MSIX-Paket. Bau und Signatur per PowerShell-Skript.

## Tests

Die Admin-App wird über FlaUI (UI-Automatisierung, C#) getestet. Die gleichen Abläufe stehen in `ppc-test-mcp` als Werkzeug `admin_aktion` zur Verfügung, damit der KI-Agent sie prüfen kann.
