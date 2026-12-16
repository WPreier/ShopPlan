# 03 Webseiten und seda

**Versionsbezug 16.12.2026:** Für den Eingang sedat ist 0.3.1 (d1f7d41) der geprüfte Quellstand. Ab 0.2.11 existieren Ratenlimits je Route. Ältere Angaben dokumentieren frühere Ausbaustände. Die aktive Version und Konfiguration vor Freigabe nachweisen. Das statische Backend seda wird separat versioniert.

> **Verbindlich (seit 1.0.5):** Verbindlich ist der Preis, den ppc-core in Warenkorb und Kasse berechnet; jede Seite trägt Preisversion und Zeitpunkt. „Ohne JavaScript“ gilt für Katalog, Suche, Warenkorb, Widerruf und Konto-Lesen (Progressive Enhancement); Passkeys, Zahlungsseiten und Zustellseite brauchen JavaScript ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 3 und 9).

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
| Lieferung | Lieferprognose, Liefergebiet, Versandkosten-Regel; Hinweis auf umweltfreundliche Lieferoptionen (eigene Zustellung mit Elektrofahrzeugen, Sammellieferung), nur mit belegbaren Angaben | § 4 FAGG idF VerbRÄG 2026 |
| Produktsicherheit | Hersteller (Name, Marke, Post- und E-Mail-Adresse), ggf. verantwortliche Person in der EU, Produktkennung, Abbildung, Warnhinweise auf Deutsch | Art 19 GPSR |
| Energie | Energieetikett und Produktdatenblatt bei Monitoren | VO 2017/1369, VO 2019/2013 |
| Ladegerät | Piktogramm mit oder ohne Netzteil, Ladeetikett; Variante ohne Netzteil | RL 2022/2380 |
| Gewährleistung | harmonisierter Hinweis zur gesetzlichen Gewährleistung | RL 2024/825, DVO 2025/1960 |
| Haltbarkeitsgarantie | harmonisiertes Label, wenn der Hersteller eine Garantie gibt | RL 2024/825, DVO 2025/1960 |
| Software und Updates | Update-Zeitraum laut Hersteller; bei eigener Software die eigene Zusage | § 7 VGG |
| Reparierbarkeit und Ersatzteile | Reparaturwert (falls vorhanden), Verfügbarkeit von Ersatzteilen und Reparaturanleitung laut Hersteller; Feld leer → Hinweis „keine Angabe des Herstellers“ | FAGG idF VerbRÄG 2026 (BGBl I 59/2026), RL 2024/825 |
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

Bei 1.000 Artikeln ergibt das **rund 5 bis 12 GB**. Medien ändern sich selten, Seiten oft. Deshalb laufen **zwei getrennte seda-Instanzen** (gleiches Programm, zwei Konfigurationen):

| Prozess | Inhalt | Speicher | Reload |
|---|---|---|---|
| `seda-seiten` | HTML, CSS, JS, Schriften, Feeds | unter 500 MB | bis alle 5 Minuten |
| `seda-medien` | Bilder, 3D, PDFs | 5 bis 12 GB, beim Reload kurzzeitig doppelt | selten, gebündelt |

Ohne Laden bei Bedarf braucht die Edge-VM damit **etwa 32 GB Arbeitsspeicher** (O-18). Beim Reload der Medien wird der Inhalt kurzzeitig doppelt gehalten; Medien werden deshalb gebündelt und selten veröffentlicht.

## seda: unverändert im aktuellen Stand

**Vorgabe (6.12.2026):** seda bleibt so, wie es auf GitHub steht, ohne Laden bei Bedarf und ohne Erweiterungen für den Shop. Geprüft am Stand **0.2.4** (Konfigurationsschema 2, Commit `0a866e1`). Die frühere Liste S-01 bis S-23 entfällt.

### Was seda 0.2.4 kann und wie der Shop es nutzt

| Eigenschaft von seda 0.2.4 | Nutzung im Shop |
|---|---|
| lädt alle Dateien beim Start oder Reload in den Speicher; Anfragen lesen nie vom Dateisystem | Seiten und Medien kommen vollständig aus dem RAM |
| mehrere Sites mit eigenen Ports in einem Prozess, ein gemeinsamer Reload | **zwei getrennte seda-Instanzen** (zwei systemd-Units, zwei Konfigurationen), damit ein Seiten-Reload alle 5 Minuten nicht jedes Mal die Medien neu lädt |
| Gesamtlimit `limits.max_content_bytes` (frei einstellbar) | Seiten: 512 MiB; Medien: 14 GiB |
| Reload fail-closed über Admin-Socket oder `SIGHUP` | ppc-pubd löst den Reload aus, nachdem es die neue Generation geprüft hat |
| nur Verbindungen von `trust.allowed_peers`, nur private Adressen | nur sedat darf zugreifen |
| MIME-Typ aus der Dateiendung (`mime_guess`), Textformate mit `charset=utf-8` | `.glb`, `.webp`, `.avif`, `.woff2`, `.webmanifest` werden in Woche 7 geprüft; Formate ohne passenden Typ werden nicht verwendet |
| Prometheus-Kennzahlen auf eigenem Loopback-Listener | Überwachung ([16](16-betrieb.md)) |
| gehärtete systemd-Unit mit Watchdog | übernommen |

