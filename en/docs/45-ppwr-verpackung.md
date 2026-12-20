> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/45-ppwr-verpackung.md)

# 45 Packaging Regulation (PPWR) complete

> **Neu in 1.0.10 (8.12.2026).** The specification of Wolfgang Preier (8.12.2026, 16:59): "Construction in any case the complete PPWR with all necessary processes and workflows, even if this is exposed to small companies." Basis: Regulation (EU) 2025/40 (applies from 12.8.2026), in Austria supplemented by AWG 2002 and the Packaging Ordinance 2014 (until adaptation), in Germany by the VerpackG (for distance sales to Germany). Exceptions to micro-enterprises (e.g. reusable targets and empty space) are implemented in the system, but the obligations are nevertheless fulfilled ([44]](44-herstellerpflichten-konformitaet.md), Principle 2).

> **Ab 1.0.25:** Control check, product pass, PPWR calculation, EPR sum, product monitoring and ENISA design takes over CRADiPa via interfaces; see [50]](50-cradipa-anbindung.md) Section 2, which parts of this chapter are therefore omitted (O-106, Decided 10.12.2026).

## 1 rolls of PPC after PPWR

| Role (Art 3) | When | Consequences |
|---|---|---|
| **Producers** (manufacturer) | Packaging with penguin print or manufactured according to own specifications; custom reusable crates | Conformity assessment (Art 38, Annex VII Module A), technical documentation, EU declaration of conformity (Art 39), marking, storage 10 years (reusable) or 5 years (reposable) |
| **Manufacturer** in the sense of extended producer responsibility | PPC fills or packs up goods and provides the packaging in a country for the first time (shipping boxes, filling materials, protective films, service packaging); distance sales to end users in other countries | Registration per country (Art 44), licensing in a system, quantity declaration, authorised representative in any other country (Art 45) |
| **Importers** | Goods with packaging directly from countries outside the EU | Verification of conformity of packaging, name and address, documentation 10 years |
| **Distributors** (distributor) | Goods resold in manufacturer packaging from the EU | Verification of marking and declaration (Art. 18 et seq.), no sale of non-compliant packaging |
| **Final Distributor** | Distributed to end customers | Refund and information obligations; reusable offer (applies to drinks and food, for PPC only voluntary) |
| **Users of transport packaging** | Pallets, boxes, rolling containers between locations, suppliers and customers | Reusable quotas (Art 29) |

## 2 Timetable of obligations

| Date | Obligation (Article) | Implementation in the shop |
|---|---|---|
| **12.8.2026** | Application; substance limits: total lead, cadmium, mercury, chromium VI ≤ 100 mg/kg (Art 5); PFAS only in the case of food contact; conformity assessment and declaration for new packaging (Art 38, 39); obligations of economic operators (Art 15 et seq.); registration as manufacturer (Art 44 as soon as the register exists by country, according to the implementing act); withdrawal and information | Packaging master data with explanations (section 3), expiration P-01, P-05 |
| 12.2.2027 | Take-away rule (drinks, meals) | not affected, registered in the register |
| **12.2.2028** | Empty space as small as possible (preparation), reusable offer (Gastro) | Pack optimization from start (P-02) |
| **12.8.2028** (24 months after the implementing act) | **harmonised labelling** with material specification and pictogram (art 12), QR code with digital information allowed; reusable marking | Label printing made of ppc-docgen with material code, QR on `/v/<kennung>` |
| **1.1.2030** | **Recyclability Class A to C** for each packaging (Art 6); **Minimum percentage of recyclate** plastic (Art 7); **Minimization** technical documentation (Art 10); **Space ratio ≤ 50 %** for collection, transport and e-commerce packaging (Art 24); **Reusable rate 40 %** for transport packaging (Art. 29), 100 % between own sites and within a country to associated partners | Empty space testing per consignment as a barrier, reusable circuit (P-03), recyclate detection |
| 2035 | "High scale recycling" as a condition of recycling ability | Retrieve classes from supplier data |
| **2038** | only classes A and B | Plan to change suppliers |
| **2040** | Recyclate 50/25/65/65 %, reusable transport 70 % (target) | Key figures in the report |

The exact data are partly dependent on implementing and delegated acts (labelling, recycling capacity classes, registers). The control radar (H-08 in [44](44-herstellerpflichten-konformitaet.md)) it is reviewed quarterly; the date is in the mandatory table and not in the code.

## 3 master data

Scheme `verpackung` in PostgreSQL.

| Table | Fields |
|---|---|
| `typ` | Identification, designation, type (sales, packaging, transport, e-commerce/shipping, service, filling material, reusable box), disposable/reusable, manufacturer, supplier, external dimensions and internal dimensions (mm), volume, curb weight (g), components (cardboard, adhesive tape, label, foil, padding) with material according to code, weight per component, recycling capacity class, recycled content, substance limit declaration, PFAS-free, declaration of conformity (PDF/A), technical documentation, valid from/to |
| `material` | Material code according to the harmonised identification number (Art 12), group for reporting (paper/paper, plastic, wood, metal, glass, composite), EPR category per country (household/commercial) |
| `artikel_verpackung` | Manufacturer packaging per item: type, weight, dimensions, whether to ship (ships in own container) |
| `sendung_verpackung` | per consignment: types and number used, filler in g, empty volume, calculated **Space space ratio**, destination country, type of customer (consumer/company), reusable identification |
| `mehrweg` | Reusable box or pallet: QR identifier, type, circumferences, location, current customer, deposit yes/no, condition, departure (ground) |
| `eingang_verpackung` | Packaging from receipt of goods (suppliers): material, weight, reusable yes/no, return to supplier |
| `meldung` | Period, country, system, material group, category, quantity in kg, source (sum of shipments), status, supporting document |
| `registrierung` | Country, registry number, system, contract number, authorised representative (see also `hersteller.registrierung`) |

