---
name: "Cursor"
tagline: "The AI-first code editor with built-in agents"
description: "AI-first code editor that writes, edits and explains code across a whole project."
website: https://cursor.com
company: "Anysphere"
country: United States
region: us
category: coding
subcategory: ai-editors
pricing: freemium
platforms: [mac, windows]
tags: [Cursor, coding agents, IDE, vibe coding]
updated: 2026-12-04
added: 2026-12-03T19:34:44+01:00
founded: "2022 (Anysphere)"
headquarters: "San Francisco, USA"
startingPrice: "Free Hobby plan; Pro $20/month"
sponsored: false
bestFor:
  - "Professional developers who want AI inside their editor"
  - "Multi-file changes and refactors driven by an agent"
  - "Teams moving from VS Code without changing habits"
  - "Vibe coders who want more control than app builders give"
features:
  - name: "Tab autocomplete"
    description: "Predicts the next edit, not just the next word, and can jump across the file to apply related changes."
  - name: "Agent"
    description: "Plans and makes changes across many files, runs terminal commands and fixes its own errors."
  - name: "Codebase-aware chat"
    description: "Ask questions about your project; Cursor indexes the repository to find the relevant code."
  - name: "Choice of frontier models"
    description: "Switch between models from Anthropic, OpenAI, Google and others, plus Cursor's own models."
  - name: "Background and cloud agents"
    description: "Hand off tasks that run in the cloud and return as a branch or pull request."
  - name: "Code review"
    description: "AI review of pull requests that flags bugs before they are merged."
  - name: "VS Code compatibility"
    description: "Built on VS Code, so most extensions, themes and keyboard shortcuts carry over."
useCases:
  - title: "Feature development"
    description: "Describe a feature and let the agent implement it across front end, back end and tests."
  - title: "Refactoring"
    description: "Rename, restructure or migrate code consistently across a large codebase."
  - title: "Understanding unfamiliar code"
    description: "Ask how a module works or where a value comes from before making changes."
  - title: "Bug fixing"
    description: "Paste an error or failing test and let Cursor trace and fix the cause."
plans:
  - name: "Hobby"
    price: "Free"
    notes: ["Limited agent requests and completions", "Pro trial"]
  - name: "Pro"
    price: "$20/month"
    notes: ["Extended agent limits", "Unlimited tab completions", "Background agents"]
  - name: "Pro+"
    price: "$60/month"
    notes: ["About 3x the model usage of Pro"]
  - name: "Ultra"
    price: "$200/month"
    notes: ["About 20x the model usage of Pro", "Priority access to new features"]
  - name: "Teams"
    price: "$40/user/month"
    notes: ["Central billing, admin controls, SSO", "Privacy mode enforced for the team"]
  - name: "Enterprise"
    price: "Custom"
    notes: ["Pooled usage, audit logs, dedicated support"]
pricingNote: "US prices before tax. Usage of the most expensive models draws down plan allowances faster."
pros:
  - "Among the most capable AI coding experiences available"
  - "Familiar VS Code interface and extensions"
  - "Freedom to choose models from several labs"
  - "Agents can take on large, multi-step changes"
cons:
  - "Heavy agent use on top models burns through allowances quickly"
  - "Desktop app only: no browser version for editing"
  - "AI changes still need careful human review"
gettingStarted:
  - "Download Cursor for macOS, Windows or Linux from cursor.com."
  - "Import your VS Code settings and extensions during setup."
  - "Open a project and let Cursor index it."
  - "Press the chat shortcut and ask a question about your code, or switch to Agent and describe a task."
  - "Review the diff before accepting changes, and commit with your normal Git workflow."
audiences:
  - name: "Software engineers"
    description: "Daily development with an AI pair programmer."
  - name: "Startups"
    description: "Small teams shipping features quickly."
  - name: "Students"
    description: "Learning by asking questions about real code."
  - name: "Technical founders"
    description: "Building products without a large engineering team."
faq:
  - q: "Is Cursor free?"
    a: "Cursor has a free Hobby plan with limited agent use. Pro costs $20 per month, Pro+ $60, Ultra $200, and Teams $40 per user."
  - q: "Is Cursor based on VS Code?"
    a: "Yes. Cursor is a fork of VS Code, so most extensions, themes and shortcuts work the same way."
  - q: "Which AI models does Cursor use?"
    a: "Cursor lets you choose among models from Anthropic, OpenAI, Google and others, as well as its own in-house models for features like autocomplete."
  - q: "Is my code used for training?"
    a: "Cursor offers a privacy mode in which code is not stored or used for training; it is enforced by default on Teams plans."
alternatives: [claude, lovable, zai-glm, chatgpt]
sources:
  - https://cursor.com/pricing
  - https://cursor.com/features
---

Cursor is an AI-first code editor made by Anysphere, a San Francisco startup founded in 2022. It is built on VS Code, so it looks and feels familiar, but AI is woven into every part of the workflow, from predicting the next edit to agents that implement whole features.

The core experience has three layers. **Tab** completes and predicts edits as you type. **Chat** answers questions about your codebase, which Cursor indexes so it can find the relevant files. **Agent** takes a task in plain language, plans the work, edits many files, runs commands and corrects its own mistakes. Background and cloud agents can work on tasks in parallel and come back with a branch or pull request.

A key selling point is model choice. Cursor lets developers switch between frontier models from Anthropic, OpenAI, Google and others, and it trains its own models for fast features such as autocomplete.

Cursor is aimed at people who want to stay in control of real code. It is more technical than app builders like Lovable, and heavy agent use on the most expensive models can exhaust plan allowances quickly, so many professionals end up on Pro+ or Ultra.