### Was fehlt und wie der Shop damit umgeht

| Fehlt in seda 0.2.4 | Folge | Umgang ohne Änderung an seda |
|---|---|---|
| Keep-Alive zu sedat (jede Antwort schließt die Verbindung) | etwas mehr Last zwischen sedat und seda | bei bis zu 100 Bestellungen pro Tag unkritisch; Messung im Lasttest (Woche 16) |
| `ETag`, `Last-Modified`, `Cache-Control` | ohne Cache-Header laden Browser Dateien bei jedem Aufruf neu | **`Cache-Control` setzt sedat** über `response_headers` je Route (ab sedat 0.2.2): `/assets/` und `medien.ppcshop.online` mit Hash im Dateinamen `max-age=31536000, immutable`, HTML `max-age=60`. ETag und 304 fehlen weiterhin; unkritisch |
| Komprimierung (gzip, Brotli) | HTML, CSS und Feeds 3- bis 5-mal größer | HTML und CSS minimieren; Feeds für Preisportale bleiben unkomprimiert |
| Teilanfragen (`Range`) | große Dateien nur als Ganzes | keine Videos; 3D-Modelle unter 8 MB halten |
| Prüfung eines signierten Manifests | seda prüft keine Hashes | **ppc-pubd** prüft Signatur und Hashes, bevor es eine Generation freischaltet; seda sieht nur geprüfte Verzeichnisse (schreibgeschützt) |
| eigene Antwort-Header (CSP, HSTS, Referrer-Policy, Permissions-Policy) | – | **gelöst in sedat 0.2.1 bis 0.2.4** (`[security_headers]` und `response_headers` je Route, O-47 erledigt). Die CSP wird für den Shop angepasst: `form-action` auf `konto.ppcshop.online` und `kontakt.ppcshop.online`, `img-src` auf `medien.ppcshop.online`. Die dynamischen Dienste setzen ihre Header selbst. |
| Prozent-Kodierung in Pfaden | Pfade mit Umlauten wären nicht erreichbar | ppc-sitegen erzeugt nur Pfade aus `[a-z0-9/._-]` |

**O-47 erledigt (6.12.2026):** sedat setzt seit 0.2.1 HSTS, CSP, Permissions-Policy und Referrer-Policy am Eingang und seit 0.2.2 feste Antwort-Header je Route.

### Konfiguration (seda 0.2.4, Schema 2)

```toml
# /etc/seda/seiten.toml  (zweite Datei /etc/seda/medien.toml analog, Port 9082, 14 GiB)

**Versionsbezug 16.12.2026:** Für den Eingang sedat ist 0.3.1 (d1f7d41) der geprüfte Quellstand. Ab 0.2.11 existieren Ratenlimits je Route. Ältere Angaben dokumentieren frühere Ausbaustände. Die aktive Version und Konfiguration vor Freigabe nachweisen. Das statische Backend seda wird separat versioniert.
schema_version = 2

[sites.seiten]
listen = "127.0.0.1:9081"

[[sites.seiten.roots]]
path = "/"
root = "/srv/ppcshop/seiten/current"   # von ppc-pubd geprüft und umgeschaltet

[limits]
max_content_bytes = 536870912          # 512 MiB

[metrics]
enabled = true
listen = "127.0.0.1:9181"
```

Die genauen Schlüsselnamen werden in Woche 7 gegen `docs/CONFIG.md` von seda abgeglichen.

## JavaScript

JavaScript ist erlaubt, selbst gehostet und ohne Framework. Formulare funktionieren auch ohne JavaScript (Post-Redirect-Get). Verwendet für:
- ALTCHA
- Passkeys (WebAuthn)
- Kundenpreise, Lagerstand, Lieferprognose
- 3D-Ansicht
- Zustellseite
- Komfort im Warenkorb und in der Suche

Die Content-Security-Policy erlaubt nur eigene Skripte, kein Inline-Skript.

## Preise auf statischen Seiten

1. Jede Preisveröffentlichung erzeugt die betroffenen Seiten neu, ausgeliefert binnen 5 bis 10 Minuten.
2. Warenkorb und Kasse rechnen immer neu aus PostgreSQL.
3. Hat sich ein Preis seit dem Seitenaufruf geändert, zeigt die Kasse den neuen Preis vor dem Bestellbutton.
4. Streichpreise nur mit dem 30-Tage-Tiefstpreis aus dem Journal.
5. Angemeldete Firmen sehen ihre Konditionen über `konto.ppcshop.online/api/preise`; ohne JavaScript den Listenpreis.

Co-Autor: OpenAI Codex
