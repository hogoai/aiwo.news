---
title: "OpenAI releases GPT-6 Sol and Luna for developers and halves API prices"
description: "The mid-tier Sol now costs $2 / $10 per million tokens and the low-cost Luna $0.10 / $0.50. OpenAI says the prices are permanent and adds cheaper caching for agents."
date: 2026-09-22
category: models
region: us
tags: [OpenAI, GPT-6, GPT-6 Sol, GPT-6 Luna, API pricing, Codex]
sources:
  - https://thenextweb.com/news/openai-gpt-6-sol-luna-api-price-cut
  - https://thenewstack.io/openai-gpt-6-sol-luna-release/
  - https://www.unite.ai/openai-introduces-gpt-6-sol-and-luna-with-50-lower-api-prices
  - https://www.vktr.com/ai-platforms/openai-launches-gpt6-sol-and-luna-cuts-api-prices-in-half/
  - https://mixed-news.com/en/openai-halves-gpt-6-api-prices-sol-luna-opus-5-cost/
  - https://techwireasia.com/2026/09/openai-gpt-6-sol-luna-prices/
  - https://thenewstack.io/openai-prompt-caching-costs/
tools: [chatgpt, openai-codex]
logoDomain: openai.com
keyPoints:
  - "OpenAI released GPT-6 Sol and GPT-6 Luna on 22 September, three weeks after the flagship GPT-6 Astra."
  - "Sol costs $2 input and $10 output per million tokens, Luna $0.10 and $0.50, half the promotional prices of the GPT-5.6 versions."
  - "OpenAI says these are default, permanent prices; cached input reads get a 90% discount, and Batch and Flex run at half price."
  - "Both models are in ChatGPT Work and Codex for paid plans; Free and Go users get Luna in the desktop app, but neither is in the Chat tab yet."
facts:
  - label: "Company"
    value: "OpenAI, San Francisco"
  - label: "Released"
    value: "22 September 2026"
  - label: "GPT-6 Sol price"
    value: "$2 / $10 per million tokens (was $4 / $20)"
  - label: "GPT-6 Luna price"
    value: "$0.10 / $0.50 (was $0.20 / $1.20)"
  - label: "API model IDs"
    value: "gpt-6-sol, gpt-6-luna"
  - label: "Knowledge cutoff"
    value: "Sol: 20 April 2026; Luna: 18 May 2026"
sponsored: false
---

OpenAI has filled out its GPT-6 family with two cheaper models and a sharp price cut. GPT-6 Sol, a mid-tier model for complex coding and agent work, and GPT-6 Luna, a low-cost model for high-volume tasks, went live on 22 September, three weeks after the flagship GPT-6 Astra.

The headline is price. Both models cost half as much per token as the promotional rates of their GPT-5.6 predecessors. "They are also half the price per token, and even less per task," Sam Altman wrote on X. The announcement came about 90 minutes after Anthropic released Claude Opus 5.5 with lower prices of its own.

## What was announced

- **GPT-6 Sol:** $2 per million input tokens and $10 per million output tokens, down from $4 and $20 for GPT-5.6 Sol. OpenAI describes it as built for complex coding and agentic workflows.
- **GPT-6 Luna:** $0.10 and $0.50, down from $0.20 and $1.20. OpenAI calls it its most efficient model for focused, high-volume tasks.
- **Permanent pricing:** GPT-5.6 prices were promotional; an OpenAI spokesperson told The New Stack that the GPT-6 prices are the default.
- **Caching:** new prompt-caching controls give agents a 90% discount on cached input reads, and caches no longer break when an agent changes reasoning effort or tools. A Prompt Caching Dashboard shows how much context is reused.
- **Other modes:** Batch and Flex processing cost 50% of standard rates; a faster priority mode costs twice the normal rate.
- **Availability:** in the API as gpt-6-sol and gpt-6-luna, supporting text and image input through the Responses and Chat Completions APIs. In ChatGPT Work and Codex for Plus, Pro, Business, Enterprise and Edu users. Free and Go users get Luna in the desktop app. Neither model is yet in the regular Chat tab.

There is no GPT-6 version of Terra, the middle tier of the GPT-5.6 family. In GPT-6, Sol sits below Astra and Luna at the bottom.

## Benchmarks and claims

OpenAI says Sol makes fewer factual mistakes and codes more reliably than GPT-5.6 Sol. On its FrontierCode benchmark, the company says Sol matched Anthropic's Claude Fable 5.1 at its highest effort setting at lower cost, and Mixed News reports OpenAI's claim that Sol beats Claude Opus 5 at 9% of the cost on one comparison. All of these numbers come from OpenAI's own runs.

OpenAI also shared a figure that explains why it cares about price: valued at API rates, daily token use inside the company now exceeds $600 for the median researcher and $7,000 at the 90th percentile.

## Why it matters

The price war among US labs has moved to the middle of the market. Agents that write code or run long tasks can burn millions of tokens a day, so a halving of prices changes what businesses can afford to automate. Cheaper caching may matter even more than headline token prices, because agents repeatedly re-read the same long context.

The timing, on the same afternoon as Anthropic's Opus 5.5, shows how closely the two companies track each other. The New Stack noted that nobody had yet run the two new models head-to-head, so buyers will have to test for themselves which offers better value.

For Chinese and European competitors, the cut narrows one of their main advantages. Alibaba's Qwen3.8-Max costs $2 / $6 and many Chinese open-weight models are cheaper still, but a top US mid-tier model at $2 / $10 makes the price gap much smaller than a year ago.

## What to watch

- **ChatGPT rollout:** when Sol and Luna replace older models in the Chat tab for all users.
- **Independent tests:** comparisons of GPT-6 Sol and Claude Opus 5.5 on real coding work.
- **Astra pricing:** whether OpenAI cuts the flagship's price too.
- **Rivals:** responses from Google, xAI and Chinese labs.
