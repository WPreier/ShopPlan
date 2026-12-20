> English machine translation for review · Co-author OpenAI Codex · [German source](../../foerderung/foerderlandschaft.md)

# Promotional landscape for PPC Seals, PQ Journal and Simulators

Version 1.0.24 · Search 10. December 2026 (Claude, commissioned by Wolfgang Preier) · Decision O-103

## 1 Why not NLnet more

According to its policy on generative AI [T-46], NLnet does not accept applications written with AI and does not accept any supported development in which AI is involved. Plan and code of this project are created with Claude as co-author. Therefore, NLnet applications A, B and C are obsolete. The SOVECA project has already switched to self-financing for the same reason (SOVECA plan v0.7.0).

## 2 Audited programmes

Programs were sought that match the new features N-02 (PQ Journal, PPC Seals) and N-06 (Simulators) and do not exclude AI collaboration. Where no AI rule was found, "no rule found" is. This must be requested before an application is submitted to the sponsor.

| Programme | Height | Deadline | Attitude to AI | Suitability |
|---|---|---|---|---|
| FFG basic programme Small project (AT) [T-48] | up to €150,000, 45% grant (with research partner 60%) | ongoing, 2027 continued | for applications **expressly permitted**, no labelling requirement [T-47] | good, experimental development with risk |
| netidee, Internet Stiftung Austria [T-49] | up to 60,000 €, 100 %, owner maximum 45 €/h | Call 21 ended 7.7.2026, Call 22 probably summer 2027 | no rule found | good, open source duty fulfilled |
| **FLOSS/fund (Zerodha, worldwide)** [T-51] | $10,000 to $100,000 | on-going, without application; admission via `funding.json` [T-50] | no rule found | **elected** |
| Sovereign Tech Fund (DE, worldwide) [T-52] | ab 50.000 € | continuous, about 6 months | no rule found | later: only established software, no prototype |
| Alpha-Omega (Linux Foundation) [T-53] | Not specified | Windows January, April, July, October | no rule found | later: prove critical infrastructure |
| GitHub Secure Open Source Fund [T-54] | $10,000 plus training | Rolling | no rule found | later: requires dissemination |
| EIC Accelerator [T-55] | Grant up to €2.5 million | Dates 2027: 20.1., 17.3., 1.9., 4.11. | Not tested | later: from TRL 6 |
| ECCC Digital Europe Call 11 [T-56] | Projects €3 to €5 million, 50% (SMEs 75%) | 14.1.2027 | Not tested | only in the consortium |
| KMU.DIGITAL (AT) | – | Ends 2027 | – | Not applicable |

## 3 Decision (O-103)

Wolfgang Preier, 10.12.2026, 01:26: **only FLOSS/fund, otherwise own financing.**

Implementation in Plan 1.0.24:

* `funding.json` according to schema v1.1.0 [T-50] in the repository [ppc-sealservice](https://github.com/WPreier/ppc-sealservice/blob/main/funding.json). This includes the sponsor (individual companies), the three projects PPC Seals, PPCShop PQ-Journal and ShopTest simulators, a need of 45,000 € (600 h to 75 €/h, as in previous application A) and free amounts. SEPA is specified as a channel, bank data is only available on request.
* `.well-known/funding-manifest-urls` in ppc-sealservice (0.1.1), PPCShop (0.3.2) and ShopTest (0.2.1). These files confirm that the manifest may speak for the respective repository.
* Open for Wolfgang: Enter manifesto URL in the directory of FLOSS/fund (dir.floss.fund/submit; not available from this session) and check the email address in the manifesto.

## 4 Delimitation to SOVECA and CRADiPa

Soveca plan provides netidee and FFG (now resting), CRADiPa plan provides FFG, ZIM and Digital Europe. If a programme is used later, every hour of work is exactly one project. The same costs are excluded from any double funding for all programmes.