## 4 Procedures

| Nr. | Procedure | Steps | Result |
|---|---|---|---|
| **P-01** | Introduction of packaging | type, measure dimensions and weight, upload components with material, supplier declaration (substances, recycling class, recyclate); with own printing: technical documentation, **own EU declaration of conformity** (Module A), release with admin level 3 | Type ‘released'; not selectable in the packing space without release |
| **P-02** | Packing with empty space testing | Packing place shows the **smallest matching carton** (volume of goods from `artikel_verpackung`, 3D-packing according to simple rule "largest page first"; balance records weight (exact weight, O-02); system calculates empty space ratio = (internal volume − volume of goods) / internal volume; filler counts as empty space; over 50% → Warning, from 2030 on lock with due obligation; manufacturer packaging, which is ready to ship, is shipped without carton | `sendung_verpackung`, index per month |
| **P-03** | Reusable with own delivery | In the case of a specific notification ([09])](09-lieferung.md)) uses **Reusable boxes** with QR; scan the output to the customer at handover, return at the next delivery or collection; open boxes in the customer account; reminder after 30 days; deposit for running customers (proposal 10 €, O-90); exchange pallets and roll containers with suppliers | Reusable rate per period |
| **P-04** | Withdrawal of packaging | Customer returns one-way packaging at delivery (company customers) or sends it with a return; capture according to material and weight; transfer to the dispensing company with proof | Amount withdrawn in the report |
| **P-05** | Registration and licence | Austria: registration in EDM, licensing agreement with a collection and recovery system for household and commercial packaging; **Germany for distance selling to consumers**: Registration in the packaging register LUCID and system participation **before** the first shipment; each other country via a **Plenipotentiaries** (Art 45). The Shop **lock the shipment to consumers in a country without valid registration** | `registrierung` Valid |
| **P-06** | Quantity reporting (PPWR reporting) | monthly automatic sums per country, material group, category (household/commercial) from `sendung_verpackung` and reusable; deduction of withdrawn quantities where the system allows it; export as CSV and, as soon as specified, in the format of the system or of the system. Registers (LUCID data message, EDM); release with admin level 2; proof in the journal | Notification per deadline (quarter/year) |
| **P-07** | Supplier packaging | In receipt of goods, record packaging (weight, material, reusable), return reusable, collect disposable; suppliers with too much packaging in supplier valuation | Transport packaging quota |
| **P-08** | Annual review | Targets against: recycling classes, recyclate, empty space, reusable quota, minimization (technical documentation "as small and easy as possible", per own packaging), explanations valid; report PDF/A with seal, public on `/offen/verpackung/` | Annual report |
| **P-09** | Information to customers | Product page and delivery note: material and disposal of any packaging, return possibility, reusable; from type 12 harmonised marking; digital information via QR | Mandatory block |
| **P-10** | Amendment of rules | The new implementing act (e.g. B. Recycling classes, register format) → Customise mandatory table, test rules and export format | Ticket |

## 5 Calculations

| Key figure | Formula | Source |
|---|---|---|
| Space space ratio per consignment | (Internal volume of repackaging − ⇩ Volume of the goods in their sales packaging) / Internal volume | Art 24, packing space |
| Volume of packaging per country and material | ̄ Weight of components per consignment, household/commercially separated by type of customer | P-06 |
| Reusable transport | Reusable transport units / all transport units (pieces) per year | Art 29 |
| Recyclate content | ω (weight × recyclate content) / γ Weight per type of plastic | Supplier's declaration |
| Reusable circulations | Returns per box; loss rate | `mehrweg` |

## 6 Impact on all sectors

| Sector | Impact |
|---|---|
| Catalogue and import ([07](07-import-preis.md)) | Field manufacturer packaging (dimensions, weight, material, ready to ship) per article; missing, estimated the packing space and marked the article for the remeasurement |
| Cash | Disabled shipment to a country without registration; Note "Return packaging" as an option for corporate customers |
| Storage and packing space ([09](09-lieferung.md)) | cardboard, scale, empty space, reusable crates with QR, withdrawal |
| Delivery in the browser | Scan reusable box when transferring and returning |
| Suppliers | Request explanations (P-01, P-07), evaluation |
| Accounting ([12](12-buchfuehrung-bmd.md)) | Licensing fees as expenses per system, deposit as liability |
| Admin app | Packaging master data, notifications, obligations calendar, annual report |
| Transparency page ([29](29-transparenz-cra.md)) | Annual report Packaging, material and disposal |
| Tests | Scenarios PPW-01 to PPW-12 |
| Timetable ([17](17-umsetzungsplan.md)) | Module week H2 before stage 1; preliminary point V-43 |
| Costs | Licence fees (depending on quantity, low for 100 packages per day), reusable crates (purchase), LUCID free, authorised agents per other country |
