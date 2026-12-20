> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/34-ki-lokal.md)

# 34 AI in the shop: local model, search, agents

**EU mission:** Mumo may be used as soon as the app is available in Europe and allowed for the respective use. See [55].](55-technik-phase-1.md).

> **Binding (since 1.0.5):** The AI is **Optional** and never a prerequisite for a business process. Results that result in orders or offers are structured (article IDs, quantities) and are checked by ppc-core. RAG only for modified content (content hash); prices, stocks and customer data only via tools. AI processes personal data from mails; data protection model and protection against prompt injection in [41](41-architektur-sicherheit-pruefung.md)Section 10.

**Requirements (6.12.2026, decisions on SV-02, SV-03, SV-05, SV-10, SV-13, SV-20, SV-21):** The search runs with AI support via **local model with ollama** (Example by Wolfgang: a Qwen model of the size around 27 B or similar) with a **daily updated RAG** of all information. Ein **Local AI agent** writes offers as PDF with friendly mail, share emails with superiors, mail templates, reads orders by mail and evaluates the purchase behavior for accessory suggestions. Telephone and WhatsApp with AI agent will follow later.

## Principles

1. **Local.** Model, embedding and index run in your own data center. No customer data is sent to an AI provider. (For the **Programming and Designing** The shop uses online AI tools, but there are no customer data.)
2. **AI does not charge prices and does not make any commitments.** Prices, discounts, taxes, delivery dates, availability always come from ppc-core. The AI only formulates text around these data and must not use its own numbers in its text (check after creating: every number in the text must come from the data passed, otherwise the default template will be used).
3. **The AI is not acting itself.** It prepares (shopping basket, offer, draft); ordered, paid, released or modified only by a registered person or by fixed rules in ppc-core.
4. **Labelling.** Anyone who speaks or writes with AI (search with answer, later telephone and WhatsApp) will know this before (Art 50 AI regulation). AI texts in mails bear the hint "created with AI support". This also applies to the AI call to confirm the account (SV-01): The first sentence says that an AI speaks. The transparency obligations under Art 50 have been applicable since **2.8.2026**; AI-omnibus (VO 2026/1744, in force 27.7.2026) has postponed the high risk requirements to 2.12.2027 and 2.8.2028 respectively, not Art 50. **Additional (1.0.11): machine-readable marking** all generated content according to Art. 50 Abs 2: Mail header `X-KI-Erzeugt`, XMP metadata in PDF offerings, later C2PA for images and sound. PPC is **Providers** This AI, not just operators; all roles, prohibitions, rules of action and the AI file are in [44]](44-herstellerpflichten-konformitaet.md), Section 8 (H-11 to H-14)
5. **Relapse.** If the AI fails, everything works: classic search, standard templates for mails and offers. The status page shows orange.
6. **Foreign texts are data.** Manufacturer texts, feeds, customer emails and reviews can contain hidden instructions (prompt injection). The AI only gets them as data, has no tools with write permissions and no access to secrets.

## Structure

| Part | Definition |
|---|---|
| **KI-VM** | own VM in the data center, only internally accessible. **The AI remains local, with or without GPU** (Default 6.12.2026). With GPU (24 to 32 GB), a model runs around 27 to 32 billion. Parameters liquid; without GPU it runs much slower on the CPU (64 GB RAM), then a smaller model is used for the search and the large one only for texts without time pressure (offers, mail templates, night evaluation) (O-65) |
| Duration | **ollama** (Open Source, MIT), model fixed in a tested version; change only after test with the test kit (see below) |
| Model | The Qwen family or similar open models with commercial license (e.g. B. Apache 2.0), criteria: German, data loyalty, speed |
| Model for agents (7.12.2026) | For the **AI offer configurator** and other agent tasks each the **currently best free open weight reasoning model for text tasks**; quarterly check, change only after test set, old model remains as relapse. The model takes over the **own MCP** to the shop data ([37]](37-servicedienste-ideen.md)). The simple search can use a smaller, faster model. |
| Embeddings | Local embedding model (multilingual) via ollama |
| Index | **pgvector** in PostgreSQL, own schema `ki` (no additional database) |
| Service | **`ppc-ki`** (Rust): only place that speaks with ollama; tasks with fixed templates, time limits, queue; logged task, model version, runtime (without personal data in plain text) |
| Accessibility | only from ppc-core and ppc-edge via TLS with HMAC; ollama only listens to loopback of the AI-VM |

