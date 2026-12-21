---
name: "Tencent Hunyuan (Hy)"
tagline: "Tencent's Hy4 model family, from open-weight flagship to low-cost Flash"
description: "Tencent's Hunyuan (Hy) large models, including Hy4 and the low-cost Hy4 flash, available via Tencent Cloud, Yuanbao and open weights."
website: https://hunyuan.tencent.com
company: "Tencent"
country: China
region: china
category: chat
subcategory: ai-assistants
pricing: freemium
platforms: [web, api]
tags: [Tencent, Hunyuan, Hy4, China, open source, LLM]
updated: 2026-12-05
added: 2026-12-05T00:46:51+01:00
founded: "2023"
headquarters: "Shenzhen, China"
startingPrice: "Free in Tencent apps; API from $0.07 per million input tokens"
openSource: true
sponsored: false
bestFor:
  - "Developers wanting low-cost Chinese and English models"
  - "Agent and office workloads with long context"
  - "Teams that want open-weight models to self-host"
  - "Businesses building on Tencent Cloud and WeChat"
features:
  - name: "Hy4"
    description: "Flagship model released on 4 November 2026, adding visual understanding and computer use."
  - name: "Hy4 flash"
    description: "Low-cost model from 16 November 2026 with 224B parameters, only 12B active, and a 1M-token context."
  - name: "Open weights"
    description: "Tencent released Hy4 preview weights under Apache 2.0 and plans open weights for Hy4 flash."
  - name: "Multimodal input"
    description: "Hy4 models accept images as well as text."
  - name: "Agent abilities"
    description: "Built for long-horizon agent tasks and operating software."
  - name: "Tencent ecosystem"
    description: "Powers Yuanbao, WorkBuddy, ima, WeCom and QQ, and is sold via Tencent Cloud TokenHub."
useCases:
  - title: "Office agents"
    description: "Run research, document and slide tasks cheaply with Hy4 flash."
  - title: "Chinese chatbots"
    description: "Build customer-facing assistants for Chinese users."
  - title: "Self-hosting"
    description: "Run open Hy weights on your own infrastructure."
  - title: "Document analysis"
    description: "Analyse long documents with a 1M-token context."
plans:
  - name: "Consumer apps"
    price: "Free"
    notes: ["Use Hy models in Yuanbao, ima and other Tencent apps"]
  - name: "Hy4 flash API"
    price: "$0.070 / $0.281 per million tokens"
    notes: ["Input / output", "Cached input $0.003"]
  - name: "Hy4 API"
    price: "$0.834 / $2.501 per million tokens"
    notes: ["Input / output", "Cached input $0.042"]
  - name: "Open weights"
    price: "Free"
    notes: ["Self-hosting costs apply"]
pricingNote: "Tencent Cloud list prices in USD; Chinese prices are quoted in yuan. Hy4 flash had launch discounts until 30 November 2026. Checked December 2026."
pros:
  - "Very low API prices, especially Hy4 flash"
  - "Open weights for parts of the family"
  - "Long context and multimodal input"
  - "Backed by Tencent's cloud and app ecosystem"
cons:
  - "Cost and quality claims rely partly on Tencent's own benchmarks"
  - "Naming is confusing (Hunyuan, Hy, Yuanbao)"
  - "Fewer Western integrations than US models"
gettingStarted:
  - "Try Hy models for free in the Yuanbao app."
  - "Create a Tencent Cloud account for API access."
  - "Call Hy4 flash through TokenHub or OpenRouter where available."
  - "Compare results with Hy4 on harder tasks."
  - "Download open weights from Hugging Face to self-host."
audiences:
  - name: "Developers"
    description: "Builders looking for cheap, capable models."
  - name: "Enterprises in China"
    description: "Companies on Tencent Cloud and WeCom."
  - name: "Researchers"
    description: "Teams studying open-weight Chinese models."
faq:
  - q: "Is Hunyuan the same as Hy?"
    a: "Yes. Tencent now brands its Hunyuan model family as Hy; Tencent Cloud still uses both names."
  - q: "How cheap is Hy4 flash?"
    a: "Tencent Cloud lists $0.070 per million input tokens and $0.281 per million output tokens, about a twelfth of full Hy4's input price."
  - q: "Is Hunyuan open source?"
    a: "Partly. Hy4 preview weights were released under Apache 2.0, and Tencent says Hy4 flash weights will follow."
  - q: "Where can I use Hunyuan for free?"
    a: "In Tencent's Yuanbao chatbot and other Tencent apps such as ima."
alternatives: [yuanbao, qwen, deepseek, zai-glm]
sources:
  - https://www.hpcwire.com/aiwire/2026/11/18/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployments/
  - https://unite.ai/tencent-launches-hy4-flash-as-a-lower-cost-multimodal-model
  - https://ai-tldr.dev/releases/tencent-hy4-flash/
  - https://labmemo.com/?p=63590
---

Hunyuan, now branded Hy, is Tencent's family of large AI models. Tencent introduced Hunyuan in September 2023 and has since used it across its products, from the Yuanbao chatbot to WeChat, WeCom and Tencent Docs. Developers can use it through Tencent Cloud's TokenHub.

The current generation is Hy4. An open-weight Hy4 preview, a large mixture-of-experts model, appeared in August 2026 under the Apache 2.0 licence. The full Hy4 followed on 4 November 2026 with visual understanding, computer use and better long-horizon agent abilities. On 16 November Tencent added Hy4 flash: 224 billion parameters with only 12 billion active, a 1-million-token context and API prices of $0.07 per million input tokens.

Tencent positions Hy4 flash for everyday office and agent work such as research, documents and slides, and says open weights and wider distribution are coming. Its cost claims are based partly on Tencent's own WorkIndex benchmark.

For consumers, the easiest way to use Hy is the Yuanbao app. Developers outside China may find Qwen or DeepSeek better documented in English.
