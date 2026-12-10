# 45 Verpackungsverordnung (PPWR) vollständig

> **Neu in 1.0.10 (8.12.2026).** Vorgabe von Wolfgang Preier (8.12.2026, 16:59): „Bau auf jeden Fall die komplette PPWR mit allen notwendigen Prozessen und Workflows ein, auch wenn diese für kleine Firmen ausgesetzt ist.“ Grundlage: Verordnung (EU) 2025/40 (gilt ab 12.8.2026), in Österreich ergänzt durch AWG 2002 und die Verpackungsverordnung 2014 (bis zur Anpassung), in Deutschland durch das VerpackG (bei Fernabsatz nach Deutschland). Ausnahmen für Kleinstunternehmen (etwa bei den Mehrwegzielen und beim Leerraum) werden im System geführt, die Pflichten aber trotzdem erfüllt ([44](44-herstellerpflichten-konformitaet.md), Grundsatz 2).

> **Ab 1.0.25:** Regelprüfung, Produktpass, PPWR-Berechnung, EPR-Summen, Produkt-Monitoring und ENISA-Entwurf übernimmt CRADiPa über Schnittstellen; siehe [50](50-cradipa-anbindung.md) Abschnitt 2, welche Teile dieses Kapitels dadurch entfallen (O-106, entschieden 10.12.2026).

## 1 Rollen von PPC nach der PPWR

| Rolle (Art 3) | wann | Folgen |
|---|---|---|
| **Erzeuger** (manufacturer) | Verpackungen mit Pinguin-Aufdruck oder nach eigener Vorgabe hergestellt; eigene Mehrwegkisten | Konformitätsbewertung (Art 38, Anhang VII Modul A), technische Unterlagen, EU-Konformitätserklärung (Art 39), Kennzeichnung, Aufbewahrung 10 Jahre (Mehrweg) bzw. 5 Jahre (Einweg) |
| **Hersteller** im Sinn der erweiterten Herstellerverantwortung (producer) | PPC füllt oder packt Ware ab und stellt die Verpackung in einem Land erstmals bereit (Versandkartons, Füllmaterial, Schutzfolien, Serviceverpackung); Fernabsatz an Endnutzer in anderen Ländern | Registrierung je Land (Art 44), Lizenzierung bei einem System, Mengenmeldung, Bevollmächtigter in jedem anderen Land (Art 45) |
| **Einführer** | Ware mit Verpackung direkt aus Ländern außerhalb der EU | Prüfung der Konformität der Verpackung, Name und Anschrift, Unterlagen 10 Jahre |
| **Vertreiber** (distributor) | Ware in Herstellerverpackung aus der EU weiterverkauft | Prüfung von Kennzeichnung und Erklärung (Art 18 ff.), kein Verkauf nicht konformer Verpackung |
| **Endvertreiber** | Abgabe an Endkunden | Rücknahme- und Informationspflichten; Mehrwegangebot (gilt für Getränke und Speisen, für PPC nur freiwillig) |
| **Nutzer von Transportverpackung** | Paletten, Kisten, Rollbehälter zwischen Standorten, Lieferanten und Kunden | Mehrwegquoten (Art 29) |

## 2 Zeitplan der Pflichten

| Datum | Pflicht (Artikel) | Umsetzung im Shop |
|---|---|---|
| **12.8.2026** | Anwendung; Stoffgrenzen: Summe Blei, Cadmium, Quecksilber, Chrom-VI ≤ 100 mg/kg (Art 5); PFAS nur bei Lebensmittelkontakt; Konformitätsbewertung und Erklärung für neue Verpackungen (Art 38, 39); Pflichten der Wirtschaftsakteure (Art 15 ff.); Registrierung als Hersteller (Art 44, sobald das Register je Land nach Durchführungsakt besteht); Rücknahme und Information | Verpackungs-Stammdaten mit Erklärungen (Abschnitt 3), Ablauf P-01, P-05 |
| 12.2.2027 | Mitnahme-Regel (Getränke, Speisen) | nicht betroffen, im Register vermerkt |
| **12.2.2028** | Leerraum so gering wie möglich (Vorbereitung), Mehrwegangebot (Gastro) | Packoptimierung ab Start (P-02) |
| **12.8.2028** (24 Monate nach Durchführungsakt) | **harmonisierte Kennzeichnung** mit Materialangabe und Piktogramm (Art 12), QR-Code mit digitalen Informationen erlaubt; Mehrwegkennzeichnung | Etikettendruck aus ppc-docgen mit Material-Code, QR auf `/v/<kennung>` |
| **1.1.2030** | **Recyclingfähigkeit Klasse A bis C** für jede Verpackung (Art 6); **Mindestrezyklatanteil** Kunststoff (Art 7); **Minimierung** mit technischer Dokumentation (Art 10); **Leerraumverhältnis ≤ 50 %** bei Sammel-, Transport- und E-Commerce-Verpackung (Art 24); **Mehrwegquote 40 %** bei Transportverpackung (Art 29), 100 % zwischen eigenen Standorten und innerhalb eines Landes zu verbundenen Partnern | Leerraumprüfung je Sendung als Sperre, Mehrwegkreislauf (P-03), Rezyklat-Nachweis |
| 2035 | Recycling „in großem Maßstab“ als Bedingung der Recyclingfähigkeit | Klassen aus Lieferantenangaben nachziehen |
| **2038** | nur noch Klassen A und B | Lieferantenwechsel planen |
| **2040** | Rezyklat 50/25/65/65 %, Mehrwegquote Transport 70 % (Ziel) | Kennzahlen im Bericht |

