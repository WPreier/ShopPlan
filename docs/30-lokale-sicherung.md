# 30 Lokale Sicherung unabhängig von GitHub

> **Verbindlich (seit 1.0.5):** `git clone --mirror` allein ist keine historische Sicherung (er übernimmt Löschungen). Zusätzlich täglich inkrementelle, deduplizierte Sicherungen mit unveränderbaren Ständen, auch für Git-LFS, Releases, Build-Werkzeuge und Konfigurationen ([41](41-architektur-sicherheit-pruefung.md), Abschnitt 6).

**Vorgabe (6.12.2026):** GitHub kann den Zugriff auf das gesamte System ohne Warnung einseitig beenden und sperren. Deshalb werden der komplette Softwarestand, Planungsunterlagen, Zusatzdokumente, Rechtstexte, Programme, Skripte, Bilder und Videos **lokal auf dem persönlichen PC** von Wolfgang gespeichert und getrennt manuell gesichert.

## Was gespiegelt wird

| Bestand | Herkunft | Form auf dem PC |
|---|---|---|
| alle Repositories (ShopPlan, PPCShop, ShopTest, PPCBuErf, sedat, seda, tannbru, M-Con) | GitHub | `git clone --mirror`: **vollständige Geschichte**, alle Zweige und Tags; zusätzlich tägliche unveränderbare Stände (siehe oben) |
| Issues, Pull Requests, Releases mit Dateien, Wiki | GitHub-API | JSON-Export und Release-Dateien je Repository |
| fremde Abhängigkeiten | crates.io, NuGet, Maven/Gradle, Swift-Pakete | `cargo vendor` je Release, NuGet- und Gradle-Cache, Swift-Pakete als Quellarchiv: **der Build gelingt ohne Internet** |
| Programme | Release-Builds | signierte Binaries, MSIX, App-Pakete (APK/AAB, IPA-Archiv), SBOM, Prüfsummen |
| Planungsunterlagen, Zusatzdokumente | Drive-Ordner ShopPlan und PPCShop | Drive-Dateien als Original und als Export (Google Docs als .docx und .md) |
| Rechtstexte | `recht/texte` (EUR-Lex, RIS) | Dateien mit `MANIFEST.tsv` |
| Bilder, 3D-Modelle, Videos | Medien-Originale | Ordner `medien/` mit Prüfsummenliste |
| Werkzeuge | Rust-Toolchain, .NET SDK, Typst, Valhalla-Abbild | Installationspakete in fester Version |
| Konfiguration der Produktion | Betriebsrepository (privat) | **nur verschlüsselt** (siehe unten) |

## Ablauf

| Schritt | Umsetzung |
|---|---|
| Werkzeug | PowerShell-Skript `ppc-spiegel.ps1` im Repository PPCShop (`werkzeuge/`), läuft per Aufgabenplanung täglich und auf Knopfdruck |
| Ziel | ein eigener Ordner auf dem PC, z. B. `D:\PPC-Spiegel\` mit Unterordnern je Bestand |
| Git | `git remote update` in jedem Spiegel; neue Repositories aus einer Liste in `spiegel.toml` |
| Drive | über Google Drive für den Desktop (lokale Kopie) oder rclone; danach Prüfsummenliste |
| Protokoll | `spiegel.log` mit Datum, Uhrzeit, Bestand, Ergebnis, Anzahl Dateien, Prüfsumme der Liste |
| Prüfung | monatlich: aus dem Spiegel **ohne Internet** einen Release bauen und mit der veröffentlichten Prüfsumme vergleichen (reproduzierbarer Build) |
| Getrennte Sicherung | manuell durch Wolfgang auf externe Datenträger (mindestens zwei, einer außer Haus) |
| Warnung | schlägt die tägliche Spiegelung fehl oder ist sie älter als 3 Tage, meldet die Statusseite intern Orange ([33](33-ueberwachung-statusseite.md)) |

## Schutz

| Punkt | Festlegung |
|---|---|
| PC | BitLocker mit TPM und PIN; Spiegel-Ordner nur für Wolfgangs Konto lesbar |
| Externe Datenträger | verschlüsselt (BitLocker To Go oder VeraCrypt), Schlüssel getrennt aufbewahrt |
| Inhalt | Code, Plan und Rechtstexte sind ohnehin öffentlich. Vertraulich sind nur die Konfiguration der Produktion, Medien mit Personen und Zugangsdaten; sie liegen nur verschlüsselt im Spiegel (age-Datei bzw. Passwortsafe) |
| Geheimnisse | Schlüssel von ppc-signer und Zugangsdaten **nicht** im Spiegel, sondern getrennt wie in [16](16-betrieb.md) |

## Wenn GitHub sperrt

| Schritt | Dauer |
|---|---|
| Spiegel als neue Quelle: auf einem eigenen Git-Server (z. B. Forgejo als VM im eigenen Rechenzentrum) oder bei einem anderen Anbieter (z. B. Codeberg) anlegen und alle Spiegel hochladen | Stunden |
| CI aus dem Spiegel: Build-Skripte laufen auch lokal; sie hängen nicht von GitHub Actions ab | sofort |
| Veröffentlichung: die Transparenzseite ([29](29-transparenz-cra.md)) und die Releases liegen ohnehin auf dem eigenen Server | sofort |
| Verweise anpassen: Link auf das Repository in Shop, App und `security.txt` | 1 Tag |

**Regel ab Woche 1:** Kein Teil des Systems darf nur über GitHub funktionieren. Die CI-Schritte sind Skripte im Repository, GitHub Actions ruft sie nur auf. Kein Dienst der Produktion lädt zur Laufzeit etwas von GitHub.

Szenarien: SPI-01 bis SPI-03 in [tests/szenarien.md](../tests/szenarien.md).
