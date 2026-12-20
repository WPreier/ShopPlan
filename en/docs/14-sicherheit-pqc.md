> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/14-sicherheit-pqc.md)

# 14 Security and post-quantity secure cryptography

> **Binding (since 1.0.5):** The procedures that apply to key exchange, authentication, data and signature per interface are listed in [41].](41-architektur-sicherheit-pruefung.md)Section 3. X25519MLKEM768 protects key exchange; authentication via Let's Encrypt certificates and passkeys remains classic. A PQC certificate from Let's Encrypt is not dependent. Admin confirmations after the four stages of Chapter 41.

![Connections and cryptography](../../diagramme/04_netz_krypto.png)

## Principle: no own PKI

There is no separate certification body. Identities arise in three ways:

| Wer | Wie |
|---|---|
| Servers and services to the outside and inside | **Certificates of Let's Encrypt** via ACME DNS-01, also for internal names under your own domain |
| Persons (customers, delivery agents, admin) | **Passkeys** (WebAuthn) |
| Service at service | **Private secrets**: HMAC-signed requests with timestamp and None (M-Con pattern), passwords for PostgreSQL (scram-sha-256) |

Seals, manifestos, releases and BuErf packages signed `ppc-signer` with own key pairs (Ed25519 and ML-DSA-65). These are signature keys, not certificates. The public keys are published.

## Procedures per connection

| Connection | Key exchange | Authentication |
|---|---|---|
| Browser → sedat, ppc-edge, ppc-payhook, ppc-mcp, tannbru | TLS 1.3, **X25519MLKEM768** preferred, X25519 as relapse | The ECDSA (the ECDSA) is a certificate issued by the ECDSA. 2nd meeting |
| sedat → seda | Loopback, PROXY protocol | Peer-Allowlist |
| ppc-edge, ppc-payhook, ppc-mcp → ppc-core | TLS 1.3, X25519MLKEM768 | Let's Encrypt certificate from ppc-core; HMAC signature per request |
| ppc-core → PostgreSQL | TLS 1.3, X25519MLKEM768 (OpenSSL 3.5) | Let's Encrypt Certificate; scram-sha-256 |
| ppc-core, ppc-ledger → ppc-signer | TLS 1.3, X25519MLKEM768 | HMAC per client and purpose |
| Admin-PC → admin.ppcshop.online | TLS 1.3 via the Windows TLS library; hybrid preferred, X25519 as relapse (O-13 decided) | Passkey; confirmation per admin level ([41](41-architektur-sicherheit-pruefung.md)O-82); only from the office network (O-30) |
| Delivery page in the browser → account.ppcshop.online | TLS 1.3 | Passkey with delivery ID; password safe with key derived from the passkey (PRF) encrypted |
| ppc-bank → Bank | EBICS 3.0 via TLS | EBICS key of the bank |
| Seals, manifestos, releases, BuErf packages | – | Ed25519 **and** ML-DSA-65, both mandatory |
| Safety | Data center business; database backups with AES-256-GCM, key encapsulated with ML-KEM-768 + X25519 | – |

**Relapse to older cryptography (O-13, decided 6.12.2026):** In the first step, **always the highest possible safety with PQC** The Commission has not yet reached a decision. Because the conversion of all remote sites takes time, a **Relapse** Mounted:

| Connection | Preferred | Relapse | Rule |
|---|---|---|---|
| Browser, Apps, Partner → Input | X25519MLKEM768 | X25519, then secp256r1 (TLS 1.3 only) | allow; any connection with relapse is counted (dimension per name), share publicly on the transparency side |
| Admin PC (Windows, .NET 10) → `admin` | X25519MLKEM768: Windows 11 24H2/25H2 can be used to run the hybrid group in Schannel since the update of 26.5.2026 (KB5089573), **default from**The system is based on the ECC Curve Order and the ECC Curve Order. `Enable-TlsEccCurve` turn on (not compatible with the old FIPS mode) | X25519 | Test in module week 1; as soon as all admin PCs negotiate hybrid, relapse for `admin` Disable |
| Service → Service (both sides own) | X25519MLKEM768 | – | **No relapse**: both sides are own code |
| PostgreSQL | X25519MLKEM768 (OpenSSL 3.5) | X25519 | only until the client library has been converted; date in the operating manual |
| Bank (EBICS), Stripe (Card, Klarna, PayPal), ecosio, parcel service | what the partner offers, hybrid prefers | Classical | The partner shall determine the number of the partner. |
| Seals, manifestos, releases | Ed25519 **and** ML-DSA-65 | – | no relapse, both signatures mandatory |

