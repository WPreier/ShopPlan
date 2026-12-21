# 18 Betrieb: Überwachung, Updates, Sicherung, Marketing und Zusatzdienste

**Das Wichtigste in einem Satz:** Der Shop überwacht sich von drei Orten aus, bekommt einmal im Monat geplante Updates, wird mehrfach gesichert und bietet Zusatzdienste wie Preisalarme und ein Anlagenverzeichnis.

## Die Statusseite

Auf **status.ppcshop.at** sieht jeder, ob der Shop funktioniert: Ansehen, Suchen, Anmelden, Bestellen, Bezahlen, Zustellung, Widerruf und andere Funktionen, jeweils **Grün**, **Orange**, **Rot**, **Grau** (unbekannt) oder **Blau** (Wartung). Ein Programm (**ppc-probe**) führt dafür laufend Testbestellungen mit einem Probe-Konto aus, von drei Orten: im Rechenzentrum, bei einem fremden Anbieter in der EU und im Büro. Rot wird eine Funktion erst, wenn **zwei** Orte den Fehler sehen. Die Statusseite liegt außerhalb des Rechenzentrums, damit sie auch erreichbar ist, wenn das Rechenzentrum ausfällt.

## Updates

| Art | Wann |
|---|---|
| Fehler, die den Betrieb verhindern (K1), z. B. Kasse kaputt, Sicherheitslücke | sofort, auch nachts |
| Fehler, die den Betrieb behindern (K2) | spätestens am nächsten Werktag |
| Kleinigkeiten und neue Funktionen | gesammelt im Monats-Update, **erster Dienstag im Monat, 20:00 Uhr** |

Geht nach einem Update etwas schief, kommt die **Vorversion** zurück. Damit das klappt, werden Datenbankänderungen immer in zwei Schritten gemacht: erst erweitern, eine Version später aufräumen.

## Sicherung

Das Rechenzentrum sichert dreifach. Zusätzlich spiegelt PPC alle Programmquellen täglich auf einen PC im Büro, mit unveränderbaren Ständen und zwei verschlüsselten externen Datenträgern. So kann PPC weiterarbeiten, selbst wenn ein Online-Dienst den Zugang sperrt.

## Daten löschen, wenn sie nicht mehr gebraucht werden

Jede Information gehört zu einer **Datenklasse**: A (Pflichtaufzeichnungen, z. B. Rechnungen, viele Jahre aufbewahrt), B (Konto und Beziehung, solange das Konto besteht) oder C (kurzlebig, z. B. Standort beim Zustellen, Warenkörbe, Logs). Jede Klasse hat ihre Frist; danach wird gelöscht oder, wo das Gesetz Aufbewahrung verlangt, gesperrt ([EU-DSGVO]).

## Marketing ohne Schnüffeln

- **Newsletter, Preisalarm, Verfügbarkeitsalarm:** nur mit doppelter Bestätigung (Double-Opt-in), Abmelden mit einem Klick ([AT-TKG] § 174).
- **Statistik ohne Cookies**, keine Zählpixel in Mails.
- **Preisvergleich:** PPC liefert Daten an Preisportale.
- **Bewertungen** mit 1 bis 5 Pinguinen, **Gutscheine** und **Aktionscodes**. Wer mit „−10 %“ wirbt, muss den niedrigsten Preis der letzten 30 Tage nennen ([AT-PRAG] § 9a).

## Zusatzdienste für Firmen

- **Anlagenverzeichnis:** eine Liste aller Geräte der Firma mit Anschaffungsdatum, Ende der Hersteller-Unterstützung und Sicherheitsstatus, als Quartalsbericht mit Siegel. Es ist ein Bericht, keine Wartung.
- **Zero-Touch-Nachbestellung:** Ein QR-Etikett am Drucker – „Toner leer? Scannen zum Nachbestellen“. Handy-Kamera drauf, Passkey, passender Toner ist schon ausgewählt.
- **Angebots-Konfigurator** mit KI (Kapitel 16).

## Merke

- Die Statusseite ist ehrlich und von außen geprüft.
- Updates haben feste Termine, Notfälle gehen sofort.
- Daten haben ein Ablaufdatum.

## Zum Nachdenken

1. Warum sollte eine Statusseite nicht im selben Rechenzentrum liegen wie der Shop?
2. Warum ist „Abmelden mit einem Klick“ wichtig?

**Genauer im Plan:** [Kap. 33](../docs/33-ueberwachung-statusseite.md), [Kap. 36](../docs/36-release-zyklus-rueckfall.md), [Kap. 30](../docs/30-lokale-sicherung.md), [Kap. 39](../docs/39-datenklassen-loeschung.md), [Kap. 21](../docs/21-marketing.md), [Kap. 37](../docs/37-servicedienste-ideen.md).

<!-- Co-author: OpenAI Codex -->
