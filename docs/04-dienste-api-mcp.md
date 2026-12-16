# 04 Dienste, APIs und MCP

> **Verbindlich (seit 1.0.5):** Sitzungen liegen in PostgreSQL statt Redis (entschieden O-80). Zustandsändernde Aufrufe nur per POST; Links aus Mails öffnen eine Bestätigungsseite. Der Rücksprung von Zahlungsseiten funktioniert ohne Sitzungscookie über ein signiertes Rücksprung-Token ([42](42-geschaeftsregeln-ablaeufe.md), Abschnitt 9). Idempotenz dauerhaft in PostgreSQL ([40](40-ausfallmodell-integritaet.md)).

## Eingang über sedat, Bausteine aus `sedat-kern`

Alle öffentlichen Namen, auch die APIs und der MCP-Server, laufen über **sedat als einzigen öffentlichen Eingang** (O-60, [28](28-eingang-sedat-cluster.md)). sedat beendet TLS, prüft Grenzen und Zeitlimits je Route und verteilt auf die Dienste im internen Netz. Die Dienste (`ppc-edge`, `ppc-payhook`, `ppc-mcp`, tannbru) haben **keine aus dem Internet erreichbaren Ports**. Für die interne TLS-Verbindung und gemeinsame Sicherheitsbausteine binden sie das versionierte Crate **`sedat-kern`** aus dem sedat-Repository ein (kein lokaler Klon, [41](41-architektur-sicherheit-pruefung.md)):

| Baustein | wo er wirkt |
|---|---|
| TLS 1.3 mit rustls und aws-lc-rs, X25519MLKEM768 bevorzugt, X25519 als Rückfall | öffentlich in sedat; intern zwischen sedat und Diensten über `sedat-kern` |
| ACME DNS-01 mit ARI | sedat für alle öffentlichen Namen; interne Namen unter der eigenen Domain ebenfalls über DNS-01 |
| Grenzen: Verbindungen, Header, Körpergröße, Zeitlimits | je Route in sedat |
| Rate-Limits und IP-Sperren | je IP in sedat; je Konto in ppc-core (PostgreSQL) |
| Audit-Log als JSONL, Prometheus-Werte | sedat und jeder Dienst |
| Landlock, seccomp, Rechteabgabe | jeder Dienst |
| Selbsttest (`tls_pq_kx` u. a.) | sedat und jeder Dienst beim Start |

Eine Sicherheitskorrektur in sedat oder `sedat-kern` kommt mit einem Versionssprung in alle Dienste (Abgleich in jedem Release, Test SEC-06).

## Muster jedes Dienstes hinter sedat

1. Hört nur im internen Netz, TLS über `sedat-kern`, eigene Limits zusätzlich zu denen von sedat.
2. Strenge Prüfung von Origin und Referer bei Formularen, Rate-Limit je Konto, ALTCHA bei Formularen, die Bots anziehen.
3. Feste Schemata für alle Felder, unbekannte Felder werden abgelehnt.
4. Aufruf von ppc-core über TLS 1.3 (PQC) mit **HMAC-signierter Anfrage** (Schlüssel je Dienst, Zeitstempel, Nonce, Idempotenz-Schlüssel), nach dem Muster der M-Con-API. Die Dienste halten keine Geschäftsdaten.
5. Seiten mit Daten (Konto, Warenkorb, Kasse, Bestätigung) rendert ppc-edge serverseitig mit askama im Rahmenlayout ([03](03-webseiten-seda.md)).
6. Jeder Ablauf hat einen definierten Abbruch, eine Zeitgrenze und einen Fehlerfall mit ordnungsgemäßem Abschluss ([47](47-ablaeufe-rueckfaelle.md)).

![Weg einer Bestellung](../diagramme/02_anfragefluss.png)

## ppc-edge: Module und Endpunkte

Alle unter `konto.ppcshop.online`.

