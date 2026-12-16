# 52 Beratung, Rollenproben und Termine

Co-Autor: OpenAI Codex · 16.12.2026 · Vorschlag zu [17](17-umsetzungsplan.md) und [51](51-abnahme.md)

## Sechs Vorbilder und die Grenzen der Übertragung

Auswahl international etablierter Shops und Plattformen nach passendem Ablauf. Keine Rangliste oder Aussage über Marktanteile. Quellen belegen die jeweilige Funktion. Die Ableitungen für PPC sind eigene Vorschläge.

| Vorbild | Beobachtung | PPC-Probe und Entscheidung |
|---|---|---|
| China · [Tencent Weixin](https://www.tencent.com/products/weixin-mini-programs/) | Kleine Anwendungen über Suche und QR erreichbar | Auf Angebot und Lieferschein QR zu einer konkreten Aufgabe. Auf dem Handy ohne App öffnen. Ein Foto des Codes allein darf keine Bestellung offenlegen. |
| Nordamerika · [Shopify Inbox](https://changelog.shopify.com/posts/suggested-replies-are-live-for-eligible-merchants-in-inbox-powered-by-shopify-magic) | Antwortvorschläge im Händlerdialog | Lokaler Entwurf mit Quellen und Stand, Mensch korrigiert und sendet. Messen, wie oft Preis, Termin oder Produktaussage korrigiert werden müssen. |
| USA · [Amazon Rufus](https://www.aboutamazon.com/news/retail/amazon-rufus-ai-assistant-personalized-shopping-features) | Dialogorientierte Kaufberatung | „Zwei 4K-Monitore an diesem Notebook?“ als Vergleich von Ports, Auflösung und Dock darstellen. Fehlende Daten sichtbar lassen. Kein Versprechen aus Modellwissen. |
| Deutschland · [Shopware Digital Sales Rooms](https://docs.shopware.com/en/shopware-6/extensions/digital-sales-rooms/) | Geführte Präsentation mit Termin | Für größere PC-Projekte Beratungstermin mit gemeinsamer Stückliste und markierten Änderungen. Zum Start asynchron, damit ein Mitarbeiter mehrere Anfragen bedienen kann. |
| International · [Adobe Commerce B2B](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/purchase-orders/account-dashboard-approval-rules) | Genehmigung je Firmenstruktur und Regel | Firmenkäufer beantragt, Berechtigter sieht Differenz und genehmigt. Geänderte SKU, Menge, Adresse oder Summe erfordert erneute Prüfung. Keine Selbstfreigabe bei vorgeschriebener Trennung. |
| Lateinamerika · [Mercado Libre](https://developers.mercadolibre.com.ar/es_ar/pagos/gestionar-devoluciones) | Retourendaten mit eigener Sendungsverfolgung | Rückweg, Prüfung und Geldfluss mit jeweils eigenem Zeitpunkt im Konto. Kunde sieht auch nach Paketankunft, wer noch handeln muss. |

## P-05 · Chat als Zugang zum bestehenden Vorgang

**Beratung ab Phase 1 für eingeladene Kunden, für öffentliche Gäste ab Phase 3.** Neben dem Vergleich „Frage zu diesen Artikeln“ anbieten. Gast wählt, welche Artikel und technische Angaben er teilt. Kein automatischer Zugriff auf Verlauf oder Bestellungen. Vor dem Senden Vorschau und Antwortzeit anzeigen. Außerhalb der Bürozeit ehrliche asynchrone Anfrage mit Empfangsnummer. AP-4 übergibt eine pseudonyme Referenz an den Ticketdienst aus [11](11-support-nachverfolgung.md). Bleibt dessen Quittung aus, bleibt die Anfrage in der lokalen Warteschlange und der Kunde sieht den Eingang. Ein erneuter Versuch erzeugt kein zweites Ticket.

**Berater.** Arbeitsliste nach Frist und Risiko, mit Zuständigem, letzter Nachricht, offener Frage und nächstem Termin. Bei Übernahme automatische Antworten für diesen Fall pausieren. Antwort enthält vergleichbare Karten mit Bruttopreis, Lieferfenster, Supportende, Kompatibilitätsgrund und Quelle. Revision vor Übernahme in die Kasse neu prüfen. Änderungen einzeln erklären und bestätigen lassen. Bestellung, Zahlung, Storno und Rücktritt bleiben direkt erreichbar. Die Rücktrittserklärung im Gespräch sofort zur Bearbeitung markieren und ursprünglichen Eingang sichern.

**Grenzen.** Kontodaten erst nach Anmeldung und Prüfung der Zugehörigkeit bei jedem Abruf. Teilungslink kurzlebig, widerrufbar und auf freigegebene Artikeldaten begrenzt. Keine personenbezogenen Daten im QR. Kein Kartendatum, Passkey, Einmalcode oder Passwort im Chat anfordern. Anhänge im Pilot aus. Geschäftlich erforderliche Erklärungen getrennt sichern. Gespräch nach Zweck und Löschklasse aus Kap. 39 behandeln, Löschlauf auch im Ticketdienst und Suchindex testen. Keine Trainingsnutzung als Standard. Externe Messenger erst nach eigener Datenschutz- und Vertragsprüfung.

**Lokale KI ab Stufe 4.** Zuerst 50 anonymisierte Beratungsfälle im Hintergrund prüfen, darunter zehn unlösbare, zehn mit widersprüchlichen Daten und fünf ohne Berechtigung. Ergänzt die 200 Such- und 50 Mailfälle aus [34](34-ki-lokal.md). Vor erster Interaktion klar als KI kennzeichnen und Wechsel zu einem Menschen anbieten ([Art. 50 KI-VO](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)). Nur lesende Werkzeuge mit eng begrenztem Kontext. Kern liefert Werte, Modell formuliert. Ohne passende Quelle Rückfrage. Bei Ausfall Formular, Filter und Ticket weiterhin nutzbar.

**Entscheidung nach vier Wochen Pilot.** Mit vorherigen vier Wochen vergleichen, Fallzahlen ausweisen. Ziel mindestens 20 % weniger aktive Bearbeitungszeit pro gelöstem Fall, keine höhere Wiederöffnungsquote binnen sieben Tagen, keine fremden Daten, unbestätigten Aktionen oder erfundenen Preis-/Kompatibilitätszusagen. Bei weniger als 30 vergleichbaren Fällen verlängern. Bei einem kritischen Fehler Bot abschalten, Gespräch an Menschen übergeben und betroffene Fälle prüfen.

## Rollenabnahme auf Staging

Gleicher Testbestand für Browser, Simulator und manuelle Probe. Fiktive Firma A und B, Gast G, Lieferant L und M, Admin mit getrennten Stufen. Zwei getrennte Browserprofile, definierte Testuhr, Testpostfach, ein Lagerstück, gesperrte Alternative, ein Nicht-IT-Artikel. Jeder Lauf startet aus einem bekannten Bestand. Testdaten anschließend bereinigen und Endsaldo kontrollieren. Für echte Partnerproben nur freigegebene Testmandanten bzw. vorher genehmigte Kleinbeträge verwenden.

| Rolle und Fall | Schritte wie im Alltag | Abweichung und beobachtbarer Nachweis |
|---|---|---|
| Interessent · KAT-01/02, P-05 | Handy, ohne Konto suchen, zwei Geräte vergleichen, Frage senden, Browser schließen, Antwort öffnen | Kein JavaScript für Grundnavigation, KI aus, Link abgelaufen. Kontakt bleibt erreichbar. Screenshot und Ticketzeit, keine fremden Daten. |
| Lieferant · P-02 | Als L Feed liefern, Quittung lesen, fehlerhafte Zeile korrigieren, Bestellung bestätigen, Teillieferung und Ersatz anbieten | M sieht keine Daten von L. Doppelte Datei verändert Bestand nicht. Dateiprüfsumme, Zeilennummer, Auftrags- und Empfangsreferenz vergleichen. Bis zum Portal den tatsächlichen Dateiweg verwenden. |
| Firmenkunde · P-04/05 | A erstellt Angebot, wechselt Adresse und sendet zur Freigabe. Berechtigter öffnet am zweiten Gerät, prüft Differenz und bestellt | Firmenwechsel, geänderter Preis, paralleler Kauf des letzten Stücks. Alte Genehmigung unwirksam. Auftragsversion, Einzelreservierung, Rechnung und Buchung vergleichen. |
| Privatkunde · RUE-01/09, ZAH-21, P-03 | Mit Karte zahlen, Bestätigung lesen, Teillieferung empfangen, als Gast zurücktreten, Eingang und Gutschrift prüfen | Mailverzögerung, keine IBAN, erneutes Absenden. Eine Erklärung, nachvollziehbarer Zeitstempel, eine korrekte Auszahlung. Browser, Testpostfach und Anbieterkonto vergleichen. |
| Packplatz und Zusteller · HER-05, ETI-05 | Falsche Seriennummer scannen, korrigieren, verpacken, Etikett drucken, Übergabe quittieren | Sperre nach Druck oder Netzausfall vor Übergabe. Keine unzulässige Übergabe. Physisches Etikett, Scanner, Packnachweis und Empfängeransicht prüfen. |
| Administrator · AUS-03/04/06, P-01 | Offene Punkte bearbeiten, Freigabe am Zweitgerät prüfen, Wiederanlauf und Rückruf koordinieren | Partnerantwort fehlt, alter Knoten kehrt zurück, Freitagabend. Genau ein Schreiber, keine zweite Zahlung, dokumentierte Wiederanlaufzeit und Probequittung. |

Jeden kundenbezogenen Weg mit Tastatur, sichtbarem Fokus, Screenreader, 200 % Zoom, kleinem Touchscreen, langsamer Verbindung, Zurück-Taste und Sitzungsablauf wiederholen. Fehlermeldung am betroffenen Feld vorlesen lassen, Eingaben soweit zulässig erhalten. Beobachter protokolliert Aufgabe, Zeit bis Abschluss, Fehlversuche, Hilfe und Abbruchgrund. Mindestens eine fremde Testperson pro betroffener Geschäftsrolle vor deren Start einplanen. KI-Simulation, menschliche Bedienung und Partnerbestätigung getrennt ausweisen. Keine Testperson verfügbar bedeutet offener Nachweis.

### Prüfprotokolle

Mit Node ab 20 im Planverzeichnis `node tests/protokoll.mjs` ausführen. Für einen Fall z. B. `node tests/protokoll.mjs RUE-03`. Ausgabe in eine neue geschützte Laufdatei außerhalb des Repositorys umleiten. Jeder Eintrag übernimmt Soll und ID aus [dem Katalog](../tests/szenarien.md). RAU wird je Schnittstelle aufgeteilt. Die Vorlage ist leer, der Lauf beginnt offen. Ergänzende P-Fälle sind im Katalog verknüpft.

Pro PR alle geänderten Funktionen, UI-Wege, API-/MCP-Operationen, Hintergrundjobs und Partnerereignisse einer ID zuordnen. Fehlende Fälle vor Implementierung ergänzen. Für jeden Weg Erfolg, Abbruch, unberechtigte Rolle, Wiederholung, Ausfall und Wiederaufnahme mit eigenen Schritten und Soll anlegen. Nicht anwendbare Varianten mit Grund freigeben. Systemjobs über Auslöser und sichtbare Wirkung prüfen. Vor Freigabe die Liste der Routen, Jobs und Rollen aus dem Build gegen diese Zuordnung abgleichen. Eine vollständige Liste für künftige Funktionen kann erst mit dem jeweiligen Build entstehen.

Teststufen nach Kap. 41 anwenden. Für jede aktive Funktion alle zugehörigen Pflichtfälle einschließlich Partnernachweis grün, keine offenen kritischen Fehler. Inaktive Funktionen serverseitig gesperrt und Sperre getestet. Fehlend, blockiert oder nur simuliert bleibt offen, wenn ein Realnachweis erforderlich ist. Belege ohne Geheimnisse, Referenzen statt Kundendaten in Git. Fehler führt zu Ticket, reproduzierbarem Regressionstest, Korrektur und erneutem Lauf mit neuer Build-ID.

## Terminplan für eine freigebende Person

Annahme ab 04.01.2027 pro Woche 20 Stunden von Wolfgang für Prüfung und Freigabe. Davon 8 Stunden fachliche und technische Durchsicht, 6 Stunden Abnahmen, 2 Stunden Partner, 4 Stunden Reserve. KI schreibt Code, Migrationen, Tests, Dokumentation und Rückfallanleitung. Maximal ein riskanter PR in Abnahme, ein weiterer in Vorbereitung. Sollwerte nach vier Wochen anhand tatsächlich abgenommener Fälle und Nacharbeit neu rechnen.

| Zeitraum | Lieferumfang und Abhängigkeit | Entscheidung am Ende |
|---|---|---|
| 16.–31.12.2026 | P-01 sofort, V-01/02/03/04/09/10/14/44 starten, Partnertermine und Vertretung klären | Meldungen auch ohne Shop möglich, offene Rechtsfragen terminiert |
| 04.01.–26.02.2027 · 8 Wochen | AP-5 und AP-4 in getrennten PRs, dann AP-6, AP-7 vorbereiten. Testmandant, TLS, echte Siegeldienste, Wiederherstellung parallel | Interner Durchlauf mit Auftrag, Ticket, Beleg, Bankabgleich und D3-Probe |
| 01.03.–09.04. · 6 Wochen | AP-7 abschließen, AP-8/9 gemäß freigegebenem Zuschnitt einplanen. BuErf nach O-01/O-25, Staging, D2-Wechsel | Stufe 0 nur mit abgenommenem BMD-Import und Wiederanlauf |
| 12.04.–18.06.2027 · 10 Wochen | Geschlossener AT-Webshop, Einladungen, Rechnung und Bankabgleich, ecosio, Rücktritt, Korrekturprobe und Support | **Phase 1 am 18.06.2027** nach Freigabe 1a |
| 21.06.–24.09.2027 · 14 Wochen | Firmenregistrierung, Anmeldung, Rechnung, Direktüberweisung, SEPA und Visa über mPAY24 | **Phase 2 am 24.09.2027** nach Freigabe 1b |
| 27.09.–19.11.2027 · 8 Wochen | Versandautomation und Rückruf vorbereiten, CRA-Akten und Nachprüfung aller aktiven Varianten | Fehlende Akte sperrt betroffene Angebote vor dem 11.12.2027. Stufe 3 erst nach Stufe 2 aktivieren. |
| 22.11.–31.12. · 6 Wochen | Puffer für Nacharbeit, Partner, eingeschränkten Feiertagsbetrieb und CRA-Stichtag | Keine neuen Länder während offener Pflichtfälle |
| 03.01.–10.03.2028 · 10 Wochen | Laufkundschaft und Private, Stripe, Klarna, PayPal, Bruttogrenze, Barrierefreiheit, Erstattung und Sicherheitsabnahme | **Phase 3 am 10.03.2028** nach Freigabe 2. Anschließend Stufe 3 nach Logistikprobe. |
| 13.03.–05.05.2028 · 8 Wochen | Firmenbudgets, Abos, Konfigurator und lokale Assistenz einzeln freischalten | Stufe 4 nur nach Abschaltprobe |
| 08.05.–30.06.2028 · 8 Wochen | Anlagen, Nachbestellungen und Servicepaket. Weitere EU-Länder einzeln nach P-04 | Stufe 5 nach Prüfpaket und Servicebedingungen |

78 Kalenderwochen einschließlich sechs Wochen Reserve gegenüber dem bisherigen Richtwert von 48 Modulplanwochen. Kein zugesagter Liefertermin. Für den öffentlichen Start sind zehn zusätzliche Wochen veranschlagt. Bei 16 planbaren Stunden je Arbeitswoche ergeben sich bis dahin 896 Stunden in 56 Arbeitswochen zuzüglich sechs Pufferwochen. Bei nur zehn Stunden pro Woche und gleicher Reservequote verdoppelt sich die kapazitätsgebundene Dauer. Externe Wartezeit zusätzlich rechnen, soweit sie den kritischen Pfad trifft. Gesetzliche Termine bleiben fest.

Kapazitätsprobe für die ursprünglichen 451 Einzelfälle bei angenommenen 20 Minuten je manueller Erstprobe ergibt rund 150 Stunden oder 25 Wochen mit sechs Abnahmestunden. Fehlerwiederholungen, weitere Varianten und Partnertermine kommen hinzu. Daher ab Januar wöchentlich testen. Jeden Freitag Reststunden durch verfügbare Wochenstunden teilen, spätesten Partnertermin berücksichtigen und bei Überlauf zuerst Komfortfunktionen verschieben.
