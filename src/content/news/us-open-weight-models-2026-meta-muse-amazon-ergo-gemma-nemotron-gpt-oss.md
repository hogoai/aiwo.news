---
title: "America's open-weight models in 2026: Meta's Muse, Amazon Ergo, Gemma 4, Nemotron and gpt-oss"
description: "After Meta closed its flagship in April, US open models looked to be in retreat. By December, Meta, Amazon, Google, Nvidia and OpenAI all had open-weight models on offer. What each one is, how it is licensed and where it fits. Part 4 of our open-models series."
date: 2026-12-25T20:30:00+01:00
kind: technology
category: models
region: us
tags: [Meta, Muse Glimmer, Muse Spark Open, Llama, Amazon Ergo, Gemma 4, Nvidia Nemotron, gpt-oss, Ai2, OLMo, open weights, open models series]
sources:
  - https://thenextweb.com/news/meta-muse-spark-msl-first-model
  - https://www.deeplearning.ai/the-batch/with-muse-spark-meta-pivots-away-from-its-open-weights-llama-strategy
  - https://futurumgroup.com/?p=94065
  - https://pytorch.org/blog/muse-spark-open/
  - https://research.meta.ai/blog/muse-glimmer-1-5
  - https://letsdatascience.com/blog/meta-muse-glimmer-1-5-jumped-6-to-31-apache-2
  - https://unite.ai/amazon-releases-open-weight-ergo-model-for-agentic-coding
  - https://www.deeplearning.ai/the-batch/ergo-turbocharges-u-s-open-models/
  - https://ppc.land/amazon-makes-its-1-1-trillion-parameter-ergo-model-free-to-download/
  - https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/
  - https://opensource.googleblog.com/2026/03/gemma-4-expanding-the-gemmaverse-with-apache-20.html
  - https://openai.com/index/introducing-gpt-oss/
  - https://artificialanalysis.ai/articles/mistral-5-flash-and-nano
tools: [meta-ai, chatgpt, hugging-face]
logoDomain: aiwo.news
image: /images/news/us-open-weight-models-return-illustration.jpg
imageAlt: "Illustration: a heavy door standing ajar with bright square tiles of model weights streaming out of the gap, and an opened padlock on the floor"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Meta, which made open models mainstream with Llama, launched its first closed flagship, Muse Spark, in April 2026, then returned to open weights with Muse Glimmer (August), Muse Spark Open (October) and Muse Glimmer 1.5 (December)."
  - "Amazon released its first open model, the 1.1-trillion-parameter Ergo, on 1 December, now the strongest US open-weight model on independent rankings."
  - "Google moved Gemma 4 to the standard Apache 2.0 licence in April, removing restrictions that had put off businesses."
  - "Nvidia's Nemotron family and OpenAI's gpt-oss models, both under permissive terms, round out the US offer; Anthropic has no open-weight model."
  - "Ai2's OLMo family remains the leading US example of fully open models with published training data."
facts:
  - label: "Strongest US open model"
    value: "Amazon Ergo (1.1T parameters)"
  - label: "Best small US model"
    value: "Meta Muse Glimmer 1.5 (30B, Apache 2.0)"
  - label: "Google"
    value: "Gemma 4: E2B, E4B, 26B MoE, 31B (Apache 2.0)"
  - label: "OpenAI"
    value: "gpt-oss-120b and gpt-oss-20b (Apache 2.0)"
  - label: "Fully open"
    value: "Ai2 OLMo family"
  - label: "Series"
    value: "Part 4 of 5"
sponsored: false
---

For three years, American companies set the pace in open models, led by Meta's Llama. In 2026 that lead passed to China (see [part 3](/news/chinese-open-weight-models-2026-kimi-deepseek-qwen-glm-hy4-mimo/)), and for a few months it looked as if the US might give up on open weights at the frontier. By December, the picture had changed again. This fourth part of our series explains what US companies now offer.

## Meta: from Llama to closed Muse and back

Meta's Llama models were long the reference point for open AI in the West. After the lukewarm reception of Llama 4 in 2025, Meta rebuilt its AI work under Meta Superintelligence Labs. On 8 April 2026 it launched **Muse Spark**, its first fully proprietary model, available only in Meta's own apps and to selected API partners, a move many developers saw as Meta leaving open source.

