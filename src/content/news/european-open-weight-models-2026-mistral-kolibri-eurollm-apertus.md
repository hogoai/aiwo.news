---
title: "Europe's open-weight models in 2026: Mistral 5, Kolibri, EuroLLM, Apertus and OpenEuroLLM"
description: "Mistral's new Mistral 5 Flash is the strongest open model built outside China, and Europe leads in fully open, multilingual models with published training data. A guide to the continent's open models, from Paris to Zurich, Heidelberg and Warsaw. Part 5 of our open-models series."
date: 2026-12-25T20:40:00+01:00
kind: technology
category: models
region: europe
tags: [Mistral AI, Mistral 5, Aleph Alpha, Kolibri, EuroLLM, Apertus, OpenEuroLLM, Teuken, Bielik, ALIA, digital sovereignty, open weights, open models series]
sources:
  - https://artificialanalysis.ai/articles/mistral-5-flash-and-nano
  - https://www.siliconrepublic.com/machines/mistral-5-nano-flash-preview-nvidia-open-weight-ai-model-mixture-of-experts
  - https://hitl.systems/articles/open-weight-llm-gap-december-2026/
  - https://eurollm.io/
  - https://ethz.ch/en/news-and-events/eth-news/news/2026/07/apertus-1-5.html
  - https://openeurollm.eu/blog/prelude-9b-release
  - https://digital-strategy.ec.europa.eu/en/news/open-weight-ai-models-europe
  - https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026
tools: [le-chat, flux, hugging-face]
logoDomain: aiwo.news
image: /images/news/european-open-weight-models-layers-illustration.jpg
imageAlt: "Illustration: a translucent cube built from stacked glass layers, each layer tinted differently and marked with short language codes such as DE, FR, PL and ES, ringed by small gold stars"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Mistral AI released previews of Mistral 5 Flash (422 billion parameters) and Mistral 5 Nano (95 billion) on 17 December, co-developed with Nvidia; Artificial Analysis rates Flash the best open model outside China."
  - "Mistral's new licence is free for companies with less than $1 billion in annual revenue."
  - "Aleph Alpha's Kolibri-1 (Apache 2.0) targets German and European enterprise and public-sector use; Cohere has agreed to buy the company."
  - "Europe leads in fully open models that publish their training data: Apertus 1.5 from Switzerland, EuroLLM-22B and OpenEuroLLM's Prelude 9B, released on 3 December."
  - "Many countries now have their own model families, including Bielik (Poland), ALIA (Spain), Velvet (Italy) and Teuken (Germany)."
facts:
  - label: "Strongest European model"
    value: "Mistral 5 Flash (422B / 24B active)"
  - label: "Mistral licence"
    value: "Free below $1bn annual revenue"
  - label: "Fully open"
    value: "Apertus, EuroLLM, OpenEuroLLM Prelude"
  - label: "Languages"
    value: "All 24 official EU languages and more"
  - label: "Image models"
    value: "Black Forest Labs FLUX 3 Klein"
  - label: "Series"
    value: "Part 5 of 5"
sponsored: false
---

Europe has no company with the computing budget of Meta, Alibaba or Moonshot. Yet it has a distinctive place in open AI: one lab close to the global frontier, and a strong group of research projects that publish not just weights but training data and code. This final part of our series looks at Europe's open models. For background, see [part 1 on open weights](/news/what-open-weights-means-open-source-ai-licences-explained/) and [part 2, the global overview](/news/open-weight-ai-models-2026-global-guide/).

## Mistral AI: Europe's open-weight champion

Paris-based Mistral has published open models since its first 7B model in 2023. In late October 2026 it released [Mistral Large 4](/news/mistral-large-4-open-weights/), and on 17 December it published previews of its fifth generation: **Mistral 5 Flash**, a 422-billion-parameter mixture-of-experts model with about 24 billion active parameters, and **Mistral 5 Nano**, with 95 billion parameters and under 7 billion active. Both support a context of one million tokens and were trained together with Nvidia.

Artificial Analysis called Mistral 5 Flash the best open model developed outside China, placing it just behind DeepSeek V4.1 Flash; on its index version 5.1 it scores 37. It is also cheap: Mistral charges $0.21 per million input tokens and $0.60 per million output tokens through its API ([our report](/news/mistral-5-nano-flash-open-weight-preview/)).

