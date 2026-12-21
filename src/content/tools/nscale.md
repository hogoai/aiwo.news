---
name: "Nscale"
tagline: "London AI cloud with European GPU campuses and serverless inference"
description: "London-based AI hyperscaler offering GPU clusters, serverless inference and fine-tuning from its own data centres in Norway, the UK and Portugal."
website: https://www.nscale.com
company: "Nscale"
country: United Kingdom
region: europe
category: infrastructure
subcategory: ai-compute
pricing: paid
platforms: [web, api]
tags: [Nscale, GPU cloud, AI infrastructure, serverless inference, Narvik, Nvidia, sovereign AI]
updated: 2026-12-18
added: 2026-12-18T09:19:41+01:00
headquarters: "London, United Kingdom"
startingPrice: "Serverless pay per token; GPU clusters on request"
openSource: false
sponsored: false
bestFor:
  - "AI labs and enterprises that need large GPU clusters in Europe"
  - "Teams that want sovereign, European-hosted inference"
  - "Developers using open models through an OpenAI-compatible API"
  - "Companies that need managed Kubernetes on GPUs"
features:
  - name: "Reserved GPU clusters"
    description: "Dedicated Nvidia GPU nodes and full clusters, including GB300 NVL72 systems, sold on reserved contracts."
  - name: "Serverless inference"
    description: "Pay-per-use API for open models such as Llama, Qwen, DeepSeek, GPT OSS, Mistral and Flux, with no logging or training on request content."
  - name: "Fine-tuning"
    description: "Serverless fine-tuning jobs including supervised fine-tuning, DPO and GRPO."
  - name: "Managed Kubernetes"
    description: "NKS runs Kubernetes on Nscale GPU infrastructure, handling the control plane and cluster lifecycle."
  - name: "Own data centres"
    description: "Vertically integrated campuses, including Narvik in Norway and sites in the UK and Portugal, mostly powered by renewable energy."
useCases:
  - title: "Model training"
    description: "Train large models on reserved GPU clusters in Europe."
  - title: "Production inference"
    description: "Serve open models through serverless or dedicated endpoints."
  - title: "Sovereign AI"
    description: "Keep data and compute inside Europe for regulated workloads."
  - title: "Model customisation"
    description: "Fine-tune open models with managed jobs."
plans:
  - name: "Serverless inference"
    price: "Pay per token"
    notes: ["OpenAI-compatible API", "Rates per model in the console"]
  - name: "GPU nodes"
    price: "Per GPU-hour"
    notes: ["On-demand capacity where available"]
  - name: "Reserved clusters"
    price: "On request"
    notes: ["Multi-month or multi-year commitments"]
pricingNote: "Nscale publishes serverless rates in its console; GPU cluster pricing is negotiated. Independent comparisons note that much of its capacity requires a sales conversation rather than self-serve signup."
pros:
  - "Large-scale European GPU capacity"
  - "Serverless API with a no-logging policy"
  - "Anchor customers such as Microsoft"
cons:
  - "Most capacity is sold through sales, not self-serve"
  - "Some flagship projects have been delayed or re-tenanted"
  - "Young company growing very quickly"
gettingStarted:
  - "Create an account on nscale.com for serverless inference."
  - "Generate an API key and call a model with an OpenAI-compatible client."
  - "Contact sales for reserved GPU clusters."
  - "Use NKS if you want to run your own Kubernetes workloads."
audiences:
  - name: "AI labs"
    description: "Teams that need training capacity at scale."
  - name: "Enterprises"
    description: "Companies that want European-hosted AI."
  - name: "Developers"
    description: "Builders using open models via API."
faq:
  - q: "Where are Nscale's data centres?"
    a: "Nscale operates or develops campuses near Narvik in Norway, in the UK and in Sines, Portugal. Microsoft will rent more than 30,000 Nvidia Rubin GPUs at Narvik from 2027."
  - q: "Does Nscale offer pay-as-you-go?"
    a: "Yes, for serverless inference, which is billed per token. GPU clusters are usually sold on reserved contracts."
  - q: "Is Nscale a public company?"
    a: "Nscale filed for an IPO in New York in 2026."
  - q: "What happened to Stargate UK and Stargate Norway?"
    a: "OpenAI paused Stargate UK in April 2026, and the Narvik campus formerly called Stargate Norway now serves Microsoft as its main customer."
alternatives: [coreweave, nebius, lambda-cloud, scaleway]
sources:
  - https://nscale.com/product/serverless
  - https://www.nscale.com/press-releases/ai-hyperscaler-nscale-launches-serverless-inference-platform
  - https://apis.io/providers/nscale/
  - https://www.nscale.com/blog
  - https://www.itpro.com/infrastructure/has-another-openai-stargate-project-hit-the-rocks
  - https://www.spheron.network/blog/nscale-alternatives-7-gpu-clouds-compared-2026/
---

Nscale is a London-based AI cloud company that builds its own data centres and rents out the GPUs inside them. Founded as a spin-out focused on AI infrastructure, it grew very quickly in 2025 and 2026 on the back of demand for European compute capacity and has filed for an IPO in New York.

The company offers three main products. Reserved GPU clusters give AI labs and enterprises dedicated Nvidia systems, including GB300 NVL72 racks, for training and large-scale inference. Serverless inference provides a pay-per-use, OpenAI-compatible API for open models such as Llama, Qwen, DeepSeek and Mistral, and Nscale says it does not log or train on request content. Fine-tuning jobs and a managed Kubernetes service round out the platform.

Nscale's physical footprint is central to its story. Its campus near Narvik in northern Norway, launched in 2025 as "Stargate Norway" with OpenAI, now has Microsoft as its anchor tenant, which will rent more than 30,000 Nvidia Rubin GPUs from 2027. Nscale also runs GPUs for Microsoft in Sines, Portugal. A planned UK site at Loughton lost Microsoft as tenant in October 2026 after grid delays.

Nscale suits organisations that want large, European-hosted capacity. Developers who prefer instant self-serve GPUs may find Scaleway, Nebius or Lambda simpler.
