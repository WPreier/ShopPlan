# Unabhängige Prüfung der Fassung 1.0.4 und Umsetzung in 1.0.5

Prüfdokument mit eigener Nummerierung **RV-001 ff.** (keine Kollision mit den R-Nummern der Rechtstexte). Quelle: Prüfung der Fassung 1.0.4 durch ChatGPT im Auftrag von Wolfgang Preier, übergeben am 7.12.2026 um 23:16 Uhr. Bewertung und Umsetzung: Claude (Opus 5.5), Fassung 1.0.5 vom 7.12.2026.

Dieses Dokument ist **neu** und ändert das bisherige [Review 0.4.1](shopplan-review.md) nicht; jenes bleibt als historisches Dokument unverändert (Version 0.0.4).

## Gesamturteil der Prüfung

Nicht neu beginnen, sondern eine Korrekturfassung 1.0.5 erstellen. Bewertung (qualitativ): Geschäftsidee 9, Funktionsumfang 9, Unabhängigkeit 9, Sicherheitskonzept 8, Dokumentation 9, **logische Konsistenz 6, Wirtschaftlichkeit 5, Einfachheit des Betriebs 4, Realismus des Zeitplans 4**, Erweiterbarkeit 9 (von 10).

**Bewertung durch Claude:** Die Befunde sind fachlich richtig. Bei keinem Punkt halte ich die Prüfung für falsch. Wo ein Befund eine frühere Entscheidung von Wolfgang Preier ändert, ist die Umsetzung als **Empfehlung** markiert und die Entscheidung offen (O-78 bis O-84).

## Hauptbefunde

