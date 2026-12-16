# 53 Vertriebsphasen und Zahlungsfreigabe

Vorgabe von Wolfgang Preier vom 16.12.2026, ergänzt am 16.12.2026 abends (ShopPlan 1.0.33: Private auch mit Überweisung und SEPA, Karte, Klarna und PayPal über Stripe); 1.0.34: auch Firmen-Kreditkarten über Stripe, kein mPAY24 (O-108) · Co-Autoren: OpenAI Codex (1.0.32), Claude (1.0.33, 1.0.34)

Diese Reihenfolge ersetzt die frühere Planung „Stripe zuerst“, die Verschiebung von mPAY24 zur App und den Ausschluss von PayPal. Für Zugang und Zahlarten gilt diese Tabelle auch bei älteren Beispielen in Ablaufplänen, Diagrammen und Tests. Die technischen Stufen aus [17](17-umsetzungsplan.md) bleiben als Verweise erhalten. Der interne Start 0 ist keine Verkaufsphase.

| Start | Wer kann im Webshop bestellen? | Zulässige Zahlarten der neuen Gruppe | Technische Zuordnung |
|---|---|---|---|
| Phase 1 | Persönlich von PPC ausgewählte, bereits bekannte Direktkunden | **Ausschließlich Kauf auf Rechnung** | Stufe 1a |
| Phase 2 | Zusätzlich registrierte und bestätigte Firmenkunden nach Anmeldung | **Rechnung, Direktüberweisung, SEPA-Lastschrift, Kreditkarte über Stripe** | Stufe 1b |
| Phase 3 | Zusätzlich Laufkundschaft und Privatkunden | **Direktüberweisung und SEPA-Lastschrift** ohne Online-Limit; **Karte, Klarna und PayPal über Stripe** bis einschließlich **1.000,00 € brutto je Bestellung** zum Start | Stufe 2 |

Die Freischaltungen ergänzen einander. Nach Phase 3 bleibt beim Direktkunden die Rechnung erhalten. Ein Firmenkonto erhält keine privaten Zahlungswege. Eine Person mit mehreren Berechtigungen wählt den Einkaufskontext vor der Kasse. Bei Wechsel Preise, Steuer, Lieferbarkeit, Rabatte, Berechtigungen und Freigabe neu berechnen. Keine stillschweigende Umstufung.

## Phase 1 · Einladung und Rechnung

Vor Einladung Bestandsdaten nach [20](20-kundenkonto.md) und AP-14 abgleichen. H1/H2 vor AP-18 und vor Freigabe 1a, BaFG-Prüfung vor erstem relevanten Angebot.

1. PPC legt den Kunden an oder wählt den vorhandenen Datensatz, prüft die Rechnungsadresse, legt das Zahlungsziel fest und gibt den Webzugang persönlich frei. Keine öffentliche Registrierung. Einladung einmalig, befristet und widerrufbar. Ein bloßer Link genügt nicht zum Bestellen.
2. Kunde bestätigt Zugang nach [20](20-kundenkonto.md), meldet sich an, prüft Warenkorb und Lieferart und sieht „Kauf auf Rechnung“ mit Fälligkeit. PPC kann weiterhin im Auftrag eines Kunden ohne Webzugang erfassen.
3. Der Kern prüft offene Forderungen, Sperren und Bestellgrenze. Nach Annahme folgt Lieferung nach den vereinbarten Bedingungen ohne vorherige Zahlung. Rechnung mit Zahlungsreferenz, Überweisung nach Rechnungsstellung, Bankabgleich, offener Posten und gegebenenfalls Mahnung bilden einen Vorgang. Ein EPC-QR auf der Rechnung ist keine zweite Kassenoption.
4. Bei Rechnungssperre Bestellung anhalten, Grund und Kontakt anzeigen. Keine Umleitung zu einem Zahlungsanbieter. Diese Phase muss ohne deren Konten, Plugins und Webhooks funktionieren.

