---
title: "OpenAI launches Voyager: its most capable model, GPT-Ada, goes only to selected partners"
description: "OpenAI's new GPT-Ada designs chips, speeds up GPU code and builds software with fleets of agents, but the public and ChatGPT subscribers cannot use it. Access runs through an invitation-only programme called Voyager."
date: 2026-12-23T22:30:00+01:00
kind: news
category: models
region: us
tags: [OpenAI, GPT-Ada, Voyager, frontier models, chip design, AI agents, AI safety, Preparedness Framework]
sources:
  - https://openai.com/index/voyager/
  - https://techcrunch.com/2026/12/21/openai-wants-partners-for-gpt-ada-a-powerful-unreleased-ai-model/
  - https://thenextweb.com/news/openai-voyager-gpt-ada-unreleased-model-partners-axios
  - https://llm-stats.com/blog/research/gpt-ada-launch
  - https://betanews.com/article/gpt-ada-model-openai-voyager/
  - https://digitaltrends.com/computing/gpt-ada-can-build-chips-robots-and-games-openai-just-wont-let-you-near-it
  - https://letsdatascience.com/news/openai-launches-voyager-program-giving-select-partners-gpt-a-16acfa4a
tools: [openai-codex, chatgpt]
logoDomain: openai.com
image: /images/news/openai-voyager-gpt-ada-gated-access-illustration.jpg
imageAlt: "Illustration: a crowd of dim dots waits behind a velvet rope while a few gold dots pass through a locked gate into an arch where a glowing model is circled by icons for chips, games, retail, circuit boards and film"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "OpenAI announced Voyager on 21 December, a programme that gives selected companies and research organisations access to models that would otherwise stay inside the company."
  - "Its first model, GPT-Ada, is available only to approved partners through Codex, the OpenAI API and partner platforms; it is not coming to ChatGPT, and OpenAI has published no price."
  - "OpenAI rates GPT-Ada at the Critical level for cybersecurity under its Preparedness Framework, the highest band, which helps explain the limited release."
  - "Named partners include AMD, Shopify, Epic Games, Higgsfield and Diode Computers; no European company is among them."
  - "Axios reported that some companies see paid offers of early access to unreleased models as coercive."
facts:
  - label: "Company"
    value: "OpenAI, San Francisco"
  - label: "Announced"
    value: "21 December 2026"
  - label: "Model"
    value: "GPT-Ada (first Voyager model)"
  - label: "Access"
    value: "Invitation only: Codex, API, partner platforms"
  - label: "Price"
    value: "Not published"
  - label: "Preparedness rating"
    value: "Critical (cyber); High (bio/chem, self-improvement)"
sponsored: false
---

OpenAI has a new frontier model, and almost nobody can use it. On 21 December the company announced **Voyager**, a programme that opens models it had kept for internal use to a small group of companies and research organisations. The first of them is **GPT-Ada**, named after the 19th-century mathematician Ada Lovelace.

The public and ChatGPT subscribers will not get the model. Approved partners can run it in Codex, through the OpenAI API or on partner platforms, and OpenAI has not published a price. OpenAI says GPT-Ada "has already been transformative within OpenAI" and that it plans to bring many Voyager capabilities to its broadly available models over time, without giving a date.

GPT-Ada arrives ten days after GPT-6.3 Astra, OpenAI's newest public model. Rather than a separate technical report, it is documented as an addendum to the [GPT-6.3 Astra system card](/news/gpt-6-3-astra-native-audio-video-persistent-mode-explained/).

## What was announced

| | GPT-Ada / Voyager |
|---|---|
| Announced | 21 December 2026 |
| Who can use it | Selected companies and research organisations, after eligibility checks and preview terms |
| Where | Codex, OpenAI API, partner platforms (not ChatGPT) |
| Price | Not published; OpenAI President Greg Brockman has said Voyager models will be paid |
| Named partners | AMD, Shopify, Epic Games, Higgsfield, Diode Computers |
| Inputs and outputs | Text, image and audio in, text out, per the system card |
| Safety rating | Critical for cybersecurity; High for biological and chemical capabilities and for AI self-improvement |

