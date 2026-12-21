# 29 Öffentliche Transparenz- und CRA-Seite, Lizenz

**Vorgabe (6.12.2026):** Für den Cyber Resilience Act gibt es eine eigene Seite, die jeder einsehen kann. Alle diese Informationen sind Open Source und gemeinfrei, ohne Einschränkung und **ohne Anmeldung** sichtbar. Das gilt auch für alle rechtlich relevanten Texte (dort nur als **Verweis auf den Ursprung**), für alle sonstigen Kennzeichnungen und Produktsiegel und für die **komplette Update-Aufzeichnung**, die auch in GitHub mitgeführt wird.

## Ort und Form

| Punkt | Festlegung |
|---|---|
| Adresse | `www.ppcshop.at/offen/` (statisch über sedat-web und seda), Link „Offenheit und Sicherheit“ im Fuß jeder Seite und in der App |
| Anmeldung, Cookies | keine |
| Quelle | Verzeichnis `oeffentlich/` im Repository PPCShop; ppc-sitegen erzeugt daraus die Seiten bei jedem Release |
| GitHub | derselbe Inhalt liegt im Repository und ist dort ohne Anmeldung lesbar; zusätzlich in der lokalen Sicherung ([30](30-lokale-sicherung.md)) |
| Lizenz der Inhalte | **CC0 1.0** (gemeinfrei), auf jeder Seite angegeben (O-44) |
| Maschinenlesbar | jede Liste zusätzlich als JSON; Update-Aufzeichnung zusätzlich als Atom-Feed |
| Signatur | jede Fassung der Seite ist Teil der signierten Seiten-Generation; das Manifest mit Ed25519 und ML-DSA-65 ist abrufbar |

## Inhalt

| Bereich | Inhalt | Quelle |
|---|---|---|
| **Hersteller** | Name, Anschrift, Kontakt für Sicherheitsmeldungen, UID; Rolle von PPC als Hersteller der eigenen Software und Händler der Hardware | Impressum |
| **Produkte mit digitalen Elementen** | Liste aller eigenen Software-Produkte (Shop-Dienste, installierbare Web-App, später PPC-App iOS/Android, Admin-App, Software-Abos) mit Version, Zweck, **Support-Zeitraum** (Datum, bis zu dem Sicherheitsupdates garantiert sind) | `oeffentlich/produkte.toml` |
| **Schwachstellen melden** | Meldeweg, Verschlüsselung der Meldung (öffentlicher Schlüssel), Antwortzeiten, Regeln der koordinierten Offenlegung, Danksagungen | `SECURITY.md`, `/.well-known/security.txt` (RFC 9116) |
| **Sicherheitshinweise** | jede behobene Schwachstelle mit Datum, betroffenen Versionen, Schwere, Abhilfe; maschinenlesbar als CSAF 2.0 | `oeffentlich/hinweise/` |
| **SBOM** | je Release und Produkt als CycloneDX (JSON), signiert; dazu VEX (OpenVEX, CSAF), SLSA-Herkunft und öffentlicher Teil der Sicherheitsakte ([46](46-lieferkette-sicherheitsnachweise.md)) | CI, `ppc-nachweis` |
| **Update-Aufzeichnung** | **jedes** Release jedes Produkts: Datum und Uhrzeit, Version, Änderungen, Sicherheitsrelevanz, Prüfsumme, Signatur, Link auf den Git-Stand; dazu jede Änderung der Konfiguration der Produktion, die Kunden betrifft (z. B. neue TLS-Gruppen), ohne Geheimnisse | `CHANGELOG.md` je Komponente, Release-Protokoll von ppc-pubd |
| **Konformität** | sobald nötig (ab 11.12.2027): EU-Konformitätserklärung je Produkt, Verweis auf die technische Dokumentation | `oeffentlich/konformitaet/` |
| **Kennzeichnungen und Siegel** | was jede Kennzeichnung im Shop bedeutet (CE, WEEE-Tonne, Batterie, Energieetikett, Ladegerät-Piktogramm, Haltbarkeits-Label), welche Siegel PPC führt (Journal-Tagessiegel, Gütesiegel), wie man sie prüft (ppc-verify) | `oeffentlich/kennzeichnung.md` |
| **Journal-Siegel** | alle öffentlichen Tagessiegel mit Prüfanleitung ([06](06-journal.md)) | ppc-ledger |
| **Rechtsgrundlagen** | **nur Verweise**: Kurzname, Fundstelle, Link auf die Originalquelle (EUR-Lex mit CELEX, RIS mit Gesetzesnummer), Stand des Abrufs, SHA-256 des abgerufenen Textes; keine Kopie der Texte | `recht/quellen.tsv`, `texte/MANIFEST.tsv` |
| **Eigene Rechtstexte** | AGB, Rücktrittsbelehrung, Datenschutzerklärung usw. stehen ohnehin öffentlich im Shop; hier mit allen früheren Fassungen und Datum | `inhalte/recht/` |
| **Kryptografie** | verwendete Verfahren je Verbindung, Anteil der Verbindungen mit klassischem Rückfall (aus [14](14-sicherheit-pqc.md)), öffentliche Signaturschlüssel | Kennzahlen |
| **Betriebszustand** | Link auf die Statusseite ([33](33-ueberwachung-statusseite.md)) | – |

**Nie öffentlich:** Geheimnisse, Zugangsdaten, interne Adressen und Rechnernamen, Personendaten, Inhalte offener (noch nicht behobener) Schwachstellen bis zur koordinierten Veröffentlichung.

## Sicherheitsbericht und Sicherheitsaudit (seit 1.0.23)

