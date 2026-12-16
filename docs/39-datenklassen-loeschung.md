# 39 Datenklassen, Löschung und Aufbewahrung

Neu in 1.0.5 (Prüfung RV-005). Dieses Kapitel ist die **einzige verbindliche Regel** für Löschung, Kundenakte und Aufbewahrung. Wo andere Kapitel (06, 20, 22, 37) etwas anderes sagen, gilt dieses Kapitel. **Status: entschieden am 7.12.2026 von Wolfgang Preier (O-78).**

## Warum neu

Bisher standen drei Aussagen nebeneinander, die sich nicht vertragen:

1. „Kundenakte lebenslang, mindestens 7 Jahre rückwirkend“ (F-35, Kap. 20).
2. „Löschung auf Wunsch sofort mit allen Daten, Zuordnung `customer_ref` wird gelöscht“ (Kap. 06, 20, 22).
3. „Belege 7 Jahre im WORM-Archiv“ – auf ihnen stehen aber Name und Anschrift.

Dazu kommt: Das Journal ist nicht anonym, nur weil die Zuordnung `customer_ref` → Kunde fehlt. Seriennummern, Rechnungsnummern, Zeitpunkte und Beleg-Hashes können eine Person weiter erkennbar machen. Pseudonyme Daten bleiben personenbezogene Daten (Art 4 Z 5, Erwägungsgrund 26 DSGVO). Und ein altes Backup könnte ein gelöschtes Konto wieder zurückbringen.

## Die drei Datenklassen

| Klasse | Inhalt | Rechtsgrund | Behandlung |
|---|---|---|---|
| **A – Pflichtaufzeichnungen** | Journal, Rechnungen, Gutschriften, Lieferscheine, Übergabenachweise, Zahlungs- und Erstattungsnachweise, Buchungsdaten, BMD-Exporte, OSS-Aufzeichnungen, rechtlich relevante Mails (Bestellbestätigung, Rücktritt, Mahnung), Einwilligungsnachweise, Löschprotokolle | Art 6 Abs 1 lit c DSGVO; BAO, UStG, UGB, FAGG | **unveränderbar**, nur für den gesetzlichen Zweck; Frist je Dokumentart (Tabelle unten); nach Fristende gelöscht |
| **B – Konto und Beziehung** | Kundenkonto, Benutzer, Passkeys, Adressen, Präferenzen, Merk- und Bestelllisten, selbst erfasste Geräte und Bestandsanlagen (Anlagenverzeichnis), Wartungsverträge Dritter, Zustellregel, Alarme, Newsletter, Bewertungen, Nachbestell-Codes, hinterlegte Bankverbindung | Vertrag (lit b), Einwilligung (lit a), berechtigtes Interesse (lit f) | **löschbar**, sobald der Zweck entfällt oder der Kunde es verlangt |
| **C – Kurzlebige Vorgangsdaten** | Standort der Zustellung (GPS), Fotos bei Abstellung, Passwortsafe-Einträge, Tickets, KI-Anfragen und -Entwürfe, Mail-Bestellentwürfe, Angebotsanfragen ohne Konto, Server-Logs, Sitzungen, Warenkörbe | Vertrag, berechtigtes Interesse | **eigene kurze Frist** je Art (Tabelle unten), automatisch gelöscht |

Jede Tabelle und jedes WORM-Objekt bekommt im Schema eine Spalte bzw. ein Merkmal `datenklasse` (A, B, C) und `frist_bis`. Ohne diese Angabe lässt die Migrationsprüfung keine neue Tabelle zu.

## Fristen

