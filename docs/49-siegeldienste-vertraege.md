# 49 Siegeldienste: Verträge, Vereinbarungen und eigenes Angebot

Fassung 1.0.21 · neu am 9.12.2026 nach Vorgabe von Wolfgang Preier (9.12.2026, 22:08 Uhr)

Das Tagessiegel des Journals (Kap. 06) braucht drei Dienste: den **Signierdienst** auf der Signier-VM, einen **qualifizierten Zeitstempel** (O-21, V-39) und eine **WORM-Ablage** (O-09, V-08). Dieses Kapitel legt fest, was PPC von jedem dieser Dienste verlangt. Die Festlegung erfolgt aus Sicht von PPC. Die Gegenseite ist vorerst je ein Simulator in ShopTest, der den Vertrag **provisorisch akzeptiert**: Er setzt ihn genau um, und Tests halten das Verhalten fest. Damit kann die Umsetzung weiterlaufen, bevor ein Anbieter gewählt ist. Ein echter Anbieter muss später dieselben Punkte erfüllen, oder der Adapter in PPCShop wird angepasst (neue Fassung des Vertrags).

## 1 Übersicht

| Nr. | Vertrag | Gegenseite (endgültig) | Gegenseite (provisorisch, akzeptiert 9.12.2026) | Technische Fassung |
|---|---|---|---|---|
| SD-01 | Signierdienst Protokoll v1 | `ppc-signer dienst` auf der Signier-VM (eigener Betrieb) | `signier-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/signierdienst.md` |
| SD-02 | Zeitstempel RFC 3161 | qualifizierter Vertrauensdiensteanbieter (V-39) | `tsa-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/zeitstempel.md` |
| SD-03 | WORM-Ablage S3 Object Lock | Objektspeicher mit Object Lock (V-08, O-09) | `worm-sim` (ShopTest 0.2.0) | PPCShop `docs/schnittstellen/worm.md` |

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
| Frist | bis zum Beginn des 8. Kalenderjahres nach dem Siegeljahr (7 volle Folgejahre, § 132 BAO) |
| Rechte des Shops | schreiben und lesen, **nicht** löschen, keine Umgehung der Sperre |
| Prüfung durch PPC | vorher HEAD (nie überschreiben), nachher HEAD (Sperre und Frist kontrolliert); Prüfsumme SHA-256 |
| Ort | EU; Zwischenlösung auf den eigenen externen Servern (Kap. 40) |

## 5 Vorschläge: Siegeldienste selbst anbieten

Die drei Dienste sind fast fertig gebaut. Viele kleine Firmen haben dasselbe Problem: Sie müssen Aufzeichnungen unveränderbar und nachprüfbar aufbewahren, haben aber keine eigene Lösung dafür. Daraus kann ein Angebot von PPC werden, passend zu Hosting und Servicediensten (Kap. 19, Kap. 37). Vorgeschlagen wird eine Reihenfolge in drei Stufen.

### 5.1 Stufe A: „PPC-Siegel“ als Dienst (Vorschlag, ab Stufe 2 des Shops)

* **Was:** Kunden schicken Hashes ihrer Aufzeichnungen (Kassenjournal, Rechnungen, Protokolle) über eine einfache Schnittstelle. PPC bildet täglich ein Siegel wie für den eigenen Shop (Merkle-Wurzel, Ed25519 + ML-DSA-65), holt einen qualifizierten Zeitstempel eines Anbieters dazu und legt alles im WORM ab. Der Kunde bekommt je Hash einen Nachweis (Merkle-Pfad) und kann ihn mit dem offenen Prüfprogramm `ppc-verify` ohne PPC prüfen.
* **Warum es passt:** Die Daten selbst verlassen den Kunden nicht, nur Hashes. Ein Zeitstempel pro Tag deckt beliebig viele Kunden ab, das hält die Kosten niedrig.
* **Rechtlicher Rahmen:** PPC wäre damit **kein** qualifizierter Vertrauensdiensteanbieter. Der qualifizierte Teil kommt vom eingekauften Zeitstempel. Das so zu beschreiben, ist ehrlich und ohne Konformitätsbewertung möglich.
* **Aufwand (Schätzung):** etwa 4 Modulwochen (Mandanten, Schnittstelle, Nachweis je Hash, Abrechnung).

