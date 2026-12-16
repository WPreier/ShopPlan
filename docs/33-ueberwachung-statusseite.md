# 33 Funktionsüberwachung mit aktiven Proben und öffentliche Statusseite

> **Verbindlich (seit 1.0.5):** Statusfarben zusätzlich **Grau** (unbekannt, Prüfung fehlt oder veraltet) und **Blau** (geplante Wartung). Fehlende Aktivität ist kein Fehler; `ppc-probe` erzeugt eigene Testvorgänge. Jede Probe hat Zeitlimit und Überschneidungsschutz ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 9).

**Auftrag (6.12.2026):** Ein Plan für die permanente Funktionsüberwachung mit **aktiven Proben** und Darstellung der Gesamtfunktion aller Systeme mit **Grün / Orange / Rot** auf einem Dashboard, das **jeder** einsehen kann.

## Aufbau

| Teil | Aufgabe |
|---|---|
| **`ppc-probe`** (Rust) | führt die Proben aus, schreibt Ergebnisse mit Zeitstempel, berechnet den Zustand je Funktion |
| **Probenstandorte** | (1) im Rechenzentrum (sieht die inneren Dienste), (2) **außerhalb** auf einer kleinen VM bei einem anderen Anbieter in der EU, (3) im Büro Pilgersdorf. Öffentlich Rot wird eine Funktion erst, wenn **zwei Standorte** den Fehler sehen (keine Fehlalarme durch eine gestörte Leitung). |
| **Statusseite `status.ppcshop.online`** | statische Seiten, erzeugt von ppc-probe, ausgeliefert von sedat und seda auf der **externen** VM, damit sie auch bei Ausfall des Rechenzentrums erreichbar ist; Kopie zusätzlich im Rechenzentrum |
| **Internes Dashboard** | alle Einzelproben mit Messwerten in der Admin-App (Prometheus-Daten) |
| **Alarme** | über M-Con an Wolfgang und als Web-Push im Browser; fällt das Rechenzentrum aus, sendet die externe VM über einen eigenen Mailweg |

## Was öffentlich gezeigt wird

| Funktion (öffentlich) | Grün | Orange | Rot |
|---|---|---|---|
| Shop ansehen (`www`, `medien`) | Seite und Bild in < 1 s | langsam (> 2 s) oder ein Knoten fehlt | nicht erreichbar |
| Suche und Filter | Antwort < 1 s | langsam | Fehler |
| Anmelden und Konto | Probe-Konto meldet sich an | langsam | Fehler |
| Bestellen | Probe-Bestellung bis zur Bestellübersicht | Freigaben verzögert | Fehler |
| Je freigeschaltetem Anbieter (mPAY24, Stripe, Klarna, PayPal) | Verbindung und Testaufruf ok | langsam, Anbieter meldet Störung | nicht möglich |
| Apple Pay, Google Pay (Stripe) | wie oben | wie oben | wie oben |
| Überweisung und Lastschrift (Bank) | letzter Kontoauszug < 26 h, EBICS erreichbar | Abruf verspätet | EBICS seit > 2 Tagen gestört |
| Rechnungen und E-Rechnung | Beleg erzeugt, Peppol (ecosio) erreichbar | Peppol verzögert | Belegerzeugung gestört |
| Zustellung und Sendungsverfolgung | Zustell-API, Routendienst ok | Routendienst im Rückfall | Zustell-API gestört |
| Zustellseite | Zustell-API ok, Testanmeldung mit virtuellem Passkey | langsam | gestört |
| MCP | Werkzeugliste und Abfrage ok | langsam | Fehler |
| Kontaktformular | Testnachricht kommt im Postfach an | Mail verzögert | Fehler |
| Widerruf („Vertrag widerrufen“) | Formular erreichbar und Probe-Absenden im Testmodus | – | nicht erreichbar (rechtlich kritisch) |
| Journal und Siegel | letzte Quittung < 1 min, Tagessiegel veröffentlicht | Siegel verspätet | Kette fehlerhaft |

