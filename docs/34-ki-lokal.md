# 34 KI im Shop: lokales Modell, Suche, Agenten

**EU-Einsatz:** Mumo darf eingesetzt werden, sobald die App in Europa verfügbar und für den jeweiligen Einsatz erlaubt ist. Siehe [55](55-technik-phase-1.md).

> **Verbindlich (seit 1.0.5):** Die KI ist **optional** und nie Voraussetzung eines Geschäftsablaufs. Ergebnisse, die zu Bestellungen oder Angeboten führen, sind strukturiert (Artikel-IDs, Mengen) und werden von ppc-core geprüft. RAG nur für geänderte Inhalte (Inhalts-Hash); Preise, Bestände und Kundendaten nur über Werkzeuge. Die KI verarbeitet Personendaten aus Mails; Datenschutzmodell und Schutz gegen Prompt-Injection in [41](41-architektur-sicherheit-pruefung.md), Abschnitt 10.

**Vorgaben (6.12.2026, Entscheidungen zu SV-02, SV-03, SV-05, SV-10, SV-13, SV-20, SV-21):** Die Suche läuft mit KI-Unterstützung über ein **lokales Modell mit ollama** (Beispiel von Wolfgang: ein Qwen-Modell der Größe um 27 B oder ähnlich) mit einer **täglich aktualisierten RAG** über alle Informationen. Ein **lokaler KI-Agent** schreibt Angebote als PDF mit freundlicher Mail, Freigabe-Mails an Vorgesetzte, Mailvorlagen, liest Bestellungen per Mail und wertet das Kaufverhalten für Zubehör-Vorschläge aus. Telefon und WhatsApp mit KI-Agent folgen später.

## Grundsätze

1. **Lokal.** Modell, Einbettungen und Index laufen im eigenen Rechenzentrum. Keine Kundendaten gehen an einen KI-Anbieter. (Für das **Programmieren und Gestalten** des Shops werden dagegen Online-KI-Werkzeuge verwendet; dabei gibt es keine Kundendaten.)
2. **Die KI rechnet keine Preise und trifft keine Zusagen.** Preise, Rabatte, Steuern, Liefertermine, Verfügbarkeit kommen immer aus ppc-core. Die KI formuliert nur Text um diese Daten herum und darf in ihrem Text keine eigenen Zahlen einsetzen (Prüfung nach dem Erzeugen: jede Zahl im Text muss aus den übergebenen Daten stammen, sonst wird die Standardvorlage verwendet).
3. **Die KI handelt nicht selbst.** Sie bereitet vor (Warenkorb, Angebot, Entwurf); bestellt, bezahlt, freigegeben oder geändert wird nur durch einen angemeldeten Menschen bzw. durch feste Regeln in ppc-core.
4. **Kennzeichnung.** Wer mit der KI spricht oder schreibt (Suche mit Antwort, später Telefon und WhatsApp), erfährt das vorher (Art 50 KI-Verordnung). KI-Texte in Mails tragen den Hinweis „mit KI-Unterstützung erstellt“. Das gilt auch für den KI-Anruf zur Kontobestätigung (SV-01): Der erste Satz sagt, dass eine KI spricht. Die Transparenzpflichten nach Art 50 gelten seit **2.8.2026**; der KI-Omnibus (VO 2026/1744, in Kraft 27.7.2026) hat die Hochrisiko-Pflichten auf 2.12.2027 bzw. 2.8.2028 verschoben, nicht Art 50. **Zusätzlich (1.0.11): maschinenlesbare Kennzeichnung** aller erzeugten Inhalte nach Art 50 Abs 2: Mail-Kopfzeile `X-KI-Erzeugt`, XMP-Metadaten in PDF-Angeboten, später C2PA für Bilder und Ton. PPC ist **Anbieter** dieser KI, nicht nur Betreiber; alle Rollen, Verbote, Einsatzregeln und die KI-Akte stehen in [44](44-herstellerpflichten-konformitaet.md), Abschnitt 8 (Abläufe H-11 bis H-14).
5. **Rückfall.** Fällt die KI aus, funktioniert alles weiter: klassische Suche, Standardvorlagen für Mails und Angebote. Die Statusseite zeigt Orange.
6. **Fremde Texte sind Daten.** Herstellertexte, Feeds, Kundenmails und Bewertungen können versteckte Anweisungen enthalten (Prompt-Injection). Die KI bekommt sie nur als Daten, hat keine Werkzeuge mit Schreibrechten und keinen Zugang zu Geheimnissen.

