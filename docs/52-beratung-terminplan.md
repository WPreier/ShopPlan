# 52 Rollenproben, automatischer Gesamttest und Termine

Co-Autoren: OpenAI Codex (1.0.31), Claude (1.0.33), Google Antigravity (Gemini) (1.0.35) · 16.12.2026 · Vorschlag zu [17](17-umsetzungsplan.md), [51](51-abnahme.md) und [54](54-tiefenpruefung-benchmark-ki-plan.md)

> **Geändert 1.0.33 (Vorgabe Wolfgang Preier, 16.12.2026):** Die sechs internationalen Vorbilder und der Chat-Pilot P-05 stehen jetzt als Idee **X-11** im [Erweiterungskatalog](43-erweiterungskatalog.md), frühestens nach Phase 3 (öffentlicher Privatshop). Prüfprotokolle werden nicht von Hand ausgefüllt: Der automatische Gesamttest ([26](26-gesamttest.md)) prüft alle Szenarien selbst und berichtet nur Abweichungen.

## Rollenproben automatisch auf Staging

Alle Rollenproben laufen **automatisch** im Gesamttest aus [26](26-gesamttest.md) (ShopTest): je Rolle ein eigenes Playwright-Browserprofil, Testuhr, Mailpit, Bank-, Paket- und Zahlungssimulatoren. Gleicher Testbestand für jeden Lauf. Fiktive Firma A und B, Gast G, Lieferant L und M, Admin mit getrennten Stufen. Zwei getrennte Browserprofile, definierte Testuhr, Testpostfach, ein Lagerstück, gesperrte Alternative, ein Nicht-IT-Artikel. Jeder Lauf startet aus einem bekannten Bestand. Testdaten anschließend bereinigen und Endsaldo kontrollieren. Für echte Partnerproben nur freigegebene Testmandanten bzw. vorher genehmigte Kleinbeträge verwenden.

| Rolle und Fall | Schritte wie im Alltag | Abweichung und beobachtbarer Nachweis |
|---|---|---|
| Interessent · KAT-01/02 | Handy, ohne Konto suchen, zwei Geräte vergleichen, Frage senden, Browser schließen, Antwort öffnen | Kein JavaScript für Grundnavigation, KI aus, Link abgelaufen. Kontakt bleibt erreichbar. Screenshot und Ticketzeit, keine fremden Daten. |
| Lieferant · P-02 | Als L Feed liefern, Quittung lesen, fehlerhafte Zeile korrigieren, Bestellung bestätigen, Teillieferung und Ersatz anbieten | M sieht keine Daten von L. Doppelte Datei verändert Bestand nicht. Dateiprüfsumme, Zeilennummer, Auftrags- und Empfangsreferenz vergleichen. Bis zum Portal den tatsächlichen Dateiweg verwenden. |
| Firmenkunde · P-04 | A erstellt Angebot, wechselt Adresse und sendet zur Freigabe. Berechtigter öffnet am zweiten Gerät, prüft Differenz und bestellt | Firmenwechsel, geänderter Preis, paralleler Kauf des letzten Stücks. Alte Genehmigung unwirksam. Auftragsversion, Einzelreservierung, Rechnung und Buchung vergleichen. |
| Privatkunde · RUE-01/09, ZAH-21, P-03 | Mit Karte zahlen, Bestätigung lesen, Teillieferung empfangen, als Gast zurücktreten, Eingang und Gutschrift prüfen | Mailverzögerung, keine IBAN, erneutes Absenden. Eine Erklärung, nachvollziehbarer Zeitstempel, eine korrekte Auszahlung. Browser, Testpostfach und Anbieterkonto vergleichen. |
| Packplatz und Zusteller · HER-05, ETI-05 | Falsche Seriennummer scannen, korrigieren, verpacken, Etikett drucken, Übergabe quittieren | Sperre nach Druck oder Netzausfall vor Übergabe. Keine unzulässige Übergabe. Physisches Etikett, Scanner, Packnachweis und Empfängeransicht prüfen. |
| Administrator · AUS-03/04/06, P-01 | Offene Punkte bearbeiten, Freigabe am Zweitgerät prüfen, Wiederanlauf und Rückruf koordinieren | Partnerantwort fehlt, alter Knoten kehrt zurück, Freitagabend. Genau ein Schreiber, keine zweite Zahlung, dokumentierte Wiederanlaufzeit und Probequittung. |

