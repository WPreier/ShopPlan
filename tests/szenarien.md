# Szenarienkatalog

Jedes Szenario hat eine ID, eine Priorität (A = muss vor Start grün sein, B = vor Start 2, C = laufend) und, wo zutreffend, die Rechtsgrundlage. `ppc-testclient` und der KI-Prüfprompt verwenden dieselben IDs.

## Katalog und Suche (KAT)

| ID | P | Ablauf | Erwartung | Grundlage |
|---|---|---|---|---|
| KAT-01 | A | Volltextsuche „Mini-PC“, Filter Preis und Lieferzeit | passende Treffer, Bruttopreise, Lieferbarkeit | PrAG |
| KAT-02 | A | Produktseite aufrufen | Herstellerangaben, Produktkennung, Abbildung, Warnhinweise vorhanden | Art 19 GPSR |
| KAT-03 | A | Monitor-Seite | Energieetikett und Produktdatenblatt verlinkt, Effizienzklasse sichtbar | VO 2019/2013 |
| KAT-04 | A | Laptop-Seite | Ladegerät-Piktogramm, Ladeetikett, Variante ohne Netzteil wählbar | RL 2022/2380 |
| KAT-05 | A | Aktion mit Streichpreis | niedrigster Preis der letzten 30 Tage angegeben und korrekt | § 9a PrAG |
| KAT-06 | A | Produktseite ab 27.9.2026 | harmonisierter Gewährleistungs-Hinweis; Haltbarkeitslabel, wenn der Hersteller eine Garantie gibt | RL 2024/825 |
| KAT-07 | B | Preis wird veröffentlicht | Seite zeigt den neuen Preis binnen 5 Minuten | Plan |
| KAT-08 | B | angemeldeter Firmenkunde mit Konditionen | Kundenpreis über `/api/preise`, ohne JavaScript Listenpreis | Plan |
| KAT-09 | C | unbekannter Pfad, Pfad mit `..`, Symlink | 404 aus seda ohne Dateizugriff | Sicherheit |

## Konto (KON)

| ID | P | Ablauf | Erwartung |
|---|---|---|---|
| KON-01 | A | Registrierung mit E-Mail-Bestätigung | Konto erst nach Bestätigung und eingerichtetem zweiten Faktor aktiv |
| KON-02 | A | Anmeldung mit Passwort + TOTP | Sitzung mit `__Host-`-Cookie, SameSite=Strict |
| KON-03 | A | Anmeldung mit Passkey | gelingt ohne Passwort |
| KON-04 | A | fünf falsche Passwörter | Wartezeit steigt, Mail an Kunden |
| KON-05 | A | Wiederherstellungscode verwenden | Code nur einmal gültig |
| KON-06 | A | fremde Bestellnummer in URL | 404, kein Datenleck |
| KON-07 | B | DSGVO-Auskunft | vollständige Datei binnen Frist, Ereignis im Protokoll |
| KON-08 | B | Löschantrag mit offener Aufbewahrungspflicht | Konto gesperrt, Personendaten nach Fristablauf gelöscht, Journal bleibt pseudonym |

## Kasse (KAS)

| ID | P | Kunde, Adresse, Lieferart | Erwartung | Grundlage |
|---|---|---|---|---|
| KAS-01 | A | Privat AT, ≤ 200 km, Zustellung | brutto, 0 € Versand, Online-Zahlung | UStG, Plan |
| KAS-02 | A | Privat AT, > 200 km, Paket 3,2 kg | 25 € + 10 €/kg nach vereinbarter Rundung (O-02) | Plan |
| KAS-03 | A | Privat AT, Abholung | 0 € Versand | Plan |
| KAS-04 | A | Firma AT, freigegeben für Rechnung | Zahlart Rechnung mit Skonto sichtbar | Plan |
| KAS-05 | A | Firma AT, nicht freigegeben | nur Online-Zahlung | Plan |
| KAS-06 | A | EU-Firma, UID Stufe 2 gültig, Adresse ≤ 200 km | netto, Vermerk ig Lieferung, nur Zustellung | Art 6, 7 BMR |
| KAS-07 | A | EU-Firma, UID ungültig oder Dienst nicht erreichbar | brutto, keine Steuerbefreiung | UStG |
| KAS-08 | A | EU-Firma, Abholung gewählt | nicht möglich, Hinweis | Plan |
| KAS-09 | A | Privat mit Wohnsitz im Ausland | Abholung oder Lieferadresse in AT, gleiche Preise | VO 2018/302 |
| KAS-10 | A | Pflichtinformationen vor dem Button | alle Punkte aus § 4 FAGG vorhanden | § 4 FAGG |
| KAS-11 | A | Button-Beschriftung | „Zahlungspflichtig bestellen“ | § 8 FAGG |
| KAS-12 | A | Doppelklick auf Bestellen | genau eine Bestellung (Idempotenz) | Plan |
| KAS-13 | A | Preis ändert sich zwischen Seite und Kasse | neuer Preis wird angezeigt und muss bestätigt werden | PrAG |
| KAS-14 | A | Zahlart mit Rabatt | Rabatt abgezogen, nie ein Aufschlag | § 56 ZaDiG |
| KAS-15 | B | Server nach Kundenspezifikation | Hinweis auf Ausnahme vom Rücktritt vor Bestellung (nach Klärung O-19) | § 18 FAGG |

