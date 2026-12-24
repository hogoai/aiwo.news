---
title: "Running open models yourself in 2026: RTX 5090, RTX PRO 6000, DGX Spark, Mac Studio or Strix Halo?"
description: "A practical guide to local LLM hardware: why memory size decides which model fits and memory bandwidth decides how fast it runs, what the main machines cost after the 2026 memory shortage, and which one suits which job. Part 6 of our AI hardware series."
date: 2026-12-24T18:50:00+01:00
kind: technology
category: compute
region: global
tags: [local LLM, RTX 5090, RTX PRO 6000, DGX Spark, Mac Studio, M5 Ultra, Ryzen AI Max, Strix Halo, open-weight models, AI hardware series]
sources:
  - https://www.digitalapplied.com/blog/best-hardware-run-local-ai-models-2026-price-brackets-guide
  - https://www.digitalapplied.com/blog/dgx-spark-vs-m5-max-vs-rtx-6000-blackwell-local-ai-2026
  - https://www.theregister.com/a/5300622
  - https://www.tomshardware.com/desktops/mini-pcs/nvidia-dgx-spark-gets-18-percent-price-increase-as-memory-shortages-bite-founders-edition-now-usd4-699-up-from-usd3-999
  - https://hwbusters.com/news/nvidia-dgx-spark-64gb-arrives-at-4999-as-the-128gb-model-jumps-to-6950/
  - https://www.apple.com/my/newsroom/2026/08/apple-introduces-mac-studio-with-m5-max-and-m5-ultra/
  - https://www.digitaltrends.com/computing/apples-new-mac-studio-is-a-serious-ai-machine-and-you-can-cluster-four-of-them-together/
  - https://computingforgeeks.com/dgx-spark-vs-strix-halo-vs-mac-studio/
  - https://millionminer.com/news/best-local-ai-machines
  - https://www.guru3d.com/story/geforce-rtx-5090-street-prices-in-eu-now-exceed/
tools: [hugging-face]
logoDomain: aiwo.news
image: /images/news/local-llm-hardware-illustration.jpg
imageAlt: "Illustration: a desk with a tower PC, a small square mini-PC and a compact desktop box, each with a bar showing memory size and a faster or slower stream of tokens"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Two numbers decide local LLM performance: memory capacity (which model fits) and memory bandwidth (how fast it generates text)."
  - "A 70-billion-parameter model at 4-bit precision needs about 35 GB, more than the 32 GB of an RTX 5090; 128 GB machines such as DGX Spark, Strix Halo and Mac Studio fit much larger models but generate more slowly."
  - "The 2026 memory shortage has pushed prices up sharply: the 128 GB DGX Spark rose from $3,999 at launch to $6,950, and RTX PRO 6000 listings reached $12,000 to $14,500."
  - "Apple's Mac Studio with M5 Ultra offers up to 512 GB of unified memory at 1.2 TB/s, the largest single-box option for very big open models."
  - "For serving many users or an API, discrete GPUs with server software such as vLLM remain the best choice; for one person running large models, unified-memory machines are simpler."
facts:
  - label: "Rule of thumb"
    value: "~0.5 GB per billion parameters at 4-bit, plus context"
  - label: "Fastest single card"
    value: "RTX 5090 / RTX PRO 6000: 1,792 GB/s"
  - label: "Largest single box"
    value: "Mac Studio M5 Ultra: up to 512 GB"
  - label: "CUDA mini-PC"
    value: "DGX Spark: 128 GB, 273 GB/s, $6,950"
  - label: "Cheapest 128 GB"
    value: "Ryzen AI Max+ 395 mini-PCs, ~$3,500–3,700"
  - label: "Market factor"
    value: "DRAM shortage, expected to last into 2028"
sponsored: false
---

Open-weight models from Alibaba, DeepSeek, Mistral, Google and others are now good enough that many developers and companies want to run them on their own hardware, for privacy, cost control or independence from cloud providers. This final part of our [AI hardware series](/news/ai-hardware-guide-2026-chips-that-run-large-language-models/) moves from data centres to the desk and explains what hardware you need.

## The two numbers that matter

**Memory capacity decides which model fits.** A model's weights must sit in the memory of your GPU or unified-memory system. A useful rule of thumb: at 4-bit quantisation, a model needs roughly half a gigabyte per billion parameters, plus room for the context. A 27-billion-parameter model therefore needs around 16–20 GB, and a 70-billion-parameter model about 35 GB, which already exceeds the 32 GB of an RTX 5090.

**Memory bandwidth decides how fast it runs.** When a model generates text, it reads its weights for every token, so speed is set mainly by bandwidth, not by advertised TOPS. The RTX 5090 and RTX PRO 6000 move 1,792 GB/s, Apple's M5 Max up to 614 GB/s, and Nvidia's DGX Spark 273 GB/s. That is why a graphics card can generate several times faster than a mini-PC with four times as much memory, as long as the model fits.

