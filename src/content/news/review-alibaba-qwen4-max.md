---
title: "Qwen4-Max review: cheaper frontier performance, but no longer open"
description: "Alibaba's new flagship delivers strong agent and coding results at a low price. The trade-off: it only runs on Alibaba's cloud."
date: 2026-12-03
updated: 2026-12-04
kind: review
category: models
region: china
tags: [Alibaba, Qwen, pricing]
sources:
  - https://letsdatascience.com/blog/alibaba-gave-away-2-4-trillion-model-qwen4-max-is-closed
  - https://www.siliconreport.com/qwen4-max-scores-43-on-artificial-analysis-intelligence-index
  - https://technode.com/2026/11/16/alibaba-launches-qwen4-max-with-lower-api-prices-and-a-million-token-context-window/
  - https://aitoolsreview.co.uk/tool/qwen4-max
reviewOf: qwen
tools: [qwen]
logoDomain: qwen.ai
verdict: "Excellent value for agent and coding workloads through the API, with near-frontier results at a fraction of US prices. Not an option if you need to self-host the model."
pros:
  - "Very low API prices for a frontier-class model"
  - "Strong on long-running agents and agentic coding"
  - "One-million-token context and native vision"
  - "Available in several regions, including Frankfurt"
cons:
  - "Closed weights, unlike its predecessor"
  - "Runs only on Alibaba Cloud and partner APIs"
  - "Overall independent scores trail the best US models"
facts:
  - label: "Made by"
    value: "Alibaba (Qwen team)"
  - label: "Released"
    value: "16 November 2026"
  - label: "Type"
    value: "API-only language model"
  - label: "Price"
    value: "$1.50 / $4.50 per 1M tokens"
  - label: "Best for"
    value: "Budget agent and coding workloads"
  - label: "Review basis"
    value: "Documentation, pricing, independent benchmarks"
sponsored: false
image: /images/news/review-alibaba-qwen4-max-cover.svg
imageAlt: "Original editorial illustration of Qwen4-Max — Language model"
imageCredit: "Original vector illustration: aiwo.news"
---

> **How we reviewed:** this review is based on Alibaba's documentation and pricing and on independent benchmark results. aiwo.news has not yet run its own long-term test.

## What it is

Qwen4-Max, released on 16 November 2026, is the first model of Alibaba's Qwen4 generation and the company's new flagship. It is a mixture-of-experts model with a **2.4-trillion-parameter** backbone and about **71 billion active parameters** per token, with native vision for images and video and a **one-million-token context window**. It powers Alibaba's own work and coding products, including QwenWork, Qwen Studio and Qoder, and is available to developers through QwenCloud.

## What is new

Compared with Qwen3.8-Max, released in August, the headline changes are a new architecture, lower prices and a sharper focus on agents: models that carry out multi-step tasks with tools rather than just answering questions. Alibaba says the average cost of completing a task on its internal Work360 benchmark fell from $4.43 to $1.67.

The other change is less welcome for some users: unlike Qwen3.8-Max, **the weights are closed**. Alibaba says smaller open Qwen4 models will follow later.

## Performance

Alibaba's own launch chart is ambitious. It compares Qwen4-Max with Claude Opus 5.5, GPT-6.1 Sol, GPT-6 Astra and Kimi K3.1 across 16 benchmarks, and it places first on four, including the agentic coding test DeepSWE (75.7% versus 74.2% for Claude Opus 5.5 and 75.2% for GPT-6.1 Sol). On several reasoning and multimodal tests it trails the best US models.

Independent results support the agent and coding story but temper the overall picture. Vals AI measured coding results close to Alibaba's figures. Artificial Analysis gives Qwen4-Max about **43** on its Intelligence Index, above average for its class but behind the leaders. In practice, that means Qwen4-Max is competitive for coding agents and tool use, rather than the best model overall.

## Pricing

| Item | Price |
|---|---|
| Input tokens | $1.50 per million |
| Output tokens | $4.50 per million |
| Context | Up to 1M tokens |

These prices are several times lower than leading US flagships, which makes Qwen4-Max one of the most cost-effective frontier-class models for high-volume agent workloads, where token costs dominate.

## Who should use it

Qwen4-Max suits developers and companies building agents and coding tools on a budget who are comfortable using Alibaba Cloud, including its Frankfurt region for European data. It is less suitable for organisations with policies against Chinese cloud providers, and for anyone who wants to run the model on their own hardware.

## Alternatives

- **DeepSeek V4 Pro** offers similarly low prices and open weights, at the cost of slightly lower scores on some agent tests.
- **Kimi K3.1 Pro** from Moonshot is a strong open-weight option for long-context coding.
- **Claude** and **ChatGPT** models lead on overall quality but cost several times more per token.

## Bottom line

Qwen4-Max is one of the best deals in frontier AI today. If you can work through an API and Alibaba Cloud is acceptable, it delivers near-frontier agent performance at a low price. If open weights were the reason you chose Qwen, look to DeepSeek or Kimi, or wait for Alibaba's smaller open Qwen4 models.