### 5.2 Stufe B: WORM-Archiv auf eigenen Servern

* **Was:** Object-Lock-Speicher auf den PPC-Servern als Hosting-Leistung (Kap. 19), mit der Prüfung nach SD-03 und monatlichem Prüfbericht.
* **Aufwand:** etwa 3 Modulwochen nach der Zwischenlösung O-09 (Betrieb, Überwachung, zweiter Standort).

### 5.3 Stufe C: qualifizierter Vertrauensdienst (nur zur Prüfung)

Die Änderung der eIDAS-Verordnung durch die Verordnung (EU) 2024/1183 [EU-2024-1183] führte neue qualifizierte Dienste ein, darunter **qualifizierte elektronische Archivierung** und **qualifizierte elektronische Vorgangsregister** (electronic ledgers). Dazu sind Durchführungsverordnungen erschienen, darunter (EU) 2025/2531 und 2025/2532 [EU-2025-2531] [EU-2025-2532]. Ein Siegel-Journal wie das von PPC kommt einem solchen Vorgangsregister sehr nahe. Qualifiziert zu werden, verlangt aber eine Konformitätsbewertung durch eine akkreditierte Stelle, Aufsicht (in Österreich die RTR), Haftungsvorsorge und laufende Audits. Das lohnt sich nur mit vielen Kunden. **Vorschlag:** jetzt nicht anstreben, aber die Technik so bauen, dass ein späterer Antrag möglich bleibt, und die Frage in einem Förderantrag (Forschung, Kap. 47 Neuheiten) mitnehmen. Welche Durchführungsverordnung welchen Dienst regelt, ist vor einem Antrag am Text zu prüfen.

### 5.4 Repositories

| Repository | Inhalt | Wann |
|---|---|---|
| `PPCShop` | bleibt der Shop; die Krates `ppc-siegel`, `ppc-zeitstempel`, `ppc-worm`, `ppc-signer` und `ppc-verify` bleiben vorerst hier | jetzt |
| `ppcshop-siegel` (öffentlich) | Siegel des Shops | angelegt 9.12.2026 |
| `ppc-siegeldienst` (neu, Vorschlag) | Dienst für Stufe A: Mandanten, Schnittstelle, Nachweise; bindet die Krates aus PPCShop als Git-Abhängigkeit mit fester Version ein | wenn Stufe A beschlossen ist |
| `ppc-pruefen` (neu, Vorschlag, öffentlich) | nur `ppc-verify` mit Testvektoren, damit Kunden und Prüfer ohne den Shop-Code prüfen können | mit Stufe A |
| `ShopTest` | bleibt die Gegenseite für Tests, auch für den neuen Dienst | jetzt |

Neuer offener Punkt **O-102**: Soll PPC Stufe A (und später B) anbieten? Vorschlag: ja, nach Stufe 2 des Shops, zuerst für die eigenen Hosting-Kunden.

## Quellen

* [EU-910] Verordnung (EU) Nr. 910/2014 (eIDAS), konsolidierte Fassung: https://eur-lex.europa.eu/eli/reg/2014/910
* [EU-2024-1183] Verordnung (EU) 2024/1183 zur Änderung der eIDAS-Verordnung, konsolidiert im Text oben (Fassung vom 20.5.2024): https://eur-lex.europa.eu/eli/reg/2014/910/2024-05-20/eng
* [EU-2025-2531] Durchführungsverordnung (EU) 2025/2531: https://eur-lex.europa.eu/eli/reg_impl/2025/2531/oj
* [EU-2025-2532] Durchführungsverordnung (EU) 2025/2532: https://eur-lex.europa.eu/eli/reg_impl/2025/2532/oj
* RFC 3161 Time-Stamp Protocol: https://www.rfc-editor.org/rfc/rfc3161
* ISO 7064 MOD 97-10 wie bei der IBAN (Zahlungsreferenz): PPCShop `docs/zahlungsreferenz.md`
