# BuErf-Brücke: Übergabestelle neben dem BMD-Server

Stand 5.12.2026 · Entwurf · Kandidat für ein eigenes, wiederverwendbares Projekt

## Brauchen wir das?

Für den reinen Import nicht. BMD NTCS liest BuErf-Dateien mit Belegverweisen und legt die PDFs selbst im Mandantenarchiv ab (siehe [buerf-spezifikation.md](../buerf-spezifikation.md)). Die Brücke löst die Probleme **rund um** den Import:

| Problem heute | Lösung durch die Brücke |
|---|---|
| Pakete kommen per Mail, USB-Stick oder Download, ohne Nachweis, was angekommen ist | eine gesicherte Annahmestelle mit signierter Empfangsquittung |
| Fehler (falsche Spalten, Punkt statt Komma, fehlende PDFs, unbekannte Konten) fallen erst beim Import auf | Prüfung gegen das Importprofil des Mandanten sofort bei der Annahme |
| Doppelte Lieferungen derselben Belege | Belegnummern-Register je Mandant, Duplikate werden abgewiesen |
| Der Absender weiß nicht, ob und wann importiert wurde | Status je Paket: angenommen → geprüft → bereitgestellt → importiert / abgelehnt |
| Jeder Absender (Shop, Pleo, domonda, Kassen) liefert anders | ein Importprofil je Mandant und Quelle, eine Oberfläche für die Steuerberatung |

Damit ist die Brücke auch für andere Mandanten der Steuerberatung nützlich. Darum der Vorschlag, sie als **eigenes Repository** (Arbeitsname `BuErfBridge`) zu führen.

## Aufbau

```
Absender (PPCShop, andere Programme)
   │  HTTPS, X25519MLKEM768, HMAC         oder SFTP / Netzwerkfreigabe
   ▼
BuErf-Brücke (Dienst auf oder neben dem BMD-Server)
   ├─ Annahme: Paket speichern, Hash, Empfangsquittung signieren
   ├─ Prüfung: Signatur, Hashes, Importprofil, Konten, Summen, PDFs, Duplikate
   ├─ Bereitstellung: \\bmd\import\<Mandant>\<JJJJ-MM>_<Quelle>_v<n>\  (CSV + PDFs flach)
   ├─ Oberfläche für die Steuerberatung: offene Pakete, Prüfbericht, „importiert“ bestätigen
   └─ Rückmeldung an den Absender: Webhook oder Abruf
BMD NTCS: FIBU → Buchen → Import Buchungen (Importmodell je Mandant)
```

| Bestandteil | Umsetzung |
|---|---|
| Programm | Rust, ein Binary; läuft als Windows-Dienst (BMD-Server) oder unter Linux (systemd) |
| Speicher | SQLite für Status und Belegnummern-Register; Pakete unverändert in einem Ablageordner, Dateien schreibgeschützt |
| Protokoll | Hash-verkettetes Empfangsbuch, tägliche Signatur (gleiches Verfahren wie das PPCShop-Journal) |
| Sicherheit | TLS 1.3 mit X25519MLKEM768 und Let's-Encrypt-Zertifikat; jede Anfrage mit HMAC je Absender signiert (privates Geheimnis, keine eigene PKI), IP-Allowlist, kein Zugriff auf die BMD-Datenbank |
| Konten-Abgleich | Steuerberatung exportiert regelmäßig Kontenplan und Personenkonten des Mandanten als CSV; die Brücke prüft Konten dagegen |
| Oberfläche | serverseitig gerenderte Seiten (askama), Anmeldung mit Windows-Konto oder Passkey |

## Importprofil (Beispiel)

```toml
[mandant.ppc]
name = "PPC (PPCShop)"
bmd_mandant = "12345"
importordner = '\\bmd\import\12345'

[mandant.ppc.quelle.ppcshop]
format = "buerf"
kodierung = "windows-1252"
trennzeichen = ";"
dezimal = ","
datum = "%d.%m.%Y"
pflichtspalten = ["satzart","konto","gkonto","belegnr","belegdatum","buchsymbol","steuercode","betrag","steuer","text","dokument"]
belegspalte = "dokument"
buchsymbole = ["AR","GU","ER","ST"]
steuercodes = ["1","2","7"]
max_text = 40
signatur_pflicht = true
schluessel = ["ppcshop.ed25519.pub","ppcshop.mldsa65.pub"]
```

## Prüfungen bei der Annahme

1. Signaturen über `manifest.json` gültig (beide Verfahren), alle Hashes stimmen.
2. Kodierung und Format laut Profil; jede Zeile parsebar; Pflichtspalten gefüllt.
3. Konten existieren (Abgleich mit dem Export von der Steuerberatung) oder sind in `personenkonten.csv` enthalten.
4. Summen und Anzahlen entsprechen `kontrollliste.csv`.
5. Jede referenzierte PDF-Datei vorhanden, keine überzähligen, Dateinamen gültig, PDF lesbar; optional PDF/A-Prüfung.
6. Keine Belegnummer, die für diesen Mandanten schon angenommen wurde.

Ein Paket mit Fehlern wird nicht bereitgestellt. Der Absender erhält den Prüfbericht maschinenlesbar und als PDF.

## Offene Fragen an BMD und der Steuerberatung

| Frage | Bedeutung |
|---|---|
| Kann BMD NTCS einen Import zeitgesteuert oder per Kommandozeile auslösen? | Dann könnte die Brücke auch den Import selbst starten. Sonst bleibt der Import ein Klick von der Steuerberatung. |
| Woran erkennt man maschinell, dass ein Import erfolgt ist? | automatische Rückmeldung statt manueller Bestätigung |
| Darf die Brücke auf dem BMD-Server laufen oder nur daneben? | Betrieb und Haftung |
| Welche Kodierung und Spaltennamen verwendet das Importmodell bei der Steuerberatung? | Profil |

## Umfang für die erste Version

- Annahme über HTTPS
- Prüfung 1 bis 6
- Bereitstellung im Ordner
- Oberfläche mit manueller Bestätigung „importiert“
- Rückmeldung per Abruf
- ein Mandant (PPC)

Aufwand: etwa eine Modulwoche nach dem Muster des Umsetzungsplans.
