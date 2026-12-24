---
title: "China's AI chips in 2026: Huawei Ascend, Cambricon and the push to replace Nvidia"
description: "How China builds AI compute without Nvidia's latest chips: Huawei's Ascend 950 and Atlas SuperPoD clusters, the open-source CANN software stack, Cambricon, Hygon, Kunlunxin, T-Head and the 'four little dragons' of Chinese GPUs. Part 4 of our AI hardware series."
date: 2026-12-24T18:30:00+01:00
kind: technology
category: compute
region: china
tags: [Huawei, Ascend, Atlas SuperPoD, CANN, Cambricon, Hygon, Kunlunxin, Moore Threads, MetaX, Biren, export controls, AI hardware series]
sources:
  - https://www.thestandard.com.hk/innovation/article/345296/Nvidias-China-AI-chip-share-falls-as-Huawei-closes-gap-report-finds
  - https://thenextweb.com/news/china-ai-chip-asic-gpu-nvidia-export-controls
  - https://www.tomshardware.com/tech-industry/artificial-intelligence/huawei-ascend-npu-roadmap-examined-company-targets-4-zettaflops-fp4-performance-by-2028-amid-manufacturing-constraints
  - https://udn.com/news/story/7333/9636823
  - https://www.mobileworldlive.com/advancing-the-agentic-world-building-a-solid-silicon-foundation/
  - https://www.techradar.com/pro/huawei-debuts-its-atlas-950-ai-superpod-at-mwc-2026-taking-the-ai-data-center-fight-to-nvidia-and-amd
  - https://www.emerce.nl/wire/huawei-maakt-open-source-kernstrategie-verdere-ontwikkeling-aicomputing
  - https://www.tomshardware.com/tech-industry/cambricons-q1-revenue-hits-423-million-as-chinas-domestic-ai-chip-market-accelerates
  - https://www.tomshardware.com/tech-industry/semiconductors/cambricon-targets-500000-ai-chips-in-2026-as-china-accelerates-domestic-hardware-push
  - https://english.sse.com.cn/news/newsrelease/voice/c/c_20260811_10828576.shtml
  - https://kr-asia.com/moore-threads-and-peers-bring-china-ai-chip-independence-closer
  - https://www.tweaktown.com/news/114771/nvidia-stops-shipping-licensed-hopper-ai-chips-including-h200-to-china/index.html
tools: []
logoDomain: huawei.com
image: /images/news/china-ai-chips-ascend-superpod-illustration.jpg
imageAlt: "Illustration: a large grid of many small red chip tiles wired together into one block, with a single larger chip outline beside it for comparison"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Nvidia's share of China's data-centre AI chips fell to 34% in the first half of 2026 (IDC), and Nvidia has stopped shipping its licensed H200 chips to China."
  - "Huawei is the clear domestic leader, projected to take 62% of China's domestic AI accelerator market in 2026, with AI chip revenue of about $12 billion."
  - "Because each Ascend chip is weaker than Nvidia's best, Huawei links very many of them: its Atlas 950 SuperPoD connects up to 8,192 Ascend chips over its UnifiedBus interconnect."
  - "Huawei open-sourced its CANN software stack; external developers now make up 61% of its community."
  - "Cambricon, Hygon, Baidu's Kunlunxin, Alibaba's T-Head and GPU start-ups such as Moore Threads and MetaX are growing fast, but manufacturing and high-bandwidth memory remain the main constraints."
facts:
  - label: "Nvidia share in China"
    value: "34% of data-centre AI chips, H1 2026 (IDC)"
  - label: "Domestic leader"
    value: "Huawei Ascend (~62% of domestic market, 2026 forecast)"
  - label: "Current chips"
    value: "Ascend 950PR (Q1 2026), 950DT (Q4 2026)"
  - label: "Largest system"
    value: "Atlas 950 SuperPoD: up to 8,192 NPUs"
  - label: "Software"
    value: "CANN (open source), MindSpore"
  - label: "Key constraints"
    value: "Advanced manufacturing, domestic HBM supply"
sponsored: false
---

China is building a second AI hardware ecosystem. US export controls have cut off Nvidia's most advanced chips, and Beijing pushes data centres to use domestic hardware. The result, as this fourth part of our [AI hardware series](/news/ai-hardware-guide-2026-chips-that-run-large-language-models/) shows, is a fast-growing domestic industry led by Huawei, with a very different strategy from the American one.

## A market changing in two years

Before export restrictions, Nvidia supplied almost all of China's AI chips. By the first half of 2026, its share of the Chinese market for data-centre AI chips had fallen to 34%, according to an IDC report. Nvidia was cleared by Washington to sell older H200 chips to approved Chinese customers, but sales stayed small, and in November the company said it was no longer shipping licensed Hopper data-centre products to China.

