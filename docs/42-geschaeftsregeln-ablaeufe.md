# 42 Geschäftsregeln und Abläufe (Korrekturen 1.0.5)

Vorrang für Zahlarten und Phasen hat [53](53-vertriebsphasen.md). Die kumulierte Kundenfreigabe kann die Online-Grenze von 1.000 € brutto für Karte, Klarna und PayPal über Stripe nicht aufheben.

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (alle, besonders A-05 und A-06).

Neu in 1.0.5 (Prüfung RV-001, RV-008, RV-031 bis RV-060). Wo frühere Kapitel etwas anderes sagen, gilt dieses Kapitel.

## 1. Erstattungen (RV-001)

§ 14 Abs 1 FAGG verlangt bei einem Rücktritt die Rückzahlung **mit demselben Zahlungsmittel**, außer der Verbraucher hat **ausdrücklich etwas anderes vereinbart** und ihm entstehen keine Kosten. Die bisherige Vorgabe „keine Erstattung über Stripe oder mPAY24“ ist damit nicht in jedem Fall haltbar und wird ersetzt:

1. **Bevorzugt** wird die Rücküberweisung auf das Bankkonto, **wenn sie zulässig und vereinbart ist** (Firmenkunden immer; Verbraucher, die beim Rücktritt „Erstattung auf mein Bankkonto“ ausdrücklich wählen, ERSTATTUNGSWEG_VEREINBART).
2. **Jedes Zahlungs-Plugin muss Erstattungen können.** Das Plugin-Protokoll `pay-plugin/1` bekommt die Befehle `erstattung_anlegen` (Zahlungsreferenz, Betrag, Währung, `erstattung_id`, Grund) und `erstattung_status`. Teil- und Mehrfacherstattungen bis zur Höhe der Zahlung sind erlaubt.
3. Erstattet wird **entweder über den ursprünglichen Anbieter oder über die ausdrücklich vereinbarte Alternative**, nie über beides.
4. **Gemeinsamer Abgleich:** Vor jeder Erstattung prüft ppc-pay die Summe aus bereits erstatteten Beträgen, Rückbuchungen (Chargeback, Dispute, Rücklastschrift) und Rücküberweisungen. Ist die Zahlung schon zurückgebucht, wird nicht mehr erstattet. Ein Abgleich Bank ↔ Stripe ↔ Journal läuft täglich (Kap. 41, SIC-02).
5. **Kundenguthaben bleibt** als Angebot („stehen lassen und später verwenden“), ist aber **nie Voraussetzung** für die Erfüllung eines gesetzlichen Rückzahlungsanspruchs. Wählt der Verbraucher nichts, wird automatisch auf das ursprüngliche Zahlungsmittel erstattet.
6. **Frist:** spätestens 14 Tage nach Eingang der Rücktrittserklärung. PPC darf zurückhalten, bis die Ware zurück ist oder der Nachweis der Rücksendung vorliegt (§ 14 Abs 3 FAGG).
7. Erstattungen folgen dem Muster für externe Nebenwirkungen (Kap. 40): Absicht speichern, mit `erstattung_id` beim Anbieter auslösen, Ergebnis speichern, bei „unklar“ abgleichen statt wiederholen.
8. Erstattungen bis 1.000 € sind Admin-Stufe 3, darüber Stufe 4 (Kap. 41).

O-49 ist damit beantwortet; die Vereinbarung R-41 bleibt für den Wunschweg Bankkonto.

## 2. Wirtschaftlichkeit kostenloser Leistungen (RV-008)

Die Zustellstaffel und die kostenlose Zustellung für Kunden mit Abnahmevertrag **bleiben**. Neu ist, dass jede kostenlose Leistung **intern gerechnet** wird.