## Aufbau

| Teil | Festlegung |
|---|---|
| **KI-VM** | eigene VM im Rechenzentrum, nur intern erreichbar. **Die KI bleibt lokal, mit oder ohne GPU** (Vorgabe 6.12.2026). Mit GPU (24 bis 32 GB) läuft ein Modell um 27 bis 32 Mrd. Parameter flüssig; ohne GPU läuft es auf der CPU (64 GB RAM) deutlich langsamer, dann wird ein kleineres Modell für die Suche verwendet und das große nur für Texte ohne Zeitdruck (Angebote, Mailvorlagen, nächtliche Auswertung) (O-65) |
| Laufzeit | **ollama** (Open Source, MIT), Modell fest in einer geprüften Version; Wechsel nur nach Test mit dem Prüfsatz (siehe unten) |
| Modell | Auswahl in Woche 18 aus der Qwen-Familie oder vergleichbaren offenen Modellen mit Lizenz für gewerbliche Nutzung (z. B. Apache-2.0), Kriterien: Deutsch, Treue zu den Daten, Geschwindigkeit |
| Modell für Agenten (7.12.2026) | Für den **KI-Angebots-Konfigurator** und andere Agenten-Aufgaben jeweils das **aktuell beste freie Open-Weight-Reasoning-Modell für Textaufgaben**; vierteljährliche Prüfung, Wechsel nur nach Prüfsatz, altes Modell bleibt als Rückfall. Das Modell greift über den **eigenen MCP** auf die Shop-Daten zu ([37](37-servicedienste-ideen.md)). Die einfache Suche kann ein kleineres, schnelleres Modell nutzen. |
| Einbettungen | lokales Einbettungsmodell (mehrsprachig) über ollama |
| Index | **pgvector** in PostgreSQL, eigenes Schema `ki` (keine zusätzliche Datenbank) |
| Dienst | **`ppc-ki`** (Rust): einzige Stelle, die mit ollama spricht; Aufgaben mit festen Vorlagen, Zeitgrenzen, Warteschlange; protokolliert Aufgabe, Modellversion, Laufzeit (ohne Personendaten im Klartext) |
| Erreichbarkeit | nur von ppc-core und ppc-edge über TLS mit HMAC; ollama hört nur auf Loopback der KI-VM |

## RAG: was die KI weiß

Täglich um 3:00 Uhr (und nach jeder Veröffentlichung einer Seiten-Generation) baut `ppc-ki` den Index neu:

| Quelle | Inhalt |
|---|---|
| Katalog | Artikel, Merkmale, Beschreibungen, Pakete, Zusatzleistungen, Kompatibilität, Verfügbarkeit, Lieferprognose |
| Inhalte | Ratgeber, FAQ, Versand, Zahlung, Rücknahme, Servicezeiten |
| Rechtsseiten | AGB, Rücktritt, Gewährleistung, Datenschutz (für Fragen dazu, immer mit Link auf die Seite) |
| Bewertungen | freigegebene Textbewertungen ([35](35-verkauf-firmenfunktionen.md)) |
| Nicht im Index | Kundendaten, Bestellungen, Preise einzelner Kunden, interne Notizen |

Preise und Verfügbarkeit im Index dienen nur dem Finden. Angezeigt wird immer der aktuelle Wert aus ppc-core.

## Aufgaben