| Nr. | Fundstelle | Befund | Bewertung | Umsetzung in 1.0.5 |
|---|---|---|---|---|
| RV-001 | 08, 10 | „Keine Erstattung über Stripe/mPAY24“ widerspricht § 14 Abs 1 FAGG, sogar im Plugin-Protokoll verankert | zugestimmt | Plugin-Befehl `erstattung_anlegen`, Überweisung bevorzugt wenn vereinbart, gemeinsamer Abgleich, Guthaben nie Voraussetzung; O-49 erledigt (42 §1, 08, 01 F-11) |
| RV-002 | 05, 27, 32, O-58 | „PostgreSQL fällt nicht aus“ deckt Softwarefehler, Korruption, Migrationen, Bedienfehler nicht ab | zugestimmt | manueller, geübter Wechsel mit Schreibstopp, Abschottung und Generationsnummer (40); O-58 ersetzt |
| RV-003 | 06, 32 | RPO 0 durch WAL, Kette und Siegel nicht garantiert; „kein Datenverlust“ nicht prüfbar | zugestimmt | Wirkungstabelle, Fehlerdomänen D1–D4, Ausfallmodell F1–F6, Bestätigungsregel mit synchroner Replikation (40); Standort O-81 |
| RV-004 | 05, 08, 27 | Idempotenz in Redis für 24 h reicht für Zahlungen nicht | zugestimmt | dauerhafte UNIQUE-Bedingungen, Muster „beabsichtigt → unklar → abgleichen“ (40) |
| RV-005 | 06, 20, 22 | Löschung, lebenslange Akte und Aufbewahrung widersprechen sich; Pseudonym ≠ anonym; Backups | zugestimmt, **Entscheidung O-78** | drei Datenklassen, Fristen je Dokumentart, zehn Regeln, Löschregister (39) |
| RV-006 | 09 | QR zeigt Unangemeldeten Name, Adresse, Inhalt | zugestimmt | zwei Referenzarten, ohne Anmeldung keine Kundendaten, Übergabecode (41 §2, 09) |
| RV-007 | 14 | PQC überschätzt: Authentifizierung bleibt klassisch | zugestimmt | Tabelle je Schnittstelle; Let's-Encrypt-PQC keine Abhängigkeit (41 §3) |
| RV-008 | 09, 35 | Kostenlose Zustellung kann Deckungsbeitrag weit ins Minus drücken | zugestimmt (Regel bleibt) | drei Kalkulationsebenen, Deckungsbeitrag je Kunde, Aufgabe bei Minus (42 §2); Sätze O-83 |
| RV-009 | 13, 14, 32 | Passkey ≠ Transaktionssignatur, nicht gerätegebunden | zugestimmt, **Entscheidung O-82** | vier Admin-Stufen, Stufe 4 mit servergebundener Bestätigung, Hardware-Schlüssel, zweites Gerät, 24 h (41 §4) |
| RV-010 | 02, 14, 28 | Alte und neue Eingangsarchitektur gemischt; lokaler Klon von sedat-Teilen | zugestimmt | sedat einziger Eingang, keine öffentlichen Dienst-Ports, `sedat-kern` als versioniertes Crate (41 §1, 02, 00, README) |
| RV-011 | 17, 26, 31 | Zeitplan zu optimistisch | zugestimmt | Stufen nach Abnahmekriterien, Planwert = Modulwochen × 2 ≈ 44 Wochen (17) |
| RV-012 | 31, 32 | Restrisiken zu niedrig | zugestimmt | Bewertung „verhindert/erkennt/begrenzt/Prüfung/nicht umkehrbar“, Wirkung erst ab „getestet“ (41 §5) |
| RV-013 | 06 | Outbox hinterlässt Zwischenzustände | zugestimmt, **Entscheidung O-79** | Empfehlung: geschützte Funktion `journal.buchen()` in derselben Transaktion; sonst Zustandsregeln (40) |
| RV-014 | 06 | Hash-Format nicht exakt | zugestimmt | Byte-genauer Hash-Vertrag v1 mit Testvektoren (40) |
| RV-015 | 06 | Merkle-Baum als Ergänzung | zugestimmt | täglicher Merkle-Baum, Wurzel im Siegel (40) |
| RV-016 | 06, 37 | Öffentliche Prüfung ohne Hochladen | zugestimmt | Prüfpaket mit Manifest, Schlüsselhistorie, lokalem Prüfprogramm (40) |
| RV-017 | 12 | OSS 10 Jahre; ein Rechnungsdatenmodell | zugestimmt | Fristen je Art (39); Modell `beleg/1` mit getrennten Prüfungen (40) |
| RV-018 | 02 | Modularer Monolith mit isolierten Sicherheitsdiensten | zugestimmt | Komponententabelle (41 §1) |
| RV-019 | 05 | Redis eventuell weglassen | zugestimmt, **Entscheidung O-80** | Empfehlung: Start ohne Redis (41 §1, 05) |
| RV-020 | 35, 13 | Auftrag als lineare Folge; viele Admin-Masken | zugestimmt | Auftragsakte mit Teilzuständen, zentrale Aufgabenliste als Startseite (42 §6–7) |
| RV-021 | 32 | Zusätzliche Sicherheitsmaßnahmen | zugestimmt | SIC-01 bis SIC-12 (41 §6) |
| RV-022 | 16, 32 | Betreiber als Einzelrisiko | zugestimmt | Abwesenheitsbetrieb, Notfallhandbuch außerhalb RZ, zweiter Notfallzugang (41 §6) |
| RV-023 | 30, 36 | Git-Spiegel keine historische Sicherung; Konfig und Schema zu Versionen | zugestimmt | unveränderbare Stände, Konfig/Schema je Version (41 §6) |
| RV-024 | 36 | Release-Prüfung nach Versionsnummer statt Risiko; kein DB-Rückspielen; unbekannte Ereignisse | zugestimmt | Prüfung nach berührtem Bereich, `nur_information` (41 §7, 40, 36) |
| RV-025 | 31 | Simulator beweist Partnerverhalten nicht | zugestimmt | Teststufen T1–T3 (41 §8) |
| RV-026 | 33 | Statusfarben; fehlende Aktivität ≠ Fehler | zugestimmt | Grau, Blau, Probe-Testvorgänge, Zeitlimits (41 §9) |
| RV-027 | 34 | KI optional, strukturierte Prüfung, RAG, Datenschutz, Prompt-Injection | zugestimmt | 41 §10 |
| RV-028 | 24, recht | Rechtliche Nachprüfungen | zugestimmt | Tabelle 41 §11, Prüfpunkte V-25 bis V-38 (17) |
| RV-029 | 37 | „Digitaler Zwilling“ ist ein Anlagenverzeichnis; Status Grau | zugestimmt | Umbenennung, Status mit Datum und Quelle (42 §10, 37) |
| RV-030 | gesamt, review | Relative Links im Gesamtdokument falsch; altes Review nicht als historisch erkennbar | zugestimmt | `overview/erzeugen.sh` schreibt Pfade um, prüft Links und Versionen, markiert das alte Review als historisch |

## Kleinere Unstimmigkeiten

Alle zugestimmt; Korrektur je Zeile in [Kap. 42, Abschnitt 11](../docs/42-geschaeftsregeln-ablaeufe.md).