| Art | Klasse | Frist | Grundlage |
|---|---|---|---|
| Bücher, Aufzeichnungen, Belege, Journal | A | 7 Jahre ab Ende des Kalenderjahres; länger, solange ein Abgaben-, Gerichts- oder Gewährleistungsverfahren läuft | § 132 BAO, § 212 UGB |
| Rechnungsdoppel | A | 7 Jahre | § 11 UStG |
| **OSS-Aufzeichnungen** (Fernverkäufe in andere EU-Länder) | A | **10 Jahre** ab Ende des Jahres des Umsatzes | Art 63c MwSt-DVO, Art 369 MwSt-RL |
| Übergabe- und Gewährleistungsnachweise je Gerät | A | Gewährleistungsfrist + 3 Jahre, mindestens 7 Jahre | §§ 933, 1489 ABGB |
| Einwilligungsnachweis (Newsletter, Alarme) | A | 3 Jahre nach Widerruf | Nachweis Art 7 DSGVO |
| Kundenkonto (B) | B | solange das Konto genutzt wird; Ende siehe Regel 4 | Vertrag |
| Anlagenverzeichnis, Fremdgeräte, Wartungsverträge | B | solange das Konto bzw. das Abo besteht | Vertrag |
| Standort der Zustellung | C | **30 Tage** nach Zustellung, dann nur noch Ort der Übergabe im Übergabenachweis (A) | lit f, Kap. 09 |
| Fotos bei Abstellung | C | **6 Monate**, außer Streitfall | lit f |
| Passwortsafe-Einträge | C | bis der Kunde sie löscht oder 30 Tage nach Vertragsende | Vertrag |
| Tickets | C | 3 Jahre nach Abschluss | Verjährung § 1489 ABGB |
| KI-Anfragen, KI-Entwürfe, Angebotsanfragen ohne Konto | C | **90 Tage**; wird daraus eine Bestellung, gilt Klasse A | lit b, lit f |
| MCP-Entwurf und Übernahmelinks | C | Link höchstens 7 Tage, keine Reservierung. MCP-Entwurf danach löschen, sofern nicht ausdrücklich als Liste übernommen. | lit b |
| Mail-Bestellungen als Entwurf | C | 90 Tage; nach Bestellung Klasse A | lit b |
| Server-Logs | C | IP nach 24 h gekürzt, vollständige Logs 7 Tage | lit f |
| Sitzungen, Warenkörbe | C | Warenkorb endet mit der Sitzung, auch angemeldet. O-98: Abmeldung sofort, Abschied ohne Folgeanfrage nach 2 min, ohne Signal nach 1 h ohne Lebenszeichen, absolute Grenze 12 h | lit b |
| Sicherungen (Backups) | wie Inhalt | täglich 30 Tage, monatlich 12 Monate; danach gelöscht | Regel 6 |

## Die zehn Regeln

1. **Jede Angabe gehört genau einer Klasse an.** Was in Klasse A steht, wird nie vor Fristende gelöscht; was in B oder C steht, nie länger als seine Frist gehalten.
2. **Das Journal enthält keine Klartext-Personendaten**, nur `customer_ref`. Freitext-Felder mit Namen, Adressen oder Mailadressen sind im Journal verboten (Prüfung im Schema-Test). Das Journal gilt trotzdem als personenbezogen, solange irgendwo die Zuordnung besteht.
3. **Löschantrag des Kunden** (im Konto mit Passkey oder schriftlich), erledigt binnen eines Monats (Art 12 Abs 3 DSGVO), im Normalfall sofort:
   - **Klasse B wird sofort gelöscht** (Konto, Benutzer, Passkeys, Adressen, Listen, Anlagenverzeichnis, Alarme, Zustellregel, Bankverbindung nach letzter Rückzahlung).
   - **Klasse C wird sofort gelöscht**, außer ein Vorgang ist noch offen (laufende Zustellung, offener Streitfall); dann mit dessen Ende.
   - **Klasse A wird gesperrt, nicht gelöscht** (Art 17 Abs 3 lit b und e, Art 18 DSGVO): nicht mehr im Konto sichtbar, nicht für Werbung, Auswertung oder KI; nur für Steuer, Prüfung, Gewährleistung und Rechtsansprüche. Die **Zuordnung `customer_ref` → Kunde bleibt im gesperrten Bereich `kunde_gesperrt`** bis zum Ende der längsten Frist seiner Belege und wird dann gelöscht.
   - Vorher werden offene Bestellungen, Verträge, offene Posten und Guthaben angezeigt; Guthaben wird zurücküberwiesen.
   - Der Kunde bekommt eine Bestätigung mit der Liste, was gelöscht und was bis wann gesperrt ist.
4. **Inaktive Konten:** Ohne Anmeldung, Bestellung und laufenden Vertrag seit **3 Jahren** bekommt der Kunde eine Mail. Meldet er sich binnen 60 Tagen nicht, gilt Regel 3 automatisch. Firmenkonten mit Abnahmevertrag sind ausgenommen, solange der Vertrag läuft.
5. **Kundenakte:**
   - **Standard:** Die Akte zeigt alles, solange das Konto besteht, die Belege aber nur bis zum Ende ihrer gesetzlichen Frist (7 bzw. 10 Jahre).
   - **„Lebenslange Kundenakte“ ist eine Wahl des Kunden** (Einstellung im Konto, kostenlos, jederzeit widerrufbar). Mit dieser Wahl hält PPC Belege, Geräteakte und Übergabenachweise im Auftrag des Kunden auch über die Frist hinaus. Widerruft er, gilt der Standard.
   - Statt der Akte bei PPC kann der Kunde jederzeit ein **signiertes Exportpaket** seiner Akte herunterladen (Kap. 40, Prüfpaket), das er selbst aufbewahrt.
