---
title: "The week in AI: Huang returns, chips surface in Shanghai, and agents start approving code"
description: "Issue #13 of AIWO Global AI Weekly: Nvidia reinstates Jensen Huang, Blackwell chips turn up at a Shanghai data centre, Anthropic launches Claude Ship, and the EU confirms a data leak."
date: 2026-11-27T20:00:00+01:00
kind: weekly
category: industry
region: global
issue: 13
weekStart: 2026-11-23
weekEnd: 2026-11-27
tags: [AI Weekly, Nvidia, Anthropic, Claude, Zhipu, EU, ElevenLabs, Huawei]
sources:
  - https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm
  - https://news.bgov.com/international-trade/nvidia-blackwell-chips-turn-up-at-china-site-tied-to-alice-huang
  - https://techcrunch.com/?p=3191583
  - https://siliconangle.com/?p=855555
  - https://www.neoteo.com/en/chinese-ai-model-delays-reported-risks-for-glm-55-and-kimi-k4
  - https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach
  - https://www.bloomberg.com/news/articles/2026-11-25/elevenlabs-in-early-talks-for-2027-funding-at-33-billion-value
  - https://digital-strategy.ec.europa.eu/en/policies/ai-act-standardisation
tools: [claude, zai-glm, kimi, elevenlabs]
keyPoints:
  - "Leadership: Nvidia's board reinstated Jensen Huang as CEO, citing national security input from the US government."
  - "Chips: Bloomberg found Nvidia Blackwell systems at a Shanghai data centre linked to Alice Huang."
  - "Agents: Anthropic's Claude Ship lets AI agents review, fix and approve pull requests under company rules."
  - "Europe: the Commission confirmed that EU Academy users' names and emails were stolen in an AI-assisted attack."
  - "China: Z.ai shipped GLM-5.4, while a Reuters report said its larger GLM-5.5 and Moonshot's Kimi K4 face delays."
facts:
  - label: "Week covered"
    value: "Mon 23 Nov – Fri 27 Nov 2026"
  - label: "Huang reinstated"
    value: "23 November 2026"
  - label: "Nvidia share move on the news"
    value: "Up about 27–30%"
  - label: "Loan secured on a GB300 rack"
    value: "¥96m (reported)"
  - label: "ElevenLabs target valuation"
    value: "$33bn (early talks)"
  - label: "EU attack first detected"
    value: "22 October 2026"
picks:
  - title: "Nvidia reinstates Jensen Huang as CEO"
    href: /news/nvidia-reinstates-jensen-huang/
    region: us
    summary: "The board reversed course after input from the US government; Colette Kress returns to CFO."
  - title: "Nvidia Blackwell chips turn up at a Shanghai site"
    href: /news/nvidia-blackwell-chips-shanghai-data-centre/
    region: china
    summary: "A GB300 rack was reportedly pledged as collateral for a loan at a data centre linked to Alice Huang."
  - title: "Anthropic launches Claude Ship for AI-approved code"
    href: /news/anthropic-claude-ship-pull-request-agents/
    region: us
    summary: "Three agents review, fix and approve pull requests based on policies a company writes down."
  - title: "EU confirms data theft in AI-assisted attack"
    href: /news/eu-academy-data-theft-ai-assisted-attack/
    region: europe
    summary: "Names and email addresses of EU Academy users were taken; the platform stays offline until January."
  - title: "China Telecom trains a 285B open model on Huawei chips"
    href: /news/china-telecom-xing-4-1-huawei-ascend/
    region: china
    summary: "Xing4.1-Preview was trained on 8,192 Ascend 910C processors without any Nvidia hardware."
sponsored: false
---

Welcome to issue #13 of **AIWO Global AI Weekly**, where we put the most important AI stories from Europe, the United States and China side by side every Friday. This week was about trust: who runs the world's most valuable chip company, where its chips end up, and how far companies will let AI agents act on their own.

## The big picture

Nvidia's leadership crisis ended almost as quickly as it began. On 23 November the board reinstated Jensen Huang as chief executive, less than two weeks after his resignation and only days after saying it did not plan to bring him back. In its statement, the board cited input from the US government on national security. The shares jumped by roughly 27% to 30%, President Trump publicly took credit, and Colette Kress returned to her role as CFO. [Nvidia statement](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm). · [Our report](/news/nvidia-reinstates-jensen-huang/)