| Modul | Pfad | Zweck |
|---|---|---|
| konto | `POST /registrieren` | Zugang gemäß [53](53-vertriebsphasen.md) prüfen, Konto anlegen, E-Mail bestätigen, Passkey oder zweiten Faktor einrichten (Pflicht) |
| | `POST /anmelden`, `/anmelden/passkey`, `/mfa` | Passkey, oder Passwort + TOTP |
| | `GET /konto` und Unterseiten | Kundenakte ([20](20-kundenkonto.md)) |
| | `/konto/benutzer` | Firmenbenutzer und Rollen |
| | `/konto/alarme`, `/konto/newsletter` | Alarme und Newsletter verwalten, sperren, löschen |
| | `POST /konto/auskunft`, `/konto/loeschen` | DSGVO |
| widerruf | `GET /widerruf`, `POST /widerruf` | **„Vertrag widerrufen“ ohne Anmeldung**: Name, Bestell- oder Vertragsnummer, E-Mail für die Bestätigung; Absenden mit „Widerruf bestätigen“; sofortige Eingangsbestätigung per Mail (§ 13a FAGG). Angemeldete Kunden sehen das Formular vorausgefüllt. |
| shop | `GET /api/preise`, `/api/lager`, `/api/prognose` | Kundenpreise, Lagerstand, Lieferprognose |
| | `GET /suche` | Volltextsuche und Filter, serverseitig gerendert; dazu die KI-Antwort aus `ppc-ki`, sobald fertig ([34](34-ki-lokal.md)) |
| | `POST /warenkorb` | hinzufügen, ändern, entfernen; Varianten; Pakete |
| | `GET /warenkorb/{token}` | vom MCP vorbereiteten Warenkorb übernehmen |
| | `GET /kasse`, `POST /kasse/bestellen` | Kasse und „Zahlungspflichtig bestellen“ |
| | `POST /angebot` | Angebotsanfrage |
| | `POST /rueckgabe` | Rückgabe anmelden |
| | `GET /sendung/{id}` | Zeitleiste von Auftrag und Sendung |
| | `POST /kompatibel` | Kompatibilitätsprüfung |
| alarme | `POST /alarm`, `POST /newsletter` | Anmeldung mit Double-Opt-in ([21](21-marketing.md)) |
| | `GET /bestaetigen/{token}` | Bestätigungslink |
| zustellung | `/zustellung/*` | Zustell-API für die Zustellseite im Browser (Passkey-Sitzung) |
| | `GET /q/{token}`, `POST /q/{token}` | Signierseite für den Empfänger (QR-Code, [09](09-lieferung.md)) |

## ppc-payhook

Eigener Prozess unter `pay.ppcshop.online`. Prüft je angebundenem Anbieter Herkunft und Signatur nach dessen Vertrag. Vor Buchung fragt ppc-pay den Status beim zugehörigen Anbieter nach. Rate-Limit, Größenlimit, nur freigegebene Rückmeldepfade. Die Phasensperre für neue Zahlungen unterbricht keine alten Rückmeldungen.

## Sitzungen und Anmeldung

| Thema | Umsetzung |
|---|---|
| Sitzung | Zufalls-ID 256 Bit, Cookie `__Host-ppc`, Secure, HttpOnly, SameSite=Strict, nur auf `konto.ppcshop.online`; Inhalt in PostgreSQL (`kurz.sitzung`); O-98: 2 min nach Abschied ohne Folgeanfrage, sonst 1 h ohne Lebenszeichen, max. 12 h |
| CSRF | SameSite=Strict, Origin-Prüfung, Token in Formularen |
| Anmeldung | **Passkey bevorzugt**; alternativ Passwort (Argon2id, Abgleich mit Liste geleakter Passwörter) plus TOTP; zehn Wiederherstellungscodes |
| Kontosperre | steigende Wartezeit je Konto und je IP; Mail an Kunden |
| Cookies | nur das Sitzungscookie nach Anmeldung. Es ist technisch notwendig und braucht keine Einwilligung (§ 165 Abs 3 TKG 2021). Der Hinweis darauf steht bei jeder Anmeldung. Kein Banner. |
| Direktkunden | PPC lädt persönlich zum Rechnungskauf ein. Alternativ erfasst PPC den Auftrag in der Admin-App. |

## Kasse im Detail

