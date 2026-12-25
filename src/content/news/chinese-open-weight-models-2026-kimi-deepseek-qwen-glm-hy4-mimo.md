---
title: "China's open-weight models in 2026: Kimi, DeepSeek, Qwen, GLM, Hy4 and MiMo"
description: "Why Chinese labs dominate open AI, and what each of the main families offers: Moonshot's Kimi K3.1 Pro, DeepSeek V4.1 Flash, Alibaba's Qwen, Z.ai's GLM-5, Tencent's Hy4, Xiaomi's MiMo, Ant's Ling and MiniMax. Part 3 of our open-models series."
date: 2026-12-25T20:20:00+01:00
kind: technology
category: models
region: china
tags: [Kimi, Moonshot AI, DeepSeek, Qwen, Alibaba, GLM, Z.ai, Tencent Hy4, Xiaomi MiMo, Ling, MiniMax, open weights, open models series]
sources:
  - https://hitl.systems/articles/open-weight-llm-gap-december-2026/
  - https://www.artificialintelligence-news.com/news/alibaba-qwen-open-source-ai-revenue-sharing/
  - https://rits.shanghai.nyu.edu/ai/qwen3-8-2-4t-a95b-alibaba-open-weights-its-max-tier-flagship/
  - https://eu.36kr.com/en/p/3957512956198021
  - https://www.tmtpost.com/8107377.html
  - https://inferencex.semianalysis.com/model/glm-5-1
  - https://venturebeat.com/technology/z-ais-open-weights-glm-5-2-beats-gpt-5-5-on-multiple-long-horizon-coding-benchmarks-for-1-6th-the-cost
  - https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/
  - https://neurohive.io/en/news/hy4-tencent-open-weights-770b/
  - https://rits.shanghai.nyu.edu/ai/xiaomi-open-sources-mimo-v2-6-pro-and-flash-plus-its-rl-stack/
  - https://www.buildfastwithai.com/blogs/tencent-opens-a-770b-model-under-apache-2-0-ai-news-aug-31
  - https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026
tools: [kimi, deepseek, qwen, zai-glm, hunyuan, xiaomi-mimo]
logoDomain: aiwo.news
image: /images/news/chinese-open-weight-models-moe-illustration.jpg
imageAlt: "Illustration: a large hexagonal grid of small red cells representing experts, with only a few cells lit in gold to show the active parameters of a mixture-of-experts model"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Chinese models hold the top two places among open-weight models: Moonshot's Kimi K3.1 Pro and DeepSeek V4.1 Flash."
  - "Six companies release frontier-scale open models: Moonshot, DeepSeek, Alibaba, Z.ai, Tencent and Xiaomi, almost all as mixture-of-experts models with about one-million-token context."
  - "Licences split in two: DeepSeek, GLM and MiMo use the MIT licence, while Kimi K3 and Qwen3.8-Max require deals with large commercial hosts; smaller Qwen models stay Apache 2.0."
  - "Alibaba's Qwen is the most downloaded open model family in the world and the most common base for fine-tuned derivatives."
  - "Several labs train or optimise for Chinese chips such as Huawei's Ascend, reducing their dependence on Nvidia."
facts:
  - label: "Top model"
    value: "Kimi K3.1 Pro: 2.8T / 104B active"
  - label: "Best MIT model"
    value: "DeepSeek V4.1 Flash: 552B / 16B active"
  - label: "Most downloaded"
    value: "Alibaba Qwen family"
  - label: "Share of HF downloads"
    value: "41% Chinese models (year to Feb 2026)"
  - label: "Typical context"
    value: "~1 million tokens"
  - label: "Series"
    value: "Part 3 of 5"
sponsored: false
---

If one country defines open-weight AI in 2026, it is China. Chinese models took the largest share of downloads on Hugging Face in the year to February 2026, and they hold the top places on independent rankings of open models (see [part 2](/news/open-weight-ai-models-2026-global-guide/)). This third part of our series introduces the main families and what sets them apart.

## Why Chinese labs publish their weights

Several forces push Chinese labs toward openness. Open releases spread a model quickly, especially in markets where US APIs are expensive or unavailable, and they turn developers into an ecosystem that builds on one family. They also help labs win enterprise and government customers who want to run models on their own servers. And because US export controls limit access to Nvidia's best chips, an open model that runs well on domestic hardware strengthens China's whole AI stack; we covered this in our [China AI chips guide](/news/china-ai-chips-2026-huawei-ascend-cambricon-hygon-kunlunxin/).

## The main families

