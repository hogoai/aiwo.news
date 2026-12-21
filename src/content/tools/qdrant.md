---
name: "Qdrant"
tagline: "Open-source vector database written in Rust, built in Berlin"
description: "Open-source vector search engine from Berlin for RAG, semantic search and AI agents, with a free cloud tier and usage-based managed clusters."
website: https://qdrant.tech
company: "Qdrant Solutions GmbH"
country: "Germany"
region: europe
category: coding
subcategory: developer-platforms
pricing: freemium
platforms: [web, api]
tags: ["Qdrant", "vector database", "RAG", "semantic search", "open source", "Rust", "Berlin"]
updated: 2026-12-20
added: 2026-12-20T11:06:23+01:00
founded: "2021"
headquarters: "Berlin, Germany"
startingPrice: "Free (open source and 1 GB cloud cluster)"
openSource: true
sponsored: false
bestFor:
  - "Developers building RAG and semantic search"
  - "Teams that want to self-host vector search"
  - "Companies needing EU hosting or hybrid cloud"
  - "High-traffic apps that want predictable cluster pricing"
features:
  - name: "Vector search engine"
    description: "Stores embeddings with payloads and finds similar items fast, with filters on metadata."
  - name: "Hybrid search"
    description: "Combines dense and sparse vectors for keyword plus semantic retrieval."
  - name: "Qdrant Cloud"
    description: "Managed clusters on AWS, Google Cloud and Azure, billed by vCPU, RAM and disk rather than per query."
  - name: "Hybrid and private cloud"
    description: "Runs the data plane in the customer's own environment for data-residency needs."
  - name: "Cloud inference"
    description: "Generates embeddings with selected hosted models inside Qdrant Cloud."
  - name: "Client libraries"
    description: "SDKs for Python, JavaScript/TypeScript, Go and Rust, plus MCP servers for agents."
useCases:
  - title: "RAG for chatbots"
    description: "Retrieve the right document chunks before an LLM answers."
  - title: "Product search"
    description: "Find similar products by meaning, not only keywords."
  - title: "Recommendations"
    description: "Suggest items based on vector similarity."
  - title: "Agent memory"
    description: "Give AI agents a long-term memory store."
plans:
  - name: "Open source"
    price: "$0"
    notes: ["Self-hosted, Apache 2.0 licence"]
  - name: "Free Tier"
    price: "$0"
    notes: ["0.5 vCPU, 1 GB RAM, 4 GB disk", "No credit card"]
  - name: "Standard"
    price: "Usage-based"
    notes: ["Dedicated clusters billed hourly by resources"]
  - name: "Premium / Hybrid / Private"
    price: "Custom"
    notes: ["SSO, private links, 99.9% SLA, minimum spend"]
pricingNote: "Qdrant Cloud charges for cluster resources, not per query or per vector; exact rates appear in its pricing calculator. Checked December 2026."
pros:
  - "Fast Rust engine with a permissive open-source licence"
  - "Generous free cloud tier and predictable cluster pricing"
  - "Strong option for EU data residency"
cons:
  - "Usage-based pricing needs sizing before you can estimate a bill"
  - "Self-hosting at scale requires infrastructure skills"
  - "Faces competition from databases that added vector search"
gettingStarted:
  - "Run Qdrant locally with Docker or create a free cloud cluster."
  - "Install a client library, for example the Python SDK."
  - "Create a collection and upload vectors with payloads."
  - "Query by vector and add metadata filters."
  - "Move to a Standard cluster when you go to production."
audiences:
  - name: "AI engineers"
    description: "Developers adding retrieval to LLM apps."
  - name: "Search teams"
    description: "Teams building semantic or hybrid search."
  - name: "Platform teams"
    description: "Engineers running shared AI infrastructure."
faq:
  - q: "Is Qdrant free?"
    a: "Yes. The open-source engine is free to self-host, and Qdrant Cloud has a free 1 GB cluster with no credit card. Paid clusters are billed by resource use."
  - q: "Where is Qdrant based?"
    a: "Qdrant Solutions GmbH was founded in Berlin in 2021 by André Zayarni and Andrey Vasnetsov."
  - q: "How is Qdrant funded?"
    a: "It raised a $28 million Series A in 2024 and a $50 million Series B in March 2026."
  - q: "Qdrant or Weaviate?"
    a: "Both are open source with managed clouds. Qdrant bills cloud clusters by resources; Weaviate bills largely by stored vector dimensions."
alternatives: [weaviate, haystack, llamaindex]
sources:
  - https://qdrant.tech/pricing
  - https://siliconangle.com/2026/03/12/qdrant-raises-50m-bring-flexible-vector-search-production-ai-systems
  - https://www.startbase.de/news/50-millionen-dollar-series-b-fuer-qdrant/
  - https://usagepricing.com/blueprint/qdrant
---

Qdrant is an open-source vector database, the kind of storage that sits behind most retrieval-augmented generation (RAG) apps, semantic search features and AI agent memories. It stores embeddings, the numerical fingerprints that AI models produce for text, images or other data, and finds the most similar items in milliseconds.

The company, Qdrant Solutions GmbH, was founded in Berlin in 2021 by André Zayarni and Andrey Vasnetsov. Its engine is written in Rust, which gives it a reputation for speed and efficient memory use. In March 2026 Qdrant raised a $50 million Series B to position what it calls composable vector search as core AI infrastructure, after a $28 million Series A in 2024.

Developers can run Qdrant themselves for free or use **Qdrant Cloud** on AWS, Google Cloud or Azure. The free cloud tier offers a single node with 1 GB of RAM. Paid clusters are billed by vCPU, memory and disk, with no charge per query or per vector, which makes costs predictable for busy production systems. Hybrid and private cloud options keep the data inside a customer's own environment, a common requirement in Europe.

Qdrant suits engineering teams that want an open, fast and self-hostable vector store. Teams that prefer not to size clusters at all may find serverless, per-request databases simpler to budget.
