---
title: "The week in AI: Anthropic opens its books, Google unveils Gemini 4 Carbon, and Mistral releases Large 4"
description: "Issue #4 of AIWO Global AI Weekly: Anthropic's public S-1, Google's strongest model for cyber defenders, Mistral's open trillion-parameter weights and Alibaba Cloud's move into Amsterdam."
date: 2026-10-30T20:00:00+01:00
kind: weekly
category: industry
region: global
issue: 4
weekStart: 2026-10-26
weekEnd: 2026-10-30
tags: [AI Weekly, Anthropic, IPO, Google, Gemini, Mistral, Fractile, Alibaba Cloud, OpenAI, GitHub]
sources:
  - https://www.deeplearning.ai/the-batch/anthropic-opens-its-books/
  - https://betanews.com/article/gemini-4-carbon-cyber-defenders/
  - https://fourweekmba.com/ai-mistral-releases-large-4-weights-but-hosts-need-a-licence/
  - https://letsdatascience.com/blog/mistral-large-4-weights-out-resellers-need-license
  - https://www.eqs-news.com/news/corporate/alibaba-cloud-launches-first-public-cloud-region-in-the-netherlands/20d26c01-314d-41a0-86f1-de1e2a03203d_en
  - https://aiweekly.co/node/20517
  - https://testingcatalog.com/openai-launches-gpt-6-1-terra-for-precise-computer-use
  - https://visualstudiomagazine.com/articles/2026/10/29/github-octoverse-agents-started-more-than-40-percent-of-september-pull-requests.aspx
  - https://www.unite.ai/?p=509964
  - https://lucaberton.com/blog/apsara-conference-amsterdam-2026/
tools: [claude, gemini, le-chat, chatgpt, qwen, github-copilot]
keyPoints:
  - "Money: Anthropic made its S-1 public, showing $16.3 billion in first-half revenue and a first operating profit in the second quarter."
  - "Models: Google unveiled Gemini 4 Carbon, first on an independent intelligence index, but released it only to selected cyber defenders."
  - "Europe: Mistral published the weights of its trillion-parameter Large 4 under a modified MIT licence."
  - "Agents: GitHub said agents started more than 40% of pull requests in September, and OpenAI launched GPT-6.1 Terra for computer use."
  - "China: Alibaba Cloud opened its first Dutch region and held its Apsara conference in Europe for the first time."
facts:
  - label: "Week covered"
    value: "Mon 26 Oct – Fri 30 Oct 2026"
  - label: "Anthropic H1 2026 revenue"
    value: "$16.3 billion"
  - label: "Gemini 4 Carbon, Intelligence Index v5.0"
    value: "59 (Claude Opus 5.5: 58)"
  - label: "Mistral Large 4 API price"
    value: "$0.70 / $2.10 per million tokens"
  - label: "GPT-6.1 Terra API price"
    value: "$1 / $5 per million tokens"
  - label: "Agent-started PRs on GitHub (Sept)"
    value: "More than 40%"
picks:
  - title: "Anthropic files publicly for its IPO"
    href: /news/anthropic-s1-ipo-filing-public/
    region: us
    summary: "First-half revenue of $16.3 billion, $112 billion in cash and co-founders who keep 50.1% of the vote."
  - title: "Google unveils Gemini 4 Carbon"
    href: /news/google-gemini-4-carbon-cyber-defenders/
    region: us
    summary: "Its strongest model tops an independent ranking but goes to Fairwind cyber defenders first."
  - title: "Mistral releases Large 4's weights"
    href: /news/mistral-large-4-open-weights/
    region: europe
    summary: "Europe's first trillion-parameter open model, with better coding scores and a lower API price."
  - title: "Alibaba Cloud opens an Amsterdam region"
    href: /news/alibaba-cloud-amsterdam-region-apsara-europe/
    region: china
    summary: "Two Dutch data centres, plans for Finland, and JetBrains exploring Qwen for its coding assistant."
  - title: "Fractile raises a record Series C"
    href: /news/fractile-inference-chip-series-c/
    region: europe
    summary: "Filings show about £577 million for the London designer of memory-integrated inference chips."
sponsored: false
---

Welcome to issue #4 of **AIWO Global AI Weekly**, where we put the most important AI stories from Europe, the United States and China side by side every Friday. This week the most anticipated AI listing showed its numbers, Google claimed the top of the rankings with a model most people cannot use yet, and Europe got its first trillion-parameter open model.

## The big picture

