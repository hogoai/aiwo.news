---
title: "Ai2 releases Olmicro, five fully open small models for AI research"
description: "The Seattle non-profit published models from 275 million to 2.7 billion parameters together with training data, code and 1,707 intermediate checkpoints."
date: 2026-12-01
category: models
region: us
tags: [Ai2, open source, small models]
sources:
  - https://www.unite.ai/?p=539030
  - https://letsdatascience.com/news/ai2-releases-olmicro-five-fully-open-small-hybrid-language-m-d4657393
logoDomain: allenai.org
sponsored: false
---

The Allen Institute for AI (Ai2), a non-profit research institute founded by the late Microsoft co-founder Paul Allen, has released Olmicro, a suite of five small base language models designed for research on modest hardware.

## What's included

- **Five sizes:** 275M, 450M, 810M, 1.4B and 2.7B parameters, all trained with the same recipe.
- **Fully open:** besides the model weights, Ai2 is publishing the training data, code, evaluation results and 1,707 intermediate checkpoints, so researchers can study how models change during training.
- **Hybrid architecture:** most layers use a recurrent design (Gated DeltaNet) combined with a smaller share of full-attention layers. Ai2 estimates the largest model needs about 1.55 GiB of memory for a 65,536-token context, compared with 7.5 GiB for a comparable all-attention model.
- **Long context:** every model supports up to 64K tokens.

Ai2 presents Olmicro as a modern successor to Pythia, a widely used research suite from 2023 whose largest model only handles 2,048 tokens of context. Olmicro is the first of four releases in Ai2's week-long "Beyond the Model" series.

## Why it matters

Most leading models are too large, and too closed, for university labs to study in detail. Small, fully documented models with complete training histories let researchers investigate how capabilities emerge, which matters for both academic science and AI safety research.
