---
name: "Scaleway"
tagline: "French cloud with self-serve GPUs and OpenAI-compatible Generative APIs"
description: "Paris-based European cloud from the Iliad group offering H100, L40S and B300 GPU instances and serverless Generative APIs billed per million tokens, hosted in Europe."
website: https://www.scaleway.com
company: "Scaleway (Iliad Group)"
country: France
region: europe
category: infrastructure
subcategory: model-inference
pricing: paid
platforms: [web, api]
tags: [Scaleway, Iliad, GPU cloud, Generative APIs, sovereign cloud, H100, France]
updated: 2026-12-18
added: 2026-12-18T09:19:41+01:00
founded: "1999 (as Online.net)"
headquarters: "Paris, France"
startingPrice: "Generative APIs from €0.20 per 1M tokens; H100 from about €2.73/hour"
openSource: false
sponsored: false
bestFor:
  - "European companies that want GPUs and AI APIs under EU jurisdiction"
  - "Start-ups that need self-serve GPUs billed per minute"
  - "Teams serving open models through an OpenAI-compatible API"
  - "Health and public-sector projects needing French certifications"
features:
  - name: "Generative APIs (serverless)"
    description: "OpenAI-compatible endpoints for open models such as Llama, Mistral and Qwen, billed per million tokens, with a cheaper batch API."
  - name: "Dedicated deployments"
    description: "Managed inference on dedicated GPUs billed per hour, including custom models from Hugging Face in a private network."
  - name: "GPU instances"
    description: "Self-serve L4, L40S, H100 PCIe, H100 SXM and B300 instances, billed per minute."
  - name: "Multi-GPU nodes"
    description: "Up to eight NVLink-connected H100 SXM or B300 GPUs for training and large-model inference."
  - name: "European hosting"
    description: "Data centres in France and other EU countries, with HDS health-data compliance on GPU instances."
  - name: "Cost estimator"
    description: "A console tool compares serverless and dedicated costs for the same workload."
useCases:
  - title: "Chatbots and RAG"
    description: "Serve open models via API for customer-facing assistants."
  - title: "Fine-tuning"
    description: "Fine-tune 7B to 70B models on H100 instances."
  - title: "Document AI"
    description: "Use vision-language models to process documents and images."
  - title: "Sovereign workloads"
    description: "Keep data inside the EU for regulated sectors."
plans:
  - name: "Generative APIs – Serverless"
    price: "From €0.20 per 1M tokens"
    notes: ["Pay as you go", "Batch discounts"]
  - name: "Generative APIs – Dedicated"
    price: "From €0.93/hour"
    notes: ["L4 for small models; H100 from €3.40/hour"]
  - name: "L40S GPU instance"
    price: "From about €1.14–1.46/GPU/hour"
    notes: ["Billed per minute"]
  - name: "H100 PCIe instance"
    price: "From about €2.73/GPU/hour"
    notes: ["1–2 GPUs, 80 GB each"]
  - name: "8× B300 SXM"
    price: "€60/hour"
    notes: ["Large-scale training and inference"]
pricingNote: "Prices in EUR excluding VAT, from Scaleway's pricing pages in 2026. Different Scaleway pages show slightly different 'from' prices depending on region and configuration; check the console before ordering."
pros:
  - "Self-serve GPUs with transparent per-minute pricing"
  - "European company under EU jurisdiction"
  - "OpenAI-compatible API makes switching easy"
cons:
  - "Smaller GPU capacity than US hyperscalers"
  - "Model catalogue focused on open models"
  - "Popular GPUs can sell out in busy periods"
gettingStarted:
  - "Create a Scaleway account and add a payment method."
  - "Open Generative APIs in the console and create an API key."
  - "Call a model with any OpenAI-compatible client."
  - "For training, launch an H100 instance from the GPU section."
  - "Use the cost estimator to choose serverless or dedicated."
audiences:
  - name: "European start-ups"
    description: "Teams that need GPUs without long contracts."
  - name: "Enterprises"
    description: "Companies with data-residency requirements."
  - name: "Public sector and health"
    description: "Organisations needing French and EU compliance."
faq:
  - q: "How much does Scaleway charge for AI?"
    a: "Serverless Generative APIs start at €0.20 per million tokens, dedicated deployments at €0.93 per hour, and H100 GPU instances at about €2.73 per GPU-hour, excluding VAT."
  - q: "Who owns Scaleway?"
    a: "Scaleway is part of the French Iliad group, founded by Xavier Niel."
  - q: "Is Scaleway OpenAI-compatible?"
    a: "Yes. Its Generative APIs use OpenAI-compatible endpoints, so existing code can switch with a new base URL and key."
  - q: "Where is my data hosted?"
    a: "In Scaleway's European data centres, mainly in France, under EU law."
alternatives: [nebius, together-ai, deepinfra, nscale]
sources:
  - https://www.scaleway.com/en/model-as-a-service/
  - https://scaleway.com/en/pricing/model-as-a-service
  - https://www.scaleway.com/en/gpu-instances-signup/
  - https://www.scaleway.com/en/choose-the-right-gpu/
  - https://www.scaleway.com/generative-apis/
---

Scaleway is the cloud arm of France's Iliad group, the telecoms company founded by Xavier Niel. It began as the hosting business Online.net in 1999 and today positions itself as a European alternative to US cloud providers, with data centres in France and other EU countries.

For AI, Scaleway offers two layers. Generative APIs give developers OpenAI-compatible endpoints for open models such as Llama, Mistral and Qwen, either serverless (billed per million tokens, from €0.20) or as dedicated deployments on reserved GPUs (from €0.93 per hour). Underneath, self-serve GPU instances range from L4 and L40S cards for inference to H100 PCIe, eight-GPU H100 SXM nodes and B300 systems for training, all billed per minute.

Scaleway's pitch is transparency and sovereignty: published prices, no long commitments, EU jurisdiction and health-data (HDS) compliance on GPU instances. A console cost estimator helps teams decide between serverless and dedicated inference for the same workload.

Scaleway is a strong default for European teams that want self-serve AI infrastructure. Companies that need tens of thousands of GPUs or proprietary frontier models will still turn to Nscale, CoreWeave or the US hyperscalers.
