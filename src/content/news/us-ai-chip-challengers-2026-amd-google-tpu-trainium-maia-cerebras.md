---
title: "The US challengers to Nvidia in 2026: AMD, Google TPU, AWS Trainium, Microsoft Maia, Cerebras and OpenAI's own chip"
description: "AMD's Helios rack, Google's TPUs, Amazon's Trainium3, Microsoft's Maia 200, OpenAI's Jalapeño, Cerebras' wafer-scale chip and Intel's Crescent Island: who they are for, what they can do and how far they are from challenging Nvidia. Part 3 of our AI hardware series."
date: 2026-12-24T18:20:00+01:00
kind: technology
category: compute
region: us
tags: [AMD, MI455X, Helios, Google TPU, Ironwood, AWS Trainium, Microsoft Maia, OpenAI Jalapeño, Cerebras, Intel, AI hardware series]
sources:
  - https://techcrunch.com/2026/07/23/amd-takes-on-nvidia-with-its-helios-ai-rack-scale-system/
  - https://www.itpro.com/uk/infrastructure/amd-advancing-ai-2026-helios-on-the-rise-with-launch-of-new-instinct-gpus
  - https://www.fierce-network.com/cloud/amds-helios-bets-ai-networking-open-ethernet
  - https://blog.google/products/google-cloud/ironwood-tpu-age-of-inference/
  - https://thenextweb.com/news/google-ironwood-tpu-inference-cloud-next
  - https://aws.amazon.com/ec2/instance-types/trn3/
  - https://blogs.microsoft.com/blog/2026/01/26/maia-200-the-ai-accelerator-built-for-inference/
  - https://openai.com/index/openai-broadcom-jalapeno-inference-chip/
  - https://techcrunch.com/2026/08/25/openais-jalapeno-chip-is-built-for-fast-inference-at-scale-benchmarks-show/
  - https://dealroom.co/news/128936-cerebras-raises-5-55b-in-biggest-us-ipo-of-2026/
  - https://siliconangle.com/2026/04/17/ai-chip-developer-cerebras-systems-files-go-public-amid-rapid-revenue-growth/
  - https://www.tomshardware.com/pc-components/gpus/intel-details-long-awaited-crescent-island-ai-gpu-at-computex-boasts-up-to-480-gb-of-lpddr5x-to-combat-memory-shortages-company-shares-more-details-of-its-xe3p-inference-accelerator-at-computex
tools: [cerebras, groq]
logoDomain: amd.com
image: /images/news/us-ai-chip-challengers-illustration.jpg
imageAlt: "Illustration: one large central chip surrounded by six smaller chips of different shapes, each linked to it by a line, suggesting challengers circling a leader"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "AMD is the only merchant rival with a full rack: Helios, with 72 MI455X GPUs of 432 GB HBM4 each, began shipping at the end of Q3 2026, backed by gigawatt-scale commitments from OpenAI, Meta and Anthropic."
  - "Google, Amazon and Microsoft design their own accelerators (Ironwood TPU, Trainium3, Maia 200) to cut costs in their clouds; Google now also sells TPU capacity to outside labs such as Anthropic."
  - "OpenAI's first chip, Jalapeño, built with Broadcom, is an inference-only design entering service in small volumes at the end of 2026."
  - "Cerebras, with its wafer-sized WSE-3, raised $5.55 billion in the biggest US IPO of 2026 on the back of an inference deal with OpenAI."
  - "Intel's inference GPU Crescent Island is sampling, with launch expected in 2027."
facts:
  - label: "AMD flagship"
    value: "MI455X: 432 GB HBM4; Helios rack of 72 GPUs"
  - label: "Google"
    value: "Ironwood TPU: 4,614 TFLOPS, pods of 9,216 chips"
  - label: "AWS"
    value: "Trainium3: 144 GB HBM3e; 144-chip UltraServer"
  - label: "Microsoft"
    value: "Maia 200: >10 PFLOPS FP4, 216 GB HBM3e, 750 W"
  - label: "OpenAI"
    value: "Jalapeño (with Broadcom), small volumes from late 2026"
  - label: "Cerebras"
    value: "WSE-3: 900,000 cores, 44 GB SRAM; IPO May 2026"
sponsored: false
---

Nvidia's dominance has created a whole industry of challengers. Some sell chips to everyone, some build chips only for their own clouds, and some bet on radically different designs. This third part of our [AI hardware series](/news/ai-hardware-guide-2026-chips-that-run-large-language-models/) looks at the American companies trying to take a share of the market described in [part 2](/news/nvidia-ai-hardware-2026-blackwell-vera-rubin-groq-lpu/).

## AMD: the only full-rack alternative

AMD is the one company selling GPUs to all comers at Nvidia's scale. Its **Instinct MI455X**, launched at the Advancing AI conference in July 2026, uses the new CDNA 5 architecture and carries **432 GB of HBM4**, half as much again as Nvidia's Rubin. More important is **Helios**, AMD's first complete rack: 72 MI455X GPUs, EPYC "Venice" CPUs, Pensando networking and the ROCm software stack. AMD claims Helios offers 15% more AI compute, 50% more memory and 50% more scale-out bandwidth than Nvidia's Vera Rubin NVL72, and says customer shipments began at the end of the third quarter of 2026, ramping through the fourth.

