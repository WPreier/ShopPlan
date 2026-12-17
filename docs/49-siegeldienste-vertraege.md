# 49 Siegeldienste: Verträge, Vereinbarungen und eigenes Angebot

Fassung 1.0.23 · neu am 9.12.2026 (1.0.21), O-102 entschieden (1.0.22), Repository und Adresse festgelegt (1.0.23) nach Vorgabe von Wolfgang Preier (9.12.2026, 22:08 Uhr)

Das Tagessiegel des Journals (Kap. 06) braucht drei Dienste: den **Signierdienst** auf der Signier-VM, einen **qualifizierten Zeitstempel** (O-21, V-39) und eine **WORM-Ablage** (O-09, V-08). Dieses Kapitel legt fest, was PPC von jedem dieser Dienste verlangt. Die Festlegung erfolgt aus Sicht von PPC. Die Gegenseite ist vorerst je ein Simulator in ShopTest, der den Vertrag **provisorisch akzeptiert**: Er setzt ihn genau um, und Tests halten das Verhalten fest. Damit kann die Umsetzung weiterlaufen, bevor ein Anbieter gewählt ist. Ein echter Anbieter muss später dieselben Punkte erfüllen, oder der Adapter in PPCShop wird angepasst (neue Fassung des Vertrags).

## 1 Übersicht

| Nr. | Vertrag | Gegenseite (endgültig) | Gegenseite (provisorisch, akzeptiert 9.12.2026) | Technische Fassung |
|---|---|---|---|---|
| SD-01 | Signierdienst Protokoll v1 | `ppc-signer dienst` auf der Signier-VM (eigener Betrieb) | `signier-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/signierdienst.md` |
| SD-02 | Zeitstempel RFC 3161 | qualifizierter Vertrauensdiensteanbieter (V-39) | `tsa-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/zeitstempel.md` |
| SD-03 | WORM-Ablage S3 Object Lock | MinIO lokal und EU-Kopie mit Object Lock Compliance, sieben Jahre gemäß Kap. 40 (V-08, O-09) | `worm-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/worm.md` |

Nachweis beider Seiten: PPCShop `ci/sim-test.sh` (läuft in der CI). Der Test siegelt über den Simulator, holt den Zeitstempel, legt im WORM ab und prüft alles mit `ppc-verify`, einem getrennt geschriebenen Prüfprogramm mit anderer Krypto-Bibliothek. Danach spielt er drei Störungen durch: falsche Signatur, Zeitstempel mit fremdem Schlüssel, vergessene Sperre. Jede muss erkannt werden, und es darf nichts gespeichert werden, was nicht stimmt.

## 2 SD-01 Signierdienst (interne Vereinbarung)

Der Signierdienst ist ein eigener Dienst von PPC. Die Vereinbarung gilt zwischen dem Shop (`ppc-ledger`) und der Signier-VM.

| Punkt | Festlegung |
|---|---|
| Aufgabe | signiert nur Siegel, die lückenlos an das letzte anschließen (Nummer, Folgenummer, Hash des Vorgängers), mit Ed25519 und ML-DSA-65 |
| Anmeldung | HMAC-SHA256 je Anfrage, Geheimnis je Client ≥ 32 Bytes, Zeitfenster ±120 s, Nonce einmalig; Zweck je Client (`journal`, später `beleg`) |
| Wiederholung | derselbe Körper liefert dasselbe Siegel (idempotent); Zustand wird vor der Antwort dauerhaft geschrieben |
| Prüfpflicht des Shops | jedes Siegel mit dem hinterlegten öffentlichen Schlüssel prüfen und gleichen Körper verlangen, sonst verwerfen |
| Schlüssel | nur verschlüsselt auf der Platte; Entsperren beim Start mit Clevis und zwei Tang-Servern, Passphrase als Rückfall (O-32) |
| Verfügbarkeit | einmal täglich nötig (02:15); fällt der Dienst aus, holt der nächste Lauf nach. Ziel: Siegel spätestens 24 Stunden nach Tagesende |
| Schlüsselwechsel | neuer Schlüssel je Jahr oder bei Verdacht; alter öffentlicher Schlüssel bleibt in `ppcshop-siegel/schluessel/` |
| Protokoll | jede signierte Anfrage in `protokoll.jsonl` auf der VM |

## 3 SD-02 Qualifizierter Zeitstempel (Anforderungen an den Anbieter, V-39)

