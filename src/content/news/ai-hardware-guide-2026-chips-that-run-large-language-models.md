---
title: "AI hardware in 2026: the chips that train and run large language models"
description: "A guide to the hardware behind AI in Europe, the US and China: training versus inference, why memory and interconnect matter more than raw FLOPS, who builds what, and where the market is heading. The first part of our six-part AI hardware series."
date: 2026-12-24T18:00:00+01:00
kind: technology
category: compute
region: global
tags: [AI hardware, AI chips, GPU, ASIC, NPU, HBM, inference, Nvidia, AMD, Huawei Ascend, AI hardware series]
sources:
  - https://aimultiple.com/accelerated-computing
  - https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/
  - https://www.thestandard.com.hk/innovation/article/345296/Nvidias-China-AI-chip-share-falls-as-Huawei-closes-gap-report-finds
  - https://sifted.eu/articles/european-chips-funding-almost-quadruples-as-investors-back-nvidias-inference-challengers/
  - https://www.tomshardware.com/tech-industry/artificial-intelligence/inside-the-ai-accelerator-arms-race-amd-nvidia-and-hyperscalers-commit-to-annual-releases-through-the-decade
  - https://www.theregister.com/a/5300622
  - https://www.tweaktown.com/news/114771/nvidia-stops-shipping-licensed-hopper-ai-chips-including-h200-to-china/index.html
tools: [groq, cerebras]
logoDomain: aiwo.news
image: /images/news/ai-hardware-guide-2026-illustration.jpg
imageAlt: "Illustration: three clusters of chip tiles labelled by colour for Europe, the United States and China, connected to a central memory stack by glowing interconnect lines"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Training builds a model once; inference runs it billions of times. Inference is now where most new chips compete, and where Nvidia faces the most competition."
  - "For large language models, memory capacity, memory bandwidth and the size of the scale-up domain often matter more than peak FLOPS."
  - "Nvidia still takes about 85% of AI processor revenue (Morgan Stanley, March 2026), but custom chips from Google, Amazon, Microsoft and OpenAI already exceed 10%."
  - "In China, export controls have pushed Nvidia's share of data-centre AI chips down to 34% in the first half of 2026, with Huawei's Ascend leading the domestic replacement."
  - "Europe is betting on inference start-ups: its chip companies raised €3.25 billion in 2026, almost four times 2025."
facts:
  - label: "Market leader"
    value: "Nvidia, ~85% of AI processor revenue (Mar 2026)"
  - label: "Flagship GPUs"
    value: "Nvidia Rubin (288 GB HBM4), AMD MI455X (432 GB HBM4)"
  - label: "China's leader"
    value: "Huawei Ascend 950 series"
  - label: "Europe's bet"
    value: "Inference chips: Axelera, Fractile, Euclyd, VSORA"
  - label: "Biggest constraint"
    value: "Memory (HBM, DRAM) supply and electricity"
  - label: "Series"
    value: "Part 1 of 6"
sponsored: false
---

Every answer from ChatGPT, DeepSeek or Mistral's Le Chat is computed on specialised hardware in a data centre, and in 2026 that hardware decides more than ever who can build AI and what it costs. This guide is the first of six articles on the chips behind large language models. It explains the basic ideas, maps the main companies in the United States, China and Europe, and links to the detailed parts of the series.

For the engineering background on how GPUs, NPUs and ASICs differ inside, see our explainer [GPU vs NPU vs ASIC: the architecture of AI computing](/news/gpu-npu-asic-architecture-ai-computing/).

## The AI hardware series