„Direktkunde“ beschreibt die persönliche Freigabe. Die Eigenschaft als Verbraucher oder Unternehmer bleibt getrennt. Auch ein persönlich bekannter privater Käufer durchläuft die für ihn vorgesehenen Informations-, Rücktritts- und Erstattungsabläufe bereits in Phase 1. Die allgemeine Privatkundenregistrierung öffnet erst in Phase 3.

## Phase 2 · Firmenregistrierung und Anmeldung

Firma registriert sich, bestätigt Kontakt und richtet die Anmeldung ein. Firmenzugehörigkeit, Vertretungsrecht und UID bzw. alternative PPC-Prüfung nach Kapitel 20 dokumentieren. Eine UID allein belegt keine Vertretungsberechtigung. Bis zur Bestätigung keine Firmenbestellung. Bestehende Direktkunden nur nach Zuordnung zum richtigen Firmenkonto übernehmen, Historie erhalten.

| Auswahl | Bedingung für die Abwicklung | Fehlerweg |
|---|---|---|
| Rechnung | Rechnungskauf freigegeben, Zahlungsziel und ggf. Skonto sichtbar | Bei Sperre nur andere zulässige Firmenwege anbieten |
| Direktüberweisung | Vorkasse mit EPC-QR und eindeutiger Referenz, Versand nach zugeordnetem Eingang | Fehlbetrag oder unklarer Bezug zur Prüfung |
| SEPA-Lastschrift | Vor Aktivierung Verfahren gemäß O-110 und Bankvertrag bestätigen. Gültiges Firmenmandat, freigegebener Einzug über die Bank, Vorabinformation und Fälligkeit dokumentiert | Widerrufenes Mandat sperrt Einzug, Rücklastschrift öffnet Forderung wieder |
| Kreditkarte über Stripe | Stripe-Zahlungsseite nur mit Karten (alle Kartenmarken, die Stripe für PPC freischaltet, z. B. Visa, Mastercard, American Express; für Firmen kein Klarna und kein PayPal), Betrag und Auftragsversion prüfen, bestätigte Zahlung abgleichen; **kein Online-Limit** für bestätigte Firmen, nur kumulierte Bestellgrenze | Abbruch erlaubt neuen Versuch erst nach Statusklärung |

## Phase 3 · Öffentlicher Verkauf

Laufkundschaft kann den Katalog frei nutzen und sich ohne Einladung als Neukunde anmelden. Für den Kauf bleibt die bestätigte Anmeldung gemäß SV-01 bestehen. Ein Gastkauf ohne Konto ist damit nicht eingeführt.

**Zahlarten für Private (Vorgabe 16.12.2026 abends):**

| Auswahl | Abwicklung | Grenze |
|---|---|---|
| Direktüberweisung | Vorkasse mit EPC-QR und Zahlungsreferenz, Versand nach zugeordnetem Bankeingang, Zahlart-Rabatt nach [08](08-zahlung.md) | kein Online-Limit, nur kumulierte Bestellgrenze |
| SEPA-Lastschrift | CORE-Mandat des Kunden, Einzug über die Bank (pain.008), Vorabinformation; Rücklastschrift öffnet die Forderung wieder und sperrt Lastschrift bis zur Klärung | kein Online-Limit, nur kumulierte Bestellgrenze |
| Karte (Kredit- und Debitkarten, Wallets) | Stripe | 1.000,00 € brutto |
| Klarna | über Stripe | 1.000,00 € brutto |
| PayPal | über Stripe | 1.000,00 € brutto |

**Ein Kartenanbieter für alle Phasen (Entscheidungen 16.12.2026, O-108):** Auch Firmen zahlen in Phase 2 mit Kreditkarte über Stripe; mPAY24 entfällt. Karte, Klarna und PayPal laufen alle über **Stripe** mit einem einzigen Plugin `pay-stripe`; ein Vertrag, ein Webhook-Weg, ein Auszahlungs- und Gebührenabgleich, ein BMD-Verrechnungskonto. Im Shop erscheinen sie als getrennte Optionen; gespeichert wird der Stripe-Zahlungsvorgang mit der tatsächlich gewählten Methode. Ob Stripe für PPC in Österreich Klarna und PayPal freischaltet und welche Klarna-Varianten (sofort, 30 Tage, Raten) dabei angeboten werden, klärt V-02 (O-107). Falls eine Methode über Stripe nicht verfügbar ist, bleibt sie gesperrt, bis Wolfgang über einen eigenen Vertrag entscheidet.