Die genauen Daten hängen teils an Durchführungs- und delegierten Rechtsakten (Kennzeichnung, Recyclingfähigkeitsklassen, Register). Der Regelungsradar (H-08 in [44](44-herstellerpflichten-konformitaet.md)) prüft sie vierteljährlich; das Datum steht in der Pflicht-Tabelle und nicht im Code.

## 3 Stammdaten

Schema `verpackung` in PostgreSQL.

| Tabelle | Felder |
|---|---|
| `typ` | Kennung, Bezeichnung, Art (Verkauf, Umverpackung, Transport, E-Commerce/Versand, Service, Füllmaterial, Mehrwegkiste), Einweg/Mehrweg, Hersteller, Lieferant, Außenmaße und Innenmaße (mm), Volumen, Leergewicht (g), Komponenten (Karton, Klebeband, Etikett, Folie, Polster) mit Material nach Code, Gewicht je Komponente, Recyclingfähigkeitsklasse, Rezyklatanteil, Stoffgrenzen-Erklärung, PFAS-frei, Konformitätserklärung (PDF/A), technische Unterlagen, gültig von/bis |
| `material` | Material-Code nach dem harmonisierten Kennzeichen (Art 12), Gruppe für die Meldung (Papier/Pappe, Kunststoff, Holz, Metall, Glas, Verbund), EPR-Kategorie je Land (Haushalt/gewerblich) |
| `artikel_verpackung` | Herstellerverpackung je Artikel: Typ, Gewicht, Maße, ob versandfertig („ships in own container“) |
| `sendung_verpackung` | je Sendung: verwendete Typen und Anzahl, Füllmaterial in g, Leervolumen, berechnetes **Leerraumverhältnis**, Zielland, Kundenart (Verbraucher/Firma), Mehrweg-Kennung |
| `mehrweg` | Mehrwegkiste oder Palette: QR-Kennung, Typ, Umläufe, Standort, aktueller Kunde, Pfand ja/nein, Zustand, Ausscheiden (Grund) |
| `eingang_verpackung` | Verpackung aus dem Wareneingang (Lieferanten): Material, Gewicht, Mehrweg ja/nein, Rückgabe an den Lieferanten |
| `meldung` | Zeitraum, Land, System, Materialgruppe, Kategorie, Menge in kg, Quelle (Summe der Sendungen), Status, Beleg |
| `registrierung` | Land, Register-Nummer, System, Vertragsnummer, Bevollmächtigter (siehe auch `hersteller.registrierung`) |

## 4 Abläufe

