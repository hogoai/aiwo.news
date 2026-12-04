---
title: "Ai2 releases Olmicro, five fully open small models for AI research"
description: "The Seattle non-profit published models from 275 million to 2.7 billion parameters together with training data, code and 1,707 intermediate checkpoints."
date: 2026-12-01
updated: 2026-12-04
category: models
region: us
tags: [Ai2, open source, small models]
sources:
  - https://huggingface.co/blog/allenai/olmicro
  - https://www.unite.ai/?p=539030
  - https://letsdatascience.com/news/ai2-releases-olmicro-five-fully-open-small-hybrid-language-m-d4657393
  - https://ai-tldr.dev/releases/ai2-olmicro/
logoDomain: allenai.org
keyPoints:
  - "Five base models from 275 million to 2.7 billion parameters, all trained with the same recipe."
  - "Everything is open: weights, training data, code, evaluations and 1,707 intermediate checkpoints."
  - "A hybrid design (80% recurrent Gated DeltaNet layers, 20% attention) cuts long-context memory by roughly four-fifths."
  - "Ai2 positions the suite as a modern successor to Pythia for research on modest hardware."
facts:
  - label: "Developer"
    value: "Allen Institute for AI (Ai2), Seattle"
  - label: "Released"
    value: "30 November 2026"
  - label: "Model sizes"
    value: "275M, 450M, 810M, 1.4B, 2.7B"
  - label: "Context window"
    value: "Up to 64K tokens"
  - label: "Checkpoints"
    value: "1,707 intermediate checkpoints"
  - label: "Licence"
    value: "Fully open (weights, data, code)"
sponsored: false
---

The Allen Institute for AI (Ai2), the Seattle non-profit founded by the late Microsoft co-founder Paul Allen, has released **Olmicro**, a suite of five small base language models built specifically for research on modest hardware. The release, published on 30 November, is the first of four in Ai2's week-long "Beyond the Model" series of open research artifacts.

Unlike most "open" models, which publish only final weights, Olmicro comes with everything needed to reproduce and study the training process: the training data, the code, evaluation results and **1,707 intermediate checkpoints** saved along the way. Ai2 says researchers had asked for small, open models they could study without access to a large GPU cluster.

## What is in the release

The suite covers five sizes, all trained with the same recipe so that researchers can compare how behaviour changes with scale:

| Model | Parameters | Context |
|---|---|---|
| Olmicro 275M | 275 million | 64K tokens |
| Olmicro 450M | 450 million | 64K tokens |
| Olmicro 810M | 810 million | 64K tokens |
| Olmicro 1.4B | 1.4 billion | 64K tokens |
| Olmicro 2.7B | 2.7 billion | 64K tokens |

These are **base models**: they are trained to predict text, not tuned as chat assistants. That is deliberate. Base models with full training histories are the raw material for research into how capabilities emerge, how data affects behaviour and how post-training changes a model.

## A hybrid design for long context

Olmicro departs from the standard transformer recipe. Roughly 80% of its layers use a recurrent design called **Gated DeltaNet**, with the remaining 20% using full attention. Recurrent layers keep a fixed-size memory instead of storing every previous token, which makes long inputs much cheaper.

Ai2's estimates illustrate the difference. At a context of 65,536 tokens, the 2.7B model needs about **1.55 GiB** of context memory, compared with roughly 7.5 GiB for an equivalent all-attention model, 4.5 GiB for SmolLM3 3B and 7 GiB for Llama 3.2 3B. Ai2 notes these are estimates rather than measurements, but the gap is large enough to matter: on a laptop or consumer GPU, context memory becomes smaller than the model weights themselves.

Training costs are also within reach of university labs. Ai2 estimates that pre-training the smallest model takes about a day on a single eight-GPU node, and the largest about a week on 16 nodes.

## How it performs

Ai2 compared Olmicro against 37 other open base models on its OlmoBaseEval suite, which averages results across multiple-choice STEM and non-STEM questions, generative question answering, maths and code. According to Ai2, the 2.7B model lands within a fraction of a point of SmolLM3 3B on the overall average while using less than half the training tokens.

Post-training experiments were notable too. Ai2 reports that reinforcement learning alone at least doubled accuracy on the MATH-500 benchmark across all five sizes within 400 training steps, a result that the open checkpoints now allow others to verify and extend.

## A successor to Pythia

Ai2 explicitly presents Olmicro as a modern replacement for **Pythia**, a research suite released by EleutherAI in 2023 that became a standard tool for studying training dynamics. Pythia's largest model scores around chance on the MMLU knowledge benchmark and handles only 2,048 tokens of context. Olmicro brings the same "controlled family" idea up to date with stronger models, a modern architecture and 32 times the context length.

## Why it matters

Most leading models are too large, and too closed, for academic labs to study in detail. Researchers can test prompts against them but cannot inspect how they were trained or rerun parts of the process. Small, fully documented models fill that gap: they let scientists test ideas cheaply before scaling them, study when particular capabilities appear during training, and investigate safety questions such as how undesirable behaviours emerge.

The release also keeps the US present in fully open AI at a time when Chinese labs dominate many open-weight rankings. Ai2's models are smaller than the headline releases from DeepSeek, Qwen or Kimi, but they are among the few that publish the complete training record.

## What to watch

Olmicro is only the first of Ai2's four "Beyond the Model" releases this week, and the company has hinted at further tools for data and training research. The real test will be adoption: whether Olmicro becomes the default testbed in papers the way Pythia did, and whether researchers can reproduce Ai2's efficiency and reinforcement-learning results on their own hardware.
