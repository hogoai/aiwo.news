---
title: "China Telecom open-sources a 285B-parameter model trained only on Huawei chips"
description: "Xing4.1-Preview was trained on a cluster of 8,192 Huawei Ascend 910C processors with no Nvidia hardware, one of the largest open models built entirely on China's domestic AI stack."
date: 2026-11-29
updated: 2026-12-04
category: models
region: china
tags: [China Telecom, Huawei, Ascend, open source, chips]
sources:
  - https://scmp.com/tech/tech-war/article/3376194/china-telecom-trains-ai-model-huawei-chips-us-tightens-export-curbs
  - https://www.huaweicentral.com/china-trains-another-ai-model-on-8192-huawei-chips/amp/
  - https://tech.ifeng.com/c/8yQcadH6kIQ
  - https://letsdatascience.com/news/xingchen-agi-lab-details-xing-4-llm-series-trained-on-ascend-4dac8ac9
  - https://www.mindstudio.ai/blog/xing4-1-preview-ascend-chip-model
logoDomain: chinatelecom-h.com
keyPoints:
  - "Xing4.1-Preview is a 285B-parameter mixture-of-experts model with about 17B active parameters and a 1M-token context."
  - "It was pre-trained on 8,192 Huawei Ascend 910C chips with the MindSpore framework, without Nvidia GPUs or CUDA."
  - "Weights are released under Apache 2.0, converted to PyTorch format for vLLM and SGLang."
  - "A 32-page technical report documents how the model was co-designed around the Ascend hardware."
facts:
  - label: "Developer"
    value: "China Telecom AI (Xingchen AGI Lab)"
  - label: "Released"
    value: "Late November 2026"
  - label: "Parameters"
    value: "285B total / ~17B active"
  - label: "Training hardware"
    value: "8,192 Huawei Ascend 910C"
  - label: "Framework"
    value: "MindSpore HyperParallel"
  - label: "Licence"
    value: "Apache 2.0"
sponsored: false
---

State-owned carrier China Telecom has released open weights for **Xing4.1-Preview**, a large language model that it says was pre-trained entirely on Huawei hardware. With 285 billion parameters, it is among the largest openly available models ever trained without Nvidia chips, and its developers have published an unusually detailed account of how they did it.

Xing4.1-Preview is the latest model in China Telecom's Xing series, formerly known as TeleChat. It follows Xing4.0-29B-A4B, a smaller model released in September that was also trained on Ascend chips.

## The model

- **Size:** a sparse mixture-of-experts (MoE) model with 285 billion total parameters, of which about 17 billion are active per token.
- **Context:** a native context window of one million tokens.
- **Architecture:** it combines multi-head latent attention with DeepSeek's sparse attention technique, both popularised by DeepSeek's V3.2 model, to keep long-context inference efficient.
- **Licence:** Apache 2.0. The native weights are in MindSpore format; China Telecom publishes converted PyTorch weights that work with Transformers, vLLM and SGLang, so users do not need Huawei software to run it.
- **Focus:** coding and long-running agent tasks. A custom vocabulary reduces the number of tokens needed for agent workflows by 16% and for code by 23%, according to the developers.

## The hardware story

According to the technical report from China Telecom's Xingchen AGI lab, the model was trained on a cluster of **8,192 Huawei Ascend 910C** processors using Huawei's MindSpore HyperParallel framework, without Nvidia GPUs, CUDA kernels or a PyTorch training loop.

The 32-page report is candid about the chip's limits. The Ascend 910C is strong at matrix calculations but comparatively weak at vector operations and memory bandwidth. Rather than porting an existing design, the team says it built the model around those characteristics: making the network wider and shallower so more of the work runs on the strong matrix units, reducing memory traffic for long contexts, and designing parallelism and communication strategies for the 8,192-chip cluster. Optimisations such as overlapping communication with computation and better CPU core allocation added a further 5% to 10% throughput at full scale.

The team also built **TeleGym**, an execution platform used for agent-focused post-training.

## How it performs

China Telecom's model card compares Xing4.1-Preview with DeepSeek-V4-Flash and GLM-5.3-Flash, two efficient open models from other Chinese labs. On the AutomationBench agent test, it reports 52.3 against 38.8 for DeepSeek-V4-Flash and 48.8 for GLM-5.3-Flash, and it shows strong results on hard coding benchmarks. These scores are self-reported or compiled by Chinese tech media; broad independent testing has not yet been published.

## Why it matters

For years, many in the industry assumed Huawei's chips were good enough to run AI models but not proven for training large ones. A documented 8,192-chip training run for a model of this size challenges that view, and the open technical report gives other Chinese developers something close to a blueprint.

The timing matters too. The release comes as the US keeps tightening export controls on advanced AI chips, giving Chinese companies strong incentives to build a self-sufficient hardware and software stack. DeepSeek, Zhipu and others are already optimising for Huawei hardware, and China Telecom, as a state-owned company, has been an early buyer of large Ascend clusters.

There are caveats. The Ascend 910C is now a previous-generation chip, training efficiency compared with Nvidia hardware is not disclosed, and a "preview" label suggests further changes before a final release.

## What to watch

The next steps are independent benchmark results, a final version of Xing4.1, and whether other large Chinese labs publish similarly detailed accounts of training on domestic chips. Each such release weakens the argument that frontier-scale training requires Nvidia hardware.
