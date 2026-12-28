---
name: "Langflow"
tagline: "Open-source visual builder for model and agent workflows"
description: "Build and serve AI workflows by connecting configurable components, models and tools in a Python-based visual editor."
website: "https://www.langflow.org/"
company: "IBM / Langflow"
country: "United States"
region: "us"
category: "agents"
pricing: "free"
platforms: ["web","api"]
tags: ["Langflow","IBM / Langflow","Visual flows","Model choice","Vector stores"]
updated: "2026-12-28"
added: "2026-12-28T17:08:00+01:00"
startingPrice: "$0 license fee"
openSource: true
sponsored: false
bestFor: ["RAG prototypes: Build a document question-answering flow","Agent experiments: Connect tools and models","API workflows: Serve a tested flow to an app","Education: Visualize how AI pipelines operate"]
features: [{"name":"Visual flows","description":"Connect functional nodes on a canvas"},{"name":"Model choice","description":"Use compatible model providers"},{"name":"Vector stores","description":"Connect retrieval components"},{"name":"Agents","description":"Build tool-using workflows"},{"name":"MCP","description":"Work with Model Context Protocol integrations"},{"name":"Python components","description":"Extend functionality with custom code"}]
useCases: [{"title":"RAG prototypes","description":"Build a document question-answering flow"},{"title":"Agent experiments","description":"Connect tools and models"},{"title":"API workflows","description":"Serve a tested flow to an app"},{"title":"Education","description":"Visualize how AI pipelines operate"}]
plans: [{"name":"Open source","price":"$0 license fee","notes":["MIT-licensed code"]},{"name":"Self-hosted","price":"Infrastructure and model charges","notes":["Operator pays providers"]},{"name":"Commercial services","price":"Contact provider","notes":["Support and cloud options vary"]}]
pricingNote: "Pricing checked on the cited official pages on December 28, 2026. Amounts are quoted in the displayed currency before applicable tax unless the provider states otherwise. Billing periods, regional availability, quotas and promotions can change; confirm the checkout or contract."
pros: ["Model-agnostic design","Visual and extensible","MIT license"]
cons: ["Hosting and model usage cost extra","Complex flows need engineering","Production security is operator responsibility"]
gettingStarted: ["Install or launch Langflow","Create a flow","Configure model credentials and nodes","Test and deploy with appropriate access controls"]
audiences: [{"name":"RAG prototypes","description":"Build a document question-answering flow"},{"name":"Agent experiments","description":"Connect tools and models"},{"name":"API workflows","description":"Serve a tested flow to an app"}]
faq: [{"q":"How much does Langflow cost?","a":"Open source: $0 license fee. Self-hosted: Infrastructure and model charges. Commercial services: Contact provider. Confirm the current billing conditions."},{"q":"What can I use Langflow for?","a":"Build a document question-answering flow. Connect tools and models."},{"q":"Does Langflow support an API?","a":"The cited product documentation describes API access; check authentication, plan restrictions and available endpoints."},{"q":"What should I check before adopting Langflow?","a":"Hosting and model usage cost extra. Complex flows need engineering. Production security is operator responsibility. Compare results on a representative test before relying on them."}]
alternatives: ["flowise","dify","n8n"]
sources: ["https://www.langflow.org/","https://github.com/langflow-ai/langflow","https://docs.langflow.org/"]
---

Langflow is offered by IBM / Langflow (United States). Build and serve AI workflows by connecting configurable components, models and tools in a Python-based visual editor. Because Langflow components represent individual steps, a developer can inspect the retrieval stage separately from model generation and adjust the workflow iteratively. This is useful for prototypes where changing a model, prompt or database should not require rewriting the entire application.

Langflow documentation describes support for both agents and MCP, extending the visual workflow concept beyond simple prompt chains. Its public repository uses the MIT license. Commercial hosting and support should be evaluated separately from the free code.

For a pilot, define which sources and actions are permitted and design an approval boundary for anything that could affect business records. Evaluate not only the final answer but also how the system handles missing documents, contradictory instructions and unavailable integrations.

The main limitations to consider are: hosting and model usage cost extra; complex flows need engineering; production security is operator responsibility. Before committing, follow the getting-started steps above and compare the results with the intended production requirements. This directory profile is based on public product material rather than a hands-on test.
