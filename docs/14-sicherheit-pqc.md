# 14 Sicherheit, Zertifikate und post-quanten-sichere Kryptografie

![Verbindungen und Kryptografie](../diagramme/04_netz_krypto.png)

## Verfahren je Verbindung

| Verbindung | Schlüsselaustausch | Authentisierung | Stand |
|---|---|---|---|
| Browser → sedat | TLS 1.3, X25519MLKEM768 bevorzugt, X25519 als Rückfall | ECDSA-Zertifikat von Let's Encrypt; ab Produktivbetrieb der Merkle Tree Certificates (Let's Encrypt plant 2027) post-quanten-sicher | sedat wird von PPC an PQC angepasst |
| sedat → seda, Bridges | Loopback, PROXY-Protokoll | Peer-Allowlist | wie bisher |
| Bridges → ppc-core | TLS 1.3, X25519MLKEM768 | mTLS, Zertifikate der eigenen PKI (ML-DSA-65, wo beide Seiten rustls nutzen) | rustls mit aws-lc-rs |
| App-VM → PostgreSQL, Redis | WireGuard mit Rosenpass (post-quanten-sicherer Pre-Shared Key) | WireGuard-Schlüssel; darin TLS 1.3 und Client-Zertifikat | unabhängig vom TLS-Stack der Datenbank |
| Admin-PC → App-VM | WireGuard mit Rosenpass, darin TLS | mTLS-Gerätezertifikat, Signatur je Aktion (Ed25519 + ML-DSA-65) | ob Windows-TLS hybride Gruppen aushandelt, wird geprüft (O-13); der Tunnel schützt in jedem Fall |
| Zustell-PWA → sedat | TLS 1.3 wie Browser | Client-Zertifikat des Geräts | |
| Siegel, Manifeste, Releases, BuErf-Pakete | – | Ed25519 **und** ML-DSA-65, beide Pflicht | |
| Sicherungen | AES-256-GCM, Schlüssel gekapselt mit ML-KEM-768 + X25519 | – | eigenes Rust-Werkzeug |

**Warum hybrid:** ML-KEM und ML-DSA sind seit 2024 standardisiert (FIPS 203, 204). Hybride Verfahren bleiben sicher, solange eines der beiden hält. Belege und Siegel müssen mindestens sieben Jahre prüfbar bleiben. Verschlüsselte Verbindungen mit Kundendaten sollen auch später nicht entschlüsselbar sein („jetzt speichern, später entschlüsseln“).

**Passkeys** nutzen heute klassische Signaturen. Sie sind trotzdem die sicherste Anmeldung, weil sie nicht abgefischt werden können.

## Eigene PKI

| Stufe | Schlüssel | Aufbewahrung | Laufzeit |
|---|---|---|---|
| Root-CA | ML-DSA-87 und getrennt ECDSA P-384 | offline, verschlüsselt an zwei Orten | 10 Jahre |
| Zwischen-CA Produktion | ML-DSA-65 und ECDSA P-256 | Signierrechner ohne Netz oder Hardware-Token | 3 Jahre |
| Zwischen-CA Test | eigene Schlüssel | nur Staging; Produktion vertraut ihr nicht | 1 Jahr |
| Dienstzertifikate | ML-DSA-65 zwischen Rust-Diensten, ECDSA wo ein Partner kein ML-DSA kann | systemd-Credentials | 90 Tage, automatisch erneuert |
| Gerätezertifikate | ECDSA P-256 im TPM (Admin-PC) bzw. nicht exportierbarer WebCrypto-Schlüssel (Zustell-PWA) | Gerät | 1 Jahr |

Die PKI wird mit OpenSSL 3.5 (ML-DSA, ML-KEM) und wenigen Shell-Skripten aufgebaut. Ein kleines Rust-Programm übernimmt die Erneuerung der Dienstzertifikate.

## Härtung

1. **Dienste:** eigener Systembenutzer je Dienst, systemd-Sandboxing (`ProtectSystem=strict`, `NoNewPrivileges`, `PrivateTmp`, `SystemCallFilter`), Landlock und seccomp wie in sedat.
2. **Netz:** nftables; Edge-VM nur 443, sonst nur interne Zonen und WireGuard.
3. **Daten und Geheimnisse:** Datenträger mit LUKS; Geheimnisse nur als systemd-Credentials.
4. **Lieferkette:** `cargo-deny` und `cargo-audit` in jedem Build, gesperrte Abhängigkeiten, SBOM (CycloneDX) je Release, signierte Releases.
5. **Header:** zentral in sedat: CSP ohne Inline-Skript, HSTS mit Preload, Permissions-Policy, Referrer-Policy.

## Cyber Resilience Act für die eigene Software

PPC ist Hersteller der eigenen Software (IT-Helpdesk, Webserver, Windows-CMS, CMS-Templates, KI-Agent-Hosting).

1. **Seit 11.9.2026 Meldepflicht** für aktiv ausgenutzte Schwachstellen und schwere Sicherheitsvorfälle:
   - Frühwarnung binnen 24 Stunden
   - Meldung binnen 72 Stunden
   - Abschlussbericht
   - über die Meldeplattform der ENISA

   Ablauf, Zuständigkeit und Vorlagen liegen im Betriebshandbuch.
2. **Ab 11.12.2027 volle Pflichten:**
   - Sicherheitsanforderungen
   - Schwachstellenbehandlung
   - SBOM, technische Dokumentation, Konformität
   - Update-Zeitraum
3. **Händlerpflichten:** Für verkaufte Hardware mit digitalen Elementen gelten ab 11.12.2027 Prüfpflichten (CE-Kennzeichnung, Unterlagen). Die Pflichtfelder im Katalog werden dann ergänzt.

Der Shop selbst ist ein Online-Dienst und kein in Verkehr gebrachtes Produkt. Die gleichen Verfahren gelten trotzdem: SBOM, signierte Releases, Meldeweg.

## Sicherheitsprüfung

Die externe Sicherheitsprüfung führt PPC selbst durch, vor jedem Start und nach großen Änderungen. Grundlage sind die automatischen Tests ([15](15-tests.md)): Fuzzing, Vertragstests mit ungültigen Eingaben, Sicherheitsszenarien SEC-01 bis SEC-05. Befunde werden wie alle Fehler zuerst als Test erfasst.