Beispiel: Ware 500 € netto mit 20 % Aufschlag ergibt rund 83 € Rohertrag. Eine Zustellung mit 2,5 h einfacher Fahrzeit kostet hin und zurück 5 h; mit dem internen Satz von 75 €/h sind das 375 €, dazu bei rund 400 km × 0,35 € = 140 €. Der Deckungsbeitrag dieser Lieferung wäre rund −432 € (ohne Einrichtung und Zahlungsgebühren). Der Zeitwert ist keine Barausgabe, zeigt aber den Verzicht.

**Drei Kalkulationsebenen:**

| Ebene | Berücksichtigt |
|---|---|
| Gestehungspreis | effektiver EK, Zoll, Transport, Paketabgabe (Vorgabe Wolfgang, unverändert) |
| **Deckungsbeitrag** | Gestehungspreis + Zahlungsgebühren + Rabatte + erwartete Rückgaben + **Zustellkosten** (Fahrzeit hin und zurück × interner Stundensatz + km × km-Satz) |
| Betriebliche Wirtschaftlichkeit | zusätzlich Arbeitszeit, Infrastruktur, Lager, sonstige Kosten |

Die Admin-App zeigt je **Bestellung**, je **Kunde** und je **Quartal** den Deckungsbeitrag. Liegt er bei einem Kunden über zwei Quartale unter null, entsteht eine Aufgabe „Kundenbeziehung prüfen“. Eine Regel wird dadurch **nicht** automatisch geändert. Interner Stundensatz **75 €/h** und km-Satz **0,35 €/km** (entschieden 8.12.2026, O-83; Elektrofahrzeuge; in der Admin-App änderbar).

## 3. Preise

**Aufschlag ist nicht Marge:**

| EK | Aufschlag | VK | Marge |
|---|---|---|---|
| 100 € | 10 % | 110 € | 9,09 % |
| 100 € | 20 % | 120 € | 16,67 % |
| 100 € | 25 % | 125 € | 20,00 % |
| 100 € | 50 % | 150 € | 33,33 % |

```
Aufschlag:  VK = Gestehungspreis × (1 + Aufschlag)
Marge:      VK = Gestehungspreis ÷ (1 − Marge)
```

Kap. 07 rechnet den Listenpreis weiter mit **Aufschlag**; die Schutzregel heißt ab jetzt **Mindestaufschlag** (bisher „Mindestmarge“) und meint den Aufschlag auf den Gestehungspreis. Zusätzlich gilt ein **Mindestdeckungsbeitrag je Bestellung nach Anwendung aller Vergünstigungen** **5 % des Nettoumsatzes** (entschieden 8.12.2026, O-83).

**Automatische Preisfreigabe:** Die Grenze ±5 % wird immer gegen den **zuletzt manuell freigegebenen Referenzpreis** gerechnet, nicht gegen den letzten veröffentlichten Preis. Mehrere kleine Schritte summieren sich damit nicht unbemerkt.

**Statische Seiten:** Jede veröffentlichte Seite trägt Preisversion und Zeitpunkt. **Verbindlich ist der Preis, den ppc-core beim Hinzufügen in den Warenkorb und erneut in der Kasse berechnet**; weicht er ab, sieht der Kunde einen Hinweis vor dem Kauf.

**Vergünstigungen – Begriffe:**

| Begriff | Was es ist | Steuer |
|---|---|---|
| Rabatt (Produkt, Gruppe, Kunde, Zahlart) | Minderung des Preises | mindert die Bemessungsgrundlage |
| Aktionscode (z. B. BlackFriday27) | zeitlich begrenzter Rabatt für alle | wie Rabatt |
| Rabattgutschein (virtuelle Artikelnummer, absolut oder Prozent) | Rabatt für einen Kunden | wie Rabatt |
| **Wertgutschein** | Zahlungsmittel, kein Rabatt | Einzweck- oder Mehrzweckgutschein (Gutschein-Richtlinie (EU) 2016/1065, ins UStG übernommen; genaue Stelle prüft die Steuerberatung) |
| **Kundenguthaben** | Forderung des Kunden an PPC | keine Steuer bei Entstehung |

