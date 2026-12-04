---
title: "Black Forest Labs releases FLUX 3 Image Klein, a 5.6B open image model that runs on consumer GPUs"
description: "The German lab's new open-weights model generates and edits images at up to 4K, accepts up to 10 reference images and runs on graphics cards with as little as 8GB of memory."
date: 2026-10-15
category: models
region: europe
tags: [Black Forest Labs, FLUX, image generation, open source, Germany]
sources:
  - https://www.unite.ai/new-5-6b-parameter-flux-3-image-klein-debuts-as-open-weights-release/
  - https://www.technobezz.com/news/black-forest-labs-flux-image-klein-parameters
  - https://cryptobriefing.com/black-forest-labs-flux-3-image-klein/
  - https://rits.shanghai.nyu.edu/ai/black-forest-labs-unveils-flux-3-a-multimodal-image-video-audio-and-action-model/
tools: [flux]
logoDomain: bfl.ai
keyPoints:
  - "FLUX 3 Image Klein is a 5.6B-parameter open-weights model for image generation and editing."
  - "It outputs up to 4K, accepts up to 10 reference images and runs on GPUs with as little as 8GB of memory."
  - "Free commercial use for teams under $5 million revenue; API from $0.009 per image."
  - "It is part of BFL's multimodal FLUX 3 family, which also covers video."
facts:
  - label: "Company"
    value: "Black Forest Labs, Freiburg"
  - label: "Released"
    value: "15 October 2026"
  - label: "Parameters"
    value: "5.6 billion"
  - label: "Resolution"
    value: "Up to 4K"
  - label: "Hardware"
    value: "From 8GB VRAM (INT8)"
  - label: "Licence"
    value: "Free under $5M revenue"
sponsored: false
---

Black Forest Labs (BFL), the Freiburg-based company behind the FLUX image models, released FLUX 3 Image Klein on 15 October. The 5.6-billion-parameter model generates and edits images and, crucially, comes with downloadable weights that developers can run on their own hardware.

## Key features

- **Size:** 5.6 billion parameters, small enough to run locally.
- **Tasks:** text-to-image generation, image editing and multi-reference generation with up to 10 reference images, useful for keeping products, characters or styles consistent.
- **Resolution:** native output up to 4K, plus pixel-level editing and bounding boxes to control where elements appear or to limit edits to a region.
- **Hardware:** BFL says a quantised INT8 version runs through ComfyUI or Diffusers on Nvidia GeForce RTX cards with as little as 8GB of video memory.
- **Speed:** with the distilled INT8 model, BFL reports about four seconds for a one-megapixel image on an RTX 5090 and under nine seconds on an RTX 4070.
- **API:** for those who prefer not to self-host, BFL's API starts at $0.009 per image at 1K resolution.

## Licensing: free for smaller businesses

According to reports on the release, BFL allows free commercial use of Klein for teams with annual revenue below $5 million. Larger companies need a commercial licence for self-hosting. This tiered approach tries to balance BFL's "open core" strategy with the need to earn revenue from enterprise customers.

## Performance claims

In its internal evaluations, BFL says Klein ranks first in text-to-image generation, multi-reference generation and image editing compared with larger open-weights models, and also rates above several closed models in its comparison. As with all company-run benchmarks, independent tests will be needed to confirm these results.

BFL says it filtered training data to limit exposure to harmful content, applied targeted fine-tuning to suppress harmful behaviour and red-teamed the released checkpoints before publication.

## Part of the multimodal FLUX 3 family

Klein is a smaller, open member of FLUX 3, which BFL unveiled in July 2026. FLUX 3 is a multimodal model that learns jointly from images, video and audio, and the company says Klein benefits from those shared learnings: images contribute spatial detail, video adds motion and physical dynamics, and audio adds information about events.

It is the second open-weights release from the FLUX 3 family. In September, BFL released FLUX 3 Action, a 7-billion-parameter open model that predicts motor commands for robots, simulators and games, a sign that the company is expanding from images into physical AI.

## A European success story

Founded in August 2024 by researchers who helped create the original Stable Diffusion models, BFL has become one of Europe's most important AI companies. Its FLUX models are widely used through its own API and by partner platforms, and are a popular choice for developers who need image generation inside their own products.

## Why it matters

Klein lowers the barrier to high-quality image generation for developers and small companies in particular: a model that runs on a mid-range gaming GPU, with free commercial use for small teams, makes it possible to build products without relying on a US or Chinese API. For European businesses concerned about data protection, the option to keep everything on their own hardware is a real advantage.

## What to watch

- Independent quality comparisons with open image models from China and the US.
- Further open releases from the FLUX 3 family, which BFL says will follow.
