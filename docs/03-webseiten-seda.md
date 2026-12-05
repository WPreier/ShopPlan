# 03 Webseiten und seda

## Erzeugung der Seiten

1. **Inhalts- und Rechtsseiten** (Start, Impressum, AGB, Datenschutz, Rücktrittsbelehrung, Ratgeber) liegen als Markdown im Repository PPCShop (`inhalte/`). Jede Änderung ist damit versioniert. Für Rechtstexte ist das zugleich der Nachweis, welche Fassung wann galt ([24](24-rechtstexte.md)).
2. **Katalogseiten** (Kategorie, Produkt, Paket, Vergleich) erzeugt `ppc-sitegen` aus PostgreSQL. Auslöser:
   - PREIS_VEROEFFENTLICHT
   - Lagerstand oder Lieferprognose über bzw. unter einer Schwelle
   - Produkt- oder Paketänderung
   - Änderung am Layout oder an Pflichtblöcken

   Neu erzeugt werden nur die betroffenen Seiten. ppc-pubd sammelt Änderungen und veröffentlicht höchstens alle 5 Minuten eine neue Generation. So bleiben auch 10.000 Preisänderungen am Tag bei rund 290 Veröffentlichungen.
3. **Feeds** für Preisvergleichsportale, `sitemap.xml` und strukturierte Daten (schema.org) entstehen im selben Lauf ([21](21-marketing.md)).
4. Jede Veröffentlichung ist eine **Generation**: ein Verzeichnis mit allen Dateien und einem **Manifest**. Das Manifest enthält je Datei Pfad, Größe, SHA-256, Inhaltstyp und vorkomprimierte Varianten. `ppc-signer` signiert es mit Ed25519 und ML-DSA-65.
5. `ppc-sitegen` überträgt die Generation über TLS mit HMAC-signierter Anfrage an `ppc-pubd` auf der Edge-VM. `ppc-pubd` prüft die Signaturen, legt sie unter `gen/<nr>` ab, setzt `current` atomar um und schickt `reload` an den Admin-Socket von seda. Alte Generationen bleiben zum Zurückschalten erhalten.

## Layout-Vertrag

Seiten entstehen an drei Stellen: ppc-sitegen (statisch), ppc-edge (Konto, Kasse) und ppc-docgen (Belege). Damit alle gleich aussehen, gibt es **ein Rahmenlayout** mit festen Platzhaltern:

| Platzhalter | Inhalt |
|---|---|
| `kopf` | Logo, Navigation, Suche, Warenkorb-Symbol, Anmeldung |
| `brotkrumen` | Pfad |
| `inhalt` | eigentlicher Seiteninhalt |
| `pflicht` | Pflichtblöcke der Seite (siehe unten) |
| `fuss` | Impressum, AGB, Datenschutz, Widerruf („Vertrag widerrufen“), Versand, Zahlung, Barrierefreiheit, Siegel |
| `meta` | Titel, Beschreibung, kanonische URL, strukturierte Daten |

Die Templates sind askama (Rust, beim Bauen geprüft). Der Vertrag (Namen, Pflichtblöcke, CSS-Klassen) ist versioniert. Sollen Admin-App und CurdCMS später zusammenwachsen, wird die Template-Sprache auf **Liquid** umgestellt. Liquid gibt es für Rust und für .NET (Fluid, Scriban im Liquid-Modus). Der Vertrag bleibt dabei gleich.

## Pflichtangaben im Produkt-Template

Fehlt ein Pflichtfeld, veröffentlicht `ppc-sitegen` die Seite nicht und meldet das in der Admin-App.

