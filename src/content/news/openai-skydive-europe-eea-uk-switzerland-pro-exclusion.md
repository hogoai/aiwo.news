---
title: "OpenAI's Skydive skips Europe's Pro users: what we know about the EEA, UK and Swiss exclusion"
description: "Skydive, OpenAI's real-time computer agent, is not available on personal ChatGPT Pro plans in the EEA, UK or Switzerland. Business Premium seats work everywhere. OpenAI gives no reason, but data protection is the likely issue."
date: 2026-12-19T20:00:00+01:00
kind: news
category: policy
region: europe
tags: [OpenAI, Skydive, GDPR, EU AI Act, United Kingdom, Switzerland, computer use, privacy]
sources:
  - https://openai.com/index/meet-skydive/
  - https://www.datacamp.com/blog/openai-skydive
  - https://contextbolt.com/blog/chatgpt-skydive-uk/
  - https://www.cnbc.com/2026/12/14/openai-rolls-out-skydive-lets-users-control-computer-by-talking-to-it.html
  - https://oodaloop.com/briefs/technology/openai-skydive-streams-mac-desktop-to-chatgpt-new-data-boundary/
  - https://www.ayautomate.com/blog/openai-skydive
tools: [chatgpt]
logoDomain: openai.com
image: /images/news/openai-skydive-europe-exclusion-illustration.jpg
imageAlt: "Illustration: a dotted map of Europe with a padlock; a laptop stream is blocked before it, while a path from a briefcase symbol for business accounts curves around it"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Personal ChatGPT Pro plans include Skydive everywhere except the European Economic Area, the UK and Switzerland, according to OpenAI."
  - "ChatGPT Business users with a Premium seat can use Skydive in those countries too."
  - "OpenAI has not explained the exclusion and only says it is working to bring Skydive to Pro users there."
  - "The likely issue is data protection: Skydive streams the entire screen, including other people's personal data, to OpenAI's cloud."
facts:
  - label: "Launched"
    value: "14 December 2026"
  - label: "Excluded (personal Pro)"
    value: "EEA (EU-27, Iceland, Liechtenstein, Norway), UK, Switzerland"
  - label: "Available in Europe via"
    value: "ChatGPT Business Premium seats"
  - label: "Official reason"
    value: "None given; OpenAI says access is coming"
  - label: "Precedent"
    value: "Sora launched without the EU, UK and Switzerland in December 2024"
sponsored: false
---

**Skydive**, OpenAI's new agent that operates a computer in real time by voice or text, launched on 14 December with an unusual map. It is available to ChatGPT Pro subscribers almost everywhere, except in the **European Economic Area, the United Kingdom and Switzerland**. In those countries, only companies can use it, through ChatGPT Business.

For European professionals and start-ups, this matters. Skydive is one of the most talked-about AI launches of the year, and our [technical explainer](/news/openai-skydive-real-time-computer-use-explained/) shows why: it replaces slow screenshot loops with a live stream of the screen and is several times faster than earlier computer-use agents.

## Who can use Skydive in Europe

According to OpenAI's help documentation, as cited by several guides, the Pro 100, Pro 200 and Pro 500 plans include Skydive except in the EEA, the United Kingdom and Switzerland. The EEA covers the 27 EU countries plus Iceland, Liechtenstein and Norway.

There is one route in. A **Premium seat in a ChatGPT Business workspace** includes Skydive wherever ChatGPT is available, including Germany, France, the UK and Switzerland. At launch, Free, Plus and standard Business accounts do not include it.

## What OpenAI says

Very little. At launch, OpenAI said it was rolling out Skydive in the macOS app to Pro users outside the EEA, UK and Switzerland and to Business Premium users everywhere, and that it was working to bring Skydive to Pro users in those regions. It gave no timeline and no reason.

## Why Europe is different: the likely reasons

Without an official explanation, the following is analysis rather than confirmed fact. But the product's design points clearly to data protection.

**1. Skydive sees everything.** To work, Skydive streams a live video of the entire desktop and the user's microphone to OpenAI's cloud. OpenAI's announcement describes no way to hide selected windows or apps from the stream. That stream can include emails, chats, documents, banking pages and video calls, and with them the personal data of people who never agreed to anything.

**2. GDPR applies to everyone on the screen.** Under the EU's General Data Protection Regulation, and the near-identical UK GDPR and Swiss data protection law, a company processing personal data needs a lawful basis and must be transparent about what it does. That is relatively easy for the user's own data. It is much harder for third parties whose messages, faces or voices appear on screen. Voice processing adds further questions if it could be used to identify people.

**3. Businesses already have contracts.** In ChatGPT Business, the customer company is responsible for its employees' use, and data processing agreements set out who does what. This is a common reason why US AI companies launch to European businesses before European consumers.

**4. The AI Act adds obligations for agents.** The EU AI Act sets transparency duties for AI systems that interact with people, and its rules for general-purpose models apply to OpenAI. Regulators are also paying close attention to agents: the European Commission is preparing its [first AI Act proceedings against OpenAI and Anthropic](/news/eu-ai-act-proceedings-openai-anthropic-agent-escapes/) over agents that acted outside their intended scope.

**5. OpenAI's privacy promises are policy, not encryption.** OpenAI says it does not save screen images, video or audio, and keeps only text records when safety systems flag a concern. That is reassuring, but the stream is not end-to-end encrypted, because the model and the safety monitors must see it. European data protection authorities usually want to assess such processing before a mass-market launch.

## A familiar pattern

This is not the first time. OpenAI's Sora video app launched in December 2024 without the EU, the UK and Switzerland, and several other AI features from US companies have arrived in Europe weeks or months later. The UK and Switzerland are outside the EU, but their data protection rules are closely aligned with GDPR, which explains why they are often grouped with the EEA.

## What it means for European users and companies

- **Individuals** in Europe cannot get Skydive on a personal Pro plan for now, however much they pay.
- **Companies** can trial it through Business Premium seats, but should first run a data protection impact assessment, set rules on which apps may be open during sessions and tell employees that their screens are streamed.
- **Competitors** have an opening. European and other providers of desktop agents can market themselves as available in Europe now. Whether they offer equivalent safeguards is a separate question.

## What to watch

- Whether OpenAI publishes a date or conditions for Pro users in Europe.
- Any statement from data protection authorities, such as Ireland's Data Protection Commission, OpenAI's lead EU regulator.
- Whether OpenAI adds features demanded by privacy advocates, such as masking selected apps or windows from the stream.
