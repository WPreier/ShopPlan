# 08 Zahlung und Forderungen

> **Abläufe mit Rückfällen (1.0.14):** Abbruch, Zeitüberschreitung, Fehler und ordnungsgemäßer Abschluss stehen in [47](47-ablaeufe-rueckfaelle.md) (A-09 bis A-12, A-21).

## Grundsätze

1. Phase 1 nur persönlich freigeschaltete Direktkunden auf Rechnung. Phase 2 zusätzlich angemeldete Firmen mit Rechnung, Direktüberweisung, SEPA-Lastschrift und Kreditkarte über Stripe. Phase 3 zusätzlich Laufkundschaft und Privatkunden mit Direktüberweisung und SEPA-Lastschrift ohne Online-Limit sowie Karte, Klarna und PayPal über Stripe bis einschließlich 1.000 € brutto je Bestellung.
2. Kein Bargeld. Die Freigabematrix in [53](53-vertriebsphasen.md) gilt auch bei Wiederholung und Anbieterwechsel.
3. Je Zahlart sind nur **Rabatte** erlaubt, keine Aufschläge (§ 56 Abs 3 ZaDiG 2018).
4. Kartendaten berühren PPC nie: die Zahlungsdienstleister zeigen ihre gehosteten Zahlungsseiten.
5. Online-Zahlungen laufen über die **Zahlungs-API `ppc-pay`** (Rust) mit einem **Plugin je Zahlungsdienstleister** (Vorgabe 7.12.2026, siehe unten). Die Zuordnung darf nur innerhalb der freigegebenen Zahlungswege geändert werden.

## Zahlarten nach Vertriebsphase (16.12.2026)

| Zahlart | Weg | Für | Kosten (Listenpreise, vor Vertrag prüfen) |
|---|---|---|---|
| Rechnung | Bankeingang mit Zahlungsreferenz nach Rechnungsstellung | Phase 1 Direktkunden, Phase 2 freigegebene Firmen | Kontoführung |
| Direktüberweisung | Vorkasse mit EPC-QR und Bankabgleich | Phase 2 Firmen | Kontoführung |
| SEPA-Lastschrift | Firmenmandat und pain.008 über die Bank, Verfahren vor Phase 2 gemäß O-110 freigeben | Phase 2 Firmen | O-14 |
| Kreditkarte (alle Marken, die Stripe für PPC freischaltet) | **Stripe** (`pay-stripe`) | Phase 2 Firmen, ohne Online-Limit | V-02, O-108 |
| Direktüberweisung, SEPA-Lastschrift (CORE) | wie bei Firmen, Mandat des Kunden | Phase 3 Laufkundschaft und Private, ohne Online-Limit | O-14 |
| Karte, Klarna, PayPal | **Stripe** (ein Plugin `pay-stripe`) | Phase 3 Laufkundschaft und Private bis inkl. 1.000 € brutto | V-02, O-107 |
| Kundenguthaben | interne Forderung bzw. Auszahlung, keine eigenständige neue Kassenoption | in Phase 1 keine Verrechnung, später nur im Rahmen der zugelassenen Wege | keine |

Das Online-Limit gilt für den gesamten Auftrag einschließlich Steuer und Versand nach Rabatten, vor Guthaben. Oberhalb von 100.000 Cent sind Karte, Klarna und PayPal gesperrt; Direktüberweisung und SEPA-Lastschrift bleiben möglich. Keine Aufteilung oder manuelle Ausnahme. Die nachstehende Freigabe betrifft ausschließlich die kumulierte Bestellgrenze.

## Bestellgrenze je Kunde

Jeder Kunde hat eine **Bestellgrenze** (Standard **1.000 € brutto, kumuliert über offene Bestellungen, offene Forderungen und neuen Warenkorb**, [42](42-geschaeftsregeln-ablaeufe.md); je Kunde in der Admin-App änderbar). Bis zur Grenze bestellt der Kunde frei. Darüber wird die Bestellung angenommen, aber erst nach **Freigabe durch PPC** bestätigt und bezahlt bzw. geliefert (BESTELLFREIGABE_ANGEFORDERT, _ERTEILT, _ABGELEHNT). Der Kunde sieht das schon im Warenkorb („über 1.000 €: Freigabe nötig, Antwort in der Regel binnen eines Werktags“). Die Freigabe gibt PPC mit Passkey in der Admin-App; abgelehnte Bestellungen werden kostenlos storniert. Zusätzlich gilt eine **Höchstmenge je Artikel** und Kunde, wo es nötig ist (z. B. knappe Ware).