6. **Kein Wiederaufleben durch Sicherungen:**
   - Jede Löschung und Sperre wird ins **Löschregister** eingetragen: `customer_ref`, Zeitpunkt, Umfang, Hash der Anfrage, keine Personendaten. Das Register liegt im WORM-Speicher (Klasse A) und wird unabhängig von der Datenbank gesichert.
   - Nach **jeder Wiederherstellung** (ganze Datenbank, einzelne Tabelle, Zeitpunkt aus dem WAL) spielt `ppc-core` das Löschregister nach, bevor der Shop wieder schreibt. Der Wiederherstellungsablauf (Kap. 40) lässt ohne diesen Schritt keinen Start zu.
   - Sicherungen werden nach ihrer Frist (Tabelle oben) gelöscht. Länger aufbewahrte Sicherungen gibt es nicht.
7. **Fristende Klasse A:** Ein täglicher Lauf löscht WORM-Objekte nach `frist_bis` (Aufbewahrungsfrist des Objekts im WORM-Speicher = `frist_bis`). Das Journal behält nur den Hash des gelöschten Belegs, damit die Kette prüfbar bleibt. Ist die Zuordnung in `kunde_gesperrt` gelöscht und kein Backup mit Zuordnung mehr vorhanden, gilt das Journal für diesen Kunden als anonymisiert.
8. **Anonym gibt es nur in der Statistik:** Auswertungen ohne Personenbezug laufen über Aggregate (mindestens 5 Kunden je Zelle) oder über die anonymisierten Altdaten aus Regel 7. Die Geschäftssimulation (Kap. 43) nutzt nur diese Daten.
9. **Auskunft (Art 15) und Übertragbarkeit (Art 20):** ein Knopf im Konto erzeugt Klasse A (soweit dem Kunden zugänglich), B und C als Exportpaket. Was gesperrt ist, steht mit Frist darin.
10. **Prüfung:** Jede Regel hat einen Testfall (DSG-01 bis DSG-08 in `tests/szenarien.md`), darunter „Konto löschen, gestriges Backup einspielen, Konto bleibt gelöscht“.

## Was sich gegenüber 1.0.4 ändert

| Bisher | Neu |
|---|---|
| Kundenakte „lebenslang“ für alle | lebenslang nur auf Wunsch des Kunden; Standard bis Ende der gesetzlichen Fristen |
| Zuordnung `customer_ref` wird beim Löschantrag sofort gelöscht | Zuordnung wird **gesperrt** und erst mit dem Ende der längsten Frist gelöscht; sonst könnte PPC eigene Rechnungen bei einer Prüfung oder einer Gewährleistung nicht mehr zuordnen |
| „7 Jahre“ für alles | Frist je Dokumentart; OSS 10 Jahre |
| Journal „keiner Person zuordenbar“ | Journal gilt als personenbezogen, solange eine Zuordnung irgendwo besteht |
| keine Regel für Backups | Löschregister, Nachspielen bei jeder Wiederherstellung |
| keine Regel für inaktive Konten | 3 Jahre plus 60 Tage |

## Offen

- O-78 ist entschieden (7.12.2026): die Regeln gelten so.
- Rechtsprüfung der Fristen mit der Steuerberatung (V-25).

## Zusätzliche Löschprüfungen vor Freigabe

* Personenbezug im Register der Produktsicherheitsbeschwerden auf erforderliche Angaben und Dauer beschränken, höchstens fünf Jahre nach Eintrag gemäß [GPSR Art. 9 und 11](https://eur-lex.europa.eu/legal-content/DE/ALL/?uri=CELEX%3A32023R0988). Andere Dokumentationszwecke separat zuordnen.
* CRA-Akten nach Artikel 13 mit Inverkehrbringen und Unterstützungsdauer verknüpfen. Andere CE- und Verpackungsakten je Rolle, Rechtsakt, Einweg oder Mehrweg und Fristbeginn gemäß Kapitel 44 und 45 separat führen. Vor V-09 keine pauschale Löschung über die Rechnungsfrist.
* Anfragetexte von technischen KI-Metadaten trennen. 90 Tage für Entwürfe, sechs Monate für das freiwillige technische Prüfprotokoll nach Kapitel 44 ohne Klartext-Kundendaten. Technische Auditdaten mit vorgeschlagenen 30 Tagen getrennt von sieben Tagen Serverlog und gesetzlichen Journalfristen prüfen. Je Klasse Fristbeginn, Löschlauf und Wiederanlauf nach Restore testen.

Co-Autor: OpenAI Codex
