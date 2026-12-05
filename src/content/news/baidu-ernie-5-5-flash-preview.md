---
title: "Baidu releases ERNIE 5.5 Flash Preview, a 280B model for agentic coding"
description: "The first post-trained model on Baidu's new Flash base has 14 billion active parameters and a 1M-token context, with open weights promised under Apache 2.0. Baidu World followed a day later."
date: 2026-11-11
updated: 2026-12-05
category: models
region: china
tags: [Baidu, ERNIE, open weights, LLM, Kunlunxin]
sources:
  - https://ai-tldr.dev/releases/baidu-ernie-5-5-flash-preview/
  - https://techjacksolutions.com/?p=109653
  - https://cryptobriefing.com/baidu-ernie-5-5-flash-preview-launch/
  - https://www.aicoin.com/en/article/556964
  - https://www.hpcwire.com/aiwire/2026/11/12/baidu-expands-ai-portfolio-across-chips-cloud-models-and-agents/
  - https://labmemo.com/?p=63920
tools: [ernie]
logoDomain: baidu.com
keyPoints:
  - "Baidu released ERNIE 5.5 Flash Preview on 11 November through its Qianfan API platform."
  - "It is a mixture-of-experts model with 280 billion parameters, 14 billion active per token, and a 1M-token context."
  - "Baidu describes it as an intermediate checkpoint tuned for agentic coding, 3D modelling, knowledge work and content creation."
  - "Baidu promised Apache 2.0 weights; they appeared on Hugging Face and ModelScope on 23 November."
facts:
  - label: "Company"
    value: "Baidu, Beijing"
  - label: "Released"
    value: "11 November 2026"
  - label: "Parameters"
    value: "280B total / 14B active"
  - label: "Context"
    value: "1 million tokens"
  - label: "Access"
    value: "Qianfan API; free on OpenRouter"
  - label: "Licence (weights)"
    value: "Apache 2.0"
sponsored: false
---

Baidu released **ERNIE 5.5 Flash Preview** on 11 November 2026, the first post-trained model built on its new ERNIE 5.5 Flash base. Developers can use it through Baidu's Qianfan platform and, for free, through OpenRouter. Baidu said the weights would be published under the permissive Apache 2.0 licence.

The release capped a busy week for the Beijing search company: it was Baidu's third model release in seven days, and it came one day before the company's annual Baidu World conference.

## What was released

- **Model:** a mixture-of-experts (MoE) model with 280 billion total parameters, of which 14 billion are active per token.
- **Context:** up to one million tokens.
- **Focus:** Baidu says it is tuned for agentic coding, 3D modelling, knowledge work and content creation.
- **Status:** Baidu calls it an intermediate checkpoint. Training is not finished, some abilities may still be weak, and a full Flash release is planned.
- **Access:** API on Baidu Qianfan from launch day under the ID `ernie-5.5-flash-preview`, and a free version on OpenRouter.

## Three releases in a week

Baidu released the model in steps:

| Date | Release |
| --- | --- |
| 5 November | ERNIE 5.5 Flash Base, the end-of-pre-training checkpoint, with weights on Hugging Face under Baidu's own licence |
| 9 November | ERNIE Evolve, an automatic research system |
| 11 November | ERNIE 5.5 Flash Preview, the first post-trained model |

The base model was pre-trained on 33.5 trillion tokens. Publishing the base before the finished model is unusual and gives researchers a way to study and fine-tune it independently.

Baidu published benchmark charts comparing the Preview with models from Anthropic, OpenAI, Tencent, DeepSeek and Z.ai, but ran many of the competitor scores itself, so independent results will matter more.

## Baidu World: chips and tokens

At Baidu World on 12 November, chief executive Robin Li presented the company's full AI stack. Besides the ERNIE models, Baidu showed a 1,024-card Tianchi supernode and a roadmap for its in-house Kunlunxin AI chips, and launched a token exchange for businesses buying AI capacity.

The hardware story matters as much as the models. US export rules restrict China's access to Nvidia's best chips, so Chinese labs increasingly design models and systems around domestic processors. Baidu, which designs its own Kunlunxin chips, is one of the few Chinese companies that controls both layers.

## Why it matters

Baidu was China's first big company to launch a ChatGPT rival, but it has since lost ground to DeepSeek, Alibaba's Qwen, Moonshot and others in the open-model race. A capable, efficient MoE model with a permissive licence is Baidu's attempt to win back developers.

With only 14 billion active parameters, the model is relatively cheap to run, which matters for agentic coding tasks that consume large numbers of tokens. An Apache 2.0 licence would also make it easier for companies outside China, including in Europe, to use and modify than models with custom licences.

## Update

Baidu published the ERNIE 5.5 Flash Preview weights on Hugging Face and ModelScope on 23 November, in FP4/FP8, FP8 and BF16 versions. Chinese tech media reported that the model ranked second among open models on the CodeArena WebDev leaderboard.

## What to watch

- **Full Flash release:** when Baidu ships the finished model and how much it improves.
- **Independent benchmarks:** how the model performs in tests Baidu did not run itself.
- **Kunlunxin:** whether Baidu trains future ERNIE models mainly on its own chips.
