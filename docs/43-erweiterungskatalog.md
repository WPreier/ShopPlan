# 43 Erweiterungskatalog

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

**Empfohlene Reihenfolge:** X-08 (schützt vor Fehlern in den eigenen Regeln), X-02, X-01, X-04, danach nach Nachfrage.
