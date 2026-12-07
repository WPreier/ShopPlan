# 22 Datenschutz

> **Korrektur 1.0.5:** Verbindliche Datenklassen und Fristen: [39](39-datenklassen-loeschung.md).

## Grundsätze

1. Nur notwendige Daten; Personendaten getrennt vom Journal (Pseudonym `customer_ref`).
2. Keine Weitergabe an Dritte außer zur Vertragserfüllung (Zahlung, Paketdienst) und an die Steuerberatung.
3. Keine Cookies außer der Sitzung, keine Statistikdienste Dritter, Schriften selbst gehostet.
4. Die KI bekommt keine Personendaten.

## Verzeichnis der Verarbeitungstätigkeiten (Art 30 DSGVO)

| Verarbeitung | Daten | Zweck | Rechtsgrundlage | Empfänger |
|---|---|---|---|---|
| Kundenkonto | Name, Firma, Adressen, Mail, Telefon, UID, Passkey-Schlüssel, Benutzer und Rollen | Vertrag, Kundenakte | Art 6 Abs 1 lit b | – |
| Bestellung und Lieferung | Bestelldaten, Lieferadresse, Unterschrift, Foto bei Abstellung, Standort bei Übergabe | Vertrag, Nachweis | lit b, lit c (Aufbewahrung), lit f (Nachweis) | Paketdienst |
| Zahlung | Zahlart, IBAN, Mandat, Zahlungsstatus, Guthaben, Zustimmung zum Erstattungsweg | Vertrag | lit b | mPAY24, Stripe, Bank |
| Kunden-App (später) | Geräte-Token für Push, App-Version, Betriebssystem | Benachrichtigungen | lit a (Push), lit b | Apple (APNs), Google (FCM) |
| Live-Verfolgung | Standort der Tour alle 5 Minuten bei geöffneter Zustellseite, Alarm-Orte des Kunden | Information des Empfängers | lit b; Alarm-Orte lit a | – |
| Zeiterfassung, GPS (Zusteller, Mitarbeiter) | Arbeitszeit, Standortspur während der Nutzung, Kunde, Tätigkeit | Arbeitszeitaufzeichnung, Leistungsnachweis | lit c (AZG), lit b; bei Mitarbeitern Betriebsvereinbarung bzw. Zustimmung (O-54) | – |
| Passwortsafe | Zugangsdaten zu Kundenstandorten, Abrufprotokoll | Zutritt im Auftrag des Kunden | lit b | – |
| Buchhaltung | Belege, Buchungen | gesetzliche Pflicht | lit c | Steuerberatung |
| Mahnwesen, Sperre | offene Posten, Mahnungen | Forderung | lit b, lit f | ggf. Inkasso |
| UID- und OSS-Nachweise | UID-Abfrage, Wohnsitznachweise | gesetzliche Pflicht | lit c | FinanzOnline |
| Verträge, Hosting | Vertragsdaten; Daten des Kunden auf gehosteten Systemen | Vertrag; Auftragsverarbeitung | lit b; Art 28 | – |
| Newsletter, Alarme | Mail, Einwilligungsnachweis, Wunschpreise | Werbung, Information | lit a | – |
| Tickets | Anfrage, Bezug | Support | lit b, lit f | Ticketsystem (eigenes System) |
| Server-Logs | IP (nach 24 h gekürzt), Zeit, Pfad, User-Agent | Sicherheit, Statistik | lit f | – |
| Kontaktformular | Name, Mail, Nachricht | Anfrage | lit b, lit f | – |
| Datenlöschung, Entsorgung | Seriennummer, Löschprotokoll | Nachweis | lit b, lit c | Entsorger |
| Digitaler Zwilling (B2B-Abo), Fremdgeräte | Geräte, Seriennummern, Anschaffungsdatum, Quelle, Wartungsverträge, vom Kunden eingetragene Benutzer und Standorte, Quartalsberichte | Vertrag; für Kundendaten Auftragsverarbeitung | lit b; Art 28 (AVV R-25) | – |
| Zero-Touch-Nachbestellung | Code ↔ Gerät ↔ Firma, Scan-Zeitpunkt, Bestellung | Vertrag | lit b | – |
| KI-Angebots-Konfigurator | Anfragetext, Werkzeugaufrufe, Entwurf (90 Tage), ohne Anmeldung ohne Personenbezug außer IP | Angebot, Nachvollziehbarkeit | lit b, lit f | – (lokal) |
| Zustellregel | Lieferadresse, PLZ, Fahrzeit, eigene Zustellregel | Vertrag, Preisangabe | lit b | – |
| Kontobestätigung | Telefonnummer, WhatsApp-Nachricht mit Code, Weg und Zeitpunkt der Bestätigung | Schutz vor Bestellbetrug | lit b, lit f | WhatsApp (Meta) nur beim Weg WhatsApp (O-69) |
| Angebotsanfrage ohne Konto | Name, Firma, Mail, Telefon, Warenkorb | Angebot | lit b | – |
| Mail-Bestellung | Mailinhalt, Absender | Warenkorb-Entwurf | lit b | – (lokale KI) |
| KI-Suche | Suchtext (ohne Bezug zur Person gespeichert) | Suche | lit f | – (lokale KI, keine Weitergabe) |
| Bewertungen | Pinguine, Text, gewählter Anzeigename, Kaufbezug | Information anderer Kunden | lit a | öffentlich |
| Zubehör-Auswertung | nur Artikel-Paare aus Bestellungen, ohne Personenbezug | Vorschläge | lit f | – |

