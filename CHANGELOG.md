# Änderungen

## 0.4.1 – 2026-12-05

- `recht/herunterladen.ps1`: Abbruch „Datei wird von einem anderen Prozess verwendet“ behoben (Sync-Client von Google Drive sperrt MANIFEST.tsv). Manifest wird jetzt einmal am Ende über eine Temp-Datei geschrieben, gesperrte Zugriffe werden wiederholt, ein Manifestfehler löscht keine Downloads mehr. Läuft mit Windows PowerShell 5.1, vorhandene Dateien werden übersprungen (`-Erneut` lädt neu).
- `recht/herunterladen.sh`: gleiche Logik (Überspringen, `--erneut`, Manifest am Ende).

## 0.4 – 2026-12-05

- **Datenbank und Cache:** PostgreSQL statt Microsoft SQL Server, Redis als Cache (Valkey gleichwertig). Begründung in `docs/05`.
- **Journal-Schutz:** Rollen, Trigger und Event-Trigger, auf PostgreSQL 16 geprüft.
- **Zahlung:** Stripe zusätzlich zu Mollie, gemeinsamer Zahlungsadapter, EPC-QR-Überweisung, Vergleich österreichischer Anbieter.
- **Zustell-App:** PWA statt .NET MAUI (JavaScript ist erlaubt).
- **Support:** Tickets, Mails, Auftrags- und Sendungsverfolgung, optionaler KI-Assistent mit Kennzeichnung.
- **MCP:** `ppc-mcp` (öffentlich) und `ppc-test-mcp` (nur Staging).
- **Tests:** vollständiges Testkonzept, Szenarienkatalog, Testclient, KI-Prüfprompt.
- **Recht:** Rechtsregister mit neuen Pflichten (GPSR, Ladegerät, EmpCo, Widerrufsbutton ab 1.10.2026, CRA, PHG 2026, Paketsteuer nicht anwendbar) und Download-Skripten für die Originaltexte.
- **BMD:** BuErf-Spezifikation mit PDF-Verknüpfung, Entwurf der BuErf-Brücke.
- **Zertifikate:** Umstieg auf Merkle Tree Certificates von Let's Encrypt (2027). sedat-PQC wird von PPC umgesetzt.
- **Plan:** Umsetzung in 12 Modulwochen mit Vorlaufpunkten bei Partnern; Sicherheitsprüfung durch PPC.

## 0.3 – 2026-12-05

Eigenbau mit SQL Server, Valkey, MAUI-Zustell-App (archiviert unter `archiv/`).

## 0.2 – 2026-12-05

Shopware 6 CE mit eigenen Kerndiensten (Google Drive, verworfen).

## 0.1 – 2026-12-04

Odoo mit KI-Hilfsmodul (verworfen).