| Nr. | Fundstelle | Befund |
|---|---|---|
| RV-031 | 01, 19, O-38 | Miete/Leasing in alten Anforderungen |
| RV-032 | 03 | statische Seite mit altem Preis |
| RV-033 | 03, 23 | „ohne JavaScript“ gegen Passkeys/Zahlung |
| RV-034 | 04 | SameSite=Strict beim Zahlungsrücksprung |
| RV-035 | 04, 05 | zustandsändernde GET-Links |
| RV-036 | 05, 34, 35 | pgvector/pg_trgm nicht im Schema |
| RV-037 | 05, 09 | zwei QR-Referenzarten vermischt |
| RV-038 | 06 | Hash-Format (siehe RV-014) |
| RV-039 | 06 | Verkauf vor Vertragsschluss |
| RV-040 | 07 | Aufschlag = Marge |
| RV-041 | 07, 09 | günstigster gegen schnellster Distributor |
| RV-042 | 08 | 1.000 € je Warenkorb statt kumuliert |
| RV-043 | 08 | Zahlungsbestätigung = Geldeingang |
| RV-044 | 09 | Passkey als Geräte-ID |
| RV-045 | 09 | Druckkontrolle nur am Bild |
| RV-046 | 11 | SMTP `sent` als zugestellt |
| RV-047 | 12 | 7 Jahre für alles |
| RV-048 | 12 | PDF/A = E-Rechnung |
| RV-049 | 17 | Woche 0 nennt alte Planversion |
| RV-050 | 22 | GPS ohne DSFA |
| RV-051 | 26 | Gesamttest vor jedem Rollout gegen Kap. 36 |
| RV-052 | 26 | Apps im Gesamttest |
| RV-053 | 30 | Git-Spiegel als Sicherung |
| RV-054 | 33 | Proben ohne Überschneidungsschutz |
| RV-055 | 34 | KI ohne Personendaten, liest aber Mails |
| RV-056 | 35 | CSV nicht absicherbar (**O-84**) |
| RV-057 | 36 | Rückfalltest nach Versionsnummer |
| RV-058 | 37 | Bericht enthält eigenen Hash |
| RV-059 | 38 | Distributor als Lager |
| RV-060 | 07, 08 | Preislogik: ±5 % gegen Referenzpreis, Rabattreihenfolge und -arten, Mindestdeckungsbeitrag, Steuersätze, Angebote, Teillieferungen ([42](../docs/42-geschaeftsregeln-ablaeufe.md) §3) |

## Neue Ideen

In den [Erweiterungskatalog](../docs/43-erweiterungskatalog.md) übernommen, nicht in den Start.

| Nr. | Idee | Katalog |
|---|---|---|
| RV-061 | Produkt- und Sicherheitsausweis | X-01 |
| RV-062 | Rückruf-Assistent | X-02 |
| RV-063 | IT-Investitionsplanung | X-03 |
| RV-064 | Zustelltage nach Region | X-04 |
| RV-065 | Virtuelles Kundenlager | X-05 |
| RV-066 | Kundenakte zum Mitnehmen | X-06 |
| RV-067 | Konfigurationspass | X-07 |
| RV-068 | Geschäftssimulator | X-08 |

## Offene Entscheidungen aus dieser Prüfung

| Nr. | Frage | Empfehlung |
|---|---|---|
| O-78 | Löschregeln (Kap. 39) | freigeben |
| O-79 | Journal-Schreibweg | geschützte Datenbankfunktion |
| O-80 | Redis zum Start | weglassen |
| O-81 | Standorte D2/D3 | anderer Host und Speicher; Archiv außerhalb des RZ |
| O-82 | Admin-Sicherheit | vier Stufen |
| O-83 | Stundensatz, km-Satz, Mindestdeckungsbeitrag | 105 €/h, 0,50 €/km, 5 % |
| O-84 | CSV-Import als Entwurf | zulassen |

## Entscheidungen (Fassung 1.0.6)

Am 7.12.2026 um 23:31 Uhr hat Wolfgang Preier entschieden: O-78 Löschregeln wie Kapitel 39, O-79 Journal über geschützte Datenbankfunktion, O-80 kein Redis zum Start, O-82 vier Admin-Stufen. Offen sind O-81, O-83 und O-84.

## Prüfgrenzen

Die Prüfung war eine Text- und Spezifikationsprüfung des Gesamtdokuments 1.0.4 (laut Prüfer ohne Diagramme, Quellcode, SQL und vollständige Rechtsquellen). Die rechtlichen Aussagen in 1.0.5 sind Planungsannahmen; sie werden mit V-25 bis V-38 von Steuerberatung und Rechtsprüfung bestätigt.
