> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/32-selbstangriff-sicherheit.md)

# 32 Self-attack and security assessment by attacker

**Mission (6.12.2026):** Create a plan to attack your own system. A safety assessment in case a **Admin**, a **Customer**, a **Local stranger**someone with **physical access**someone **External**someone with **Access via VPN** and someone with a **Bot Network and Criminal Energy** The Commission is also proposing to the Council that the Council should adopt a directive on the approximation of the laws of the Member States relating to the permissible sound power level of motor vehicles. **Switching off and restarting are acceptable, a day-long failure or data loss is not.**

## Objectives for the emergency

| Objective | Value | Wie |
|---|---|---|
| **Defined failure model** Instead of "no data loss" (correction 1.0.5, [40](40-ausfallmodell-integritaet.md)) | RPO 0 for confirmed transactions in case of loss of the write node (synchronous replication); not more than 1 minute in case of loss of the whole RZ or attack | Journal copy in the WORM memory, running WAL archiving into a separate, non-deleteable memory, daily seal public |
| **Emergency operation** | within **1 hour** | Switch "Shop closed": sedat-web provides a static warning page (contact via mail and phone), all services are off; the status page continues to run elsewhere |
| **Restart** | within **24 hours**, Target 8 hours | Rebuild all VMs from scripts, signed binaries and backups; check with ppc-verify; exercise quarterly with stopwatch |
| **Read-only operation** | at the touch of a button | Catalogue, account and receipts readable, no orders, no payments; for cases where write-ways are suspicious |

The aim is to keep an attack at worst a shutdown with restart. **Correction 1.0.5:** That's a target, not a guarantee. Ein **Data outflow** cannot be reversed by a backup, and the values "with bulwark" below apply only when the measure **tested** is ([41]](41-architektur-sicherheit-pruefung.md)Section 5).

## Rating by attacker

Scale as in [31](31-schnittstellentests-risiko.md): Entry (E) and effect (A) 1 to 5, without and with bulwarks.

### 1. Admin (inmate or accepted admin account)

| | |
|---|---|
| **Objective** | Redirect money, forge prices or receipts, delete traces, deduct data |
| **Necessary** | Admin passkey (Windows Hello or security key) and access from a shared network, or an assumed admin PC |
| **Without bulwark** | E 2, A 5 |
| **Consignments** | (1) **Admin levels 1 to 4** (Decided O-82, [41](41-architektur-sicherheit-pruefung.md)): any change in the journal with person and time, critical actions with transaction confirmation via hardware key and waiting time. (2) Journal and WORM are not changeable for anyone, even for the admin; deletion in the WORM is technically excluded (compliance mode). (3) **Delayed critical actions:** Change of bank details, refund over €1,000, mass cancellation, new admin passkeys are only effective after 24 hours and previously reported to a second channel (mail to a private address and push), can be canceled. (4) A **own FIDO2 security key** for admin tasks in addition to Windows Hello (recommended). (5) The signing service only signs for fixed purposes; an admin cannot create seals for past days. (6) Daily report "Admin actions" by mail. |
| **With bulwark** | E 1, A 3: Damage limited and always detectable |

### 2. Customer

| | |
|---|---|
| **Objective** | Seeing foreign orders (IDOR), manipulating prices or discounts, without payment goods get, skipping credits |
| **Necessary** | a customer account, browser tools |
| **Without bulwark** | E 4, A 3 |
| **Consignments** | Price, discount and tax will be **only on the server** calculated; each request checks whether the object belongs to the customer (automatic permission test for each end point with two test customers); order limit €1,000 with release; shipping only after confirmed payment or approval; balances only from journal events; refund only to the deposited account; fuzzing of all entries |
| **With bulwark** | E 2, A 1 |

### 3. Local stranger (in reach of the office in Pilgrimsdorf)

| | |
|---|---|
| **Objective** | via WLAN, free network can or the label printer into the office network, from there on admin PC or `admin` |
| **Necessary** | Close to the building, WLAN key or free can |
| **Without bulwark** | E 2, A 3 |
| **Consignments** | Office network in segments: admin PCs, printers and devices, guests separately; the DYMO printer may only be addressed by the admin PCs and has no Internet access; WLAN with WPA3; free cans switched off. Access to the office network alone does not open anything: `admin` additionally requires the passkey, core services are not directly accessible from the office. |
| **With bulwark** | E 1, A 1 |

### 4. Physical access to systems

| | |
|---|---|
| **Objective** | Hard drives, admin PC, delivery phone, personal PC with local backup or backup data carrier steal or read; manipulate device in data center |
| **Necessary** | Intrusion or unattended access |
| **Without bulwark** | E 1, A 5 |
| **Consignments** | Data carriers in the data center encrypted (Ceph with encryption in sleep state or LUKS); PCs with BitLocker, TPM and PIN; mobile phone with device lock, device keys in Secure Enclave and P.C. StrongBox, lock from the admin app; key of the signing service only encrypted, unlock when starting via Clevis/Tang (O-32); external backups encrypted ([30]](30-lokale-sicherung.md)) Theft of a device → Lock passkey and device keys in the admin app |
| **With bulwark** | E 1, A 2 |

### 5. External (attackers from the Internet)