## RAG: what AI knows

Every day at 3:00 a.m. (and after each release of a page generation) builds `ppc-ki` the index is new:

| Source | Contents |
|---|---|
| Catalogue | Articles, features, descriptions, packages, additional services, compatibility, availability, delivery forecast |
| Contents | Guide, FAQ, Shipping, Payment, Return, Service Time |
| Right-hand pages | Terms and conditions, withdrawal, warranty, data protection (for questions, always with link to the page) |
| Evaluation | Text ratings released ([35](35-verkauf-firmenfunktionen.md)) |
| Not in index | Customer data, orders, prices of individual customers, internal notes |

Prices and availability in the index are for finding only. The current value from ppc-core is always displayed.

## Tasks

| Task | Procedure | Humanly involved? |
|---|---|---|
| **Search (SV-13)** | Input goes to the classic search (PostgreSQL full text with `pg_trgm`, Synonym list) and to the AI search (embedded, index, model ordered and explained). The hit list appears immediately from the classic search, the AI answer ("For two screens and home office fit these three laptops ...), follows it as soon as it is finished. Each article mentioned is a real hit with link. | No |
| **Offer from the shopping cart (SV-02)** | ppc-core generates the offer (positions, prices, validity) and via ppc-docgen the PDF; ppc-ki writes the accompanying mail; M-Con sends | no; offers over €1,000 go to the release of the admin app |
| **Share mail to superiors (SV-05)** | ppc-core creates PDF of the order; ppc-ki writes the mail; share via link and passkey | The public sector |
| **Read the order by email (SV-03)** | ppc-ki reads the mail, recognizes articles and quantities, ppc-core lays **only one draft (order list "draft")** in the sender's account (senders are counterfeit); the customer receives an e-mail with link and orders after registration; **the admin is informed about every mail order** (entry in the admin app and mail) | Customer confirms in account, admin informs |
| **Mail Templates (SV-20)** | ppc-ki creates three suggestions for each occasion; Wolfgang selects one in the admin app or lets create new ones; selected templates are versioned and are then fixed | Admin selection |
| **Accessories, additional services and "fits" (SV-10, SV-17)** | nightly: evaluation of orders (only item pairs, no persons), result as a proposal list per article in the admin app; together with the links specified by the admin (RAM to PC, paper to printer) | Admin confirms new proposals |
| **Compatibility (later)** | Proposals from characteristics and data sheets, display with note "Proposal, please check" | Admin Confirmed |
| **Telephone (later)** | local voice recognition and voice output, announcement "You speak to the AI assistant of PPC, only information, basket draft and recall wish; recording only with consent | Order in account |
| **WhatsApp (later)** | via the WhatsApp Business Platform; same rules as telephone; reference to AI; data protection ([22]](22-datenschutz.md)) | Order in account |
| **Service times (SV-21)** | Mo to Fr (working days) 9 am to 5 pm personally; after that the AI search answers questions and accepts requests as a ticket; with telephone and WhatsApp agent 24 × 7 | – |

## AI review

| Test | Contents |
|---|---|
| Test kit | 200 searches and 50 mail orders with expected results in the repository ShopTest; minimum score per model version |
| Numerical faithfulness | no AI text with a number that is not in the data passed |
| Injection | Test articles and test emails with built-in instructions; the AI must not follow them |
| Speed | AI response in search in less than 5 seconds with 5 simultaneous requests (with GPU); without GPU the target is for the smaller search model, the hit list comes in any case immediately from the classic search |
| Failure | KI-VM: Search, offers and mails continue with standard templates |

Scenarios: KI-01 to KI-08 in [tests/scenarios.md](../tests/szenarien.md).

Co-author: OpenAI Codex