## Zahlungs-API und Plugins (Vorgabe 7.12.2026)

**Anlass:** mPAY24 bietet seine Schnittstelle als SOAP an. Für Rust gibt es keine gepflegte SOAP-Bibliothek; man müsste den Client von Hand schreiben. Deshalb wird die Bezahlschnittstelle **zweigeteilt**:

| Teil | Aufgabe | Sprache |
|---|---|---|
| **Zahlungs-API `ppc-pay`** | einzige Stelle, die ppc-core für Online-Zahlungen kennt: Zahlung anlegen, Status abfragen, Benachrichtigung entgegennehmen (über ppc-payhook), Auszahlungen und Gebühren lesen, Idempotenz, Journal-Ereignisse, Zahlart-Rabatte, Umschalten je Zahlart | **Rust** |
| **Plugins**, eines je Zahlungsdienstleister | übersetzen die Zahlungs-API in die Schnittstelle des Anbieters (REST, SOAP, …) | **beliebige Sprache**, z. B. Rust für Stripe, C# (.NET hat einen eingebauten SOAP-Client) für mPAY24; kein Python, kein PHP |

**Plugin-Protokoll:**
1. Jedes Plugin ist ein **eigener Prozess** mit eigenem Systembenutzer auf der App-VM. Es spricht mit `ppc-pay` über einen **Unix-Socket** mit **JSON** (Anfrage/Antwort, versioniert, z. B. `pay-plugin/1`). Kein Netzwerk-Port nach außen, kein Zugriff auf die Datenbank.
2. Befehle: `faehigkeiten` (welche Zahlarten), `zahlung_anlegen` (Betrag, Währung, Referenz, Rücksprung-Adressen → Adresse der Zahlungsseite des Anbieters), `status` (Referenz → bezahlt/offen/abgebrochen/zurückgebucht), `benachrichtigung_pruefen` (rohe Webhook-Daten → geprüftes Ergebnis), `auszahlungen` (Zeitraum → Auszahlungen und Gebühren).
3. **Erstattungen:** `erstattung_anlegen` (Zahlungsreferenz, Betrag, Währung, `erstattung_id`, Grund) und `erstattung_status`; jedes Plugin muss sie können (Korrektur 1.0.5, [42](42-geschaeftsregeln-ablaeufe.md)).
4. Zugangsdaten des Anbieters bekommt nur das jeweilige Plugin (systemd-Credentials); `ppc-pay` sieht sie nie.
5. `ppc-pay` prüft jede Plugin-Antwort gegen die eigene Statusabfrage, bevor ZAHLUNG_EINGEGANGEN entsteht. Ein fehlerhaftes oder abgestürztes Plugin sperrt nur seine Zahlarten; die Kasse zeigt dann die übrigen.
6. Für Tests gibt es ein **Simulator-Plugin** ([31](31-schnittstellentests-risiko.md)), das jedes Verhalten nachstellen kann.
7. Das Protokoll ist versioniert; `ppc-pay` spricht immer die aktuelle und die vorige Version (Rückfall, [36](36-release-zyklus-rueckfall.md)).

**Reihenfolge:**
1. Phase 1 benötigt keinen Onlineanbieter. Phase 2 beginnt mit Kreditkarten über `pay-stripe`, parallel zu den Bankwegen (O-108: kein mPAY24).
2. Phase 3 schaltet im selben Plugin Karte, Klarna und PayPal für Private frei (Entscheidung 16.12.2026). Freischaltung je Methode nach Abnahme einschließlich Erstattung und Abgleich.

Der Stripe-Ablauf unten ist ein Beispiel. Technische Details und Statusübergänge für jeden Anbieter separat prüfen.

