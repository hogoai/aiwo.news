---
name: "Weaviate"
tagline: "Open-source, AI-native vector database from Amsterdam"
description: "Open-source vector database from Amsterdam with native hybrid search, built-in vectorisation and a managed cloud with a free tier."
website: https://weaviate.io
company: "Weaviate B.V."
country: "Netherlands"
region: europe
category: coding
subcategory: developer-platforms
pricing: freemium
platforms: [web, api]
tags: ["Weaviate", "vector database", "hybrid search", "RAG", "open source", "Amsterdam"]
updated: 2026-12-20
added: 2026-12-20T11:06:23+01:00
founded: "2019"
headquarters: "Amsterdam, Netherlands"
startingPrice: "Free (open source and cloud free tier); Flex from $45/month"
openSource: true
sponsored: false
bestFor:
  - "Developers who want hybrid keyword and vector search out of the box"
  - "Teams that want the same engine self-hosted or managed"
  - "Multi-tenant SaaS products"
  - "Companies building RAG with built-in embedding services"
features:
  - name: "Hybrid search"
    description: "Combines BM25 keyword search and vector search in one query."
  - name: "Built-in vectorisation"
    description: "Creates embeddings automatically through integrated model providers or Weaviate Embeddings."
  - name: "Multi-tenancy"
    description: "Separates data per customer efficiently in one cluster."
  - name: "Weaviate Cloud"
    description: "Managed service with Free, Flex and Premium plans, plus dedicated and BYOC options."
  - name: "Query Agent"
    description: "An add-on agent that turns natural-language questions into database queries."
  - name: "Open source"
    description: "The core engine is released under the BSD-3 licence."
useCases:
  - title: "RAG applications"
    description: "Ground chatbot answers in your own documents."
  - title: "Semantic search"
    description: "Search by meaning across product catalogues or knowledge bases."
  - title: "Multi-tenant SaaS"
    description: "Give each customer an isolated vector index."
  - title: "Recommendations"
    description: "Find similar items by embedding."
plans:
  - name: "Community (self-hosted)"
    price: "$0"
    notes: ["BSD-3 open source"]
  - name: "Cloud Free"
    price: "$0"
    notes: ["Always-free sandbox with limits"]
  - name: "Flex"
    price: "From $45/month"
    notes: ["Pay-as-you-go by stored dimensions"]
  - name: "Premium"
    price: "From $400/month"
    notes: ["Prepaid, higher reliability"]
  - name: "Enterprise / BYOC"
    price: "Custom"
    notes: ["Dedicated, HIPAA on AWS"]
pricingNote: "Weaviate Cloud prices in USD as reported in late 2026; cost depends mainly on stored vector dimensions, compression and availability tier."
pros:
  - "Native hybrid search and built-in vectorisation"
  - "Same open-source code for self-hosted and cloud"
  - "Free tier for experiments"
cons:
  - "Dimension-based billing takes some calculation"
  - "Premium tiers carry minimum spend"
  - "Large deployments need careful tuning of indexes and compression"
gettingStarted:
  - "Create a free Weaviate Cloud sandbox or run it with Docker."
  - "Install the Python or TypeScript client."
  - "Define a collection and choose a vectoriser."
  - "Import objects; Weaviate creates the vectors."
  - "Run hybrid or vector queries from your app."
audiences:
  - name: "AI engineers"
    description: "Developers building RAG and search."
  - name: "SaaS builders"
    description: "Teams that need multi-tenant data separation."
  - name: "Data teams"
    description: "People indexing large document collections."
faq:
  - q: "Is Weaviate free?"
    a: "The open-source engine is free to self-host, and Weaviate Cloud has a free tier. Paid Flex plans start at about $45 a month."
  - q: "Where is Weaviate based?"
    a: "Weaviate B.V. was founded in Amsterdam in 2019 by Bob van Luijt and Etienne Dilocker."
  - q: "What is hybrid search?"
    a: "A query that mixes keyword matching with vector similarity, which often finds better results than either alone."
  - q: "Weaviate or Qdrant?"
    a: "Both are European, open source and offer managed clouds; Weaviate stresses built-in vectorisation and hybrid search."
alternatives: [qdrant, haystack, llamaindex]
sources:
  - https://weaviate.io/pricing
  - https://markaicode.com/pricing/weaviate-pricing/
  - https://usagepricing.com/blueprint/weaviate
  - https://atlan.com/know/ai-agent/data-for-ai/what-is-weaviate.md
---

Weaviate is an open-source vector database that stores data objects together with their embeddings. It is designed for AI applications such as retrieval-augmented generation, semantic search and recommendations, and it is one of Europe's best-known AI infrastructure companies.

Bob van Luijt and Etienne Dilocker incorporated Weaviate in Amsterdam in 2019, building on an open-source project they had been developing since 2016. The core engine is released under the permissive BSD-3 licence, so anyone can run it for free.

Weaviate's standout features are **native hybrid search**, which combines keyword and vector search in one query, and **built-in vectorisation**, which creates embeddings automatically through integrated model providers. Multi-tenancy makes it a common choice for SaaS products that need to keep each customer's data separate.

The managed service, **Weaviate Cloud**, has an always-free tier, a pay-as-you-go Flex plan from about $45 a month and a prepaid Premium plan. Billing is based largely on stored vector dimensions. Weaviate suits teams that want a full-featured, open vector database with search features built in; teams with very simple needs may find lighter tools sufficient.
