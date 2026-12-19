---
title: "The week in AI: Washington accuses Chinese labs of distillation, Europe's biggest AI money week, and Meta's Muse"
description: "Issue #2 of AIWO Global AI Weekly: US agencies name six Chinese labs in a distillation advisory, Mistral raises €3 billion, Google commits €13 billion to Finland, Meta launches Muse and DeepSeek ships V4.1-Flash."
date: 2026-09-11T20:00:00+01:00
kind: weekly
category: industry
region: global
image: /images/news/weekly-2026-37-distillation-advisory-mistral-muse-editorial.svg
imageAlt: "AIWO Weekly #2 illustration: a large model sphere drips through a lab funnel into small models, beside a stack of euro coins and a Nordic data centre"
imageCredit: "Illustration: aiwo.news"
issue: 2
weekStart: 2026-09-07
weekEnd: 2026-09-11
tags: [AI Weekly, distillation, Mistral AI, Google, Finland, Meta, Muse, DeepSeek, Apple]
sources:
  - https://securityaffairs.com/198770/security/us-agencies-warn-chinese-ai-firms-are-extracting-advanced-ai-models.html
  - https://m.washingtontimes.com/topics/zai/
  - https://techcrunch.com/2026/09/08/mistral-raises-e3b-as-sovereign-ai-becomes-big-business/
  - https://www.googlecloudpresscorner.com/2026-09-09-Google-Deepens-Commitment-to-Finland-with-Two-Year-EUR13-Billion-investment-in-AI-Infrastructure
  - https://axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent
  - https://virginiabusiness.com/meta-launches-muse-ai-agent-us-app-access/
  - https://9to5mac.com/2026/09/09/apple-confirms-siri-ai-launches-in-english-this-month-will-add-five-languages-in-october/
  - https://api-docs.deepseek.com/news/news260910
  - https://www.chaincatcher.com/en/article/2289183
tools: [le-chat, gemini, deepseek, qwen, kimi, zai-glm]
keyPoints:
  - "Security: the NSA, CISA and FBI accused DeepSeek, Moonshot, Alibaba, MiniMax, StepFun and Z.ai of 'industrial-scale' distillation of US models."
  - "Europe: Mistral closed a €3 billion Series D led by Samsung, the largest equity round ever for a European tech company."
  - "Infrastructure: Google committed at least €13 billion to AI data centres in Finland, its largest single investment in Europe."
  - "Agents: Meta launched Muse, a personal agent that books, buys and emails for US users, amid reported internal privacy concerns."
  - "China: DeepSeek released the MIT-licensed V4.1-Flash and will route its V4-Pro flagship traffic to it at Flash prices."
facts:
  - label: "Week covered"
    value: "Mon 7 Sep – Fri 11 Sep 2026"
  - label: "Chinese labs named"
    value: "6 (advisory AA26-251A)"
  - label: "Mistral valuation"
    value: "Above €21 billion"
  - label: "Google in Finland"
    value: "At least €13 billion, 2027–2028"
  - label: "Muse availability"
    value: "US, 18+, app and WhatsApp"
  - label: "DeepSeek V4.1-Flash size"
    value: "552B parameters (MoE)"
picks:
  - title: "US agencies accuse six Chinese labs of distillation"
    href: /news/us-advisory-china-ai-distillation/
    region: us
    summary: "A joint NSA, CISA and FBI advisory says billions of tokens were extracted from US frontier models."
  - title: "Mistral raises €3 billion"
    href: /news/mistral-series-d-3-billion-samsung/
    region: europe
    summary: "Samsung leads Europe's largest tech equity round, valuing the Paris lab above €21 billion."
  - title: "Google commits €13 billion to Finland"
    href: /news/google-finland-13-billion-ai-infrastructure/
    region: europe
    summary: "Data centres in four Finnish towns will power Gemini, Search and YouTube from 2027."
  - title: "Meta launches Muse"
    href: /news/meta-muse-personal-ai-agent-launch/
    region: us
    summary: "A personal AI agent in its own cloud machine, available to US adults in an app and on WhatsApp."
  - title: "DeepSeek ships V4.1-Flash"
    href: /news/deepseek-v4-1-flash-september-releases/
    region: china
    summary: "A 552-billion-parameter MIT-licensed model that replaces DeepSeek's own flagship at Flash prices."
sponsored: false
---

