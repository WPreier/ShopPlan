# 56 Konsistenzprüfung und offene Entscheidungen vor dem Direktkundenstart

Co-Autor: OpenAI Codex · 16.12.2026 · ShopPlan 1.0.37 und PPCShop 0.8.5

## Empfehlung für die nächste Freigabe

Zuerst O-12 mit einem begrenzten Vergleich entscheiden, parallel O-40 und die externen Partnerzugänge klären. Der erste Direktkunde braucht eine funktionierende Einladung, Rechnung, Versandbestätigung, Lieferung und Korrektur. Ein erzeugtes PDF oder ein bestandener Komponententest allein reicht dafür nicht.

Grundlage war die vollständige Prüfung von Claude zu b33abf8 und 19438d7. Abgleich gegen ShopPlan 8f45a6a und PPCShop 19438d7 einschließlich der Korrekturen aus [55](55-technik-phase-1.md). [17](17-umsetzungsplan.md) beschreibt die Abhängigkeiten, [18](18-offene-punkte.md) ist das Entscheidungsregister. Aktive Vertriebsregeln stehen in [53](53-vertriebsphasen.md). Historische Reviews, Buchtexte, Diagramme und Förderunterlagen dienen als Kontext und erteilen keine neueren Freigaben.

## Hohe Priorität