## The main options

US list or typical prices at the end of 2026; European prices are often higher, and the memory shortage keeps them volatile.

| Machine | Memory | Bandwidth | Price (USD) | Best for |
|---|---|---|---|---|
| Nvidia GeForce RTX 5090 | 32 GB GDDR7 | 1,792 GB/s | launched at $1,999; street prices far higher in 2026 | Fast inference on models up to ~30B |
| Nvidia RTX PRO 6000 Blackwell | 96 GB GDDR7 | 1,792 GB/s | ~$8,500 at launch; $12,000–14,500 listings in mid-2026 | Fast inference on ~70B models, fine-tuning |
| Nvidia DGX Spark (GB10) | 128 GB unified | 273 GB/s | $6,950 (128 GB); from $4,999 (64 GB, partners) | CUDA development, large models, long-running agents |
| AMD Ryzen AI Max+ 395 mini-PCs | 128 GB unified | 256 GB/s | ~$3,500–3,700 (Nov 2026 survey) | Cheapest 128 GB, Windows or Linux |
| Apple Mac Studio M5 Max | up to 128 GB unified | up to 614 GB/s | from $2,499 | Efficient all-rounder for models up to ~70B |
| Apple Mac Studio M5 Ultra | up to 512 GB unified | 1.2 TB/s | from $5,499 | Very large open models in one box |

### Graphics cards

The **RTX 5090** is the fastest consumer option. In one October 2026 test with a 27B model at 4-bit, it and the RTX PRO 6000 generated around 75 tokens per second, against roughly 46–50 for an M5 Ultra Mac Studio and 18 for a Strix Halo system. Its limit is memory: models above about 30 billion parameters require two cards or aggressive quantisation. It has also become hard to buy: the memory shortage pushed street prices in Germany above €5,000 at times in 2026, well over the $1,999 launch price, before some easing toward the end of the year.

The **RTX PRO 6000 Blackwell** has the same bandwidth with 96 GB of memory, enough for 70B-class models at good speed, but its price rose more than 50% during the shortage.

### Unified-memory machines

**Nvidia's DGX Spark** is a small box built around the GB10 Grace Blackwell chip with 128 GB of unified memory and the full CUDA software stack. It is the easiest way to develop for Nvidia data-centre hardware at a desk, and two units can be linked. It is also the clearest example of the memory shortage: launched at $3,999 in October 2025, it rose to $4,699 in February 2026 and to **$6,950** in October, when Nvidia added a **64 GB version from $4,999** through partners such as Acer, ASUS, Dell, Gigabyte, HP and MSI. Nvidia says the 64 GB model handles models of up to 100 billion parameters and targets the 26–35B range for everyday agent work. Its low bandwidth makes it slower than a graphics card for chat.

**AMD's Ryzen AI Max+ 395** ("Strix Halo") mini-PCs offer 128 GB of shared memory for the lowest price and run Windows or Linux, but software support for AMD's integrated GPU is less mature than CUDA or Apple's MLX.

**Apple's Mac Studio**, refreshed on 25 August 2026, is popular for local AI because of its large, fast unified memory and low power draw. The M5 Max version offers up to 128 GB at 614 GB/s from $2,499. The **M5 Ultra** starts at $5,499 and scales to 512 GB at 1.2 TB/s; the 512 GB configuration arrived in late October. That makes it the only single desktop that can hold the largest open mixture-of-experts models, and Apple supports clustering several units.

## Which one for which job?

- **One developer, chat and coding with mid-size models:** an RTX 5090 PC or a Mac Studio M5 Max.
- **Large models on a desk, maximum memory:** a Mac Studio M5 Ultra.
- **Building software for Nvidia servers:** DGX Spark.
- **Lowest cost per gigabyte:** a Ryzen AI Max+ 395 mini-PC, if you are comfortable with Linux tooling.
- **Serving a team or selling an API:** workstations or servers with discrete GPUs (RTX PRO 6000 or data-centre GPUs) running serving software such as vLLM, which handles many simultaneous requests far better than unified-memory boxes. For this use, renting GPUs in a European cloud can be cheaper than buying while prices are high.

Popular software includes Ollama, LM Studio and llama.cpp for single users, vLLM for serving, and Apple's MLX on Macs. Models themselves come mostly from [Hugging Face](/tools/hugging-face/).

## Should you buy now?

Memory makers warn that supply will stay tight into 2028, so prices may not fall soon, although graphics card prices eased slightly in December. The good news is on the model side: open models in the 27–35B range now handle many coding and research tasks that needed much larger models a year ago, which lowers the hardware you actually need.

This concludes our six-part series. Start again with the overview: [AI hardware in 2026](/news/ai-hardware-guide-2026-chips-that-run-large-language-models/).
