---
title: "Xiaomi's MiMo-V2.6-Pro becomes the top-ranked open-weight model, released under MIT"
description: "The phone and car maker open-sourced MiMo-V2.6-Pro and Flash with training code and RL environments. Artificial Analysis puts Pro first among open-weight models with a score of 46."
date: 2026-09-22
category: models
region: china
tags: [Xiaomi, MiMo, open weights, reinforcement learning, multimodal]
sources:
  - https://www.unite.ai/?p=471158
  - https://siliconangle.com/?p=847754
  - https://thenextweb.com/news/xiaomi-mimo-v2-6-open-weight-model-anthropic-distillation
  - https://thenewstack.io/xiaomi-mimo-vs-6-open-source/?p=22837838
  - https://pc.watch.impress.co.jp/docs/news/2142608.html
  - https://www.deeplearning.ai/the-batch/an-unexpected-open-weights-leader
  - https://www.eweek.com/news/xiaomi-mimo-v26-open-source-rl-reproduction/
  - https://bravenewcoin.com/insights/deepseek-and-xiaomi-lead-chinas-ai-push-with-16-new-models-challenging-u-s-tech-giants
logoDomain: mi.com
keyPoints:
  - "Xiaomi released MiMo-V2.6-Pro and MiMo-V2.6-Flash on 22 September as open weights under the MIT licence."
  - "Artificial Analysis scores Pro at 46 on its Intelligence Index, the highest open-weight result, ahead of GLM-5.3 (45) and Kimi K3 (44)."
  - "Both models handle text, images, video and audio with up to a one-million-token context; Pro has about 1.02 trillion parameters, Flash 310 billion."
  - "Xiaomi also published its reinforcement-learning code, training environments, a technical report and a 9B research model."
facts:
  - label: "Company"
    value: "Xiaomi (MiMo team), Beijing"
  - label: "Released"
    value: "22 September 2026"
  - label: "Models"
    value: "MiMo-V2.6-Pro (~1.02T), MiMo-V2.6-Flash (~310B)"
  - label: "Licence"
    value: "MIT"
  - label: "AA Intelligence Index"
    value: "46 (Pro), top open-weight model"
  - label: "Context window"
    value: "Up to 1 million tokens"
sponsored: false
---

The world's highest-ranked open-weight AI model now comes from a company best known for smartphones and electric cars. On 22 September Xiaomi released MiMo-V2.6-Pro and MiMo-V2.6-Flash and put both models' weights on Hugging Face under the permissive MIT licence, which allows commercial use, modification and redistribution.

Independent benchmarker Artificial Analysis scores MiMo-V2.6-Pro at 46 on its Intelligence Index, the highest result for any open-weight model on its leaderboard. That places it ahead of Z.ai's GLM-5.3 at 45 and Moonshot's Kimi K3 at 44. The best closed models from US labs still score higher.

## What was announced

- **Two main models:** MiMo-V2.6-Pro, which Xiaomi calls its most capable model to date, with about 1.02 trillion parameters, and MiMo-V2.6-Flash, a cheaper 310-billion-parameter model. Both are sparse mixture-of-experts models.
- **Omni-modal:** both take text, images, video and audio, and support up to a one-million-token context.
- **Extra variants:** MiMo-V2.6-Pro-UltraSpeed, which Xiaomi says generates output up to 20 times faster, and MiMo-V2.6-Distill-Qwen-9B, a small model for researchers to experiment with reinforcement learning.
- **More than weights:** Xiaomi also released a technical report, reinforcement-learning training code and environments.
- **Claims:** Xiaomi says Pro performs on par with Claude Opus 5 and GPT-5.6 Sol on most agent benchmarks, with stronger coding, computer use and 3D reasoning. These comparisons are Xiaomi's own.

Pro is also cheap to use. Artificial Analysis lists it at about $0.13 per task on its index, among the lowest of any model it tracks.

## Training in public

What sets the release apart is how much Xiaomi showed. A week before the weights came out, the MiMo team began streaming its reinforcement-learning runs on a public dashboard, letting anyone watch the model improve. The New Stack called it an "impressive level of openness" that goes well beyond the usual open-weight playbook of releasing weights and a short paper.

Xiaomi also disclosed cost figures. The Next Web reports that the final training stage took under six days and cost about $2.62 million, while The New Stack cites $3.5 million for the streamed reinforcement-learning run. The figures cover specific training phases, not the full cost of building the model, which Xiaomi has not published.

## Why it matters

For most of 2026, the top spot among open-weight models has passed between dedicated AI labs: Moonshot, Z.ai, Alibaba and DeepSeek. Xiaomi's arrival at the top shows how many well-funded Chinese companies now compete at this level, and how fast releases are coming. Nikkei Asia counted 16 new models from leading Chinese developers in September alone.

The MIT licence matters for businesses, including in Europe. Companies can run the models on their own servers without usage fees or restrictive terms, which suits organisations that need to keep data in-house. The published training code also gives university researchers, who rarely have the budget to train frontier models, a rare look inside the process.

There is a political shadow. US agencies accused six Chinese labs of distilling American models earlier this month. Xiaomi was not on that list, and publishing its training process in such detail makes its own claims easier for outsiders to check.

## What to watch

- **Independent tests:** results on agentic and coding benchmarks beyond Artificial Analysis.
- **Adoption:** downloads and hosting by cloud providers outside China.
- **Responses:** whether DeepSeek, Moonshot or Alibaba reclaim the top open-weight spot.
- **Xiaomi products:** how MiMo is integrated into Xiaomi phones, cars and smart-home devices.