1. **Kundenart und Adresse** bestimmen Steuer, Lieferarten und Zahlarten nach der Regeltabelle in [01](01-anforderungen.md).
2. **UID-Prüfung Stufe 2** über FinanzOnline (Rückfall VIES) bei Firmen. Ergebnis mit Zeitpunkt und Abfrage-ID gespeichert.
3. **Wohnsitzland** bei Privatkunden mit Abo oder Hosting (OSS-Nachweis, [12](12-buchfuehrung-bmd.md)).
4. **Zahlarten mit Rabatt**: Jede Zahlart zeigt ihren Rabatt für genau diesen Warenkorb (je Artikel, Artikelgruppe und Kunde, [08](08-zahlung.md)).
5. **Lieferprognose** je Position und für den ganzen Warenkorb.
6. **Pflichtinformationen** vollständig vor dem Button: § 4 FAGG, Gewährleistungs-Hinweis, Rücktrittsrecht bzw. Ausnahme, bei Dienstleistungen und Abos der Wunsch auf Beginn vor Ablauf der Rücktrittsfrist ([19](19-abos-hosting.md)).
7. **Preisprüfung**: Weicht ein Preis vom Seitenpreis ab, bestätigt der Kunde den Unterschied.
8. **Bestellen** erzeugt in **einer Transaktion von ppc-core**:
   - Auftrag (und bei Abo/Hosting den Vertrag)
   - Belegnummer
   - Ereignis VERKAUF über `journal.buchen()` in derselben Transaktion ([06](06-journal.md))
   - Zahlungsauftrag

   ppc-edge zeigt die Bestätigung erst, wenn ppc-ledger den Antrag quittiert hat (Ziel unter 1 Sekunde). Bleibt die Quittung aus, sieht der Kunde „Bestellung eingegangen, Bestätigung folgt per Mail“. Die Bestellung ist trotzdem sicher gespeichert.
9. **Bestätigung** über M-Con: PDF/A mit Bestelldaten, AGB, Rücktrittsbelehrung und Muster-Formular. Der Hash der .eml geht ins Journal.

## MCP-Server `ppc-mcp`

Eigener Prozess unter `mcp.ppcshop.online`, Streamable HTTP, **ohne Anmeldung**. Jede Antwort trägt Quelle und Zeitpunkt.

| Werkzeug | Inhalt |
|---|---|
| `produkt_suchen` | Treffer mit Brutto- und Nettopreis, Lieferprognose, Link |
| `produkt_details` | technische Daten und alle Pflichtangaben wie auf der Seite |
| `vergleichen` | bis zu vier Produkte nebeneinander |
| `paket_details` | Bestandteile und Preis eines Pakets |
| `kompatibilitaet_pruefen` | passt Produkt A zu Produkt B bzw. zu einer Konfiguration |
| `liefergebiet_pruefen` | PLZ: Zustellung, Paket oder nur Abholung |
| `lieferprognose` | voraussichtlicher Liefertermin für Produkt und Menge |
| `warenkorb_vorbereiten` | legt einen getrennten Bestelllisten-Entwurf ohne Reservierung an und liefert einen Link `konto.ppcshop.online/warenkorb/{token}` (gültig 7 Tage). Übernahme erst nach Berechtigungsprüfung, mit aktuellen Preisen in den Sitzungswarenkorb. **Gekauft wird nur im Shop** mit allen Pflichtinformationen und dem Bestellbutton. |
| `ticket_uebergeben` | **Stub** für die Übergabe an das Ticketsystem; antwortet vorerst mit dem Kontaktweg ([11](11-support-nachverfolgung.md)) |

Regeln:
1. Keine Personendaten, keine Bestellungen, kein Bestellstatus über den öffentlichen MCP.
2. Rate-Limits je IP; große Antworten werden seitenweise geliefert.
3. **Später:** Bestellschnittstelle für Firmenkunden über einen **eigenen, signierten MCP-Zugang** (Anfrage mit Firmenschlüssel signiert, Freigabe je Firma). Nicht Teil von Start 1 und 2 (O-31).
4. Testwerkzeuge gibt es nur in `ppc-test-mcp` auf Staging.

Co-Autor: OpenAI Codex

Bei Schreibstopp gilt [40](40-ausfallmodell-integritaet.md). Ohne dauerhaft bestätigten Eingang kein positives Webhook-Ergebnis. IF-11 nutzt den getrennten [M-Con-Vertrag](https://github.com/WPreier/PPCShop/blob/main/docs/schnittstellen/m-con.md).
