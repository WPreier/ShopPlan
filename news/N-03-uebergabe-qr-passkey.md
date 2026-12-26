# N-03 Übergabe mit QR-Code ohne Personendaten und Passkey-Bestätigung im Browser

Teil des Förder-Baukastens ([Übersicht](README.md)). Plan 1.0.14, 9.12.2026. Vertiefung: [Kap. 09](../docs/09-lieferung.md), [Kap. 41](../docs/41-architektur-sicherheit-pruefung.md).

## 1. Kurzfassung

Kleine Händler mit eigener Zustellung brauchen einen Übergabenachweis, haben aber keine eigene Zusteller-App und keine Scanner. PPC klebt auf jedes Paket einen QR-Code, der **nur eine zufällige, widerrufbare Adresse** enthält, keine Namen, keine Adresse, keinen Inhalt. Wer ihn mit einer normalen Handy-Kamera scannt, sieht ohne Anmeldung nichts Persönliches. Der **Zusteller** sieht nach Anmeldung mit seinem **Passkey** die Übergabe; der **Empfänger** kann denselben Code selbst scannen und den Empfang mit **seinem** Passkey bestätigen. Jede Bestätigung ist eine kryptografische Unterschrift über die angezeigten Daten und landet im unveränderlichen Journal (N-02).

## 2. Problem

- Klassische Zustellnachweise sind Unterschriften auf Papier oder auf dem Gerät eines Paketdienstes; kleine Händler haben beides nicht.
- QR-Codes und Etiketten mit Personendaten sind ein Datenschutzproblem ([EU-DSGVO] Art. 5 und 25: Datenminimierung, Datenschutz durch Technikgestaltung).
- Apps für Zusteller kosten Entwicklung für zwei Plattformen und Freigaben in App-Stores.

## 3. Stand der Technik

- **Passkeys** (WebAuthn [T-06]) sind in allen gängigen Browsern verfügbar und erzeugen eine Signatur über eine vom Server vorgegebene Herausforderung.
- Paketdienste bieten Empfangsnachweise in ihren eigenen Apps und Geräten; diese sind nicht quelloffen und nicht für eigene Zustellung kleiner Händler nutzbar.
- **Nach unserer Recherche vom 9.12.2026** (gesucht: quelloffene Lösungen für Zustellnachweise ohne App, mit datenfreiem QR-Code, Passkey-Bestätigung durch Zusteller **oder** Empfänger und Eintrag in ein Hash-Journal) ist uns **keine** solche Lösung bekannt.

## 4. Lösung

1. **Etikett:** QR mit `konto.ppcshop.at/p/<zufällige ID>`; Name und Adresse stehen nur gedruckt auf dem Versandetikett.
2. **Drei Sichten** je nach Berechtigung: unbekannt (nur PPC-Kontakt), Zusteller (Übergabe), Empfänger (Empfang, Rückgabe).
3. **Bestätigung** über WebAuthn: die Herausforderung enthält den Hash der angezeigten Daten (Positionen, Seriennummern, Zeit); Speicherung mit Zusteller-ID, Standort und Zeitpunkt; Journal-Ereignis UEBERGABE.
4. **Einmaliger Übergabecode** zusätzlich, ID widerrufbar.
5. **Ohne lesbaren Code:** derselbe Ablauf im Kundenkonto.
6. **Rückgabe** mit demselben Code (Empfänger scannt das Etikett am zurückgehenden Paket).

## 5. Was daran neu ist

1. **Datenfreier** Code am Paket, dessen Bedeutung erst durch die Anmeldung entsteht.
2. **Wahlweise Zusteller oder Empfänger** bestätigen mit eigenem Passkey; kein Gerät des Zustellers nötig.
3. Übergabe-Signatur **über den Hash der angezeigten Daten** und Eintrag ins Hash-Journal.
4. Alles im **Browser**, keine App, keine eigene Zertifizierungsstelle.

## 6. Nutzen

Weniger Streit über Zustellungen, kein Datenleck am Paket, keine App-Kosten. Übertragbar auf Handwerker, Apotheken-Botendienste, Vereine und jede Organisation, die Ware übergibt.

## 7. Reifegrad und Arbeitspakete

TRL heute **2**, Ziel **7** [T-30].

| Arbeitspaket | Aufwand | Abnahme |
|---|---|---|
| Paketseite, QR-Etikett, Signierseite | Woche 10 des Plans | ZUS-Szenarien |
| Zustellseite mit Passkey, Standort, Wake Lock | Woche 17 | Zustellung in echter Tour |

## 8. Risiken und Grenzen

Passkeys auf fremden Handys (Empfänger ohne Konto) sind nicht möglich; dann Unterschrift am Gerät des Zustellers. Standortdaten von Mitarbeitern brauchen Betriebsvereinbarung bzw. Zustimmung ([AT-ARBVG] §§ 96, 96a; [AT-AVRAG] § 10).

## 9. Offenheit

Apache-2.0; die Seiten nutzen nur offene Webstandards.

## 10. Verweise

Kapitel [09](../docs/09-lieferung.md), [41](../docs/41-architektur-sicherheit-pruefung.md), [47](../docs/47-ablaeufe-rueckfaelle.md) (A-15, A-16). Quellen: [EU-DSGVO], [AT-ARBVG], [AT-AVRAG], [T-06].

<!-- Co-author: OpenAI Codex -->
