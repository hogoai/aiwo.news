---
title: "Moonshot publishes Kimi K3.1 Pro weights, a 2.8-trillion-parameter open model"
description: "Beijing's Moonshot AI kept its promise and released the full weights of its flagship Kimi K3.1 Pro on Hugging Face, under a licence with extra terms for large AI service providers."
date: 2026-11-04
category: models
region: china
tags: [Moonshot AI, Kimi, open weights, open source, LLM]
sources:
  - https://technode.com/2026/11/05/moonshot-ai-releases-kimi-k3-1-pro-model-weights/
  - https://ai-tldr.dev/releases/moonshot-kimi-k3-1-pro-open-weights/
  - https://runtimewire.com/article/moonshot-ai-kimi-k3-1-pro-weights
  - https://labmemo.com/kimi-k31-pro-open-weights-2026-11/
  - https://braindetox.kr/en/posts/kimi_k3_1_pro_weights_released.html
  - https://www.respan.ai/articles/chinese-ai-models
  - https://aitoolranked.com/news/kimi-k3-1-pro-open-weights
  - https://the-decoder.com/paris-based-mistral-releases-le-chonk-a-strong-coding-model-that-still-trails-china-overall/
  - https://www.neoteo.com/en/chinese-ai-model-delays-reported-risks-for-glm-55-and-kimi-k4
tools: [kimi]
logoDomain: kimi.com
keyPoints:
  - "Moonshot AI released the full Kimi K3.1 Pro weights on Hugging Face on 4 November, meeting the date it set at the October launch."
  - "The model is a 2.8-trillion-parameter mixture-of-experts with about 104 billion active parameters, a 1M-token context and image input."
  - "Its custom licence grants MIT-style rights but requires a separate deal for AI service businesses above $20 million in annual revenue."
  - "Running it yourself needs data-centre hardware: the weights alone are about 1.56 terabytes."
facts:
  - label: "Company"
    value: "Moonshot AI, Beijing"
  - label: "Weights released"
    value: "4 November 2026"
  - label: "Parameters"
    value: "2.8T total / ~104B active"
  - label: "Context"
    value: "1 million tokens"
  - label: "Weights size"
    value: "About 1.56 TB (MXFP4)"
  - label: "Licence"
    value: "Kimi K3.1-Pro License (MIT-style, custom)"
sponsored: false
---

Moonshot AI has released the full weights of **Kimi K3.1 Pro**, its flagship model, on Hugging Face. The Beijing company published the files on 4 November 2026, keeping a promise it made when it launched the model through its apps and API on 23 October.

With 2.8 trillion parameters, Kimi K3.1 Pro is one of the largest models anyone can download. It also became a reference point for the open-model race: when Mistral released its own Large 4 weights a week earlier, it left Kimi K3.1 Pro out of its comparisons precisely because the weights were not yet public.

## What was released

- **Repository:** `moonshotai/Kimi-K3.1-Pro` on Hugging Face, ungated and public.
- **Architecture:** a natively multimodal mixture-of-experts model with 2.8 trillion total parameters, about 104 billion of them active per token.
- **Input and context:** text and images, with a context window of one million tokens.
- **Format:** MXFP4 weights with MXFP8 activations, about 1.56 terabytes split into 96 safetensors files.
- **Serving:** Moonshot recommends vLLM, SGLang and TokenSpeed, and offers OpenAI- and Anthropic-compatible APIs for those who prefer not to host it.

## The licence

The weights come under a custom **Kimi K3.1-Pro License**. It allows use, modification, fine-tuning and redistribution in the spirit of the MIT licence, but with two important conditions:

- Companies that run a model-as-a-service business and whose group revenue exceeds $20 million in any 12 months need a separate agreement with Moonshot.
- Commercial products with more than 100 million monthly active users, or more than $20 million in monthly revenue, must show "Kimi K3.1-Pro" in their user interface.

For most companies, start-ups and researchers, the licence is permissive. For large cloud providers that want to resell access, it is not open in the full sense, which is why many observers prefer the term "open weights" to "open source".

## Who can actually run it

The size makes self-hosting a data-centre project. Developers discussing the release on Hacker News estimated that a node of eight of Nvidia's latest B300 GPUs would be needed. For smaller teams, the practical options are Moonshot's own API or third-party hosts that serve the model.

## How it ranks

Kimi K3.1 Pro is one of the strongest models available outside the US labs. The independent Respan Index ranked it the best Chinese model and ninth overall in mid-November, 3.8 points behind OpenAI's GPT-6.2 Astra. It is designed as an agentic model for coding and long multi-step work, and Moonshot offers it in Kimi, Kimi Work, Kimi Code and its API.

## Why it matters

Chinese labs now set the pace for open-weight AI. DeepSeek, Alibaba, Z.ai, MiniMax and Moonshot have all shipped large open models in 2026, giving companies around the world alternatives to closed US systems. For European companies concerned about dependence on US cloud providers, models like Kimi K3.1 Pro can, in principle, run in their own data centres, though the hardware cost is high and questions about data governance and export rules remain.

At the same time, the trend is not uniform. Alibaba later kept its new flagship, Qwen4-Max, closed, a sign that Chinese companies are weighing openness against commercial and political pressures.

## What to watch

- **Highspeed variant:** Moonshot's launch post mentioned a Kimi K3.1 Pro Highspeed version, which is not covered by the released model card.
- **Hosting partners:** which cloud providers sign the separate licence to offer the model.
- **Next generation:** a Reuters report later in November said Moonshot's next flagship, Kimi K4, could slip to mid-2027.