What has changed in 2026 is customer commitment. OpenAI signed a six-gigawatt multi-generation agreement, Meta a six-gigawatt deal, and Anthropic plans two gigawatts of MI450-series GPUs in Helios racks, alongside an AMD investment of up to $5 billion. Microsoft and Oracle are also deploying Helios. AMD's weakness remains software: ROCm has improved, but CUDA still runs most AI code out of the box. Notably, OpenAI's unreleased [GPT-Ada](/news/gpt-ada-explained-gpu-kernels-chip-design-ai-research/) wrote optimised code for AMD's previous MI355X chips, a sign that AI itself may narrow the software gap.

## Google TPU: ten years of custom silicon

Google has designed its Tensor Processing Units since 2015. Its seventh generation, **Ironwood**, the first TPU designed primarily for inference, was announced in April 2025, and Google declared it generally available to cloud customers at Cloud Next in April 2026. Each chip delivers a peak of 4,614 TFLOPS, and a pod links 9,216 liquid-cooled chips for 42.5 exaflops. Google trains and serves Gemini on TPUs and increasingly rents them to others: Anthropic's agreement covers 3.5 gigawatts of TPU capacity in 2027.

At Cloud Next in April 2026, Google previewed its eighth generation and, for the first time, split it in two: the **TPU 8t** for training, designed with Broadcom, and the **TPU 8i** for inference, designed with MediaTek, both on TSMC's 2 nm process for late 2027. The trade-off for customers is software: TPUs are programmed mainly through Google's JAX and XLA rather than CUDA.

## Amazon Trainium3

AWS's **Trainium3**, its first 3 nm chip, has been generally available since December 2025. Each chip has 144 GB of HBM3e with 4.9 TB/s of bandwidth, and a **Trn3 UltraServer** links 144 chips for 362 FP8 petaflops and 20.7 TB of memory. AWS says it serves more than five times as many output tokens per megawatt as Trainium2. Anthropic is the anchor customer, and Amazon Bedrock runs production workloads on the chip. **Trainium4**, announced for late 2026 or early 2027, will support Nvidia's NVLink Fusion, so customers can mix both kinds of chips.

## Microsoft Maia 200

Microsoft's **Maia 200**, unveiled on 26 January 2026, is built purely for inference. Made on TSMC's 3 nm process with more than 140 billion transistors, it delivers over 10 petaflops in FP4 and over 5 petaflops in FP8 within 750 watts, with 216 GB of HBM3e at 7 TB/s and 272 MB of on-chip SRAM. Microsoft claims three times the FP4 performance of Trainium3, FP8 performance above Google's Ironwood and 30% better performance per dollar than the latest hardware in its fleet. It already runs OpenAI models in Azure.

## OpenAI Jalapeño

OpenAI unveiled its first chip, **Jalapeño**, with Broadcom on 24 June 2026. It is a blank-slate inference processor for large language models, made on TSMC's 3 nm process, with OpenAI doing the core design and Broadcom contributing networking and implementation. At Hot Chips in August, OpenAI's hardware lead Richard Ho said deployment would start at the end of 2026 "in very small volumes", with significant volumes in 2027. Jalapeño will not be sold to others; it is OpenAI's way of controlling its inference costs, alongside large purchases from Nvidia, AMD and Cerebras.

## Cerebras: a chip the size of a wafer

**Cerebras** takes the most radical approach. Its **WSE-3** is a single chip covering an entire silicon wafer, with 4 trillion transistors, 900,000 cores and 44 GB of on-chip SRAM. Because the model's working data sits in SRAM next to the cores, Cerebras says it delivers inference up to 15 times faster than GPU systems on popular open models.

The company has shifted to selling inference as a cloud service. In a deal disclosed in January 2026, OpenAI agreed to buy 750 megawatts of Cerebras inference capacity in a deal worth more than $20 billion, and AWS agreed to deploy Cerebras systems in its data centres. In May, Cerebras raised **$5.55 billion** at $185 per share, the biggest US IPO of 2026. Its main risk is dependence on one customer. Groq, a similar SRAM-based inference specialist, now licenses its technology to Nvidia.

## Intel: trying again with inference

Intel cancelled its Falcon Shores GPU as a commercial product and now focuses on **Crescent Island**, an inference GPU based on its Xe3P architecture. It uses cheaper LPDDR5X memory instead of HBM, 160 GB in the reference design and up to 480 GB in partner versions, in an air-cooled 350-watt card. The chip is sampling, with launch reportedly slipping toward 2027. A rack-scale design, **Jaguar Shores**, is planned for training later.

## How the challengers compare

| Company | Chip | Sold to | Focus | Memory per chip |
|---|---|---|---|---|
| AMD | MI455X / Helios | Everyone | Training and inference | 432 GB HBM4 |
| Google | Ironwood TPU | Google Cloud customers | Inference (8t/8i from 2027) | 192 GB HBM3e |
| Amazon | Trainium3 | AWS customers | Training and inference | 144 GB HBM3e |
| Microsoft | Maia 200 | Azure (internal) | Inference | 216 GB HBM3e |
| OpenAI | Jalapeño | OpenAI only | Inference | Not disclosed |
| Cerebras | WSE-3 | Cloud and systems | Fast inference | 44 GB on-chip SRAM |
| Intel | Crescent Island | Everyone (2027) | Inference | 160–480 GB LPDDR5X |

## What it means

No single challenger threatens Nvidia's position in training. But together they are reshaping inference, where cost per token matters more than flexibility, and where the biggest buyers can design chips for their own models. For customers in Europe, more competition means more choice in the cloud, though most of these chips are only available through American providers.

Continue with part 4: [China's AI chips](/news/china-ai-chips-2026-huawei-ascend-cambricon-hygon-kunlunxin/).