By the end of the week, the story had moved to China. On 27 November Bloomberg reported that Nvidia Blackwell chips, including a GB300 NVL72 rack used as collateral for a ¥96 million loan, were at the Yangtze River Delta Project data centre in Shanghai. The site is linked to Alice Huang, whose relationship with Huang led to his resignation, and to the company Megaspeed. Shipping Blackwell systems to China requires a US licence. The report set up the congressional questions Huang faced the following week. [Bloomberg Government](https://news.bgov.com/international-trade/nvidia-blackwell-chips-turn-up-at-china-site-tied-to-alice-huang) · [Our follow-up](/news/jensen-huang-congress-chip-diversion-china/). · [Our report](/news/nvidia-blackwell-chips-shanghai-data-centre/)

## Europe

- **Data stolen from the EU.** On 23 November the European Commission confirmed that attackers stole names and email addresses of EU Academy users in the AI-assisted cyber campaign it first detected on 22 October. The Commission has not said how many people are affected or who is behind the attack, and the learning platform will stay offline until mid-January. [BleepingComputer](https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach). · [Our report](/news/eu-academy-data-theft-ai-assisted-attack/)
- **ElevenLabs eyes $33 billion.** The voice AI company is in early talks to raise money at a target valuation of about $33 billion, Bloomberg reported on 25 November, with the round expected to start in early 2027. That would be about 50% above its September valuation of $22 billion. [Bloomberg](https://www.bloomberg.com/news/articles/2026-11-25/elevenlabs-in-early-talks-for-2027-funding-at-33-billion-value).
- **AI Act machinery.** The AI Act's scientific panel met on 23 November, and the AI Office opened a call for experts on evaluating AI systems built into other products. Both feed into how the Act's rules for general-purpose models will be tested in practice. [Commission](https://digital-strategy.ec.europa.eu/en/policies/ai-act-standardisation).

## United States

- **Claude Ship.** Anthropic launched Claude Ship in beta on 23 November for Team and Enterprise customers. Three agents, Code Review, PR Steward and Claude Approvals, review pull requests, fix problems and approve changes based on rules a company writes in a policy file. Developers start it with the `/ship` command in Claude Code. It is one of the clearest steps yet towards agents that sign off on work, not just draft it. [TechCrunch](https://techcrunch.com/?p=3191583) · [SiliconANGLE](https://siliconangle.com/?p=855555). · [Our report](/news/anthropic-claude-ship-pull-request-agents/)
- **Huang's return as policy.** The government's role in Nvidia's leadership decision is unusual for a listed US company. It shows how far Washington now treats AI chips as a national security matter.

## China

- **GLM-5.4 ships, GLM-5.5 slips.** Z.ai released GLM-5.4 on 23 November, first to subscribers of its Coding Plan. Three days later Reuters reported that the much larger GLM-5.5 had missed its November window and could slip to 2027, and that Moonshot's Kimi K4 might not arrive until mid-2027, citing US compute rules and measures against model distillation. A Zhipu executive called the report fake news. [NeoTeo](https://www.neoteo.com/en/chinese-ai-model-delays-reported-risks-for-glm-55-and-kimi-k4).
- **An open model without Nvidia.** China Telecom released open weights for Xing4.1-Preview, a 285-billion-parameter model trained on 8,192 Huawei Ascend 910C chips with no Nvidia hardware, under the Apache 2.0 licence. [Our report](/news/china-telecom-xing-4-1-huawei-ascend/).

## What to watch next week

- **Capitol Hill:** how Jensen Huang answers lawmakers about chips found in China.
- **Brussels:** whether the Commission can say who is behind the cyber campaign and whether it is over.
- **Agents at work:** early feedback from companies letting Claude Ship approve code.
- **Chinese labs:** whether Z.ai or Moonshot give firm dates for their next large models.

That's the week. If you find this useful, follow us via [RSS](/rss.xml) and browse our [AI tools directory](/tools/). See you next Friday.