| Punkt | Festlegung |
|---|---|
| Rechtsgrundlage | qualifizierter elektronischer Zeitstempel nach eIDAS (Verordnung (EU) Nr. 910/2014, Art. 41 und 42) [EU-910]; Anbieter auf der EU-Vertrauensliste |
| Protokoll | RFC 3161 über HTTPS, `application/timestamp-query`/`-reply`; SHA-256; Nonce; `certReq` |
| Prüfung durch PPC | Hash, Nonce, Signatur über die signierten Attribute, Zertifikat mit kritischer Verwendung nur „timeStamping“, gültig zum Zeitpunkt, Kette zum hinterlegten Anker |
| Mengen | ein Stempel je Tag (rund 365 im Jahr), Spitzen beim Nachholen nach Ausfall |
| Antwortzeit | unter 30 Sekunden; bei Ausfall holt PPC nach, das Siegel selbst bleibt gültig |
| Aufbewahrung | Token als `siegel-NNNNNN.tsr` in Datenbank, WORM und `ppcshop-siegel` |
| Noch zu klären mit dem Anbieter | Anmeldung (Benutzer/Passwort oder Client-Zertifikat), Preis je Stempel oder Paket, Vertrauensanker, Kündigung |

## 4 SD-03 WORM-Ablage (Anforderungen an den Speicher, V-08)

| Punkt | Festlegung |
|---|---|
| Schnittstelle | S3-kompatibel, Signature Version 4, Pfadstil |
| Sperre | Object Lock im Modus **COMPLIANCE** (auch der Kontoinhaber kann nicht löschen), Versionierung an |
| Frist | mindestens sieben Jahre ab Ablage und mindestens bis zum Beginn des 8. Kalenderjahres nach dem Siegeljahr (7 volle Folgejahre, § 132 BAO) |
| Rechte des Shops | schreiben und lesen, **nicht** löschen, keine Umgehung der Sperre |
| Prüfung durch PPC | vorher HEAD (nie überschreiben), nachher HEAD (Sperre und Frist kontrolliert); Prüfsumme SHA-256 |
| Ort | MinIO lokal und Kopie bei einem EU-Anbieter in der EU (Kap. 40) |

## 5 Vorschläge: Siegeldienste selbst anbieten

Die drei Dienste sind fast fertig gebaut. Viele kleine Firmen haben dasselbe Problem: Sie müssen Aufzeichnungen unveränderbar und nachprüfbar aufbewahren, haben aber keine eigene Lösung dafür. Daraus kann ein Angebot von PPC werden, passend zu Hosting und Servicediensten (Kap. 19, Kap. 37). Vorgeschlagen wird eine Reihenfolge in drei Stufen.

### 5.1 Stufe A: „PPC-Siegel“ als Dienst (Vorschlag, ab Stufe 2 des Shops)

* **Was:** Kunden schicken Hashes ihrer Aufzeichnungen (Kassenjournal, Rechnungen, Protokolle) über eine einfache Schnittstelle. PPC bildet täglich ein Siegel wie für den eigenen Shop (Merkle-Wurzel, Ed25519 + ML-DSA-65), holt einen qualifizierten Zeitstempel eines Anbieters dazu und legt alles im WORM ab. Der Kunde bekommt je Hash einen Nachweis (Merkle-Pfad) und kann ihn mit dem offenen Prüfprogramm `ppc-verify` ohne PPC prüfen.
* **Warum es passt:** Die Daten selbst verlassen den Kunden nicht, nur Hashes. Ein Zeitstempel pro Tag deckt beliebig viele Kunden ab, das hält die Kosten niedrig.
* **Rechtlicher Rahmen:** PPC wäre damit **kein** qualifizierter Vertrauensdiensteanbieter. Der qualifizierte Teil kommt vom eingekauften Zeitstempel. Das so zu beschreiben, ist ehrlich und ohne Konformitätsbewertung möglich.
* **Aufwand (Schätzung):** etwa 4 Modulwochen (Mandanten, Schnittstelle, Nachweis je Hash, Abrechnung).

### 5.2 Stufe B: WORM-Archiv auf eigenen Servern

* **Was:** Object-Lock-Speicher auf den PPC-Servern als Hosting-Leistung (Kap. 19), mit der Prüfung nach SD-03 und monatlichem Prüfbericht.
* **Aufwand:** etwa 3 Modulwochen nach der D4-Abnahme O-09 (Betrieb, Überwachung, zweiter Standort).