Forecasts expect Huawei to capture about 62% of China's domestic AI accelerator market in 2026, followed by Cambricon at 14%, with Baidu and Alibaba each around 5% from their in-house chips. Huawei expects AI chip revenue of roughly $12 billion in 2026, up from $7.5 billion in 2025. We have reported on how [Chinese tech giants are switching to domestic chips](/news/china-tech-giants-domestic-chips-us-ndaa-curbs/) and on the size of the [US-China compute gap](/news/cts-us-china-ai-compute-gap-2026/).

## Huawei Ascend: quantity over single-chip power

Huawei designs its Ascend chips but cannot use the most advanced manufacturing at TSMC, so each chip is less powerful than Nvidia's best. Its answer is scale: connect far more chips, and make them behave like one computer.

The current generation is the **Ascend 950** family, which uses one die in two versions and Huawei's own high-bandwidth memory:

| Chip | Available | Optimised for | Memory | Bandwidth | Compute (FP8 / FP4) |
|---|---|---|---|---|---|
| Ascend 950PR | Q1 2026 | Prefill and recommendation | 128 GB HiBL 1.0 | 1.6 TB/s | 1 / 2 PFLOPS |
| Ascend 950DT | Q4 2026 | Decoding and training | 144 GB HiZQ 2.0 | 4.0 TB/s | 1 / 2 PFLOPS |

The system that matters is the **Atlas 950 SuperPoD**. Built from cabinets of 64 cards, it links up to 8,192 Ascend chips over Huawei's **UnifiedBus** interconnect into a single logical machine. Huawei presented the design to a global audience at MWC in March and showed a working 1,024-card system at the World Artificial Intelligence Conference in Shanghai in July. Its predecessor, the Atlas 900 A3 SuperPoD built on the Ascend 910C, has been deployed more than 1,000 times. Huawei Cloud began [renting Ascend 950 clusters in China](/news/huawei-cloud-ascend-950-clusters-commercial-china/) on 30 September.

Huawei has also accelerated its roadmap: at Huawei Connect in September it [pulled the Ascend 960DT forward](/news/huawei-connect-ascend-960-roadmap/) to the first quarter of 2027, with the Ascend 970 due in 2028.

The trade-off is efficiency. Clusters of many weaker chips need more electricity and floor space than an equivalent Nvidia system, something China can more easily absorb thanks to cheaper power and large state-backed data-centre projects.

## CANN: an open answer to CUDA

Hardware is only half the battle. Huawei's software stack, **CANN** (Compute Architecture for Neural Networks), plays the role of Nvidia's CUDA, and Huawei decided to make it open source, in contrast to CUDA's closed model. At Huawei Connect 2026 the company said external developers now make up 61% of CANN's community, and that Ascend supports more than 90 major open-source projects. Its MindSpore framework and support for PyTorch round out the stack.

Chinese model makers increasingly design for Ascend from the start. DeepSeek has worked on [chip co-design with Huawei](/news/deepseek-huawei-ascend-chip-codesign/), and MiniMax trained a [very large model on Chinese chips](/news/minimax-m4-2-74-trillion-model-chinese-chips/).

## The other Chinese chipmakers

**Cambricon** is the second-largest domestic supplier. It turned profitable in 2025, reported $423 million in revenue in the first quarter of 2026 and aims to produce 500,000 AI chips this year, though low manufacturing yields and limited memory supply could slow it.

**Hygon** builds GPU-like accelerators (DCUs) alongside its x86 server processors. **Kunlunxin**, Baidu's chip unit, plans five AI chips by 2030 and supplies ByteDance among others. **T-Head**, Alibaba's chip arm, held 7% of the market in the first half of 2026, according to IDC, and Alibaba showed its [Zhenwu V900 chip](/news/alibaba-apsara-zhenwu-v900-qwen4/) at its Apsara conference.

China's "four little dragons" of GPUs are **Moore Threads**, **MetaX**, **Biren** and **Enflame**. Moore Threads, founded by a former Nvidia China executive and listed in Shanghai since December 2025, reported revenue growth of 147% in the first half of 2026. MetaX also listed in Shanghai, Biren debuted in Hong Kong, and Tencent uses Enflame's processors.

## The constraints

China's chip push faces two hard limits. The first is **manufacturing**: without access to the most advanced lithography, domestic foundries produce chips with lower yields and on older processes. The second is **high-bandwidth memory**: domestic HBM supply, led by CXMT and Huawei's own designs, is widely seen as the main cap on how many accelerators China can build. Software maturity is a third, softer limit, although CANN's growth shows it is narrowing.

## Why it matters

For China, the result is a separate AI stack, from chips to frameworks to models, that no longer depends on Nvidia. For the rest of the world, it means Chinese models are increasingly optimised for hardware Western companies cannot easily buy, and Chinese hardware may become an export product: Huawei Cloud planned to open its Ascend clusters to customers outside China from 30 November, a development European buyers will weigh against security and regulatory concerns.

Continue with part 5: [Europe's inference chip start-ups](/news/europe-ai-inference-chips-2026-axelera-fractile-euclyd-vsora-sipearl/).
