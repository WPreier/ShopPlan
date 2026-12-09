# FFG Basisprogramm Kleinprojekt: Projektbeschreibung (Entwurf)

**Projekttitel:** Rückfallsichere Geschäftsabläufe für den B2B-Onlinehandel von Kleinstunternehmen (Arbeitstitel „PPCShop-Abläufe“)
**Antragsteller:** Einzelunternehmen Ing. Wolfgang Preier, Penguin Power Communication, oder die GmbH, je nach Ergebnis des FFG-Erstgesprächs (O-96: frei wählbar)
**Laufzeit:** 12 Monate, Beginn «Monat 2027»
**Stand:** Plan 1.0.16, 9. Dezember 2026. Gliederung nach der FFG-Vorlage „Projektbeschreibung Basisprogramm“ [T-45]; Programmregeln [T-44]. Platzhalter in «…» ergänzt Wolfgang ([Checkliste](../checkliste-einreichung.md)).

Technischer Hintergrund und Zusammenhänge: [Technische Gesamtbeschreibung](../technische-gesamtbeschreibung.md). Fachliche Grundlage: [Kap. 47 Abläufe und Rückfälle](../../docs/47-ablaeufe-rueckfaelle.md) und die Neuheiten [N-01](../../neuheiten/N-01-gebundene-kasse.md), [N-03](../../neuheiten/N-03-uebergabe-qr-passkey.md), [N-04](../../neuheiten/N-04-b2b-freigaben.md), [N-07](../../neuheiten/N-07-rueckfall-vertrag.md), optional [N-08](../../neuheiten/N-08-lokale-ki-gepruefte-werkzeuge.md).

---

## 1. Firmenbeschreibung

Penguin Power Communication (PPC) ist ein IT-Unternehmen in 7441 Pilgersdorf (Burgenland) mit den Gewerben Handel und Handelsagentur sowie IT-Dienstleistungen. PPC verkauft und baut IT-Geräte (Server, Netzwerk), betreibt Dienste für Geschäftskunden und bietet Wartung und Abos an. Rund 90 % der Kunden sind Firmen. PPC beschäftigt «Anzahl» Mitarbeiter; Inhaber Ing. Wolfgang Preier entwickelt die Software selbst.

Eigene Vorleistungen, die das Projekt nutzt (selbst finanziert, nicht Teil der Förderung): der Eingangsdienst **sedat** (Rust, TLS 1.3 mit hybridem Post-Quanten-Schlüsselaustausch, 220 automatische Tests), der statische Server **seda**, das Kontaktformular **tannbru**, die Mail-Warteschlange **M-Con**, sowie ein öffentlicher, unabhängig geprüfter Plan mit 47 Kapiteln (Repository ShopPlan).

«Umsatz, Mitarbeiter, Gründungsjahr, KMU-Status nach EU-Definition (Kleinstunternehmen)»

## 2. Projektbeschreibung

### 2.1 Ziele

Hauptziel: Ein Kleinstunternehmen soll im Onlinehandel mit Firmenkunden **jeden Geschäftsablauf so sicher abwickeln wie ein Großbetrieb**, ohne eigene IT-Abteilung. Konkret:

| Ziel | Messgröße am Projektende |
|---|---|
| Z1 Keine Bestellung zu einem Preis oder einer Bedingung, die der Kunde nicht gesehen hat | 0 Abweichungen in 21 Rückfall-Szenarien (RF-01 bis RF-21) und im Pilotbetrieb |
| Z2 Firmenkunden bestellen mit Budgets und Freigaben ohne Medienbruch | Freigabe in höchstens 2 Werktagen (O-91), Preis ab dem Bestellbutton festgeschrieben (O-93) |
| Z3 Übergabe der Ware nachweisbar ohne eigene Zusteller-Hardware | jede Zustellung mit kryptografischer Bestätigung (Passkey) im Journal |
| Z4 Jeder der 36 Abläufe endet geplant: Abbruch, Zeitüberschreitung, Fehler oder Abschluss | 100 % der Abläufe mit automatischem Test je Rückfall |
| Z5 Pilotbetrieb bei PPC | 3 Monate Echtbetrieb mit «Anzahl» Firmenkunden |

### 2.2 Stand der Technik