**Vorgabe Wolfgang Preier, 9.12.2026, 23:42:** Für alle Systeme und Repositories muss ein Sicherheitsaudit und ein regelmäßiger Sicherheitsbericht, wie ihn der CRA verlangt, erstellt werden können und online gespeichert sein. Dazu gehören immer Dokumentation und Versionierung.

| Punkt | Umsetzung |
|---|---|
| Sicherheitsbericht | `ci/sicherheitsbericht.sh` in PPCShop und ppc-sealservice: Komponenten, Schwachstellen (RustSec), nicht gepflegte und zurückgezogene Pakete, Lizenzen, Geheimnissuche, eigene Bewertungen (`sicherheit/bewertungen.toml`, wie VEX); Ampel GRÜN/ORANGE/ROT mit Fristen |
| Rhythmus | wöchentlich (montags), nach jedem Merge in `main`, von Hand |
| Online | Zweig `sicherheitsberichte` im jeweiligen Repository (`aktuell.md`, Verlauf `berichte/JJJJ/`, Markdown + JSON); später zusätzlich auf `/offen/` |
| Audit | Verfahren und Prüfliste nach CRA Anhang I in `docs/sicherheitsaudit.md`; Ergebnisse in `sicherheit/audits/`; vor jeder Stufe, vor Releases mit Sicherheitsbezug, mindestens jährlich |
| Weitere Repositories | ShopTest und sedat bekommen denselben Bericht (sedat: Entscheidung bei Wolfgang, weil er sedat selbst baut) |

## Ablauf bei einer Schwachstelle (CRA)

| Schritt | Frist | Umsetzung |
|---|---|---|
| Meldung kommt herein | – | Ticket intern, Eingangsbestätigung binnen 2 Werktagen |
| Aktiv ausgenutzt? | sofort prüfen | wenn ja: **Frühwarnung binnen 24 Stunden** an die ENISA-Meldeplattform, **Meldung binnen 72 Stunden**, Abschlussbericht binnen 14 Tagen nach Korrektur |
| Korrektur | nach Schwere | Release mit Hinweis; Kunden mit betroffenen Produkten bekommen eine Mail |
| Veröffentlichung | nach Korrektur | Sicherheitshinweis auf `/offen/`, CSAF, Update-Aufzeichnung |

## Lizenz: AGPL-3.0 oder Apache-2.0 (O-44)

Beide Repositories (ShopPlan, PPCShop) standen bis 6.12.2026 unter der **Unlicense** (gemeinfrei). sedat und seda stehen unter „MIT oder Apache-2.0“.

| Frage | **AGPL-3.0** | **Apache-2.0** |
|---|---|---|
| Art | starkes Copyleft, auch über das Netz | freizügig |
| Darf ein Mitbewerber den Shop nehmen und betreiben? | ja, aber **wer ihn verändert und Nutzern übers Netz anbietet, muss seinen geänderten Code veröffentlichen** | ja, auch verändert und **ohne** den Code offenzulegen |
| Darf jemand ein geschlossenes Produkt daraus machen? | nein | ja |
| Patente | Patentlizenz enthalten | ausdrückliche Patentlizenz, erlischt bei Patentklage |
| Marke „PPC“, Pinguin-Logo | nicht geregelt (Markenrecht gilt) | ausdrücklich **keine** Markenrechte (Abschnitt 6) |
| Haftung und Gewährleistung | ausgeschlossen | ausgeschlossen |
| Verträglich mit den Rust-Bibliotheken (meist MIT/Apache) | ja (Einbindung erlaubt) | ja, gleiche Lizenzfamilie |
| Apple App Store und Google Play | **problematisch**: die Store-Bedingungen gelten als unvereinbar mit GPL/AGPL, sobald fremde Beiträge im Code stecken; solange PPC alleiniger Urheber ist, geht es über eine Ausnahme | unproblematisch |
| Beiträge Dritter | jeder Beitrag bleibt AGPL; spätere Lizenzänderung braucht alle Beitragenden | einfach; keine Rückfragen |
| Wirkung auf Firmenkunden | manche Rechtsabteilungen verbieten AGPL-Software | allgemein akzeptiert |
| Nähe zur heutigen Unlicense | weit weg | nah (freizügig, mit Haftungsausschluss und Patentklausel) |

**Meine Empfehlung: Apache-2.0 für den Code, CC0 für Dokumentation, Plan, CRA-Seite und öffentliche Daten.** Begründung:
1. PPC verkauft die **Dienstleistung**, nicht die Software. Apache-2.0 schadet diesem Modell nicht.
2. Die PPC-App (später) muss in beide Stores. Mit AGPL entsteht dort ein dauerhaftes Rechtsrisiko.
3. Apache-2.0 schützt Name und Logo ausdrücklich nicht mit: Ein Nachbau darf nicht als „PPC“ auftreten.
4. Sie passt zu sedat, seda und den Rust-Bibliotheken und ist der kleinste Schritt weg von der heutigen Unlicense, schließt aber Haftung und Patentstreit sauber aus.

AGPL wäre die bessere Wahl nur dann, wenn Wolfgang verhindern will, dass ein Hoster den Shop verändert und geschlossen als eigenen Dienst anbietet.

**Entschieden 6.12.2026 (O-44): Apache-2.0 für den Code, CC0 1.0 für Dokumentation, CRA-Seite und Rechtshinweise.** Umgesetzt: PPCShop hat `LICENSE` (Apache-2.0) und `LICENSES/CC0-1.0.txt` mit Zuordnung im README; ShopPlan (reine Dokumentation) steht unter CC0 1.0.

Szenarien: OFF-01 bis OFF-05 in [tests/szenarien.md](../tests/szenarien.md).

<!-- Co-author: OpenAI Codex -->