Then Meta reversed course. On 10 August it released **Muse Glimmer**, a 30-billion-parameter model distilled from Muse Spark, under the Apache 2.0 licence, the first Meta model without a Llama-style licence. On 15 October it published **Muse Spark Open**, an 816-billion-parameter mixture-of-experts model with 42 billion active parameters and a one-million-token context, which Meta called the most capable US open-weights model at the time. On 18 December came **Muse Glimmer 1.5**, a dense 30B multimodal model with a one-million-token context, also under Apache 2.0. Artificial Analysis rates it the strongest open model under 40 billion parameters, and it runs on a single 24 GB graphics card or a 32 GB Mac. Meta's largest models, such as [Muse Wonder](/news/meta-muse-wonder-frontier-models/), remain closed.

## Amazon: Ergo

Amazon, which had only offered closed Nova models, released **Ergo** on 1 December at its re:Invent conference. It is a 1.1-trillion-parameter reasoning model built for software engineering and long-running agent tasks, with a knowledge cutoff of May 2026. Amazon says it leads all US open models on seven coding benchmarks, and Artificial Analysis places it among the top five open models worldwide. Weights are free under the **Amazon Ergo Open-Weights License**, which allows commercial use, modification and redistribution, but requires large providers of hosted inference or fine-tuning to sign a separate agreement. On Amazon Bedrock it costs $1 per million input tokens and $3 per million output tokens, and Amazon claims very high speeds on its own Trainium3 chips.

## Google: Gemma 4

Google keeps its frontier Gemini models closed but publishes the smaller **Gemma** family. **Gemma 4**, released on 2 April 2026 and built on Gemini 3 research, comes in four sizes: E2B and E4B for phones and edge devices, a 26B mixture-of-experts model with about 4 billion active parameters, and a 31B dense model. The bigger change was legal: Gemma 4 is the first Gemma generation under the standard Apache 2.0 licence, replacing Google's own terms, which had led many companies to choose Qwen or Mistral instead. Google says Gemma has been downloaded more than 400 million times.

## Nvidia: Nemotron

Nvidia publishes the **Nemotron** family, models tuned for enterprise agents and optimised for its GPUs, along with much of the data and recipes used to train them. In December it released Nemotron 3.5 Decision, an 8-billion-parameter routing model, and announced [Nemotron 4](/news/nvidia-nemotron-4-gtc-washington/), with Nemotron 4 Super due in early 2027. Nvidia also co-developed Mistral's new Mistral 5 models ([part 5](/news/european-open-weight-models-2026-mistral-kolibri-eurollm-apertus/)), and it agreed in September to [buy Hugging Face](/news/nvidia-acquires-hugging-face/), the main hub for open models, promising to keep it neutral.

## OpenAI: gpt-oss

OpenAI released its first open-weight language models since GPT-2 in August 2025: **gpt-oss-120b**, which runs on a single 80 GB GPU, and **gpt-oss-20b**, which runs on a laptop with 16 GB of memory, both under Apache 2.0. They remain widely used, but OpenAI's frontier models, including the invitation-only [GPT-Ada](/news/openai-voyager-gpt-ada-invite-only-frontier-model/), stay closed. Anthropic has not released any open-weight Claude model.

## Fully open: Ai2

The non-profit **Allen Institute for AI (Ai2)** goes furthest. Its OLMo models come with training data, code, evaluations and intermediate checkpoints, so researchers can study every step. In December it added [Olmicro](/news/ai2-olmicro-small-open-models/), a suite of small fully open models for research.

## Overview

| Model | Company | Released | Size | Licence |
|---|---|---|---|---|
| Amazon Ergo | Amazon | Dec 2026 | 1.1T (55B active) | Ergo Open-Weights License |
| Muse Spark Open | Meta | Oct 2026 | 816B (42B active) | Muse model licence |
| Muse Glimmer 1.5 | Meta | Dec 2026 | 30B | Apache 2.0 |
| Gemma 4 | Google | Apr 2026 | 2B to 31B | Apache 2.0 |
| Nemotron 3 / 3.5 | Nvidia | 2025–2026 | various | Nvidia open model licence |
| gpt-oss | OpenAI | Aug 2025 | 120B / 20B | Apache 2.0 |
| OLMo | Ai2 | ongoing | various | Apache 2.0, fully open |

## Why the US came back

Three motives explain the return. **Competition:** Chinese families had become the default choice for developers worldwide, and US companies did not want to cede that ecosystem. **Customers:** enterprises want models they can run in their own cloud accounts, and open weights sell cloud capacity, as Amazon's Bedrock pricing shows. **Politics:** Washington has urged US developers to offer open alternatives aligned with American values. Even so, the strongest US models of all, from OpenAI, Anthropic, Google and Meta, remain closed.

Continue with part 5: [Europe's open models](/news/european-open-weight-models-2026-mistral-kolibri-eurollm-apertus/).
