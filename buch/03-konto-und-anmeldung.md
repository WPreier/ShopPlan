# 3 Das Kundenkonto: Registrieren, Bestätigen, Anmelden mit Passkey

**Das Wichtigste in einem Satz:** Bestellen darf nur, wer ein Konto hat und von PPC bestätigt wurde; angemeldet wird am besten mit einem Passkey statt mit einem Passwort.

## Ansehen darf jeder, bestellen nicht

Den Katalog ansehen, suchen, Merklisten anlegen und sogar ein Angebot anfordern kann jeder. **Bestellen** kann nur, wer ein **bestätigtes Konto** hat. Das hat PPC bewusst so entschieden: Laufkundschaft, die einmal kauft und dann Probleme macht, will PPC nicht. Dafür nimmt PPC in Kauf, dass manche Leute abspringen.

## Registrieren

1. Formular ausfüllen: Privat oder Firma, Name, Mail, Telefon, Adresse, bei Firmen die UID-Nummer (die Umsatzsteuer-Identifikationsnummer).
2. Eine kleine Rechenaufgabe für den Computer (**ALTCHA** [T-27]) schützt vor Programmen, die massenhaft falsche Konten anlegen. Menschen merken davon fast nichts.
3. Eine Mail mit Link kommt. Der Link öffnet eine Seite mit einem Knopf; erst der Klick auf den Knopf bestätigt. Warum so umständlich? Manche Mailprogramme öffnen Links automatisch, um sie auf Viren zu prüfen. Würde schon das Öffnen bestätigen, wäre das keine echte Zustimmung.
4. Passkey anlegen (oder Passwort mit Zusatzcode).

## Bestätigen

Bestätigt wird auf einem von mehreren Wegen:

| Weg | Wie | Für |
|---|---|---|
| Admin | ein Mitarbeiter von PPC ruft an oder kennt den Kunden | alle |
| WhatsApp | der Shop zeigt einen Code; der Kunde schickt ihn von seiner Handynummer an PPC | alle |
| UID | die UID wird bei der EU-Datenbank geprüft; Name und Adresse müssen passen | Firmen |
| KI-Anruf (später) | eine KI ruft an, sagt zuerst, dass sie eine KI ist, und lässt einen Code bestätigen | Privat |

## Was ist ein Passkey?

Ein Passwort ist ein Geheimnis, das du **weißt** und eintippst. Man kann es erraten, stehlen oder auf einer gefälschten Seite eingeben. Ein **Passkey** ist anders: Er ist ein **Schlüsselpaar**, das dein Handy oder Computer erzeugt [T-06].

- Der **private Schlüssel** bleibt immer auf deinem Gerät und verlässt es nie.
- Der **öffentliche Schlüssel** wird beim Shop gespeichert.
- Beim Anmelden schickt der Shop eine Zufallszahl. Dein Gerät „unterschreibt“ sie mit dem privaten Schlüssel, nachdem du Finger oder Gesicht gezeigt hast. Der Shop prüft die Unterschrift mit dem öffentlichen Schlüssel.

Stell dir ein Vorhängeschloss vor, das jeder zudrücken, aber nur du öffnen kannst. Der Shop schickt dir eine verschlossene Kiste; nur du kannst sie öffnen und zeigen, was drin ist. Ein Dieb, der die Datenbank des Shops stiehlt, findet nur „Schlösser“, keine Schlüssel. Und eine gefälschte Seite bekommt keine gültige Unterschrift, weil der Passkey an die echte Adresse gebunden ist.

## Firmenkonten

Eine Firma kann mehrere Benutzer haben, jeder mit eigenen Zugangsdaten (geteilte Konten gibt es nicht). Rollen sind z. B. Inhaber, Admin, Besteller, Buchhaltung, Leser. Wer Bestellungen freigeben darf, sieht man auf der Seite „Freigaben“ (Kapitel 5).

## Was, wenn …?

- **… der Bestätigungslink abläuft?** Nach 24 Stunden ist er ungültig; man kann einen neuen anfordern.
- **… man das Handy mit dem Passkey verliert?** Ein Admin von PPC stellt den Zugang nach einem Rückruf wieder her.
- **… man fünfmal falsch eingibt?** 15 Minuten Pause, damit niemand durch Raten hineinkommt.
- **… man lange angemeldet bleibt?** Die Sitzung gilt, solange sie aktiv ist, höchstens 12 Stunden. Schließt man den Browser, sagt er dem Shop meist noch schnell „tschüss“; kommt danach zwei Minuten lang nichts mehr, ist die Sitzung zu Ende. Klappt das nicht (Akku leer, Absturz, Funkloch), merkt es der Shop spätestens nach einer Stunde ohne Lebenszeichen. Warum so umständlich? Eine Webseite ist kein Telefonat: Zwischen zwei Klicks besteht keine Leitung, die beim Auflegen abreißt. Mit der Sitzung wird auch der Warenkorb gelöscht. Wer etwas aufheben will, legt es in eine **Bestellliste**; die bleibt im Konto.

## Merke

- Ansehen darf jeder, bestellen nur bestätigte Kunden.
- Ein Passkey ist sicherer als ein Passwort, weil das Geheimnis nie das Gerät verlässt.

## Zum Nachdenken

1. Warum ist es gefährlich, wenn ein Link schon beim Öffnen etwas bestätigt?
2. Was ist der Unterschied zwischen „etwas wissen“ (Passwort) und „etwas haben“ (Passkey)?

**Genauer im Plan:** [Kap. 20](../docs/20-kundenkonto.md), [Kap. 35](../docs/35-verkauf-firmenfunktionen.md) (Kontobestätigung), [Kap. 47](../docs/47-ablaeufe-rueckfaelle.md) (A-01 bis A-03), [Kap. 14](../docs/14-sicherheit-pqc.md).