**Reihenfolge und Kombination:** Produkt → Gruppe → Kunde → Aktionscode bzw. Rabattgutschein (höchstens einer je Bestellung) → Zahlart. Wertgutschein und Guthaben sind Zahlung und kommen danach. Rabatte auf die ganze Bestellung werden **anteilig nach Netto je Steuersatz** auf die Positionen verteilt. Bei **Teillieferung und Teilrückgabe** wird der Rabatt anteilig mit zurückgerechnet. **Angebote** halten ihren Preis bis zum Ende ihrer Gültigkeit (Standard 14 Tage), auch wenn sich der Listenpreis ändert.

## 4. Beschaffung und Bestand

> **Verbindlich (seit 1.0.18):** Die Auswahlregel mit **Lieferantenkategorien** (bevorzugt, nur wenn nötig, vermeiden) und die **Lagerregel je Artikel** stehen in [48](48-admin-aufgaben-lager-lieferanten.md). Die Kategorie kommt vor dem Preis; der folgende Absatz gilt nur noch **innerhalb** einer Kategorie.

**Eine Beschaffungsregel** (ersetzt die unterschiedlichen Aussagen in Kap. 07 und 09): Unter den Quellen, die den **zugesagten Liefertermin** einhalten, gewinnt der niedrigste effektive EK; hält keine den Termin, gewinnt die schnellste, und der Kunde wird informiert. Wolfgang kann im Einzelfall anders wählen.

**Distributor ist kein Lager:** Verfügbarkeit beim Distributor heißt `lieferbar_extern` mit Lieferzeit; sie zählt **nicht** als eigener Bestand, wird nicht inventiert und nicht bewertet (Kap. 38 korrigiert).

## 5. Bestellung, Vertrag, Lieferung, Rechnung, Zahlung getrennt

| Schritt | Ereignis | Wirkung |
|---|---|---|
| Bestellung des Kunden | BESTELLUNG_EINGEGANGEN | Angebot des Kunden; Eingangsbestätigung (noch kein Vertrag) |
| Vertragsschluss | AUFTRAG_ANGENOMMEN | Auftragsbestätigung; bei Bestellgrenze erst nach Freigabe |
| Lieferung bzw. Leistung | LIEFERUNG, UEBERGABE | Gefahrübergang, Gewährleistungsbeginn |
| Rechnung | VERKAUF (Rechnung) | Umsatz, Beleg |
| Zahlung | siehe unten | Forderung ausgeglichen |

**Zahlungsstatus:** `autorisiert` (Anbieter hat zugesagt) → `eingegangen` (Anbieter bestätigt Zahlung) → `gutgeschrieben` (Geld auf dem Bankkonto von PPC) → optional `zurückgebucht`. Versand ist ab `eingegangen` erlaubt; als **endgültig** gilt eine Zahlung erst bei `gutgeschrieben` und nach Ablauf der üblichen Rückbuchungsfrist.

**Bestellgrenze kumuliert:** Die Grenze (Standard 1.000 €) gilt für **offene Bestellungen + offene Forderungen + neuen Warenkorb** zusammen, nicht je Warenkorb.

## 6. Auftragsakte mit parallelen Teilzuständen

Ein Auftrag ist keine lineare Folge. Jeder Auftrag hat eine **Auftragsakte** mit eigenen Teilzuständen:

| Teil | Zustände (Beispiele) |
|---|---|
| Vertrag | eingegangen, angenommen, storniert |
| Zahlung | offen, autorisiert, eingegangen, gutgeschrieben, zurückgebucht |
| Beschaffung | offen, bestellt, teilweise eingetroffen, vollständig |
| Lieferung | geplant, unterwegs, teilweise übergeben, übergeben |
| Rechnung | nicht erstellt, erstellt, korrigiert |
| Archivierung | ausstehend, im WORM, gesiegelt |

Die Akte zeigt immer die **nächste erforderliche Aktion**. Die Zustandsmodelle sind im Code festgelegt; Admin-Anzeige und Doku werden daraus erzeugt (Kap. 35).