| Nr. | Ablauf | Schritte | Ergebnis |
|---|---|---|---|
| **P-01** | Verpackung einführen | Typ anlegen, Maße und Gewicht messen, Komponenten mit Material, Lieferantenerklärung (Stoffe, Recyclingklasse, Rezyklat) hochladen; bei eigenem Aufdruck: technische Unterlagen, **eigene EU-Konformitätserklärung** (Modul A), Freigabe mit Admin-Stufe 3 | Typ „freigegeben“; ohne Freigabe nicht im Packplatz wählbar |
| **P-02** | Packen mit Leerraumprüfung | Packplatz zeigt für die Sendung den **kleinsten passenden Karton** (Volumen der Ware aus `artikel_verpackung`, 3D-Packung nach einfacher Regel „größte Seite zuerst“); Waage erfasst Gewicht (exaktes Gewicht, O-02); System rechnet Leerraumverhältnis = (Innenvolumen − Warenvolumen) / Innenvolumen; Füllmaterial zählt als Leerraum; über 50 % → Warnung, ab 2030 Sperre mit Begründungspflicht; Herstellerverpackung, die versandfertig ist, wird ohne Umkarton verschickt | `sendung_verpackung`, Kennzahl je Monat |
| **P-03** | Mehrweg bei eigener Zustellung | eigene Zustellung ([09](09-lieferung.md)) nutzt **Mehrwegkisten** mit QR; Ausgabe an den Kunden bei der Übergabe scannen, Rückgabe bei der nächsten Zustellung oder Abholung; offene Kisten im Kundenkonto; Erinnerung nach 30 Tagen; Pfand für Laufkunden (Vorschlag 10 €, O-90); Paletten und Rollbehälter mit Lieferanten tauschen | Mehrwegquote je Zeitraum |
| **P-04** | Rücknahme von Verpackung | Kunde gibt Einwegverpackung bei der Zustellung zurück (Firmenkunden) oder schickt sie mit einer Rücksendung; Erfassen nach Material und Gewicht; Weitergabe an den Entsorger mit Beleg | Rücknahme-Menge im Bericht |
| **P-05** | Registrierung und Lizenz | Österreich: Registrierung im EDM, Lizenzvertrag mit einem Sammel- und Verwertungssystem für Haushalts- und gewerbliche Verpackung; **Deutschland bei Fernabsatz an Verbraucher**: Registrierung im Verpackungsregister LUCID und Systembeteiligung **vor** dem ersten Versand; jedes weitere Land über einen **Bevollmächtigten** (Art 45). Der Shop **sperrt den Versand an Verbraucher in ein Land ohne gültige Registrierung** | `registrierung` gültig |
| **P-06** | Mengenmeldung (PPWR Reporting) | monatlich automatisch Summen je Land, Materialgruppe, Kategorie (Haushalt/gewerblich) aus `sendung_verpackung` und Mehrweg; Abzug zurückgenommener Mengen, wo das System es erlaubt; Export als CSV und, sobald vorgegeben, im Format des Systems bzw. Registers (LUCID-Datenmeldung, EDM); Freigabe mit Admin-Stufe 2; Beleg im Journal | Meldung je Frist (Quartal/Jahr) |
| **P-07** | Lieferantenverpackung | im Wareneingang Verpackung erfassen (Gewicht, Material, Mehrweg), Mehrweg zurückgeben, Einweg sammeln; Lieferanten mit zu viel Verpackung in der Lieferantenbewertung | Transportverpackungs-Quote |
| **P-08** | Jahresprüfung | Ziele gegen Ist: Recyclingklassen, Rezyklat, Leerraum, Mehrwegquote, Minimierung (technische Dokumentation „so klein und leicht wie möglich“ je eigener Verpackung), Erklärungen gültig; Bericht PDF/A mit Siegel, öffentlich auf `/offen/verpackung/` | Jahresbericht |
| **P-09** | Information der Kunden | Produktseite und Lieferschein: Material und Entsorgung jeder Verpackung, Rückgabemöglichkeit, Mehrweg; ab Art 12 harmonisierte Kennzeichnung; digitale Information per QR | Pflichtblock |
| **P-10** | Änderung der Regeln | Regelungsradar meldet neuen Durchführungsakt (z. B. Recyclingklassen, Registerformat) → Pflicht-Tabelle, Prüfregeln und Exportformat anpassen | Ticket |

## 5 Berechnungen

| Kennzahl | Formel | Quelle |
|---|---|---|
| Leerraumverhältnis je Sendung | (Innenvolumen Umverpackung − Σ Volumen der Ware in ihrer Verkaufsverpackung) / Innenvolumen | Art 24, Packplatz |
| Verpackungsmenge je Land und Material | Σ Gewicht der Komponenten je Sendung, getrennt Haushalt/gewerblich nach Kundenart | P-06 |
| Mehrwegquote Transport | Mehrweg-Transporteinheiten / alle Transporteinheiten (Stück) je Jahr | Art 29 |
| Rezyklatanteil | Σ (Gewicht × Rezyklatanteil) / Σ Gewicht je Kunststoffart | Lieferantenerklärung |
| Mehrweg-Umläufe | Rückgaben je Kiste; Verlustquote | `mehrweg` |

## 6 Auswirkungen auf alle Bereiche

| Bereich | Auswirkung |
|---|---|
| Katalog und Import ([07](07-import-preis.md)) | Feld Herstellerverpackung (Maße, Gewicht, Material, versandfertig) je Artikel; fehlt es, schätzt der Packplatz und markiert den Artikel zur Nachmessung |
| Kasse | Versand in ein Land ohne Registrierung gesperrt; Hinweis „Verpackung zurückgeben“ als Option für Firmenkunden |
| Lager und Packplatz ([09](09-lieferung.md)) | Kartonvorschlag, Waage, Leerraum, Mehrwegkisten mit QR, Rücknahme |
| Zustellung im Browser | Mehrwegkiste scannen bei Übergabe und Rückgabe |
| Lieferanten | Erklärungen anfordern (P-01, P-07), Bewertung |
| Buchhaltung ([12](12-buchfuehrung-bmd.md)) | Lizenzentgelte als Aufwand je System, Pfand als Verbindlichkeit |
| Admin-App | Verpackungs-Stammdaten, Meldungen, Pflichtenkalender, Jahresbericht |
| Transparenzseite ([29](29-transparenz-cra.md)) | Jahresbericht Verpackung, Material und Entsorgung |
| Tests | Szenarien PPW-01 bis PPW-12 |
| Zeitplan ([17](17-umsetzungsplan.md)) | Modulwoche H2 vor Stufe 1; Vorlaufpunkt V-43 |
| Kosten | Lizenzentgelte (abhängig von Menge, bei 100 Paketen am Tag gering), Mehrwegkisten (Anschaffung), LUCID kostenlos, Bevollmächtigte je weiterem Land |
