# 7 Ware einkaufen, lagern und zustellen

**Das Wichtigste in einem Satz:** PPC kauft zuerst bei bevorzugten Großhändlern, dort beim günstigsten, der den Termin hält, prüft jede Lieferung und lässt den Empfang mit einem QR-Code und einem Passkey bestätigen.

## Woher kommen die Preise?

Großhändler (**Distributoren**) schicken PPC täglich Preislisten. Ein Programm liest sie ein und rechnet den Verkaufspreis aus: Einkaufspreis plus **Aufschlag**. Ein Beispiel: Kostet ein Gerät im Einkauf 100 € und der Aufschlag beträgt 20 %, kostet es 120 €. Achtung, das ist **nicht** dasselbe wie 20 % Gewinnanteil (Marge): Vom Verkaufspreis 120 € sind die 20 € nur 16,67 %.

Damit kein Unsinn veröffentlicht wird, gibt es **Schutzregeln**:

- Weicht der neue Preis um mehr als 5 % vom zuletzt von einem Menschen freigegebenen Preis ab, muss ein Admin ihn freigeben.
- Ein **Mindestaufschlag** verhindert Verkauf unter Einkaufspreis.
- Nach allen Rabatten muss jede Bestellung mindestens **5 % Deckungsbeitrag** bringen.

## Wo liegt die Ware?

PPC hat **ein Lager** in Pilgersdorf. Was beim Großhändler vorrätig ist, zeigt der Shop als „lieferbar extern“ mit Lieferzeit. Das zählt nicht als eigener Bestand.

**Wie viel liegt im Lager?** Für jeden Artikel steht fest, wie viel mindestens im Lager liegen soll (**Mindestlager**), zum Beispiel 3 Stück Tonerkartuschen. Fällt der Bestand darunter, bekommt der Admin eine Erinnerung mit einem Bestellvorschlag. Bei anderen Artikeln steht „**extern genügt**“: PPC hält keine eigenen, es reicht, wenn mindestens ein zugelassener Großhändler welche hat. Hat keiner welche, zeigt der Shop „derzeit nicht bestellbar“.

**Wer liefert?** Großhändler kommen in drei Gruppen, wie Noten in der Schule:

| Gruppe | Bedeutung |
|---|---|
| bevorzugt | erste Wahl |
| nur wenn nötig | wenn kein bevorzugter liefern kann |
| vermeiden | nur, wenn sonst gar keiner liefern kann |

Innerhalb einer Gruppe gewinnt der günstigste, der den Termin schafft. Sagt ein Großhändler „nein“ (aus welchem Grund auch immer), fragt der Shop **sofort und von selbst** den nächsten: zuerst in derselben Gruppe, dann in der nächstschlechteren. Trotzdem bekommt der Admin Bescheid und kann eingreifen. Antwortet ein Großhändler einen ganzen Tag (24 Stunden) gar nicht, entscheidet der Admin, denn sonst könnte man aus Versehen doppelt bestellen.

**Und wenn keiner mehr liefern kann?** Dann entscheidet ein Mensch: Der Admin kann trotzdem anderswo bestellen, dem Kunden eine Alternative vorschlagen, den Kunden fragen, warten oder stornieren. Wird gefragt oder storniert, darf der Kunde wählen: ein anderes Produkt nehmen, Geld zurück bzw. Guthaben (wenn er schon bezahlt hat) oder, beim Kauf auf Rechnung, die Position oder den ganzen Auftrag stornieren.

**Wer kümmert sich um das, was die Maschine nicht entscheiden darf?** Alles, was ein Mensch entscheiden muss, steht auf einer Seite „**Offene Punkte**“ in der Admin-App und zusätzlich als Ticket im IT-Ticketsystem: offene Bestellungen, Freigaben, zu niedriger Lagerstand, Preise zur Freigabe. Jeder Punkt hat eine Frist und sagt, was passiert, wenn niemand rechtzeitig entscheidet. Bei jeder Entscheidung steht die Nummer des Tickets als Link, und ist die Sache im Shop erledigt, schließt der Shop das Ticket von selbst. So bleibt nichts liegen, nur weil es niemand gesehen hat.

