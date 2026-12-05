---
title: "Google unveils Gemini 4 Carbon, its strongest model, but gives it to cyber defenders first"
description: "Carbon tops an independent intelligence ranking and posts strong security scores. Google is releasing it in stages through its Fairwind programme, with no date for general access."
date: 2026-10-28
category: models
region: us
tags: [Google, Gemini, Gemini 4 Carbon, cybersecurity, Fairwind, AI safety]
sources:
  - https://betanews.com/article/gemini-4-carbon-cyber-defenders/
  - https://letsdatascience.com/news/google-announces-gemini-4-carbon-limiting-first-access-to-cy-f33fd14e
  - https://aibusiness.com/cybersecurity/gemini-carbon-aims-boost-ai-cyber-defense-but-limited-to-a-few
  - https://www.newegg.com/insider/ai-news-this-week-october-26-30-2026
  - https://www.unite.ai/?p=496610
tools: [gemini]
logoDomain: google.com
keyPoints:
  - "Google DeepMind announced Gemini 4 Carbon on 28 October, two weeks after Gemini 4 Argon reached paying users."
  - "Carbon scored 59 on Artificial Analysis's Intelligence Index v5.0, ahead of Claude Opus 5.5 (58) and GPT-6 Astra (57)."
  - "Google reports 88.2% on SEC-bench Pro for finding vulnerabilities and 71.0% on CWE-bench for patching them."
  - "Only a subset of cyber defenders in the Fairwind programme get access at first; developers and consumers follow later, with no date."
facts:
  - label: "Company"
    value: "Google DeepMind"
  - label: "Announced"
    value: "28 October 2026"
  - label: "Intelligence Index v5.0"
    value: "59 (Opus 5.5: 58; GPT-6 Astra: 57)"
  - label: "SEC-bench Pro / CWE-bench"
    value: "88.2% / 71.0% (Google, without guardrails)"
  - label: "Access"
    value: "Selected Fairwind cyber defenders first"
  - label: "Intro price"
    value: "$2 / $10 per million tokens, same as Argon"
sponsored: false
---

Google DeepMind announced **Gemini 4 Carbon** on 28 October 2026, calling it the company's most capable model so far. Carbon makes new claims on cybersecurity and long-running tasks, and an independent ranking placed it first overall. But most developers and businesses cannot use it yet: Google is giving access first to a subset of cyber defenders.

The release comes just two weeks after Gemini 4 Argon reached paying users and developers. It shows how quickly the top of the AI market now moves, and how cyber capabilities have become the main reason labs hold back their strongest models.

## What was announced

- **Positioning:** Google describes Carbon as its latest frontier model, with gains across many domains and state-of-the-art claims in cybersecurity and long-horizon work.
- **Access:** at first, only part of Google's Fairwind Program, which gives selected organisations in areas such as government, healthcare and telecommunications early access to frontier models. Fairwind reportedly has more than 650 partners worldwide. Google plans a staged expansion to more vetted organisations.
- **General release:** developers, companies and consumers will get Carbon later through Google's products, after feedback and further work on guardrails. No date was given.
- **Pricing:** introductory rates match Argon at $2 per million input tokens and $10 per million output tokens, with cached input 95% cheaper. Standard rates will be $4 and $20.
- **Safety process:** Google says it is taking part in a voluntary pre-release testing process run by the US government. Koray Kavukcuoglu, Google's chief AI architect, called the release "deliberate".

## The numbers

On Artificial Analysis's Intelligence Index v5.0, Carbon scored 59 at high reasoning effort, ahead of Claude Opus 5.5 at 58, GPT-6 Astra at 57 and Gemini 4 Argon at 50. On the same firm's coding agent index, Carbon running in Google's Antigravity command-line tool scored 59, second to Claude Code with Opus 5.5 at 62.

Google's own security tests, run without safety guardrails, show why it is cautious:

| Test | What it measures | Carbon |
|---|---|---|
| SEC-bench Pro | Finding vulnerabilities | 88.2% |
| ExploitGym | Exploiting known flaws | 54.8% |
| CWE-bench | Fixing the root cause | 71.0% |

Google also says Carbon more than doubled Argon's success rate at writing secure code, roughly halved unsupported claims, and cut high-severity misalignment alerts by nearly 80% during live coding with its own teams. Apart from the independent rankings, these figures come from Google's internal testing and cannot yet be checked by outsiders.

## A pattern across the industry

Google is not alone in holding back. Anthropic and OpenAI have both run programmes that give security-focused models to trusted organisations first. The reasoning is the same each time: a model that can find and exploit flaws quickly helps defenders, but could also help attackers if released to everyone at once.

Not everyone is convinced. Bradley Shimmin of the Futurum Group told AI Business he saw little value in companies trying to gatekeep the technology. The same report noted that open-weight models from Chinese vendors such as MiniMax, Alibaba and Z.ai also have strong cyber capabilities. Forrester's William McKeon-White called Carbon's patch generation a useful contribution.

## Why it matters

For the AI race, Carbon puts Google back at or near the top of independent rankings after a period in which Anthropic and OpenAI often led. That matters for enterprise buyers comparing providers, even if they cannot yet use the model.

For security teams, the important figure is the patching score. Finding vulnerabilities is only half the job; fixing them correctly is what reduces risk. If Carbon's results hold up, defenders in the Fairwind programme get a powerful tool before attackers can access a comparable one.

For European organisations, access depends on whether they are among the vetted partners. Most companies will have to wait for general availability.

## What to watch

- **Expansion pace:** how quickly Google widens Carbon access beyond the first group of defenders.
- **Independent security tests:** whether outside researchers can confirm Google's vulnerability and patching scores.
- **General release date:** when developers and consumers get Carbon, and at what price.
- **Rival responses:** how Anthropic and OpenAI answer a Google model at the top of the rankings.
