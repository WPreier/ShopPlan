> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/README.md)

# New products: Procedure for funding applications (funding kit)

As of: Plan 1.0.14, 9. ==References== Responsible: Ing. Wolfgang Preier, Penguin Power Communication (PPC), Pilgrim's Village.

## What this folder is for

The plan for PPCShop is large (47 chapters). However, a grant application usually only needs a part of it, and evaluators want to see quickly: **What's new here? What is not yet open source? What's the point of others?**

Therefore, the procedures that we have to follow are: **so not as open source**, here as **own documents, closed in itself** The Each document

- can be **alone** (it explains its own terms and refers only to the chapter of the plan for deepening);
- Follows **Same bodywork** (below) so that evaluators can easily compare multiple documents;
- Page 3 **State of the art with sources** ([Source directory](../quellen/README.md)) and honestly say what is already there;
- estimates the **Maturity (TRL)** the definition of the European Commission [T-30] and the **Effort** in module weeks from [Ch. 17](../docs/17-umsetzungsplan.md);
- calls for **Licence**The code of PPCShop is under Apache 2.0, the documentation under CC0 (Repository PPCShop), ShopPlan is public.

**Important for the choice of words:** "There is no open source" is always a **"after our research of <Datum> not known** The Commission has already made a number of proposals. So the motion remains honest, even if someone published something similar tomorrow.

## Overview of the new products

| Nr. | Procedure | In short, | Chapter in the plan | TRL today → Objective |
|---|---|---|---|---|
| [N-01](N-01-gebundene-kasse.md) | **Busy cash register with check chain and change dialog** | The customer orders exactly what he has seen; every change since the advertisement is explained with all consequences | 47 (A-05), 42 | 2 → 7 |
| [N-02](N-02-journal-pqc-siegel.md) | **Business journal in the same transaction with hybrid post-quantum seals** | Any transaction is subsequently unchangeable and also protected against future quantum computers | 06, 40 | 3 → 7 |
| [N-03](N-03-uebergabe-qr-passkey.md) | **Transfer with QR code without personal data and passkey confirmation in the browser** | Delivery without app, without data leak on the package, with forgery proof | 09, 41 | 2 → 7 |
| [N-04](N-04-b2b-freigaben.md) | **Two-stage B2B clearance: Release right per account and cumulative supplier order limit** | The Commission has also proposed to the Council that the Commission should be able to take account of the need to ensure that the rules on the sale of goods and services are complied with. | 35, 08, 47 (A-07, A-08) | 2 → 7 |
| [N-05](N-05-herstellerpflichten-kmu.md) | **Manufacturer's obligation work bench for micro-enterprises** | CRA, Packaging Regulation, AI Regulation, Product safety as ongoing processes in the shop instead of as paper | 44, 45, 46 | 2 → 6 |
| [N-06](N-06-simulatoren-bank-paket.md) | **Realistic simulators for EBICS bank and parcel service with controlled clock** | Test payment and shipping errors safely, deadlines of weeks in seconds | 31, ShopTest | 4 → 7 |
| [N-07](N-07-rueckfall-vertrag.md) | **Relapse contract for business operations** | Each process has pre-defined, verifiable and tested termination, timeout, errors and completion | 47, 40 | 2 → 7 |
| [N-08](N-08-lokale-ki-gepruefte-werkzeuge.md) | **Local, optional AI with tested tools** | AI helps to sell without providing customer data, without inventing prices and without acting on your own | 34, 04 | 3 → 6 |

## How to put together an application

| Objective (examples) | appropriate documents | to this from the plan |
|---|---|---|
| Source Open Infrastructure, Trust, Security (e.g. B. NLnet NGI Zero [T-36]) | N-02, N-06, N-07 | Kap. 06, 40, 41, 46 |
| Digitalisation of micro-enterprises, e-commerce | N-01, N-04, N-03 | Kap. 00, 35, 42, 47 |
| Cybersecurity and compliance (CRA, NIS-2) | N-05, N-02 | Kap. 44, 46 |
| Circular economy, packaging | N-05 | Kap. 45 |
| Confidential AI | N-08 | Chapter 34, 44 (Section 8) |

For each application recommended: the relevant N-document, the [overview (Ch. 00)]](../docs/00-uebersicht.md), the [source directory](../quellen/README.md) and, if the expert wants to see the whole, the [overall document]](../gesamt/shopplan-gesamt.md). For readers without expertise, the book version is available ["Simply explained](../buch/README.md).

## Structure of each new document

1. **Executive Summary** (five sentences, including for non-specialists)
2. **Problem** (Who has it, how often, how much it costs)
3. **State of the art** (what is there, with springs; what is lacking)
4. **Solution** (how it works, step by step)
5. **What's new about it** (in numbered points, individually verifiable)
6. **Benefits** (for PPC, for other micro-enterprises, for customers, for Europe)
7. **Level of maturity and work packages** (TRL today and target, module weeks, acceptance criteria)
8. **Risks and limits**
9. **Openness** (license, reusability, interfaces)
10. **References** (Chapter of the plan, sources)
