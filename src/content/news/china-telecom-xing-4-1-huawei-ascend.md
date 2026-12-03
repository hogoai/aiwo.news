---
title: "China Telecom open-sources a 285B-parameter model trained only on Huawei chips"
description: "Xing4.1-Preview was trained on a cluster of 8,192 Huawei Ascend 910C processors with no Nvidia hardware, one of the largest open models built entirely on China's domestic AI stack."
date: 2026-11-29
category: models
region: china
tags: [China Telecom, Huawei, Ascend, open source, chips]
sources:
  - https://scmp.com/tech/tech-war/article/3376194/china-telecom-trains-ai-model-huawei-chips-us-tightens-export-curbs
  - https://www.huaweicentral.com/china-trains-another-ai-model-on-8192-huawei-chips/amp/
logoDomain: chinatelecomglobal.com
sponsored: false
---

State-owned carrier China Telecom has released open weights for Xing4.1-Preview, a large language model that it says was pre-trained entirely on Huawei hardware.

## The model

- **Size:** a mixture-of-experts (MoE) model with 285 billion total parameters, of which about 17 billion are active per token.
- **Context:** a native context window of one million tokens.
- **Licence:** Apache 2.0, with weights published on Hugging Face and other platforms.
- **Focus:** coding agents and long-running agentic tasks.

## The hardware

According to a technical paper from China Telecom's Xingchen AGI lab, the model was trained on a cluster of 8,192 Huawei Ascend 910C processors using Huawei's open-source MindSpore framework, without Nvidia GPUs or the CUDA software stack. The developers describe the architecture as designed around the strengths and limits of the Ascend chips rather than simply ported to them.

## Why it matters

For years, many in the industry assumed Huawei's chips were good enough for running AI models but not proven for training them at large scale. A documented 8,192-chip training run for a model of this size challenges that view. It comes as the US continues to tighten export controls on advanced AI chips, giving Chinese developers a strong incentive to build a self-sufficient hardware and software stack.

Independent benchmarks of the model are still limited, so its performance relative to leading open models from DeepSeek, Alibaba or Moonshot remains to be confirmed.