| | |
|---|---|
| **Objective** | Vulnerability in Web, API, MCP, Webhooks; Supply chain (bad dependency, GitHub account taken over); DNS or domain takeover; phishing against customers |
| **Necessary** | Knowledge, time; code is public |
| **Without bulwark** | E 4, A 5 |
| **Consignments** | Only sedat is connected to the Internet ([28](28-eingang-sedat-cluster.md)); core services internally; Rust excluding `unsafe` In your own code; Fuzzing; Limits; IP-blocking; Webhooks signature check; anonymous MCP only reading and preparing shopping cart. **Supply chain:** locked versions, `cargo-deny`, `cargo-vet` for new dependencies, `cargo vendor` in the mirror, reproducible builds, releases only via ppc-signer; a GitHub account can change code, but **none** Production: Rollout only with locally tested build and passkey. **Domain:** registrar lock, DNSSEC, CAA, two-factor registrar. **Mail:** SPF, DKIM, DMARC with `p=reject`. |
| **With bulwark** | E 2, A 3 |

### 6. Access via VPN or VPN. Remote maintenance

The shop itself uses **no VPN**. A VPN or a VPN. However, remote access can be available for the management of the data center (proxmox, management network, Starlink relapse). Whoever gets in there is under all the VMs.

**Neu 1.0.9 (O-30):** The administration of the shop is also only available from outside via the **Office VPN** to the office network. Those who take over the office VPN are on the same network as the admin PCs. Therefore, VPN access only with a personal account per person and second factor; VPN users end up in a separate segment that only `admin.ppcshop.online` erreicht (nicht Drucker, Proxmox oder Management-Netz); Admin-Stufe 3 und 4 verlangen trotzdem Passkey bzw. Hardware keys (O-82); each VPN login creates an entry in the audit log and a message to Wolfgang.

| | |
|---|---|
| **Objective** | Take over hypervisor, copy VMs, delete backups |
| **Necessary** | Access data to management access |
| **Without bulwark** | E 2, A 5 (worst case ever) |
| **Consignments** | (1) Management access only with two-factor (Proxmox TOTP or WebAuthn) and only with fixed devices. (2) **Backups that the hypervisor cannot delete:** WORLD with compliance mode and a backup copy that is available from outside **Taken** (3) Key of the signing service additionally offline. (4) Public day seal: a manipulation of the journal is noticeable at the latest the next day. (5) Shop VMs have no way into the management network. |
| **With bulwark** | E 1, A 3: Shutdown and reconstruction, but no data loss |

The implementation in the data center is a matter of PPC (E-12); the plan only specifies the requirements.

### 7. Bot network with criminal energy

| | |
|---|---|
| **Objective** | Overload (DDoS), blackmail, card check via the shop (Carding), mass registrations, order fraud, ransomware |
| **Necessary** | rented bot network, stolen card data |
| **Without bulwark** | E 4, A 4 |
| **Consignments** | **Overload:** sedat limits and blockages in the cluster; request filtering from the network operator; overload over the line capacity **Switch off accepted**, the status page and a hint page continue externally. **Carding:** Card payments only via Stripe with 3-D Secure, limit for errors per account and per IP, account can only be ordered after double opt-in. **Accounts:** Passkeys preferred; where a password is used, only with TOTP, check against a local list of known leaked passwords and delay after attempted errors; ALTCHA at registration; each new account is confirmed before the first order ([35](35-verkauf-firmenfunktionen.md)). **Order fraud:** Order limit, release, dispatch after release of the respective payment method according to Chapter 53, purchase of invoice without advance payment. **Ransomware:** Unchanged fuses, restart exercise. |
| **With bulwark** | E 3, A 2: Short failure possible, no data loss, no money loss |

## Overall picture

| Attackers | Risk without | Risk with bulwarks | Worst remaining case |
|---|---|---|---|
| Admin | 10 | 3 | detectable individual damage undone via counter-booking |
| Customer | 12 | 2 | single wrong order, will be cancelled |
| Local stranger | 6 | 1 | – |
| Physical access | 5 | 2 | Device loss, lock and replacement |
| External | 20 | 6 | Shutdown, correction, restart |
| Via VPN / Remote Maintenance | 10 | 3 | Shutdown, reconstruction within 24 hours |
| Bot Network | 16 | 6 | Failure during attack |

## Plan for self-attack

| When | Was | Wo | Tool |
|---|---|---|---|
| **Each total test** (nightly, before monthly release and conversion) | automatic attack series `ppc-angriff` in the Repository ShopTest: permission matrix of all endpoints with two customers, price and discount manipulation, web hooks with false signature and repetition, MCP with malicious input, upload oversized files, fake QR codes, deprived permission in delivery page, rate limit and lock, TLS check (only TLS 1.3, X25519MLKEM768 negotiated), header | Staging | own code in Rust; `testssl.sh`, `nuclei`, `ffuf` |
| **every week** | non-destructive testing of production from outside: open ports, TLS, headers, certificates, DNS, DMARC | Production | The same tools, only reading |
| **each quarter** | **Attack day**: Each attacker from this list is played by hand (rolling order), including physical (office) and management access; then restart exercise with stopwatch | Staging, office, data center | Checklist in the repository |
| **every year** | Third party examination (Community information on: `SECURITY.md`, optional external test) | – | – |

Rules: Only reading and announcing attacks on production; each find will be a ticket with severity, time limit and test that will recognize it in the future; results (after correction) will appear on the transparency side ([29]](29-transparenz-cra.md)).

Scenarios: ANG-01 to ANG-10 in [tests/scenarios.md](../tests/szenarien.md).

Co-author: OpenAI Codex
