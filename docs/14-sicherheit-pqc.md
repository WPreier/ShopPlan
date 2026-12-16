# 14 Sicherheit und post-quanten-sichere Kryptografie

> **Verbindlich (seit 1.0.5):** Welche Verfahren je Schnittstelle wirklich für Schlüsselaustausch, Authentifizierung, Daten und Signatur gelten, steht in [41](41-architektur-sicherheit-pruefung.md), Abschnitt 3. X25519MLKEM768 schützt den Schlüsselaustausch; die Authentifizierung über Let's-Encrypt-Zertifikate und Passkeys bleibt klassisch. Ein PQC-Zertifikat von Let's Encrypt ist keine Abhängigkeit. Admin-Bestätigungen nach den vier Stufen aus Kapitel 41.

![Verbindungen und Kryptografie](../diagramme/04_netz_krypto.png)

## Grundsatz: keine eigene PKI

Es gibt keine eigene Zertifizierungsstelle. Identitäten entstehen auf drei Wegen:

| Wer | Wie |
|---|---|
| Server und Dienste nach außen und innen | **Zertifikate von Let's Encrypt** über ACME DNS-01, auch für interne Namen unter der eigenen Domain |
| Personen (Kunden, Zusteller, Admin) | **Passkeys** (WebAuthn) |
| Dienst zu Dienst | **private Geheimnisse**: HMAC-signierte Anfragen mit Zeitstempel und Nonce (Muster M-Con), Passwörter für PostgreSQL (scram-sha-256) |

Siegel, Manifeste, Releases und BuErf-Pakete signiert `ppc-signer` mit eigenen Schlüsselpaaren (Ed25519 und ML-DSA-65). Das sind Signaturschlüssel, keine Zertifikate. Die öffentlichen Schlüssel sind veröffentlicht.

## Verfahren je Verbindung

| Verbindung | Schlüsselaustausch | Authentisierung |
|---|---|---|
| Browser → sedat, ppc-edge, ppc-payhook, ppc-mcp, tannbru | TLS 1.3, **X25519MLKEM768** bevorzugt, X25519 als Rückfall | Let's-Encrypt-Zertifikat (ECDSA); Kunden mit Passkey bzw. Sitzung |
| sedat → seda | Loopback, PROXY-Protokoll | Peer-Allowlist |
| ppc-edge, ppc-payhook, ppc-mcp → ppc-core | TLS 1.3, X25519MLKEM768 | Let's-Encrypt-Zertifikat von ppc-core; HMAC-Signatur je Anfrage |
| ppc-core → PostgreSQL | TLS 1.3, X25519MLKEM768 (OpenSSL 3.5) | Let's-Encrypt-Zertifikat; scram-sha-256 |
| ppc-core, ppc-ledger → ppc-signer | TLS 1.3, X25519MLKEM768 | HMAC je Client und Zweck |
| Admin-PC → admin.ppcshop.online | TLS 1.3 über die Windows-TLS-Bibliothek; hybrid bevorzugt, X25519 als Rückfall (O-13 entschieden) | Passkey; Bestätigung je Admin-Stufe ([41](41-architektur-sicherheit-pruefung.md), O-82); nur aus dem Büronetz (O-30) |
| Zustellseite im Browser → konto.ppcshop.online | TLS 1.3 | Passkey mit Zusteller-ID; Passwortsafe mit aus dem Passkey abgeleitetem Schlüssel (PRF) verschlüsselt |
| ppc-bank → Bank | EBICS 3.0 über TLS | EBICS-Schlüssel der Bank |
| Siegel, Manifeste, Releases, BuErf-Pakete | – | Ed25519 **und** ML-DSA-65, beide Pflicht |
| Sicherungen | Sache des Rechenzentrums; Datenbanksicherungen zusätzlich mit AES-256-GCM, Schlüssel gekapselt mit ML-KEM-768 + X25519 | – |

**Rückfall auf ältere Kryptografie (O-13, entschieden 6.12.2026):** Im ersten Schritt wird **immer die höchstmögliche Sicherheit mit PQC** ausgehandelt. Weil die Umstellung aller Gegenstellen dauert, ist ein **Rückfall** eingebaut:

| Verbindung | Bevorzugt | Rückfall | Regel |
|---|---|---|---|
| Browser, Apps, Partner → Eingang | X25519MLKEM768 | X25519, dann secp256r1 (nur TLS 1.3) | erlaubt; jede Verbindung mit Rückfall wird gezählt (Kennzahl je Name), Anteil öffentlich auf der Transparenzseite |
| Admin-PC (Windows, .NET 10) → `admin` | X25519MLKEM768: Windows 11 24H2/25H2 kann die hybride Gruppe in Schannel seit dem Update vom 26.5.2026 (KB5089573), **standardmäßig aus**; auf allen Admin-PCs per Gruppenrichtlinie „ECC Curve Order“ bzw. `Enable-TlsEccCurve` einschalten (nicht mit dem alten FIPS-Modus vereinbar) | X25519 | Test in Modulwoche 1; sobald alle Admin-PCs hybrid aushandeln, Rückfall für `admin` abschalten |
| Dienst → Dienst (beide Seiten eigen) | X25519MLKEM768 | – | **kein Rückfall**: beide Seiten sind eigener Code |
| PostgreSQL | X25519MLKEM768 (OpenSSL 3.5) | X25519 | nur bis zur Umstellung der Client-Bibliothek; Datum im Betriebshandbuch |
| Bank (EBICS), mPAY24, Stripe, Klarna, PayPal, ecosio, Paketdienst | was der Partner anbietet, hybrid bevorzugt | klassisch | erlaubt, der Partner bestimmt; Kennzahl je Partner |
| Siegel, Manifeste, Releases | Ed25519 **und** ML-DSA-65 | – | kein Rückfall, beide Signaturen Pflicht |

