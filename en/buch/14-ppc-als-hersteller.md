> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/14-ppc-als-hersteller.md)

# 14 PPC as manufacturer: Obligations for devices and software

**The most important thing in one sentence:** If you assemble devices or deliver software, you are a manufacturer and must ensure security, documentation and reporting throughout the life cycle; PPC implements these duties as procedures in the shop.

## Why is PPC manufacturer?

PPC, for example, builds PCs and servers from individual parts and develops its own software. This makes PPC **Manufacturer** with all duties. On 8.12.2026 Wolfgang Preier decided: **all** to introduce well-known and future EU rules, even where small firms are facilitated.

## The most important rules (selection)

| Rule | What it's about |
|---|---|
| **Cyberresilience Regulation** [EU-CRA] | Devices and software with "digital elements" must be built securely, updated and vulnerabilities reported; from 11.9.2026 reporting obligations apply |
| **Product safety** [EU-GPSR] | Manufacturer's details, warnings, recalls |
| **Electrical and battery law** [EU-BATTERIEN], [AT-EAGVO] | Registration, withdrawal, notifications |
| **Packaging Regulation** [EU-PPWR] | see Chapter 15 |
| **AI Regulation** [EU-KI] | See Chapter 16. |
| **Ecodesign** [EU-ESPR] | Energy, repairability, spare parts |

## What the shop does for it

- **Manufacturer's file** per model: which rules apply, technical documentation, declaration of conformity (save 10 years).
- **Series test** during construction: each part serial number is scanned and assigned to the device.
- **Parts list for software (SPOM):** Each program has a list of all contained blocks in CycloneDX [T-21] format. If a gap is known in a building block, PPC immediately sees which programs are affected.
- **Vulnerabilities runoff:** Incoming, evaluating, publishing a statement ("affected" or "not affected", OpenVEX [T-22]), reporting, remedying, and informing customers. In the case of **Actively exploited** The gap shall be: **24 hours** an early warning to the authorities.
- **Traceable builds:** Programs are built in such a way that everyone from the source code can generate exactly the same result (Reproducible Builds [T-24]), and they are digitally signed.
- **Callback Assistant:** If a product needs to be recalled, the shop immediately locks it in all open cash registers and finds all buyers via serial numbers.
- **Compulsory calendar:** all deadlines from all rules in one place.

## Note

- The Commission has already taken a number of measures to ensure that the products are manufactured.
- A piece list of the software immediately shows who is affected by a new vulnerability.

## To reflect

1. Why should a manufacturer report vulnerabilities instead of silently fixing them?
2. What does a piece list of software have in common with a list of ingredients on food?

**More precisely, in the plan:** [Kap. 44](../docs/44-herstellerpflichten-konformitaet.md), [Kap. 46](../docs/46-lieferkette-sicherheitsnachweise.md), [Kap. 29](../docs/29-transparenz-cra.md)[Novelty N-05](../neuheiten/N-05-herstellerpflichten-kmu.md).
