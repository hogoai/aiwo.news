---
title: "Nvidia's AI hardware in 2026: from Blackwell to Vera Rubin and the Groq LPU"
description: "How Nvidia's data-centre platform works in 2026: the Vera Rubin NVL72 rack, the Groq 3 LPU it licensed for fast inference, the CUDA software moat and the pressures from China, memory prices and its own customers. Part 2 of our AI hardware series."
date: 2026-12-24T18:10:00+01:00
kind: technology
category: compute
region: us
tags: [Nvidia, Vera Rubin, Blackwell, Groq, LPU, CUDA, NVLink, HBM4, AI hardware series]
sources:
  - https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/
  - https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidias-seven-chip-vera-rubin-platforms-turns-the-data-center-into-an-ai-factory
  - https://aimultiple.com/accelerated-computing
  - https://semiengineering.com/can-gpus-continue-to-dominate-ai-compute/
  - https://techcrunch.com/2025/12/24/nvidia-acquires-ai-chip-challenger-groq-for-20b-report-says/
  - https://www.techrepublic.com/article/news-nvidia-licenses-groq-ai-inference-technology-in-20b-deal/
  - https://www.tmtpost.com/7926538.html
  - https://www.tweaktown.com/news/114771/nvidia-stops-shipping-licensed-hopper-ai-chips-including-h200-to-china/index.html
tools: [groq]
logoDomain: nvidia.com
image: /images/news/nvidia-vera-rubin-groq-lpu-illustration.jpg
imageAlt: "Illustration: a tall server rack of 72 green GPU trays beside a narrower rack of small bright inference chips, joined by a thick bundle of interconnect lines"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Nvidia takes about 85% of AI processor revenue; its data-centre business brought in $193.5 billion in fiscal 2026."
  - "Vera Rubin, in full production since the second half of 2026, pairs 72 Rubin GPUs with 288 GB of HBM4 each and 36 Vera CPUs in one liquid-cooled rack."
  - "The platform's seventh chip is the Groq 3 LPU, built on technology Nvidia licensed from Groq in a deal reported at $20 billion; it uses fast on-chip SRAM to speed up token generation."
  - "Nvidia's real moat is the combination of CUDA software, NVLink interconnect and complete rack-scale systems, not the GPU alone."
  - "Pressures are rising: Nvidia stopped shipping licensed H200 chips to China, memory shortages raise costs, and its largest customers design their own chips."
facts:
  - label: "Current platform"
    value: "Vera Rubin NVL72 (production since H2 2026)"
  - label: "Rubin GPU"
    value: "288 GB HBM4, up to 22 TB/s, 50 PFLOPS NVFP4"
  - label: "NVL72 rack"
    value: "72 GPUs, 36 Vera CPUs, 20.7 TB HBM4"
  - label: "Inference add-on"
    value: "Groq 3 LPX: 256 LPUs, 128 GB SRAM per rack"
  - label: "Market share"
    value: "~85% of AI processor revenue (Morgan Stanley)"
  - label: "Next"
    value: "Rubin Ultra (2027), then Feynman"
sponsored: false
---

No company is as central to AI hardware as Nvidia. Morgan Stanley estimated in March 2026 that it takes about 85% of AI processor revenue, and its data-centre business brought in $193.5 billion in its 2026 fiscal year. This second part of our [AI hardware series](/news/ai-hardware-guide-2026-chips-that-run-large-language-models/) explains what Nvidia sells today, why its position is so hard to attack, and where it is vulnerable.

## From a chip to a rack

Nvidia no longer really sells chips. Its main product is a complete, liquid-cooled rack in which 72 GPUs behave like one giant accelerator. The Blackwell generation (B200, then Blackwell Ultra in the GB300 NVL72) still makes up much of the installed base in 2026. Its successor, **Vera Rubin**, was unveiled at CES in January 2026 and is now in full production, with racks running at CoreWeave, Google Cloud, Microsoft Azure, Oracle Cloud and Nebius.

According to Nvidia's specifications:

| | Rubin GPU | Vera Rubin Superchip | Vera Rubin NVL72 rack |
|---|---|---|---|
| Configuration | 1 GPU | 2 GPUs + 1 Vera CPU | 72 GPUs + 36 Vera CPUs |
| HBM4 memory | 288 GB | 576 GB | 20.7 TB |
| Memory bandwidth | up to 22 TB/s | up to 44 TB/s | up to 1,580 TB/s |
| Low-precision compute | 50 PFLOPS (NVFP4) | | |
| NVLink 6 bandwidth | 3.6 TB/s per GPU | | 260 TB/s |

