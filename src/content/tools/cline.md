---
name: "Cline"
tagline: "Open-source coding agent for VS Code, JetBrains and the terminal; bring any model"
description: "Apache-2.0 open-source coding agent that edits files and runs commands with your approval. Free to use; you pay only for the AI models you choose."
website: https://cline.bot
company: "Cline Bot Inc."
country: United States
region: us
category: coding
subcategory: coding-agents
pricing: freemium
platforms: [mac, windows, api]
tags: [Cline, open source, coding agent, VS Code, BYOK]
updated: 2026-12-06
added: 2026-12-06T16:22:37+01:00
founded: "2024"
headquarters: "San Francisco, USA"
startingPrice: "Free (pay for model usage); ClinePass from $9.99/month"
openSource: true
sponsored: false
bestFor:
  - "Developers who want full control over which model they use"
  - "Teams that need an auditable, open-source agent"
  - "Routing through AWS Bedrock, Google Vertex or Azure"
  - "Transparent per-task cost tracking"
features:
  - name: "Plan and Act modes"
    description: "Discuss and plan a change first, then let the agent edit files and run terminal commands, asking approval at each step."
  - name: "Any model provider"
    description: "Bring your own key for Anthropic, OpenAI, Google, DeepSeek, open models or cloud platforms, with no markup."
  - name: "MCP support"
    description: "Connect tools and data sources through the Model Context Protocol."
  - name: "Cost visibility"
    description: "See token usage and cost for every task as it runs."
  - name: "Many surfaces"
    description: "VS Code and JetBrains extensions, a CLI, a desktop app and cloud agents."
  - name: "Cline SDK"
    description: "Embed the Cline agent runtime in your own tools, available since May 2026."
useCases:
  - title: "Feature work"
    description: "Ask Cline to add an endpoint, review its plan, and approve each file edit."
  - title: "Debugging"
    description: "Let the agent run tests, read errors and propose fixes in the terminal."
  - title: "Regulated environments"
    description: "Run the agent with models hosted in your own cloud account."
  - title: "Custom automation"
    description: "Build internal agents on the Cline SDK."
plans:
  - name: "Open Source"
    price: "Free"
    notes: ["Extensions, CLI and desktop app", "Bring your own API keys"]
  - name: "Cline credits"
    price: "Pay as you go"
    notes: ["Use models through Cline's own billing"]
  - name: "ClinePass"
    price: "From $9.99/month"
    notes: ["Optional inference subscription with open-weight models"]
  - name: "Enterprise"
    price: "Custom"
    notes: ["SSO, central billing, SLA, JetBrains support for teams"]
pricingNote: "The agent itself is free. Your real cost is model usage, which can be significant with frontier models. Cline removed its per-seat Teams plan in 2026, leaving Open Source and Enterprise."
pros:
  - "Free, open-source and auditable"
  - "No lock-in: switch models or providers at any time"
  - "Clear cost reporting per task"
  - "Large community and frequent releases"
cons:
  - "Needs API keys and some setup"
  - "Model costs can add up quickly on long tasks"
  - "Less polished than fully integrated editors like Cursor"
gettingStarted:
  - "Install the Cline extension from the VS Code or JetBrains marketplace."
  - "Add an API key for your preferred model provider, or sign in to use Cline credits."
  - "Start in Plan mode and describe the task."
  - "Switch to Act mode and approve file edits and commands one by one."
  - "Add MCP servers or rules files for your project as you go."
audiences:
  - name: "Professional developers"
    description: "Engineers who want an agent they can inspect and configure."
  - name: "Security-conscious companies"
    description: "Teams that must keep code and models inside their own cloud."
  - name: "Tool builders"
    description: "Developers embedding an agent runtime with the SDK."
faq:
  - q: "Is Cline free?"
    a: "Yes. Cline is free and open source under the Apache 2.0 licence. You pay your model provider for usage, or buy Cline credits or ClinePass."
  - q: "Which models work with Cline?"
    a: "Almost any: Anthropic, OpenAI, Google, DeepSeek, open models, and cloud platforms such as AWS Bedrock, Google Vertex and Azure."
  - q: "Does Cline work outside VS Code?"
    a: "Yes. Cline also runs in JetBrains IDEs, as a CLI, as a desktop app and as cloud agents."
  - q: "How is Cline different from Cursor?"
    a: "Cursor is a full editor with its own subscription; Cline is an open-source agent that plugs into your editor and lets you choose and pay for models directly."
alternatives: [claude-code, cursor, openai-codex, kiro]
sources:
  - https://cline.bot
  - https://cline.bot/pricing
  - https://github.com/cline/cline
  - https://www.usagepricing.com/blueprint/cline
  - https://theaiagentindex.com/agents/cline
---

Cline is an open-source AI coding agent made by Cline Bot Inc. in San Francisco. It began in 2024 as a VS Code extension and is now available for JetBrains IDEs, as a command-line tool, as a desktop app and as cloud agents. The code is published on GitHub under the Apache 2.0 licence, and the company says more than 11 million developers have used it.

Cline works in two steps. In **Plan mode** you discuss the task and agree on an approach; in **Act mode** the agent reads and edits files, runs terminal commands and uses a browser, asking for approval before each action. It supports the Model Context Protocol for extra tools and shows the token cost of every task.

The defining choice is **bring your own model**. Cline adds no markup: you connect your own keys for Anthropic, OpenAI, Google, DeepSeek or a cloud platform, or use Cline's credits. In 2026 the company dropped its per-seat Teams plan, added an optional ClinePass subscription for open-weight models, and released an SDK for embedding the agent.

Cline suits developers who want control and transparency. People who prefer a ready-made, all-in-one editor with a flat subscription may be happier with Cursor or Kiro.