Jeden kundenbezogenen Weg automatisch mit Tastaturbedienung, Fokusprüfung, axe-core (Prüfziel WCAG 2.2 AA, ergänzende Bedienproben erforderlich), 200 % Zoom, kleinem Touch-Viewport, gedrosselter Verbindung, Zurück-Taste und Sitzungsablauf wiederholen; Fehlermeldung muss am betroffenen Feld im Barrierefreiheitsbaum stehen, Eingaben bleiben soweit zulässig erhalten. Gemessen werden Zeit bis Abschluss, Fehlversuche und Abbruchgrund. Ein Mensch prüft vor Phase 3 nur Stichproben mit echtem Screenreader (BaFG). Simulation und echte Partnerbestätigung (T3) werden im Bericht getrennt ausgewiesen.

### Automatischer Gesamttest statt Prüfprotokollen

**Vorgabe Wolfgang Preier (16.12.2026):** Prüfprotokolle werden nicht von Hand ausgefüllt. Ein automatischer Test prüft alles selbst und meldet sich nur, wenn etwas nicht passt.

1. **Ziel für die jeweilige Freigabe ist ein automatischer Test je Szenario.** Jede ID aus [dem Katalog](../tests/szenarien.md) steht im zugehörigen Test in PPCShop (Modul- und Datenbanktests) oder ShopTest (Gesamtablauf, Simulatoren). Ein PR mit neuer Funktion bringt die Tests für ihre IDs mit; fehlende Fälle werden vor der Umsetzung im Katalog ergänzt. Für jeden Weg Erfolg, Abbruch, unberechtigte Rolle, Wiederholung, Ausfall und Wiederaufnahme.
2. **Testverweise und Testergebnisse trennen.** `node tests/abdeckung.mjs ../PPCShop ../ShopTest` zählt ausschließlich ID-Verweise in separaten Testquellen. Auf dem Katalog 1.0.35 findet der korrigierte Index 22 von 476 IDs, davon 19 von 406 A-IDs. BEL-08 stand nur im UBL-Produktivcode, ADM-02/03 waren Teile von A-ADM-02/03, P-01 kam aus einem Beispielgenerator. Mit zehn zusätzlichen A-Fällen in 1.0.36 sind es 22 von 486 und 19 von 416. Stände siehe [55](55-technik-phase-1.md). In 1.0.37 nach Aktualisierung der Rauch- und Sicherheitsfälle sind es 22 von 499, davon 19 von 429 A-Fällen. Ein Treffer, auch in einem Testkommentar, belegt keine erfolgreiche Ausführung. Dafür zählt nur der CI-Lauf zur betreffenden ID und Build-Version.
3. **Lauf.** Bei jedem PR die betroffenen Tests (CI), jede Nacht und vor jeder Freigabe der volle Gesamttest gegen Staging. Ergebnis als maschinenlesbarer Bericht mit Build-ID, Plan- und Code-Commit; Belege ohne Geheimnisse, Referenzen statt Kundendaten.
4. **Bericht an Wolfgang nur bei Abweichung.** Grün: keine Nachricht, nur Eintrag auf der Statusseite ([33](33-ueberwachung-statusseite.md)). Rot oder neue Lücke bei einer aktiven Funktion: ein Ticket bzw. eine Mail mit ID, erwartetem und beobachtetem Ergebnis, Bildschirmfoto bzw. Log und dem verursachenden Commit. Fehler führt zu reproduzierbarem Regressionstest, Korrektur und erneutem Lauf.
5. **Menschlich bleibt nur, was kein Test ersetzen kann:** echte Zahlungen und Partnerquittungen mit Kleinbeträgen (T3), die Freigabeentscheidung selbst und Stichproben vor Phase 3. Inaktive Funktionen sind serverseitig gesperrt; die Sperre ist selbst ein automatischer Test.