| Block | Inhalt | Grundlage |
|---|---|---|
| Preis | Bruttopreis und Nettopreis; bei Aktion der niedrigste Preis der letzten 30 Tage; Rabatt je Zahlart | PrAG, § 9a PrAG |
| Lieferung | Lieferprognose, Liefergebiet, Versandkosten-Regel | § 4 FAGG |
| Produktsicherheit | Hersteller (Name, Marke, Post- und E-Mail-Adresse), ggf. verantwortliche Person in der EU, Produktkennung, Abbildung, Warnhinweise auf Deutsch | Art 19 GPSR |
| Energie | Energieetikett und Produktdatenblatt bei Monitoren | VO 2017/1369, VO 2019/2013 |
| Ladegerät | Piktogramm mit oder ohne Netzteil, Ladeetikett; Variante ohne Netzteil | RL 2022/2380 |
| Gewährleistung | harmonisierter Hinweis zur gesetzlichen Gewährleistung | RL 2024/825, DVO 2025/1960 |
| Haltbarkeitsgarantie | harmonisiertes Label, wenn der Hersteller eine Garantie gibt | RL 2024/825, DVO 2025/1960 |
| Software und Updates | Update-Zeitraum laut Hersteller; bei eigener Software die eigene Zusage | § 7 VGG |
| Kompatibilität | passende und nicht passende Produkte ([07](07-import-preis.md)) | Plan |
| Batterie und Altgerät | Hinweis auf Rücknahme, Datenlöschung und Entsorgung | EAG-VO, Batterienverordnung |
| Rücktritt | Hinweis, wenn eine Ausnahme gilt | § 18 FAGG |

Umweltaussagen nur mit Nachweis (UWG idF EmpCo-Umsetzung).

## Medien

| Medium | Format | Größe je Artikel (Schätzung) |
|---|---|---|
| Bilder | WebP und AVIF in zwei Größen (Vorschau 400 px, groß 1600 px), Original nur im Archiv | 2 bis 3 MB |
| 3D-Ansicht | GLB (glTF binär), komprimiert; Anzeige mit einem selbst gehosteten Viewer (`<model-viewer>`, Apache 2.0) | 2 bis 8 MB |
| Datenblätter | PDF | 0,5 MB |

Bei 1.000 Artikeln ergibt das **rund 5 bis 12 GB**. Medien ändern sich selten, Seiten oft. Deshalb laufen **zwei getrennte seda-Prozesse**:

| Prozess | Inhalt | Speicher | Reload |
|---|---|---|---|
| `seda-seiten` | HTML, CSS, JS, Schriften, Feeds | unter 500 MB | bis alle 5 Minuten |
| `seda-medien` | Bilder, 3D, PDFs | 5 bis 12 GB, beim Reload kurzzeitig doppelt | selten, gebündelt |

Ohne Laden bei Bedarf braucht die Edge-VM damit **etwa 32 GB Arbeitsspeicher** (O-18). Werden es deutlich mehr Medien, kommt seda 0.4 mit Laden bei Bedarf (siehe unten).

## seda: was für den Shop fehlt

Geprüft am Stand 0.2.3 (Konfigurationsschema 2). Heute lädt seda alle Dateien beim Start oder Reload in den Speicher und antwortet mit `200`, `404` oder `405`. Jede Antwort schließt die Verbindung.

### seda 0.3 (für den Start nötig)

| Nr. | Änderung | Warum | Aufwand |
|---|---|---|---|
| S-01 | **Keep-Alive** (HTTP/1.1 persistente Verbindungen) mit Leerlauf-Zeitlimit und Höchstzahl je Verbindung | Eine Produktseite lädt über 15 Dateien. Heute öffnet sedat für jede eine neue Verbindung zu seda. | M |
| S-02 | **ETag** (SHA-256 aus dem Manifest), `If-None-Match` → `304` | Browser und sedat laden unveränderte Dateien nicht neu | S |
| S-03 | **Cache-Control** je Pfadmuster (z. B. `immutable` für Dateien mit Hash im Namen, kurz für HTML) | heute fehlt jeder Cache-Header | S |
| S-04 | **Vorkomprimierte Varianten** (`.br`, `.gz`) nach `Accept-Encoding`, mit `Vary` | HTML, CSS, JS und Feeds werden 70 bis 85 % kleiner | S |
| S-05 | **Teilanfragen** (`Range`, `206`, eine Spanne) | große 3D-Dateien und PDFs; Abbruch und Fortsetzen | S |
| S-06 | **Signiertes Manifest**: nur Pfade aus dem Manifest, SHA-256-Prüfung beim Laden, Signaturen Ed25519 **und** ML-DSA-65 Pflicht | nur freigegebene Dateien werden ausgeliefert | M |
| S-07 | **Antwort-Header je Site** aus der Konfiguration: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, Permissions-Policy | sedat setzt keine Antwort-Header | S |
| S-08 | **MIME-Typen** überschreibbar: mindestens `.glb` (`model/gltf-binary`), `.avif`, `.webp`, `.woff2`, `.webmanifest`, `.mjs`, `.xml` | 3D und moderne Formate korrekt ausliefern | S |
| S-09 | **Größenlimit je Datei** zusätzlich zum Gesamtlimit | Schutz vor versehentlich großen Dateien | S |
| S-10 | **Landlock** (nur Lesezugriff auf die Generationsverzeichnisse) und **seccomp** wie in sedat | Härtung | M |
| S-11 | **Kennzahlen**: Anfragen, 304-Quote, Bytes, belegter Speicher, Reload-Dauer; als `status` am Admin-Socket und für Prometheus | Überwachung | S |
| S-12 | **Reload mit Wiederverwendung**: Dateien mit gleichem Hash aus der alten Generation übernehmen statt neu zu lesen | halbiert Speicherspitze und Dauer beim Reload | M |
| S-13 | **Pfade nur ASCII**: ppc-sitegen erzeugt nur Pfade aus `[a-z0-9/._-]`; seda dekodiert keine Prozent-Kodierung. Eine Regel im Manifest-Prüfer reicht. | Umlaute in Pfaden wären heute nicht erreichbar | S |

