# 51 Vom fertigen Modul zum nachweisbar betriebenen Shop

Co-Autor: OpenAI Codex · 16.12.2026 · Entscheidungsentwurf für Wolfgang Preier

Basis sind ShopPlan 1.0.30 (25e7b29) und PPCShop 0.8.1 (d85b878). Geprüft wurden Plan, Testkatalog, Repository-Struktur, Verträge und dokumentierter Implementierungsstand. Keine Prüfung einer laufenden Produktion oder Konformitätsbescheinigung. Die vorgeschlagenen Termine und Schwellwerte brauchen eine Freigabe. Die bestätigten Auslegungen, AP-Nummern und Stufen aus [17](17-umsetzungsplan.md) bleiben erhalten.

## Entscheidung für den ersten Umsatz

Zuerst einen persönlich freigeschalteten österreichischen Direktkunden im Webshop auf Rechnung von der Anfrage bis zum abgestimmten Buchungssatz bedienen. Einmal mit fehlerhafter Lieferung und Korrektur wiederholen. Danach Firmenanmeldung und schließlich öffentlicher Verkauf nach [53](53-vertriebsphasen.md). Länder schaltet Wolfgang einzeln frei. Für private Bestellungen bleiben Firmenpakete gesperrt.

Beibehalten werden der modulare Kern, PostgreSQL, das getrennte Siegel, CRADiPa als Produktakte und die Simulatoren. Der Engpass ist der Übergang zwischen diesen Teilen. Beispiel: Ein korrekt gesiegelter Beleg belegt weder die richtige Steuerentscheidung noch die tatsächliche Zustellung. Pro Vorgang müssen Angebot, Entscheidung, externe Bestätigung und wirtschaftlicher Endzustand zusammen prüfbar sein.

## Befunde nach Freigaberisiko