### mPAY24 (entfällt, Entscheidung 16.12.2026, O-108)

Kreditkarten laufen in allen Phasen über Stripe. Die folgenden Angaben bleiben nur als Rückfall stehen, falls Stripe für PPC nicht verfügbar ist.

- Anbieter: mPAY24 GmbH, heute Teil von Unzer (Dokumentation „Unzer Austria (mPAY24)“). Unterstützt laut Dokumentation Visa, Mastercard, Maestro, eps, Lastschrift, Wero und weitere Verfahren.
- Anbindung: Weiterleitung auf die mPAY24-Zahlungsseite (PayPage) als ganze Seite, kein iframe. Die Schnittstelle ist SOAP-basiert; sie wird **nicht** in Rust gebaut, sondern als Plugin `pay-mpay24` (voraussichtlich C#).
- Bestätigung: Benachrichtigung an `ppc-payhook`, weiter an `ppc-pay` und das Plugin, danach eigene Statusabfrage.
- Kartendaten berühren PPC auch hier nie.

## Rabatte je Zahlart

| Eigenschaft | Regel |
|---|---|
| Ebenen | Standard je Zahlart, abweichend je Artikelgruppe, je Artikel und je Kunde; spezifischere Ebene gewinnt |
| Form | Prozent oder Betrag, mit Höchstbetrag |
| Anzeige | **überall**: Produktseite („mit Überweisung 8,30 € günstiger“), Paketseite, Warenkorb, Kasse, Angebot, Rechnung (Skonto) |
| Rechnung | Skonto bei Zahlung binnen Frist ist ein Rabatt der Zahlart Überweisung |
| Journal | jeder Rabatt einzeln im Ereignis VERKAUF |
| Kalkulation | Mindestaufschlag gilt vor dem Zahlart-Rabatt, Mindestdeckungsbeitrag nach allen Vergünstigungen ([42](42-geschaeftsregeln-ablaeufe.md)); Zahlungskosten stecken im Aufschlag, nicht im Gestehungspreis |

## Ablauf Stripe

1. Die Kasse legt über `ppc-pay` und das Plugin `pay-stripe` eine Checkout Session an, der Kunde zahlt auf der Seite von Stripe.
2. Stripe meldet per Webhook an `ppc-payhook`; die Signatur prüft das Plugin.
3. `ppc-pay` fragt den Status über das Plugin bei Stripe nach, bevor ZAHLUNG_EINGEGANGEN entsteht. Doppelte Webhooks verhindert die dauerhafte Eindeutigkeit (`anbieter`, `ereignis_id`) in PostgreSQL ([40](40-ausfallmodell-integritaet.md)).
4. Erstattungen bevorzugt als Überweisung, wenn vereinbart; sonst über Stripe auf das ursprüngliche Zahlungsmittel (siehe unten und [42](42-geschaeftsregeln-ablaeufe.md)).
5. Auszahlungen und Gebühren liest ppc-core täglich. Stripe ist ein eigenes Verrechnungskonto in der Buchhaltung.

## SEPA über EBICS

**Übergang bis EBICS (O-14 erst 2027, Vorschlag O-87):** `ppc-bank` liest und schreibt dieselben Dateien auch ohne EBICS. Der Kontoauszug wird täglich als camt.053 aus George heruntergeladen und in der Admin-App hochgeladen (Stufe 2 der Admin-Sicherheit); der Abgleich läuft wie mit EBICS. Lastschriften und Rücküberweisungen erzeugt `ppc-bank` als pain.008 bzw. pain.001; Wolfgang lädt sie in George hoch und gibt sie dort frei. Ein Hochladen derselben Datei zweimal wird über die Nachrichten-ID erkannt und abgelehnt.

`ppc-bank` spricht EBICS 3.0 mit der Sparkasse (weitere Banken später). Die EBICS-Schlüssel sind Bankschlüssel und keine eigene PKI. Sie liegen auf der App-VM als verschlüsselte Datei, die Freischaltung erfolgt einmalig über den INI-Brief der Bank (V-04).

| Aufgabe | Nachricht | Takt |
|---|---|---|
| Kontoauszug, Zahlungseingänge | camt.053 (Tag), camt.054 (Einzelavis) | mehrmals täglich |
| Lastschriften einreichen | pain.008 | täglich, mit Vorlauf laut Fälligkeit |
| Rücküberweisung von Guthaben, Lieferantenzahlungen (optional) | pain.001 | täglich; Freigabe in der Admin-App mit Passkey |
| Rücklastschriften | camt.054 bzw. pain.002 | mehrmals täglich |

**Mandate:**
- Gläubiger-Identifikationsnummer von PPC (bei der OeNB beantragen, V-13).
- Mandat online im Konto (CORE) mit Mandatsreferenz, Datum, IBAN, Name; MANDAT_ERTEILT. B2B-Mandate muss der Kunde zusätzlich seiner Bank bestätigen.
- Vorabinformation (Pre-Notification) mit Betrag und Datum per Mail, Frist laut AGB (z. B. 2 Tage statt 14).
- Widerruf jederzeit im Konto; MANDAT_WIDERRUFEN.

## Ablauf Überweisung

1. Rechnung und Kasse zeigen einen EPC-QR-Code mit IBAN, Betrag und Verwendungszweck (Rechnungsnummer mit Prüfziffer). **Festgelegt 9.12.2026 (Wolfgang Preier):** Belegnummern haben 6 Stellen (`RE-2027-000001`). Die **Zahlungsreferenz** besteht nur aus Ziffern: Kreisbuchstaben als dezimale ASCII-Codes (R = 82, E = 69), Jahr, 6-stellige Nummer, davor 2 Prüfziffern nach ISO 7064 MOD 97-10 wie bei der IBAN (Prüfziffer = 98 − (Zahl · 100 mod 97)). Beispiel `RE-2027-000001` → `9382692027000001`; Prüfung: die ersten zwei Ziffern ans Ende, Rest mod 97 muss 1 sein. Sie gilt gleich für Überweisung, Kartenzahlung (Beschreibung) und SEPA-Lastschrift (Verwendungszweck) und ist in den Shop-FAQ erklärt (PPCShop `docs/zahlungsreferenz.md`, `oeffentlich/faq/zahlung-referenz.md`).
2. ppc-core gleicht camt-Eingänge über die Referenz ab, sonst über Betrag und Name als Vorschlag.
3. Skonto wird akzeptiert, wenn die Frist eingehalten ist, sonst bleibt eine Restforderung.
4. Bei Vorkasse gibt der Zahlungseingang die Lieferung frei.

## Mahnwesen

| Stufe | Zeitpunkt (Vorschlag) | Inhalt | Kosten |
|---|---|---|---|
| Zahlungserinnerung | 3 Tage nach Fälligkeit | freundlich, EPC-QR | keine |
| 1. Mahnung | 14 Tage nach Fälligkeit | Frist 7 Tage | Firmen: 40 € Pauschale (§ 458 UGB) |
| 2. Mahnung mit Sperrankündigung | 28 Tage nach Fälligkeit | Hinweis auf Sperre und Leistungssperre | Verzugszinsen |
| Sperre | 35 Tage nach Fälligkeit | siehe unten | – |
| Übergabe an Inkasso oder Anwalt | Entscheidung in der Admin-App | – | – |

Verzugszinsen: Firmen 9,2 %-Punkte über dem Basiszinssatz (§ 456 UGB), Privat 4 % (§ 1000 ABGB). Alle Fristen sind Einstellungen. Jede Mahnung ist ein Beleg (PDF/A) und erzeugt MAHNUNG_ERSTELLT.

## Kundensperre bei Nichtzahlung

| Sperre | Wirkung |
|---|---|
| Rechnungskauf gesperrt | Phase 1 keine Bestellung, in Phase 2 nur verbleibende zulässige Wege |
| Bestellsperre | keine neuen Bestellungen; Konto, Belege und Widerruf bleiben erreichbar |
| Leistungssperre (Abo, Hosting) | Dienst wird nach Vorankündigung (Frist laut Vertrag, z. B. 7 Tage) gesperrt; Daten bleiben erhalten; Colocation: Zugang und Netz gesperrt, Strom bleibt ([19](19-abos-hosting.md)) |

Sperren setzt ppc-core automatisch nach Regel oder PPC manuell; jede Sperre und Entsperrung ist ein Journal-Ereignis mit Grund. Nach Zahlungseingang wird automatisch entsperrt.

## Rückbuchungen

| Fall | Ablauf |
|---|---|
| Rücklastschrift (SEPA) | Rechnung wieder offen, Bankspesen als Forderung (bei Verschulden), Mail an Kunden, Mandat wird nach zwei Rücklastschriften gesperrt; RUECKLASTSCHRIFT |
| Karten-Rückbuchung (Stripe Dispute) | Belege (Bestellung, Übergabenachweis, Mails) aus dem Journal automatisch zusammenstellen und in der Admin-App einreichen; Frist überwachen; RUECKBUCHUNG_KARTE |

## Erstattungen und Auszahlungen

**Vorgabe (6.12.2026):** Es gibt ein **Kundenguthaben**. Es entsteht z. B. aus einer Rücksendung, einem Rücktritt oder einer Gutschrift (GUTHABEN_ZUGANG). **Normalerweise wird es auf das Bankkonto des Kunden zurücküberwiesen** (SEPA über pain.001, Freigabe mit Passkey, GUTHABEN_AUSZAHLUNG). Ab Phase 2 kann Guthaben nur im Rahmen der freigegebenen Wege angerechnet werden (GUTHABEN_VERWENDUNG). **Korrektur 1.0.5:** Die frühere Regel „keine Erstattung über mPAY24 oder Stripe“ entfällt. Rücküberweisung ist der bevorzugte Weg, wenn sie zulässig und vereinbart ist; sonst wird über den ursprünglichen Anbieter erstattet. Das Guthaben ist nie Voraussetzung für eine gesetzliche Rückzahlung ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 1).