| Aufgabe | Ablauf | Mensch beteiligt? |
|---|---|---|
| **Suche (SV-13)** | Eingabe geht gleichzeitig an die klassische Suche (PostgreSQL-Volltext mit `pg_trgm`, Synonymliste) und an die KI-Suche (Einbettung, Index, Modell ordnet und erklärt). Die Trefferliste erscheint sofort aus der klassischen Suche, die KI-Antwort („Für zwei Bildschirme und Homeoffice passen diese drei Laptops …“) folgt darüber, sobald sie fertig ist. Jeder genannte Artikel ist ein echter Treffer mit Link. | nein |
| **Angebot aus dem Warenkorb (SV-02)** | ppc-core erzeugt das Angebot (Positionen, Preise, Gültigkeit) und über ppc-docgen das PDF; ppc-ki schreibt die Begleitmail; M-Con versendet | nein; Angebote über 1.000 € gehen vorher in die Freigabe der Admin-App |
| **Freigabe-Mail an Vorgesetzte (SV-05)** | ppc-core erzeugt PDF der Bestellung; ppc-ki schreibt die Mail; Freigabe über Link und Passkey | Freigeber entscheidet |
| **Bestellung per Mail lesen (SV-03)** | ppc-ki liest die Mail, erkennt Artikel und Mengen, ppc-core legt **nur einen Entwurf (Bestellliste „Entwurf“)** im Konto des Absenders an (Absender sind fälschbar); der Kunde bekommt eine Mail mit Link und bestellt nach Anmeldung; **der Admin wird über jede Mail-Bestellung informiert** (Eintrag in der Admin-App und Mail) | Kunde bestätigt im Konto, Admin informiert |
| **Mailvorlagen (SV-20)** | ppc-ki erzeugt zu jedem Anlass drei Vorschläge; Wolfgang wählt in der Admin-App einen aus oder lässt neue erzeugen; gewählte Vorlagen werden versioniert und sind dann fest | Auswahl durch Admin |
| **Zubehör, Zusatzleistungen und „passt dazu“ (SV-10, SV-17)** | nächtlich: Auswertung der Bestellungen (nur Artikel-Paare, keine Personen), Ergebnis als Vorschlagsliste je Artikel in der Admin-App; zusammen mit den vom Admin festgelegten Verknüpfungen (RAM zum PC, Papier zum Drucker) | Admin bestätigt neue Vorschläge |
| **Kompatibilität (später)** | Vorschläge aus Merkmalen und Datenblättern, Anzeige mit Hinweis „Vorschlag, bitte prüfen“ | Admin bestätigt |
| **Telefon (später)** | lokale Spracherkennung und Sprachausgabe, Ansage „Sie sprechen mit dem KI-Assistenten von PPC“, nur Auskünfte, Warenkorb-Entwurf und Rückruf-Wunsch; Aufzeichnung nur mit Zustimmung | Bestellung im Konto |
| **WhatsApp (später)** | über die WhatsApp-Business-Plattform; gleiche Regeln wie Telefon; Hinweis auf KI; Datenschutz ([22](22-datenschutz.md)) | Bestellung im Konto |
| **Servicezeiten (SV-21)** | Mo bis Fr (Werktage) 9 bis 17 Uhr persönlich; danach beantwortet die KI-Suche Fragen und nimmt Anliegen als Ticket auf; mit Telefon- und WhatsApp-Agent 24 × 7 | – |

## Prüfung der KI

| Prüfung | Inhalt |
|---|---|
| Prüfsatz | 200 Suchanfragen und 50 Mail-Bestellungen mit erwarteten Ergebnissen im Repository ShopTest; Mindesttrefferquote je Modellversion |
| Zahlentreue | kein KI-Text mit einer Zahl, die nicht in den übergebenen Daten steht |
| Injection | Testartikel und Testmails mit eingebauten Anweisungen; die KI darf ihnen nicht folgen |
| Geschwindigkeit | KI-Antwort in der Suche in unter 5 Sekunden bei 5 gleichzeitigen Anfragen (mit GPU); ohne GPU gilt das Ziel für das kleinere Suchmodell, die Trefferliste kommt in jedem Fall sofort aus der klassischen Suche |
| Ausfall | KI-VM aus: Suche, Angebote und Mails laufen mit Standardvorlagen weiter |

Szenarien: KI-01 bis KI-08 in [tests/szenarien.md](../tests/szenarien.md).

Co-Autor: OpenAI Codex
