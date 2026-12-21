# 21 Marketing, Auffindbarkeit und Statistik

## Newsletter und Alarme

| Art | Inhalt |
|---|---|
| Newsletter | Neuheiten, Pakete, Aktionen; Versand aus der Admin-App |
| Preisalarm | Mail, wenn der Preis eines Produkts oder Pakets unter einen Wunschpreis fällt |
| Verfügbarkeitsalarm | Mail, wenn ein Produkt wieder bestellbar ist oder die Lieferprognose unter x Tage fällt |

**Double-Opt-in für alle, auch für bestehende Kunden:**
1. Anmeldung auf der Produktseite, im Konto oder im Fuß der Seite.
2. Bestätigungsmail mit Link (gültig 48 Stunden). Angemeldete Kunden können stattdessen direkt auf der Webseite mit Passkey bestätigen, erhalten aber trotzdem die Mail.
3. Erst nach Bestätigung ist die Anmeldung aktiv. Gespeichert werden Zeitpunkt der Anmeldung, der Bestätigung, IP gekürzt, Text der Einwilligung; EINWILLIGUNG_ERTEILT.
4. Jede Mail enthält einen Abmeldelink, der ohne Anmeldung und ohne Rückfrage wirkt.
5. Im Konto lassen sich alle Alarme und Anmeldungen jederzeit **sperren oder löschen, ohne Rückfrage**; EINWILLIGUNG_WIDERRUFEN.

Grundlage: § 174 TKG 2021 und DSGVO (Prüfung V-09). Alarme sind auf 50 je Konto begrenzt. Versand über M-Con mit gedrosselter Rate.

## Preisvergleich-Feeds

`ppc-sitegen` erzeugt bei jeder Generation Feeds für:
- Geizhals (CSV nach Händler-Spezifikation)
- idealo (CSV)
- Google Merchant Center (XML)

Inhalt: Artikel, EAN, Herstellernummer, Bruttopreis, Versandkosten, Lieferprognose, Link, Bild. Die Feeds liegen unter `www.ppcshop.at/feeds/`; die Portale holen sie ab. Händlerkonten: V-15.

## Marktpreise

Siehe [07](07-import-preis.md): `ppc-crawl` sammelt Vergleichspreise für die Admin-App. Keine automatische Preisänderung.

## Auffindbarkeit (SEO)

| Thema | Umsetzung |
|---|---|
| URLs | sprechend, nur `[a-z0-9-]`, z. B. `/laptops/lenovo-thinkpad-t14-gen-6/` |
| Kanonische URL | je Seite; Varianten zeigen auf die Hauptseite |
| `sitemap.xml` | bei jeder Generation |
| Strukturierte Daten | schema.org `Product`, `Offer` (Preis, Verfügbarkeit, Lieferzeit), `Organization`, `BreadcrumbList` als JSON-LD |
| Ausgelistete Produkte | Seite bleibt mit Hinweis und Nachfolgern oder `410` nach Frist |
| Geschwindigkeit | statische Seiten, vorkomprimiert, Bilder in passender Größe |

## Statistik ohne Cookies

`ppc-stats` wertet nur Server-Logs aus ([16](16-betrieb.md)). Keine Cookies, kein Fingerprinting, keine Dienste Dritter. Ein Cookie wird nur gesetzt, wenn es technisch nötig ist (Sitzung nach Anmeldung); darauf weist jede Anmeldung hin. Sollte später doch ein nicht notwendiges Cookie nötig werden, wird es **bei jedem Besuch** neu bestätigt, ohne vorausgewählte Zustimmung.

## Bewertungen (später)

Werden Kundenbewertungen eingeführt, muss der Shop angeben, ob und wie geprüft wird, dass Bewertungen von echten Käufern stammen (UWG idF Modernisierungsrichtlinie). Vorschlag: nur Käufer mit Seriennummer im Konto können bewerten.

<!-- Co-author: OpenAI Codex -->