**Gesamtzustand** oben auf der Seite: Grün, wenn alles Grün ist; Orange, wenn mindestens eine Funktion Orange ist; Rot, wenn mindestens eine Funktion Rot ist. Dazu: Verlauf der letzten 90 Tage je Funktion, Verfügbarkeit in Prozent, laufende und vergangene Störungen mit kurzer Beschreibung, geplante Wartungen.

**Nicht öffentlich:** interne Rechnernamen, Adressen, Versionsdetails einzelner Knoten, Messwerte, die Angriffe erleichtern. Ohne Cookies, ohne Anmeldung, zusätzlich als JSON und Atom-Feed. Lizenz CC0 wie [29](29-transparenz-cra.md).

## Interne Proben (nur Admin-App)

| Bereich | Probe | Takt |
|---|---|---|
| Eingang | jeder sedat-Knoten: `/ready`, TLS-Gruppe, Zertifikat-Restlaufzeit, Anteil klassischer Rückfälle | 1 min |
| Dienste | jeder Knoten von ppc-edge, ppc-core, ppc-payhook, ppc-mcp: `/ready` | 30 s |
| Datenbank | Schreiben und Lesen einer Probezeile, Replikationsverzug, WAL-Archiv aktuell | 1 min |
| Journal | gescheiterte `journal.buchen()`-Aufrufe, Testbuchung der Probe, ppc-verify der letzten Stunde | 1 min / 1 h |
| Signierdienst | Testsignatur und Prüfung | 5 min |
| WORM | Testobjekt schreiben, lesen; Löschversuch muss scheitern | täglich |
| Sicherung | Alter der letzten Sicherung, letzter Wiederherstellungstest | täglich |
| Lokale Sicherung | Alter der letzten Spiegelung ([30](30-lokale-sicherung.md)) | täglich |
| Mail | Rundlauf: M-Con sendet, Probe-Postfach empfängt | 15 min |
| Partner | mPAY24, Stripe, Klarna, PayPal, ecosio, Paketdienst, FinanzOnline: Erreichbarkeit und ein lesender Testaufruf | 5 min |
| Bank | EBICS-Abruf ohne Auftrag | täglich |
| Feeds, Crawler | letzter erfolgreicher Lauf je Quelle | je Lauf |
| Routendienst | Testroute Pilgersdorf → Oberpullendorf | 5 min |
| Drucker | DYMO LabelWriter 5XL erreichbar (aus dem Büro) | 15 min |
| Zeit | NTS-Abweichung | 5 min |
| seda | Speicher, Generation, Hash-Fehler | 1 min |
| Rauchtest | der komplette Rauchtest aus [31](31-schnittstellentests-risiko.md) gegen die Produktion, soweit lesend oder mit Probe-Konto | 5 min |

## Probe-Konto und Probe-Bestellung

Ein eigenes Kundenkonto „Probe“ mit einem Passkey nur für ppc-probe. Probe-Bestellungen laufen bis zur Bestellübersicht, **nicht** bis zur Zahlung; sie legen kein Journal-Ereignis an und erscheinen in keiner Statistik. Das Konto kann nichts bestellen (Grenze 0 €) und ist in der Admin-App als Probe markiert.

## Umsetzung

| Woche | Inhalt |
|---|---|
| 1 | ppc-probe Grundgerüst, interne Proben für Datenbank und Journal |
| 7 | externe VM, `status.ppcshop.online`, öffentliche Funktionen „Shop ansehen“ |
| 8 bis 13 | jede neue Funktion bekommt ihre Probe im selben Modul |
| 16 | Auswertung 90 Tage, Atom-Feed, Alarmwege getestet (Rechenzentrum aus → externe Meldung) |

Szenarien: MON-01 bis MON-06 in [tests/szenarien.md](../tests/szenarien.md).

Co-Autor: OpenAI Codex
