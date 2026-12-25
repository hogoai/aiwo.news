---
title: "The world's open-weight AI models at the end of 2026: China leads, America returns, Europe holds its ground"
description: "Who builds the best open models, how far they trail closed frontier systems, why Chinese families dominate downloads, and how licences are getting stricter. Part 2 of our open-models series."
date: 2026-12-25T20:10:00+01:00
kind: technology
category: models
region: global
tags: [open weights, open models, Kimi, DeepSeek, Qwen, Mistral, Meta Muse, Amazon Ergo, Hugging Face, open models series]
sources:
  - https://hitl.systems/articles/open-weight-llm-gap-december-2026/
  - https://ai.vi.ki/ai-leaderboards
  - https://artificialanalysis.ai/articles/mistral-5-flash-and-nano
  - https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026
  - https://www.tun.com/home/hugging-faces-2026-open-model-report-qwen-leads-hype-vs-reality/
  - https://www.eweek.com/news/alibaba-qwen-3-billion-downloads-apac-china/
  - https://www.deeplearning.ai/the-batch/ergo-turbocharges-u-s-open-models/
  - https://letsdatascience.com/blog/meta-muse-glimmer-1-5-jumped-6-to-31-apache-2
  - https://opensource.org/blog/the-ai-era-arcs-toward-openness
tools: [kimi, deepseek, qwen, hugging-face]
logoDomain: aiwo.news
image: /images/news/open-weight-models-2026-map-illustration.jpg
imageAlt: "Illustration: horizontal bars in red, blue and gold rising toward a dashed line that marks the closed frontier, with a gap still visible between the tallest bar and the line"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Moonshot's Kimi K3.1 Pro is the strongest open-weight model on Artificial Analysis's index (43 on version 5.1 in late December), followed by DeepSeek V4.1 Flash; the best closed models score in the low to mid 60s."
  - "Chinese models took 41% of Hugging Face downloads in the year to February 2026, overtaking the US; Alibaba's Qwen alone recorded about 2 billion Hugging Face downloads in 2026."
  - "The US returned to open weights in the second half of 2026 with Meta's Muse Glimmer and Muse Spark Open, Amazon's 1.1-trillion-parameter Ergo, Google's Gemma 4 and Nvidia's Nemotron."
  - "Europe's Mistral 5 Flash is the best open model developed outside China, according to Artificial Analysis, and Europe leads in fully open, multilingual research models."
  - "Licences are tightening: the largest open models now require separate deals for big commercial hosts."
facts:
  - label: "Top open model"
    value: "Kimi K3.1 Pro (Moonshot, China)"
  - label: "Best outside China"
    value: "Mistral 5 Flash (Mistral, France)"
  - label: "Best US model"
    value: "Amazon Ergo / Meta Muse Spark Open"
  - label: "Most downloaded family"
    value: "Alibaba Qwen"
  - label: "Gap to closed frontier"
    value: "~20 index points; months, not years"
  - label: "Series"
    value: "Part 2 of 5"
sponsored: false
---

At the end of 2026, open-weight models are no longer a niche for hobbyists. They power coding agents, enterprise chatbots and government services, and the strongest of them have trillions of parameters. This second part of our series maps who builds them and how they compare. If you are unsure what "open weights" means, start with [part 1](/news/what-open-weights-means-open-source-ai-licences-explained/).

## The leaderboard

Independent rankings disagree on details, but the order at the top is consistent. On Artificial Analysis's Intelligence Index (version 5.1, read in the second half of December 2026), the leading open models are:

| Model | Developer | Region | Size (total / active) | Licence | Score |
|---|---|---|---|---|---|
| Kimi K3.1 Pro | Moonshot AI | China | 2.8T / 104B | Custom, threshold for large hosts | 43 |
| DeepSeek V4.1 Flash | DeepSeek | China | 552B / 16B | MIT | 38 |
| Mistral 5 Flash (preview) | Mistral AI | Europe | 422B / 24B | Custom, threshold above $1bn revenue | 37 |
| Amazon Ergo | Amazon | US | 1.1T / 55B | Custom, threshold for large hosts | 35 |
| Muse Glimmer 1.5 | Meta | US | 30B (dense) | Apache 2.0 | 31 |

