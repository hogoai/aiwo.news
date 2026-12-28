---
title: "Inside SGLang HiCache: Why AI Agents Need a Memory Hierarchy"
description: "A technical guide to RadixAttention, KV-cache reuse and GPU–CPU–storage tiering, with memory calculations and a practical evaluation framework for long-running AI agents."
kind: "technology"
category: "compute"
region: "global"
tags: ["SGLang","HiCache","RadixAttention","KV cache","AI agents","GPU memory","AI infrastructure"]
sources: ["https://arxiv.org/abs/2312.07104","https://docs.sglang.io/docs/advanced_features/hicache_design","https://www.sglang.io/blog/hicache","https://www.sglang.io/summit","https://www.lmsys.org/blog/2026-11-17-sglang-summit-recap/"]
keyPoints: ["Autoregressive Transformers retain keys and values from processed tokens to avoid repeating past computation during generation.","RadixAttention indexes reusable token prefixes; HiCache adds host memory and external storage to GPU memory.","Long-context, multi-turn agent traffic can benefit from cache reuse when prompts preserve identical token prefixes.","A cache hit is not free: transfer bandwidth, eviction, isolation and workload characteristics determine end-to-end benefit."]
facts: [{"label":"Topic","value":"Inference memory management"},{"label":"Runtime","value":"SGLang"},{"label":"L1","value":"GPU high-bandwidth memory"},{"label":"L2","value":"Host CPU memory"},{"label":"L3","value":"External storage backend"},{"label":"Metrics","value":"TTFT, TPOT, hit rate, goodput"}]
date: "2026-11-17"
image: "/images/news/sglang-hicache-kv-cache-agent-inference.webp"
imageAlt: "Conceptual visualization of three levels of AI inference memory, from GPU memory through host memory to storage."
imageCredit: "AIWO.news · AI-generated editorial illustration"
sponsored: false
---

*Editorial archive: November 2026. Retrospective coverage of the summit; the displayed date reflects the event reporting period.*

An AI agent that searches a repository, runs a tool, examines its output and retries a task may make dozens of model requests. Each request can include much of the same conversation history, code or documentation. Reprocessing that history each time consumes valuable accelerator resources. Retaining every intermediate state on the GPU, however, can exhaust the memory available to live requests.

At the November 2026 [SGLang Summit](https://www.sglang.io/summit), long-context serving was a prominent engineering subject, including Xiaomi MiMo's inference work and Alibaba's extension of HiCache for agents. The underlying idea is familiar to computer architects: make the most frequently needed data fast to access, while keeping colder but potentially reusable data in larger, slower storage layers.

## 1. Prefill, decode and the KV cache

In a conventional autoregressive Transformer, attention uses query, key and value representations. Serving an input prompt first involves a **prefill** stage, which produces internal representations for the supplied tokens. During **decode**, the model generates output tokens sequentially. Caching earlier keys and values avoids calculating those projections again whenever another token is generated.

The cache generally grows with context length. For a standard grouped-query attention model, an approximate aggregate cache size across all layers for one sequence is:

`KV bytes ≈ 2 × layers × KV heads × head dimension × tokens × bytes per element`

Consider a hypothetical decoder with 32 layers, eight key/value heads, a head dimension of 128, and BF16 cache entries (two bytes each). This works out to 128 KiB per token. A 32,768-token context occupies approximately 4 GiB, and sixteen such sequences require about 64 GiB of aggregate KV storage before accounting for model weights, activations, allocation overhead and other state.

These are illustrative calculations, not measured SGLang results. Quantization, tensor parallelism, architecture-specific compression and hybrid state-space or attention designs can change the numbers substantially.

## 2. RadixAttention: reuse the shared beginning

The original [SGLang research paper](https://arxiv.org/abs/2312.07104) introduced RadixAttention as a way to reuse cached attention state across requests. A radix tree represents common beginnings of token sequences compactly.

For example, consider two requests containing the same 20,000-token software documentation bundle, followed by different questions. Rather than computing all attention projections from scratch for each query, a serving runtime may retrieve the cached state associated with the shared prefix and process the new suffix.

This only works for a compatible, exact token prefix under the relevant model and cache configuration. Similar meanings are not sufficient. Changing the template, earlier messages or document ordering may reduce the reusable portion. New tokens must still attend to the relevant context; caching does not remove all inference computation.

## 3. HiCache extends the memory hierarchy

According to the [HiCache architecture documentation](https://docs.sglang.io/docs/advanced_features/hicache_design), SGLang can manage reusable state across three levels:

| Tier | Medium | Purpose | Constraint |
|---|---|---|---|
| L1 | GPU memory | Active and immediately reusable state | Scarce capacity |
| L2 | CPU host memory | Retain prefixes evicted from the GPU | Host-device transfer cost |
| L3 | Configured external storage | Longer-lived or shared cache, depending on backend | Network and storage latency |

HiRadixTree records locations associated with matched token segments. When a request arrives, the runtime searches available local state, then may fetch missing cached segments through the configured lower tiers. Retrieved state returns to GPU memory before the relevant attention operations. New cache material can be backed up in accordance with the chosen cache policy.

Storage sharing depends on configuration: a local file backend is not automatically a cluster-wide cache. Nor should a deployment assume that every model architecture has interchangeable state representations.

## 4. Why agent workloads are different

A simple one-shot text generator may see little reuse across unrelated requests. A coding agent, customer-support agent or research assistant may instead accumulate long histories and repeatedly invoke models against overlapping contexts.

For a cacheable prefix, the approximate economic decision is whether the avoided prefill work exceeds the time and resource cost of retrieving and managing the cached data. A small or rarely repeated prefix may not justify slower-tier transfers. A frequently reused document or lengthy conversation can be a different proposition.

The [project's engineering article](https://www.sglang.io/blog/hicache) also discusses challenges posed by layout conversions and nontraditional model state. This is a systems optimization problem, not an instruction to cache indiscriminately.

## 5. How engineering teams should evaluate HiCache

Use a realistic workload rather than a single favorable repeated prompt. Compare the same model, hardware and serving limits with cache enabled and disabled.

| Measure | What it reveals |
|---|---|
| Time to first token (TTFT), p50 and p99 | Prefill, queueing and retrieval effects |
| Time per output token (TPOT) | Decode responsiveness |
| Cache hit rate, by tier | Where reusable state actually resides |
| SLO-compliant throughput | Requests served within the latency target |
| Cost per completed task | The economics of a complete agent workflow |

Also test cache pressure, cold starts, non-repeating traffic and model upgrades. Isolate sensitive request state appropriately, and define cache retention and invalidation policies. Shared infrastructure should not expose one customer's retained context to another.

HiCache is one example of a wider transition: AI systems are increasingly engineered around persistent workload context, rather than isolated prompts. Its merit is not that it gives a model more intelligence, but that it can make existing intelligence less expensive and more responsive under suitable operating conditions. See our [summit retrospective](/news/sglang-summit-2026-open-ai-infrastructure/) for the broader context.
