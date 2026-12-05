# 03 Webseiten und seda

## Erzeugung der Seiten

1. **Inhaltsseiten** (Start, Impressum, AGB, Datenschutz, Rücktrittsbelehrung, Ratgeber) entstehen in CurdCMS.
2. **Katalogseiten** (Kategorie, Produkt, Vergleich) erzeugt `ppc-sitegen` aus denselben Templates und den Daten in PostgreSQL. Auslöser:
   - PREIS_VEROEFFENTLICHT
   - Lagerstand über einer Schwelle
   - Produktänderung
   - Rechtsänderung am Template

   Neu erzeugt werden nur die betroffenen Seiten.
3. Jede Veröffentlichung ist eine **Generation**: ein Verzeichnis mit allen Dateien und einem **Manifest**. Das Manifest enthält je Datei Pfad, Größe, SHA-256, Inhaltstyp und vorkomprimierte Varianten. Es ist mit Ed25519 und ML-DSA-65 signiert.
4. `ppc-sitegen` überträgt die Generation per mTLS an `ppc-pubd` auf der Edge-VM. `ppc-pubd` prüft die Signaturen, legt sie unter `gen/<nr>` ab, setzt `current` atomar um und schickt `reload` an den Admin-Socket von seda. Alte Generationen bleiben zum Zurückschalten erhalten.

## Pflichtangaben im Produkt-Template

Das Template hat feste Blöcke. Fehlt ein Pflichtfeld, veröffentlicht `ppc-sitegen` die Seite nicht und meldet das in der Admin-App.

| Block | Inhalt | Grundlage |
|---|---|---|
| Preis | Bruttopreis; bei Aktion zusätzlich der niedrigste Preis der letzten 30 Tage | PrAG, § 9a PrAG |
| Lieferung | Lieferzeit, Liefergebiet, Versandkosten-Regel | § 4 FAGG |
| Produktsicherheit | Hersteller (Name, Marke, Post- und E-Mail-Adresse), ggf. verantwortliche Person in der EU, Produktkennung, Abbildung, Warnhinweise auf Deutsch | Art 19 GPSR |
| Energie | Energieetikett (als Grafik oder geschachtelte Anzeige) und Produktdatenblatt bei Monitoren | VO 2017/1369, VO 2019/2013 |
| Ladegerät | Piktogramm mit oder ohne Netzteil, Ladeetikett (Leistungsbereich, USB PD); Variante ohne Netzteil, wenn eine mit Netzteil angeboten wird | RL 2022/2380 |
| Gewährleistung | harmonisierter Hinweis zur gesetzlichen Gewährleistung | RL 2024/825, DVO 2025/1960 |
| Haltbarkeitsgarantie | harmonisiertes Label, wenn der Hersteller eine gewerbliche Haltbarkeitsgarantie für die ganze Ware gibt | RL 2024/825, DVO 2025/1960 |
| Software und Updates | Zeitraum der Aktualisierungen, soweit vom Hersteller angegeben; bei eigener Software die eigene Update-Zusage | § 7 VGG, RL 2024/825 |
| Batterie und Altgerät | Hinweis auf Rücknahme | EAG-VO, Batterieverordnung |
| Rücktritt | Hinweis, wenn eine Ausnahme gilt (z. B. Kundenspezifikation) | § 18 FAGG |

Texte, die Umweltvorteile behaupten, sind nur mit Nachweis erlaubt. Pauschale Aussagen wie „umweltfreundlich“ entfallen (UWG idF EmpCo-Umsetzung).

## seda 0.3: Laden bei Bedarf

Heute lädt seda alle Roots beim Start oder Reload vollständig in den Speicher. Für den Shop kommt ein zweiter Modus dazu.

![seda 0.3](../diagramme/03_seda_cache.png)

| Eigenschaft | Verhalten |
|---|---|
| Modus je Root | `preload` (bisher) oder `lazy` (neu) |
| Erlaubte Pfade | nur Pfade aus dem signierten Manifest der aktiven Generation; sonst 404 ohne Dateizugriff |
| Laden | beim ersten Zugriff über `openat2` mit `RESOLVE_BENEATH`, ohne Symlinks, höchstens `max_file_bytes` |
| Integrität | SHA-256 muss dem Manifest entsprechen, sonst 503 und Alarm |
| Gleichzeitigkeit | Single-Flight je Pfad; höchstens `max_concurrent_loads` gleichzeitige Ladevorgänge über einen begrenzten Thread-Pool |
| Entladen | Hintergrund-Sweep entlädt nach `idle_ttl_secs` ohne Zugriff; nach `max_ttl_secs` wird neu geprüft |
| Budget | über `max_bytes` werden die am längsten unbenutzten Einträge entladen; gepinnte nie |
| Gepinnt | Startseite, CSS, Schriften, Skripte; die Validierung lehnt Konfigurationen ab, deren gepinnte Summe das Budget übersteigt |
| Generationswechsel | fail-closed wie bisher; Einträge mit gleichem Hash bleiben geladen |
| Antwort | `ETag` = SHA-256, `304` bei `If-None-Match`, Brotli- oder gzip-Variante |
| Status | `status` am Admin-Socket: Treffer, Fehlgriffe, Ladezeit, entladene Einträge, belegter Speicher (zusätzlich als Prometheus-Werte) |
| Härtung | Landlock: nur Lesezugriff auf die Generationsverzeichnisse |

```toml
schema_version = 3

[sites.shop]
listen = "127.0.0.1:9081"

[[sites.shop.roots]]
path = "/"
root = "/srv/ppcshop/www/current"
mode = "lazy"
manifest = "manifest.json"
manifest_sig = "manifest.sig"
require_signed_manifest = true

[sites.shop.cache]
max_bytes = 268435456          # 256 MiB
max_file_bytes = 8388608       # 8 MiB
idle_ttl_secs = 900            # 15 Minuten
max_ttl_secs = 3600            # 1 Stunde
negative_ttl_secs = 60
sweep_interval_secs = 30
max_concurrent_loads = 8
pin = ["/", "/index.html", "/assets/css/", "/assets/fonts/", "/assets/js/"]

[publisher]
keys = ["/etc/seda/keys/sitegen.ed25519.pub", "/etc/seda/keys/sitegen.mldsa65.pub"]
```

Die Werte sind Startwerte. Nach der Messung der echten Seitenzahl werden sie festgelegt (O-18).

## JavaScript

JavaScript ist erlaubt. Es bleibt aber auf das Nötige beschränkt, ist selbst gehostet und kommt ohne Framework aus. Formulare funktionieren auch ohne JavaScript (Post-Redirect-Get). JavaScript wird verwendet für:
- ALTCHA
- Passkeys (WebAuthn)
- Aktualisierung von Kundenpreisen und Lagerstand
- Zustell-PWA
- Komfort im Warenkorb

Die Content-Security-Policy erlaubt nur eigene Skripte, kein Inline-Skript.

## Preise auf statischen Seiten

1. Jede Preisveröffentlichung erzeugt die betroffenen Seiten neu. Ziel: binnen 5 Minuten ausgeliefert.
2. Warenkorb und Kasse rechnen immer neu aus PostgreSQL.
3. Hat sich ein Preis seit dem Seitenaufruf geändert, zeigt die Kasse den neuen Preis an, bevor der Bestellbutton erscheint.
4. Streichpreise nur mit dem 30-Tage-Tiefstpreis aus dem Journal.
