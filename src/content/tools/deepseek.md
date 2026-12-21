---
name: DeepSeek
tagline: "China's open-weight AI lab with a free assistant and low-cost API"
description: "Chat assistant and developer API from Chinese AI lab DeepSeek, known for its open-weights models."
website: https://www.deepseek.com
company: DeepSeek
country: China
region: china
category: chat
subcategory: ai-assistants
pricing: freemium
platforms: [web, ios, android, api]
tags: [DeepSeek, open source, Chinese AI, reasoning]
updated: 2026-12-04
added: 2026-12-03T18:11:54+01:00
founded: "2023"
headquarters: "Hangzhou, China"
startingPrice: "App free; API pay per token"
openSource: true
sponsored: false
bestFor:
  - "Free access to a strong reasoning assistant"
  - "Developers who need a cheap, capable API"
  - "Companies that want to self-host frontier open models"
  - "Coding and maths-heavy questions"
features:
  - name: "DeepSeek V4 family"
    description: "V4 Pro, a 1.6-trillion-parameter open-weight model, handles demanding reasoning and agent work; the Flash models are faster and cheaper."
  - name: "Free chat app"
    description: "Web, iOS and Android apps with reasoning (DeepThink) and web search, free of charge."
  - name: "1M-token context"
    description: "V4 models accept up to one million tokens of context, enough for large codebases or document sets."
  - name: "Open weights"
    description: "DeepSeek publishes model weights under permissive licences, so anyone can download and run them."
  - name: "OpenAI and Anthropic compatible API"
    description: "Developers can switch existing code by changing the base URL; the API also works with coding agents."
  - name: "Context caching"
    description: "Repeated input is billed at a fraction of the normal rate, cutting costs for chat and agent workloads."
useCases:
  - title: "Coding assistant"
    description: "Use DeepSeek in the app or via API inside tools such as Claude Code-compatible agents and IDE plugins."
  - title: "Low-cost production AI"
    description: "Run chatbots, classification and extraction at a fraction of Western API prices."
  - title: "On-premise deployment"
    description: "Host DeepSeek models in your own data centre for data-sensitive industries."
  - title: "Study and research"
    description: "Work through maths, science and logic problems with step-by-step reasoning."
plans:
  - name: "Chat app"
    price: "Free"
    notes: ["Web, iOS and Android", "Reasoning and web search"]
  - name: "API: V4 Pro"
    price: "$0.66 in / $1.98 out per 1M tokens (off-peak)"
    notes: ["$1.32 / $3.96 at peak times", "Cache hits much cheaper"]
  - name: "API: Flash models"
    price: "Lower per-token rates"
    notes: ["Fast, cheapest option for high volume", "Peak and off-peak pricing"]
  - name: "Open weights"
    price: "Free to download"
    notes: ["Self-host on your own hardware"]
pricingNote: "API prices are per million tokens in USD. DeepSeek cut V4 Pro prices by 75% in May 2026 and later introduced peak and off-peak rates as demand strained capacity; check api-docs.deepseek.com for current figures."
pros:
  - "Free, capable consumer app"
  - "Among the cheapest frontier-class APIs"
  - "Open weights allow full control and self-hosting"
  - "Drop-in compatibility with OpenAI and Anthropic API formats"
cons:
  - "Consumer app data is stored in China, a concern for many companies"
  - "Fewer consumer features (images, voice, integrations) than big US assistants"
  - "Servers can be congested at peak times"
  - "Some topics are restricted in line with Chinese regulations"
gettingStarted:
  - "Open chat.deepseek.com or install the DeepSeek app and sign up."
  - "Turn on DeepThink for harder reasoning questions and search for current topics."
  - "Developers: create an API key on platform.deepseek.com and point your OpenAI or Anthropic SDK at the DeepSeek base URL."
  - "To self-host, download weights from Hugging Face and serve them with an inference engine such as vLLM or SGLang."
audiences:
  - name: "Developers and startups"
    description: "Building AI products with tight budgets."
  - name: "Enterprises"
    description: "Self-hosting open models for privacy and control."
  - name: "Students"
    description: "Free reasoning help for maths and science."
  - name: "AI researchers"
    description: "Studying and fine-tuning open frontier models."
faq:
  - q: "Is DeepSeek free?"
    a: "Yes, the DeepSeek chat app is free on the web and mobile. The API is paid per token, and the open-weight models are free to download."
  - q: "Is DeepSeek open source?"
    a: "DeepSeek releases its model weights openly, including V4 Pro, so anyone can download, run and fine-tune them. Training data and full training code are not published."
  - q: "Is it safe to use DeepSeek for company data?"
    a: "The consumer app stores data on servers in China, which many companies' policies do not allow. Self-hosting the open models avoids sending data to DeepSeek."
  - q: "How cheap is the DeepSeek API?"
    a: "V4 Pro costs $0.66 per million input tokens and $1.98 per million output tokens off-peak, roughly double at peak times, with cache hits far cheaper. Flash models cost less."
  - q: "Why did DeepSeek become famous?"
    a: "In January 2025 its open-weight R1 reasoning model matched leading US models at a fraction of the reported training cost, shaking global markets."
alternatives: [qwen, kimi, zai-glm, chatgpt]
sources:
  - https://api-docs.deepseek.com/quick_start/pricing
  - https://www.deepseek.com/
---

DeepSeek is an AI research lab based in Hangzhou, China, founded in 2023 and backed by the quantitative hedge fund High-Flyer. It became globally famous in January 2025, when its open-weight **R1** reasoning model matched top US models at a fraction of the reported cost, briefly wiping hundreds of billions of dollars off Western tech stocks.

DeepSeek offers two products. The **chat app**, on the web, iOS and Android, is free and includes step-by-step reasoning (DeepThink) and web search. The **API** gives developers access to the same models at some of the lowest prices in the industry, with OpenAI- and Anthropic-compatible endpoints so existing code and coding agents can switch with minimal changes.

The current **V4 family**, launched in April 2026, includes **V4 Pro**, a 1.6-trillion-parameter model released with open weights, and faster **Flash** models. All support a one-million-token context window. DeepSeek made a 75% price cut on V4 Pro permanent in May 2026, then later introduced peak and off-peak pricing as demand outgrew capacity.

The main caveat for international users is data location: the consumer app stores data in China and follows Chinese content rules. Many companies therefore self-host the open models instead, which gives them DeepSeek's capabilities under their own control.
