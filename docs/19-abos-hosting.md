# 19 Abos und Hosting

## Vertragsarten

| Art | Was der Kunde bekommt | Eigentum an der Hardware | Kundenarten |
|---|---|---|---|
| **Software-Abo** | Nutzung eigener Software (IT-Helpdesk, Webserver, Windows-CMS, CMS-Templates, KI-Agent-Hosting), Updates, ggf. Support | – | Firma, Privat |
| **Hosting – Miete** | Server oder VM auf Hardware von PPC im Rechenzentrum, Betrieb durch PPC | PPC | Firma, Privat |
| **Hosting – Leasing** | Hardware für den Kunden, im Rechenzentrum betrieben; Ratenzahlung über die Laufzeit, Option auf Übernahme am Ende | PPC bis zum Ende, danach laut Vertrag | **nur Firma** (O-45) |
| **Hosting – Colocation** | Kunde stellt die Hardware, PPC stellt Platz im Rack, Strom, Netz, Kühlung | Kunde | Firma (Privat auf Anfrage) |
| **Managed Service** (Zusatz) | Betreuung, Updates, Überwachung, Sicherung zu einem der obigen | – | Firma, Privat |

## Datenmodell (Schema `vertrag`)

| Objekt | Inhalt |
|---|---|
| Vertrag | Nummer, Kunde, Art, Beginn, Mindestlaufzeit, Verlängerung (automatisch um x Monate), Kündigungsfrist, Abrechnungsintervall (monatlich, quartalsweise, jährlich), Abrechnung im Voraus oder im Nachhinein, Zahlart, Mandat, Status |
| Position | Leistung (Artikel oder Dienstleistung), Menge, Preis, Rabatt, Steuerregel (Leistungsort, OSS), Zeitraum |
| Wertsicherung | Index (z. B. VPI 2020), Basiswert, Schwelle, Anpassungszeitpunkt, Ankündigungsfrist |
| Nutzungswerte | z. B. Strom (kWh), Datenvolumen, Speicher, Höheneinheiten; Erfassung manuell oder per Schnittstelle |
| Gerät (Schema `anlage`) | Mietgeräte und Leasinggeräte von PPC: Seriennummer, Zugang, Standort, Vertrag; bei Colocation die Geräte des Kunden als Verzeichnis |
| Leistungssperre | Zeitpunkt, Grund, Umfang, Ankündigung, Aufhebung |
| Dokumente | Vertrag, Leistungsbeschreibung, SLA, AV-Vertrag, Übergabeprotokolle |

Ereignisse: VERTRAG_BEGONNEN, VERTRAG_GEAENDERT, VERTRAG_VERLAENGERT, VERTRAG_GEKUENDIGT, VERTRAG_BEENDET, LEISTUNG_GESPERRT, LEISTUNG_ENTSPERRT, ANLAGE_ZUGANG, ANLAGE_ABGANG, MANDAT_ERTEILT, MANDAT_WIDERRUFEN.

## Abschluss

1. **Im Shop**: Software-Abos und Standard-Hosting (Miete, Colocation in festen Größen) sind Artikel mit Vertragsvorlage. Der Kunde wählt Laufzeit und Zahlart, bestätigt AGB, Leistungsbeschreibung und ggf. AV-Vertrag.
2. **Per Angebot**: Leasing, größere Miet- und Colocation-Verträge sowie Managed Service entstehen aus einem Angebot in der Admin-App; der Kunde nimmt im Konto mit Bestellbutton an.
3. **Privatkunden** bekommen vor dem Button: Laufzeit, Kündigungsfrist, Gesamtkosten der Mindestlaufzeit, Hinweis auf das Rücktrittsrecht und die Frage, ob die Leistung **vor Ablauf der Rücktrittsfrist beginnen** soll. Nur bei ausdrücklichem Wunsch beginnt sie sofort; bei Rücktritt zahlt der Kunde dann anteilig (§§ 10, 16 FAGG). Bei rein digitalen Inhalten erlischt das Rücktrittsrecht nur mit Zustimmung und Bestätigung (§ 18 FAGG) (Prüfung V-09).
4. Vertragsbestätigung als PDF/A per Mail; im Konto jederzeit abrufbar.

## Abrechnung

| Schritt | Umsetzung |
|---|---|
| Abrechnungslauf | täglich: alle Verträge mit fälliger Periode; Rechnung je Kunde und Stichtag (mehrere Verträge auf einer Rechnung möglich) |
| Leistungszeitraum | je Position auf der Rechnung |
| Anteilige Beträge | bei Beginn, Änderung oder Ende innerhalb der Periode, tagesgenau |
| Nutzungsabhängiges | im Nachhinein mit den erfassten Werten |
| Zahlung | SEPA-Lastschrift (Standard bei Verträgen), Überweisung mit Rabatt, Karte (Stripe, nur Abo) |
| Vorabinformation | Mail vor dem Einzug ([08](08-zahlung.md)) |
| Steuer | Leistungsort nach Regeltabelle; OSS bei elektronischen Dienstleistungen an Privat im EU-Ausland ([12](12-buchfuehrung-bmd.md)) |
| Wertsicherung | Anpassung nach Index zum vereinbarten Zeitpunkt, angekündigt mit Frist; VERTRAG_GEAENDERT |

## Verlängerung, Änderung, Kündigung

| Vorgang | Umsetzung |
|---|---|
| Verlängerung | automatisch laut Vertrag; Erinnerung per Mail vor Ablauf der Kündigungsfrist (für Privatkunden verpflichtend nach § 6 Abs 1 Z 2 KSchG zu prüfen) |
| Änderung | Upgrade sofort anteilig; Downgrade zum Periodenende |
| Kündigung | **im Konto mit einem Klick** („Vertrag kündigen“), Bestätigung sofort per Mail mit Enddatum; auch per Mail oder Brief |
| Ende | Datenrückgabe bzw. Löschung (Frist laut Vertrag), Rückgabe der Hardware bei Colocation, Abholung bzw. Übernahme bei Leasing; VERTRAG_BEENDET |

## Leistungssperre bei Nichtzahlung

1. Ankündigung mit der 2. Mahnung, Frist laut Vertrag (Vorschlag 7 Tage).
2. Sperre: Software-Abo und Miete gesperrt (Daten bleiben), Colocation: Zugang und Netz gesperrt, Strom bleibt, Hardware wird nicht entfernt.
3. Aufhebung automatisch nach Zahlungseingang.
4. Kündigung durch PPC nach weiterer Frist laut AGB.

## Betrieb und Pflichten

| Thema | Umsetzung |
|---|---|
| Leistungsbeschreibung und SLA | Verfügbarkeit, Wartungsfenster, Reaktionszeiten, Sicherung, Haftung je Produkt ([24](24-rechtstexte.md)) |
| Auftragsverarbeitung | Bei Miete und Managed Service verarbeitet PPC Daten des Kunden: AV-Vertrag nach Art 28 DSGVO wird mit dem Vertrag geschlossen. Bei reiner Colocation ohne Zugriff in der Regel nicht nötig (Prüfung V-09). |
| Rechenzentrum | eigener Proxmox-Cluster von PPC |
| Geräteakte | Mietgeräte, Leasinggeräte und Colocation-Geräte erscheinen in der Kundenakte ([20](20-kundenkonto.md)) |
| Buchhaltung | Mietgeräte sind Anlagevermögen von PPC; Leasing laut Steuerberatung (O-38) |
| Eigene Software | CRA-Pflichten, Update-Zusage je Produkt ([14](14-sicherheit-pqc.md)) |
