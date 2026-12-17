---
title: "Mixture of Experts explained: why the biggest AI models use only a fraction of their parameters"
description: "Most frontier and open models, from DeepSeek to Mistral and Qwen, are now Mixture-of-Experts designs. This explainer covers how routing works, why it saves compute, and what it costs in memory and engineering."
date: 2026-12-17T11:00:00+01:00
kind: technology
category: research
region: global
tags: [Mixture of Experts, MoE, large language models, model architecture, inference, efficiency]
sources:
  - https://arxiv.org/abs/1701.06538
  - https://arxiv.org/abs/2006.16668
  - https://arxiv.org/abs/2101.03961
  - https://arxiv.org/abs/2202.08906
  - https://arxiv.org/abs/2401.04088
  - https://arxiv.org/abs/2401.06066
  - https://arxiv.org/abs/2405.04434
  - https://arxiv.org/abs/2412.19437
image: /images/news/mixture-of-experts-illustration.jpg
imageAlt: "Illustration: a token enters a router node that sends glowing lines to two highlighted expert blocks in a grid of sixteen dim blocks, then the outputs merge into one stream"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "A Mixture-of-Experts (MoE) model replaces one large feed-forward block with many smaller 'experts' and a router that picks a few of them for each token."
  - "Total parameters set what the model can know; active parameters set how much compute each token costs. DeepSeek-V3, for example, has 671 billion parameters but uses 37 billion per token."
  - "The trade-off: all experts must still sit in memory, and routing creates load-balancing and communication problems."
  - "MoE is why open models from China and Europe can compete on quality at much lower training and inference cost."
facts:
  - label: "First modern MoE layer"
    value: "Shazeer et al., Google, 2017"
  - label: "Example: Mixtral 8x7B"
    value: "47B total, 13B active per token"
  - label: "Example: DeepSeek-V3"
    value: "671B total, 37B active per token"
  - label: "Main benefit"
    value: "More capacity at similar compute per token"
  - label: "Main cost"
    value: "Memory, communication, training stability"
  - label: "Article type"
    value: "Technical explainer"
sponsored: false
---

When a company says its new model has "a trillion parameters", it sounds as if every answer requires a trillion calculations' worth of weights. For most large models released in the past two years, that is no longer true. They are **Mixture-of-Experts (MoE)** models. Each word, or more precisely each token, passes through only a small part of the network.

This explainer covers how MoE works, why it has become the default design for large language models, and what it costs.

## 1. The basic idea

A transformer language model is a stack of layers. Each layer has two main parts: an **attention** block, which lets tokens look at each other, and a **feed-forward network (FFN)**, which transforms each token's representation on its own. In large models, the FFN blocks hold most of the parameters.

An MoE layer replaces that single FFN with:

1. **Many experts.** These are several smaller feed-forward networks, for example 8, 64 or 256 of them.
2. **A router**, also called a gating network. This small learned layer looks at each token and gives every expert a score.
3. **Top-k selection.** Only the *k* highest-scoring experts, often one, two or eight, actually process the token. Their outputs are combined, weighted by the router's scores.

The attention blocks are usually shared and stay "dense". Only the feed-forward part becomes sparse.

The result is a model with a very large total number of parameters, but each token pays for only a small subset of them.

## 2. Total versus active parameters

This distinction is the key to reading model announcements:

- **Total parameters** are everything stored in the model. They roughly determine its *capacity*: how many facts, patterns and skills it can hold.
- **Active parameters** are the ones used for a single token. They determine the *compute cost* of training and inference per token.

| Model | Total parameters | Active per token | Experts |
|---|---|---|---|
| Mixtral 8x7B (Mistral, 2023) | ~47B | ~13B | 8 per layer, top-2 |
| DeepSeek-V2 (2024) | 236B | 21B | 160 routed + 2 shared, top-6 |
| DeepSeek-V3 (2024) | 671B | 37B | 256 routed + 1 shared, top-8 |

DeepSeek-V3 therefore stores the knowledge of a model with roughly 670 billion parameters but costs about as much per token as a dense model of under 40 billion. That gap is why MoE models can match much larger dense models at a fraction of the training budget.

## 3. A short history

