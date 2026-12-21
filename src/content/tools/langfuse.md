---
name: "Langfuse"
tagline: "Open-source LLM observability, evals and prompt management from Berlin"
description: "Open-source platform from Berlin for tracing, evaluating and improving LLM apps and AI agents, with prompt management and a free self-hosted option; part of ClickHouse since 2026."
website: https://langfuse.com
company: "Langfuse (ClickHouse)"
country: Germany
region: europe
category: coding
subcategory: developer-platforms
pricing: freemium
platforms: [web, api]
tags: [Langfuse, ClickHouse, LLM observability, evals, prompt management, open source, Berlin, YC]
updated: 2026-12-18
added: 2026-12-18T09:19:41+01:00
founded: "2023"
headquarters: "Berlin, Germany"
startingPrice: "Free (Hobby and self-hosted); Core $29/month"
openSource: true
sponsored: false
bestFor:
  - "Engineering teams running LLM apps or agents in production"
  - "Teams that want to self-host observability for data control"
  - "Product teams managing and versioning prompts"
  - "Companies evaluating model quality over time"
features:
  - name: "Tracing"
    description: "Records every LLM call, tool call and agent step so teams can debug and analyse behaviour."
  - name: "Evaluations"
    description: "Runs LLM-as-a-judge, human annotation and dataset experiments to measure quality."
  - name: "Prompt management"
    description: "Versions, deploys and tests prompts outside the code base."
  - name: "Cost and latency analytics"
    description: "Dashboards show token use, cost and latency per model, user or feature."
  - name: "Open source"
    description: "The core is MIT-licensed and can be self-hosted, running on ClickHouse for scale."
  - name: "Integrations"
    description: "SDKs for Python and JavaScript and integrations with OpenAI, LangChain, LlamaIndex and OpenTelemetry."
useCases:
  - title: "Debugging agents"
    description: "Find where a multi-step agent went wrong."
  - title: "Quality monitoring"
    description: "Track answer quality after changing a model or prompt."
  - title: "Cost control"
    description: "See which features or users drive LLM spending."
  - title: "Prompt iteration"
    description: "Let non-engineers update prompts safely with versioning."
plans:
  - name: "Hobby"
    price: "$0"
    notes: ["Langfuse Cloud with usage limits"]
  - name: "Self-hosted"
    price: "$0"
    notes: ["MIT-licensed open source"]
  - name: "Core"
    price: "$29/month"
    notes: ["More usage and longer data retention"]
  - name: "Pro"
    price: "$199/month"
    notes: ["Higher limits and advanced features"]
  - name: "Teams add-on / Enterprise"
    price: "$499 / $2,499 per month"
    notes: ["SSO, SCIM, SLAs and compliance"]
pricingNote: "Langfuse Cloud prices in USD before tax as reported in 2026; usage beyond plan allowances is billed on graduated pricing. Self-hosting the open-source version is free."
pros:
  - "Open source and self-hostable"
  - "Covers tracing, evals and prompts in one tool"
  - "Backed by ClickHouse after the 2026 acquisition"
cons:
  - "Self-hosting at scale needs ClickHouse and infrastructure skills"
  - "Enterprise features such as SCIM sit in expensive tiers"
  - "Mainly for technical teams"
gettingStarted:
  - "Sign up for Langfuse Cloud or deploy it with Docker."
  - "Install the Python or JavaScript SDK."
  - "Wrap your LLM calls or connect via OpenTelemetry."
  - "Open the traces view to inspect calls."
  - "Add evaluations and manage prompts as your app grows."
audiences:
  - name: "AI engineers"
    description: "Developers building LLM features and agents."
  - name: "Product teams"
    description: "People who own prompt quality and user experience."
  - name: "Platform teams"
    description: "Teams providing shared AI infrastructure."
faq:
  - q: "Is Langfuse free?"
    a: "Yes. The open-source version is free to self-host, and Langfuse Cloud has a free Hobby tier. Paid cloud plans start at $29 a month."
  - q: "Who owns Langfuse?"
    a: "ClickHouse acquired Langfuse in January 2026. The team continues to build Langfuse from Berlin and San Francisco."
  - q: "Is Langfuse open source?"
    a: "Yes, under the MIT licence."
  - q: "How is Langfuse different from LangSmith?"
    a: "Both offer tracing and evals; Langfuse is open source and framework-agnostic, while LangSmith is closely tied to LangChain."
alternatives: [langsmith, haystack, llamaindex]
sources:
  - https://langfuse.com/blog/joining-clickhouse
  - https://www.langfuse.com/press
  - https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability
  - https://dev.to/beton/langfuse-pricing-teardown-2026-2pi9
  - https://www.invest-in.berlin/n/berlins-langfuse-joins-clickhouse/
---

Langfuse is an open-source platform for observing and improving applications built on large language models. Founded in Berlin in 2023 by Marc Klingen, Max Deichmann and Clemens Rawert, it went through Y Combinator's Winter 2023 batch and became one of the most widely used open-source tools for LLM observability.

Developers add Langfuse to their apps through SDKs or OpenTelemetry. It records every model call, tool call and agent step as a trace, so teams can see exactly what happened, what it cost and how long it took. On top of tracing, Langfuse offers evaluations, including LLM-as-a-judge, human annotation and dataset experiments, and prompt management, which lets teams version and deploy prompts without changing code.

In January 2026 ClickHouse acquired Langfuse. The fit is natural: since version 3, Langfuse has stored its data on ClickHouse in both its cloud and self-hosted editions. The team continues to build Langfuse from Berlin and San Francisco, and in March 2026 shipped a new data model that sped up dashboards more than tenfold.

Langfuse suits technical teams that want an open, self-hostable tool. Teams deeply invested in LangChain may prefer LangSmith.