- **Shop-Systeme** (Shopware, WooCommerce, Magento, Shopify) prüfen den Warenkorb beim Bestellen neu und melden Fehler als Liste [T-31], [T-32]. Sie zeigen aber nicht die **Folgen** einer Änderung (z. B. dass ein billigerer Artikel die Bestellung unter die Grenze der kostenlosen Zustellung drückt) und binden die Bestellung nicht an den gesehenen Stand.
- **B2B-Freigaben** gibt es in großen Beschaffungssystemen (SAP Ariba, Coupa) mit OCI/cXML. Für Kleinstunternehmen sind sie zu teuer; Shop-Plugins bieten meist nur „Bestellung wartet auf Freigabe“ ohne Fristen, Preisschutz oder Gleichstellung von Kunden- und Händler-Admin.
- **Zustellnachweise** liefern Paketdienste mit eigener Hardware; ein kleiner Händler mit eigener Zustellung hat nur Papier.
- **Fehlerbehandlung** in Shops beschreibt meist den Erfolgsweg; Zeitüberschreitungen und unklare Antworten von Zahlungs- und Paketpartnern führen zu Doppelbuchungen oder hängenden Bestellungen. Muster wie Idempotenzschlüssel und Sagas sind bekannt [T-16], [T-29], aber nicht als vollständiger Vertrag für alle Abläufe eines Shops umgesetzt.
- Recherche 9.12.2026: keine quelloffene Lösung bekannt, die diese vier Teile verbindet (Einzelheiten in N-01, N-03, N-04, N-07, jeweils §3).

### 2.3 Neuheit und Schutz

| Neuheit | Kern |
|---|---|
| N-01 gebundene Kasse | Bestellung gilt nur für den gesehenen Kassenstand (Version + Prüfsumme); Prüfkette K-01 bis K-20 wird beim Klick neu gerechnet; jede Abweichung samt Folgen wird gezeigt; Kunde entscheidet je Position (annehmen, löschen, in Bestellliste, Menge ändern, Angebot) |
| N-04 zweistufige B2B-Freigabe | Freigaberecht je Account beim Kunden hinterlegt und sichtbar; Kunden-Admin und PPC-Admin dem Entscheider gleichgestellt; Preis ab Bestellbutton festgeschrieben; Fristen 14 Tage Kunde, 2 Werktage PPC; **Sofortannahme** für ausgewählte Kunden auf Rechnung oder SEPA (O-92) |
| N-03 Übergabe mit QR und Passkey | QR-Code enthält nur eine zufällige, widerrufbare Adresse; Zusteller und Empfänger bestätigen mit Passkey; Bestätigung als Signatur im Journal |
| N-07 Rückfall-Vertrag | jeder Ablauf hat vier geplante Ausgänge, zehn Grundregeln, Fristenlauf jede Minute, Abgleichlauf statt blinder Wiederholung, je Rückfall ein Test |

**Schutz:** Die Ergebnisse werden unter Apache-2.0 veröffentlicht. Der Wettbewerbsvorteil von PPC liegt im Betrieb, im Vorsprung und in der Erfahrung, nicht in Patenten. «Falls gewünscht: Marke „PPCShop“ anmelden.»

### 2.4 Nutzen, Umwelt und Gesellschaft

- **Kunden:** keine bösen Überraschungen beim Preis, nachvollziehbare Freigaben, prüfbare Zustellung.
- **PPC:** weniger Handarbeit bei Fehlern, weniger Forderungsausfälle (Annahme erst nach Zahlung oder Freigabe), Grundlage für Wachstum ohne zusätzliches Büropersonal.
- **Andere Kleinstunternehmen:** übertragbare, offene Abläufe.
- **Umwelt:** eigene Touren mit Routenplanung und Elektrofahrzeugen bündeln Lieferungen; Verpackung nach PPWR mit Kartonvorschlag (Eigenleistung, [Kap. 45](../../docs/45-ppwr-verpackung.md)).
- **Barrierefreiheit:** Änderungsdialog der Kasse nach EN 301 549 / WCAG 2.2 AA.

### 2.5 Risiken und Lösungswege

Häufigster Ablehnungsgrund laut FFG ist **unterschätztes Entwicklungsrisiko** [T-45]. Darum hier ausdrücklich:

| Risiko | Wahrscheinlichkeit | Auswirkung | Gegenmaßnahme |
|---|---|---|---|
| R1 Prüfkette mit 20 Regeln wird widersprüchlich (eine Korrektur löst die nächste aus) | mittel | hoch | Regeln als reine Funktionen, Neuberechnung bis Fixpunkt mit Obergrenze 5 Runden, Eigenschaftstests mit Zufallswarenkörben |
| R2 Kunden verstehen den Änderungsdialog nicht | mittel | mittel | Prototyp mit 5 Pilotkunden, Nutzertest vor AP2-Ende, einfache Sprache |
| R3 Passkey-PRF auf Zusteller-Handys nicht überall verfügbar | mittel | mittel | Prüfung früh (Monat 2); Rückfall: Passkey ohne PRF + Gerätebindung |
| R4 Partner (Zahlungsdienst, Bank, Paket) verhalten sich anders als dokumentiert | hoch | hoch | Tests gegen Simulatoren (eigene Vorleistung bzw. NLnet C), danach Abnahme gegen echte Testzugänge |
| R5 Rechtliche Änderungen (Verbraucherrecht, Omnibus) während der Laufzeit | mittel | niedrig | Regeln als Daten, vierteljährlicher Regelungsradar |
| R6 Ein-Personen-Entwicklung, Ausfall des Entwicklers | mittel | hoch | Planwert = Modulwochen × 2; vollständige Spezifikation öffentlich; tägliche lokale Sicherung; «Vertretung nennen» |
| R7 Leistung bei Spitzen | niedrig | mittel | Mengengerüst klein (100 Bestellungen/Tag); Lasttest mit 10-facher Spitze |