### 5.3 Stufe C: qualifizierter Vertrauensdienst (nur zur Prüfung)

Die Änderung der eIDAS-Verordnung durch die Verordnung (EU) 2024/1183 [EU-2024-1183] führte neue qualifizierte Dienste ein, darunter **qualifizierte elektronische Archivierung** und **qualifizierte elektronische Vorgangsregister** (electronic ledgers). Dazu sind Durchführungsverordnungen erschienen, darunter (EU) 2025/2531 und 2025/2532 [EU-2025-2531] [EU-2025-2532]. Ein Siegel-Journal wie das von PPC kommt einem solchen Vorgangsregister sehr nahe. Qualifiziert zu werden, verlangt aber eine Konformitätsbewertung durch eine akkreditierte Stelle, Aufsicht (in Österreich die RTR), Haftungsvorsorge und laufende Audits. Das lohnt sich nur mit vielen Kunden. **Vorschlag:** jetzt nicht anstreben, aber die Technik so bauen, dass ein späterer Antrag möglich bleibt, und die Frage in einem Förderantrag (Forschung, Kap. 47 Neuheiten) mitnehmen. Welche Durchführungsverordnung welchen Dienst regelt, ist vor einem Antrag am Text zu prüfen.

### 5.4 Repositories

| Repository | Inhalt | Wann |
|---|---|---|
| `PPCShop` | bleibt der Shop; die Krates `ppc-siegel`, `ppc-zeitstempel`, `ppc-worm`, `ppc-signer` und `ppc-verify` bleiben vorerst hier | jetzt |
| `ppcshop-siegel` (öffentlich) | Siegel des Shops | angelegt 9.12.2026 |
| `ppc-sealservice` (neu, Vorschlag) | Dienst für Stufe A: Mandanten, Schnittstelle, Nachweise; bindet die Krates aus PPCShop als Git-Abhängigkeit mit fester Version ein | wenn Stufe A beschlossen ist |
| `ppc-pruefen` (neu, Vorschlag, öffentlich) | nur `ppc-verify` mit Testvektoren, damit Kunden und Prüfer ohne den Shop-Code prüfen können | mit Stufe A |
| `ShopTest` | bleibt die Gegenseite für Tests, auch für den neuen Dienst | jetzt |

**O-102 entschieden 9.12.2026, 23:31 (Wolfgang Preier):** Gibt es keinen öffentlichen, freien und sicheren Open-Source-Dienst, baut PPC ihn selbst und bietet ihn an. Ergebnis der Prüfung und Bauplan: Abschnitt 6.

## 6 PPC-Siegel: Prüfung, Entscheidung, Bauplan (O-102)

### 6.1 Was es schon gibt (Stand 9.12.2026)

| Dienst oder Software | Was es leistet | Warum es allein nicht reicht |
|---|---|---|
| FreeTSA.org [FREETSA] | freier RFC-3161-Zeitstempel im Netz | nicht qualifiziert, Betrieb ohne vertragliche Zusage, keine Bündelung, keine Ablage |
| Sigstore Timestamp Authority [SIG-TSA] | Open-Source-Software (Apache-2.0) für einen eigenen RFC-3161-Dienst | nur Zeitstempel; nicht qualifiziert; für Software-Signaturen gedacht |
| Sigstore Rekor (öffentliche Instanz) | öffentliches Transparenz-Log, frei nutzbar | für Signaturen von Software gebaut; keine Zusage für Geschäftsaufzeichnungen, keine Aufbewahrungsfrist nach BAO |
| Trillian / Tessera [TRILLIAN] | Bausteine für eigene Transparenz-Logs | nur Bausteine, kein fertiger Dienst |
| OpenTimestamps, IETF-Entwurf „Bitcoin-Anchored Temporal Proof“ [OTS-DRAFT] | Zeitnachweis durch Verankerung in Bitcoin, frei | Nachweis erst nach Stunden; rechtlich kein qualifizierter Zeitstempel |