| Priorität und Fundstelle | Konkreter Ausfall | Änderung und Beweis vor Freigabe |
|---|---|---|
| Meldebereitschaft erledigt am 17.12.2026 · 17 V-44, 46 SW-04, 50 SD-06 | Stufe 2 kommt für bereits vertriebene eigene Produkte zu spät. Der dokumentierte Entwurf kennt nur final_report14d. Ein Unfall allein entscheidet keine CRA-Meldepflicht. | Bestehendes Portfolio sofort einstufen. Zwei getrennte Uhren, unabhängiger Meldeweg und Wochenendprobe P-01 unten. |
| Vor Stufe 0 · 40 F3, AUS-04 | Der WAL-Wechsel nach 60 s sagt nichts über den erfolgreichen Transport nach D3. Eine Lücke im Archiv kann die Wiederherstellung stoppen. | Jede 15 s Testmarke unter Last, letzte lückenlos extern bestätigte Position messen. Über 45 s warnen, bei 60 s Zielverletzung melden, schreibende Kasse kontrolliert anhalten. Bereits entstandene Lücke ausweisen. Restore mit absichtlich verzögertem Archiv, Uhr und letztem wiedergefundenem Commit protokollieren. [PostgreSQL](https://www.postgresql.org/docs/current/continuous-archiving.html) |
| Vor Stufe 0 · 06, 39, 40, 49 | Nach Restore kann eine gelöschte Adresse wieder sichtbar oder eine bereits versandte Rechnung nochmals zugestellt werden. | D3 isoliert starten, Versand und Jobs aus. Löschregister aus D4 nachspielen, externe IDs und WORM-Hashes abgleichen, ungeklärte Fälle in Aufgabenliste. Erst nach DSG-05 und AUS-04 Verkehr freigeben. |
| Vor Stufe 1 · 13, 17, PPCShop docs/admin-api.md | Stufe 4 benötigt Zweitgerät und 24 h. Ein alleiniger Betreiber kann bei Schlüsselverlust gleichzeitig Kundenservice und Meldungen verlieren. | Reservegerät und getrennt verwahrten registrierten Schlüssel prüfen. Sperrprobe mit Uhr, ohne Verkürzung der Wartezeit. Für Meldungen gesondert bevollmächtigte Vertretung oder dokumentierte Bereitschaft mit unabhängiger Erreichbarkeit vereinbaren. Keine KI-Freigabe. |
| Vor Stufe 1 · 07, 38, 48, 50 | Ein Feed ändert MPN oder Revision unter gleicher GTIN. Ein alter statischer Pass bleibt im Warenkorb und das letzte Stück wird zweimal versprochen. | Versionsbindung und Sperrprüfung unten. Zwei Browser kaufen gleichzeitig das letzte Stück. Genau eine Reservierung, Alternative nur mit Zustimmung. |
| Vor Stufe 2 · 08, 10, 42, ZAH-21/22 | Alte Anweisung „nie über Stripe“ liefert bei verweigerter IBAN einen anderen Ablauf als die gültige Regel. Rückbuchung und Teilretoure können sich überschneiden. | Kapitel 10 und RUE-03 angeglichen. Gemeinsame Sperre je Zahlung, offene Rückbuchung zur Klärung, Erstattungssumme begrenzen. P-03. |
| Vor Stufe 2 · 09, 10, 23, 24 | „Tag 15“ ab Bestellung kann bei Teillieferung zu früh sein. Ausgefallene Mail darf die Erklärung nicht verlieren. | Fristbeginn je Vertrag und Lieferung mit Rechtsgrund, Belehrungsstand und lokaler Zeit bestimmen. Unklaren Eingang sofort quittieren und prüfen. Ohne Konto und mit Tastatur testen. |
| Vor Stufe 3 · 09, 39, 45, 50 | SD-05 wird am Packplatz gebraucht, obwohl Automatisierung erst später kommt. Eine geänderte Verpackung entwertet den alten Nachweis. | Vor erstem betroffenen Versand auch manuell Material und Masse erfassen, Korrektur verknüpfen, Gegenbestätigung prüfen. Keine doppelte Mengenmeldung nach erneutem Etikettendruck. |
| Vor Stufe 4 · 11, 34, 35 (nur falls Idee X-11 umgesetzt wird) | Ein geteiltes Gespräch kann vertrauliche Firmenpreise oder geänderte Angebote übertragen. | Zugriff beim Öffnen neu prüfen, Preis und Freigabe an Version binden, Widerruf von Rollen sofort wirksam. P-05. |

## Welche Pflicht betrifft welches Produkt?

Maßgeblich sind [CRA Art. 2, 3, 13–14, 19–22, 32, 69 und 71](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/deu) und die [Erläuterung der Kommission zur Meldung](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting). Für die konkrete Einstufung Rechtsprüfung V-09/V-44 einplanen.

| Beispiel | Entscheidung im Artikelstamm | Was die Freigabe verlangt |
|---|---|---|
| Intern betriebener Webshop, reines Hosting | Bereitstellung auf dem Markt und notwendige entfernte Datenverarbeitung für ein Produkt getrennt untersuchen | Scope mit Begründung und Datum. Bei vertriebener Shopsoftware, Client oder produktnotwendigem Backend neu prüfen. |
| EU-Markenrouter vom EU-Großhandel | Händlerrolle je Bezugsweg, Art. 20 | Hersteller und ggf. Importeur, CE, erforderliche Unterlagen, verständliche Anleitungen, Supportende, Abhilfeweg prüfen. Bei begründetem Zweifel sperren und eskalieren. |
| Direktimport aus Drittland | Erstes Inverkehrbringen in der EU und Importeurrolle Art. 19 prüfen | Zusätzlich Konformitätsbewertung und technische Unterlagen des Herstellers prüfen, eigene Kontaktdaten und Aufbewahrung sichern. |
| PPC-PC, eigener Client, Eigenmarke oder wesentliche Änderung | Herstellerrolle einschließlich Art. 21/22 bewerten | Zweck, Klasse nach Funktion und Anhängen III/IV, zulässiges Verfahren nach Art. 32, ggf. externe Stelle früh buchen. Risikoakte, Komponenten und SBOM, Anhang I, Tests, Updatekanal, Anhang VII, EU-Erklärung und Kennzeichnung vor Freigabe. |
| Passiver Schreibtisch ohne digitale Elemente | CRA außerhalb des Anwendungsbereichs begründen | Verbraucherprodukt nach [GPSR Art. 19](https://eur-lex.europa.eu/eli/reg/2023/988/oj/deu) prüfen, Hersteller, ggf. EU-Verantwortlichen, Bild, Identifikation und Warnungen anzeigen. Verpackung und Landespflichten separat. |

Art. 14 gilt für betroffene Hersteller seit 11.09.2026 auch für erfasste ältere Produkte; Wolfgang Preier hat die Meldebereitschaft am 17.12.2026 als erledigt bestätigt (O-115). Allgemeine Anwendung ab 11.12.2027, Übergang nach Art. 69 je Inverkehrbringen und wesentlicher Änderung prüfen. Einkauf, Lagerzugang und Verkaufsdatum sind getrennte Ereignisse. Eine Produktfamilie allein belegt den Zeitpunkt des Inverkehrbringens einer Einheit nicht.

Für Hersteller die erwartete Nutzung und Abhängigkeiten begründen. Grundsätzlich mindestens fünf Jahre Unterstützung, bei kürzer erwarteter Nutzung deren Dauer, bei langlebigen Produkten längeren Bedarf prüfen. Sicherheitsupdates ab Veröffentlichung mindestens zehn Jahre oder für den verbleibenden längeren Unterstützungszeitraum verfügbar halten. Jährlich ein altes Update abrufen, Integrität und Anleitung prüfen. Lieferantenende vor PPC-Zusage löst Ersatz-, Wartungs- oder Sperrentscheidung aus. Updatepflichten aus dem Kaufvertrag gesondert führen.

### P-01 · Freitagabend ohne Shopzugriff

1. Im Übungssystem Freitag 17:00 UTC als Kenntniszeit erfassen, Quelle und Entscheidung festhalten. Lieferantenmeldung, Kundenhinweis und manuellen Eingang zusätzlich zum Tageslauf zulassen. Ein Scan darf die Uhr nie zurücksetzen.
2. Aktiv ausgenutzte Schwachstelle und schwerwiegenden Sicherheitsvorfall unabhängig bewerten. Beide können zutreffen. Produktsicherheitsunfall und Datenschutzfall separat prüfen. Für Händler/Importeur unverzügliche Weitergabe und eigene Pflichten verfolgen.
3. Je einschlägigem Art.-14-Fall unverzüglich handeln, Frühwarnung spätestens Samstag 17:00, Meldung Montag 17:00 UTC über die zentrale Plattform an zuständiges CSIRT und ENISA. Bei bereits erfolgter vollständiger Übermittlung Doppelmeldungen vermeiden. Empfangskennung und Zeitpunkt sichern.
4. Schwachstelle endet mit Abschlussbericht spätestens 14 Tage ab verfügbarer Korrektur oder Abhilfemaßnahme. Vorfall endet spätestens einen Kalendermonat nach der Vorfallmeldung. Beispiel Meldung am 18.01., Abschluss bis 18.02. Uhrzeiten, Monatsende und Sommerzeit testen.
5. Betroffene Nutzer nach Art. 14 Abs. 8 ohne unangemessene Verzögerung verständigen, sichere Handlung und Update anbieten. Zustellfehler, Ersatzkanal, Seriennummern und Abschluss nachvollziehen.
6. Übung ohne echte Meldung. Adminzugriff und CRADiPa aus, Vertretung erhält externen Alarm, öffnet geschützte Offline-Unterlagen, dokumentiert Probequittung und trägt nach Wiederanlauf genau einmal nach. Bei Plattformausfall offiziellen Ersatzweg klären und Versuche dokumentieren. Keine automatische Fristverlängerung annehmen.

## Ein Geschäftsfall über alle Systeme

Vorschlag für AP-5 und AP-6. Pro Auftragsposition unveränderliche Revision aus Artikel, Variante, Bezugsweg, Land, Kundentyp, Steuerregel, Preis, Lieferfenster und freigegebenem Nachweis speichern. Personenbezug separat löschbar halten. CRADiPa besitzt die Akte, PPCShop hält Referenz, Prüfzeit, Gültigkeit und Entscheidung. Bei Veröffentlichung, Kauf, Kommissionierung und Übergabe erneut prüfen. Neue Sperre überstimmt jeden Cache und entfernt betroffene Angebote aus Suche und Exporten. Unbekannter Pflichtstatus stoppt die betroffene Position, andere Artikel bleiben verfügbar. Bei bereits bezahlter Ware Aufgabe mit Frist, Nachricht und Rückabwicklung eröffnen.

Vier getrennte Zustände führen. Auftrag kann angenommen, Zahlung unklar, Lieferung reserviert und Nachweis gesperrt sein. Die Oberfläche zeigt Ursache, nächsten Schritt und Termin. Ein einziger Status „in Bearbeitung“ verdeckt diese Kombination. Jede externe Aktion erhält dauerhafte Geschäfts-ID, Revisionsnummer und Nutzdatenhash. Gleiche ID mit anderem Inhalt zur Klärung stoppen. Änderung, Journal und Ausgangsauftrag gemeinsam buchen. Nach Zeitüberschreitung zuerst beim Partner abgleichen. Empfangs-ID einmalig übernehmen. Keine blinde Wiederholung.

**P-02 Beschaffung.** Lieferant liefert Datei mit 10 Stück, doppelte Datei, dann Korrektur auf 0 und verspätet wieder den alten Stand. Reihenfolge pro Quelle prüfen. In der Lieferantenansicht nur eigene Zeilen mit Fehlergrund und Korrekturmöglichkeit zeigen. Auftrag mit bestätigter Lieferzeit bleibt sichtbar, Ersatz mit anderer Revision erfordert neuen Kompatibilitäts- und Preisvergleich. Abbruch gibt Reservierung frei. Wareneingang gegen Bestellung, Seriennummer und Beleg abgleichen. Rückrufprobe findet Lager, Rückläufer, bereits ausgelieferte und noch offene Stücke.

**P-03 Geld.** Testkorb 100 € + 50 €, proportionaler Rabatt 15 €, Standardversand 6 €, Zahlung 141 €. Erste Position zurück, Versand bleibt im Beispiel bestehen. Soll 90 € Erstattung, 51 € verbleiben. Bei vollständigem Rücktritt unter den Testannahmen weitere 51 €. Doppelte Nachricht und paralleler Chargeback erzeugen keine zweite Auszahlung. Nach Klärung Zahlungsanbieter, Gutschrift, Journal, Bank und BMD centgenau vergleichen. Getrennte Variante mit Expressaufschlag. Maßgeblich sind [§ 14 FAGG](https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40245433/NOR40245433.html) und [§ 13a FAGG](https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40279256/NOR40279256.html). Pro Zielland Umsetzung, Sprache und Fristen separat prüfen.

**P-04 Länderfreigabe.** AT als freigegebene Testzone, DE zunächst gesperrt. Lieferadresse in der Kasse ändern. Neu berechnen und konkret anzeigen, ob Steuer, Versand, Warnsprache, Verpackung, Elektro-/Batteriepflicht, Service oder Rücknahme fehlen. Erst nach V-05, V-07, V-09, V-24 und Testbeleg freischalten. Bei Änderung der Lieferadresse nach Zahlung neu entscheiden, Mehrbetrag nie still einziehen.