On the same index the best closed models, from Anthropic, OpenAI and Google, score in the low to mid 60s, so the best open model trails by roughly 20 points. Measured in time, the gap is usually estimated at a few months: open models reach today what closed models could do earlier in the year. Scores also depend on the index version; on the earlier version 5.0, Kimi K3.1 Pro scored 47 and Mistral 5 Flash 40.

Other strong open models include Tencent's Hy4, Z.ai's GLM-5.3, Alibaba's Qwen3.8-Max, Xiaomi's MiMo-V2.6, Meta's Muse Spark Open, Google's Gemma 4 and Mistral Large 4. We cover them by region in parts 3 to 5.

## China leads in adoption

Downloads tell a clearer story than benchmarks. According to Hugging Face, Chinese models accounted for 41% of downloads on its platform in the year to February 2026, ahead of US models. Alibaba's **Qwen** is the main reason: Hugging Face counted about 2.05 billion Qwen downloads in its 2026 report window, against roughly 418 million for Google's models and 227 million for Meta's, and more than 151,000 Qwen-based derivative models on its hub. Alibaba says Qwen has passed 3 billion downloads across all platforms.

The reason is strategy as much as quality. Chinese labs release many sizes, from small models that run on a laptop to frontier-scale systems, under mostly permissive licences, and they release often. In September alone, Chinese developers [shipped 16 models](/news/deepseek-v4-1-flash-september-releases/).

## America comes back

For most of 2026 the US looked like it was leaving open weights behind. Meta, which built the open-model movement with Llama, launched its first fully proprietary model, Muse Spark, in April. Then the direction changed. Meta released the open **Muse Glimmer** under Apache 2.0 in August, **Muse Spark Open** (816 billion parameters) in October and **Muse Glimmer 1.5** on 18 December. Amazon released its first open model, the 1.1-trillion-parameter **Ergo**, on 1 December. Google moved **Gemma 4** to the Apache 2.0 licence in April, and Nvidia continues its **Nemotron** family. Details in [part 4](/news/us-open-weight-models-2026-meta-muse-amazon-ergo-gemma-nemotron-gpt-oss/).

## Europe: smaller, but distinctive

Europe has one company at the frontier of open models, Mistral, whose **Mistral 5 Flash** preview from 17 December is the best open model developed outside China, according to Artificial Analysis. Europe also leads in **fully open** research models that publish their data, such as Apertus, EuroLLM and OpenEuroLLM's Prelude, and in models built for all EU languages and for public administration. See [part 5](/news/european-open-weight-models-2026-mistral-kolibri-eurollm-apertus/).

## Five trends to know

**1. Mixture of experts everywhere.** Almost every large open model now uses a mixture-of-experts design: Kimi K3.1 Pro has 2.8 trillion parameters but uses only about 104 billion for each token, and DeepSeek V4.1 Flash only 16 billion of 552 billion. That keeps running costs low, but the full model must still fit in memory.

**2. Million-token context is standard.** Kimi, Qwen, Mistral 5, Hy4 and Muse Glimmer 1.5 all support context windows of about one million tokens.

**3. Licences are getting stricter.** Moonshot's Kimi K3 licence introduced a $20 million revenue threshold for companies selling the model as a service; Alibaba (Qwen3.8-Max, $50 million), Amazon and Mistral ($1 billion) followed with their own conditions. Smaller models in the same families mostly remain under Apache 2.0 or MIT.

**4. Small models are getting very good.** Muse Glimmer 1.5 (30B) and Qwen4-35B-A3B run on a single graphics card or a well-equipped Mac and handle many coding and research tasks; see our [local hardware guide](/news/local-llm-hardware-2026-rtx-dgx-spark-mac-studio-strix-halo/).

**5. Safety rules for open releases.** As open models become more capable, labs set limits: DeepSeek published a [policy](/news/deepseek-risk-policy-open-weight-limits/) for testing open-weight candidates with safeguards removed, and Mistral highlights how often its new models refuse malicious cyber requests.

## Who should use open models?

Open models make most sense if you need to keep data on your own servers, want predictable costs at high volume, need to fine-tune a model for a specific domain or language, or want independence from a single provider. Closed models remain ahead for the hardest reasoning and agent tasks. Many companies now combine both, routing simple work to cheap open models and difficult tasks to frontier APIs.

Continue with part 3: [China's open models](/news/chinese-open-weight-models-2026-kimi-deepseek-qwen-glm-hy4-mimo/).
