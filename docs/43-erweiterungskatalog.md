# 43 Erweiterungskatalog

X-12 bis X-15 sind Vorschläge aus Kapitel 54. Reihenfolge und Ausführung stehen unter O-112.

Neu in 1.0.5 (Prüfung RV-061 bis RV-068). Ideen, die **nicht** zum Start gehören. Jede Idee kommt erst in den Umsetzungsplan, wenn Wolfgang sie freigibt und die Startstufe 5 abgenommen ist. Bestehende Servicedienste (Anlagenverzeichnis, Zero-Touch-Nachbestellung, KI-Konfigurator) bleiben in Kap. 37.

| Nr. | Idee | Nutzen | Baut auf | Aufwand (grob) |
|---|---|---|---|---|
| X-01 | **Digitaler Produkt- und Sicherheitsausweis** je verkauftem Gerät: Seriennummer, Anschaffung, Hersteller, Garantie, Update-Zeitraum, Zubehör, Dokumentation, Servicehistorie; maschinenlesbar (JSON, signiert), abrufbar über das Geräte-Etikett mit Berechtigung | Kunde und Techniker haben alles an einer Stelle; Basis für CRA-Informationen | Geräteakte, Etikett-Referenz (Kap. 41) | 1–2 Wochen |
| X-02 | **Rückruf-Assistent**: betroffene Modelle, Chargen, Seriennummern mit verkauften Geräten abgleichen und Kunden gezielt verständigen | Produktsicherheit (GPSR), schnelle Reaktion | Journal (Charge, Seriennummer, Lieferant) | 1 Woche |
| X-03 | **IT-Investitionsplanung** für Firmenkunden: voraussichtlicher Ersatzbedarf für 12, 24, 36 Monate aus dem Anlagenverzeichnis | Kunde plant Budget; PPC sieht künftige Nachfrage | Anlagenverzeichnis | 1 Woche |
| X-04 | **Zustelltage nach Region**: günstigere oder kostenlose Sammelzustellung am nächsten regulären Zustelltag der Region | weniger Fahrten, bessere Wirtschaftlichkeit (Kap. 42) | Zustellstaffel, Routenplanung | 1 Woche |
| X-05 | **Virtuelles Kundenlager**: vereinbarter Mindestbestand (Toner, Ersatzteile, Standardgeräte) für Vertragskunden; Nachbestellung erst als Vorschlag, später nach Rahmenvertrag | Bindung der Vertragskunden | Lager, Zero-Touch | 2 Wochen |
| X-06 | **Verifizierbare Kundenakte zum Mitnehmen**: ganze Geräte- und Belegakte als signiertes Exportpaket | Unabhängigkeit des Kunden von PPC | Prüfpaket (Kap. 40) | im Start enthalten (Kap. 39 Regel 5); Ausbau 0,5 Wochen |
| X-07 | **Konfigurationspass** für Server und Arbeitsplätze: tatsächlich gelieferte Hardware, Firmware, Betriebssystem, vereinbarte Konfiguration, versioniert | verlässliche Wartung und Erweiterung | Geräteakte, Einrichtung vor Ort | 1–2 Wochen |
| X-08 | **Geschäftssimulator**: neue Preis-, Rabatt-, Zustell- und Beschaffungsregeln gegen anonymisierte historische Vorgänge rechnen; vor Freigabe zeigt er betroffene Kunden, Umsätze, Deckungsbeiträge | verhindert unerwartete Verluste durch Regeländerungen | Journal, anonymisierte Daten (Kap. 39 Regel 8), Kalkulationsebenen (Kap. 42) | 2 Wochen |
| X-09 | **Hochrisiko-KI im Sortiment** (neu 1.0.11): Händler- bzw. Einführerpflichten nach Art 23, 24 KI-VO (CE nach KI-VO, Konformitätserklärung, Gebrauchsanweisung und Registrierung prüfen, Lagerung, Meldung an Anbieter und Behörde) | Sortiment mit Zutritts-, Personal- oder Bonitätssoftware | Herstellerakte, KI-Akte ([44](44-herstellerpflichten-konformitaet.md) Abschnitt 8), H-11 | 1 Woche |
| X-10 | **OCI-Punchout und cXML** (SV-07, „später“, Vorgabe 8.12.2026): Firmenkunden bestellen aus ihrem eigenen Einkaufssystem (SAP, Coupa u. a.); Shop als Punchout-Katalog, Warenkorb zurück ins Einkaufssystem, Bestellung per cXML oder OCI | große Firmenkunden mit Einkaufssystem | Firmenkonto, Freigaben, API (O-31) | 2–3 Wochen je Standard, Anbindung je Kunde 1–3 Tage |
| X-11 | **Ideen aus internationalen Vorbildern und Chat-Beratung** (Codex, 1.0.31): QR zu Aufgaben, Antwortvorschläge, Vergleichsdialog, Beratungsraum, B2B-Freigabeketten, Retourenansicht, Chat-Pilot P-05; **frühestens nach Phase 3** (Vorgabe 16.12.2026), Abschnitt unten |
| X-12 | **Agentic Commerce (Stripe ACP + `ppc-mcp`)** (1.0.35, [54](54-tiefenpruefung-benchmark-ki-plan.md)): Offene Brücke zwischen `ppc-mcp` und dem Agentic Commerce Protocol (ACP, Apache-2.0) mit Stripe Shared Payment Tokens für externe KI-Einkaufsagenten ohne Preis-/Compliance-Kontrollverlust | Zukunftssicherheit für KI-gestützten Einkauf ab 2027+ | `ppc-mcp`, `pay-stripe` (O-108) | 1–2 Wochen |
| X-13 | **ESD-Software-Lizenzen & Hersteller-CarePacks** (1.0.35, [54](54-tiefenpruefung-benchmark-ki-plan.md)): Digitaler Lizenzschlüssel-Pool mit sicherer Key-Anzeige, §-18-FAGG-Abrufprotokoll, Ablauf-Erinnerung sowie Zuordnung von Hersteller-Garantieerweiterungen (3J/5J NBD, Keep Your Drive) zur Seriennummer | Hohe Marge ohne Logistikaufwand; schließt Lücke im IT-Sortiment | Geräteakte ([20](20-kundenkonto.md)), Katalog | 1–2 Wochen |
| X-14 | **„Passt zu meinen Geräten“-Badge & parametrische IT-Filter** (1.0.35, [54](54-tiefenpruefung-benchmark-ki-plan.md)): Kategoriespezifische Facettenfilter (RAM, CPU, Anschlüsse, Lagerstand) aus `jsonb`-Merkmalen und automatischer Abgleich von Zubehör/Toner/Docks mit der eigenen Geräteakte | Starkes IT-Alleinstellungsmerkmal nach Vorbild Digitec/Thomann | `ppc-kompat` ([07](07-import-preis.md)), Geräteakte ([20](20-kundenkonto.md)) | 1–2 Wochen |
| X-15 | **B2B-Vorabaustausch & Leihgeräte bei RMA** (1.0.35, [54](54-tiefenpruefung-benchmark-ki-plan.md)): Sofortiger Versand eines Ersatz- oder Leihgeräts bei B2B-Defekt mit automatischer Seriennummern-Nachführung in Geräteakte und Anlagenverzeichnis | Minimiert Ausfallzeit bei Geschäftskunden; stärkt Servicebindung | Lager, RMA ([10](10-rueckgaben-guthaben.md)), Geräteakte | 1 Woche |

