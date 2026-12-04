---
title: "Alibaba launches Qwen4-Max, keeps its new flagship closed"
description: "The first model of Alibaba's Qwen4 generation targets agents and professional work at lower API prices. Unlike its predecessor, the weights are not being released."
date: 2026-11-16
updated: 2026-12-04
category: models
region: china
tags: [Alibaba, Qwen, open source, pricing]
sources:
  - https://alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max
  - https://technode.com/2026/11/16/alibaba-launches-qwen4-max-with-lower-api-prices-and-a-million-token-context-window/
  - https://thenewstack.io/qwen4-max-alibaba-open-weights/?p=22843746
  - https://www.siliconreport.com/qwen4-max-scores-43-on-artificial-analysis-intelligence-index
  - https://aitoolsreview.co.uk/tool/qwen4-max
tools: [qwen]
logoDomain: qwen.ai
keyPoints:
  - "Qwen4-Max became generally available on 16 November after a five-day preview."
  - "A 2.4-trillion-parameter mixture-of-experts model with about 71 billion active parameters, native vision and a 1M-token context."
  - "API prices start at $1.50 / $4.50 per million input / output tokens, below its predecessor."
  - "Unlike Qwen3.8-Max, the weights are closed; Alibaba promises smaller open Qwen4 models later."
facts:
  - label: "Developer"
    value: "Alibaba (Qwen team), Hangzhou"
  - label: "General availability"
    value: "16 November 2026"
  - label: "Architecture"
    value: "MoE, 2.4T total / ~71B active"
  - label: "Context window"
    value: "1 million tokens"
  - label: "API price"
    value: "$1.50 in / $4.50 out per 1M tokens"
  - label: "Weights"
    value: "Closed (API only)"
sponsored: false
---

Alibaba made **Qwen4-Max** generally available on 16 November through its QwenCloud platform, five days after a limited preview opened on 11 November. The company calls it the most capable model in the Qwen family so far and the first of a new Qwen4 generation. It is also a turning point: for the first time in recent Qwen history, the flagship's weights are not being released.

## The model

Qwen4-Max is built on a new architecture that Alibaba previewed with an experimental model in August.

- **Scale:** a mixture-of-experts (MoE) model with a 2.4-trillion-parameter backbone, of which about 71 billion parameters are active for each token. Reports also mention a large set of n-gram embedding parameters on top.
- **Multimodal:** native vision, so the model reads images and video as well as text.
- **Context:** a one-million-token window, with outputs of up to roughly 390,000 tokens.
- **Products:** it powers Alibaba's QwenWork, Qwen Studio and the Qoder coding tool, alongside API access.

Alibaba's focus is long-running agents and professional work. On its internal **Work360** benchmark, the company says the average cost of completing a task fell from $4.43 with Qwen3.8-Max to $1.67 with Qwen4-Max.

## Price

API pricing starts at **$1.50 per million input tokens** and **$4.50 per million output tokens**, lower than the model it replaces. Launch-week comparisons put leading US flagships at several times that level, which makes Qwen4-Max one of the cheapest frontier-class models on the market. It is available in several cloud regions, including Frankfurt for European customers.

## How it performs

Alibaba's launch chart compared Qwen4-Max with Qwen3.8-Max, Claude Opus 5.5, GPT-6.1 Sol, GPT-6 Astra and Kimi K3.1 across 16 benchmarks. In Alibaba's figures it ranks first on four, including the agentic coding test DeepSWE, where it reported 75.7% against 74.2% for Claude Opus 5.5 and 75.2% for GPT-6.1 Sol. On other tests, such as chart understanding and Humanity's Last Exam, it trails the best US models.

Independent results arrived quickly. Artificial Analysis gave Qwen4-Max a score of about 43 on its Intelligence Index, above the median for its class but well behind the top of the table. Vals AI measured coding results close to those Alibaba reported. The picture is of a model near the frontier on agentic coding and tool use, rather than a clear leader overall.

## A shift on openness

In August, Alibaba released open weights for Qwen3.8-Max, continuing a strategy that made Qwen one of the most downloaded model families in the world. Qwen4-Max, by contrast, is available only through Alibaba's cloud and partner APIs. Alibaba says smaller open-weight Qwen4 models will follow but has not given a date.

The decision mirrors a wider pattern. Chinese AI giants increasingly keep their very best models proprietary to drive cloud revenue, while continuing to release smaller open models that build developer loyalty and downloads. Alibaba's own Qwen3.6-Max preview earlier in 2026 was also API-only.

## Why it matters

For developers outside China, Qwen has been the go-to family for capable models they could host themselves. Qwen4-Max does not change that for smaller models, but companies that wanted to self-host Alibaba's best now need to use Alibaba Cloud instead.

For the market, the low price is the bigger story. A frontier-class model at $1.50 per million input tokens puts pressure on US providers, especially for high-volume agent workloads where token costs dominate. Combined with Alibaba's consumer push, in which the Qwen App now handles shopping and payments across Taobao, the launch strengthens Alibaba's position as China's most complete AI company, from models and cloud to consumer agents.

## What to watch

The key questions are when Alibaba's promised open Qwen4 models arrive, and how close they come to Qwen4-Max. Developers will also watch whether US providers respond on price, and whether independent tests continue to confirm Alibaba's agentic coding claims.
