# N-06 Realistische Simulatoren für EBICS-Bank und Paketdienst mit gesteuerter Uhr

Teil des Förder-Baukastens ([Übersicht](README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 31](../docs/31-schnittstellentests-risiko.md); Code im Repository ShopTest [E-02].

## 1. Kurzfassung

Zahlungen und Versand sind die Stellen, an denen ein Shop Geld verliert, wenn etwas schiefgeht. Testen ist schwer: Banken bieten selten Testzugänge, Paketdienste nur eingeschränkte. ShopTest enthält zwei quelloffene Simulatoren in Rust: eine **virtuelle EBICS-Bank** (Kontoauszüge camt, Lastschriften und Überweisungen pain, Rückgabecodes wie im Standard, doppelte Einreichung, Rücklastschriften) und einen **virtuellen Paketdienst** (Anmeldung mit OAuth, Sendungen mit Idempotenzschlüssel, Etiketten, Statusmeldungen per Webhook, Retouren, Abrechnung, Störungen). Beide haben eine **Steuer-Schnittstelle**, mit der Tests Fehler einschalten und die **Uhr vorstellen** – Fristen von Wochen laufen in Sekunden ab.

## 2. Problem

Rückfälle (Kap. 47) wie „Webhook kommt nie“, „Bank lehnt Datei ab“, „Paketdienst antwortet nicht beim Anlegen“ lassen sich gegen echte Partner kaum gezielt erzeugen. Ohne Tests bleiben sie Papier.

## 3. Stand der Technik

- EBICS ist ein Standard für die Datenübertragung zwischen Firmen und Banken, verbreitet unter anderem in Deutschland, Frankreich, der Schweiz und Österreich [T-17], mit Nachrichten nach ISO 20022 [T-18].
- GNU Taler entwickelt LibEuFin mit `libeufin-bank`, `libeufin-nexus` (EBICS-Client) und `libeufin-ebisync` [T-34], [T-35].
- Für Paketdienste gibt es Sandboxes der jeweiligen Anbieter, nicht als offene, steuerbare Simulatoren.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene, steuerbare Simulatoren einer EBICS-Bankgegenstelle und eines Paketdienstes mit Fehlereinspielung und gesteuerter Uhr für Shop-Tests) ist uns keine Kombination dieser Art bekannt.

## 4. Lösung

- `sim/kern`: gemeinsame Uhr, Fehlerprofile, Steuer-API.
- `sim/ebics`: Bank mit Konten, camt.053/054, pain.001/008, pain.002, Rückgabecodes laut Standard, doppelte MsgId technisch angenommen und fachlich abgewiesen (DU01).
- `sim/paket`: OAuth-Token, Bearer-Prüfung, 503-Störungen, Ratenbegrenzung mit Retry-After, Sendungen mit Idempotency-Key (409 bei anderem Inhalt), Etikett als PDF, Tagesabschluss, Statusfolgen mit doppelten und vertauschten Webhooks, Retouren, Paketshops, Abrechnung.
- 42 automatische Tests grün (SIM-01 bis SIM-16), Stand 8.12.2026.

## 5. Was daran neu ist

1. **Fehler als Funktion**: jede dokumentierte Störung ist per Steuer-API gezielt auslösbar.
2. **Gesteuerte Uhr** über beide Simulatoren, damit Fristen (Vorkasse 3 Werktage, Mahnung 35 Tage) im Test ablaufen.
3. **Gleiche Rückgabecodes wie im Original**, damit der Shop-Code ohne Änderung gegen die echte Bank läuft.

## 6. Nutzen

Jeder kleine Händler, der EBICS oder einen Paketdienst anbindet, kann seine Rückfälle testen, bevor echtes Geld fließt. Grundlage für die Szenarien RF-01 bis RF-20.

## 7. Reifegrad und Arbeitspakete

TRL heute **4** (im Labor validiert, Tests grün), Ziel **7** nach Abgleich mit echter Bank und echtem Paketdienst (2027, O-14, O-15) [T-30].

## 8. Risiken und Grenzen

Ein Simulator ist nur so gut wie seine Vorlage; Abweichungen zum echten Partner werden im Abnahmetest (Teststufe T3) gesucht und nachgezogen. Kryptografie der EBICS-Schlüssel ist vereinfacht (README im Repository).

## 9. Offenheit

Apache-2.0, Repository ShopTest.

## 10. Verweise

Kapitel [31](../docs/31-schnittstellentests-risiko.md), [08](../docs/08-zahlung.md), [09](../docs/09-lieferung.md), [47](../docs/47-ablaeufe-rueckfaelle.md) §20. Quellen: [T-17], [T-18], [T-34], [T-35], [E-02].
