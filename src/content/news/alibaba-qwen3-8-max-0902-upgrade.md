---
title: "Alibaba upgrades Qwen3.8-Max a month after launch, keeping prices at $2 / $6"
description: "The Qwen3.8-Max-0902 snapshot improves coding, agent work and document reading. Alibaba says it beats Claude Fable 5 on a jobs benchmark; the default endpoint switches on 5 September."
date: 2026-09-02
category: models
region: china
tags: [Alibaba, Qwen, Qwen3.8-Max, API pricing, AI agents]
sources:
  - https://pc.watch.impress.co.jp/docs/news/2137920.html
  - https://www.datacamp.com/blog/qwen3-8-max
  - https://www.alibabacloud.com/en/notice/model_studio_update_notice_for_qwen38max_models_863
  - https://www.vals.ai/models/alibaba_qwen3.8-max-0902
  - https://epoch.ai/models/qwen3-8-max-0902
  - https://www.alibabacloud.com/press-room/alibaba-unveils-qwen3-8-max
tools: [qwen]
logoDomain: qwen.ai
keyPoints:
  - "Alibaba's Qwen team released Qwen3.8-Max-0902 on 2 September, a post-training upgrade of the flagship it launched on 3 August."
  - "The architecture is unchanged: 2.4 trillion parameters, about 95 billion active, and a one-million-token context."
  - "Alibaba reports 64.0 on JobBench, against 57.4 for Anthropic's Claude Fable 5; API prices stay at $2 input and $6 output per million tokens."
  - "On Alibaba Cloud Model Studio the standard qwen3.8-max endpoint moves to the new snapshot on 5 September."
facts:
  - label: "Developer"
    value: "Alibaba Qwen team, Hangzhou"
  - label: "Released"
    value: "2 September 2026"
  - label: "Parameters"
    value: "2.4 trillion (≈95B active)"
  - label: "Context window"
    value: "1 million tokens"
  - label: "API price"
    value: "$2 / $6 per million tokens"
  - label: "Default switch"
    value: "5 September 2026 (Model Studio)"
sponsored: false
---

Alibaba has released an improved version of its largest model only a month after the original launch. Qwen3.8-Max-0902, named after its 2 September snapshot date, is a post-training update to Qwen3.8-Max, which Alibaba introduced on 3 August as its most capable model to date.

The Qwen team announced the update on X with a short pitch: 2.4 trillion parameters, a one-million-token context and a focus on "real world complexity". The new version targets coding, agent tasks and reading charts and documents, and it costs the same as before.

## What was announced

- **Same model, better training:** the architecture is unchanged. Qwen3.8-Max is a mixture-of-experts model with 2.4 trillion parameters, of which about 95 billion are active for each token.
- **Multimodal:** it accepts text, images and video. The update strengthens chart reading and document parsing.
- **Benchmarks (Alibaba's figures):** 64.0 on JobBench, which tests whether a model can carry out realistic job tasks, compared with 57.4 for Anthropic's Claude Fable 5.
- **Prices unchanged:** $2 per million input tokens and $6 per million output tokens through the API, with cached input reads at $0.17 per million.
- **Rollout:** developers can call qwen3.8-max-0902 directly. From 5 September, the standard qwen3.8-max endpoint on Alibaba Cloud Model Studio automatically points to the new snapshot, with no change in billing.

Independent testers have started to post results. Vals AI ranks the new snapshot 10th of 26 models on its composite Vals Index, with 59.05%, and first on its Tax Agent benchmark.

## Open and closed versions

The August launch was notable because Alibaba promised, for the first time, to publish the weights of a Max-class model. It followed through on 13 August with an open release of the 2.4-trillion-parameter model. The 0902 snapshot, however, is listed by the research group Epoch AI as a closed-weights model, available only through Alibaba's API and products such as its QwenWork agent platform. Alibaba has not said whether the updated weights will also be published.

That pattern, an open base release followed by faster-moving hosted updates, is becoming common among Chinese labs. It lets companies win goodwill and adoption with open weights while keeping their newest improvements as a reason to pay for the API.

## Why it matters

Price remains Alibaba's strongest argument. At $2 / $6, Qwen3.8-Max costs a fraction of leading US models: Anthropic's Fable 5 lists at $10 / $50 and Claude Opus 5 at $5 / $25 per million tokens. If the model's agent and coding performance holds up in independent tests, many companies will see it as a serious option for high-volume work.

The speed of the update also says something about the competitive pressure in China. Moonshot's Kimi K3 in July, Z.ai's GLM-5.3 family in August and DeepSeek's steady stream of updates mean no flagship stays on top for long. Shipping a better snapshot within four weeks, without raising prices, is Alibaba's way of keeping developers from switching.

For international users, the update matters because Qwen models are among the most widely used open-weight families worldwide. Better hosted versions help Alibaba Cloud sell into markets outside China, including Europe.

## What to watch

- **Independent results:** further evaluations from groups such as Artificial Analysis and LMArena.
- **Weights:** whether Alibaba publishes the 0902 improvements as open weights.
- **Next generation:** any signals about a Qwen 4 family.
- **Price competition:** whether DeepSeek and Moonshot respond with cuts of their own.