Nvidia describes Vera Rubin as a platform of **seven chips**: the Rubin GPU, the Vera CPU with custom Arm cores, the NVLink 6 switch, the ConnectX-9 network card, the BlueField-4 data processor, Spectrum-X Ethernet switches with co-packaged optics, and the Groq 3 LPU. Designing all of them together lets Nvidia optimise the whole system, from memory to network, for one workload: generating tokens.

## The Groq 3 LPU: buying speed for inference

The most surprising part of Vera Rubin came from outside. On 24 December 2025 Nvidia signed a non-exclusive licensing agreement with Groq, an inference chip start-up founded by creators of Google's TPU, and hired its founder Jonathan Ross, president Sunny Madra and other engineers. CNBC reported the deal at about $20 billion, which would make it Nvidia's largest ever; Groq remains an independent company and still sells its own cloud service.

The reason is the decode problem described in [part 1](/news/ai-hardware-guide-2026-chips-that-run-large-language-models/): generating each token requires reading the model from memory, so speed depends on memory bandwidth. GPUs hold models in large but comparatively slow HBM. Groq's LPU (Language Processing Unit) does the opposite and keeps data in very fast on-chip SRAM. Each **Groq 3 LPU** carries roughly 500 MB of SRAM with about 80 TB/s of bandwidth, and Nvidia's **Groq 3 LPX** rack combines 256 of them, with 128 GB of SRAM and 40 PB/s of memory bandwidth.

In the combined design, Rubin GPUs handle the memory-hungry parts of a request, while LPUs speed up latency-sensitive decoding. Nvidia claims that a Vera Rubin NVL72 paired with LPX racks delivers 35 times the inference performance per watt of Blackwell for trillion-parameter models. These are Nvidia's own figures and have not been independently confirmed.

Nvidia also sells a separate **Vera CPU rack** with 256 liquid-cooled CPUs, aimed at AI agents that need ordinary processors for browsing, tool calls and sandboxed code.

## The real moat: CUDA, NVLink and systems

Competitors can match Nvidia's chips on some numbers: AMD's MI455X has more memory than Rubin, and Google's TPUs scale to larger pods. Nvidia's lead rests on three things together:

- **CUDA**, nearly twenty years of programming tools and libraries that most AI software is written for first;
- **NVLink**, the interconnect that turns 72 GPUs into one scale-up domain;
- **complete systems**, delivered by Taiwanese server makers on a yearly cadence.

Nvidia is extending that moat into software and models. In September it agreed to buy [Hugging Face](/news/nvidia-acquires-hugging-face/), the main hub for open AI models, promising to keep it vendor-neutral.

## Where Nvidia is under pressure

**China.** Nvidia was cleared to sell older H200 chips to approved Chinese customers in late 2025, but sales stayed small. In November Colette Kress, then interim chief executive, told analysts that Nvidia was "no longer shipping licensed Hopper data center products to China". Its share of China's data-centre AI chips fell to 34% in the first half of 2026, according to IDC (see [part 4](/news/china-ai-chips-2026-huawei-ascend-cambricon-hygon-kunlunxin/)).

**Custom chips.** Google, Amazon, Microsoft, Meta and OpenAI all design accelerators for their own data centres; together, custom chips already exceed 10% of AI processor revenue ([part 3](/news/us-ai-chip-challengers-2026-amd-google-tpu-trainium-maia-cerebras/)).

**Memory and power.** Every Rubin GPU needs HBM4, and the global memory shortage pushes up costs across Nvidia's range, from data-centre racks to its desktop DGX Spark ([part 6](/news/local-llm-hardware-2026-rtx-dgx-spark-mac-studio-strix-halo/)).

**Governance.** The company went through an unusual leadership crisis in November, when Jensen Huang [resigned](/news/jensen-huang-resigns-nvidia-ceo/) and was [reinstated](/news/nvidia-reinstates-jensen-huang/) eleven days later.

## Why it matters for Europe

Most of Europe's new AI factories and the planned EU gigafactories are built on Nvidia hardware, so Nvidia's pricing and allocation decisions directly shape European compute capacity. At the same time, European start-ups are deliberately targeting inference, the area where the Groq deal shows even Nvidia saw a gap ([part 5](/news/europe-ai-inference-chips-2026-axelera-fractile-euclyd-vsora-sipearl/)).

## What comes next

Nvidia has committed to a yearly cadence. **Rubin Ultra** is due in 2027 with much larger memory per package, followed by the **Feynman** generation. The key question for 2027 is not whether Nvidia stays the leader, but how much of the fast-growing inference market it can keep as cheaper, specialised chips arrive.

Continue with part 3: [the US challengers](/news/us-ai-chip-challengers-2026-amd-google-tpu-trainium-maia-cerebras/).
