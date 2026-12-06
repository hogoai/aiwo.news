---
title: "NSA, CISA and FBI accuse six Chinese AI labs of 'industrial-scale' model distillation"
description: "A joint US advisory names DeepSeek, Moonshot AI, Alibaba, MiniMax, StepFun and Z.ai, says they extracted billions of tokens from US models, and tells AI companies how to fight back."
date: 2026-09-08
category: policy
region: us
tags: [distillation, NSA, CISA, FBI, DeepSeek, Moonshot AI, Alibaba, MiniMax, StepFun, Z.ai, US-China]
sources:
  - https://securityaffairs.com/198770/security/us-agencies-warn-chinese-ai-firms-are-extracting-advanced-ai-models.html
  - https://bleepingcomputer.com/news/security/us-says-chinese-firms-extracted-billions-of-tokens-from-frontier-ai-models
  - https://www.darkreading.com/application-security/us-government-chinese-ai-firms-distilling-frontier-models
  - https://labs.cloudsecurityalliance.org/research/csa-research-note-china-ai-distillation-campaign-20260918-cs/
  - https://www.defenseone.com/threats/2026/09/intelligence-agencies-warn-chinas-large-scale-ai-model-distillation-efforts/415858/
  - https://m.washingtontimes.com/topics/zai/
  - https://www.techrepublic.com/article/news-chinese-ai-model-distillation-apac-china/
tools: [deepseek, kimi, qwen, minimax-agent, stepfun, zai-glm]
logoDomain: cisa.gov
keyPoints:
  - "On 8 September the NSA, CISA and FBI issued joint advisory AA26-251A on Chinese AI 'distillation' campaigns against US frontier models."
  - "It names DeepSeek, Moonshot AI, Alibaba, MiniMax, StepFun and Z.ai, and says the activity has run since at least late 2024, likely with Chinese government awareness."
  - "The agencies describe shared and fraudulent accounts, API resellers and 'transfer station' proxies used to extract billions of tokens."
  - "China's government warned it would take 'resolute countermeasures' if the US uses distillation as a pretext to suppress Chinese firms."
facts:
  - label: "Issued by"
    value: "NSA, CISA, FBI"
  - label: "Date"
    value: "8 September 2026"
  - label: "Advisory ID"
    value: "AA26-251A"
  - label: "Companies named"
    value: "DeepSeek, Moonshot AI, Alibaba, MiniMax, StepFun, Z.ai"
  - label: "Models targeted"
    value: "US frontier models incl. OpenAI, Anthropic, Gemini, Grok"
  - label: "Activity since"
    value: "At least late 2024"
sponsored: false
---

Three US security agencies have formally accused six of China's best-known AI developers of copying American models on an industrial scale. In a joint cybersecurity advisory published on 8 September, the National Security Agency, the Cybersecurity and Infrastructure Security Agency (CISA) and the FBI said DeepSeek, Moonshot AI, Alibaba, MiniMax, StepFun and Z.ai have run "aggressive, malicious, and targeted distillation activities" against US frontier models since at least late 2024.

Distillation is a normal technique in AI: a smaller "student" model is trained on the outputs of a larger "teacher". Labs do it with their own models all the time. The advisory's claim is that the Chinese companies did it to other people's models, in breach of terms of service, and that this was central to their strategy. In the agencies' words, it forms "the core—not merely a supplement" of their AI development.

## What the advisory says

- **Scale:** the companies allegedly extracted billions of tokens from US models, including those of OpenAI, Anthropic, Google's Gemini and Grok.
- **Methods:** requests were spread across fraudulent or shared accounts, cloud services, API aggregators and so-called "transfer station" proxies to get around geographic blocks, usage limits and detection.
- **Cost cutting:** the agencies say the firms bought premium subscriptions in bulk and shared them across teams of developers.
- **State link:** the activity took place "likely with Chinese government awareness", according to the advisory.
- **Cost claims:** the document challenges DeepSeek's widely cited $5.6 million training-cost figure, saying it leaves out the value of capabilities obtained through distillation.

The advisory also gives AI companies a list of defences. It recommends behavioural detection of unusual usage patterns. One of its more unusual suggestions is to deliberately alter the answers sent to suspected distillation operations, so that the stolen data becomes less useful.

## Reaction

Beijing pushed back. "If the U.S. suppresses Chinese AI companies under the pretext of targeting distillation, China will take resolute countermeasures," a Chinese ministry said, according to the Associated Press. None of the six companies had publicly responded in detail at the time of writing.

The Cloud Security Alliance described the advisory as a formal, cross-agency confirmation of a pattern that US labs had been documenting for months. Anthropic first accused DeepSeek, Moonshot and MiniMax of distillation campaigns in February. In July, White House science adviser Michael Kratsios said Moonshot had tried to extract capabilities from Anthropic's Fable model.

## Why it matters

The advisory turns a commercial dispute into a national-security issue. When the US government says an activity happens with Chinese state awareness and helps military and cyber capabilities, it opens the door to sanctions, export restrictions or limits on Chinese companies' access to US cloud services. The Trump administration had already threatened sanctions over distillation earlier in the year.

It also raises uncomfortable questions for customers. Several of the named companies, especially Alibaba and Z.ai, sell models and cloud services in Europe and elsewhere. Businesses using Chinese open-weight models may now face questions from regulators or partners about where those models' abilities came from.

For US labs, the likely result is more friction for all users: stricter know-your-customer checks, more usage monitoring and possibly regional limits. That could make API access harder for legitimate developers in third countries too.

## What to watch

- **Sanctions:** whether the Commerce or Treasury departments act against any of the named firms.
- **Lab defences:** whether OpenAI, Anthropic and Google announce new verification or detection measures.
- **Chinese response:** concrete countermeasures by Beijing, beyond the ministry's warning.
- **Allies:** whether the UK, EU or Japan issue similar guidance.