## X-11 Ideen aus internationalen Vorbildern und Chat-Beratung (nach dem Privatshop)

> Von OpenAI Codex in ShopPlan 1.0.31 als Kap. 52 vorgeschlagen; **Vorgabe Wolfgang Preier 16.12.2026: auf die Ideenliste, frühestens nach Phase 3** (öffentlicher Privatshop, [53](53-vertriebsphasen.md)). Nicht eingeplant, kein Arbeitspaket.

### Sechs Vorbilder und die Grenzen der Übertragung

Auswahl international etablierter Shops und Plattformen nach passendem Ablauf. Keine Rangliste oder Aussage über Marktanteile. Quellen belegen die jeweilige Funktion. Die Ableitungen für PPC sind eigene Vorschläge.

| Vorbild | Beobachtung | PPC-Probe und Entscheidung |
|---|---|---|
| China · [Tencent Weixin](https://www.tencent.com/products/weixin-mini-programs/) | Kleine Anwendungen über Suche und QR erreichbar | Auf Angebot und Lieferschein QR zu einer konkreten Aufgabe. Auf dem Handy ohne App öffnen. Ein Foto des Codes allein darf keine Bestellung offenlegen. |
| Nordamerika · [Shopify Inbox](https://changelog.shopify.com/posts/suggested-replies-are-live-for-eligible-merchants-in-inbox-powered-by-shopify-magic) | Antwortvorschläge im Händlerdialog | Lokaler Entwurf mit Quellen und Stand, Mensch korrigiert und sendet. Messen, wie oft Preis, Termin oder Produktaussage korrigiert werden müssen. |
| USA · [Amazon Rufus](https://www.aboutamazon.com/news/retail/amazon-rufus-ai-assistant-personalized-shopping-features) | Dialogorientierte Kaufberatung | „Zwei 4K-Monitore an diesem Notebook?“ als Vergleich von Ports, Auflösung und Dock darstellen. Fehlende Daten sichtbar lassen. Kein Versprechen aus Modellwissen. |
| Deutschland · [Shopware Digital Sales Rooms](https://docs.shopware.com/en/shopware-6/extensions/digital-sales-rooms/) | Geführte Präsentation mit Termin | Für größere PC-Projekte Beratungstermin mit gemeinsamer Stückliste und markierten Änderungen. Zum Start asynchron, damit ein Mitarbeiter mehrere Anfragen bedienen kann. |
| International · [Adobe Commerce B2B](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/purchase-orders/account-dashboard-approval-rules) | Genehmigung je Firmenstruktur und Regel | Firmenkäufer beantragt, Berechtigter sieht Differenz und genehmigt. Geänderte SKU, Menge, Adresse oder Summe erfordert erneute Prüfung. Keine Selbstfreigabe bei vorgeschriebener Trennung. |
| Lateinamerika · [Mercado Libre](https://developers.mercadolibre.com.ar/es_ar/pagos/gestionar-devoluciones) | Retourendaten mit eigener Sendungsverfolgung | Rückweg, Prüfung und Geldfluss mit jeweils eigenem Zeitpunkt im Konto. Kunde sieht auch nach Paketankunft, wer noch handeln muss. |

### P-05 · Chat als Zugang zum bestehenden Vorgang

**Frühestens nach Phase 3.** Neben dem Vergleich „Frage zu diesen Artikeln“ anbieten. Gast wählt, welche Artikel und technische Angaben er teilt. Kein automatischer Zugriff auf Verlauf oder Bestellungen. Vor dem Senden Vorschau und Antwortzeit anzeigen. Außerhalb der Bürozeit ehrliche asynchrone Anfrage mit Empfangsnummer. AP-4 übergibt eine pseudonyme Referenz an den Ticketdienst aus [11](11-support-nachverfolgung.md). Bleibt dessen Quittung aus, bleibt die Anfrage in der lokalen Warteschlange und der Kunde sieht den Eingang. Ein erneuter Versuch erzeugt kein zweites Ticket.

**Berater.** Arbeitsliste nach Frist und Risiko, mit Zuständigem, letzter Nachricht, offener Frage und nächstem Termin. Bei Übernahme automatische Antworten für diesen Fall pausieren. Antwort enthält vergleichbare Karten mit Bruttopreis, Lieferfenster, Supportende, Kompatibilitätsgrund und Quelle. Revision vor Übernahme in die Kasse neu prüfen. Änderungen einzeln erklären und bestätigen lassen. Bestellung, Zahlung, Storno und Rücktritt bleiben direkt erreichbar. Die Rücktrittserklärung im Gespräch sofort zur Bearbeitung markieren und ursprünglichen Eingang sichern.

**Grenzen.** Kontodaten erst nach Anmeldung und Prüfung der Zugehörigkeit bei jedem Abruf. Teilungslink kurzlebig, widerrufbar und auf freigegebene Artikeldaten begrenzt. Keine personenbezogenen Daten im QR. Kein Kartendatum, Passkey, Einmalcode oder Passwort im Chat anfordern. Anhänge im Pilot aus. Geschäftlich erforderliche Erklärungen getrennt sichern. Gespräch nach Zweck und Löschklasse aus Kap. 39 behandeln, Löschlauf auch im Ticketdienst und Suchindex testen. Keine Trainingsnutzung als Standard. Externe Messenger erst nach eigener Datenschutz- und Vertragsprüfung.

**Lokale KI ab Stufe 4.** Zuerst 50 anonymisierte Beratungsfälle im Hintergrund prüfen, darunter zehn unlösbare, zehn mit widersprüchlichen Daten und fünf ohne Berechtigung. Ergänzt die 200 Such- und 50 Mailfälle aus [34](34-ki-lokal.md). Vor erster Interaktion klar als KI kennzeichnen und Wechsel zu einem Menschen anbieten ([Art. 50 KI-VO](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)). Nur lesende Werkzeuge mit eng begrenztem Kontext. Kern liefert Werte, Modell formuliert. Ohne passende Quelle Rückfrage. Bei Ausfall Formular, Filter und Ticket weiterhin nutzbar.

**Entscheidung nach vier Wochen Pilot.** Mit vorherigen vier Wochen vergleichen, Fallzahlen ausweisen. Ziel mindestens 20 % weniger aktive Bearbeitungszeit pro gelöstem Fall, keine höhere Wiederöffnungsquote binnen sieben Tagen, keine fremden Daten, unbestätigten Aktionen oder erfundenen Preis-/Kompatibilitätszusagen. Bei weniger als 30 vergleichbaren Fällen verlängern. Bei einem kritischen Fehler Bot abschalten, Gespräch an Menschen übergeben und betroffene Fälle prüfen.

**Empfohlene Reihenfolge:** X-08 (schützt vor Fehlern in den eigenen Regeln), X-14 (hoher IT-Nutzen auf vorhandenen Daten), X-02, X-01, X-04 (vorziehbar für Kleinpakete/Zero-Touch), danach nach Nachfrage.

Co-Autor: Google Antigravity (Gemini)

Co-Autor: OpenAI Codex