## 7. Zentrale Aufgabenliste

Die **Startseite der Admin-App** ist „Offene Punkte“ (seit 1.0.18, mit Ticket im IT-Ticketsystem und Katalog aller Typen in [48](48-admin-aufgaben-lager-lieferanten.md) Abschnitt 2), automatisch aus allen Abläufen: Zahlungsabweichung prüfen, Wareneingang kontrollieren, Seriennummern erfassen, Zustellungen bündeln, Angebot freigeben, Monatsexport freigeben, unklare Zahlungen, Fristen (Rücktritt, Gewährleistung), Integritätswarnungen. Jede Aufgabe verlinkt in die betroffene Auftragsakte.

## 8. Mail: angenommen ist nicht zugestellt

| Zustand | Quelle | Bedeutung |
|---|---|---|
| `angenommen` | M-Con-Ereignis `sent` (SMTP 250 beim eigenen Server) | verschickt |
| `zugestellt` | Annahme durch den Mailserver des Empfängers, soweit gemeldet | beim Empfänger angekommen |
| `abgewiesen` | Bounce | nicht angekommen; Aufgabe in der Admin-App |
| gelesen | wird **nicht** erfasst (keine Lesebestätigung, kein Zählpixel) | – |

Das Journal-Ereignis heißt ab 1.0.5 `MAIL_ANGENOMMEN` (bisher MAIL_ZUGESTELLT) und wird bei bekannter Zustellung um `MAIL_ZUGESTELLT` ergänzt. Rechtlich wichtige Erklärungen liegen zusätzlich im Kundenkonto.

## 9. Web: Formulare, Sitzung, Skripte

1. **GET nur zum Anzeigen, POST zum Ändern.** Links aus Mails (Double-Opt-in, Abmeldung, Alarm löschen) öffnen eine Seite mit einer Schaltfläche; erst der POST wirkt. So lösen Mail-Scanner, die Links vorab öffnen, nichts aus.
2. **Rücksprung von Zahlungsseiten:** Das Sitzungscookie bleibt `SameSite=Strict`. Die Rücksprungseite `konto.ppcshop.online/kasse/zurueck` braucht keine Sitzung: Sie zeigt den Status anhand eines signierten, kurzlebigen Rücksprung-Tokens und lädt sich dann selbst neu (gleiche Site, das Cookie wird mitgesendet). Szenario ZAH-20 testet das mit Stripe in Chrome, Safari und Firefox.
3. **Progressive Enhancement statt „alles ohne JavaScript“:** Katalog, Suche, Warenkorb, Widerruf und Konto-Lesen gehen ohne JavaScript. Passkeys, Zahlungsseiten der Anbieter, Zustellseite und Live-Verfolgung brauchen JavaScript; das steht so in Kap. 03 und 23.
4. **CSV (entschieden 8.12.2026, O-84):** Eine CSV-Datei wird nicht als geprüft angesehen. Der **angemeldete Kunde lädt sie selbst auf der Webseite in seinen Warenkorb** hoch (Artikelnummer, Menge; Größe und Zeilen begrenzt, keine Formeln). Er sieht das Ergebnis im Warenkorb und bestellt wie sonst. CSV per Mail gibt es nicht.

## 10. Anlagenverzeichnis statt „Digitaler Zwilling“ (RV-029)

Das Produkt heißt ab 1.0.5 **„PPC Anlagenverzeichnis“** (Untertitel: Lebenszyklus- und Sicherheitsübersicht). Es ist kein laufend synchronisierter digitaler Zwilling im technischen Sinn. Die Bewertung je Gerät:

| Status | Bedeutung |
|---|---|
| Grün | unterstütztes Gerät, bekannter angemessener Aktualisierungsstand |
| Orange | Unterstützungsende naht oder Aktualisierung nötig |
| Rot | kritische bekannte Schwachstelle oder Unterstützungsende erreicht |
| Grau | Informationen fehlen oder sind nicht geprüft |