1. **AI hardware in 2026** (this article): the basics and the market map
2. [Nvidia: from Blackwell to Vera Rubin and the Groq LPU](/news/nvidia-ai-hardware-2026-blackwell-vera-rubin-groq-lpu/)
3. [The US challengers: AMD, Google TPU, AWS Trainium, Microsoft Maia, Cerebras and OpenAI's own chip](/news/us-ai-chip-challengers-2026-amd-google-tpu-trainium-maia-cerebras/)
4. [China: Huawei Ascend, Cambricon and the domestic chip push](/news/china-ai-chips-2026-huawei-ascend-cambricon-hygon-kunlunxin/)
5. [Europe: the inference chip start-ups](/news/europe-ai-inference-chips-2026-axelera-fractile-euclyd-vsora-sipearl/)
6. [Running open models yourself: local LLM hardware](/news/local-llm-hardware-2026-rtx-dgx-spark-mac-studio-strix-halo/)

## Training and inference are different jobs

**Training** builds a model. Thousands of chips process trillions of words for weeks, and they constantly exchange results with each other. Training rewards raw compute, fast links between chips and a mature software stack. This is where Nvidia's position is strongest.

**Inference** runs a finished model to answer requests. It happens billions of times a day, so its cost scales with every user. Inference itself has two phases. **Prefill** reads the prompt and is compute-heavy. **Decode** generates the answer token by token and is limited mostly by how fast the chip can read the model's weights from memory. That is why new inference chips put so much effort into memory: large on-chip SRAM, memory built into the processor, or simply more high-bandwidth memory.

Most new chip designs of 2026, from Microsoft's Maia 200 to OpenAI's Jalapeño and almost every European start-up, target inference rather than training.

## Four things that matter more than FLOPS

**1. Memory capacity.** A model must fit in memory. Nvidia's Rubin GPU carries 288 GB of HBM4 and AMD's MI455X 432 GB. Big mixture-of-experts models with long context windows need many chips just to hold their weights and their key-value cache.

**2. Memory bandwidth.** During decode, speed is set largely by bandwidth: Nvidia quotes up to 22 TB/s for one Rubin GPU. On a desktop, the same rule explains why a 1,792 GB/s graphics card generates text far faster than a 273 GB/s mini-PC with more memory.

**3. The scale-up domain.** Frontier models are split across many chips that must behave like one. Nvidia's NVL72 rack links 72 GPUs, AWS's Trainium3 UltraServer 144 chips, Google's Ironwood pod 9,216 TPUs and Huawei's Atlas 950 SuperPoD up to 8,192 Ascend chips. The bigger and faster this domain, the larger the model that can be served efficiently.

**4. Software.** Nvidia's CUDA has almost two decades of libraries and tools behind it. Rivals offer AMD's ROCm, Google's JAX and XLA, AWS Neuron and Huawei's open-source CANN. A chip that is fast on paper is worth little if popular models do not run well on it.

A word of caution on headline numbers: vendors quote peak performance at different precisions (FP4, FP8, BF16), sometimes with sparsity, so figures are rarely comparable directly.

## The market map

| Region | Company | Flagship in 2026 | Type | Status |
|---|---|---|---|---|
| US | Nvidia | Vera Rubin NVL72, Groq 3 LPX | GPU + inference LPU | In production |
| US | AMD | Instinct MI455X, Helios rack | GPU | Shipping from Q3 2026 |
| US | Google | TPU Ironwood; TPU 8t/8i announced | ASIC | Ironwood generally available |
| US | Amazon | Trainium3 | ASIC | Generally available |
| US | Microsoft | Maia 200 | ASIC (inference) | In Azure since January 2026 |
| US | Cerebras | WSE-3 | Wafer-scale chip | Inference cloud, listed since May 2026 |
| US | OpenAI | Jalapeño (with Broadcom) | ASIC (inference) | Small volumes from late 2026 |
| US | Intel | Crescent Island | GPU (inference) | Sampling, launch expected 2027 |
| China | Huawei | Ascend 950PR/950DT, Atlas 950 SuperPoD | NPU | In commercial use |
| China | Cambricon, Hygon, Kunlunxin, T-Head | Domestic accelerators | ASIC / GPU-like | Shipping in China |
| China | Moore Threads, MetaX, Biren, Enflame | Domestic GPUs | GPU | Shipping in China |
| Europe | Axelera AI | Europa | Inference ASIC | Shipping since September 2026 |
| Europe | Fractile, Euclyd, VSORA | Inference chips | ASIC | First chips 2026–2027 |
| Europe | SiPearl | Rhea1 | Server CPU | First deliveries in 2026 |

## Where the money is

Nvidia dominates. Morgan Stanley estimated in March 2026 that it took about 85% of AI processor revenue, with custom ASICs above 10% and AMD below 5%. The fastest-growing challenge comes from Nvidia's own biggest customers: Google, Amazon, Microsoft, Meta and now OpenAI design chips for their own data centres, usually with partners such as Broadcom or MediaTek.

China is a separate market. US export rules and Beijing's push for self-reliance cut Nvidia's share of Chinese data-centre AI chips to 34% in the first half of 2026, according to IDC, and Nvidia said in November that it had stopped shipping its licensed H200 chips to China. Huawei leads the domestic alternatives.

Europe has no chip that competes with Nvidia in training, but investors are funding inference challengers: European chip start-ups raised €3.25 billion in equity in 2026, according to Sifted, almost four times the €827 million of 2025.

## The bottlenecks: memory and power

Two constraints shape everything in this series. The first is memory. AI accelerators consume a growing share of the world's DRAM and high-bandwidth memory, which has pushed up prices of everything from graphics cards to desktop AI boxes: Nvidia's DGX Spark costs $6,950 at the end of 2026, nearly 75% more than at launch. The second is electricity. A single rack of current GPUs draws well over 100 kilowatts, and in Europe grid connections are often a bigger obstacle than chip supply, as our [map of Europe's AI compute](/news/europe-ai-compute-map-supercomputers-ai-factories-gigafactories/) shows. Cooling is the third piece; we covered it in our article on [liquid cooling in AI data centres](/news/ai-data-centre-liquid-cooling-power-density-heat-reuse/).

## What to watch in 2027

- **Volume ramps:** Nvidia's Rubin and AMD's Helios ship in volume, and their real cost per token will show who wins the next round.
- **Inference-only chips:** OpenAI's Jalapeño, Google's TPU 8i, Intel's Crescent Island and Europe's first start-up chips all reach customers.
- **China's next step:** Huawei's Ascend 960 is due in 2027, and domestic memory supply will decide how many chips China can build.

Continue with part 2: [Nvidia's AI hardware in 2026](/news/nvidia-ai-hardware-2026-blackwell-vera-rubin-groq-lpu/).