| Fall | Umsetzung |
|---|---|
| Kunde hat per Überweisung oder Lastschrift gezahlt | Rücküberweisung auf das Konto, von dem bzw. auf das gezahlt wurde; gleiches Zahlungsmittel, § 14 FAGG erfüllt |
| Firmenkunde, gleich welche Zahlart | Rücküberweisung auf das im Konto hinterlegte Firmenkonto |
| **Privatkunde hat mit Karte, Klarna oder PayPal (über Stripe) gezahlt** | § 14 Abs 1 FAGG verlangt bei einem Rücktritt dasselbe Zahlungsmittel, außer es wird **ausdrücklich etwas anderes vereinbart** und dem Kunden entstehen keine Kosten. Deshalb: Nur in einem separaten, per Passkey bestätigten Vorgang nach dem Rücktritt gibt der Kunde bei gewünschtem Wechsel auf Überweisung seine IBAN an und bestätigt ausdrücklich „Erstattung auf mein Bankkonto“ (ERSTATTUNGSWEG_VEREINBART). Wählt er das nicht, erstattet PPC über den tatsächlich verwendeten Anbieter auf das ursprüngliche Zahlungsmittel (`erstattung_anlegen`); O-49 ist damit erledigt. |
| Frist | Rücktritt: spätestens 14 Tage nach Eingang der Erklärung (§ 14 FAGG); sonst laut AGB |
| IBAN-Prüfung | Name und IBAN werden vor der Auszahlung geprüft (Empfängerüberprüfung der Bank, sofern über EBICS verfügbar) |
| Guthaben | verfällt nicht, nie bar, jederzeit kostenlos auszahlbar; im Konto mit allen Bewegungen sichtbar |

## Sicherheit

1. Zugangsdaten von Stripe und der Bank getrennt auf der App-VM als systemd-Credentials bzw. verschlüsselte Dateien halten.
2. Webhook-Eingang nur über `ppc-payhook`; Signatur- und Statusprüfung.
3. Je Anbieter getrennte Testkonten und Banktestzugang bzw. Simulator für Staging.

Co-Autor: OpenAI Codex
