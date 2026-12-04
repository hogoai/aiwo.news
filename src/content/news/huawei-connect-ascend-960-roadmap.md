---
title: "Huawei pulls Ascend 960 forward and sets launch dates for its Ascend 950 cloud clusters"
description: "At Huawei Connect in Shanghai, the company moved its next AI training chip forward by three quarters, confirmed a yearly chip cadence to 2029 and said Ascend 950 clusters go on sale from 30 September."
date: 2026-09-18
kind: news
category: compute
region: china
tags: [Huawei, Ascend, AI chips, Huawei Cloud, Huawei Connect]
sources:
  - https://www.huawei.com/en/news/2026/9/hc-wang-keynote
  - https://www.scmp.com/tech/big-tech/article/3367832/huawei-quickens-ai-chip-pace-promises-next-entrant-3-quarters-early
  - https://technode.com/2026/09/18/huawei-sets-commercial-launch-dates-for-ascend-950-ai-cluster-cloud-service/
  - https://www.scmp.com/tech/big-tech/article/3367955/china-see-major-shift-huawei-ai-model-training-2027-rotating-chair
logoDomain: huawei.com
keyPoints:
  - "Huawei brought the Ascend 960DT training chip forward to Q1 2027, three quarters earlier than planned."
  - "The Ascend 960PR inference chip moves to Q3 2027, with Ascend 970 due in 2028 and Ascend 980 in 2029."
  - "Huawei Cloud's Ascend 950 cluster service opens commercially in China on 30 September and globally on 30 November."
  - "Rotating chairman Eric Xu said much of China's model training will move to Ascend 950DT from 2027."
facts:
  - label: "Company"
    value: "Huawei, Shenzhen"
  - label: "Event"
    value: "Huawei Connect, Shanghai, 17–18 September 2026"
  - label: "Next training chip"
    value: "Ascend 960DT, Q1 2027"
  - label: "Next inference chip"
    value: "Ascend 960PR, Q3 2027"
  - label: "Cloud clusters"
    value: "China 30 Sep, global 30 Nov 2026"
  - label: "Deployed supernodes"
    value: "More than 1,000 (company figure)"
sponsored: false
---

Huawei used its annual Huawei Connect conference in Shanghai on 17–18 September to speed up its AI chip roadmap. The company said its next training processor, the Ascend 960DT, will arrive in the first quarter of 2027, three quarters earlier than previously planned. It also set firm commercial dates for cloud clusters built on the current Ascend 950 generation.

The announcements are Huawei's clearest answer yet to a question that matters for every Chinese AI lab: will there be enough domestic compute to train frontier models without access to Nvidia's newest chips?

## What was announced

| Item | Timing | Note |
|---|---|---|
| Ascend 960DT (training) | Q1 2027 | Three quarters earlier than planned |
| Ascend 960PR (inference) | Q3 2027 | One quarter earlier |
| Ascend 970 | 2028 | Yearly cadence |
| Ascend 980 | 2029 | Yearly cadence |
| Ascend 950 cluster cloud service (China) | 30 September 2026 | Huawei Cloud |
| Ascend 950 cluster cloud service (global) | 30 November 2026 | Huawei Cloud |

Huawei says Ascend 960 will double the performance of the current generation. That is a company claim; independent benchmarks are not yet available.

On the systems side, the company showed an 11-chip portfolio linked by its UnifiedBus interconnect, and the Atlas 960E SuperPoD, which uses near-packaged optics (branded Hi-ONE) to connect up to about 4,000 processors in a single system. Huawei says more than 1,000 Ascend supernodes are already deployed.

For developers, the most practical news is software. Ascend is now an official backend for PyTorch, the most widely used framework for training AI models. That lowers the cost of moving code written for Nvidia GPUs onto Huawei hardware.

## Background: the domestic compute question

US export controls have cut Chinese companies off from Nvidia's most advanced data-centre chips. Huawei's Ascend line has become the main domestic alternative, and Chinese labs including DeepSeek have worked directly with Huawei to tune models for it.

Speaking at the event, rotating chairman Eric Xu said Ascend has overtaken Nvidia in domestic market share, according to the South China Morning Post. He predicted that a large share of Chinese model training will move to the Ascend 950DT from 2027. Both statements come from Huawei and are hard to verify independently, but they show how confident the company has become.

The cloud launch matters because many companies cannot buy and run thousands of chips themselves. Renting Ascend 950 clusters through Huawei Cloud, first in China and two months later internationally, turns the hardware into a service that smaller labs and enterprises can use.

## Why it matters

Pulling a chip forward by three quarters is unusual in an industry where delays are more common than accelerations. If Huawei hits the Q1 2027 date, Chinese labs will get a new generation of training hardware roughly when they need it to keep pace with US model releases.

The yearly roadmap to 2029 also mirrors Nvidia's own annual cadence. Huawei is signalling that it intends to compete on a predictable schedule, which matters to customers planning multi-year data-centre investments.

The global cloud launch on 30 November is a test of how far outside China Ascend can reach. Customers in markets where US cloud providers dominate will weigh price and performance against the political risk of relying on a Chinese supplier.

## What to watch

- **Manufacturing:** whether Huawei's chip production partners can deliver the volumes needed for the accelerated schedule.
- **Real benchmarks:** independent tests of Ascend 950 clusters once the cloud service is open.
- **Model labs:** which Chinese labs announce training runs on Ascend 950DT and 960DT.
- **International customers:** who signs up for the global cloud service after 30 November.