## 3. Arbeits- und Zeitplan

### 3.1 Balkenplan (Monate 1 bis 12)

| AP | Titel | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| AP1 | Projektmanagement, Verwertung | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ | ■ |
| AP2 | Rückfall-Vertrag: Fristenlauf, Abgleichlauf, Zustände (N-07) | ■ | ■ | ■ | | | | | | | | | |
| AP3 | Gebundene Kasse und Prüfkette (N-01) | | ■ | ■ | ■ | ■ | | | | | | | |
| AP4 | B2B-Freigaben und Sofortannahme (N-04) | | | | | ■ | ■ | ■ | | | | | |
| AP5 | Übergabe mit QR und Passkey (N-03) | | | | | | | ■ | ■ | ■ | | | |
| AP6 | Integration, Rückfalltests RF-01 bis RF-21, Pilotbetrieb | | | | ■ | | | | | ■ | ■ | ■ | ■ |
| AP7 | optional: lokale KI mit geprüften Werkzeugen (N-08) | | | | | | | | | | ■ | ■ | |

### 3.2 Arbeitspakete im Detail

| AP | Inhalt | Ergebnis (Meilenstein) | Stunden |
|---|---|---|---|
| AP1 | Planung, Zeiterfassung je AP, Abgrenzung zu NLnet, Berichte, Veröffentlichung | Zwischen- und Endbericht | 80 |
| AP2 | Zustandsmodell aller 36 Abläufe, Fristenlauf (jede Minute), Abgleichlauf für unklare Partnerantworten, Reservierungen mit Ablaufzeit, Schreibstopp | M1 (Monat 3): alle Zeitgrenzen aus O-91 automatisch wirksam, RF-07 bis RF-10 grün | 240 |
| AP3 | Kassenstand mit Version und Prüfsumme, Prüfkette K-01 bis K-20, Änderungsdialog mit Folgen, Bestellliste, Bestellen in einer Transaktion, Preisfestschreibung | M2 (Monat 5): RF-01 bis RF-06 und RF-17 grün, Nutzertest mit 5 Kunden | 360 |
| AP4 | Freigaberecht je Account, Budgets, Kunden- und PPC-Freigabe, Fristen und Erinnerungen, Sofortannahme, Gleichstellung der Admins | M3 (Monat 7): RF-09, RF-12, RF-21 grün, Firmenkunden-Pilot | 240 |
| AP5 | QR-Etikett mit zufälliger Adresse, Paketseite, Signierseite für Empfänger, Zustellseite mit Passkey, Journal-Eintrag | M4 (Monat 9): Zustellung in echter Tour | 200 |
| AP6 | Gesamtintegration, Simulator-Tests, Barrierefreiheit, Lasttest, Pilotbetrieb 3 Monate, Fehlerbehebung | M5 (Monat 12): Pilotbericht, Abnahme Z1 bis Z5 | 320 |
| AP7 | optional: KI-Begleittexte für Freigaben und Angebote, Zahlenprüfung des Ergebnisses | M6 (Monat 11): Prüfsatz bestanden | 120 |
| | **Summe** (ohne AP7: 1.440) | | **1.560** |

Die Stundenwerte folgen dem Plan: Modulwochen × 2 ([Kap. 17](../../docs/17-umsetzungsplan.md)).

## 4. Ressourcen

### 4.1 Personal

| Person | Rolle | Anteil | Stunden |
|---|---|---|---|
| Ing. Wolfgang Preier | Projektleitung, Architektur, Entwicklung | «%» | «1.200» |
| «Mitarbeiter» | Tests, Pilotbetrieb, Zustellung | «%» | «360» |

### 4.2 Partner und Dritte

