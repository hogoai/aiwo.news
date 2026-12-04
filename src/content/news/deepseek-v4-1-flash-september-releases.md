---
title: "DeepSeek's V4.1-Flash replaces its own flagship as Chinese labs ship 16 models in September"
description: "The 552-billion-parameter open model takes over all V4-Pro traffic at Flash prices. It led a month in which Chinese developers released new models every two days on average."
date: 2026-09-10
updated: 2026-09-30
kind: launch
category: models
region: china
tags: [DeepSeek, open weights, MoE, Xiaomi, Chinese AI models]
sources:
  - https://api-docs.deepseek.com/news/news260910
  - https://thenextweb.com/news/deepseek-v4-1-flash-launch-v4-pro-retired-price-cut
  - https://siliconangle.com/?p=846489
  - https://www.techrepublic.com/article/news-deepseek-v4-1-flash/
  - https://venturebeat.com/technology/deepseek-v4-1-flash-debuts-with-0-003-1m-off-peak-cached-input-rate-and-benchmarks-eclipsing-gpt-5-6-sol-claude-opus-5
  - https://thebridge.jp/2026/09/deepseek-v4-1-flash-launch
  - https://bravenewcoin.com/insights/deepseek-and-xiaomi-lead-chinas-ai-push-with-16-new-models-challenging-u-s-tech-giants
tools: [deepseek]
logoDomain: deepseek.com
keyPoints:
  - "DeepSeek released V4.1-Flash on 10 September, a 552-billion-parameter mixture-of-experts model under the MIT licence."
  - "DeepSeek says it beats its own flagship V4-Pro, so all V4-Pro requests route to V4.1-Flash at Flash prices from 14 September."
  - "A new asymmetric design activates only about 8 billion parameters for input and 16 billion for output."
  - "Chinese developers released 16 models in September, led by DeepSeek and Xiaomi."
facts:
  - label: "Company"
    value: "DeepSeek, Hangzhou"
  - label: "Released"
    value: "10 September 2026"
  - label: "Model size"
    value: "552B-parameter MoE"
  - label: "Active parameters"
    value: "About 8B input / 16B output"
  - label: "Licence"
    value: "MIT (open weights)"
  - label: "API price (peak)"
    value: "$0.30 in / $1.20 out per million tokens"
sponsored: false
---

DeepSeek released DeepSeek-V4.1-Flash on 10 September, and in an unusual move declared it better than its own flagship. From 14 September, every request to DeepSeek's top model, V4-Pro, has been routed to the new Flash model and billed at the cheaper Flash rate, an arrangement that will last until a V4.1-Pro arrives.

The Hangzhou lab published the weights on Hugging Face under the permissive MIT licence, so anyone can download, modify and run the model commercially. V4.1-Flash went on to lead a busy month for Chinese AI: by the end of September, developers in China had released 16 new models.

## What was announced

- **Size and design:** a 552-billion-parameter mixture-of-experts (MoE) model, the smallest in DeepSeek's new architecture family.
- **Asymmetric architecture:** a new "causal encoder–decoder" structure that activates only about 8 billion parameters when reading input and 16 billion when generating output, making it much cheaper to run than its total size suggests.
- **Native vision:** image understanding is built in, replacing the experimental vision model DeepSeek released in August.
- **Memory savings:** DeepSeek says the model's key-value cache needs a quarter of the high-bandwidth memory and an eighth of the SSD storage of the previous generation.
- **API name:** `deepseek-flash`. Older V4-Flash model names now point to V4.1-Flash.

DeepSeek kept its peak and off-peak pricing. Off-peak rates are half of peak rates. At peak, cache-miss input costs $0.30 and output $1.20 per million tokens, according to DeepSeek's price list as reported by The Bridge.

Inference frameworks SGLang and vLLM announced support on launch day, and Tencent's coding tools were among the first official partners. DeepSeek also invited organisations with large GPU clusters to contact it about large-scale deployments.

The claim that V4.1-Flash outperforms V4-Pro comes from DeepSeek's own benchmarks. TechRepublic advised buyers to test performance, compatibility and total deployment costs themselves before switching.

## Background: a month of Chinese releases

DeepSeek was not alone. Chinese developers released 16 AI models in September, according to a tally reported by BraveNewCoin, with DeepSeek and Xiaomi's MiMo-V2.6-Pro among the most prominent. The average interval between upgraded model releases from Chinese labs has fallen from about 125 days to 44 days, the same report said.

That pace reflects intense competition at home. DeepSeek, Alibaba's Qwen team, Moonshot, Zhipu, MiniMax, ByteDance and Xiaomi are all fighting for developers, and open weights have become the standard way to win attention. It also reflects better access to domestic compute: Huawei announced a faster Ascend chip roadmap the same month, and DeepSeek later detailed its [chip co-design work with Huawei](/news/deepseek-huawei-ascend-chip-codesign/).

## Why it matters

Retiring a flagship in favour of a cheaper model is a strong statement about efficiency. DeepSeek is betting that architecture, not raw size of the active network, is the main lever for both quality and cost. If that holds, it puts pressure on Western labs whose top models still cost many times more per token.

For self-hosters, the picture is mixed. As VentureBeat noted, the jump from 284 billion to 552 billion total parameters makes the model harder to run on modest hardware, even if each request is cheap. Most users will reach it through the API or cloud providers.

For the wider market, the September release wave confirms that Chinese labs are now shipping at a cadence that matches or beats US competitors, mostly with open weights.

## What to watch

- **V4.1-Pro:** when DeepSeek's next flagship arrives, and whether it stays open.
- **Independent benchmarks:** third-party tests of V4.1-Flash on coding and agent tasks.
- **Hardware:** how well V4.1-Flash runs on Huawei Ascend clusters.
- **Rival responses:** price moves from Qwen, Kimi and GLM after DeepSeek's cut.
