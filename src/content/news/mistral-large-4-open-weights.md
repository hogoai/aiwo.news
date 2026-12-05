---
title: "Mistral releases the weights of Large 4, Europe's first trillion-parameter open model"
description: "Three weeks after the preview, Mistral published Le Chonk on Hugging Face with better coding scores and a lower API price. Large hosting providers need a separate commercial licence."
date: 2026-10-29
category: models
region: europe
tags: [Mistral AI, Mistral Large 4, open weights, Hugging Face, cybersecurity, licensing]
sources:
  - https://fourweekmba.com/ai-mistral-releases-large-4-weights-but-hosts-need-a-licence/
  - https://letsdatascience.com/blog/mistral-large-4-weights-out-resellers-need-license
  - https://braindetox.kr/en/posts/mistral_large_4_open_weights_release.html
  - https://ai-tldr.dev/releases/mistral-large-4-open-weights/
  - https://www.siliconreport.com/mistral-releases-open-weights-for-mistral-large-4
  - https://testingcatalog.com/mistral-opens-large-4-weights-for-coding-and-security
  - https://the-decoder.com/paris-based-mistral-releases-le-chonk-a-one-trillion-parameter-open-weight-model/
tools: [le-chat]
logoDomain: mistral.ai
keyPoints:
  - "Mistral published the weights of Mistral Large 4 ('Le Chonk') on Hugging Face on 29 October, keeping its end-of-month promise."
  - "Three more weeks of reinforcement learning raised its Terminal-Bench 4.0 score from 28% to 41%, using 30% fewer output tokens."
  - "The Mistral Ecosystem Open-Weight License is a modified MIT licence; model-as-a-service providers need a separate commercial licence."
  - "The API price fell to $0.70 / $2.10 per million tokens, from $1.36 / $4.18 in the preview."
facts:
  - label: "Company"
    value: "Mistral AI, Paris"
  - label: "Weights released"
    value: "29 October 2026"
  - label: "Checkpoint"
    value: "mistralai/Mistral-Large-4-1T-A52B, plus NVFP4 version"
  - label: "Size"
    value: "~1T parameters, ~49B active (52B with embeddings)"
  - label: "Licence"
    value: "Modified MIT; separate licence for hosted resale"
  - label: "API price"
    value: "$0.70 / $2.10 per million tokens"
sponsored: false
---

Mistral AI released the weights of **Mistral Large 4** on 29 October 2026, three weeks after opening the model as a paid preview. Anyone can now download the trillion-parameter model, nicknamed "Le Chonk", from Hugging Face and run it on their own hardware, which makes it the largest open-weights model from a European company.

The release kept a promise Mistral made at the preview on 6 October, when it said the weights would follow at the end of the month. What the preview did not say was which licence would apply. That question now has an answer, with a condition that matters for cloud providers.

## What was released

- **Weights:** a full checkpoint in the Hugging Face repository mistralai/Mistral-Large-4-1T-A52B, plus a separate version quantised to Nvidia's NVFP4 format for cheaper deployment. The repository is not gated.
- **Model:** a mixture-of-experts model with about one trillion parameters, of which roughly 49 billion are active per token (52 billion counting embeddings). It accepts text and images and has a context window of about one million tokens.
- **Improvements:** the open version had three more weeks of reinforcement learning than the preview. Mistral reports that its score on Terminal-Bench 4.0, a test of agentic coding in a command line, rose from about 28% to 41%, while using 30% fewer output tokens.
- **Price:** on Mistral's API the model now costs $0.70 per million input tokens and $2.10 per million output tokens, roughly half the preview price.
- **Where to get it:** Mistral lists its own Studio and API, OpenRouter, self-hosting with vLLM or SGLang, Nvidia-hosted endpoints and NIM containers, and Microsoft Foundry.

Running the full model still needs data-centre hardware; Mistral's examples use eight-GPU servers. Hugging Face reports that a heavily compressed 2-bit version fits on a single Apple Silicon machine with 512 GB of memory, at about 15 tokens per second.

## The licence condition

The weights carry the new **Mistral Ecosystem Open-Weight License**, which the company describes as a modified MIT licence. Mistral says anyone can use, modify, fine-tune and commercialise the model for free. The modification is aimed at one group: companies that offer the model to others as a hosted service need a separate commercial licence from Mistral.

That condition protects Mistral's own API business from large cloud providers that could otherwise host the model and undercut it. It also means Large 4 is not "open" in the same sense as Apache 2.0 or plain MIT releases. Some Chinese labs use similar terms: Moonshot's modified-MIT licences for its Kimi models, for example, add conditions for the largest commercial users.

## Focus on coding and security

Mistral is positioning Large 4 for agentic coding, cybersecurity and enterprise agents. The company says it red-teamed the model with cybersecurity leaders, vetted partners and state authorities during the preview, before making the weights public. The pitch is that organisations can use the model to find and fix flaws in their own software on their own infrastructure, without sending code to an outside provider.

On Mistral's own comparison, Large 4's Terminal-Bench score is level with Z.ai's GLM-5.3 and ahead of DeepSeek V4.1 Flash and Moonshot's Kimi K3, while using fewer output tokens than GLM-5.3.

## Why it matters

For Europe, Large 4 is the first open model from a European company in the same size class as the largest Chinese open releases. It gives governments, banks and manufacturers a frontier-scale option that they can run entirely under their own control and that comes from a provider subject to EU law.

The lower API price also matters. At $0.70 per million input tokens, Large 4 competes directly with Chinese open models on price, not only on sovereignty.

## What to watch

- **Independent benchmarks:** how outside evaluations rank Large 4 against Chinese open models and US closed models.
- **Licence take-up:** which cloud and hosting providers sign commercial licences to offer the model.
- **Enterprise deployments:** whether European public bodies and regulated companies run Large 4 on-premises.
- **Smaller versions:** whether Mistral publishes distilled models that are easier to self-host.
