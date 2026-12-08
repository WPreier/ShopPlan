# N-02 Geschäftsjournal in derselben Transaktion mit hybriden Post-Quanten-Siegeln

Teil des Förder-Baukastens ([Übersicht](README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 06](../docs/06-journal.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md).

## 1. Kurzfassung

Jeder Geschäftsvorfall eines Kleinunternehmens (Wareneingang, Verkauf, Rechnung, Zahlung, Rückgabe) wird **in derselben Datenbank-Transaktion** wie der Vorgang selbst in ein unveränderliches Journal geschrieben. Die Einträge sind mit SHA-256 verkettet, täglich in einem Merkle-Baum zusammengefasst und mit **zwei Unterschriften** gesiegelt: einer klassischen (Ed25519) und einer, die auch gegen künftige Quantenrechner standhält (ML-DSA-65 nach FIPS 204). Kunden, Steuerprüfer und Gutachter können mit einem quelloffenen Prüfprogramm **lokal** nachprüfen, dass ein Beleg zum veröffentlichten Tagesstand gehört, ohne andere Daten zu sehen.

## 2. Problem

- Buchhaltung und Abgabenordnung verlangen, dass Aufzeichnungen nicht so verändert werden, dass der ursprüngliche Inhalt nicht mehr feststellbar ist (§ 131 [AT-BAO], § 190 [AT-UGB]). Kleinunternehmen erfüllen das meist nur durch das Vertrauen in eine Software eines Anbieters.
- Zwei Speicherorte (Geschäftsdaten hier, Protokoll dort) erzeugen Zwischenzustände: Vorgang gespeichert, Protokoll fehlt – oder umgekehrt.
- Signaturen, die heute geleistet werden, müssen Belege **7 bis 10 Jahre** tragen (Aufbewahrung, OSS 10 Jahre, [Kap. 39](../docs/39-datenklassen-loeschung.md)). NIST hat 2024 die ersten Post-Quanten-Standards veröffentlicht [T-01], [T-02], [T-03], weil klassische Verfahren langfristig gefährdet sind.

## 3. Stand der Technik

- **Manipulationsevidente Datenbanken** gibt es quelloffen, z. B. immudb (Apache-2.0) [T-33]. Sie sind ein **eigenes** System neben der Geschäftsdatenbank, also wieder zwei Speicherorte.
- **Transparenz-Logs** mit Merkle-Bäumen sind seit Certificate Transparency bewährt [T-13], [T-38].
- **PostgreSQL** bietet geschützte Funktionen mit Rechtetrennung (`SECURITY DEFINER`) [T-11].
- **Post-Quanten-Signaturen** sind standardisiert (ML-DSA, FIPS 204 [T-02]); ihr Einsatz in Belegen kleiner Unternehmen ist uns nicht bekannt.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Shop- oder Warenwirtschaftssysteme mit Journal in derselben Transaktion, Hash-Kette, täglichem Merkle-Siegel, hybrider Ed25519/ML-DSA-Signatur und lokalem Prüfprogramm für Kunden) ist uns **keine** Umsetzung bekannt, die diese Teile verbindet.

## 4. Lösung

1. `journal.buchen(antrag)` ist die einzige Schreibstelle, Eigentum der Rolle `ppc_ledger`; die Anwendung darf nur aufrufen, nicht ändern oder löschen.
2. Gleiche Transaktion: scheitert das Journal, scheitert der Vorgang. Es gibt keinen Postausgang und keine Zwischenzustände.
3. **Hash-Vertrag** Version 1: genau festgelegte Bytefolge mit Domänentrenner, Nutzdaten kanonisch nach RFC 8785 [T-39], Beträge als ganze Cent, keine Personendaten im Klartext; Testvektoren im Repository.
4. **Tagessiegel:** Merkle-Wurzel über alle Belege des Tages, signiert mit Ed25519 [T-05] **und** ML-DSA-65 [T-02], abgelegt in einem WORM-Speicher mit Objektsperre und öffentlich gemacht.
5. **Prüfpaket** zu jedem Beleg: Original, getrenntes signiertes Manifest mit Merkle-Beweis, Schlüsselhistorie, Prüfprogramm `ppc-pruefen` (Programm und Browser-Version, die lokal rechnet).
6. Vorwärtsverträglichkeit: unbekannte neuere Ereignisse werden mitgeprüft, nie verworfen; Rückfall auf ältere Programmversionen ohne Bruch der Kette.

Grafik: [Schutz des Journals](../diagramme/06_journal_integritaet.png).

## 5. Was daran neu ist

1. Unveränderlichkeit **in** der Geschäftsdatenbank und **in derselben Transaktion**, ohne zweites System.
2. **Hybride Siegel** (klassisch + Post-Quanten) für kaufmännische Belege eines Kleinstunternehmens.
3. **Merkle-Beweis je Beleg** für Kunden: Nachprüfbarkeit ohne Offenlegung fremder Daten.
4. Ein **veröffentlichter Hash-Vertrag** mit Testvektoren, damit Dritte eigene Prüfprogramme schreiben können.

## 6. Nutzen

- **Steuerprüfung und Gericht:** nachprüfbare Unveränderlichkeit statt Vertrauen.
- **Kunden:** prüfbare Rechnungen und Berichte.
- **Andere Kleinstunternehmen:** übertragbar auf jede PostgreSQL-Anwendung; das Muster braucht keine Spezialdatenbank.
- **Europa:** praktische Erprobung von Post-Quanten-Signaturen im Alltag kleiner Firmen.

## 7. Reifegrad und Arbeitspakete

TRL heute **3** (Vertrag, Datenmodell, Testvektoren festgelegt), Ziel **7** [T-30].

| Arbeitspaket | Aufwand | Abnahme |
|---|---|---|
| `journal.buchen()`, Rollen, Hash-Vertrag, Testvektoren | Woche 2 des Plans | JOU-Szenarien, Testvektoren in drei Programmen gleich |
| ppc-signer (Ed25519 + ML-DSA-65), Tagessiegel, WORM | Woche 2 | Siegel prüfbar mit unabhängiger Bibliothek |
| Merkle-Beweise und `ppc-pruefen` (Programm + Browser) | 1 Woche | Kunde prüft eine Rechnung offline |

## 8. Risiken und Grenzen

- Das Journal beweist **Unverändertheit**, nicht **Richtigkeit** der Eingabe.
- Bibliotheken für ML-DSA sind jung; Auswahl und Prüfung in Woche 2; Schlüsselwechsel ist im Vertrag vorgesehen (Schlüsselhistorie).
- Ein qualifizierter Zeitstempel (O-21) ist zusätzlich geplant und kostet laufend.

## 9. Offenheit

Apache-2.0; Hash-Vertrag und Testvektoren CC0. `ppc-pruefen` ist bewusst ohne Abhängigkeit vom Shop nutzbar.

## 10. Verweise

Kapitel [06](../docs/06-journal.md), [40](../docs/40-ausfallmodell-integritaet.md), [14](../docs/14-sicherheit-pqc.md), [41](../docs/41-architektur-sicherheit-pruefung.md). Quellen: [AT-BAO], [AT-UGB], [T-01], [T-02], [T-03], [T-05], [T-11], [T-13], [T-33], [T-38], [T-39].
