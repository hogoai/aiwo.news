---
title: "Alibaba releases Qwen4-35B-A3B, the first open-weight Qwen 4 model, under Apache 2.0"
description: "The multimodal model activates about 3 billion parameters per token, reads up to one million tokens and runs on high-end laptops and single GPUs."
date: 2026-12-04T11:00:00+01:00
category: models
region: china
tags: [Alibaba, Qwen, Qwen4, open weights, Apache 2.0, local AI]
sources:
  - https://venturebeat.com/technology/qwen4-35b-a3b-stuns-a-small-fast-cheap-apache-2-0-open-weights-model-that-can-run-locally-on-standard-laptops
  - https://aiweekly.co/alerts/alibaba-open-sources-qwen4-35b-a3b-with-1m-token-context
  - https://fourweekmba.com/ai-alibaba-releases-qwen4-35b-a3b-an-open-model-with-3b-active/
  - https://www.orcarouter.ai/blog/qwen4-35b-a3b-open-weights-release
  - https://aireleasetracker.com/md/model/qwen/qwen4-35b-a3b
  - https://thenewstack.io/?p=22845468
  - https://riorundown.substack.com/p/ai-news-dec-05-2026-open-models-and
tools: [qwen]
logoDomain: qwen.ai
image: /images/news/qwen4-open-weights-laptop-illustration.jpg
imageAlt: "Illustration: a laptop showing a small neural network, with a yellow download arrow beside it"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Alibaba's Qwen team released Qwen4-35B-A3B on 4 December, the first open-weight model in its fourth-generation family, under the permissive Apache 2.0 licence."
  - "The mixture-of-experts model activates about 3 billion of its 35 billion main parameters per token and supports a native context of 1,048,576 tokens."
  - "It accepts text, images and video and had day-one support in transformers, llama.cpp, vLLM and SGLang; AMD reported 191 tokens per second on a Radeon AI PRO R9700."
  - "Artificial Analysis scores it 25 on its Intelligence Index; it trails the larger Qwen3.8-Flash-Next on hard coding and terminal benchmarks."
facts:
  - label: "Developer"
    value: "Alibaba Qwen team"
  - label: "Released"
    value: "4 December 2026"
  - label: "Licence"
    value: "Apache 2.0"
  - label: "Parameters"
    value: "35B MoE, ~3B active (+20B n-gram embedding, 2B MTP)"
  - label: "Context window"
    value: "1,048,576 tokens"
  - label: "Hosted API"
    value: "$0.06 / $0.36 per million tokens (QwenCloud)"
sponsored: false
---

Alibaba has published the first open-weight model of its Qwen 4 generation. Qwen4-35B-A3B went live on Hugging Face and ModelScope under the Apache 2.0 licence, which allows commercial use, with an official launch on 4 December accompanied by a Hugging Face blog post. The repository had quietly appeared in Alibaba's Hugging Face organisation about a day earlier.

The release follows [Qwen4-Max](/news/review-alibaba-qwen4-max/), Alibaba's flagship, which launched in November as an API-only model. With Qwen4-35B-A3B, the company returns to the strategy that made Qwen one of the most widely used open model families in the world: strong, small models that anyone can download.

## What was announced

- **Size:** the model card describes it as "35B with 3B activated, plus 20B n-gram embedding and 2B MTP". It is a mixture-of-experts model with 256 experts, nine of which are active for each token, across 40 layers.
- **Context:** a native window of 1,048,576 tokens, about one million.
- **Modalities:** text, image and video input, with text output.
- **Ecosystem:** day-one support in transformers, llama.cpp, vLLM and SGLang, plus an FP8 checkpoint. The full BF16 weights are about 106 GiB.
- **Hosted option:** available through Alibaba's QwenCloud as qwen4-35b-a3b at $0.06 per million input tokens and $0.36 per million output tokens.

AMD announced day-zero support on its hardware. It reported 191 tokens per second on a Radeon AI PRO R9700 graphics card and 92 tokens per second on a Ryzen AI Max+ PRO 395 laptop chip.

## How good is it?

Alibaba compares the model with its own Qwen3.8-Flash-Next, a much larger 125-billion-parameter model, and says the new model matches it on many tasks. Independent tracker data back up parts of that: Artificial Analysis gives Qwen4-35B-A3B a score of 25 on its Intelligence Index, and other listed results include 86.9% on GPQA Diamond and 61.8% on DeepSWE 1.1.

There are clear limits. Qwen3.8-Flash-Next keeps the lead on Terminal-Bench 4.1 and FrontierCode-AA 2.0, where reviewers report the smaller model trails by about 11 points. Multi-file programming and long agentic tasks still favour larger models.

## Why it matters

Small mixture-of-experts models are where open AI is most useful in practice. Activating only about 3 billion parameters per token keeps the model fast and cheap, while the larger total capacity preserves quality. That combination makes it possible to run a multimodal model with a one-million-token context on a high-end laptop or a single workstation GPU, without sending data to any cloud.

For businesses in Europe, which often prefer to keep sensitive documents in-house, an Apache-licensed model of this quality is a practical option for document analysis, video understanding and internal assistants.

The timing is also telling. In the same week, DeepSeek published and then withdrew [a policy](/news/deepseek-risk-policy-open-weight-limits/) for withholding its most capable open models, and MiniMax promised M4's weights only after safety reviews. Alibaba's answer is to keep releasing mid-sized open models while keeping its very best model, Qwen4-Max, behind an API.

## What to watch

- **More Qwen 4 sizes:** the model card says the Qwen 4 open series "is now on its way", so smaller and larger versions are likely.
- **Independent evaluations:** results from Epoch AI, LMArena and others.
- **Local adoption:** uptake in tools such as Ollama and LM Studio.
- **Qwen4-Max weights:** whether Alibaba ever opens its flagship.
