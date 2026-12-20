> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/N-05-herstellerpflichten-kmu.md)

# N-05 Manufacturer's obligation work bench for micro-enterprises

Part of the conveyor kit ([Overview](README.md)). Plan 1.0.14, 9.12.2026. Deepening: [Ch. 44](../docs/44-herstellerpflichten-konformitaet.md), [45](../docs/45-ppwr-verpackung.md), [46](../docs/46-lieferkette-sicherheitsnachweise.md).

## 1. Executive Summary

Who assembles in the EU devices, delivers software or sends goods packed, is **Manufacturer** with many obligations: Cyberresilience Regulation [EU-CRA], Packaging Regulation [EU-PPWR], Product Safety [EU-GPSR], Electrical and Battery Law [EU-BATTERY], AI Regulation [EU-KI] and others. Large companies have departments for this, micro-enterprises have a folder. PPCShop builds these obligations as **Current operations** enter the shop: manufacturer file per model, serial inspection during construction, mandatory information in the catalogue, recall assistant, embedded parts lists (SBOM), weak points and incident sequence with reporting periods, packaging data at the packing place and a common duty calendar.

## 2. Problem

- On 8.12.2026 PPC decided: **all** The Commission has also been able to draw up a series of guidelines for the implementation of the new Community rules, including those on the protection of small businesses (Chapter 44).](../docs/44-herstellerpflichten-konformitaet.md)).
- Time limits are short: an active vulnerability in a product with digital elements is within **24 hours** Early warning (Article 14 [EU-CRA], applicable from 11.9.2026; [recht/README.md](../recht/README.md)).
- The obligations overlap (serial number, supplier, packaging, software version) and are in different systems.

## 3. State of the art

- There are open standards and tools for parts lists and vulnerabilities: CycloneDX [T-21], OpenVEX [T-22], SLSA [T-23], Reproducible Builds [T-24].
- There are government portals and commercial service providers for packaging and electrical reporting.
- **According to our research of 9.12.2026** (sought: open source software that brings together manufacturer obligations from CRA, PPWR, GPSR, battery and electrical law and AI regulation as processes of a shop or a commodity economy for micro-enterprises) **none** such software; there are individual tools.

## 4. Solution

| Block | What he does | Chapter |
|---|---|---|
| Manufacturer's file | per model: role, legal acts, technical documentation, declaration of conformity, retention 10 years | 44 §5 |
| Procedures H-01 to H-14 | Model approval, construction with serial testing, market observation, recall, supplier inspection, registrations, quantity reports, control radar, support end, AI use | 44 §6, §8 |
| Supply chain | embedded SBOM, CycloneDX, OpenVEX, signed and reproducible build, security file per release, update detection | 46 |
| Vulnerabilities SW-01 to SW-08, incidents VF | with deadlines 24 h / 72 h / completion, coordinated disclosure | 46 §7, §8 |
| Packaging P-xx | Packing space with carton proposal and empty space, reusable, quantity report | 45 |
| Obligation calendar | all time limits from all chapters in one place, as tasks in the admin app | 46 §9 |
| Effect on sales | Callback locks articles immediately in all open cash registers (K-02) | 47 §19 |

## 5. What's new about it

1. **A data model** for all manufacturer obligations, combined with serial numbers from the unchangeable journal (N-02).
2. Obligations as **Procedures with deadlines and relapses**Not as checklists.
3. **Effect to the cash register**: Security events block sale immediately.
4. Cut to **Micro-enterprises** (one to a few persons).

## 6. Benefits

Reduces the hurdle for small European manufacturers and distributors to remain in compliance with the rules; strengthens the objectives of [EU-CRA] and [EU-PPWR], especially where resources are lacking.

## 7. Level of maturity and work packages

TRL today **2**Objective **6** (Pilot operation at PPC) [T-30]. Module weeks H1 and H2 of the plan, acceptance of HER, PPW and LKS scenarios in [tests/scenarios.md](../tests/szenarien.md).

## 8. Risks and limits

The law of the country is not applicable. B. Omnibus procedures) constantly change obligations; therefore, the quarterly regulation radar H-08. The workbench does not replace legal advice.

## 9. Openness

Apache 2.0; Obligation Register as a machine-readable table ([right/source.tsv](../../recht/quellen.tsv)), CC0.

## 10. References

Chapter [44](../docs/44-herstellerpflichten-konformitaet.md), [45](../docs/45-ppwr-verpackung.md), [46](../docs/46-lieferkette-sicherheitsnachweise.md). Sources: [EU-CRA], [EU-PPWR], [EU-GPSR], [EU-BATTERY], [EU-KI], [T-21] to [T-24].