## Löschfristen

> **Korrektur 1.0.5:** Die vollständige, verbindliche Fristentabelle steht in [39](39-datenklassen-loeschung.md). Die Tabelle unten ist die frühere Fassung; wo sie abweicht, gilt Kapitel 39 (Standort der Zustellung 30 Tage, OSS 10 Jahre, KI-Anfragen 90 Tage, Sperre statt Löschung der Zuordnung). Für den Standort der Zustellung ist vor Stufe 3 eine Datenschutz-Folgenabschätzung zu machen (V-30). Die lokale KI verarbeitet Kundenmails und Anfragen; sie steht im Verarbeitungsverzeichnis ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 10).

| Daten | Frist |
|---|---|
| Kundenakte bei bestehendem Konto | solange das Konto besteht |
| Belege und Buchungsdaten | 7 Jahre ab Ende des Kalenderjahres (§ 132 BAO), länger bei laufenden Verfahren |
| Kundenkonto auf Wunsch des Kunden | **sofort** mit allen verbundenen Daten gelöscht, Zuordnung `customer_ref` gelöscht; nur gesetzlich aufzubewahrende Belege bleiben im WORM-Archiv bis Fristende ([20](20-kundenkonto.md)) |
| Personendaten nach Kontoschließung ohne Löschwunsch | gesperrt bis zum Ende der Aufbewahrungspflicht, dann gelöscht |
| Gewährleistungsrelevante Daten | Gewährleistungsfrist + 3 Jahre (Verjährung) |
| Server-Logs | IP nach 24 Stunden gekürzt, vollständige Logs 7 Tage |
| Fotos bei Abstellung | 6 Monate, sofern kein Streitfall |
| Newsletter- und Alarmanmeldungen | bis zum Widerruf; Einwilligungsnachweis 3 Jahre danach |
| Nicht bestätigte Opt-ins | 48 Stunden |
| Warenkörbe | 7 Tage |
| Push-Token der App | bis zur Abmeldung oder 90 Tage ohne Nutzung |
| Standortpunkte von Zustellfahrten | 30 Tage |
| GPS-Spur der Zeiterfassung | 30 Tage; Arbeitszeiten und Leistungsnachweise wie Belege |
| Einträge im Passwortsafe | bis der Kunde sie widerruft oder der Vertrag endet; Abrufprotokoll 1 Jahr |
| Kontaktanfragen ohne Vertrag | 1 Jahr |

Gelöscht wird automatisch durch einen täglichen Lauf; das Journal bleibt pseudonym erhalten.

## Auftragsverarbeitung

| Rolle | Mit wem | Vertrag |
|---|---|---|
| PPC als Auftragsverarbeiter | Hosting-Kunden (Hosting, Managed Service) | AV-Vertrag nach Art 28 als Teil des Vertrags ([24](24-rechtstexte.md)) |
| PPC als Verantwortlicher | Stripe, mPAY24 | Datenschutzvereinbarungen der Anbieter |
| | Apple, Google (Push-Dienste, Stores) | Bedingungen der Plattformen; Push-Inhalte ohne Personendaten |
| | Mailversand, falls ein externer Anbieter genutzt wird | AV-Vertrag |
| | Paketdienst | eigener Verantwortlicher, keine AV |
| | Steuerberatung | Steuerberater, eigene Verantwortung (Berufsrecht) |

## Betroffenenrechte

Auskunft als Download im Konto, Berichtigung im Konto, Löschung des ganzen Kontos jederzeit im Konto oder per Antrag (sofort; nur Pflichtbelege bleiben), Widerspruch gegen Werbung ohne Rückfrage, Datenübertragbarkeit als JSON und CSV. Frist ein Monat; jede Anfrage wird protokolliert.

## Datenschutz-Folgenabschätzung

Prüfung in Woche 0: Es gibt keine umfangreiche Verarbeitung besonderer Kategorien, kein Profiling, keine systematische Überwachung. Voraussichtlich ist keine Folgenabschätzung nötig; das Ergebnis wird dokumentiert. Der Standort bei der Übergabe wird nur im Moment der Bestätigung gespeichert.

## Datenpanne

Meldung an die Datenschutzbehörde binnen 72 Stunden, Benachrichtigung Betroffener bei hohem Risiko; Ablauf im Betriebshandbuch.