Ein Rückfall wird nie still hingenommen: Die Statusseite zeigt intern Orange, wenn eine Verbindung, die schon hybrid lief, plötzlich klassisch aushandelt (möglicher Herabstufungsangriff).

**Kein VPN:** Der Shop verwendet kein VPN. Jede Verbindung ist selbst mit TLS 1.3 und X25519MLKEM768 post-quanten-sicher verschlüsselt.

**Warum hybrid:** ML-KEM und ML-DSA sind standardisiert (FIPS 203, 204). Hybride Verfahren bleiben sicher, solange eines der beiden hält. Verbindungen mit Kundendaten sollen auch später nicht entschlüsselbar sein. Siegel müssen mindestens sieben Jahre prüfbar bleiben.

**Passkeys und Zertifikate** nutzen heute klassische Signaturen. Für die Anmeldung ist das unkritisch, weil ein Angreifer die Signatur in Echtzeit fälschen müsste. Let's Encrypt plant post-quanten-sichere Zertifikate (Merkle Tree Certificates) für 2027; sedat und sedat-kern ziehen nach, sobald sie verfügbar sind.

**Änderungen bei Let's Encrypt (Stand Dezember 2026), die der Plan berücksichtigt:**

| Änderung | Datum | Folge für PPC |
|---|---|---|
| keine Zertifikate mehr für **TLS-Client-Authentifizierung** | seit 11.2.2026 (Profil `tlsclient` entfernt am 8.7.2026) | keine Folge: Dienste weisen sich untereinander mit HMAC aus, nicht mit Client-Zertifikaten; `upstream_mtls` in sedat wird nicht mit Let's-Encrypt-Zertifikaten verwendet |
| kein OCSP mehr, nur noch Sperrlisten (CRL) | seit 7.5.2025 | keine OCSP-Abfrage einplanen |
| Laufzeit **64 Tage**, später **45 Tage**; Wiederverwendung der Domain-Prüfung nur noch 10 Tage bzw. 7 Stunden | 10.2.2027 bzw. 16.2.2028 | Erneuerung nur automatisch mit ARI (sedat kann das); Kennzahl „Restlaufzeit“ alarmiert ab 10 Tagen; DNS-01 muss jederzeit ohne Handgriff funktionieren (API-Schlüssel des DNS-Anbieters nur für `_acme-challenge`) |

## Härtung

1. **Dienste:** eigener Systembenutzer je Dienst, systemd-Sandboxing (`ProtectSystem=strict`, `NoNewPrivileges`, `PrivateTmp`, `SystemCallFilter`), Landlock und seccomp aus sedat-kern.
2. **Netz:** nftables; Edge-VM nur 443 von außen; App-VM, Signier-VM und Daten-VM nur aus den vorgesehenen Zonen.
3. **Geheimnisse:** nur als systemd-Credentials, nie im Repository. Das Repository ist öffentlich; ein Prüfschritt in der CI sucht nach Geheimnissen (`gitleaks` o. Ä.).
4. **Lieferkette:** `cargo-deny` und `cargo-audit` in jedem Build, gesperrte Abhängigkeiten, SBOM (CycloneDX) je Release, signierte Releases (ppc-signer), reproduzierbare Builds; Einzelheiten und Abläufe seit 1.0.10 in [46](46-lieferkette-sicherheitsnachweise.md).
5. **Header:** sedat (ab 0.2.1) setzt CSP, HSTS, Referrer-Policy und Permissions-Policy für `www` und `medien`, dazu `Cache-Control` je Route; ppc-edge setzt dieselben für dynamische Seiten.
6. **sedat-kern:** Sicherheitskorrekturen in sedat werden in jedem Release abgeglichen (SEC-06).

## Open Source und Sicherheit

Der gesamte Code ist öffentlich. Das ist gewollt: Die Sicherheit hängt an Schlüsseln, Passkeys und Geheimnissen, nicht am verborgenen Code. Dazu gehören:
- eine `SECURITY.md` mit Meldeweg für Schwachstellen (Mail, Antwortzeit, Danksagung)
- keine Testdaten mit echten Personen im Repository
- Konfigurationsbeispiele nur mit Platzhaltern

## Cyber Resilience Act für die eigene Software

PPC ist Hersteller der eigenen Software. Dass der Shop Open Source ist, ändert daran nichts, solange PPC die Software im Rahmen einer Geschäftstätigkeit bereitstellt (O-43).

1. **Seit 11.9.2026 Meldepflicht** für aktiv ausgenutzte Schwachstellen und schwere Vorfälle: Frühwarnung binnen 24 Stunden, Meldung binnen 72 Stunden, Abschlussbericht, über die Meldeplattform der ENISA.
2. **Ab 11.12.2027 volle Pflichten:** Sicherheitsanforderungen, Schwachstellenbehandlung, SBOM, technische Dokumentation, Konformität, Update-Zeitraum.
3. **Händlerpflichten** für verkaufte Hardware ab 11.12.2027 (CE-Kennzeichnung, Unterlagen); die Katalogfelder werden dann ergänzt.

## Sicherheitsprüfung

Die Sicherheitsprüfung führt PPC selbst durch, vor jedem Start und nach großen Änderungen. Grundlage sind die automatischen Tests ([15](15-tests.md)): Fuzzing, Vertragstests mit ungültigen Eingaben, Sicherheitsszenarien SEC-01 bis SEC-08. Weil der Code öffentlich ist, können auch Dritte prüfen. Der Plan für den **Selbstangriff** und die **Sicherheitsbewertung je Angreifer** steht in [32](32-selbstangriff-sicherheit.md); die öffentliche CRA-Seite in [29](29-transparenz-cra.md).

Co-Autor: OpenAI Codex