On 26 October **Anthropic** made its S-1 public for a Nasdaq listing under the ticker ANT. Revenue in the first half of 2026 was about $16.3 billion, up from $1.2 billion a year earlier, and the second quarter brought an operating profit of $974 million. A reported net loss of about $80.7 billion came mostly from an accounting adjustment; cash stood at $112.4 billion. A company owned by the seven co-founders keeps 50.1% of the vote on most matters. The Wall Street Journal reported Anthropic hopes to raise about $100 billion. [The Batch](https://www.deeplearning.ai/the-batch/anthropic-opens-its-books/) · [Our report](/news/anthropic-s1-ipo-filing-public/)

Two days later Google DeepMind announced **Gemini 4 Carbon**, its most capable model. It scored 59 on Artificial Analysis's Intelligence Index v5.0, ahead of Claude Opus 5.5 at 58 and GPT-6 Astra at 57, and Google reports 88.2% on SEC-bench Pro for finding vulnerabilities. Only a subset of cyber defenders in its Fairwind programme get access at first, with no date for developers or consumers. [BetaNews](https://betanews.com/article/gemini-4-carbon-cyber-defenders/) · [Our report](/news/google-gemini-4-carbon-cyber-defenders/)

## Europe

- **Le Chonk goes open.** Mistral released the weights of **Mistral Large 4** on 29 October, keeping its end-of-month promise. Three more weeks of training raised its Terminal-Bench 4.0 score from 28% to 41%, and the API price fell to $0.70 / $2.10 per million tokens. The new licence is a modified MIT licence, but companies offering the model as a hosted service need a separate commercial deal. [FourWeekMBA](https://fourweekmba.com/ai-mistral-releases-large-4-weights-but-hosts-need-a-licence/) · [Let's Data Science](https://letsdatascience.com/blog/mistral-large-4-weights-out-resellers-need-license) · [Our report](/news/mistral-large-4-open-weights/)
- **A British chip bet.** Companies House filings reported at the end of October show that London chip start-up Fractile raised around £577 million in a Series C, one of the largest rounds in European semiconductor history. Fractile builds inference chips that integrate memory directly into the processor; the UK's Sovereign AI Fund took part, and the first production chip is planned for next year. · [Our report](/news/fractile-inference-chip-series-c/)
- **AI in the browser.** Norway's Opera began shipping local AI models in its browsers on 27 October through WebAI, a proposed web standard that lets websites and extensions use AI running on the user's own computer. The opt-in preview in Opera One uses Google's Gemma and, on Macs, Apple's on-device model. [Unite.AI](https://www.unite.ai/?p=509964)

## United States

- **GPT-6.1 Terra.** OpenAI launched GPT-6.1 Terra on 26 October, a mid-sized model for computer use, visual reasoning and writing, at $1 / $5 per million tokens, half the price of GPT-6.1 Sol. OpenAI says it matches GPT-6 Astra on computer use at a tenth of the token price. [AI Weekly](https://aiweekly.co/node/20517) · [TestingCatalog](https://testingcatalog.com/openai-launches-gpt-6-1-terra-for-precise-computer-use)
- **Agents write the first draft.** GitHub's Octoverse report, published on 28 October, says agents started more than 40% of pull requests on the platform in September, about 110 million, up from 17% in March. [Visual Studio Magazine](https://visualstudiomagazine.com/articles/2026/10/29/github-octoverse-agents-started-more-than-40-percent-of-september-pull-requests.aspx)

## China

- **Alibaba in Amsterdam.** At its first international Apsara Conference on 29 October, Alibaba Cloud opened its first public cloud region in the Netherlands, with two data centres in Amsterdam, its fourth region in Europe. It plans a first region in Finland and more capacity in Germany and France within 12 months. JetBrains is exploring Qwen models for its Junie coding assistant, and Dutch platform orq.ai added Qwen to its model garden. [EQS](https://www.eqs-news.com/news/corporate/alibaba-cloud-launches-first-public-cloud-region-in-the-netherlands/20d26c01-314d-41a0-86f1-de1e2a03203d_en) · [Our report](/news/alibaba-cloud-amsterdam-region-apsara-europe/)
- **One API for many models.** At the same event Alibaba presented the QwenAIP Unified Model API, which accepts OpenAI- and Anthropic-style requests and routes each call between models by task, cost and availability. [Luca Berton](https://lucaberton.com/blog/apsara-conference-amsterdam-2026/)

## What to watch next week

- **Anthropic:** when it sets a price range and launches its IPO roadshow.
- **Gemini 4 Carbon:** how quickly Google widens access beyond the first cyber defenders.
- **Mistral Large 4:** first independent benchmarks of the open weights, and which hosts sign commercial licences.
- **Moonshot:** whether the Kimi K3.1 Pro weights appear on 4 November as promised.

That's the week. If you find this useful, follow us via [RSS](/rss.xml) and browse our [AI tools directory](/tools/). See you next Friday.
