---
name: "Claude Code"
tagline: "Anthropic's coding agent for the terminal, IDE and cloud"
description: "Anthropic's agentic coding tool that reads a codebase, edits files, runs commands and opens pull requests, from the terminal or IDE."
website: https://claude.com/product/claude-code
company: "Anthropic"
country: United States
region: us
category: coding
subcategory: coding-agents
pricing: paid
platforms: [mac, windows, web, api]
tags: [Claude Code, Anthropic, coding agents, Claude]
updated: 2026-12-05
added: 2026-12-05T23:40:11+01:00
founded: "2025 (product)"
headquarters: "San Francisco, USA"
startingPrice: "Included in Claude Pro $20/month; Max $100, Ultra $200"
sponsored: false
bestFor:
  - "Developers who prefer working in the terminal"
  - "Large refactors and multi-step changes across a repository"
  - "Teams automating code review and routine fixes"
  - "Engineers who want the latest Claude models for coding"
features:
  - name: "Agentic coding in the terminal"
    description: "Understands the repository, plans a change, edits many files and runs tests and commands to check its work."
  - name: "IDE integrations"
    description: "Works inside VS Code, Cursor and other forks, and JetBrains IDEs, showing diffs you can accept or reject."
  - name: "Web and desktop sessions"
    description: "Run tasks in the cloud from a browser or the Claude apps and get back a branch or pull request."
  - name: "Git and GitHub workflow"
    description: "Creates commits and pull requests and can run in GitHub Actions for automated reviews and fixes."
  - name: "Extensible with MCP and skills"
    description: "Connects to tools and data through the Model Context Protocol and reusable skills."
  - name: "Permission controls"
    description: "Asks before running commands or editing files unless you allow actions in advance."
useCases:
  - title: "Feature work"
    description: "Describe a feature and let Claude Code implement and test it."
  - title: "Codebase onboarding"
    description: "Ask how a project is structured before changing it."
  - title: "Migrations and refactors"
    description: "Update a framework version or rename an API across many files."
  - title: "Automated review"
    description: "Run on pull requests to flag bugs and suggest fixes."
plans:
  - name: "Pro"
    price: "$20/month ($17 billed yearly)"
    notes: ["Claude Code included", "Usage shared with Claude chat"]
  - name: "Max"
    price: "$100/month"
    notes: ["About 5x Pro usage per session", "Called Max 5x until October 2026"]
  - name: "Ultra"
    price: "$200/month"
    notes: ["About 20x Pro usage per session", "Called Max 20x until October 2026"]
  - name: "Team / Enterprise"
    price: "Per seat; custom"
    notes: ["Admin controls, SSO, central billing"]
  - name: "API"
    price: "Pay per token"
    notes: ["Use with an Anthropic API key at model prices"]
pricingNote: "US prices before tax. The free Claude plan does not include Claude Code. Usage limits reset every five hours with weekly caps; automated use can draw on separate credits."
pros:
  - "Among the strongest coding agents on independent benchmarks"
  - "Works in the terminal, IDE, browser and CI"
  - "Same subscription as Claude chat"
  - "Fine-grained permission controls"
cons:
  - "Heavy use needs Max or Ultra"
  - "Usage limits can interrupt long sessions on Pro"
  - "Changes still need careful human review"
gettingStarted:
  - "Subscribe to Claude Pro, Max or Ultra, or create an API key."
  - "Install Claude Code from the official instructions and run it inside your project folder."
  - "Sign in and let it read the repository."
  - "Describe a task in plain language and review the proposed changes."
  - "Approve commands and edits, then commit through your normal Git workflow."
audiences:
  - name: "Software engineers"
    description: "A capable agent for daily development."
  - name: "Engineering teams"
    description: "Automated reviews and routine fixes in CI."
  - name: "Technical founders"
    description: "Building products with a small team."
faq:
  - q: "How much does Claude Code cost?"
    a: "Claude Code is included in Claude Pro ($20 a month, $17 billed yearly), Max ($100) and Ultra ($200), as well as Team and Enterprise plans. It is not included in the free plan; you can also pay per token with an API key."
  - q: "What are Max and Ultra?"
    a: "On 30 October 2026 Anthropic renamed Max 5x to Max ($100 a month) and Max 20x to Ultra ($200 a month)."
  - q: "Does Claude Code work in my IDE?"
    a: "Yes. Besides the terminal, it integrates with VS Code and its forks and with JetBrains IDEs."
  - q: "Is Claude Code the same as Claude?"
    a: "Claude Code is Anthropic's coding agent; it uses the same Claude models and the same subscription as the Claude chat app."
alternatives: [openai-codex, cursor, github-copilot, devin]
sources:
  - https://www.morphllm.com/claude-code-pricing
  - https://dupple.com/learn/claude-code-pricing
  - https://decodethefuture.org/?p=4367
  - https://www.ssdnodes.com/learn/claude-plans-which-one-do-you-need
---

Claude Code is Anthropic's agentic coding tool. It launched in 2025 as a command-line program and now also runs in IDEs, in the browser and in the Claude desktop apps. It reads a codebase, plans changes, edits files, runs tests and commands, and can open pull requests.

Developers use it in two main ways: interactively, where Claude Code proposes diffs and asks permission before running commands, or delegated, where a task runs in the cloud or in GitHub Actions and comes back as a branch or pull request. It connects to external tools through the Model Context Protocol and reusable skills.

Claude Code is included in Anthropic's paid subscriptions and shares usage with Claude chat. In 2026 Anthropic doubled five-hour limits in May and, on 30 October, renamed its top plans: Max 5x became **Max** ($100) and Max 20x became **Ultra** ($200).

The main caveat is cost for heavy users. Long agent sessions on Pro can hit limits, which pushes professionals to Max or Ultra, and like all coding agents its changes need careful review. Developers who prefer an editor-first experience may like Cursor; those already paying for ChatGPT can try OpenAI Codex.
