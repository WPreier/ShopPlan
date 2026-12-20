> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/N-08-lokale-ki-gepruefte-werkzeuge.md)

# N-08 Local, optional AI with tested tools

Part of the conveyor kit ([Overview](README.md)). Plan 1.0.14, 9.12.2026. Deepening: [Ch. 34](../docs/34-ki-lokal.md), [Ch. 44, Section 8](../docs/44-herstellerpflichten-konformitaet.md).

## 1. Executive Summary

PPCShop uses a **Locally operated** open language model for search, quotation texts and help. The AI is **Optional**: If it fails, it will continue. Sie **does not charge prices**, **does not make any promises** and **does not act itself**: Prices, stocks and dates are from the business logic; every number in the AI text is checked against the data passed on after generating the data, otherwise the standard template applies. Access to shop data is made via the Model Context Protocol [T-25] with tools that only read or create designs. Customers always experience when talking to an AI (Art. 50 [EU-KI]).

## 2. Problem

Small retailers want to use AI without giving customer data to third parties, without risking invented prices and without violating obligations under the AI regulation.

## 3. State of the art

Local models and runtimes are available (e.g. B. ollama, MIT license); vector search in PostgreSQL with pgvector; MCP as open standard for tools [T-25]. **According to our research of 9.12.2026** we do not know any open source shop software, which AI texts systematically on **Uncovered figures** and allows AI results only as structured drafts audited by business logic.

## 4. Solution

1. AI-VM in your own data center, only internally accessible; service `ppc-ki` as the only place with model access.
2. **Number verification** every AI text against the data passed.
3. **Structured results** (Article IDs, quantities) instead of free texts for everything that leads to orders or offers; ppc-core checks.
4. **Foreign texts are data** (Protection against prompt injection), no writing tools, no secrets.
5. **Test kit** before each model change; old model remains as a relapse.
6. Obligations under [EU-KI]: marking, AI competence, processes H-11 to H-14.

## 5. What's new about it

1. **Number verification** as a fixed barrier for AI texts in trade.
2. AI exclusively as **Design Tool** with relapse on templates.
3. connection of AI operations and **AI Regulation procedures** in the same system.

## 6. Benefits

Confidential AI in retail trade, data-saving and compliant; template for other SMEs.

## 7. Level of maturity and work packages

TRL today **3**Objective **6** [T-30]. Week 18 (local AI) and 19 (offer configurator) of the plan.

## 8. Risks and limits

Without GPU, AI is slow (Ch. 34); model quality varies in German; the numerical check prevents false numbers, not clumsy formulations.

## 9. Openness

Apache 2.0; CC0 test kit and templates.

## 10. References

Chapter [34](../docs/34-ki-lokal.md), [04](../docs/04-dienste-api-mcp.md), [44](../docs/44-herstellerpflichten-konformitaet.md). Sources: [EU-CI], [T-25].
