# ppc-testclient und ppc-test-mcp

Stand 5.12.2026 · Entwurf

Zwei Werkzeuge aus demselben Rust-Crate:

- **`ppc-testclient`**: Kommandozeilenprogramm, das alle Szenarien aus [`szenarien.md`](szenarien.md) als Kunde, Firmenkunde, Zusteller, Admin und Zahlungsanbieter durchspielt. Es läuft in der CI gegen Staging und liefert JUnit-XML und einen Markdown-Bericht.
- **`ppc-test-mcp`**: MCP-Server mit denselben Bausteinen als Werkzeuge. Ein KI-Agent kann damit den Shop frei erkunden und prüfen (siehe [`ki-pruefprompt.md`](ki-pruefprompt.md)).

Beide laufen **nur gegen Staging oder lokal**. Die Ziel-URL wird beim Start gegen eine Liste erlaubter Umgebungen geprüft. Produktions-Hostnamen sind fest gesperrt.

## Bausteine

| Baustein | Fähigkeit |
|---|---|
| Kunde | Registrierung, E-Mail-Bestätigung (über Mailpit), TOTP aus hinterlegtem Testgeheimnis, Passkey über virtuellen Authenticator, Sitzung mit Cookie und CSRF-Token |
| Shop | Suche, Produktseite laden und Pflichtangaben prüfen, Warenkorb, Kasse, Bestellung, Konto, Widerrufsbutton, Rückgabe, Ticket |
| Zahlung | Stripe-Testmodus, Simulator-Plugin `pay-sim`, mPAY24-Testsystem, Klarna und PayPal im Stripe-Testmodus und EBICS-Simulator (Lastschrift, Rücklastschrift): Zahlung abschließen, ablehnen, 3-D Secure, Webhook auslösen; EPC-QR-Zahlung als camt.054 erzeugen |
| Postfach | Mailpit-API: Mails eines Empfängers lesen, Anhänge prüfen (PDF/A, Inhalt), Links folgen |
| Zustellung | Zustell-API mit Test-Passkey (virtueller Authenticator): Tour abrufen, Scan, QR-Übergabe mit Empfängerunterschrift, Abstellen mit Foto |
| Admin | Admin-API mit Testgerät und Testschlüsseln: Preisfreigabe, Kundenfreigabe, Storno, Monatsabschluss |
| Uhr | Testuhr vorstellen (Tage, Stunden), nur in Builds mit Feature `testuhr` |
| Feeds | Feed-Simulator mit Datei-Varianten (normal, Preissprung, leer, kaputt) befüllen und Lauf auslösen |
| Prüfung | `ppc-verify` ausführen, BuErf-Paket erzeugen und an die Brücke im Prüfmodus senden, seda-Status lesen |
| Vertrag | OpenAPI-Dateien laden und für jede Operation gültige und ungültige Anfragen erzeugen |

## Szenariodateien

Szenarien sind als TOML-Dateien beschrieben. Das ist kein Skript, sondern Daten, die der Testclient ausführt.

```toml
id = "RUE-03"
titel = "Erstattung nach Rücktritt binnen 14 Tagen"
prioritaet = "A"
grundlage = "§ 14 FAGG"

[[schritt]]
aktion = "kunde.anlegen"
typ = "privat"
adresse = "AT-2873"            # ≤ 200 km

[[schritt]]
aktion = "shop.bestellen"
artikel = ["MINI-PC-X1"]
zahlart = "stripe.karte"

[[schritt]]
aktion = "zustellung.uebergeben"

[[schritt]]
aktion = "uhr.vorstellen"
tage = 5

[[schritt]]
aktion = "kunde.widerrufen"
erwartet = { status = 200, mail_betreff_enthaelt = "Eingang Ihres Rücktritts" }

[[schritt]]
aktion = "uhr.vorstellen"
tage = 13

[[schritt]]
aktion = "pruefe.erstattung"
erwartet = { zahlungsmittel = "gleich", betrag = "voll_inkl_lieferkosten", spaetestens_tag = 14 }

[[schritt]]
aktion = "pruefe.journal"
ereignisse = ["RUECKTRITT_ERKLAERT", "GUTSCHRIFT_ERSTELLT"]
```

## MCP-Werkzeuge von `ppc-test-mcp`

| Werkzeug | Zweck |
|---|---|
| `umgebung_info` | Ziel-URLs, Version aller Dienste, aktuelle Testuhr |
| `kunde_anlegen`, `kunde_anmelden` | Testkunden in allen Varianten (Privat AT, Firma AT, EU-Firma, Ausland) |
| `shop_suchen`, `shop_produkt`, `shop_warenkorb`, `shop_kasse`, `shop_bestellen` | Kaufablauf über die öffentlichen Schnittstellen |
| `zahlung_abschliessen`, `zahlung_ablehnen`, `webhook_senden`, `ueberweisung_buchen` | Zahlungsfälle simulieren |
| `postfach_lesen`, `anhang_pruefen` | Mails und PDFs prüfen |
| `zustellung_tour`, `zustellung_bestaetigen` | Zustellseite simulieren |
| `rueckgabe_anmelden`, `widerruf_erklaeren` | Rückgaben |
| `ticket_anlegen`, `ticket_status` | Support über den Ticketsystem-Stub (in Staging ein Simulator) |
| `mandat_erteilen`, `lastschrift_lauf`, `ruecklastschrift` | SEPA über den EBICS-Simulator |
| `vertrag_abschliessen`, `vertrag_kuendigen` | Abos, Hosting, Colocation |
| `qr_uebergabe`, `abstellen_mit_foto` | Übergabe-Varianten der Zustellung |
| `alarm_anlegen`, `optin_bestaetigen`, `abmelden` | Newsletter und Alarme |
| `crawler_lauf` | Marktpreis-Crawler gegen eine Test-Preisseite |
| `uhr_vorstellen` | Fristen testen |
| `admin_aktion` | freigegebene Admin-Aktionen mit Testschlüssel |
| `journal_pruefen`, `journal_ereignisse` | ppc-verify und lesender Zugriff auf Ereignisse eines Vorgangs |
| `buerf_exportieren`, `buerf_pruefen` | Monatsexport und Brücken-Prüfung |
| `seda_status` | Speicher, Dateien, Generation beider seda-Instanzen (Prometheus) |
| `szenario_ausfuehren` | ein Szenario aus dem Katalog vollständig ausführen |
| `bericht_eintragen` | Befund mit Szenario-ID, Schwere, Belegen (Request-IDs, Mail-IDs, Screenshots) speichern |

Für die Oberfläche nutzt der Agent zusätzlich einen Browser über MCP, zum Beispiel Playwright MCP. Damit prüft er, was ein Mensch sieht: Darstellung, Pflichtangaben, Barrierefreiheit, Fehlermeldungen.

## Sicherheit der Testwerkzeuge

1. Test-Passkeys, Test-Geheimnisse und Test-Signierschlüssel gibt es nur in Staging. Die Produktion kennt sie nicht; ihre öffentlichen Schlüssel stehen in keiner Produktionsliste.
2. `uhr_vorstellen` und `admin_aktion` existieren nur in Staging-Builds.
3. Jede Aktion des Agenten wird mit Zeit und Werkzeug protokolliert. Der Bericht verweist darauf.

Co-Autor: OpenAI Codex