## What OpenAI says GPT-Ada can do

OpenAI's announcement is a showcase of engineering work, all reported by OpenAI or its partners:

- **Chip design.** Given a written specification, GPT-Ada designed a RISC-V processor core that boots Linux in simulation. Passing designs averaged 5.0 times the reference core's estimated throughput, against 2.1 times for GPT-6.3 Astra.
- **GPU code.** A team of agents running on GPT-Ada rewrote kernels and raised GPT-6.3 Astra's throughput in Codex by more than 30% at similar latency. OpenAI says its code for AMD's MI355X chips beat the best public implementation on Nvidia GB300 systems per dollar.
- **Large software projects.** Agents built a custom JavaScript engine in two days, writing more than 375,000 lines of code and tests.
- **Robotics, games and engineering.** GPT-Ada beat earlier OpenAI models on 50 household and factory robot tasks, and a small OpenAI team used it to turn its CRITTERZ animation project into a playable Unreal Engine game. Other "candidate models" in the programme cut simulated drag on a Mazda CX-5 by 9.3% and built a physics-simulated rally car scene in Blender.

Partners are enthusiastic. Shopify staff engineer Tom Pritchard said the model got further in two hours on his hardest problems than previous versions did in days.

## Why OpenAI is not releasing it

The answer is partly in the safety rating. Under OpenAI's Preparedness Framework, GPT-Ada meets the **Critical** threshold for cybersecurity, the highest band, and the High threshold for biological and chemical capabilities and for AI self-improvement. GPT-6.3 Astra sits in the same bands, but OpenAI has chosen to give the newer, stronger model only to vetted partners.

OpenAI says GPT-Ada went through safety, security and alignment testing, including with third parties. TechCrunch noted that it was not clear whether independent evaluators had tested the model's alignment or evasiveness.

There is also a commercial logic. According to Axios, as cited by The Next Web, OpenAI and Anthropic have both floated selling access to unreleased models, in some cases in nine-figure deals. Some businesses see these offers as coercive: one person pitched by OpenAI said saying no seemed risky because a rival could pay for access instead. OpenAI says its "commitment to broadly accessible AI hasn't changed".

## Why it matters

For most readers of aiwo.news, GPT-Ada is a model to watch rather than one to use. But Voyager marks a shift in how frontier AI reaches the market. Until now, new capabilities typically appeared in ChatGPT and the API for everyone at once. With Voyager, the most capable systems go first to a few large, mostly American companies with hard and expensive problems.

That matters for **Europe**. None of the named partners is European, and participants must meet geographic requirements that OpenAI has not spelled out. Europe already got OpenAI's [Skydive agent later than other regions](/news/openai-skydive-europe-eea-uk-switzerland-pro-exclusion/). If frontier access becomes a matter of partnership deals, European chip designers, carmakers and research institutes will need to negotiate for it, or rely on European and open models.

For **China**, OpenAI's models are not officially available, so Voyager widens a gap that already exists. One detail stands out: OpenAI used Moonshot AI's Kimi K3.1-Pro as the workload in its GPU code benchmark, a sign of how widely Chinese open models are now used as reference points.

For developers, the practical upshot is smaller: some of these capabilities may reach Codex and the API in the coming months.

## What to watch

- **Pricing and terms.** OpenAI has said Voyager models will be paid but has published neither prices nor intellectual-property terms for partners.
- **Who gets in.** Whether European companies, universities or AI researchers are admitted will show how open the programme really is.
- **Public release.** When, and in what form, GPT-Ada's abilities reach ChatGPT and the API.

Our technical explainer looks at [how GPT-Ada works and what its benchmarks show](/news/gpt-ada-explained-gpu-kernels-chip-design-ai-research/).
