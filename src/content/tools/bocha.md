---
name: "Bocha"
tagline: "Chinese AI search engine and low-cost web search API for agents and RAG"
description: "Chinese search engine built for AI applications, with a web search API, semantic search with structured cards and a reranking API, plus an ad-free consumer AI search."
website: https://bochaai.com
company: "Bocha AI"
country: China
region: china
category: search
subcategory: search-apis
pricing: freemium
platforms: [web, api]
tags: [Bocha, search API, AI search, RAG, AI agents, MCP, China]
updated: 2026-12-07
added: 2026-12-07T21:36:57+01:00
startingPrice: "1,000 free API calls; packs from about 3.6 yuan per 1,000 calls"
openSource: false
sponsored: false
bestFor:
  - "Chinese developers adding web search to chatbots and agents"
  - "RAG systems that need Chinese web content"
  - "Teams that want data to stay in China"
  - "Low-cost, high-volume search"
features:
  - name: "Web Search API"
    description: "Returns page titles, URLs and summaries from billions of web pages and content sources."
  - name: "Semantic search with cards"
    description: "Understands natural-language queries and returns structured cards for weather, encyclopedias, news and more."
  - name: "Semantic rerank API"
    description: "Reorders results by relevance for AI applications."
  - name: "Freshness filters"
    description: "Limit results to the past day, week or other time ranges."
  - name: "MCP server"
    description: "Connects Bocha search to MCP clients such as Claude Desktop and Cline."
  - name: "Consumer AI search"
    description: "An ad-free AI search that combines several Chinese large models."
useCases:
  - title: "Chatbot knowledge"
    description: "Give a chatbot current Chinese web information."
  - title: "Agent tools"
    description: "Use Bocha as the search plugin in Coze and other agent builders."
  - title: "Vertical lookups"
    description: "Query weather, news, finance or medical information."
  - title: "Enterprise retrieval"
    description: "Build internal search with domestic data hosting."
plans:
  - name: "Free trial"
    price: "Free"
    notes: ["1,000 API calls to get started"]
  - name: "API resource packs"
    price: "From about 3.6 yuan per 1,000 calls"
    notes: ["Pay for the volume you need"]
pricingNote: "Prices in yuan as listed on Bocha's open platform and developer guides; promotions change often. English-language coverage is weaker than international search APIs."
pros:
  - "Very low price per call"
  - "Strong coverage of Chinese content with structured cards"
  - "Domestic service, so data stays in China"
cons:
  - "Less English and international coverage"
  - "Documentation mainly in Chinese"
  - "Smaller company than Baidu or Alibaba"
gettingStarted:
  - "Register on Bocha's open platform and get an API key."
  - "Claim the free 1,000-call pack."
  - "Call the Web Search API or set up the MCP server."
  - "Add semantic rerank if you need better ranking."
audiences:
  - name: "AI developers in China"
    description: "Teams building chatbots and agents."
  - name: "Enterprises"
    description: "Companies needing domestic search data."
  - name: "Agent platform users"
    description: "Builders on Coze and similar tools."
faq:
  - q: "What is Bocha?"
    a: "Bocha is a Chinese search engine designed for AI applications. It provides web search and semantic search APIs, plus a consumer AI search."
  - q: "How much does Bocha cost?"
    a: "New users get 1,000 free API calls; resource packs start at about 3.6 yuan per 1,000 calls."
  - q: "Does Bocha work with MCP?"
    a: "Yes. There is an MCP server that connects Bocha search to clients such as Claude Desktop and Cline."
  - q: "Is it good for English searches?"
    a: "Its strength is Chinese content; English coverage is less complete than international search APIs."
alternatives: [exa, brave-search, metaso, nano-ai]
sources:
  - https://adg.csdn.net/696f3d05437a6b403369bd4b.html
  - https://mcp.aibase.com/tw/server/1916342454254804994
  - https://moge.ai/product/bocha-ai-search
  - https://docs.console.zenlayer.com/api/cn/compute/mcpg/web-search/bochaai
  - https://select.keenable.ai/r/web-search-apis-china-market-comparison/3G5FI8ZzfPffaploN_Zmqw
---

Bocha (博查) is a Chinese search engine built for AI. While most search engines are designed for people, Bocha focuses on supplying clean, structured web data to chatbots, AI agents and retrieval-augmented generation (RAG) systems in China.

Its **Web Search API** returns titles, URLs and summaries from billions of web pages and ecosystem content sources, with filters for freshness. **Semantic search** understands natural-language questions and returns structured "cards" for verticals such as weather, encyclopedias, news, health and travel, and a **rerank API** reorders results for AI use. An MCP server connects Bocha to clients such as Claude Desktop and Cline, and it is widely used as a search plugin in the open-source edition of Coze.

Bocha also runs an ad-free consumer AI search that combines several Chinese large models, including ByteDance's, Alibaba's Qwen and Moonshot's Kimi, and cites its sources.

The main appeal for developers is price. New users get 1,000 free calls, and resource packs start at about 3.6 yuan per 1,000 calls, well below most international search APIs. It is strongest on Chinese content; for English or global coverage, Exa or Brave remain better choices.
