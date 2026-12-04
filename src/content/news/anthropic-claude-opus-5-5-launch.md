---
title: "Anthropic launches Claude Opus 5.5 with near-Fable performance at a lower price"
description: "The first model in the Claude 5.5 family performs close to Fable 5.1 on most work, costs about 40% less to run than Opus 5 and ships with new safeguards for biology and cybersecurity."
date: 2026-09-22
kind: launch
category: models
region: us
tags: [Anthropic, Claude, frontier models, pricing, AI safety]
sources:
  - https://www.digitaltrends.com/computing/anthropic-launches-claude-opus-5-5-with-fable-5-1-level-performance-at-a-40-lower-price/
  - https://betanews.com/article/claude-opus-5-5-launch-price-cut/
  - https://www.kdnuggets.com/everything-claude-opus-5-5-actually-ships-with
  - https://www.unite.ai/anthropic-releases-claude-opus-5-5-with-lower-pricing-and-new-safeguards
tools: [claude]
logoDomain: anthropic.com
keyPoints:
  - "Claude Opus 5.5 is the first model of Anthropic's Claude 5.5 family and performs at roughly Fable 5.1 level on most tasks."
  - "API prices fall to $4 per million input tokens and $20 per million output tokens, down from $5 and $25 for Opus 5."
  - "Anthropic reports 66.4% on Terminal-Bench 4.0, a test of agentic coding in a command line."
  - "Many cybersecurity requests are routed to the older Opus 4.8, and a new verification programme gates advanced life-sciences use."
facts:
  - label: "Company"
    value: "Anthropic, San Francisco"
  - label: "Released"
    value: "22 September 2026"
  - label: "API price"
    value: "$4 / $20 per million tokens (in/out)"
  - label: "Fast mode"
    value: "$8 / $40 per million tokens"
  - label: "Terminal-Bench 4.0"
    value: "66.4% (self-reported)"
  - label: "Available on"
    value: "Claude apps, API, AWS, Google Cloud, Azure"
sponsored: false
---

Anthropic released Claude Opus 5.5 on 22 September, the first model in its Claude 5.5 family. The company says the new model performs at roughly the level of Claude Fable 5.1, its most capable generally available model, on most work, while costing about 40% less to run than Opus 5.

Opus 5 had been on the market for only about two months. The quick replacement shows how fast prices for top-tier models are falling, and how hard the leading labs are competing on cost as well as capability.

## What was announced

| | Opus 5 | Opus 5.5 | Fable 5.1 |
|---|---|---|---|
| Input (per million tokens) | $5 | $4 | $10 |
| Output (per million tokens) | $25 | $20 | $50 |
| Cache reads | – | $0.20 | – |
| Fast mode | – | $8 / $40 | – |

Fable 5.1 was released on 1 September and remains Anthropic's highest tier. Opus 5.5 is pitched as the model that gets most users close to Fable-level results at well under half the price.

On benchmarks, Anthropic reports a score of 66.4% on Terminal-Bench 4.0, which measures how well a model completes multi-step technical tasks in a command-line environment. Like all launch-day numbers, this figure is self-reported; independent evaluations usually follow within weeks.

Two behavioural changes stand out. Extended thinking can no longer be switched off: the model always reasons before answering. And many cybersecurity tasks are routed to the older Claude Opus 4.8 instead of the new model, a deliberate choice to limit how much offensive-security capability the newest model exposes.

The model is available in the Claude apps, through the Anthropic API, and on Amazon Web Services, Google Cloud and Microsoft Azure. Anthropic says it will not retire Opus 5.5 before 22 September 2027.

## Background: safety testing and the "pace the frontier" debate

Before launch, Opus 5.5 was tested by outside evaluators METR and Frontier Design. Its system card rates it at the CB-1 level for chemical and biological risk, below the stricter CB-2 tier. Anthropic also introduced a Life Sciences Verification Program, which gives vetted researchers access to more advanced biology capabilities while keeping them restricted for general users.

The launch came about ten days after chief executive Dario Amodei published an essay titled "We Must Pace the Frontier" on 12 September, arguing that the industry should slow the most dangerous parts of AI development. Releasing a cheaper model that sits just below the company's own top tier fits that argument: it spreads existing capability more widely without pushing the absolute frontier further. Anthropic's smaller [Claude Haiku 5.5](/news/anthropic-claude-haiku-5-5-launch/) followed later in the year.

## Why it matters

For businesses, the price cut is the main story. A 20% drop in list price, combined with Anthropic's claim of 40% lower overall running cost, makes Opus-class models more realistic for high-volume work such as coding agents, document analysis and customer support.

For the wider market, Opus 5.5 raises the floor. When near-frontier performance becomes available at $4 per million input tokens, rivals have to answer either with lower prices or clearly better models. It also puts pressure on open-weight models from China, whose main advantage has been cost.

The safety routing is worth watching too. Sending cybersecurity tasks to an older model is a visible trade-off between helpfulness and risk, and security researchers will judge whether it works in practice.

## What to watch

- **Independent benchmarks:** whether third-party tests confirm near-Fable performance.
- **Developer reaction:** how users respond to always-on thinking and cybersecurity routing.
- **Rival pricing:** whether OpenAI and Google respond with price cuts of their own.
- **Life-sciences access:** how many researchers are admitted to the new verification programme, and on what terms.