## Terminplan für eine freigebende Person

Die folgende ursprüngliche Zeitrechnung wird durch die Szenarien in Kapitel 54 und die Abhängigkeiten aus [55](55-technik-phase-1.md) ergänzt. AP-10 geht AP-5 und AP-6 vor. Die älteren Termine sind Vergleichswerte.

Annahme ab 04.01.2027 pro Woche 20 Stunden von Wolfgang für Prüfung und Freigabe. Davon 8 Stunden fachliche und technische Durchsicht, 6 Stunden Durchsicht der Abweichungsberichte und echte Partnerproben, 2 Stunden Partner, 4 Stunden Reserve. KI schreibt Code, Migrationen, Tests, Dokumentation und Rückfallanleitung. Maximal ein riskanter PR in Abnahme, ein weiterer in Vorbereitung. Sollwerte nach vier Wochen anhand tatsächlich abgenommener Fälle und Nacharbeit neu rechnen.

| Zeitraum | Lieferumfang und Abhängigkeit | Entscheidung am Ende |
|---|---|---|
| 16.–31.12.2026 | V-01/02/04/09/10/14/28/39/44 starten, O-43 prüfen, Meldebereitschaft erledigt (O-115), Partnertermine klären | Offene Rechtsfragen terminiert |
| 04.01.–26.02.2027 · 8 Wochen | AP-10 vor AP-5 und AP-6, AP-4 separat, AP-11 vorbereiten, AP-7 vorbereiten. Testmandant, TLS, Wiederherstellung parallel (Siegeldienst-Anbindung später, Vorgabe 10.12.2026) | Interner Durchlauf mit Auftrag, Ticket, Beleg, Bankabgleich und D3-Probe |
| 01.03.–09.04. · 6 Wochen | AP-7 abschließen, AP-8/9, AP-11, Vorlauf AP-12 bis AP-16 sowie H1/H2 einplanen. BuErf nach O-01/O-25, Staging, D2-Wechsel | Stufe 0 nur mit abgenommenem BMD-Import und Wiederanlauf |
| 12.04.–18.06.2027 · 10 Wochen | AP-12 bis AP-17, H1 und H2 vor AP-18 abschließen. Geschlossener AT-Webshop, Einladungen, Rechnung und Bankabgleich, ecosio, Rücktritt, Korrekturprobe und Support | Ursprüngliches Ziel 18.06.2027 überholt. Neuer Korridor Juli bzw. Oktober gemäß Kapitel 54, abhängig von Abnahme 1a |
| 21.06.–24.09.2027 · 14 Wochen | Firmenregistrierung, Anmeldung, Rechnung, Direktüberweisung, SEPA und Kreditkarte über Stripe | **Phase 2 am 24.09.2027** nach Freigabe 1b |
| 27.09.–19.11.2027 · 8 Wochen | Versandautomation und Rückruf vorbereiten, CRA-Akten, technische Wiederholungsprobe P-01 mit Vertretung und Nachprüfung aller aktiven Varianten | Fehlende Akte sperrt betroffene Angebote vor dem 11.12.2027. Stufe 3 erst nach Stufe 2 aktivieren. |
| 22.11.–31.12. · 6 Wochen | Puffer für Nacharbeit, Partner, eingeschränkten Feiertagsbetrieb und CRA-Stichtag | Keine neuen Länder während offener Pflichtfälle |
| 03.01.–10.03.2028 · 10 Wochen | Laufkundschaft und Private, Überweisung, SEPA-CORE, Karte, Klarna und PayPal über Stripe, Bruttogrenze, Barrierefreiheit, Erstattung und Sicherheitsabnahme | **Phase 3 am 10.03.2028** nach Freigabe 2. Anschließend Stufe 3 nach Logistikprobe. |
| 13.03.–05.05.2028 · 8 Wochen | Firmenbudgets, Abos, Konfigurator und lokale Assistenz einzeln freischalten | Stufe 4 nur nach Abschaltprobe |
| 08.05.–30.06.2028 · 8 Wochen | Anlagen, Nachbestellungen und Servicepaket. Weitere EU-Länder einzeln nach P-04 | Stufe 5 nach Prüfpaket und Servicebedingungen |