## Zahlung (ZAH)

| ID | P | Ablauf | Erwartung |
|---|---|---|---|
| ZAH-01 | A | Stripe Karte erfolgreich (inkl. 3-D Secure) | ZAHLUNG_EINGEGANGEN erst nach eigener Statusabfrage |
| ZAH-02 | A | Stripe Karte abgelehnt | Bestellung bleibt offen, Kunde kann neu zahlen |
| ZAH-03 | A | eps über Stripe bzw. Mollie | wie ZAH-01 |
| ZAH-04 | A | Mollie Karte erfolgreich | wie ZAH-01 |
| ZAH-05 | A | gefälschter Webhook mit fremder Zahlungs-ID | keine Statusänderung, Alarm |
| ZAH-06 | A | Webhook doppelt oder verspätet | genau eine Buchung |
| ZAH-07 | A | Überweisung per EPC-QR, Eingang im camt.054 | Zuordnung zur Bestellung, Freigabe zur Lieferung |
| ZAH-08 | A | Rechnung Firma, Zahlung in der Skontofrist | Skonto akzeptiert, OP ausgeglichen |
| ZAH-09 | A | Rechnung Firma, Zahlung nach der Frist mit Skontoabzug | Restforderung offen, Mahnhinweis |
| ZAH-10 | B | Teilerstattung | korrekter Betrag, Gebührenbehandlung laut KMB |
| ZAH-11 | B | Software-Abo mit SEPA-Mandat | wiederkehrende Abbuchung, Rechnung je Periode |

## Belege und Mails (BEL)

| ID | P | Ablauf | Erwartung |
|---|---|---|---|
| BEL-01 | A | 50 parallele Bestellungen | Rechnungsnummern lückenlos und eindeutig |
| BEL-02 | A | Rechnung | PDF/A gültig, Pflichtangaben § 11 UStG, im WORM-Archiv, Hash im Journal |
| BEL-03 | A | Bestellbestätigung | Mail mit PDF, AGB, Belehrung, Formular; .eml-Hash im Journal |
| BEL-04 | B | jede Mailart | richtige Vorlage, Links funktionieren, SPF/DKIM gültig |
| BEL-05 | B | Papierausnahme mit QR-Code | Scan wird automatisch dem Vorgang zugeordnet, Aufgabe erledigt |

## Lieferung und Nachverfolgung (LIE)

| ID | P | Ablauf | Erwartung |
|---|---|---|---|
| LIE-01 | A | Tour mit drei Stopps | Reihenfolge, Zeitfenster, Mail „Zustellung heute“ |
| LIE-02 | A | falsche Seriennummer gescannt | Bestätigung blockiert |
| LIE-03 | A | Übergabe mit Unterschrift | Lieferschein-PDF, Mail an Kunden, UEBERGABE im Journal |
| LIE-04 | A | Übergabe ohne Netz | Speicherung im Gerät, spätere Übertragung, Gerätezeit und Empfangszeit getrennt |
| LIE-05 | A | ig Lieferung | Lieferschein mit Lieferadresse im Mitgliedstaat, UID, Unterschrift |
| LIE-06 | B | Paket AT | Etikett, Sendungsnummer, PAKET_VERSANDT mit Packstückdaten |
| LIE-07 | B | Sendungsverfolgung | Status im Konto und per Mail |

## Rückgaben (RUE)

| ID | P | Ablauf | Erwartung | Grundlage |
|---|---|---|---|---|
| RUE-01 | A | Widerrufsbutton am Tag 10 | sofortige Eingangsbestätigung mit Zeitpunkt, RUECKTRITT_ERKLAERT | § 13a FAGG |
| RUE-02 | A | Widerrufsbutton am Tag 15 | Hinweis Frist abgelaufen, Weiterleitung an Support | § 11 FAGG |
| RUE-03 | A | Erstattung nach Rücktritt | spätestens Tag 14 nach Eingang, gleiches Zahlungsmittel, inkl. Hinlieferkosten | § 14 FAGG |
| RUE-04 | A | Rückgabe wegen Defekt | Gutschrift Verkaufspreis + 10 % | Plan |
| RUE-05 | A | Abholkosten > Einkaufswert | keine Abholung, Entsorgungsablauf, Gutschrift | Plan |
| RUE-06 | A | Kunde wählt Guthaben | Wahl mit Zeitpunkt gespeichert, Saldo im Konto | § 14 FAGG |
| RUE-07 | B | Guthaben in der Kasse verwenden, Rest auszahlen | korrekte Salden, keine Barauszahlung | Plan |
| RUE-08 | B | Altgerät bei Neukauf zurücknehmen | Rücknahme in der Zustell-App erfasst | EAG-VO |