Keine Kooperationspartner im engeren Sinn (Kleinprojekt ohne Kooperation: Förderquote Kleinunternehmen 45 %). «Option: Kooperation mit einer Hochschule, z. B. für den Nutzertest, erhöht die Quote auf bis 60 % [T-44].» Drittleistungen: «Barrierefreiheitsprüfung extern, ca. … €».

### 4.3 Ausstattung

Vorhanden: Proxmox-Cluster an zwei Standorten, Testserver, Entwicklungsrechner, Zustellfahrzeuge. Neu (anteilig): «Testhandys für Zusteller, Hardware-Schlüssel».

### 4.4 Produktion und Folgekosten

Betrieb nach Projektende aus eigenen Mitteln: Server vorhanden, laufende Kosten «… €/Jahr» (Domains, Objektspeicher, Zahlungsdienst-Gebühren).

### 4.5 Finanzierung

| Kostenart | Betrag |
|---|---|
| Personal «nach FFG-Kostenleitfaden: Gehalt bzw. Unternehmerlohn + Gemeinkosten» | «…» |
| Sach- und Materialkosten | «…» |
| Drittkosten | «…» |
| **Gesamtkosten** | «…» |
| beantragte Förderung (45 %, höchstens 90.000 €) | «…» |
| Eigenmittel | «…» |

Hinweis: Bei der FFG zählen **tatsächliche** Personalkosten nach Kostenleitfaden, nicht der Verrechnungssatz von 75 €/h aus O-83. Für ein Einzelunternehmen gelten eigene Regeln für den Unternehmerlohn; **vorab mit der FFG klären (O-96)**.

## 5. Ökonomisches Potenzial

| Thema | Inhalt |
|---|---|
| Markt | B2B-IT-Handel und Dienstleistungen in Österreich und Nachbarländern; Kunden sind vor allem kleine und mittlere Firmen «Marktzahlen ergänzen» |
| Wettbewerb | große Versandhändler mit vollautomatischem Shop, aber ohne Beratung und Eigenbau; lokale IT-Händler mit Beratung, aber ohne B2B-Funktionen |
| Zielgruppe und USP | Firmenkunden, die Beratung **und** einen verlässlichen Onlinekanal wollen: festgeschriebene Preise, Freigaben, prüfbare Zustellung, Rechnung als E-Rechnung |
| Preis | marktübliche Preise mit Mindestaufschlag und Mindest-Deckungsbeitrag 5 % (O-83) |
| Absatz | Obergrenze Planung 100.000 € Umsatz/Jahr, bis 100 Bestellungen/Tag «Ziel je Jahr ergänzen» |
| Marketing | Bestandskunden, Preisportale, Newsletter ([Kap. 21](../../docs/21-marketing.md)) |
| Verwertung der offenen Ergebnisse | Veröffentlichung unter Apache-2.0; Dienstleistung „Einrichtung und Betrieb“ für andere Kleinstunternehmen als mögliches zweites Standbein |

## 6. Unternehmensstrategie und volkswirtschaftliche Aspekte

- **F&E-Strategie:** PPC entwickelt seine Kernsoftware selbst und quelloffen (sedat, seda, ShopPlan). Das Projekt ist der nächste Schritt vom Plan zum Echtbetrieb.
- **Wertschöpfung in Österreich:** Entwicklung, Betrieb und Zustellung im Burgenland; Rechenzentrum in Österreich.
- **Soziale Aspekte:** Zeiterfassung und Standort der Zusteller nur bei geöffneter Seite, mit Information nach ArbVG/AVRAG; keine Verhaltenskontrolle.
- **Gender und Diversität:** «Angaben zu Team und Chancengleichheit»; barrierefreie Oberfläche.
- **Ohne Förderung:** Die Abläufe würden schrittweise neben dem Tagesgeschäft entstehen, mit einer Verzögerung von «ca. 1 bis 2 Jahren», und vermutlich ohne vollständige Rückfalltests und ohne Veröffentlichung.

## 7. Ergänzungen zum Kostenplan

- **Abgrenzung zu NLnet:** Journal mit Siegeln (NLnet A), Lieferketten-Nachweise (NLnet B) und Simulatoren (NLnet C) sind **nicht** Teil dieses Antrags; dieses Projekt **nutzt** sie. Jede Stunde wird genau einem Antrag zugeordnet; die Zeiterfassung führt das AP-Kürzel und den Antrag ([Technische Gesamtbeschreibung §11](../technische-gesamtbeschreibung.md)).
- **Eigenleistungen vor Projektbeginn** (sedat, seda, Plan) sind nicht förderbar und nicht angesetzt.
- «Sachkosten im Einzelnen begründen.»

## Quellen

[T-16], [T-29], [T-31], [T-32], [T-44], [T-45] im [Quellenverzeichnis](../../quellen/README.md).
