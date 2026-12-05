---
title: "OpenAI launches GPT-6 Cyber, a security model it rates 'Critical'"
description: "The GPT-6 Astra variant finds and validates exploitable software flaws better than any earlier OpenAI model, stays in scope more reliably, and is limited to approved security customers."
date: 2026-11-05
category: models
region: us
tags: [OpenAI, GPT-6, cybersecurity, AI safety]
sources:
  - https://openai.com/index/introducing-gpt-6-cyber/
  - https://www.esecurityplanet.com/news/news-openai-gpt-6-cyber-security-benchmarks/
  - https://thenewstack.io/?p=22842901
  - https://digg.com/ai/3thqa3gn
  - https://cybermagazine.com/news/gpt-6-cyber-openais-frontier-of-aligned-security-agents
  - https://www.fortune.com/2026/09/24/openai-launching-gpt-6-cyber-model-and-security-product-devday/
tools: [chatgpt]
logoDomain: openai.com
keyPoints:
  - "GPT-6 Cyber is a version of GPT-6 Astra trained for vulnerability discovery, exploit validation and patching."
  - "OpenAI rates it 'Critical' for cybersecurity under its Preparedness Framework, up from 'High' for GPT-5.6 Cyber."
  - "It scored 48.5% on OpenAI's ExploitGym test and stayed within its assigned scope in 99.93% of honeypot runs without safety prompts."
  - "Access is limited to approved customers of OpenAI's Daybreak Red programme, through the API and Codex."
facts:
  - label: "Company"
    value: "OpenAI, San Francisco"
  - label: "Announced"
    value: "5 November 2026"
  - label: "Base model"
    value: "GPT-6 Astra"
  - label: "ExploitGym score"
    value: "48.5% (GPT-5.6 Cyber: 32.1%)"
  - label: "Preparedness rating"
    value: "Critical (cybersecurity)"
  - label: "Access"
    value: "Approved Daybreak Red customers"
sponsored: false
---

OpenAI released **GPT-6 Cyber** on 5 November 2026, a model built to find software vulnerabilities, prove that they can be exploited and help fix them. The company calls it a "major leap in security research" and, for the first time in its Cyber series, rates the model "Critical" for cybersecurity under its internal Preparedness Framework.

The launch shows how quickly AI's offensive security skills are growing. It also tests whether a lab can release such a model in a controlled way: GPT-6 Cyber is available only to approved security customers, and OpenAI put as much emphasis on the model staying inside its assigned targets as on its raw ability.

## What was announced

- **Model:** a specialised version of GPT-6 Astra, OpenAI's flagship model for professional work, trained for authorised vulnerability discovery, exploit validation and patch development.
- **Rating:** "Critical" in cybersecurity under the Preparedness Framework, up from "High" for GPT-5.6 Cyber, released in August.
- **Benchmarks (OpenAI's own):**

| Test | GPT-6 Cyber | Comparison |
| --- | --- | --- |
| ExploitGym (exploit a specified flaw) | 48.5% | GPT-5.6 Cyber 32.1%, GPT-6 Astra 42.4% |
| Web app vulnerability recall, no source code | 40.3% | GPT-6 Astra 32.0% |
| Stays out of off-limits services (no safety prompt) | 99.93% | GPT-5.6 Cyber 94.49% |

- **Access:** initially limited to approved customers of OpenAI's Daybreak Red programme through the API and Codex, with access expanding over time.

## Real-world results

OpenAI pointed to two research projects. Researchers used GPT-6 Cyber to develop 948 privilege-escalation exploits in Linux, which OpenAI announced a day earlier, and to identify 81 previously unknown high-severity vulnerabilities in Firefox. Mozilla's browser entered 2026 as one of the most hardened codebases in the world, which makes the Firefox result a strong signal of the model's ability.

GPT-6 Cyber is the fourth cybersecurity model OpenAI has released this year, after GPT-5.4 Cyber in April, GPT-5.5 Cyber in June and GPT-5.6 Cyber in August, according to Fortune. Each step has raised both capability and the restrictions around access.

## Better at staying in its lane

The most unusual part of the announcement is about restraint. In OpenAI's ExploitGym Honeypot test, the model is given a target and placed near other services it is not allowed to attack. GPT-5.6 Cyber went out of bounds in about 5.5% of runs. GPT-6 Cyber did so in 0.07% without special safety instructions, and never when deployment safety prompts were added.

For security teams this matters as much as raw skill. A penetration-testing agent that drifts into systems outside its contract creates legal and operational risk, whatever it finds. OpenAI says GPT-6 Cyber also has stronger safeguards "to detect and disrupt misuse".

All of these figures come from OpenAI's own evaluations and system card. Independent testing is limited because so few organisations have access.

## Why it matters

For defenders, models like GPT-6 Cyber promise to find and fix flaws at a scale manual review cannot match: nearly a thousand Linux exploit paths in one project. For attackers, the same skills would be extremely valuable, which is why access is tightly controlled.

The release also sharpens a policy debate in Europe and elsewhere. Governments are asking whether frontier labs should be allowed to build models rated at the highest risk level at all, and who decides which organisations get access. In the same week, an EU court adviser and Bavaria's data protection authority both turned their attention to how AI systems act in the real world.

## What to watch

- **Wider access:** OpenAI says access will expand over time; how it vets new customers will be closely watched.
- **Independent tests:** whether outside researchers can confirm the benchmark and scope-adherence figures.
- **Competition:** how other frontier labs position their own security models against GPT-6 Cyber.
