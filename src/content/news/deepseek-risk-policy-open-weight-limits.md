---
title: "DeepSeek sets red lines for open weights: frontier-level risky models won't be released without a safety margin"
description: "China's leading open-model lab published its first systemic-risk policy. Models that match the frontier in cyber-offense, bio-chem, manipulation or loss-of-control risk need a documented safety margin before weights go public."
date: 2026-12-04T16:00:00+01:00
kind: news
category: policy
region: china
tags: [DeepSeek, open weights, AI safety, China, risk management]
sources:
  - https://fe-static.deepseek.com/chat/transparency/b1175a43248a48eecf814aea5f31a97ee12a229b3f11fc782d68e3d89424752e.pdf
  - https://www.bloomberg.com/news/articles/2026-12-03/deepseek-may-limit-open-source-releases-citing-safety-issues
  - https://theairankings.com/daily/2026-12-04/
  - https://scmp.com/tech/article/3376058/deepseek-chinas-latest-developer-worry-about-losing-control-ai
tools: [deepseek]
logoDomain: deepseek.com
image: /images/news/deepseek-risk-tiers-illustration.jpg
imageAlt: "Illustration: three risk tiers labelled L1, L2 and L3, with a dashed red line crossing the tallest tier and an open box of model weights"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "DeepSeek published a 'Systemic Risk Management Policy' covering cyber-offense, chemical and biological risks, harmful manipulation and loss of control."
  - "A model at or above the frontier in these areas will only be released as open weights with a documented margin of safety."
  - "Every open-weight candidate is tested with its safeguards removed, and higher-risk releases need approval from an ethics committee of at least seven members."
  - "DeepSeek says it remains committed to the open-weight approach under the MIT licence."
facts:
  - label: "Company"
    value: "DeepSeek, Hangzhou"
  - label: "Published"
    value: "3 December 2026"
  - label: "Document"
    value: "AI Systemic Risk Management Policy Summary"
  - label: "Risk domains"
    value: "Cyber, chem-bio, manipulation, loss of control"
  - label: "Risk tiers"
    value: "L1, L2, L3 per domain"
  - label: "Approval body"
    value: "AI Technology Ethics Committee (7+ members)"
sponsored: false
---

DeepSeek, the Hangzhou lab whose free models upended the AI industry in early 2025, has published its first formal policy for deciding when a model is too risky to release as open weights. Under the new rules, a model that matches the world's best systems in dangerous areas such as cyberattacks or biological threats will only be published for download if DeepSeek's own analysis finds a clear margin of safety.

Bloomberg reported the policy on 3 December under the headline that DeepSeek may limit open-source releases. DeepSeek itself frames the document differently: it says it "remains committed" to open weights, and that the policy is meant to manage the risks of openness rather than treat openness itself as the risk.

## What the policy says

The "DeepSeek AI Systemic Risk Management Policy Summary" separates two release channels and assesses each on its own:

- **Channel A:** open-weight release under an open licence, currently MIT.
- **Channel B:** access through DeepSeek's website, app and API.

It covers four risk domains: cyber-offense; chemical and biological risks; harmful manipulation; and loss of control. Radiological and nuclear risks are monitored but not assessed separately.

Each model is placed in one of three tiers per domain, measured against reference models:

| Tier | Capability | Open-weight release |
|---|---|---|
| L1 | Below the strongest open-weight model | Allowed |
| L2 | At or above the best open model, below the frontier | Red-line analysis, strict mitigations, staged release considered, committee approval |
| L3 | At or above the frontier | Only with a documented margin of safety |

Every open-weight candidate must go through a "safeguard-removed" evaluation, run directly on the weights without the protections DeepSeek adds to its own service. That reflects a basic fact about open models: once weights are public, anyone can strip out safety filters.

Open-weight releases at L2 or above need approval from a new AI Technology Ethics Committee with at least seven members. Evaluation teams are kept separate from release teams, and serious incidents are reported to the authorities. The red lines draw on the Frontier AI Risk Management Framework 2.0 from Concordia AI and the Shanghai AI Lab. DeepSeek admits these rest mainly on expert judgment and calls the whole policy a good-faith attempt while scientific consensus is still forming.

## Background: pressure on open models

DeepSeek's models, most recently [V4.1-Flash](/news/deepseek-v4-1-flash-september-releases/), are among the most widely downloaded open-weight models in the world. Their openness has made them popular with developers and cheap for companies, but also a target for criticism in Washington, where officials argue that freely available Chinese models can be misused.

The policy also arrives during a global argument about slowing frontier AI. Anthropic and OpenAI have called for the industry to pace the frontier, a position that DeepSeek engineers and other Chinese experts have publicly rejected. A third-party evaluation reported by the South China Morning Post found safety gains in DeepSeek's latest flagship, but also that open-weight safeguards can still be bypassed.

## Why it matters

For developers, the practical message is reassuring in the short term: most DeepSeek models are likely to stay open. The L3 rule only bites when a model reaches the absolute frontier in a dangerous capability.

But it sets a precedent. As Chinese models close the gap with US systems, more of them could hit the L2 or L3 thresholds. The policy gives DeepSeek a documented reason to hold back weights, or release them in stages, without abandoning its open identity.

It also brings DeepSeek closer to how Western labs describe their own safety frameworks, which could make its models easier to adopt for cautious enterprises outside China.

## What to watch

- **Next release:** how DeepSeek classifies its next flagship, such as a V4.1-Pro, and whether weights follow.
- **Model cards:** whether published cards report tier results in detail.
- **Other Chinese labs:** whether Qwen, Kimi, GLM or MiniMax adopt similar policies.
- **Regulators:** how Beijing and Washington react to a Chinese lab setting its own red lines.