S = bis 2 Tage, M = 3 bis 5 Tage. Zusammen etwa **3 bis 4 Wochen** für eine Person mit KI-Unterstützung, einschließlich Tests.

### seda 0.4 (später, nur bei Bedarf)

| Nr. | Änderung |
|---|---|
| S-20 | Laden bei Bedarf je Root (`mode = "lazy"`) mit `openat2` und `RESOLVE_BENEATH` |
| S-21 | Speicherbudget mit Verdrängung der am längsten unbenutzten Einträge, Pinning |
| S-22 | Entladen nach Leerlaufzeit, Neuprüfung nach Höchstalter |
| S-23 | Single-Flight je Pfad, begrenzte Zahl gleichzeitiger Ladevorgänge |

### Konfiguration (Vorschlag seda 0.3)

```toml
schema_version = 3

[sites.seiten]
listen = "127.0.0.1:9081"

[[sites.seiten.roots]]
path = "/"
root = "/srv/ppcshop/seiten/current"
manifest = "manifest.json"
manifest_sig = "manifest.sig"
require_signed_manifest = true

[sites.seiten.headers]
"Content-Security-Policy" = "default-src 'self'; img-src 'self' https://medien.<shop>; connect-src 'self' https://konto.<shop>; form-action https://konto.<shop> https://kontakt.<shop>; frame-ancestors 'none'"
"Strict-Transport-Security" = "max-age=63072000; includeSubDomains; preload"
"X-Content-Type-Options" = "nosniff"
"Referrer-Policy" = "strict-origin-when-cross-origin"

[[sites.seiten.cache]]
pattern = "/assets/**"
cache_control = "public, max-age=31536000, immutable"

[[sites.seiten.cache]]
pattern = "/**"
cache_control = "public, max-age=60, must-revalidate"

[limits]
max_content_bytes = 536870912   # 512 MiB
max_file_bytes = 16777216       # 16 MiB

[publisher]
keys = ["/etc/seda/keys/sitegen.ed25519.pub", "/etc/seda/keys/sitegen.mldsa65.pub"]
```

## JavaScript

JavaScript ist erlaubt, selbst gehostet und ohne Framework. Formulare funktionieren auch ohne JavaScript (Post-Redirect-Get). Verwendet für:
- ALTCHA
- Passkeys (WebAuthn)
- Kundenpreise, Lagerstand, Lieferprognose
- 3D-Ansicht
- Zustell-PWA
- Komfort im Warenkorb und in der Suche

Die Content-Security-Policy erlaubt nur eigene Skripte, kein Inline-Skript.

## Preise auf statischen Seiten

1. Jede Preisveröffentlichung erzeugt die betroffenen Seiten neu, ausgeliefert binnen 5 bis 10 Minuten.
2. Warenkorb und Kasse rechnen immer neu aus PostgreSQL.
3. Hat sich ein Preis seit dem Seitenaufruf geändert, zeigt die Kasse den neuen Preis vor dem Bestellbutton.
4. Streichpreise nur mit dem 30-Tage-Tiefstpreis aus dem Journal.
5. Angemeldete Firmen sehen ihre Konditionen über `konto.<shop>/api/preise`; ohne JavaScript den Listenpreis.
