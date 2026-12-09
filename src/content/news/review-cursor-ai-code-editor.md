---
title: "Cursor review: the AI code editor built around agents"
description: "Cursor has grown from an AI autocomplete into a platform for coding agents. Powerful for developers, but costs scale with usage."
date: 2026-12-03
updated: 2026-12-04
kind: review
category: products
region: us
tags: [Cursor, coding agents, vibe coding]
sources:
  - https://cursor.com/pricing
  - https://dev.to/zacvibecodez/cursor-ai-what-it-is-pricing-and-how-it-compares-in-2026-1930
  - https://www.morphllm.com/comparisons/trae-vs-cursor
reviewOf: cursor
tools: [cursor, github-copilot, trae, claude]
logoDomain: cursor.com
verdict: "The most complete AI editor for professional developers who want agents inside their IDE. Budget for usage beyond the base plan if you rely on agents with top models."
pros:
  - "Understands the whole project, not just the open file"
  - "Agents plan, edit many files and run commands"
  - "Familiar VS Code interface and extensions"
  - "Choice of models from several AI labs"
cons:
  - "Heavy agent use on top models quickly exceeds the base plan"
  - "You have to switch editors, unlike a plugin"
  - "Agent changes still need careful review"
facts:
  - label: "Made by"
    value: "Anysphere, San Francisco"
  - label: "Type"
    value: "AI code editor (VS Code fork)"
  - label: "Platforms"
    value: "macOS, Windows, Linux"
  - label: "Price"
    value: "Free; Pro $20, Pro+ $60, Ultra $200"
  - label: "Best for"
    value: "Professional developers"
  - label: "Review basis"
    value: "Documentation, pricing, public tests"
sponsored: false
image: /images/news/review-cursor-ai-code-editor-cover.svg
imageAlt: "Original editorial illustration of Cursor — Agentic coding"
imageCredit: "Original vector illustration: aiwo.news"
---

> **How we reviewed:** this review is based on Cursor's documentation and pricing and on independent comparisons. aiwo.news has not yet run its own long-term test.

## What it is

Cursor, made by the San Francisco startup Anysphere, is a code editor built on VS Code with AI at the centre of the workflow. It started as "VS Code with better autocomplete" and has become one of the defining tools of AI-assisted programming, used by individual developers and large engineering teams alike.

## How it works

Cursor has three layers of AI help:

- **Tab** predicts your next edit, not just the next word, and can jump through a file to apply related changes.
- **Chat** answers questions about your code. Cursor indexes the repository so it can find relevant files across the project.
- **Agent** takes a task in plain language, plans it, edits many files, runs terminal commands and fixes its own errors.

**Cursor 3.0**, released in April 2026, added a dedicated Agents Window for background tasks, and cloud agents can now work on several features in parallel and return their work as a branch or pull request. Cursor also offers AI code review on pull requests.

A key advantage is **model choice**: you can switch between frontier models from Anthropic, OpenAI, Google and others, while Cursor's own models handle fast features like autocomplete.

## In practice

For everyday coding, Cursor's autocomplete is among the best available, and chat with codebase context saves time when navigating unfamiliar projects. The agent is most useful for well-defined tasks: adding a feature with tests, refactoring across files or fixing a bug from a stack trace. Like all coding agents, it can produce plausible but wrong changes, so reviewing diffs remains essential.

Because Cursor is a fork of VS Code, most extensions, themes and keyboard shortcuts carry over, which makes switching relatively painless.

## Pricing

| Plan | Price | Notes |
|---|---|---|
| Hobby | Free | Limited agent use and completions |
| Pro | $20/month | Extended agent limits, unlimited Tab |
| Pro+ | $60/month | About 3x Pro's model usage |
| Ultra | $200/month | About 20x Pro's model usage |
| Teams | $40/user/month | Admin, SSO, privacy mode enforced |

Usage of the most capable models draws down allowances quickly, so developers who run agents all day often end up on Pro+ or Ultra.

## Who should use it

Cursor is best for professional developers and technically minded "vibe coders" who want to stay in control of real code. Beginners who want a complete app from a description may prefer Lovable, and teams standardised on another IDE may prefer GitHub Copilot.

## Alternatives

- **GitHub Copilot** plugs into the IDE you already use and links tightly to GitHub, from $10/month.
- **Trae** from ByteDance offers a similar VS Code-based experience at lower prices, with data-governance questions for some companies.
- **Claude Code** is a terminal-first coding agent from Anthropic.
- **Lovable** builds whole web apps from chat for non-developers.

## Bottom line

Cursor is the most polished all-in-one AI editor available. Its agents and model choice make it the default for many professional developers, but the real monthly cost depends on how heavily you use agents with top models.
