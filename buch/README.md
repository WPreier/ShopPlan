# PPCShop einfach erklärt

**Wie ein kleiner Betrieb einen sicheren, ehrlichen Webshop baut – erklärt so, dass es eine Schulklasse versteht.**

Buchfassung zum Plan 1.0.14 (9. Dezember 2026). Autor des Plans: Ing. Wolfgang Preier, Penguin Power Communication (PPC), Pilgersdorf. Text der Buchfassung mit Unterstützung von Claude (KI) erstellt und von PPC geprüft.

## Worum es in diesem Buch geht

Stell dir vor, du betreibst einen kleinen Laden für Computer, Drucker und Netzwerke im Burgenland. Deine Kunden sind vor allem andere Firmen: Tischlereien, Arztpraxen, Steuerberater, Gemeinden. Du möchtest, dass sie auch online bei dir bestellen können. Du könntest einen fertigen Shop mieten. PPC hat sich anders entschieden: einen **eigenen** Shop, der **nichts versteckt**, der **jeden Fehler vorher bedenkt** und der **auch in zehn Jahren noch beweisen kann**, was passiert ist.

Dieses Buch erklärt jede Funktion dieses Shops. Es setzt kein Vorwissen voraus. Fachwörter werden beim ersten Auftreten erklärt und stehen zusätzlich im [Glossar](20-glossar.md). Wer es genauer wissen will, findet am Ende jedes Kapitels den Weg in den technischen Plan.

## Inhalt

| Kapitel | Thema |
|---|---|
| [1](01-was-ist-ein-webshop.md) | Was ist ein Webshop, und warum baut PPC einen eigenen? |
| [2](02-der-weg-einer-bestellung.md) | Der Weg einer Bestellung – eine Geschichte |
| [3](03-konto-und-anmeldung.md) | Das Kundenkonto: Registrieren, Bestätigen, Anmelden mit Passkey |
| [4](04-warenkorb-und-kasse.md) | Warenkorb und Kasse: Warum der Shop alles zweimal prüft |
| [5](05-firmen-und-freigaben.md) | Firmen, Budgets und Freigaben |
| [6](06-bezahlen.md) | Bezahlen: Karte, Überweisung, Lastschrift, Guthaben, Mahnung |
| [7](07-ware-und-lieferung.md) | Ware einkaufen, lagern und zustellen |
| [8](08-zurueckgeben.md) | Wenn etwas zurückgeht: Widerruf, Rückgabe, Erstattung |
| [9](09-abos-und-hosting.md) | Abos, Hosting und Verträge |
| [10](10-das-gedaechtnis-des-shops.md) | Das Gedächtnis des Shops: Journal, Hash und Siegel |
| [11](11-sicherheit.md) | Sicherheit: Türsteher, Schlösser und Quantencomputer |
| [12](12-wenn-etwas-ausfaellt.md) | Wenn etwas ausfällt: Rückfälle für jeden Ablauf |
| [13](13-rechnungen-und-steuern.md) | Rechnungen, Buchhaltung und Steuern |
| [14](14-ppc-als-hersteller.md) | PPC als Hersteller: Pflichten für Geräte und Software |
| [15](15-verpackung-und-umwelt.md) | Verpackung, Umwelt und Rücknahme |
| [16](16-ki-im-shop.md) | Künstliche Intelligenz im Shop – hilfreich, aber an der Leine |
| [17](17-testen.md) | Testen: Wie man Fehler findet, bevor Kunden sie finden |
| [18](18-betrieb.md) | Betrieb: Überwachung, Updates, Sicherung, Marketing |
| [19](19-recht-fuer-einsteiger.md) | Recht für Einsteiger: Welche Gesetze ein Shop beachten muss |
| [20](20-glossar.md) | Glossar |
| – | [Quellenverzeichnis](../quellen/README.md) |

## Für wen

- **Schülerinnen und Schüler** ab etwa 14 Jahren, die wissen wollen, wie Online-Handel hinter den Kulissen funktioniert.
- **Kleine Unternehmen**, die selbst über einen Shop nachdenken.
- **Gutachterinnen und Gutachter** von Förderanträgen, die einen verständlichen Überblick brauchen. Die besonderen Neuerungen sind zusätzlich als eigene Dokumente beschrieben ([Neuheiten](../neuheiten/README.md)).

## Wie dieses Buch gebaut ist

- Jedes Kapitel beginnt mit **„Das Wichtigste in einem Satz“** und endet mit **„Merke“** und **„Zum Nachdenken“** (Fragen für den Unterricht).
- Ein Kasten **„Genauer im Plan“** führt zu den technischen Kapiteln.
- Quellen werden mit Kürzeln wie **[AT-FAGG]** oder **[T-06]** angegeben; sie stehen im [Quellenverzeichnis](../quellen/README.md).

## Als E-Book erzeugen

Die Kapitel sind reines Markdown. Ein E-Book (EPUB) entsteht zum Beispiel mit dem freien Programm Pandoc:

```
pandoc buch/README.md buch/[0-9]*.md quellen/README.md \
  --metadata title="PPCShop einfach erklärt" --metadata lang=de-AT \
  --toc --resource-path=buch:diagramme -o ppcshop-einfach-erklaert.epub
```

**Lizenz der Buchfassung:** CC0 wie die übrige Dokumentation; Quellen Dritter bleiben unter ihren eigenen Bedingungen und werden nur zitiert.