The licence matters. The Mistral 5 models use a new Ecosystem Open-Weight licence that is free for commercial use by companies with less than $1 billion in annual revenue; larger companies need a commercial agreement. For almost every European start-up and medium-sized business, that is effectively free. Mistral's [Le Chat](/tools/le-chat/) assistant runs on the same models.

## Aleph Alpha: Kolibri

Heidelberg-based Aleph Alpha shifted from frontier models to sovereign AI for companies and governments. On 3 October it released [Kolibri-1](/news/aleph-alpha-kolibri-open-weights/), a 78-billion-parameter mixture-of-experts model with 3.5 billion active parameters under Apache 2.0, built for strong German and European-language performance and for running on modest hardware. Canada's Cohere has agreed to acquire Aleph Alpha, which will bring Kolibri into a larger enterprise portfolio.

## Fully open: Europe's strength

Where Europe stands out is **full openness**: models released with their training data, code and documentation, meeting the Open Source Initiative's definition of open-source AI.

- **Apertus** (Switzerland): developed by ETH Zurich, EPFL and the Swiss National Supercomputing Centre (CSCS), Apertus was trained on public data only, respecting website opt-outs, and supports a very wide range of languages. Version 1.5 followed on 24 July 2026.
- **EuroLLM** (EU research consortium): EuroLLM-22B supports all 24 official EU languages plus 11 others, was trained on about 4 trillion tokens on EU supercomputers, and is fully open.
- **OpenEuroLLM** (EU-funded): this consortium of universities, supercomputing centres and companies released **Prelude 9B** on 3 December 2026, a fully open base model under Apache 2.0 and the first step toward larger models for all EU languages.

These models are weaker than Mistral's on benchmarks, but they serve a different purpose: transparency, research and compliance. Because the training data is known, public bodies can check what a model learned, which helps with the documentation duties of the EU AI Act.

## National models

Many countries have built their own families for local languages and public administration. An EU overview in November listed at least 13 European model families with downloadable weights, among them **Bielik** (Poland), **ALIA** (Spain), **Velvet** (Italy) and **Teuken** (Germany). Most are small to medium-sized and aimed at government services, education and regional businesses.

## Beyond language models

Europe is also strong in open image models. Freiburg-based Black Forest Labs, founded by the creators of Stable Diffusion, publishes open versions of its FLUX models, most recently [FLUX 3 Klein](/news/black-forest-labs-flux-3-image-klein-open-weights/) for fast image generation on consumer hardware.

## Overview

| Model | Developer | Country | Openness | Licence |
|---|---|---|---|---|
| Mistral 5 Flash / Nano | Mistral AI | France | Open weights | Free below $1bn revenue |
| Mistral Large 4 | Mistral AI | France | Open weights | Modified MIT |
| Kolibri-1 | Aleph Alpha | Germany | Open weights | Apache 2.0 |
| Apertus 1.5 | ETH Zurich, EPFL, CSCS | Switzerland | Fully open | Apache 2.0 |
| EuroLLM-22B | EuroLLM consortium | EU | Fully open | Apache 2.0 |
| Prelude 9B | OpenEuroLLM | EU | Fully open | Apache 2.0 |

## What it means for European users

For companies, the practical choice is often between a Chinese or US open model and a European one. Mistral offers near-frontier quality with a European legal home and a generous licence. Kolibri and the national models fit public administrations that value data sovereignty. The fully open models are the best choice where transparency matters more than top performance. All of them can run in European data centres or on local hardware; our [local hardware guide](/news/local-llm-hardware-2026-rtx-dgx-spark-mac-studio-strix-halo/) and [European inference chips guide](/news/europe-ai-inference-chips-2026-axelera-fractile-euclyd-vsora-sipearl/) explain the options.

This concludes our five-part series. Start again with [part 1: what open weights means](/news/what-open-weights-means-open-source-ai-licences-explained/), or read about [China](/news/chinese-open-weight-models-2026-kimi-deepseek-qwen-glm-hy4-mimo/) and [the US](/news/us-open-weight-models-2026-meta-muse-amazon-ergo-gemma-nemotron-gpt-oss/).