MoE is not new. The idea of combining specialist networks with a gating function dates back to work by Jacobs, Jordan and colleagues in 1991. The modern version began with three Google papers:

- **2017:** Noam Shazeer and colleagues introduced the *sparsely-gated MoE layer*, with thousands of experts inside a recurrent network, and showed large quality gains at modest compute.
- **2020:** **GShard** scaled MoE transformers to 600 billion parameters for translation and solved key engineering problems in spreading experts across many chips.
- **2021:** The **Switch Transformer** simplified routing to a single expert per token (top-1) and trained models with over a trillion parameters.

MoE reached the open-model mainstream with Mistral's **Mixtral 8x7B** in December 2023. Since then, DeepSeek, Alibaba's Qwen team, MiniMax, Moonshot and others have built their flagship models on MoE. Several closed frontier models are widely reported to use it too, although their makers rarely confirm architecture details.

## 4. How routing is trained, and why it is hard

The router is learned along with everything else, which creates a feedback problem. If a few experts get slightly better early in training, the router sends them more tokens, so they improve further while the others starve. This is called **expert collapse**.

Common fixes include:

- **Auxiliary load-balancing loss.** An extra training penalty that rewards spreading tokens evenly across experts.
- **Capacity limits.** Each expert accepts only a fixed number of tokens per batch. Overflow tokens are dropped or passed through unchanged.
- **Router noise and z-loss.** Small tricks, described for example in Google's ST-MoE work, that keep router scores from exploding and make training more stable.
- **Auxiliary-loss-free balancing.** DeepSeek-V3 adds an adjustable bias to each expert's score and nudges it up or down depending on whether the expert is underused or overloaded, so the main training objective is not distorted.

DeepSeek also popularised two design choices. **Fine-grained experts** split each expert into smaller pieces, so that more specialised combinations are possible. **Shared experts** are always active and learn common knowledge, which frees the routed experts to specialise.

What do experts specialise in? Less than the name suggests. Research on Mixtral found little clear specialisation by topic such as biology or law. Routing tends to follow lower-level patterns such as syntax, token types or programming languages. "Expert" is a technical term, not a set of human-like specialists.

## 5. The costs of sparsity

MoE saves compute, not memory.

- **Memory.** Every expert must be loaded, because any token might need any expert. A 671-billion-parameter MoE needs roughly as much GPU memory as a dense model of the same size, even though each token uses far less. That is why serving large MoE models takes many GPUs, and why compressing them to 8-bit or 4-bit precision is so important.
- **Communication.** In large deployments, experts sit on different GPUs. Each layer requires an "all-to-all" exchange in which tokens are sent to the GPUs holding their chosen experts and then returned. Fast interconnects, such as the NVLink domains in rack-scale systems, are a big advantage for MoE.
- **Batching efficiency.** At small batch sizes, for example on a laptop or for a single user, each expert gets few tokens and the hardware is poorly used. MoE shines in large-scale serving, where many requests are batched together.
- **Fine-tuning.** MoE models can be more sensitive to fine-tuning and overfit more easily than dense models, although methods have improved.

## 6. Why it matters for Europe and China

MoE has changed the economics of building competitive models. When compute is the binding constraint, because of export controls in China or smaller budgets in Europe, getting more capacity per unit of compute is decisive. DeepSeek reported that the final training run of DeepSeek-V3 took about 2.8 million H800 GPU hours. That is far less than comparable dense models are believed to need, although the figure excludes earlier research and experiments.

For users and businesses, MoE has two practical consequences. First, large open models are cheaper to run per token than their size suggests, which is one reason open-weight Chinese and European models are priced so aggressively. Second, the hardware needed to *host* them is still substantial. A model that is "cheap" per token may still need a full server of GPUs to load.

## Takeaways

- An MoE model uses a router to send each token to a few experts out of many, making it sparse.
- Always check **active** parameters, not just total parameters, when comparing models.
- MoE trades memory and engineering complexity for much lower compute per token.
- Load balancing, communication and serving at scale are the hard problems, and much of the recent progress has come from Chinese labs.
- For the hardware side of the story, see our explainers on [GPUs, NPUs and ASICs](/news/gpu-npu-asic-architecture-ai-computing/) and [AI data-centre cooling](/news/ai-data-centre-liquid-cooling-power-density-heat-reuse/).
