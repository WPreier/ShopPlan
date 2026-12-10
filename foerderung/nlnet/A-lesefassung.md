# NLnet-Antrag A, Fassung 2: Lesefassung auf Deutsch

> **HINFÄLLIG seit 10.12.2026 (Plan 1.0.24, O-103):** NLnet nimmt keine KI-gestützten Anträge und Entwicklungen an [T-46]. Diese Datei bleibt nur als Archiv; Textteile dürfen für FLOSS/fund oder andere Programme weiterverwendet werden.

Stand 9.12.2026 (Plan 1.0.23). Zum Durchlesen in Ruhe. Der einzureichende englische Text steht in [A-restack-pqc-journal.md](A-restack-pqc-journal.md). Frist: **3. Jänner 2027, 12:00 MEZ**, Programm **NGI Zero Restack** [T-40].

## 1 Worum es geht, in drei Sätzen

Kleine Firmen müssen Aufzeichnungen 7 bis 10 Jahre unverändert aufbewahren und können das heute nur glauben, nicht beweisen. Unser Journal macht PostgreSQL selbst fälschungssicher und versiegelt es täglich doppelt (klassisch Ed25519 und quantensicher ML-DSA-65), mit qualifiziertem Zeitstempel und unlöschbarer Ablage. Der neue Dienst **PPC-Seals** (`seals.ppc.at`) öffnet das für alle: Kunden schicken nur Hashes und bekommen je Dokument einen Nachweis, den jeder ohne PPC prüfen kann.

## 2 Was gegenüber Fassung 1 neu ist

| Punkt | Fassung 1 (Plan 1.0.15) | Fassung 2 (jetzt) | Warum |
|---|---|---|---|
| Umfang | nur das Journal im Shop | Journal **und** offener Siegeldienst PPC-Seals | Entscheidung O-102 (9.12.2026, 23:31) |
| Stand des Codes | „wird gebaut“ | großer Teil **schon gebaut** (PPCShop 0.3) | ehrlich angeben: NLnet fördert nur Arbeit, die noch zu tun ist |
| Betrag | 30.000 € (400 h) | **45.000 € (600 h)** | mehr Umfang, aber unter der Grenze von 50.000 € für den ersten Antrag [T-43] |
| Repositories | „pq-journal“ (Arbeitstitel) | `ppc-sealservice`, `PPCShop`, `ShopPlan` | existieren und sind öffentlich |
| Formate | eigenes Format | offene Formate der Transparenz-Logs (C2SP tlog-tiles, Checkpoints, signierte Notizen) | Gutachter mögen Wiederverwendung; fremde Werkzeuge können unser Log lesen |
| Neuheiten | Journal in derselben Transaktion, hybride Siegel | dazu: hybride Signatur in signierten Notizen (Vorschlag an C2SP), Nachweise, die Jahrzehnte halten (Erneuerung vor Schwächung der Verfahren), Anker in Rekor und Bitcoin | stärkt „technische Exzellenz“ (30 % der Bewertung) |

## 3 Die Arbeitspakete auf Deutsch

| Paket | Inhalt | Stunden | Betrag |
|---|---|---|---|
| T1 | Journal als Paket für jede PostgreSQL-Anwendung, nicht nur den Shop | 64 | 4.800 € |
| T2 | Prüfprogramm im Browser (WebAssembly), offline, auch am Handy | 72 | 5.400 € |
| T3 | zweites Prüfprogramm in Go, gegenseitige Kontrolle in der CI | 40 | 3.000 € |
| T4 | Transparenz-Log des Dienstes in Standardformaten, Checkpoints mit zusätzlicher ML-DSA-Signatur | 80 | 6.000 € |
| T5 | Schnittstelle des Dienstes: Mandanten, Hashes einreichen, Nachweis je Hash | 64 | 4.800 € |
| T6 | unabhängige Anker (Sigstore Rekor, OpenTimestamps) und fremde Zeugen | 56 | 4.200 € |
| T7 | Nachweise, die Jahrzehnte halten: Zeitstempel und Signaturen rechtzeitig erneuern | 64 | 4.800 € |
| T8 | Schlüssel: nur über Tang entsperrbar, Schlüsselgeschichte versiegelt, Wechsel und Notfall geübt | 48 | 3.600 € |
| T9 | Robustheit: Fuzzing aller Leser, wöchentlicher Sicherheitsbericht nach CRA | 56 | 4.200 € |
| T10 | Doku, Pakete, Anleitungen, Korrekturen nach dem NGI-Sicherheitsaudit | 56 | 4.200 € |
| **Summe** | | **600** | **45.000 €** |

Vier Meilensteine, jeder wird nach Fertigstellung ausgezahlt; Laufzeit etwa 8 Monate neben dem Shop.

## 4 Was schon gebaut ist (nicht beantragt)

Hash-Vertrag v1 mit 20 Testvektoren, Journal-Modul in PostgreSQL, tägliche Merkle-Siegel mit Ed25519 + ML-DSA-65, Signierdienst mit HMAC, Zeitstempel-Client (RFC 3161) mit voller Prüfung, WORM-Ablage, unabhängiges Prüfprogramm mit anderer Krypto-Bibliothek, Simulatoren für alle Gegenseiten, Sicherheitsbericht, Log-Kern von PPC-Seals. Das zeigt den Gutachtern, dass das Vorhaben machbar ist, und zählt als Eigenleistung.

## 5 Was du prüfen oder eintragen musst

| Nr. | Punkt |
|---|---|
| 1 | «Jahr» der Firmengründung, Kontakt, Organisation (Einzelunternehmen, O-96) |
| 2 | Ob der Satz zu einem späteren **kostenpflichtigen Angebot** von PPC-Seals so passt (er steht unter „other funding sources“; NLnet verlangt offene Ergebnisse, ein Betrieb gegen Entgelt ist erlaubt, solange Software und Formate frei bleiben) |
| 3 | Betrag 45.000 € und Laufzeit 8 Monate neben dem Shop: realistisch für dich? |
| 4 | KI-Offenlegung: Text so in Ordnung? |
| 5 | Vor dem Absenden: alle Zeichenzahlen (stehen unter jedem Feld) und die Links prüfen |

## 6 Abgrenzung zu den anderen Anträgen

B (CodeSupply) betrifft SBOM und VEX, C (Restack) die Simulatoren (jetzt auch Zeitstempel, WORM, Signierdienst). Der FFG-Antrag betrifft die Abläufe des Shops. Jede Stunde gehört genau einem Antrag (Zeiterfassung je Paket, z. B. `NLnet-A/T4`).