**Ergebnis:** Kein freier Dienst verbindet, was PPC braucht: viele Hashes je Tag bündeln (Merkle-Baum), hybrid und quantensicher signieren (Ed25519 + ML-DSA-65), mit einem **qualifizierten** eIDAS-Zeitstempel versehen, **7 Jahre unlöschbar** ablegen (WORM) und ohne den Anbieter prüfbar machen. Also baut PPC diesen Dienst selbst. Die freien Dienste nutzt PPC **zusätzlich** als unabhängige Anker: Jedes Tagessiegel geht auch in Rekor und zu OpenTimestamps. Das kostet nichts und macht es noch schwerer, ein Siegel unbemerkt zu ersetzen.

### 6.2 Was PPC-Siegel leistet

1. Ein Kunde (Mandant) schickt **nur Hashes** (SHA-256) seiner Aufzeichnungen, nie die Daten selbst: Kassenjournal, Rechnungen, Verträge, Protokolle.
2. PPC trägt jeden Hash in ein **Transparenz-Log** im offenen Format C2SP tlog-tiles ein (dasselbe Format wie Sigstore und Certificate Transparency, damit vorhandene Werkzeuge und fremde „Zeugen“ mitprüfen können).
3. Stündlich wird der Kopf des Logs (Checkpoint) signiert, täglich entsteht ein **Siegel** wie im Shop: Ed25519 + ML-DSA-65 von der Signier-VM (eigener Zweck `dienst`), **qualifizierter Zeitstempel** (V-39), Ablage im **WORM** (SD-03), dazu Rekor und OpenTimestamps.
4. Der Kunde holt je Hash einen **Nachweis**: Merkle-Pfad, Checkpoint, Siegel, Zeitstempel. Das offene Programm `ppc-verify nachweis` prüft ihn ohne PPC, auch in 10 Jahren.
5. Eine öffentliche Seite zeigt alle Checkpoints und Siegel, so wie `ppcshop-siegel` für den Shop.

### 6.3 Bauplan

| Teil | Inhalt | Aufwand (Modulwochen) |
|---|---|---|
| D1 Kern | Repository `ppc-sealservice` (öffentlich, Apache-2.0); Log im tlog-tiles-Format auf PostgreSQL + Kachel-Dateien; API `POST /v1/hashes` (bis 1000 je Anfrage), `GET /v1/nachweis/{hash}`; Mandanten mit HMAC-Anmeldung wie SD-01; nutzt `ppc-siegel`, `ppc-zeitstempel`, `ppc-worm`, `ppc-signer` aus PPCShop über Git mit fester Version | 3 |
| D2 Prüfen | `ppc-verify nachweis` und Testvektoren; eigene Simulatoren in ShopTest bleiben die Gegenseite | 1 |
| D3 Freie Anker | Eintrag des Siegel-Hashes in Sigstore Rekor; OpenTimestamps; beides nur zusätzlich, Ausfall stört nichts | 1 |
| D4 Betrieb | VM, Überwachung, Statusseite, Sicherung, Zeugen-Signaturen (Witness) anderer Logs | 1 |
| D5 Angebot | Kundenportal, Preise, Abrechnung über den Shop (Abo, Kap. 19), Leistungsbeschreibung | 2 |

Reihenfolge: D1 und D2 beginnen sofort, im Wechsel mit Stufe 0 des Shops, weil sie den Code aus Modulwoche 2 weiterverwenden; der Shop bekommt damit seine Siegel später über denselben Dienst. D3 bis D5 folgen nach Stufe 0. Förderung: passt genau zu NLnet-Antrag A (N-02, Journal mit hybriden PQC-Siegeln); der Antrag wird um PPC-Siegel ergänzt.

### 6.4 Was Wolfgang beiträgt

| Nr. | Beitrag | Wofür |
|---|---|---|
| W-1 | öffentliches Repository `WPreier/ppc-siegeldienst` anlegen (diese Sitzung darf nur private anlegen) | D1 |
| W-2 | ~~Adresse festlegen~~ **erledigt 9.12.2026, 23:42:** `seals.ppc.at` | D1, D4 |
| W-3 | Vertrauensdiensteanbieter für den qualifizierten Zeitstempel wählen und Vertrag schließen (V-39); Bedarf: ein Stempel je Tag für Shop und Dienst zusammen | D1 |
| W-4 | VM für den Dienst und Platz im Objektspeicher mit Object Lock (O-09) bereitstellen | D4 |
| W-5 | rechtliche Seite mit Rechtsberatung klären: Leistungsbeschreibung und AGB, Haftung, Werbeaussagen (kein „qualifizierter Vertrauensdienst“), Auftragsverarbeitung entfällt, weil nur Hashes ankommen | D5 |
| W-6 | Preise und erste Testkunden (eigene Hosting-Kunden) | D5 |

