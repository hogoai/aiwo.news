---
title: "Mistral previews Large 4 'Le Chonk', a trillion-parameter model trained in Europe"
description: "Mistral's new flagship has about one trillion parameters, reads text and images, and opens as a paid public preview. Open weights are promised for the end of October."
date: 2026-10-06
category: models
region: europe
tags: [Mistral AI, Mistral Large 4, open weights, France, European AI]
sources:
  - https://www.unite.ai/mistral-unveils-1-05t-parameter-le-chonk-moe-model-in-public-preview/
  - https://betanews.com/article/mistral-large-4-preview-open-weights/
  - https://www.testingcatalog.com/mistral-launches-large-4-preview-with-1-t-parameters/
  - https://aiweekly.co/alerts/mistral-previews-1t-parameter-large-4-weights-drop-in-october
  - https://www.vktr.com/ai-platforms/mistral-large-4-debuts-as-1t-parameter-open-weight-model/
  - https://tech-insider.org/mistral-large-4-le-chonk-1-05t-parameters-2026/
tools: [le-chat]
logoDomain: mistral.ai
keyPoints:
  - "Mistral opened a public preview of Mistral Large 4, nicknamed 'Le Chonk', on 6 October."
  - "The mixture-of-experts model has about one trillion parameters, with roughly 49 billion active per token, and takes text and images as input."
  - "It was trained on about 3,800 Nvidia Grace Blackwell GPUs in Europe and supports more than 160 languages."
  - "Preview pricing is $1.36 / $4.18 per million tokens; Mistral promised open weights by the end of October."
facts:
  - label: "Company"
    value: "Mistral AI, Paris"
  - label: "Preview opened"
    value: "6 October 2026"
  - label: "Size"
    value: "About 1 trillion parameters (1.05T in docs), ~49B active"
  - label: "Input"
    value: "Text and images"
  - label: "Preview price"
    value: "$1.36 / $4.18 per million tokens"
  - label: "Weights"
    value: "Promised for end of October"
sponsored: false
---

Mistral AI opened a public preview of **Mistral Large 4** on 6 October 2026. The Paris company's new flagship, nicknamed "Le Chonk", is its largest model so far, with about one trillion parameters, and it is the first Mistral flagship to take images as well as text as native input.

The release is significant for Europe because the model was trained on European infrastructure and Mistral says its weights will be published. If that promise holds, Europe will have an open model in the same size class as the largest open releases from Chinese labs.

## What was announced

- **Architecture:** Large 4 is a mixture-of-experts model. Only part of the network is used for each token: about 49 billion parameters according to the announcement, or 52 billion counting embeddings in Mistral's documentation, which lists 1.05 trillion parameters in total.
- **Modalities:** it accepts text and images and returns text.
- **Training:** Mistral says it trained the model on about 3,800 Nvidia Grace Blackwell GPUs located in Europe.
- **Languages:** more than 160 languages are supported.
- **Access:** a public preview through the Mistral Studio API, priced at $1.36 per million input tokens and $4.18 per million output tokens.
- **Safety process:** before release, Mistral red-teamed the model with cybersecurity partners and state authorities, and said this testing would continue during the preview.
- **Still training:** the reinforcement-learning phase was not finished at launch, so Mistral expects the final model to perform better than the preview.
- **Open weights:** the company said the weights would follow at the end of October. Its documentation already lists the model, version 26.10, under the "open" category.

## A preview, not a finished product

Releasing a model before its training is complete is unusual for a flagship. It lets Mistral collect feedback from developers and security testers early, and it gives enterprise customers time to evaluate the model before committing to self-hosting.

The approach also reflects how much attention cybersecurity now gets around frontier models. Mistral framed the preview period partly as a chance to test the model with defenders and government bodies before the weights become available to anyone. Once weights are public, a model's capabilities cannot be withdrawn, so testing has to happen first.

## Why it matters

For European customers, Large 4 offers two things US closed models cannot: the option to run a frontier-sized model on their own infrastructure, and a provider subject to European law. Banks, public bodies and defence suppliers that cannot send sensitive data to a US cloud are an important market for Mistral.

The size of the model also shows how much Mistral's compute position has changed. Training a trillion-parameter model needs far more capacity than the company's earlier releases. Mistral raised a [€3 billion Series D led by Samsung](/news/mistral-series-d-3-billion-samsung/) in September, and it is investing in data centres in France and Sweden.

The comparison that matters most is with Chinese open models. DeepSeek, Moonshot and Alibaba have released open models of similar or larger size, often at very low prices. A European open model at this scale gives developers who prefer not to depend on either US or Chinese providers a credible third option.

## What to watch

- **Weights date:** whether Mistral publishes the weights by the end of October, as promised.
- **Licence terms:** the preview announcement did not say which licence the weights would carry, which will decide how freely companies can use them.
- **Final scores:** how much the unfinished reinforcement-learning phase improves the model before the open release.
- **Hardware needs:** what it takes to run a trillion-parameter model on-premises, and whether smaller quantised versions follow.
