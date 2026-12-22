---
name: "Tavily"
tagline: "Web search, extract and crawl API built for LLMs and AI agents"
description: "Web search API for AI agents and RAG apps, with extract, crawl and research endpoints, acquired by Nebius in 2026 and still run under its own brand."
website: https://www.tavily.com
company: "Tavily (Nebius)"
country: "United States"
region: us
category: search
subcategory: search-apis
pricing: freemium
platforms: [api]
tags: ["Tavily", "search API", "RAG", "AI agents", "web extraction", "Nebius", "MCP"]
updated: 2026-12-22
added: 2026-12-22T12:00:00+01:00
startingPrice: "Free (1,000 credits a month); Project $30 a month"
openSource: false
sponsored: false
bestFor:
  - "Developers adding web search to LLM apps"
  - "RAG pipelines that need fresh sources"
  - "Agent frameworks such as LangChain"
  - "Prototypes that need a quick, cheap search tool"
features:
  - name: "Search API"
    description: "Returns ranked, cleaned results and content snippets designed for LLM context windows."
  - name: "Extract"
    description: "Pulls the main content from given URLs."
  - name: "Crawl and Map"
    description: "Explores a website and maps or extracts its pages."
  - name: "Research API"
    description: "A deep-research endpoint that became generally available in January 2026."
  - name: "Search depth"
    description: "Basic searches cost one credit and advanced searches two."
  - name: "Integrations"
    description: "Works with popular agent frameworks and offers an MCP server."
useCases:
  - title: "Grounding chatbots"
    description: "Give answers with current web sources."
  - title: "Research agents"
    description: "Collect and summarise information on a topic."
  - title: "Company enrichment"
    description: "Look up facts about businesses."
  - title: "Content monitoring"
    description: "Track news on a subject."
plans:
  - name: "Researcher"
    price: "Free"
    notes: ["1,000 API credits a month"]
  - name: "Project"
    price: "$30/month"
    notes: ["4,000 credits"]
  - name: "Growth"
    price: "$500/month"
    notes: ["100,000 credits"]
  - name: "Pay as you go"
    price: "$0.008/credit"
    notes: ["No commitment"]
  - name: "Enterprise"
    price: "Custom"
    notes: ["Volume and support"]
pricingNote: "All usage is billed in API credits; more advanced requests use more credits. Prices were unchanged after the Nebius acquisition."
pros:
  - "Generous free tier"
  - "Simple API designed for LLMs"
  - "Wide framework support"
  - "Search, extract and crawl in one service"
cons:
  - "Now owned by an AI cloud company, which some see as a vendor risk"
  - "Advanced searches cost more credits"
  - "Quality varies by query type"
gettingStarted:
  - "Sign up and get a free API key."
  - "Install the Python or JavaScript SDK."
  - "Run a search with a natural-language query."
  - "Pass results into your LLM prompt."
  - "Upgrade when you need more credits."
audiences:
  - name: "AI developers"
    description: "Builders of agents and RAG apps."
  - name: "Startups"
    description: "Teams prototyping AI products."
  - name: "Enterprises"
    description: "Companies needing a search layer for internal agents."
faq:
  - q: "What is Tavily?"
    a: "A search API designed for AI agents and LLM applications."
  - q: "Who owns Tavily?"
    a: "Nebius announced the acquisition in February 2026 for a reported $275 million; Tavily keeps its brand."
  - q: "Is Tavily free?"
    a: "Yes, the Researcher plan includes 1,000 API credits a month."
  - q: "Tavily or Exa?"
    a: "Both target AI developers; compare them on your own queries, price per request and features such as crawling."
alternatives: [exa, parallel, perplexity]
sources:
  - https://www.tavily.com/pricing
  - https://www.tavily.com/blog/tavily-is-joining-nebius
  - https://usagepricing.com/blueprint/tavily
  - https://fastcrw.com/blog/tavily-nebius-acquisition
---

Tavily is a web search API built for large language models and AI agents. Instead of a list of links for people, it returns cleaned, ranked content that fits into an LLM's context, which made it a popular default search tool in agent frameworks such as LangChain.

The service has grown into a small platform: a **Search** endpoint, **Extract** for pulling content from specific URLs, **Crawl** and **Map** for exploring whole websites, and a **Research** API for deeper multi-step research, which became generally available in January 2026.

In February 2026 the AI cloud company Nebius agreed to buy Tavily for a reported $275 million, with milestone payments that could take the price to about $400 million. Tavily keeps its brand, and founder Rotem Weiss leads the product inside Nebius. Its public prices did not change: a free Researcher plan with 1,000 credits a month, a $30 Project plan, a $500 Growth plan, pay-as-you-go at $0.008 per credit and custom enterprise deals.

Tavily suits developers who want a quick, well-supported way to give their AI apps current web information. Teams building production systems may want to compare it with alternatives such as Exa or Parallel and keep their search layer easy to swap.
