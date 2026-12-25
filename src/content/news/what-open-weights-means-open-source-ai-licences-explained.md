---
title: "What 'open weights' means, and why it is not the same as open-source AI"
description: "DeepSeek, Qwen, Mistral and Meta call their models open, but what you actually get differs widely. A plain-language guide to weights, training data, licences, revenue thresholds and the EU AI Act. Part 1 of our open-models series."
date: 2026-12-25T20:00:00+01:00
kind: technology
category: models
region: global
tags: [open weights, open source AI, licences, Apache 2.0, MIT, OSI, EU AI Act, Hugging Face, open models series]
sources:
  - https://opensource.org/ai/open-source-ai-definition
  - https://opensource.org/ai/faq
  - https://opensource.org/blog/the-ai-era-arcs-toward-openness
  - https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-53
  - https://digital-strategy.ec.europa.eu/en/faqs/guidelines-obligations-gpai-providers
  - https://www.artificialintelligence-news.com/news/alibaba-qwen-open-source-ai-revenue-sharing/
  - https://www.silicon.co.uk/ai-2/alibaba-qwen-open-631162
  - https://www.infoworld.com/article/4263203/mistral-5-open-weight-models-put-a-1b-revenue-gate-on-enterprise-use.html
  - https://letsdatascience.com/news/openeurollm-releases-fully-open-prelude-9b-base-model-85366133
tools: [hugging-face, deepseek, qwen]
logoDomain: aiwo.news
image: /images/news/open-weights-explained-illustration.jpg
imageAlt: "Illustration: an opened box revealing a glowing grid of numbers labelled as weights, beside two closed, dashed boxes for training data and training code, and a licence sheet with a key"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Open weights means you can download a model's trained parameters and run, fine-tune and inspect it on your own hardware."
  - "It usually does not include the training data or the full training code, so you cannot rebuild the model from scratch; that is what the Open Source Initiative requires for 'open-source AI'."
  - "The licence decides what you may do: Apache 2.0 and MIT are permissive, while custom licences from Moonshot, Alibaba, Amazon and Mistral add conditions for large commercial hosts."
  - "Fully open models such as Ai2's OLMo, Switzerland's Apertus, EuroLLM and OpenEuroLLM's Prelude also publish their data and training code."
  - "Under the EU AI Act, genuinely open-source general-purpose models get lighter documentation duties, but not if they pose systemic risk."
facts:
  - label: "Open weights"
    value: "Downloadable trained parameters"
  - label: "Open source AI (OSI)"
    value: "Weights + code + detailed data information"
  - label: "Permissive licences"
    value: "Apache 2.0, MIT"
  - label: "Custom licences"
    value: "Kimi K3, Qwen3.8-Max, Amazon Ergo, Mistral 5"
  - label: "EU AI Act"
    value: "Art. 53(2) exemption, not for systemic-risk models"
  - label: "Series"
    value: "Part 1 of 5"
sponsored: false
---

"Open" is one of the most used and least precise words in AI. DeepSeek, Alibaba, Mistral, Meta and Amazon all describe models as open, yet what they actually release, and what they let you do with it, differs a great deal. This first part of our series on open models explains the terms you need before reading the rankings in the parts that follow.

## The open-models series