78 Kalenderwochen einschließlich sechs Wochen Reserve gegenüber dem bisherigen Richtwert von 48 Modulplanwochen. Kein zugesagter Liefertermin. Für den öffentlichen Start sind zehn zusätzliche Wochen veranschlagt. Bei 16 planbaren Stunden je Arbeitswoche ergeben sich bis dahin 896 Stunden in 56 Arbeitswochen zuzüglich sechs Pufferwochen. Bei nur zehn Stunden pro Woche und gleicher Reservequote verdoppelt sich die kapazitätsgebundene Dauer. Externe Wartezeit zusätzlich rechnen, soweit sie den kritischen Pfad trifft. Gesetzliche Termine bleiben fest.

Die frühere Kapazitätsprobe für manuelle Erstproben (rund 150 Stunden) entfällt mit dem automatischen Gesamttest. Die Termine dieser Tabelle stammen aus der Annahme manueller Abnahme und werden nach den ersten vier Wochen automatischer Läufe (Ende Jänner 2027) neu gerechnet. Jeden Freitag zeigt der Abdeckungsbericht, wie viele A-Fälle der nächsten Phase noch fehlen; bei Überlauf zuerst Komfortfunktionen verschieben.

### Ergänzung 1.0.35 · Steuerung bei 100 % KI-Coding und einer prüfenden Person

Die vertiefte Prüfung dieses Ablauf- und Terminplans in [54 Abschnitt 4](54-tiefenpruefung-benchmark-ki-plan.md) enthält folgende Vorschläge unter O-112. Die gesetzlichen Fristen sind davon unabhängig:

1. **Dreistufiges Risiko-Review-Gate gegen Selbstprüfungs-Bias:** Da Code und Tests von KI geschrieben werden, durchlaufen Standard-PRs (Stufe B) ein unabhängiges Cross-Model-Review; sicherheits- und finanzkritische PRs (Stufe C: `SECURITY DEFINER`, Krypto, Zahlung, Auth/Admin-Stufen, Migrationen, CRA-Meldeweg) gehen einzeln durch Wolfgangs Tiefenprüfung.
2. **Zusätzliche Fixtermine und Infrastruktur-Puffer:** Der **BattVO-Stichtag 18.02.2027** (Entnehmbarkeit / Batteriepass) und die CRA-Scope-Klärung (O-43) sind im Vorlauf Q1 2027 fest einzutakten. Wegen offener Woche-1/2-Infrastruktur in `PPCShop/docs/stufe-0.md` (Staging, D2, WORM, TSA) ist für Stufe 0 realistischerweise +3 Wochen Puffer (Ende April 2027 bei 20 h/Woche) einzuplanen; ein zweites Szenario für **10–12 h/Woche** im laufenden IT-Alltag steht in [54 Abschnitt 4.4](54-tiefenpruefung-benchmark-ki-plan.md).
3. **Vertrags- und Hotfix-Absicherung:** OpenAPI→C#-Codegenerierung gegen Rust/WPF-Drift sowie ein verpflichtender Pre-Deploy-Smoke-Test (< 2 min) auch für K1/K2-Hotfixes vor jedem produktiven Rollout.
