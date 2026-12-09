# 37 Servicedienste: Anlagenverzeichnis, Zero-Touch-Nachbestellung, KI-Angebots-Konfigurator

> **Verbindlich (seit 1.0.5):** Der „Digitale Zwilling“ heißt ab jetzt **„PPC Anlagenverzeichnis“** (Lebenszyklus- und Sicherheitsübersicht); Status Grün/Orange/Rot/**Grau** mit Datum und Quelle der letzten Prüfung ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 10). Der Bericht enthält keinen eigenen Hash mehr; geprüft wird über ein getrenntes signiertes Manifest ([40](40-ausfallmodell-integritaet.md)). Neue Ideen stehen im [Erweiterungskatalog](43-erweiterungskatalog.md).

**Vorgabe (7.12.2026):** Drei Ideen werden eingeplant. Alle drei bauen auf vorhandenen Teilen auf: Geräteakte mit Seriennummern ([20](20-kundenkonto.md)), Update-Zeiträume nach VGG und CRA ([24](24-rechtstexte.md)), DYMO-Etiketten ([09](09-lieferung.md)), Pakete und Lager ([07](07-import-preis.md), [35](35-verkauf-firmenfunktionen.md)), lokale KI ([34](34-ki-lokal.md)) und Angebotsanfrage (SV-02).

## 1 „PPC Anlagenverzeichnis“: Service-Abo für Firmenkunden (bisher „Digitaler Zwilling“)

### Leistung

Ein B2B-Abo (Vorschlag **19 € netto je Monat und Firma**, O-70) für Firmenkunden. Einmal im Quartal erzeugt der Shop automatisch einen **„IT-Sicherheits- und Update-Bericht“** als PDF/A für die Geschäftsführung und die NIS-2-Dokumentation. Er zeigt, welche Geräte des Unternehmens noch Sicherheitsupdates erhalten und welche ersetzt werden sollten.

**Ausdrücklicher Hinweis (Vorgabe 7.12.2026)**, auf der Abo-Seite, in der Kasse, in den Bedingungen R-46 und auf der ersten Seite jedes Berichts:

> Das Anlagenverzeichnis ist **ein Bericht**. Er enthält **keine Updates** und keine Wartung. Das Einspielen von Updates, Wartung und Ersatz bietet PPC gerne **gesondert** an.

Jeder Bericht endet deshalb mit dem Abschnitt „Was wir für Sie tun können“ (Update-Service, Wartungsvertrag, Ersatzangebot) mit Link zur Angebotsanfrage.

| Teil | Inhalt |
|---|---|
| Gerätebestand | alle Geräte aus der Geräteakte: von PPC gekauft (automatisch, mit Seriennummer aus dem Journal) und **bestehende Anlagen und Fremdgeräte** (siehe „Bestandsanlagen erfassen“) |
| Wartungsverträge | je Gerät: Vertrag vorhanden ja/nein, Anbieter, Laufzeit, Ende; Hinweis bei Ablauf in den nächsten 90 Tagen |
| Update-Status je Gerät | **Grün**: Updates zugesagt für mehr als 12 Monate; **Orange**: Ende der Updates in den nächsten 12 Monaten; **Rot**: keine Sicherheitsupdates mehr oder unbekannt |
| Quelle des Update-Endes | Herstellerangabe zum **Unterstützungszeitraum** (CRA Art 13: Hersteller müssen ihn ab 11.12.2027 angeben; bis dahin aus Herstellerseiten, Datenblättern und Lieferantenfeeds), Update-Zeitraum nach § 7 VGG, Betriebssystem-Lebenszyklus (z. B. Windows-Versionen, Firmware); jede Angabe mit **Quelle und Datum** |
| Gewährleistung, Garantie | Ende je Gerät aus dem Journal und den Herstellerdaten |
| Wartungshistorie | Tickets, Reparaturen, Updates durch PPC aus dem Journal |
| Empfehlung | je Rot/Orange-Gerät ein passender Ersatz aus dem Sortiment mit Preis aus ppc-core; daraus ein **Angebotsentwurf** |
| Zusammenfassung | Anzahl Grün/Orange/Rot, Kosten des empfohlenen Ersatzes, Veränderung zum Vorquartal; kurzer Text der lokalen KI (gekennzeichnet, Art 50 KI-VO), alle Zahlen aus den Daten, nie von der KI |

### Bestandsanlagen erfassen (Vorgabe 7.12.2026)

Zum Anlagenverzeichnis gehören auch die **Anlagen, die beim Kunden schon bestehen**, also Geräte, die nicht bei PPC gekauft wurden. Das Kundenkonto wird dafür um **Fremdgeräte** erweitert:

| Feld | Inhalt |
|---|---|
| Gerät | Art (PC, Laptop, Server, NAS, Drucker, Netzwerk, Firewall, Software/Lizenz …), Hersteller, Modell, Seriennummer, Firmware- bzw. Betriebssystem-Version |
| **Anschaffungsdatum** | Datum (oder Monat/Jahr, wenn nicht genauer bekannt) |
| **Quelle** | wo gekauft (Händler, Hersteller, Übernahme, Leasingrückläufer …), optional Rechnungsnummer und Beleg als PDF |
| **Wartungsvertrag** | ja/nein; Anbieter (PPC oder Dritte), Vertragsnummer, Leistung (z. B. Vor-Ort, Next Business Day), Beginn, Ende, Verlängerung; Beleg als PDF |
| Garantie | Herstellergarantie bzw. erweiterte Garantie mit Ende |
| Standort, Benutzer | optional, frei wählbar (Personendaten des Kunden, Auftragsverarbeitung) |
| Status | in Betrieb, Reserve, ausgemustert (mit Datum) |

**Wege der Erfassung:**
1. Der Kunde trägt selbst im Konto ein, einzeln oder mehrere Geräte gleicher Art auf einmal.
2. PPC erfasst bei einem Vor-Ort-Termin mit der Zustellseite (Seriennummer per Kamera, Foto des Typenschilds), auf Wunsch als Dienstleistung nach Aufwand (105 €/h).
3. PPC übernimmt eine bestehende Liste des Kunden in der Admin-App (eine Liste zur Übernahme ist keine Bestellung, daher ist das kein Widerspruch zu „keine CSV-Bestellung“).

Fremdgeräte stehen in der Geräteakte getrennt von den bei PPC gekauften Geräten („Fremdgerät, Angaben des Kunden“). Sie sind keine Buchungsdaten, kommen nicht ins Journal als Verkauf und werden auf Wunsch jederzeit gelöscht. Änderungen werden protokolliert (GERAET_ERFASST_DURCH_KUNDE, GERAET_GEAENDERT, GERAET_AUSGEMUSTERT).

### Ablauf

1. Quartalslauf am ersten Werktag des Quartals (Einstellung); erzeugt je Abo-Kunde den Bericht mit ppc-docgen (Typst-Vorlage, PDF/A-3b).
2. **Siegel:** Der Bericht wird vom Signierdienst `ppc-signer` gesiegelt (Ed25519 + ML-DSA-65, wie das Journal). Auf der letzten Seite stehen Hash und ein QR-Code zur **öffentlichen Prüfseite** (`offen.ppcshop.online/pruefen`). Das ist keine eigene PKI: geprüft wird gegen den öffentlich verlautbarten Schlüssel. Ein qualifiziertes elektronisches Siegel nach eIDAS eines Vertrauensdiensteanbieters ist als spätere Option offen (O-71).
3. Bericht im Kundenkonto unter „Berichte“, Mail an die im Konto hinterlegten Empfänger (z. B. Geschäftsführung), Ereignis BERICHT_ERSTELLT.
4. **Folgeaufträge:** Für Rot/Orange-Geräte entsteht ein **Angebotsentwurf**. Die Admin-App zeigt alle Entwürfe zur Prüfung; erst nach Freigabe durch PPC geht das Angebot an den Kunden (keine automatische Bestellung, keine automatische Mail mit Preis ohne Freigabe). Erinnerung an Gewährleistungsende und Update-Ende 90 Tage vorher.

### Abrechnung und Recht

| Punkt | Festlegung |
|---|---|
| Vertrag | Software-Abo im Sinn von [19](19-abos-hosting.md), nur für Firmen (B2B), monatlich kündbar zum Quartalsende (Vorschlag), Abrechnung über SEPA-B2B-Lastschrift oder Rechnung |
| Bedingungen | neuer Rechtstext **R-46 „Besondere Bedingungen Anlagenverzeichnis“**: Bericht ist eine Information auf Basis der verfügbaren Herstellerangaben, **keine** Bestätigung der NIS-2-Konformität, keine Haftung für falsche Herstellerangaben; Daten des Kunden (vom Kunden eingetragene Geräte) sind Auftragsverarbeitung, soweit Personendaten (Benutzernamen) enthalten sind → AVV (R-25) |
| NIS-2 | PPC selbst ist voraussichtlich nicht erfasst (Kleinstunternehmen, [recht/](../recht/README.md)); Kunden, die unter das **NISG 2026** fallen (in Kraft seit 1.10.2026), brauchen ein Verzeichnis ihrer Anlagen und ein Schwachstellen- und Patchmanagement. Der Bericht ist dafür ein Baustein, nicht die ganze Pflicht. So wird er beworben. |
| Datenschutz | Gerätedaten mit Benutzer- oder Standortangaben sind Personendaten des Kunden; Verarbeitung nur für den Bericht; Löschung mit Vertragsende plus 90 Tage, Belege bleiben |

### Aufwand

Rund **eine Modulwoche** (Woche 21): Erfassung von Bestandsanlagen und Fremdgeräten mit Anschaffungsdatum, Quelle und Wartungsverträgen, Datenfelder „Unterstützungsende“ und „Quelle“, Quartalslauf, Typst-Vorlage, Siegel und Prüfseite, Angebotsentwürfe. Laufender Aufwand: Pflege der Update-Enden für Fremdgeräte; bei 1.000 Artikeln und Kundengeräten außerhalb des Sortiments schätzungsweise 1 bis 2 Stunden im Monat, teils durch die lokale KI vorbereitet (Vorschlag, Freigabe durch PPC).

## 2 „Zero-Touch-Nachbestellung“ per QR-Code am Gerät oder Regal

### Ablauf

1. Beim Verkauf eines Druckers (oder auf Wunsch für ein Toner-Regal) druckt die Admin-App ein zusätzliches **DYMO-Etikett 11354** mit Pinguin-QR und dem Text **„Toner leer? Scannen zum Nachbestellen“**.
2. Der QR-Code enthält nur `www.ppcshop.online/n/<Code>`; der Code ist nicht erratbar und gehört zu **einem Gerät in der Geräteakte** (bzw. einem Regal mit hinterlegter Artikelliste).
3. Der Kunde scannt mit der normalen Handy-Kamera und landet **ohne App** auf der mobilen Bestellseite mit **vorausgewähltem passendem Verbrauchsmaterial** (Toner, Trommel, Tinte). Die Zuordnung kommt aus der Kompatibilitätstabelle ([07](07-import-preis.md)); gibt es Original und kompatibel, wählt der Kunde.
4. Anmeldung und Bestätigung mit **Passkey** (Face ID, Fingerabdruck); ohne Konto keine Bestellung (SV-01). Ist der Passkey nur am PC gespeichert, geht die Anmeldung per Handy-QR über das Passkey-Verfahren des Browsers (Hybrid).
5. Lieferadresse, Zahlart und Menge kommen aus dem Konto bzw. der letzten Bestellung; der Kunde tippt „Zahlungspflichtig bestellen“. Pflichtinformationen (§ 4 FAGG, § 9 ECG) stehen auch auf der kurzen Seite.

### Regeln

| Punkt | Festlegung |
|---|---|
| Wer darf bestellen | nur angemeldete Benutzer der Firma, denen das Gerät gehört, mit dem Recht „bestellen“; **Budgets und Freigaben** gelten wie sonst (SV-05) |
| Fremde scannen | sehen nur „Verbrauchsmaterial für Gerät …, Anmeldung nötig“; keine Kundendaten |
| Doppelbestellung | Hinweis, wenn für dieses Gerät in den letzten 14 Tagen schon bestellt wurde |
| Zustellung | normale Zustellregeln ([09](09-lieferung.md)); Kleinmengen unter 100 € netto als Paket, mit Hinweis auf die Staffel |
| Etikett ersetzen | in der Admin-App bzw. im Konto sperrbar und neu druckbar (alter Code wird ungültig) |
| Journal | Kanal `qr-nachbestellung`, Ereignis NACHBESTELL_CODE_ERSTELLT bzw. _GESPERRT |

### Aufwand

Rund **drei Tage** in Woche 21: Code-Verwaltung, mobile Bestellseite (gleiche Kasse, schlankes Template), Etikettvorlage. Voraussetzung: Kompatibilitätstabelle Drucker → Verbrauchsmaterial (Woche 15).

## 3 KI-gestützter „Angebots-Konfigurator“

### Ablauf

Ein Firmenkunde schreibt in die KI-Suche z. B. „Wir brauchen 3 Arbeitsplätze für die Buchhaltung, je 2 Monitore, leise PCs, inklusive Aufbau in Oberwart nächsten Monat“.

**Modell und Zugriff (Vorgabe 7.12.2026):** Der Konfigurator läuft mit einer **lokalen Open-Weight-KI auf einem eigenen Server** (KI-VM, [34](34-ki-lokal.md)) mit Zugriff auf alle nötigen Daten. Eingesetzt wird jeweils das **aktuell beste freie Reasoning-Modell, das auf Textaufgaben optimiert ist** (offene Gewichte, Lizenz für gewerbliche Nutzung). Das Modell greift **direkt auf den eigenen MCP** zu: auf die Werkzeuge von `ppc-mcp` (Katalog, Pakete, Warenkorb vorbereiten) und auf ein internes, nur lesendes Werkzeugprofil für Lagerstand, Lieferprognose, Zustellregel und Zusatzleistungen. Schreiben darf es nur den Warenkorb-Entwurf und die Angebotsanfrage.

1. Die **lokale KI** ([34](34-ki-lokal.md)) zerlegt die Anfrage in Bedarf: Menge, Pakettyp (Arbeitsplatz), Merkmale („leise“ → Geräuschwert aus den Datenblättern), Zubehör (2 Monitore je Platz), Dienstleistung (Aufbau), Ort und Zeitraum.
2. Sie ruft **nur Werkzeuge von ppc-core** auf: Pakete und Artikel nach Merkmalen suchen, Lagerstand und Lieferprognose abfragen, Zustellregel für den Ort prüfen (Oberwart liegt im Zustellgebiet), Zusatzleistung „Einrichtung vor Ort“ hinzufügen.
3. Ergebnis ist ein **Warenkorb-Entwurf** mit Begründung je Position („leise: 22 dB laut Datenblatt“). **Preise, Steuer und Lieferkosten rechnet ppc-core**, nie die KI.
4. Der Kunde sieht den Entwurf, kann ändern und klickt **„Unverbindliches PDF-Angebot jetzt zusenden“**. Das ist derselbe Ablauf wie die Angebotsanfrage aus dem Warenkorb (SV-02): ppc-docgen erzeugt das PDF, die KI schreibt die Begleitmail (gekennzeichnet).
5. Ohne Anmeldung möglich (wie SV-02, mit ALTCHA und Mengenbegrenzung); bestellen nur mit Konto.
6. Der Terminwunsch („nächsten Monat“) wird als Anfrage an PPC übernommen; einen fixen Termin bestätigt PPC (Tourenplanung).

### Grenzen und Sicherheit

| Punkt | Regel |
|---|---|
| Halluzination | die KI darf nur Artikel aus dem Werkzeug-Ergebnis verwenden; ppc-core lehnt unbekannte Artikelnummern ab |
| Rechte über MCP | eigenes MCP-Profil `ki-konfigurator`: lesen wie oben, schreiben nur Entwurf und Anfrage; keine Kundendaten anderer Kunden, keine Einkaufspreise, Margen oder Lieferanten; jeder Aufruf protokolliert |
| Modellwechsel | vierteljährlich prüfen, ob ein besseres freies Reasoning-Modell verfügbar ist; Wechsel nur nach bestandenem Prüfsatz (KI-09, KI-10 und 30 typische Anfragen) als Release nach [36](36-release-zyklus-rueckfall.md), Rückfall auf das alte Modell jederzeit möglich |
| Unklare Anfrage | die KI fragt nach (höchstens zwei Rückfragen), sonst schlägt sie den Kontakt zu PPC vor |
| Missbrauch | Begrenzung je Sitzung und IP; keine Ausgabe von Einkaufspreisen, Margen oder Lagerorten |
| Nachvollziehbarkeit | Anfrage, Werkzeugaufrufe und Entwurf werden 90 Tage gespeichert (Datenschutzerklärung ergänzt, R-06) |
| Kennzeichnung | „Dieser Vorschlag wurde von einer KI zusammengestellt; Preise und Verfügbarkeit stammen aus unserem System.“ (Art 50 KI-VO, R-14) |

### Aufwand

Rund **drei Tage** in Woche 19 (zusammen mit SV-02): Werkzeugsatz für die KI, Prüfsatz mit 30 typischen Anfragen (KI-09, KI-10), Oberfläche in der KI-Suche.

## Zeitplan und Szenarien

| Woche | Inhalt |
|---|---|
| 19 | KI-Angebots-Konfigurator (mit Firmen und Angeboten) |
| 21 | Anlagenverzeichnis und Zero-Touch-Nachbestellung → **Start 5** |

Szenarien: DZ-01 bis DZ-06, ZT-01 bis ZT-05, KI-09 und KI-10 in [tests/szenarien.md](../tests/szenarien.md).
