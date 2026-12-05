---
title: "Aleph Alpha releases Kolibri, an open German-English model built for the public sector"
description: "The Heidelberg company's Kolibri-1 is a 78-billion-parameter mixture-of-experts model with a one-million-token context, released under Apache 2.0 for on-premises use."
date: 2026-10-03
category: models
region: europe
tags: [Aleph Alpha, Kolibri, Germany, open weights, sovereign AI, Cohere]
sources:
  - https://cryptobriefing.com/aleph-alpha-releases-kolibri-ai-model/
  - https://forklog.com/en/germany-unveils-open-ai-model-for-public-sector/
  - https://aiweekly.co/alerts/aleph-alpha-releases-kolibri-1-a-78b-german-english-moe
  - https://www.actuia.com/en/news/aleph-alphas-kolibri-what-the-apache-20-license-guarantees/
  - https://the-decoder.com/aleph-alpha-releases-kolibri-an-open-weight-model-that-makes-the-case-for-european-ai-sovereignty/
  - https://fourweekmba.com/ai-aleph-alpha-kolibri-open-weights-1m-context-trained-256k/
logoDomain: aleph-alpha.com
keyPoints:
  - "Aleph Alpha released Kolibri-1 on 3 October, Germany's national holiday, as an open-weights model under Apache 2.0."
  - "It is a mixture-of-experts model with 78.1 billion parameters, about 3.46 billion of them active per token, and a context of up to about one million tokens."
  - "The model targets public administration and regulated industries, and can run on-premises."
  - "Aleph Alpha, which Cohere is acquiring, says it continues to operate independently until the deal closes."
facts:
  - label: "Company"
    value: "Aleph Alpha, Heidelberg"
  - label: "Released"
    value: "3 October 2026"
  - label: "Size"
    value: "78.1B total / ~3.46B active, MoE"
  - label: "Context"
    value: "Up to 1,048,576 tokens"
  - label: "Licence"
    value: "Apache 2.0 (weights); training code proprietary"
  - label: "Languages"
    value: "English and German"
sponsored: false
---

Aleph Alpha, the Heidelberg AI company once seen as Germany's answer to OpenAI, released **Kolibri-1** on 3 October 2026. The open-weights model is designed for German and English and aimed at public administrations and regulated industries that want to run AI on their own servers.

The choice of date was symbolic: 3 October is German Unity Day. Aleph Alpha presented Kolibri as a contribution to European AI sovereignty, at a time when the company itself is being acquired by Canada's Cohere.

## What was announced

- **Architecture:** Kolibri is a mixture-of-experts model with 78.1 billion parameters in total. Only about 3.46 billion are active for each token, which keeps running costs low compared with dense models of similar size.
- **Context:** it can handle up to 1,048,576 tokens, about one million, enough for long legal files or large document collections.
- **Languages:** English and German, with a heavy emphasis on German training data.
- **Training:** 20 to 24 trillion tokens, on infrastructure in Germany and Finland using 768 Nvidia B200 GPUs, according to reports on the launch.
- **Licence:** the weights are published on Hugging Face under Apache 2.0, one of the most permissive licences, in FP8 format of about 78 GB. The training code remains proprietary.
- **Documentation:** a technical report of about 189 pages covers architecture, training and evaluation.

## Benchmarks

Aleph Alpha reports strong reasoning results for a model of this size, though these are the company's own measurements:

| Test | Kolibri-1 (self-reported) |
|---|---|
| GPQA Diamond (science questions) | 84.3% |
| AIME 2026 (maths), English | 96.0% |
| AIME 2026 (maths), German | 90.0% |
| LiveCodeBench v6 (coding) | 85.9% |

The gap between the English and German maths results is notable. It suggests that even a model trained with a German focus still reasons somewhat better in English, a pattern seen across many multilingual models.

## A company in transition

Aleph Alpha changed course several times after raising one of Europe's largest AI rounds in 2023. It moved away from competing with frontier labs on general chatbots and towards software that helps governments and companies deploy and control AI. Kolibri fits that strategy: a model small enough to run in a ministry's or a manufacturer's own data centre, licensed so that customers can adapt it freely.

The company is now being acquired by Cohere, the Canadian enterprise AI company. Aleph Alpha says it continues to operate independently until the deal closes. How Kolibri fits into Cohere's own model line-up after that is an open question.

## Why it matters

Public bodies in Germany and across Europe often cannot use US cloud AI services for sensitive data. They need models that run on-premises, handle German well and come with clear licence terms. Kolibri meets those requirements on paper, and the Apache 2.0 licence removes the commercial restrictions that limit some other "open" models.

Its small active size also matters. A model that uses only about 3.5 billion parameters per token can run on modest hardware, which makes it realistic for public administrations that do not have large GPU clusters.

The main limitations are scope and independence. Kolibri covers only two languages, and its benchmark results have not yet been independently confirmed.

## What to watch

- **Independent tests:** whether outside evaluations confirm Aleph Alpha's reasoning and coding scores.
- **Public-sector uptake:** whether German federal and state authorities adopt Kolibri in real deployments.
- **The Cohere deal:** what happens to Aleph Alpha's open models and Heidelberg team after the acquisition closes.
- **More languages:** whether later versions extend beyond English and German.