Welcome to issue #2 of **AIWO Global AI Weekly**, where we put the most important AI stories from Europe, the United States and China side by side every Friday. This week the US government turned a long-running industry complaint into a formal security warning, Europe saw two of its largest AI money announcements ever, and Meta tried to put an agent in everyone's pocket.

## The big picture

On 8 September the **NSA, CISA and FBI** published a joint advisory accusing six Chinese AI companies, DeepSeek, Moonshot AI, Alibaba, MiniMax, StepFun and Z.ai, of "industrial-scale" distillation of US frontier models since at least late 2024. The agencies describe shared accounts, API resellers and proxy networks used to extract billions of tokens, "likely with Chinese government awareness". Beijing warned of "resolute countermeasures" if the US uses the issue to suppress Chinese firms. [Security Affairs](https://securityaffairs.com/198770/security/us-agencies-warn-chinese-ai-firms-are-extracting-advanced-ai-models.html) · [AP via Washington Times](https://m.washingtontimes.com/topics/zai/) · [Our report](/news/us-advisory-china-ai-distillation/)

The timing was awkward for China's labs: two days later DeepSeek, one of the named companies, shipped a new model that it says beats its own flagship.

## Europe

- **Mistral's €3 billion.** On 8 September Mistral AI closed a Series D led by Samsung, valuing the Paris lab at more than €21 billion. It is the largest equity round ever raised by a European tech company, and Samsung will run Mistral models on-premises in its chip business. [TechCrunch](https://techcrunch.com/2026/09/08/mistral-raises-e3b-as-sovereign-ai-becomes-big-business/) · [Our report](/news/mistral-series-d-3-billion-samsung/)
- **Google's €13 billion for Finland.** On 9 September Google announced at least €13 billion for AI infrastructure in Hamina, Kajaani, Muhos and Vaala over 2027 and 2028, its largest single investment in Europe. The capacity will serve Gemini, Search, Maps and YouTube. Kajaani is also the site of the EU's LUMI-AI supercomputer ordered the week before. [Google](https://www.googlecloudpresscorner.com/2026-09-09-Google-Deepens-Commitment-to-Finland-with-Two-Year-EUR13-Billion-investment-in-AI-Infrastructure) · [Our report](/news/google-finland-13-billion-ai-infrastructure/)

## United States

- **Meta's Muse.** On 8 September Meta launched Muse, a personal agent for US adults that can send emails, book travel and make purchases from its own cloud virtual machine, with a separate "Sentinel" agent watching it. It is available in a new app and on WhatsApp. Reuters reported internal concerns about how the agent handles sensitive data. [Axios](https://axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent) · [Reuters via Virginia Business](https://virginiabusiness.com/meta-launches-muse-ai-agent-us-app-access/) · [Our report](/news/meta-muse-personal-ai-agent-launch/)
- **Siri AI date set.** At its 9 September event Apple confirmed that the rebuilt Siri AI will launch in English with iOS 27 on 14 September, with five more languages in October. It will not be available in the EU or China at launch. [9to5Mac](https://9to5mac.com/2026/09/09/apple-confirms-siri-ai-launches-in-english-this-month-will-add-five-languages-in-october/)

## China

- **DeepSeek V4.1-Flash.** On 10 September DeepSeek released V4.1-Flash, a 552-billion-parameter mixture-of-experts model under the MIT licence that activates only about 8 billion parameters for input and 16 billion for output. DeepSeek says it outperforms V4-Pro, so V4-Pro requests will route to it at Flash prices from 14 September. [DeepSeek](https://api-docs.deepseek.com/news/news260910) · [Our report](/news/deepseek-v4-1-flash-september-releases/)
- **Z.ai goes back to the market.** On 11 September Z.ai launched a roughly $5 billion financing in Hong Kong, combining about $2 billion of new shares with about $3 billion of convertible bonds, only two months after a $4 billion placement. [ChainCatcher](https://www.chaincatcher.com/en/article/2289183)

## What to watch next week

- **Distillation fallout:** any sanctions or new access rules from US agencies and labs, and responses from the named companies.
- **Siri AI:** the 14 September launch and how EU users react to being left out on iPhone.
- **DeepSeek:** developer feedback once V4-Pro traffic moves to V4.1-Flash on 14 September.
- **Z.ai:** final terms of its Hong Kong fundraising.

That's the week. If you find this useful, follow us via [RSS](/rss.xml) and browse our [AI tools directory](/tools/). See you next Friday.
