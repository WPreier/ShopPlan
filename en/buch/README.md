> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/README.md)

# PPCShop simply explained

**How a small business builds a safe, honest webshop – explains that it understands a school class.**

Book version to plan 1.0.14 (9th edition). ==References== Author of the plan: Ing. Wolfgang Preier, Penguin Power Communication (PPC), Pilgrim's Village. Text of the book version prepared with the support of Claude (KI) and reviewed by PPC.

## What this book is about

Imagine you're running a small store for computers, printers, and networks in Burgenland. Your customers are mainly other companies: carpentry, doctor's offices, tax consultants, municipalities. You want them to be able to order online from you. You could rent a ready-made shop. PPC has decided differently: a **In the** The **nothing hidden**, the **consider every mistake before** and the **can still prove in ten years**What happened.

This book explains every function of this shop. It does not require any prior knowledge. The first occurrence of the term is explained and is additionally shown in the [Glossary]](20-glossar.md). Those who want to know more about it will find their way into the technical plan at the end of each chapter.

## Contents

| Chapter | Subject |
|---|---|
| [1](01-was-ist-ein-webshop.md) | What is a webshop, and why does PPC build its own? |
| [2](02-der-weg-einer-bestellung.md) | The way of an order – a story |
| [3](03-konto-und-anmeldung.md) | The customer account: Register, Confirm, Login with Passkey |
| [4](04-warenkorb-und-kasse.md) | Shopping cart and checkout: Why the shop checks everything twice |
| [5](05-firmen-und-freigaben.md) | Companies, budgets and approvals |
| [6](06-bezahlen.md) | Payment: card, bank transfer, direct debit, credit, reminder |
| [7](07-ware-und-lieferung.md) | Shopping, storage and delivery of goods |
| [8](08-zurueckgeben.md) | If something goes back: revocation, return, refund |
| [9](09-abos-und-hosting.md) | Subscriptions, hosting and contracts |
| [10](10-das-gedaechtnis-des-shops.md) | The memory of the shop: Journal, Hash and Seal |
| [11](11-sicherheit.md) | Safety: Doorman, Locks and Quantum Computers |
| [12](12-wenn-etwas-ausfaellt.md) | If something fails: Relapses for every procedure |
| [13](13-rechnungen-und-steuern.md) | Invoices, accounting and taxes |
| [14](14-ppc-als-hersteller.md) | PPC as manufacturer: Obligations for devices and software |
| [15](15-verpackung-und-umwelt.md) | Packaging, environment and withdrawal |
| [16](16-ki-im-shop.md) | Artificial intelligence in the shop – helpful, but on the leash |
| [17](17-testen.md) | Testing: How to find mistakes before customers find them |
| [18](18-betrieb.md) | Operation: monitoring, updates, backup, marketing |
| [19](19-recht-fuer-einsteiger.md) | Right for beginners: Which laws a shop must observe |
| [20](20-glossar.md) | Glossary |
| – | [Source directory](../quellen/README.md) |

## For whom

- **Pupils** from about 14 years old, who want to know how online trading works behind the scenes.
- **Small enterprises**who think about a shop themselves.
- **Reviewers** of applications for support, which need a clear overview. The special innovations are additionally described as own documents ([New features](../neuheiten/README.md)).

## How this book is built

- Each chapter begins with **"The most important thing in a sentence** and ends with **‘Merke** and **"To think about** (Questions for the teaching).
- A Box **"Exactly in the plan** leads to the technical chapters.
- Sources are given with abbreviations such as **[AT-FAGG]** or **[T-06]** The data are given in the [source directory].](../quellen/README.md).

## Create as an e-book

The chapters are pure markdown. An e-book (EPUB) is created with the free program Pandoc:

```
pandoc buch/README.md buch/[0-9]*.md quellen/README.md \
  --metadata title="PPCShop einfach erklärt" --metadata lang=de-AT \
  --toc --resource-path=buch:diagramme -o ppcshop-einfach-erklaert.epub
```

**Book version licence:** CC0 as the rest of the documentation; third party sources remain under their own conditions and are only quoted.