| Befund | Korrektur und noch erforderlicher Nachweis |
|---|---|
| H-1 · Hash-Vertrag | Kapitel 06/40/54/55 behalten v1. Cent als Text für neue Nutzdaten. Der Belegschreiber verwendet vier Zahlenfelder. HSH-01 muss alte und neue Schemafassungen prüfen. Keine Neuerzeugung alter Hashes. |
| H-2 · Technik | ADR-36 in Kapitel 02 ist offen. Vor AP-5 und AP-6 soll Wolfgang entscheiden, ob der synchrone Kern mit begrenztem Pool ausreicht oder der Webpfad asynchron wird. Migrationen vorläufig über ppc-db, keine zwei konkurrierenden Läufe. |
| H-3 · Datenbank | AP-10 liefert den Vergleich, AP-8 setzt bestätigte Zeitgrenzen um. O-109 bleibt offen. Der globale Lock allein beweist weder einen Deadlock noch die Notwendigkeit eines zweiten Journals. |
| H-4 · Vollständigkeit | AP-11 bis AP-14 aus Kapitel 55, AP-15 bis AP-18 aus Kapitel 17. H1 und H2 vor AP-18 und vor Stufe 1a. A-ADM-07 und R-35 in AP-12. Älteres Datum 18.06.2027 ist kein Freigabeversprechen. |
| H-5 · Mail | [Vertrag IF-11](https://github.com/WPreier/PPCShop/blob/main/docs/schnittstellen/m-con.md) und RAU-11 ergänzen AP-12. Noch offen sind reale Konfiguration, Empfänger-Rückläuferkanal und Endprobe. Mailpit ist SMTP-Ziel hinter M-Con. |
| H-6 · Übernahme | AP-14 und ALT-01 bis ALT-03 berücksichtigen Kundennummern, offene Posten und Vertragsstände. Quelle, Exportformat, Datenstand und Nummernkreise bleiben unter O-40 offen. |

### Vergleich für ADR-36

Gleicher Datenbestand und gleiche Hardware für beide Varianten. 200 gleichzeitige Besucher und 20 parallele Bestellungen aus dem Lastprofil in tests/README.md. Zusätzlich einen Feedimport, einen belegten Journal-Lock und Ausfall von D2 getrennt zuschalten. Für jede Variante Durchsatz, p95/p99, Wartezeiten, Speicher, Zahl belegter Threads und DB-Verbindungen, Fehler und Wiederanlaufzeiten protokollieren. Vollständigkeit anhand des Fachzustands und der Journal-IDs prüfen. Bei Doppelauftrag, verschwundener bestätigter Buchung oder unbegrenzter Wartezeit keine Freigabe. Vor dem Vergleich Latenzbudget und maximal zulässige DB-Verbindungen an die verfügbare Infrastruktur anpassen. Keine fiktiven Messergebnisse.

## Mittlere Priorität

| Befund | Stand nach Abgleich |
|---|---|
| M-1 | O-98 bleibt maßgeblich. Warenkorb endet mit Sitzung. Ein siebentägiger Link ruft einen Entwurf auf. Ein dauerhaft gespeicherter Korb wäre eine eigene Änderung. KORB-01. |
| M-2 | IF-02 und RAU-02 entfallen. IF-25/26 und IF-29/30 haben eigene Rauchtests. IF-29 muss SD-04 bis SD-09 getrennt ausweisen. Die vorhandene CRADiPa-CI für SD-04 bis 07 belegt nicht automatisch SD-08/09. |
| M-3 | SIC-03/04/05/07/08/10/12 ergänzt. Achtung bei SIC-03: In PPCShop enthält VORGANG_AKTIONEN aktuell nur vier Admin-Zugangsvorgänge. Der fachliche Auszahlungskontowechsel folgt in AP-6. Die 15-Minuten-Freigabe ersetzt keinen vollständigen Test von SIC-10. |
| M-4 | Skript erkennt Testverweise, explizite Rust-Inline-Marker und benannte CI-Prüfskripte. JSON läuft über exitCode vollständig aus. GitHub meldet WPreier/ShopTest. Lokalen Pfad mit tatsächlicher Großschreibung übergeben. Keine Ableitung der Erfolgsquote aus Kommentaren. |
| M-5 | AUS-08 prüft HTTP 503 ohne dauerhaft gesicherten Eingang, Deduplizierung und nachträglichen Abgleich. Bei abgelaufenem Wiederholungsfenster darf keine Bestellung still offen bleiben. |
| M-6 | O-110 mit Bank klären. Bis zur Freigabe keine Firmenlastschrift aktivieren. CORE für private Kunden aus Phase 3 ist davon unabhängig. |
| M-7 | O-111 vor AP-9. Vorschlag bei stündlichem Feed ab sechs Stunden warnen, ab 24 Stunden den betroffenen externen Bestand sperren. Eigener bestätigter Bestand bleibt verfügbar. Für längere Intervalle, Wochenenden und Wiederfreigabe nach gültigem Abruf Lieferantenregel vereinbaren. Keine Festlegung durch die KI. |
| M-8 | O-27 neu geöffnet, V-09/V-28 und H-01 vor erstem betroffenen Angebot. Die [Ausnahme für Kleinstunternehmen](https://sozialministeriumservice.gv.at/Marktueberwachung_digitale_Barrierefreiheit/Informationen_fuer_Unternehmen/Ausnahme_Kleinstunternehmen/Ausnahmen-fuer-Kleinstunternehmen.de.html) für Dienste ersetzt keine Prüfung von [Produkten im Anwendungsbereich des BaFG](https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40254362/NOR40254362.pdf). |
| M-9 | O-43 sofort für bereits vertriebene Varianten beginnen, erste dokumentierte Einstufung bis 31.12.2026 vorgeschlagen. O-115 betrifft Handablauf und Vertretung. [Art. 14 und 69 CRA](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/deu) und [Meldebeginn 11.09.2026](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting) sind von der späteren technischen Automatisierung unabhängig. Eine interne Risikoentscheidung verschiebt keine gesetzliche Frist. |
| M-10 | O-112 trennt Zusatzreview, Clientgenerierung, Kurztest und X-12 bis X-15 von bereits beschlossenen Anforderungen. Mumo bleibt ausgeschlossen. Keine Freigabe dieser Vorschläge allein durch Aufnahme in den Plan. |
| M-11 | Weiterhin Stufe 4 bei Erstattungen über 1.000 €. Stufe 3 für die Originalquelle ist nur ein Vorschlag. O-113 vor AP-6 klären. Zahlungsgrenze der Privatkasse und Freigabe einer Erstattung sind zwei verschiedene Prüfungen. |

## Weitere Befunde

| Befund | Ergebnis |
|---|---|
| N-1 | PPCShop 0.8.5 trägt den Dokumentationsstand c37ebfa nach. Historische Commits bleiben unverändert. [Drive-Sicherung 1.0.35](https://drive.google.com/drive/folders/1etGAW_WnIVTdWpjYlIMIRZkf-OhOu8aM) mit sechs Bundle-Teilen und PPCShop-Bundle war bereits vorhanden. |
| N-2 | ADR-33, Kapitel 32 und IF-02 an O-108 angepasst. Keine aktive mPAY24-Integration. |
| N-3 | sedat 0.3.1 ist der geprüfte Referenzstand, keine Aussage über die installierte Version. Alte Versionshinweise sind Entstehungsdaten. |
| N-4 | Adressen in Kapitel 16. Medien-Metrikport und Partner-Endpunkte sind vor Inbetriebnahme zu konfigurieren. |
| N-5 | O-114 offen. Bisherige Anmeldung mit Passkey oder Passwort und TOTP bleibt, solange kein engerer Zugang beschlossen ist. |
| N-6 | O-46 laut historischem CHANGELOG bewusst entfernt. Jetzt als entfallen reserviert. |

**Zusätzlich gefunden:** RF-30 hatte bei endgültig geschlossenem Ticket ein unmögliches Wiederöffnen erwartet. Kapitel 11, 48 und Testkatalog unterscheiden jetzt Vormerkung und endgültigen Abschluss. Die Bedeutung von hinfaellig in der Rückmeldung muss KMBHelp bestätigen. Kapitel 05 verwendet für den Übergabecode dieselben zehn Minuten wie ETI-07. Kapitel 07 vermeidet eine starre 20-Prozent-Rückrechnung. Kapitel 22 und 39 unterscheiden lokale Kundenanfragen und technische KI-Daten. Kapitel 37 hat vier Gerätezustände und ein getrenntes Manifest. Kapitel 44 und 54 trennen Router und Firewall nach CRA-Kernfunktion. Die zehn Rückwärtsskripte 0001–0010 enthalten Abbruchbedingungen. Diese statische Feststellung ersetzt keinen Rückfalltest.

## Unbeantwortete Punkte nach Zuständigkeit

| Bis wann | Zuständig und erforderlicher Nachweis |
|---|---|
| Vor Stufe 0 | Steuerberatung O-01/O-25 Testimport und Rückmeldung. Wolfgang O-09/V-08 wirksame D4-Lösung nach Kapitel 40 mit Abnahme der Zwischenlösung oder Anbieter. V-39 realer Zeitstempel. TLS für Admin und Signierdienst, D2-Wechsel und D3-Wiederaufbau nachweisen. |
| Vor betroffener Funktion in Phase 1 | O-24 Ticketvertrag, V-10 Lieferantenzugänge, O-40 Datenquelle und Nummernkreise, O-27/V-28 Verbraucherprodukte, O-18 Speicher unter Reload, O-35 Löschverfahren, V-14 Peppol. O-43 und O-115 wegen Altprodukten unabhängig vom Shopstart. |
| Steuerberatung | O-05 Papieroriginale, O-39 OSS, O-40, O-67 Gutscheine, O-75 Zahlungswege und Registrierkassenprüfung. |
| WKO und Rechtsprüfung | O-03/04 Verpackung, O-06/76 Entsorgung, O-08 Werkverkehr, O-23/74 Elektrogeräte und Auslandsbezug, O-43 CRA. Keine pauschale Länderfreigabe. |
| Vor Erweiterung | O-14/110 Bank, O-15/56 Paketdienst, O-90 Pfand, O-107 tatsächlich freigeschaltete Klarna-Varianten und PayPal, O-54/V-30 vor Standortbetrieb. |
| Spätere Optionen | O-31 signierte Firmenbestellung, O-33 Marktpreisquellen, O-65/66 lokale KI und Vergleiche, O-69 WhatsApp, O-70/71 Servicepreis und Siegel. |

## Prüfumfang und Grenzen

Maschineller Abgleich der versionierten Markdown-Dokumente, DOT-Quellen, TXT- und TSV-Dateien in beiden Repositories. Referenzen auf Dateien werden lokal auf Existenz geprüft. Fachlich vertieft wurden die betroffenen Kapitel, Verträge, Tests, Migrationen und Codepfade. Bildinhalte, externe Webseiten, historische Pakete und Fördertexte wurden nicht einzeln fachlich neu abgenommen. Die Datei plan/arbeitspakete.md lag in den beiden geprüften Hauptzweigen nicht vor. Kapitel 17, 55 und 56 bilden deshalb den überprüfbaren Bezug.

Wiederholbar mit `node tests/konsistenz.mjs ../PPCShop` aus ShopPlan. Der Test prüft unter anderem die Referenz aller SQL-Ereignistypen in Kapitel 06, IF/RAU-Zuordnung, SIC-Referenzen und Nummernlücken im O-Register. `node tests/abdeckung.test.mjs` prüft den Index. Der Durchlauf gegen PPCShop und ShopTest 4688632 fand 22 von 499 IDs in Testquellen, darunter 19 von 429 A-Fällen. Diese Zahlen sind keine Aussage zur Anzahl bestandener Tests. Keine produktiven Meldungen, Zahlungen, Kundenimporte oder Partnerabnahmen durchgeführt.