Je Gerät stehen **Datum und Quelle der letzten Prüfung** und getrennt: Hersteller-Support, installierter Softwarestand (nur wenn bekannt), bekannte Schwachstellen. „Hersteller liefert noch Updates“ heißt nicht „Gerät ist aktuell“. Der Bericht trägt keinen eigenen Hash; Prüfung über das Manifest (Kap. 40).

## 11. Kleinere Unstimmigkeiten und ihre Korrektur

| Fundstelle | Problem | Korrektur in 1.0.5 |
|---|---|---|
| 01, 19, O-38 | Miete und Leasing in alten Anforderungen | aktive Anforderungen bereinigt; Verweise nur noch als „nicht angeboten“ |
| 03 | statische Seite kann alten Preis zeigen | Abschnitt 3 (Preisversion, verbindlich in Warenkorb und Kasse) |
| 03, 23 | „ohne JavaScript“ gegen Passkeys, Zahlung | Abschnitt 9.3 |
| 04 | SameSite=Strict beim Rücksprung | Abschnitt 9.2 |
| 04, 05 | zustandsändernde GET-Links | Abschnitt 9.1 |
| 05, 34, 35 | pgvector und pg_trgm nicht im Schema | Kap. 05 ergänzt (Erweiterungen in eigener Rolle, Schema `suche`) |
| 05, 09 | kurzlebige QR-Tokens und dauerhafte Etiketten vermischt | Kap. 41 Abschnitt 2 (zwei Referenzarten) |
| 06 | Hash-Format nicht genau festgelegt | Kap. 40 Hash-Vertrag |
| 06 | Verkauf vor Vertragsschluss | Abschnitt 5 |
| 07 | Aufschlag = Marge | Abschnitt 3 |
| 07, 09 | günstigster gegen schnellster Distributor | Abschnitt 4 |
| 08 | 1.000 € je Warenkorb | Abschnitt 5 (kumuliert) |
| 08 | Zahlungsbestätigung gleich Geldeingang | Abschnitt 5 (Zahlungsstatus) |
| 09 | Passkey als Geräte-ID | Kap. 41 Abschnitt 2 |
| 09 | Druckkontrolle nur am Bild | Kap. 41 Abschnitt 2 (wöchentlicher Scan) |
| 11 | `sent` als zugestellt | Abschnitt 8 |
| 12 | 7 Jahre für alles | Kap. 39 (Frist je Dokumentart, OSS 10 Jahre) |
| 12 | PDF/A und E-Rechnung gleichgesetzt | Kap. 40 (ein Datenmodell, getrennte Prüfungen) |
| 17 | Woche 0 nennt alte Planversion | Versionsangabe nur noch in README; `gesamt/erzeugen.sh` prüft Gleichstand |
| 22 | GPS ohne DSFA | DSFA für Zustellung mit Standort wird Pflicht vor Start 3 (V-30) |
| 26 | Gesamttest vor jedem Rollout gegen Kap. 36 | Kap. 26 verweist auf Kap. 41 Abschnitt 7 (Prüfung nach Bereich) |
| 26 | Apps im Gesamttest | App-Tests ruhen, bis Apps gebaut werden |
| 30 | Git-Spiegel als Sicherung | Kap. 41 Abschnitt 6 (unveränderbare Stände) |
| 33 | Proben ohne Überschneidungsschutz | Kap. 41 Abschnitt 9 |
| 34 | KI ohne Personendaten, liest aber Mails | Kap. 41 Abschnitt 10 |
| 35 | CSV nicht absicherbar | Abschnitt 9.4 |
| 36 | Rückfalltest nach Versionsnummer | Kap. 41 Abschnitt 7 (nach Risiko) |
| 37 | Bericht enthält eigenen Hash | Kap. 40 (Manifest) |
| 38 | Distributor als Lager | Abschnitt 4 |

Co-Autor: OpenAI Codex