## 7 Versionen von Kapitel 49

* 1.0.21: Verträge SD-01 bis SD-03, Vorschläge.
* 1.0.22: O-102 entschieden, Prüfung vorhandener Dienste, Bauplan PPC-Siegel, Beiträge W-1 bis W-6.
* 1.0.23: Repository `ppc-sealservice` (0.1.0 mit Log-Kern `seal-log`) und Adresse `seals.ppc.at`; englischer Name „PPC-Seals“ im NLnet-Antrag A (Fassung 2); jedes Repository bekommt Doku, Versionierung, CHANGELOG und einen wöchentlichen Sicherheitsbericht nach CRA (Kap. 29).
* 1.0.24: NLnet hinfällig (O-103); PPC-Seals wird selbst finanziert, Förder-Manifest `funding.json` für FLOSS/fund im Repository ppc-sealservice (0.1.1).

## Quellen

* [EU-910] Verordnung (EU) Nr. 910/2014 (eIDAS), konsolidierte Fassung: https://eur-lex.europa.eu/eli/reg/2014/910
* [EU-2024-1183] Verordnung (EU) 2024/1183 zur Änderung der eIDAS-Verordnung, konsolidiert im Text oben (Fassung vom 20.5.2024): https://eur-lex.europa.eu/eli/reg/2014/910/2024-05-20/eng
* [EU-2025-2531] Durchführungsverordnung (EU) 2025/2531: https://eur-lex.europa.eu/eli/reg_impl/2025/2531/oj
* [EU-2025-2532] Durchführungsverordnung (EU) 2025/2532: https://eur-lex.europa.eu/eli/reg_impl/2025/2532/oj
* RFC 3161 Time-Stamp Protocol: https://www.rfc-editor.org/rfc/rfc3161
* [FREETSA] FreeTSA.org: https://freetsa.org/
* [SIG-TSA] Sigstore Timestamp Authority: https://github.com/sigstore/timestamp-authority ; Sigstore „Trusted Time“: https://blog.sigstore.dev/trusted-time/
* [TRILLIAN] Trillian: https://github.com/google/trillian
* [OTS-DRAFT] IETF-Entwurf draft-fassbender-scitt-time-anchor (Bitcoin-Anchored Temporal Proof): https://datatracker.ietf.org/doc/draft-fassbender-scitt-time-anchor/
* ISO 7064 MOD 97-10 wie bei der IBAN (Zahlungsreferenz): PPCShop `docs/zahlungsreferenz.md`

Co-Autor: OpenAI Codex

## SD-10 · Interner Zugang zu PPC-Seals · 17.12.2026

[Adapter und Testanleitung in PPCShop 0.8.7](https://github.com/WPreier/PPCShop/blob/main/docs/schnittstellen/README.md) nach [API v1 des Siegeldienstes](https://github.com/WPreier/ppc-sealservice/blob/main/docs/api.md). Dieser Stand aktualisiert den Vorschlag zu D1. Der externe Dienst ist noch in Entwicklung. SD-01 signiert lokal, SD-10 soll künftig einen Hash in das separate Transparenzlog einreichen. Eine Annahmequittung erfüllt keine CRA-Meldepflicht und ersetzt weder WORM noch Zeitstempel.

Für Shoplab nur den isolierten Test verwenden. Die interne Schnittstelle benötigt keinen öffentlich erreichbaren Endpunkt. GET /v1/gesund prüft die Bereitschaft. POST /v1/hashes liefert die Zuordnung zu Log und Index. GET /v1/nachweis/{hash} kann zunächst 425 ergeben. Jeder signierte Versuch verwendet eine neue Nonce. Der Shop hält Nachweise bis zur kryptografischen Verifikation getrennt von bestätigten Siegeln.

Vor der Anbindung an seals.ppc.at einen eigenen Testmandanten und geschützte Schlüsselablage vorbereiten. HTTPS-Transport, begrenzte Wiederholungen in AP-11, Mandantentrennung, Nachweisprüfung einschließlich beider Signaturen und eine freigegebene Partnerprobe sind offen. Keine selbsttätige Echtaktivierung durch Konfigurationsfehler oder Ausfall des Mocks.