| Family | Company | Latest open flagship | Size (total / active) | Licence |
|---|---|---|---|---|
| Kimi | Moonshot AI | Kimi K3.1 Pro (Nov 2026) | 2.8T / 104B | Kimi licence, $20m threshold for model-as-a-service |
| DeepSeek | DeepSeek | V4.1 Flash 1214 (Dec 2026) | 552B / 16B | MIT |
| Qwen | Alibaba | Qwen3.8-Max (Aug 2026), Qwen4-35B-A3B (Dec 2026) | 2.4T / 95B; 35B / 3B | Custom ($50m threshold); Apache 2.0 |
| GLM | Z.ai (Zhipu) | GLM-5.2 (Jul 2026), GLM-5.3 | 753B (5.2) | MIT |
| Hy | Tencent | Hy4 (weights Nov 2026) | 770B / 49B | Open weights |
| MiMo | Xiaomi | MiMo-V2.6-Pro (Sep 2026) | 1.02T / 42B | MIT |
| Ling | Ant Group (inclusionAI) | Ling 3.0-Flash and successors | 124B / 5.1B | MIT |

### Moonshot AI: Kimi

Beijing-based Moonshot makes the strongest open model of 2026. **Kimi K3**, released in July, was the largest open model at 2.8 trillion parameters, and [Kimi K3.1 Pro](/news/moonshot-kimi-k3-1-pro-open-weights/), whose weights went online on 4 November, leads the open-weight rankings with about 104 billion active parameters and a one-million-token context. Its weights alone are about 1.56 terabytes, so it needs data-centre hardware. Moonshot also changed the rules: its licence requires companies that sell Kimi as a service to sign a separate agreement above $20 million in annual revenue.

### DeepSeek

DeepSeek became famous in January 2025, when its R1 model matched Western systems at a fraction of the cost. In 2026 its **V4.1 Flash**, a 552-billion-parameter model with only 16 billion active parameters, replaced its larger V4-Pro and became the strongest open model with a plain MIT licence; a December update added parallel tool calls and better computer use ([our report](/news/deepseek-v4-1-flash-1214-agent-update/)). DeepSeek has also published a [risk policy](/news/deepseek-risk-policy-open-weight-limits/) setting conditions for open releases of its most capable models, and works with Huawei on [chip co-design](/news/deepseek-huawei-ascend-chip-codesign/).

### Alibaba: Qwen

Qwen is the world's most downloaded open model family and the most common starting point for fine-tuned models. Alibaba releases a full range of sizes: in August it opened the weights of its flagship **Qwen3.8-Max** (2.4 trillion parameters, 95 billion active) for the first time, under a custom licence with a $50 million threshold for large commercial users, while keeping the smaller **Qwen3.8-27B** under Apache 2.0. On 4 December it released [Qwen4-35B-A3B](/news/alibaba-qwen4-35b-a3b-open-weights/), the first open model of its fourth generation, under Apache 2.0, with text, image and video input.

### Z.ai (Zhipu): GLM

Z.ai, the Tsinghua spin-off listed in Hong Kong since January 2026, released **GLM-5** in February: a 744-billion-parameter model under the MIT licence that Z.ai said was trained entirely on Huawei Ascend chips. **GLM-5.2**, released in July with 753 billion parameters, focuses on long-horizon coding and agent work and briefly led the open rankings. Its GLM Coding Plan competes directly with Western coding subscriptions.

### Tencent: Hy4

Tencent's Hunyuan team, now branded **Hy**, released **Hy4 preview** on 28 August, a 770-billion-parameter mixture-of-experts model with 49 billion active parameters and a context of over one million tokens. The full Hy4 launched in November and its weights followed on 20 November. Independent testers rate it as one of the best open models for value, and it powers Tencent's WorkBuddy office assistant.

### Xiaomi: MiMo

Xiaomi's MiMo team, led by former DeepSeek researcher Fuli Luo, went further than most on openness. In September it livestreamed the reinforcement learning runs of **MiMo-V2.6** for five days, then released the weights of the 1.02-trillion-parameter Pro and a Flash model under MIT, together with its training stack and a distilled 9B model for consumer hardware.

### Others to watch

**Ant Group's inclusionAI** releases efficient Ling models under MIT. **MiniMax** released its 2.74-trillion-parameter [M4](/news/minimax-m4-2-74-trillion-model-chinese-chips/) on 3 December, designed to run on Huawei and T-Head chips, and has promised open weights after safety evaluations. **StepFun**, **Baidu** and **Meituan** (LongCat) also publish open models.

## What European users should consider

Chinese open models are attractive for European companies: they are strong, cheap to run and can be hosted entirely in Europe, so no data leaves the company. But buyers should check three things: the **licence** (thresholds for large hosts), **content behaviour** (some models follow Chinese content rules on political topics) and **compliance** with the EU AI Act, which treats very capable models as systemic risks regardless of origin.

Continue with part 4: [America's open models](/news/us-open-weight-models-2026-meta-muse-amazon-ergo-gemma-nemotron-gpt-oss/).
