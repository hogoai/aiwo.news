---
title: "Anthropic completes Claude 5.5 family with Haiku 5.5, cutting small-model costs by about 75%"
description: "The new Haiku is Anthropic's fastest model yet, adds effort controls and a one-million-token context window, and arrives with cheaper caching for Sonnet 5.5."
date: 2026-10-07
category: models
region: us
tags: [Anthropic, Claude, pricing, AI agents]
sources:
  - https://thenewstack.io/anthropic-claude-haiku-5-5/
  - https://www.unite.ai/?p=481520
  - https://aicatchup.com/news/claude-haiku-5-5
  - https://www.webpronews.com/anthropic-launches-claude-opus-5-5-with-major-gains-in-reasoning-coding-and-multimodal-performance/
tools: [claude]
logoDomain: anthropic.com
keyPoints:
  - "Haiku 5.5 completes Anthropic's Claude 5.5 family and is its fastest model to date."
  - "It costs about 75% less than Haiku 4.5: $0.10 / $0.50 per million tokens for prompts up to 100K tokens."
  - "First Haiku with selectable effort levels, plus a 1M-token context and 128K output tokens."
  - "Anthropic also halved Sonnet 5.5 cache-read prices and added API credits to Max and Team plans."
facts:
  - label: "Company"
    value: "Anthropic"
  - label: "Released"
    value: "7 October 2026"
  - label: "Price (≤100K tokens)"
    value: "$0.10 in / $0.50 out per 1M"
  - label: "Context"
    value: "1M tokens, 128K output"
  - label: "Family"
    value: "Opus 5.5, Sonnet 5.5, Haiku 5.5"
  - label: "Available on"
    value: "Claude Platform, AWS, Google Cloud, Azure"
sponsored: false
---

Anthropic released Claude Haiku 5.5 on 7 October, the smallest and cheapest model in its new Claude 5.5 generation. The launch came just over two weeks after Claude Opus 5.5 (22 September) and nine days after Claude Sonnet 5.5 (28 September), completing the company's fastest-ever refresh of its whole model line-up.

It is also the first new Haiku model in almost a year: the previous version, Haiku 4.5, dates from October 2025.

## Price is the headline

Anthropic says Haiku 5.5 costs about 75% less to run than Haiku 4.5 on average. The pricing has two tiers:

- **Prompts up to 100,000 tokens:** $0.10 per million input tokens and $0.50 per million output tokens.
- **Prompts above 100,000 tokens:** $0.50 and $2.50 respectively.

According to Anthropic, around 90% of requests to its previous Haiku model were below the 100,000-token threshold, so most workloads fall into the cheaper tier.

## What's new technically

- **Speed:** Anthropic calls Haiku 5.5 its fastest model to date.
- **Effort levels:** for the first time, a Haiku model lets developers choose how much reasoning effort it spends, from low to max, with medium as the default.
- **Long context:** a one-million-token context window and up to 128,000 output tokens.
- **Agent use:** alongside the launch, Anthropic added computer use and browser use support in beta to its Python and TypeScript SDKs. The company positions Haiku for high-volume agent work such as sub-agents, summarisation, classification and browser tasks.
- **Availability:** the model is available on the Claude Platform, Amazon Web Services, Google Cloud and Microsoft Azure.

Anthropic's system card says Haiku 5.5 does not cross the higher capability thresholds in its Responsible Scaling Policy that would trigger stricter safeguards.

## Cheaper Sonnet, more credits

Anthropic paired the launch with two pricing changes. It halved the cache-read price for Sonnet 5.5 to $0.10 per million tokens, which it says lowers the cost of most agentic tasks by roughly a fifth. It also began giving monthly API credits to subscribers on its Max and Team plans, bridging the gap between the Claude apps and the developer platform.

## The Claude 5.5 family at a glance

| Model | Released | Positioning |
|---|---|---|
| Opus 5.5 | 22 September 2026 | Flagship for complex work; Anthropic says it matches its top-tier Fable 5.1 on most tasks at about 40% lower cost than Opus 5 |
| Sonnet 5.5 | 28 September 2026 | Everyday workhorse, at least 30% faster than Sonnet 5 |
| Haiku 5.5 | 7 October 2026 | Fast, low-cost model for high-volume and agent workloads |

## Why it matters

The AI market has shifted from a race for the single smartest model to a race for the best price-performance across a whole range of tasks. Agents that call models hundreds of times to finish one job make token costs a decisive factor. A capable small model at a tenth of a dollar per million input tokens changes what is economical to automate.

It also increases pressure on low-cost competitors. Chinese labs such as DeepSeek and Alibaba's Qwen team have long competed on price; Anthropic's move narrows that gap from the US side.

## What to watch

- Independent benchmarks comparing Haiku 5.5 with Google's Flash models, OpenAI's small models and low-cost Chinese alternatives.
- Whether Anthropic's top model, Fable, gets a 5.5 version, which observers expect to go through a longer safety review.
