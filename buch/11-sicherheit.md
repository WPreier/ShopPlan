# 11 Sicherheit: Türsteher, Schlösser und Quantencomputer

**Das Wichtigste in einem Satz:** Der Shop hat einen einzigen Eingang, verschlüsselt alle Verbindungen auch gegen künftige Quantencomputer, verlangt für heikle Aufgaben mehrere Bestätigungen und greift sich zur Übung selbst an.

## Ein einziger Eingang

Alle Besucher kommen durch **sedat**, ein Programm, das Wolfgang Preier selbst entwickelt hat. sedat ist der Türsteher: Es nimmt Verbindungen an, begrenzt zu viele Anfragen von derselben Adresse, verteilt die Besucher auf die richtigen Dienste und sperrt Angreifer aus. Es gibt einen aktiven sedat und einen Ersatz, der übernimmt, wenn der erste ausfällt.

Hinter sedat prüft jeder Dienst noch einmal, ob eine Anfrage wirklich von sedat kommt (mit einem geheimen Schlüssel signiert, **HMAC**).

## Verschlüsselung gegen den Quantencomputer

Wer heute verschlüsselte Daten mitschneidet, könnte sie in Zukunft mit einem starken Quantencomputer entschlüsseln („jetzt speichern, später knacken“). Deshalb nutzt PPC beim Verbindungsaufbau **X25519MLKEM768**: eine Kombination aus einem bewährten Verfahren und einem neuen nach dem Standard **ML-KEM** (FIPS 203 [T-01], [T-04]). Beide zusammen müssten geknackt werden.

## Keine eigene Zertifizierungsstelle

PPC betreibt bewusst **keine eigene PKI** (keine eigene Stelle, die Zertifikate ausstellt). Es gibt nur drei Dinge: **Passkeys** bei den Benutzern, **Zertifikate von Let's Encrypt** [T-26] für die Webseiten und **geheime Schlüssel** zwischen den eigenen Diensten. Weniger Teile heißt weniger Fehler.

## Admin-Stufen

Nicht jede Aufgabe im Verwaltungsbereich ist gleich gefährlich. Deshalb gibt es vier Stufen: Ansehen braucht nur die Anmeldung; Preise außerhalb der Schutzregel, Stornos oder Erstattungen brauchen eine **erneute Passkey-Bestätigung**; die gefährlichsten Aufgaben brauchen einen **Hardware-Schlüssel**, ein **zweites Gerät** und **24 Stunden Wartezeit**. Wer sich in den Verwaltungsbereich einloggen will, muss im Büro sein oder über das Büro-VPN kommen; vom Internet aus gibt es keinen Weg dorthin.

## Der Shop greift sich selbst an

Regelmäßig versucht PPC, den eigenen Shop anzugreifen, aus der Sicht verschiedener Angreifer (Gelegenheitsangreifer, Betrüger, Insider). Danach wird geübt, wie schnell der Betrieb wieder läuft.

## Merke

- Ein Eingang, gut bewacht, ist leichter zu schützen als viele.
- Doppelte Verfahren schützen auch vor Angriffen der Zukunft.
- Je gefährlicher eine Aufgabe, desto mehr Bestätigungen.

## Zum Nachdenken

1. Warum ist „jetzt speichern, später knacken“ eine Gefahr für Daten, die lange geheim bleiben sollen?
2. Warum sind weniger Bauteile oft sicherer?

**Genauer im Plan:** [Kap. 14](../docs/14-sicherheit-pqc.md), [Kap. 28](../docs/28-eingang-sedat-cluster.md), [Kap. 41](../docs/41-architektur-sicherheit-pruefung.md), [Kap. 32](../docs/32-selbstangriff-sicherheit.md), Grafik [Netz und Kryptografie](../diagramme/04_netz_krypto.png).
