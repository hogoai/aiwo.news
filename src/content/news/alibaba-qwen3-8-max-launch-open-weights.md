---
title: "Alibaba launches Qwen3.8-Max, a 2.4-trillion-parameter model it will release as open weights"
description: "Alibaba's largest model yet ranks fourth in Arena's frontend coding leaderboard and costs $2 / $6 per million tokens. For the first time, a Max-class Qwen model will get open weights."
date: 2026-08-03
category: models
region: china
tags: [Alibaba, Qwen, Qwen3.8-Max, open weights, Chinese AI, LLM]
sources:
  - https://www.alibabacloud.com/press-room/alibaba-unveils-qwen3-8-max
  - https://www.alibabacloud.com/blog/alibaba-unveils-qwen3-8-max-its-largest-and-most-capable-flagship-model-to-date_603420
  - https://aibusiness.com/generative-ai/alibaba-unveils-most-powerful-ai-model-yet
  - https://news.cgtn.com/news/2026-08-03/Alibaba-unveils-Qwen3-8-Max-its-most-capable-AI-model-to-date-1Pj3AAwmjPa/share_amp.html
  - https://www.omanobserver.om/ampArticle/1193886
  - https://udn.com/news/story/7333/9667541
  - https://global.hk01.com/%E5%8D%B3%E6%97%B6%E4%B8%AD%E5%9B%BD/60376820/%E9%98%BF%E9%87%8C%E5%8F%91%E5%B8%83%E6%9C%80%E6%96%B0ai%E6%A8%A1%E5%9E%8Bqwen3-8-max-%E6%80%BB%E5%8F%82%E6%95%B0%E9%87%8F2-4%E5%85%86-%E5%A4%84%E5%85%A8%E7%90%83%E9%A1%B6%E5%B0%96%E6%B0%B4%E5%B9%B3
  - https://www.inside.com.tw/article/42000-alibaba-qwen3-8-max-open-weights-pricing
  - https://news.bloomberglaw.com/artificial-intelligence/chinas-ai-blitz-creates-death-zone-for-rival-us-model-makers
  - https://business-standard.com/world-news/china-s-ai-advance-creates-death-zone-for-rival-us-model-makers-126080400340_1.html
tools: [qwen, kimi, claude]
logoDomain: qwen.ai
image: /images/news/qwen3-8-max-open-weights-illustration.jpg
imageAlt: "Illustration: a grid of model blocks with a few lit up, next to an open padlock"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Alibaba unveiled Qwen3.8-Max on 3 August, its largest model so far with 2.4 trillion parameters and a context window of up to 1 million tokens."
  - "It ranked fourth on Arena's Frontend Code leaderboard, fifth in Text Arena and second in Vision Arena, behind Anthropic models."
  - "API prices are $2 per million input tokens and $6 per million output tokens, about 40% and 24% of Claude Opus 5's international prices."
  - "Alibaba plans to release the model's weights the following week, the first time a Max-class Qwen model is open, alongside a smaller Qwen3.8-27B."
facts:
  - label: "Launch"
    value: "3 August 2026"
  - label: "Parameters"
    value: "2.4 trillion total, about 95 billion active (MoE)"
  - label: "Context window"
    value: "Up to 1 million tokens"
  - label: "API price (international)"
    value: "$2 input / $6 output per million tokens"
  - label: "Arena rankings at launch"
    value: "#4 Frontend Code, #5 Text, #2 Vision"
  - label: "Licence"
    value: "Open weights announced for the following week"
sponsored: false
---

Alibaba has unveiled **Qwen3.8-Max**, which it calls the largest and most capable model in its Qwen family. Announced on 3 August, the model has 2.4 trillion parameters and supports a context window of up to 1 million tokens. Alibaba's shares rose as much as 7% in Hong Kong trading on the news.

The launch comes about a month after Moonshot AI released Kimi K3, a 2.8-trillion-parameter open-weight model, and adds to a wave of Chinese releases that analysts say is narrowing the gap with US labs on price and performance.

## What was announced

- **Architecture:** Qwen3.8-Max builds on the Qwen 3.5 generation and uses a sparse mixture-of-experts design with hybrid attention. According to Alibaba's announcement on WeChat, about 95 billion of its parameters are active for each token.
- **Focus:** Alibaba highlights autonomous coding and long-running tasks. In one demonstration the model built a software project from scratch over about 16 days without human help, leaving 265 commits and 127 merged pull requests. Alibaba also names legal document review, financial research and 3D architectural modelling as use cases.
- **Benchmarks:** on the crowdsourced platform Arena, Qwen3.8-Max ranked fourth in the Frontend Code leaderboard with a score of 1,668, fifth in Text Arena and second in Vision Arena. Reuters reported it was the highest-ranked Chinese model in text, but still behind Anthropic's Claude Fable 5 and several Opus variants. Alibaba's own benchmark comparisons have not been independently verified.
- **Pricing:** API access through Alibaba Cloud Model Studio costs $2 per million input tokens and $6 per million output tokens internationally, with cache hits at $0.25. In mainland China the prices are 12 and 36 yuan. Alibaba says this is about 40% of Claude Opus 5's input price and 24% of its output price.
- **Open weights:** Alibaba said it would publish the model's weights the following week, together with a smaller Qwen3.8-27B. Until now its Max-class flagships, including Qwen3.7-Max in May, were available only through the API.

Qwen3.8-Max also powers **QwenWork**, a workplace AI agent platform that Alibaba launched the same day. Alibaba says the model performs consistently across different agent harnesses, including its own QwenWork as well as Claude Code and Codex.

## A crowded month for Chinese models

The release lands in an unusually busy period. Moonshot's Kimi K3, released in July, held the title of China's largest model with 2.8 trillion parameters, and DeepSeek had just shipped V4-Flash, which a research firm said was more than 100 times cheaper than Anthropic's Claude on some measures. Bloomberg described the wave of launches from Alibaba, Moonshot, ByteDance, DeepSeek and Z.ai as a "death zone" for model makers without frontier technology or aggressive pricing.

## Why it matters

Qwen3.8-Max confirms two trends in Chinese AI. First, Chinese labs are releasing trillion-parameter models at a fast pace and almost always as open weights, unlike OpenAI, Anthropic and Google. Second, they compete hard on price: frontier-level coding and agent abilities at a fraction of US prices make them attractive for companies whose workflows do not need the very best model.

Opening the weights of a Max-class model is a notable shift for Alibaba. It lets companies run the model on their own infrastructure, which matters for data protection and cost, and strengthens the Qwen ecosystem, already one of the most widely used open model families among developers.

## What to watch

Independent evaluations in the coming days will show how close Qwen3.8-Max really is to the US frontier. The release of the weights, and the hardware needed to run a 2.4-trillion-parameter model, will determine how many companies can actually deploy it themselves.
