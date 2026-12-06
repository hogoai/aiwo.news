---
title: "MiniMax launches M4, a 2.74-trillion-parameter model built to run on Chinese chips"
description: "The Shanghai lab's new flagship has 66 billion active parameters, a one-million-token context and API prices of $0.80 / $3.10. Open weights are promised after safety reviews."
date: 2026-12-04T10:00:00+01:00
category: models
region: china
tags: [MiniMax, MiniMax M4, open weights, Huawei Ascend, mixture of experts, AI chips]
sources:
  - https://minimax.io/blog/m4
  - https://technode.com/2026/12/04/minimax-launches-m4-flagship-model-with-million-token-context-and-domestic-chip-support/
  - https://venturebeat.com/ai/minimax-m4-is-here-a-new-frontier-model-optimized-for-non-nvidia-chips-with-open-weights-to-come
  - https://betanews.com/article/minimax-m4-model-api-launch/
  - https://neurohive.io/?p=28201
  - https://www.marktechpost.com/2026/12/03/minimax-m4-open-weight-2-74t-moe-model/
  - https://letsdatascience.com/news/minimax-launches-m4-open-weight-model-aimed-at-chinese-chips-561d7495
  - https://www.recodechinaai.com/p/deepseek-draws-safety-red-lines-minimaxs
tools: [minimax-agent]
logoDomain: minimax.io
image: /images/news/minimax-m4-mixture-of-experts-illustration.jpg
imageAlt: "Illustration: a large oval cloud of grey dots with a handful of yellow dots connected to a bright centre, representing a few active experts in a large model"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "MiniMax released M4 on 3 December, a natively multimodal mixture-of-experts model with 2.74 trillion parameters, 66 billion active per token and a one-million-token context."
  - "The model is designed to reduce reliance on high-bandwidth memory and to run on Huawei's Ascend 950DT and T-Head's Zhenwu M890 chips."
  - "API prices are $0.80 per million input tokens and $3.10 per million output tokens; M Plan subscriptions run from $220 to $2,000 a year."
  - "MiniMax says open weights will follow internal and third-party safety evaluations, which it hopes to finish within weeks."
facts:
  - label: "Company"
    value: "MiniMax, Shanghai (HKEX-listed)"
  - label: "Released"
    value: "3 December 2026"
  - label: "Parameters"
    value: "2.74 trillion total, 66 billion active"
  - label: "Context window"
    value: "1 million tokens"
  - label: "API price"
    value: "$0.80 / $3.10 per million tokens"
  - label: "Weights"
    value: "Promised after safety reviews"
sponsored: false
---

MiniMax, the Shanghai-based AI company listed in Hong Kong since January, has released its largest model yet. MiniMax M4, announced on 3 December, is a natively multimodal model with 2.74 trillion parameters, of which 66 billion are active for each token, and a context window of one million tokens. The company calls it "the most intelligent model we have ever trained".

The launch is notable less for its size than for its design goal. MiniMax's blog post is titled "The Intelligence Frontier Under Compute Constraints", and the model was built to run efficiently on Chinese chips rather than Nvidia's.

## What was announced

- **Architecture:** a mixture-of-experts (MoE) model with 2.74 trillion total parameters and 66 billion active per token, a big step up from MiniMax M3, which has 428 billion total and 23 billion active. All 68 attention layers use a new sparse attention mechanism called MSA2.
- **Multimodal from the start:** images and video are encoded by MiniMax's own vision encoder, and the model learned from all modalities together during pre-training.
- **Training:** MiniMax says it spent the equivalent of 20% of its pre-training compute on reinforcement learning.
- **Hardware:** the architecture is designed to reduce reliance on high-bandwidth memory. MiniMax highlights serving on Huawei's Ascend 950DT and Alibaba T-Head's Zhenwu M890 chips; routed experts run in FP4 and the KV cache can be stored on SSD.
- **Access:** available now through the MiniMax API, the MiniMax Code agent workspace and M Plan subscriptions, from $220 a year for the Go plan to $2,000 a year for Scale. API keys work with Claude Code and Codex.
- **Price:** $0.80 per million input tokens and $3.10 per million output tokens.
- **Weights:** to be released after internal and outside safety reviews. "We hope to complete this within the next few weeks," MiniMax said.

## Benchmarks and claims

According to its 78-page technical report, M4 beats other open-weight models on 27 of 30 benchmarks, with particular strength in finance, analog circuit design and desktop computer use. In one showcase, M4 read a 116-file, 7,877-page data room and built a leveraged-buyout model with 3,846 formulas in under two hours, without formula errors.

All scores are self-reported. M4's weakest result is on Terminal-Bench 4.1, at 56.6, behind Moonshot's open-weight Kimi K3.1 Pro at 68.2. Because the weights are not yet public, outside researchers cannot verify the numbers independently.

MiniMax also makes a throughput claim: running on Ascend 950DT supernodes, it says M4 matches the speed of DeepSeek-V4-Pro on Nvidia GB300 systems.

## Why it matters

Chinese labs face strict US limits on buying the most advanced Nvidia chips. Building a frontier-scale model that serves well on Huawei and Alibaba hardware is a direct answer to that constraint. If MiniMax's throughput claims hold up, M4 shows that a 2.7-trillion-parameter model can be practical on domestic Chinese infrastructure, which matters for the whole industry's ability to scale.

The model also intensifies price competition. At $0.80 / $3.10, M4 costs a fraction of leading US frontier models. Bundled subscriptions that plug into popular coding agents such as Claude Code and Codex target developers who already use Western tools.

The promise of open weights comes in a week when DeepSeek published, then withdrew, [a policy](/news/deepseek-risk-policy-open-weight-limits/) setting conditions for keeping its most capable models closed. MiniMax's decision to run safety reviews before release follows the same trend of Chinese labs adding formal checks to open releases.

## What to watch

- **Weights release:** whether MiniMax publishes M4's weights within weeks, and under which licence.
- **Independent tests:** results from groups such as Artificial Analysis once outsiders can run the model.
- **Hardware claims:** real-world performance on Ascend and Zhenwu chips.
- **Rivals:** responses from Moonshot, DeepSeek and Alibaba.
