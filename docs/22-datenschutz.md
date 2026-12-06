# 22 Datenschutz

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
| Zahlung | Zahlart, IBAN, Mandat, Zahlungsstatus, Zustimmung zum Erstattungsweg | Vertrag | lit b | Stripe, mPAY24, Bank |
| Kunden-App | Geräte-Token für Push, App-Version, Betriebssystem | Benachrichtigungen | lit a (Push), lit b | Apple (APNs), Google (FCM) |
| Buchhaltung | Belege, Buchungen | gesetzliche Pflicht | lit c | Steuerberatung |
| Mahnwesen, Sperre | offene Posten, Mahnungen | Forderung | lit b, lit f | ggf. Inkasso |
| UID- und OSS-Nachweise | UID-Abfrage, Wohnsitznachweise | gesetzliche Pflicht | lit c | FinanzOnline |
| Verträge, Hosting | Vertragsdaten; Daten des Kunden auf gehosteten Systemen | Vertrag; Auftragsverarbeitung | lit b; Art 28 | – |
| Newsletter, Alarme | Mail, Einwilligungsnachweis, Wunschpreise | Werbung, Information | lit a | – |
| Tickets | Anfrage, Bezug | Support | lit b, lit f | Ticketsystem (eigenes System) |
| Server-Logs | IP (nach 24 h gekürzt), Zeit, Pfad, User-Agent | Sicherheit, Statistik | lit f | – |
| Kontaktformular | Name, Mail, Nachricht | Anfrage | lit b, lit f | – |
| Datenlöschung, Entsorgung | Seriennummer, Löschprotokoll | Nachweis | lit b, lit c | Entsorger |

## Löschfristen

| Daten | Frist |
|---|---|
| Kundenakte bei bestehendem Konto | solange das Konto besteht |
| Belege und Buchungsdaten | 7 Jahre ab Ende des Kalenderjahres (§ 132 BAO), länger bei laufenden Verfahren |
| Personendaten nach Kontoschließung | gesperrt bis zum Ende der Aufbewahrungspflicht, dann gelöscht |
| Gewährleistungsrelevante Daten | Gewährleistungsfrist + 3 Jahre (Verjährung) |
| Server-Logs | IP nach 24 Stunden gekürzt, vollständige Logs 7 Tage |
| Fotos bei Abstellung | 6 Monate, sofern kein Streitfall |
| Newsletter- und Alarmanmeldungen | bis zum Widerruf; Einwilligungsnachweis 3 Jahre danach |
| Nicht bestätigte Opt-ins | 48 Stunden |
| Warenkörbe | 7 Tage |
| Push-Token der App | bis zur Abmeldung oder 90 Tage ohne Nutzung |
| Kontaktanfragen ohne Vertrag | 1 Jahr |

Gelöscht wird automatisch durch einen täglichen Lauf; das Journal bleibt pseudonym erhalten.

## Auftragsverarbeitung

| Rolle | Mit wem | Vertrag |
|---|---|---|
| PPC als Auftragsverarbeiter | Hosting-Kunden (Miete, Managed Service) | AV-Vertrag nach Art 28 als Teil des Vertrags ([24](24-rechtstexte.md)) |
| PPC als Verantwortlicher | Stripe, mPAY24 | Datenschutzvereinbarungen der Anbieter |
| | Apple, Google (Push-Dienste, Stores) | Bedingungen der Plattformen; Push-Inhalte ohne Personendaten |
| | Mailversand, falls ein externer Anbieter genutzt wird | AV-Vertrag |
| | Paketdienst | eigener Verantwortlicher, keine AV |
| | Steuerberatung | Steuerberater, eigene Verantwortung (Berufsrecht) |

## Betroffenenrechte

Auskunft als Download im Konto, Berichtigung im Konto, Löschung per Antrag (mit Sperre bei Aufbewahrungspflicht), Widerspruch gegen Werbung ohne Rückfrage, Datenübertragbarkeit als JSON und CSV. Frist ein Monat; jede Anfrage wird protokolliert.

## Datenschutz-Folgenabschätzung

Prüfung in Woche 0: Es gibt keine umfangreiche Verarbeitung besonderer Kategorien, kein Profiling, keine systematische Überwachung. Voraussichtlich ist keine Folgenabschätzung nötig; das Ergebnis wird dokumentiert. Der Standort bei der Übergabe wird nur im Moment der Bestätigung gespeichert.

## Datenpanne

Meldung an die Datenschutzbehörde binnen 72 Stunden, Benachrichtigung Betroffener bei hohem Risiko; Ablauf im Betriebshandbuch.