### Zwei unabhängige Prüfungen

* **Online-Limit** für Karte, Klarna und PayPal über Stripe anfangs jeweils 100.000 Eurocent inklusive Umsatzsteuer, Versand und Zuschlägen nach wirksamen Rabatten. Maßgeblich ist der gesamte Bruttoauftragswert vor Verrechnung von Guthaben, Teilzahlungen oder Anzahlungen. In Eurocent aus der verbindlichen Auftragsrevision berechnen. Keine Aufteilung eines Auftrags auf mehrere Zahlungen zur Umgehung. Das Limit gilt nicht für Kreditkarten bestätigter Firmen über Stripe, SEPA-Lastschrift, Direktüberweisung oder Rechnung. Wer über dem Limit kauft, kann als Privatkunde per Direktüberweisung oder SEPA-Lastschrift bezahlen.
* **Kumulierte Bestellgrenze** nach [42](42-geschaeftsregeln-ablaeufe.md) zusätzlich prüfen. Auch bei Sofortannahme (O-92) bleibt K-17 zwingend. Eine Kundenfreigabe kann diese Grenze überschreiten, hebt das Online-Limit aber nie auf. 600 € offen plus 500 € neuer Einkauf erfordert bei 1.000 € Kundenlimit eine Freigabe. 1.000,01 € neuer Einkauf bleibt bei Karte, Klarna und PayPal auch mit Freigabe gesperrt; Überweisung und Lastschrift bleiben möglich.

Über dem Online-Limit vor der Bestellung erklären, um wie viel der Betrag zu hoch ist. Direktüberweisung oder SEPA-Lastschrift anbieten, Warenkorb ändern oder unverbindliche Anfrage an PPC ermöglichen. Ohne zulässige Zahlart keine verbindliche Bestellung, keine Zahlungsanforderung und keine automatische Rechnung. Bei späterer Änderung des Startlimits Wert, Gültigkeitsbeginn, Freigebenden und Version protokollieren. Alte Aufträge für Abgleich und Erstattung weiterhin nach ihrer ursprünglichen Zahlungsreferenz bearbeiten.

### Gemeinsame technische Abnahme

Für Web, Admin, App, API und MCP gilt dieselbe Entscheidung im Kern. Beim Laden der Kasse, vor Bestellannahme und unmittelbar vor Erzeugung eines Zahlungsversuchs erneut prüfen. Eine alte Sitzung, ein geteilter Link oder ein wiederholter Auftrag darf keine neu gesperrte Zahlart aktivieren. Nur einen offenen Zahlungsversuch pro Auftrag zulassen. Bei widersprüchlichem oder verspätetem Ergebnis Auslieferung anhalten und zuerst extern abgleichen.

Je Anbieter (Bank, Stripe) getrennte Zugangsdaten, Testumgebung, Zahlungsreferenzen, Gebühren, Auszahlungen und Erstattungen abgleichen. Auch bei deaktivierten Neukäufen müssen alte Rückmeldungen und Rückzahlungen funktionieren. Für jeden freigegebenen Weg Erfolg, Abbruch, Doppelnachricht, Zeitüberschreitung und Rückabwicklung bis ins BMD-Testkonto prüfen. Beim Rückfall nur neue Käufe der betroffenen Phase sperren. Belege, Support, Rücktritt, Forderungen und Erstattungen bleiben verfügbar.

Die [Rollenproben](52-beratung-terminplan.md) gelten je Phase. Die Fälle PH-01 bis PH-18 im [Testkatalog](../tests/szenarien.md) ergänzen die bestehenden Zahlungsfälle. Für jede Kombination aus Rolle und Zahlungsweg läuft ein eigener automatischer Test. Vor jeder Erweiterung alle früheren Phasen erneut testen.
