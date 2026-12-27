---
title: "Tencent releases Hy4.1 Flash with open weights and a sparse architecture"
description: "Tencent publishes Hy4.1 Flash in standard and quantised weights, with a design aimed at efficient inference, office tasks, front-end coding and computer use."
date: "2026-12-27"
kind: "technology"
category: "models"
region: "china"
tags: ["Tencent","Hunyuan","Hy4.1 Flash","Open Weights","Mixture of Experts"]
sources: ["https://github.com/Tencent-Hunyuan/Hy4.1-flash","https://huggingface.co/tencent/Hy4.1-flash","https://huggingface.co/tencent/Hy4.1-flash-INT4","https://x.com/TencentAI_News/status/2135956130430157126"]
tools: ["hunyuan"]
logoDomain: "tencent.com"
image: "/images/news/tencent-hy4-1-flash-open-weights-editorial.webp"
imageAlt: "A layered optical model sculpture evokes sparse attention and routed expert modules."
imageCredit: "AIWO original AI-generated editorial illustration"
keyPoints: ["Tencent has published open weights for Hy4.1 Flash and its INT4 variant.","The technical documentation lists 220B total and 12B active parameters per token.","The design incorporates hybrid attention, sparse experts and a speculative drafter.","Open weights do not eliminate hardware or integration requirements."]
facts: [{"label":"Company","value":"Tencent, China"},{"label":"Announced","value":"24 December 2026"},{"label":"Total parameters","value":"220B (developer report)"},{"label":"Active parameters","value":"12B per token"},{"label":"Context","value":"Up to 1 million tokens"}]
sponsored: false
draft: false
---

Tencent has published Hy4.1 Flash and a quantised INT4 variant, adding a new release to the competitive landscape for efficient Chinese AI models. Its technical documentation emphasises everyday office work, frontend development and computer use, while providing instructions for self-hosted inference.

The developer describes a model with 220 billion parameters in total, including its Engram component, and approximately 12 billion active for each token. It accepts text and images and produces text. Tencent lists a context window of up to one million tokens.

## How the design works

The model belongs to the mixture-of-experts family. In a sparse expert model, a routing mechanism selects a subset of available computational modules for a token rather than applying the entire parameter set to every token. This can reduce the computation required for a generation step. Our [mixture-of-experts introduction](/news/mixture-of-experts-explained-sparse-ai-models/) explains the trade-offs in more depth.

Tencent's documentation describes a LatentMoE arrangement in which routed experts operate on a lower-dimensional representation. The model also interleaves sparse attention and sliding-window attention. The latter limits attention to a local range of tokens; sparse attention can select a restricted set of positions. Combining these approaches is one way of managing computational demands in long-context processing.

A further component, which Tencent calls Engram, augments the language model with learned short token-sequence representations. Separately, a small drafter called DFly2.1 proposes tokens for speculative decoding and can reuse selected intermediate state from the target model. The intended result is to reduce the overhead of generating text, although the exact benefit depends on which proposed tokens the target accepts.

These descriptions are taken from the developer's architecture documentation. The cover illustration is a conceptual representation of these principles, not an exact layer-by-layer diagram.

## Deployment and precision

Tencent has published checkpoints through its repository links, including an INT4 format. Quantising weights reduces their memory footprint, but the application must still allocate resources for other tensors, caches and runtime operations. The active parameter count is not the amount of storage needed to hold the complete model.

The repository provides deployment instructions for vLLM and SGLang, including configurations that use multiple accelerators. It also notes that integration into mainstream software may require particular versions or builds. A team looking at local deployment should examine those requirements and the applicable licence before buying hardware or designing a service.

The availability of weights should be distinguished from publication of a complete reproducible training pipeline. The term open-weight model describes what developers can obtain and inspect; broader questions about source code, training data and reuse rights depend on the released materials.

## Why it matters

The release illustrates how model designers are working to reduce inference overhead without abandoning long contexts or multimodal inputs. That matters for high-frequency tasks such as document processing or computer interaction, where an agent may perform many individual inference steps to reach one result.

The economics of such a workflow should be assessed through actual task completion. Even a low-priced model may be inefficient if it needs repeated attempts, and a model that runs quickly on one hardware configuration may not achieve the same throughput on another.

## What to watch

Tencent reports improvements in computer use and other tasks. These remain developer evaluation results until independently reproduced. Useful third-party tests will compare accuracy, time to completion, memory consumption and the effect of quantisation on realistic workloads. The compatibility of the model with common inference frameworks and the cost of serving long sequences are also important questions for prospective operators.
