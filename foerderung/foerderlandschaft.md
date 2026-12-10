# Förderlandschaft für PPC-Seals, PQ-Journal und Simulatoren

Fassung 1.0.24 · Recherche 10. Dezember 2026 (Claude, im Auftrag von Wolfgang Preier) · Entscheidung O-103

## 1 Warum nicht mehr NLnet

NLnet nimmt nach seiner Policy zu generativer KI [T-46] keine Anträge an, die mit KI geschrieben wurden, und keine geförderte Entwicklung, bei der KI mitarbeitet. Plan und Code dieses Projekts entstehen mit Claude als Co-Autor. Deshalb sind die NLnet-Anträge A, B und C hinfällig. Das Projekt SOVECA ist aus demselben Grund schon auf Eigenfinanzierung umgestiegen (SOVECA-Plan v0.7.0).

## 2 Geprüfte Programme

Gesucht wurden Programme, die zu den Neuheiten N-02 (PQ-Journal, PPC-Seals) und N-06 (Simulatoren) passen und KI-Mitarbeit nicht ausschließen. Wo keine KI-Regel gefunden wurde, steht „keine Regel gefunden“. Das muss vor einem Antrag beim Fördergeber nachgefragt werden.

| Programm | Höhe | Frist | Haltung zu KI | Eignung |
|---|---|---|---|---|
| FFG Basisprogramm Kleinprojekt (AT) [T-48] | bis 150.000 € Kosten, 45 % Zuschuss (mit Forschungspartner 60 %) | laufend, 2027 fortgesetzt | bei Anträgen **ausdrücklich erlaubt**, keine Kennzeichnungspflicht [T-47] | gut, experimentelle Entwicklung mit Risiko |
| netidee, Internet Stiftung Austria [T-49] | bis 60.000 €, 100 %, Eigentümer höchstens 45 €/h | Call 21 endete 7.7.2026, Call 22 vermutlich Sommer 2027 | keine Regel gefunden | gut, Open-Source-Pflicht erfüllt |
| **FLOSS/fund (Zerodha, weltweit)** [T-51] | 10.000 bis 100.000 $ | laufend, ohne Antrag; Aufnahme über `funding.json` [T-50] | keine Regel gefunden | **gewählt** |
| Sovereign Tech Fund (DE, weltweit) [T-52] | ab 50.000 € | laufend, rund 6 Monate | keine Regel gefunden | später: nur etablierte Software, kein Prototyp |
| Alpha-Omega (Linux Foundation) [T-53] | nicht angegeben | Fenster Jänner, April, Juli, Oktober | keine Regel gefunden | später: kritische Infrastruktur nachweisen |
| GitHub Secure Open Source Fund [T-54] | 10.000 $ plus Training | rollierend | keine Regel gefunden | später: setzt Verbreitung voraus |
| EIC Accelerator [T-55] | Zuschuss bis 2,5 Mio. € | Stichtage 2027: 20.1., 17.3., 1.9., 4.11. | nicht geprüft | später: ab TRL 6 |
| ECCC Digital Europe Call 11 [T-56] | Projekte 3 bis 5 Mio. €, 50 % (KMU 75 %) | 14.1.2027 | nicht geprüft | nur im Konsortium |
| KMU.DIGITAL (AT) | – | endet 2027 | – | entfällt |

## 3 Entscheidung (O-103)

Wolfgang Preier, 10.12.2026, 01:26: **nur FLOSS/fund, sonst Eigenfinanzierung.**

Umsetzung in Plan 1.0.24:

* `funding.json` nach Schema v1.1.0 [T-50] im Repository [ppc-sealservice](https://github.com/WPreier/ppc-sealservice/blob/main/funding.json). Darin stehen der Träger (Einzelunternehmen), die drei Projekte PPC-Seals, PPCShop PQ-Journal und ShopTest-Simulatoren, ein Bedarf von 45.000 € (600 h zu 75 €/h, wie im früheren Antrag A) und freie Beträge. Als Kanal ist SEPA angegeben, Bankdaten gibt es nur auf Anfrage.
* `.well-known/funding-manifest-urls` in ppc-sealservice (0.1.1), PPCShop (0.3.2) und ShopTest (0.2.1). Diese Dateien bestätigen, dass das Manifest für das jeweilige Repository sprechen darf.
* Offen für Wolfgang: Manifest-URL im Verzeichnis von FLOSS/fund eintragen (dir.floss.fund/submit; aus dieser Sitzung nicht erreichbar) und die E-Mail-Adresse im Manifest prüfen.

## 4 Abgrenzung zu SOVECA und CRADiPa

SOVECA-Plan sieht netidee und FFG vor (jetzt ruhend), CRADiPa-Plan sieht FFG, ZIM und Digital Europe vor. Wird später doch ein Programm genutzt, gehört jede Arbeitsstunde genau einem Vorhaben. Eine Doppelförderung derselben Kosten ist bei allen Programmen ausgeschlossen.