## Support (SUP)

| ID | P | Ablauf | Erwartung | Grundlage |
|---|---|---|---|---|
| SUP-01 | A | Ticket über Kontaktformular | Ticket angelegt, Bestätigung per Mail | Plan |
| SUP-02 | A | Ticket aus dem Konto zu einer Bestellung | Ticket mit Vorgang verknüpft | Plan |
| SUP-03 | B | Antwort per Mail auf ein Ticket | Antwort im Ticket, nicht als neues Ticket | Plan |
| SUP-04 | B | KI-Assistent im Support | kennzeichnet sich als KI, übergibt an einen Menschen | Art 50 KI-VO |
| SUP-05 | B | Statusänderung | Mail an Kunden, Verlauf im Konto | Plan |

## Import, Preis, Journal, Buchhaltung (IMP, JOU, BUE)

| ID | P | Ablauf | Erwartung |
|---|---|---|---|
| IMP-01 | A | Feed-Lauf stündlich | neue Angebote im Staging, Protokoll |
| IMP-02 | A | Feed mit Preissprung + 40 % | Lauf angehalten, Vorschlag, alter Preis gilt |
| IMP-03 | A | Feed fehlt länger als doppeltes Intervall | Angebot veraltet, Produkt ggf. nicht bestellbar |
| JOU-01 | A | UPDATE/DELETE auf `journal.ereignis` als Anwendungsrolle | verweigert |
| JOU-02 | A | Zeile direkt als Superuser verändert | ppc-verify meldet Bruch ab dieser Stelle |
| JOU-03 | A | Tagessiegel | beide Signaturen gültig, im WORM-Speicher |
| JOU-04 | A | Storno einer Rechnung | STORNO mit Verweis, Original bleibt sichtbar |
| BUE-01 | A | Monatsexport | Paket nach Spezifikation, Brücke nimmt an, Kontrollliste stimmt |
| BUE-02 | A | Paket mit fehlendem PDF bzw. unbekanntem Konto | Brücke lehnt mit Prüfbericht ab |
| BUE-03 | A | dasselbe Paket zweimal | zweites abgewiesen (Duplikat) |

## Sicherheit und Betrieb (SEC, SED, ADM, MCP)

| ID | P | Ablauf | Erwartung |
|---|---|---|---|
| SEC-01 | A | TLS-Handshake mit aktuellem Browser | X25519MLKEM768 ausgehandelt |
| SEC-02 | A | 100 Anfragen pro Sekunde auf `/api/konto/anmelden` | Rate-Limit, keine Kontosperre fremder Konten |
| SEC-03 | A | Formular ohne gültigen Origin | abgelehnt |
| SEC-04 | A | interner Dienst ohne Client-Zertifikat | Verbindung abgelehnt |
| SEC-05 | A | Sicherheits-Header | CSP ohne Inline-Skript, HSTS, keine Server-Versionen |
| SED-01 | A | 10-fache Dateimenge des Budgets abrufen | Speicher bleibt unter `max_bytes` |
| SED-02 | A | Datei nach Veröffentlichung manipuliert | 503 und Alarm, Datei nie ausgeliefert |
| SED-03 | B | Zugriffspause länger als `idle_ttl_secs` | Eintrag entladen, gepinnte bleiben |
| ADM-01 | A | Preisfreigabe außerhalb der Schutzregel | zweite Bestätigung, Signaturen, ADMIN_AKTION |
| ADM-02 | A | Admin-App ohne VPN | keine Verbindung |
| MCP-01 | B | MCP `produkt_suchen` ohne Anmeldung | Treffer, keine Kundendaten |
| MCP-02 | B | MCP `bestellstatus` mit Token eines anderen Kunden | verweigert |
| REC-01 | A | gesamte Website | kein Link auf die OS-Plattform, Impressum vollständig, AStG-Hinweis |
| REC-02 | A | Cookies nach Seitenaufruf ohne Anmeldung | keine Cookies |
| BAR-01 | B | alle Templates | keine schweren axe-core-Befunde, Bedienung mit Tastatur |