## Wareneingang

Kommt eine Lieferung, wird sie gezählt, angesehen, gewogen (PPC hat eine genaue Waage), und jede **Seriennummer** wird erfasst. Fehler werden sofort festgehalten: falsche Menge, falscher Artikel, Transportschaden. Taucht eine Seriennummer auf, die schon einmal verkauft wurde, wird die Ware gesperrt, denn das könnte ein Fehler oder eine Fälschung sein.

## Zwei Arten der Lieferung

| Art | Wann | Wie |
|---|---|---|
| **Eigene Zustellung** | ab 100 € Warenwert im Zustellgebiet (bis 2,5 Stunden Fahrzeit) und immer bei Druckern, PCs, Laptops, Servern | ein Mitarbeiter von PPC bringt und richtet ein |
| **Paket** | unter 100 € oder weit weg | über einen Paketdienst, nur innerhalb Österreichs |

## Der QR-Code ohne Geheimnisse

Auf jedem Paket klebt ein QR-Code. Er enthält **nur** eine zufällige Adresse wie `konto.ppcshop.at/p/7Q4M-K2XD-9RTA`. Kein Name, keine Adresse, kein Inhalt. Scannt ihn ein Fremder, sieht er nur die Kontaktdaten von PPC.

- Scannt ihn der **Zusteller** (angemeldet mit Passkey), sieht er die Übergabe: Positionen, Seriennummern, Unterschriftsfeld.
- Scannt ihn der **Empfänger** (angemeldet), kann er selbst mit seinem Passkey bestätigen. Dann braucht der Zusteller nicht einmal sein Handy herzureichen.

Die Bestätigung ist eine digitale Unterschrift über genau die angezeigten Daten. Sie kommt mit Zeitpunkt, Standort und Zusteller-Nummer ins Journal (Kapitel 10).

## Keine App, nur der Browser

PPC hat entschieden, für die Zustellung **keine App** zu bauen. Die Zustellseite läuft im Browser des Handys. Sie kann Passkeys, Kamera, Fotos und Standort, solange sie offen ist. Weil Standortdaten von Mitarbeitern heikel sind, braucht es dafür eine Betriebsvereinbarung oder die Zustimmung jedes Mitarbeiters ([AT-ARBVG] §§ 96, 96a; [AT-AVRAG] § 10).

## Was, wenn …?

- **… niemand zu Hause ist?** Foto, Nachricht, neuer Termin; nach zwei vergeblichen Versuchen Abholung im Büro oder Paket.
- **… die Ware beschädigt ankommt?** Der Kunde kann die Übernahme ablehnen; PPC bringt Ersatz und trägt die Kosten.
- **… der Paketdienst beim Anlegen nicht antwortet?** Der Shop legt **kein** zweites Etikett an, sondern fragt mit derselben Kennung nach.
- **… ein Paket verloren geht?** Ersatz sofort an den Kunden, Nachforschung beim Paketdienst parallel.

## Merke

- Aufschlag ist nicht Marge; Schutzregeln verhindern falsche Preise.
- Der QR-Code am Paket verrät nichts; erst die Anmeldung gibt ihm Bedeutung.

## Zum Nachdenken

1. Rechne: Einkauf 80 €, Aufschlag 25 %. Wie hoch ist der Verkaufspreis, und wie viel Prozent davon sind Gewinnanteil? (100 €; 20 %.)
2. Warum ist ein QR-Code mit Name und Adresse am Paket ein Datenschutzproblem?

**Genauer im Plan:** [Kap. 07](../docs/07-import-preis.md), [Kap. 09](../docs/09-lieferung.md), [Kap. 42](../docs/42-geschaeftsregeln-ablaeufe.md), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-13 bis A-16), [Neuheit N-03](../neuheiten/N-03-uebergabe-qr-passkey.md).

<!-- Co-author: OpenAI Codex -->