A relapse is never taken silently: the status page internally shows orange when a connection that has already run hybrid suddenly negotiates classically (possible downgrading attack).

**No VPN:** The shop does not use VPN. Each connection is even encrypted with TLS 1.3 and X25519MLKEM768 post-quantity.

**Why hybrid:** ML-KEM and ML-DSA are standardized (FIPS 203, 204). Hybrid procedures remain safe as long as one of them lasts. Connections with customer data should not be decryptable later. Seals must remain verifiable for at least seven years.

**Passkeys and certificates** Today use classical signatures. This is uncritical for the login, because an attacker would have to fake the signature in real time. Let's Encrypt plans post-quantity-safe certificates (Merkle Tree Certificates) for 2027; sedat and sedat cores will follow as they become available.

**Changes to Let's Encrypt (as at December 2026) which the plan takes into account:**

| Amendment | Date | Follow for PPC |
|---|---|---|
| no more allowances for **TLS client authentication** | since 11.2.2026 (profile `tlsclient` removed on 8.7.2026) | no consequence: services are mutually identifiable with HMAC, not with client certificates; `upstream_mtls` in sedat is not used with Let's Encrypt certificates |
| no more OCSP, only locklists (CRL) | since 7.5.2025 | Do not schedule an OCSP query |
| Duration **64 days**, later **45 days**; Re-use of domain verification only 10 days or 7 hours | 10.2.2027 and 16.2.2028 | Renewal only automatically with ARI (sedat can); key number "Remote time" alerts from 10 days; DNS-01 must work without any handle at any time (API key of DNS provider only for `_acme-challenge`) |

## Hardening

1. **Services:** systemd-sandboxing (`ProtectSystem=strict`, `NoNewPrivileges`, `PrivateTmp`, `SystemCallFilter`), Landlock and seccomp from sedat-kern.
2. **Network:** nftables; Edge-VM only 443 from the outside; App-VM, Signier-VM and Data-VM only from the designated zones.
3. **Secrets:** Just as systemd credentials, never in the repository. The repository is public; a check step in the CI searches for secrets (`gitleaks` o. Ä.).
4. **Supply chain:** `cargo-deny` and `cargo-audit` in each build, locked dependencies, SBOM (CyclonedX) per release, signed releases (ppc-signer), reproducible builds; details and processes since 1.0.10 in [46](46-lieferkette-sicherheitsnachweise.md).
5. **Header:** sedat (from 0.2.1) sets CSP, HSTS, Referrer policy and Permission policy for `www` and `medien`, and `Cache-Control` per route; ppc-edge sets the same for dynamic sides.
6. **sedat core:** Security corrections in sedat are checked in each release (SEC-06).

## Open Source and Security

The entire code is public. That's what we want: security is tied to keys, passkeys and secrets, not hidden code. These include:
- one `SECURITY.md` with reporting path for vulnerabilities (mail, response time, thanks)
- no test data with real people in the repository
- Configuration examples only with placeholders

## Cyber Resilience Act for your own software

PPC is a manufacturer of its own software. The fact that the shop is open source does not change this as long as PPC provides the software in the context of a business activity (O-43).

1. **Since 11.9.2026 Reporting obligation** for actively exploited vulnerabilities and serious incidents: early warning within 24 hours, notification within 72 hours, final report, via the ENISA reporting platform.
2. **From 11.12.2027 full obligations:** Security requirements, vulnerability management, SBOM, technical documentation, conformity, update period.
3. **Trader obligations** for sold hardware from 11.12.2027 (CE marking, documents); the catalogue fields are then supplemented.

## Safety test

The safety test is performed by PPC itself, before each start and after major changes. The basis are the automatic tests ([15]](15-tests.md)): Fuzzing, Contract tests with invalid entries, SEC-01 to SEC-08 security scenarios. Because the code is public, third parties can also check. The plan for the **Self-attack** and the **Security assessment per attacker** is stated in [32](32-selbstangriff-sicherheit.md); the public CRA page in [29](29-transparenz-cra.md).

Co-author: OpenAI Codex
