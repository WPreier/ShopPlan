> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/11-sicherheit.md)

# 11 Security: Doormen, Locks and Quantum Computers

**The most important thing in one sentence:** The shop has a single input, encrypts all connections against future quantum computers, requires several confirmations for sensitive tasks and attacks itself for exercise.

## One entrance

All visitors come through **sedat**, a program that Wolfgang Preier has developed himself. sedat is the doorman: it accepts connections, limits too many requests from the same address, distributes visitors to the right services and locks out attackers. There is an active sedat and a replacement that takes over when the first fails.

Behind sedat, each service checks once again whether a request really comes from sedat (signed with a secret key, **HMAC**).

## Encryption against the quantum computer

Those who are currently editing encrypted data could decrypt them in the future with a strong quantum computer ("now save, crack later"). Therefore, PPC uses when connecting **X25519MLKEM768**: a combination of a good practice and a new standard **ML-KEM** (FIPS 203 [T-01], [T-04]). Both of them should be cracked together.

## No separate certification body

PPC deliberately operates **No own PKI** (no separate body issuing certificates). There are only three things: **Passkeys** the users; **Certificates of Let's Encrypt** [T-26] for the websites and **secret keys** between the services of one's own. Less parts means less errors.

## Admin Levels

Not every administrative task is equally dangerous. There are four levels: reputation only needs registration; prices outside the protection rule, cancellations or refunds need a **Re-passkey confirmation**The most dangerous tasks need a **Hardware Keys**, a **second device** and **24 hours waiting period**. Anyone wishing to log into the administration area must be in the office or come via the office VPN; there is no way there from the Internet.

## The shop attacks itself

PPC regularly tries to attack its own shop from the perspective of various attackers (opportunity attackers, fraudsters, insiders). After that, the operation is practiced as quickly as possible.

## Note

- An entrance, well guarded, is easier to protect than many.
- Double procedures also protect against future attacks.
- The more dangerous a task, the more confirmations.

## To reflect

1. Why is "now store, later crack" a danger to data that should remain secret for a long time?
2. Why are fewer components often safer?

**More precisely, in the plan:** [Kap. 14](../docs/14-sicherheit-pqc.md), [Kap. 28](../docs/28-eingang-sedat-cluster.md), [Kap. 41](../docs/41-architektur-sicherheit-pruefung.md), [Kap. 32](../docs/32-selbstangriff-sicherheit.md), graphics [net and cryptography](../../diagramme/04_netz_krypto.png).
