# N-04 Zweistufige B2B-Freigabe: Freigaberecht je Account und kumulierte Lieferanten-Bestellgrenze

Teil des Förder-Baukastens ([Übersicht](README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 35](../docs/35-verkauf-firmenfunktionen.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-07, A-08).

## 1. Kurzfassung

90 % der Kunden von PPC sind Firmen. In Firmen bestellt oft jemand anderer als der, der entscheidet. PPCShop verbindet **zwei unabhängige Freigaben** in einem Ablauf: Die **Firma** legt fest, welche Accounts Bestellungen über einem Budget freigeben dürfen (Freigaberecht je Account, für alle sichtbar), und der **Händler** begrenzt sein eigenes Risiko mit einer **kumulierten Bestellgrenze** über offene Bestellungen, offene Rechnungen und den neuen Warenkorb. Zuerst entscheidet die Firma, dann der Händler. Preise und Bestände während der Wartezeit sind geregelt, Fristen ebenso.

## 2. Problem

- Budgets und Freigaben sind in Kleinbetrieben ohne Einkaufsabteilung meist informell (Zuruf, Mail) und nicht nachvollziehbar.
- Kleine Händler liefern auf Rechnung und tragen ein Ausfallrisiko, ohne Kreditversicherung.
- Wer freigeben darf, ist oft unklar („Darf der Admin das?“).

## 3. Stand der Technik

Große B2B-Plattformen und Einkaufssysteme kennen Freigabe-Workflows, oft über Punchout-Kataloge (OCI, cXML; bei PPC als spätere Erweiterung X-10 vorgesehen). Quelloffene Shops bieten B2B-Funktionen meist als kostenpflichtige Erweiterungen. **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Shops mit Freigaberecht als sichtbarem Merkmal je Account, Gleichstellung von Kunden-Admin und Händler-Admin bei der Freigabe, Reihenfolge Firmenfreigabe vor Händlerfreigabe und kumulierter Grenze über Bestellungen und offene Posten) ist uns **keine** Umsetzung bekannt, die das in einem Ablauf mit Fristen und Preisschutz verbindet.

## 4. Lösung

1. **Budgets:** 0, je Mitarbeiter und Monat, je Firma und Monat.
2. **Freigaberecht** als Merkmal am Account, beim Kunden hinterlegt und auf der Seite „Freigaben“ für alle Benutzer der Firma sichtbar; Änderungen sind Journal-Ereignisse mit Mail an den Inhaber.
3. **Gleichgestellt:** Entscheider, Kunden-Admin und PPC-Admin (nach persönlicher Vereinbarung, mit AGB-Klausel). Erste Entscheidung gilt; Selbstfreigabe gesperrt.
4. **Kumulierte Lieferanten-Grenze** (Standard 1.000 €) über offene Bestellungen + offene Forderungen + Warenkorb.
5. **Reihenfolge:** Firmenfreigabe zuerst, dann Händlerfreigabe; Neuberechnung der Grenze beim Öffnen (automatische Freigabe, wenn inzwischen bezahlt wurde).
6. **Preis festgeschrieben:** Mit dem Bestellbutton ist der Preis fest und ändert sich bis zur Freigabe nicht mehr; das Einkaufsrisiko trägt der Händler.
7. **Fristen:** Erinnerung nach 2 Werktagen, Verfall nach 14 Tagen; Händler 2 Werktage.
8. **Sofortannahme** für vertrauenswürdige Kunden: normale Kasse mit allen Bestätigungen, danach sofortige automatische Annahme auf Rechnung oder SEPA-Einzug, ohne Händlerfreigabe.

Grafik: [Freigaben](../diagramme/18_freigaben.png).

## 5. Was daran neu ist

1. Freigaberecht als **sichtbares Merkmal** statt versteckter Rolle.
2. **Händler-Admin als gleichgestellter Freigeber** im Auftrag des Kunden, mit Nachweis.
3. **Zwei Risikosichten in Reihenfolge**, damit der Händler nichts prüft, was die Firma ablehnt.
4. **Festgeschriebener Preis während der Wartezeit** und **Sofortannahme** als dritter Weg neben den beiden Freigaben.

## 6. Nutzen

Firmenkunden behalten Kontrolle ohne Einkaufssoftware; der Händler senkt Zahlungsausfälle; alles ist nachweisbar. Übertragbar auf jeden B2B-Shop kleiner Händler.

## 7. Reifegrad und Arbeitspakete

TRL heute **2**, Ziel **7** [T-30]. Umsetzung in Woche 8 (Konto), 9 (Kasse) und 19 (Firmen) des Plans; Abnahme VK-22 bis VK-28, RF-05, RF-10 bis RF-12.

## 8. Risiken und Grenzen

Die PPC-Admin-Freigabe braucht eine saubere vertragliche Grundlage (R-03, [Kap. 24](../docs/24-rechtstexte.md)); die kumulierte Grenze ist keine Bonitätsprüfung.

## 9. Offenheit

Apache-2.0; das Freigabemodell ist als Datenmodell und Zustandsautomat beschrieben und übertragbar.

## 10. Verweise

Kapitel [08](../docs/08-zahlung.md), [20](../docs/20-kundenkonto.md), [35](../docs/35-verkauf-firmenfunktionen.md), [42](../docs/42-geschaeftsregeln-ablaeufe.md), [47](../docs/47-ablaeufe-rueckfaelle.md).