1. **What "open weights" means** (this article)
2. [The global map of open-weight models in 2026](/news/open-weight-ai-models-2026-global-guide/)
3. [China's open models: Kimi, DeepSeek, Qwen, GLM, Hy4 and MiMo](/news/chinese-open-weight-models-2026-kimi-deepseek-qwen-glm-hy4-mimo/)
4. [America's open models: Meta Muse, Amazon Ergo, Gemma, Nemotron and gpt-oss](/news/us-open-weight-models-2026-meta-muse-amazon-ergo-gemma-nemotron-gpt-oss/)
5. [Europe's open models: Mistral, Kolibri, EuroLLM and Apertus](/news/european-open-weight-models-2026-mistral-kolibri-eurollm-apertus/)

## What are weights?

A large language model is, at its core, a very large set of numbers called **parameters** or **weights**. During training, these numbers are adjusted billions of times until the model predicts text well. Once training is finished, the weights *are* the model: together with a description of its architecture, they are everything a computer needs to run it.

A model with 30 billion parameters stored at 16-bit precision takes about 60 GB; the largest open models, such as Moonshot's Kimi K3.1 Pro with 2.8 trillion parameters, need more than 1.5 terabytes just for the files.

## Three levels of openness

**1. Closed (API only).** You send text to the company's servers and get an answer back. You never see the weights. GPT-6.3 Astra, Claude and Gemini work this way.

**2. Open weights.** You can download the weights, run the model on your own hardware, fine-tune it for your needs and study how it behaves. Most of the models in this series, from DeepSeek V4.1 Flash to Mistral 5 Flash, are open-weight. What you normally do *not* get is the training data or the full code and recipe used to train it, so you cannot reproduce the model or audit exactly what it learned from.

**3. Fully open (open source).** Weights, training code, data and documentation are all published. This is what the Open Source Initiative (OSI) means by open-source AI. Its Open Source AI Definition, published in October 2024, requires the freedoms to use, study, modify and share a system, and asks for complete information about the training data, including where it came from and how it was processed, along with the code used to train the model.

Examples of fully open models are Ai2's OLMo family, Switzerland's Apertus, EuroLLM and the EU-funded OpenEuroLLM consortium's first model, Prelude 9B, released on 3 December 2026 with training data, code, logs and checkpoints under Apache 2.0.

## Why companies choose open weights

Publishing weights costs a company nothing per download and spreads its model quickly. Developers build fine-tuned versions, tools and products on top, which makes a model family the default choice; Alibaba says more than 300,000 derivative models have been built on Qwen. Open weights also attract customers who must keep data on their own servers, such as banks, hospitals and public authorities.

But open models are hard to monetise. The OSI cites estimates that open models account for about 20% of AI usage by token volume but only 4% of revenue.

## The licence is what matters

"Open weights" says nothing about what you are allowed to do with them. That is decided by the licence:

| Licence | Examples | What it allows |
|---|---|---|
| **MIT** | DeepSeek V4.1 Flash, Z.ai's GLM-5.2, Xiaomi MiMo-V2.6 | Almost anything, including commercial use, with attribution |
| **Apache 2.0** | Google Gemma 4, Meta Muse Glimmer, Qwen4-35B-A3B, Aleph Alpha Kolibri-1 | Commercial use and modification, with a patent grant |
| **Custom with thresholds** | Kimi K3/K3.1, Qwen3.8-Max, Amazon Ergo, Mistral 5 | Free for most users; large commercial hosts need a separate agreement |

The custom licences are the big change of 2026. Moonshot's Kimi K3 licence requires a company that sells the model as a service to sign a separate agreement once it and its affiliates exceed $20 million in revenue over 12 months. Alibaba's Qwen3.8-Max licence sets the threshold at $50 million. Amazon's Ergo licence needs a separate agreement for large hosted-service providers, and Mistral's new Ecosystem Open-Weight 5 licence asks companies above $1 billion in revenue to buy a commercial licence. Most developers and start-ups are unaffected; large cloud and AI service providers must read the terms.

## Open weights and the EU AI Act

The EU AI Act treats open models more gently, within limits. Article 53(2) exempts providers of general-purpose AI models from two documentation duties if the model is released under a free and open-source licence that allows access, use, modification and distribution, and if its weights, architecture and usage information are public. The exemption does not apply to models with systemic risk, the most capable category, and other duties such as a copyright policy remain. A licence that charges large users may not count as "free and open-source" for this purpose; the Commission's guidelines interpret "usage" to mean the provider will not restrict use or charge for it.

## What open weights do not solve

- **Hardware.** The best open models need data-centre GPUs; see our guide to [running open models yourself](/news/local-llm-hardware-2026-rtx-dgx-spark-mac-studio-strix-halo/).
- **Safety.** Once weights are public, safeguards can be removed. DeepSeek has published a [risk policy](/news/deepseek-risk-policy-open-weight-limits/) that sets limits on open releases of its most capable models.
- **Transparency.** Without the training data, you cannot fully check for bias, copyrighted material or hidden behaviours.

Continue with part 2: [the global map of open-weight models](/news/open-weight-ai-models-2026-global-guide/).
