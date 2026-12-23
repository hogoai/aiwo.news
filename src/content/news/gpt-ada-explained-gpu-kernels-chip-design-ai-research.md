---
title: "How GPT-Ada works: GPU kernels, chip design and AI that does AI research"
description: "A technical look at OpenAI's invitation-only GPT-Ada: why it excels at long engineering tasks with fast verifiers, what the system card numbers show against GPT-6.3 Astra, and why its cyber rating keeps it out of public hands."
date: 2026-12-23T23:00:00+01:00
kind: technology
category: research
region: us
tags: [OpenAI, GPT-Ada, Voyager, GPU kernels, chip design, RISC-V, AI agents, recursive self-improvement, AI safety]
sources:
  - https://openai.com/index/voyager/
  - https://llm-stats.com/blog/research/gpt-ada-launch
  - https://techcrunch.com/2026/12/21/openai-wants-partners-for-gpt-ada-a-powerful-unreleased-ai-model/
  - https://cryptobriefing.com/openai-gpt-ada-nvidia-cuda-reliance/
  - https://betanews.com/article/gpt-ada-model-openai-voyager/
  - https://www.siliconreport.com/openai-launches-voyager-program-starting-with-gpt-ada
  - https://www.vals.ai/models/openai_gpt-ada
tools: [openai-codex, chatgpt]
logoDomain: openai.com
image: /images/news/gpt-ada-verifier-loops-illustration.jpg
imageAlt: "Illustration: a central model node sends work into three loops, a GPU chip, a processor core and a code window, each returning through a checkmark gate"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "GPT-Ada is not a better chatbot: on general science questions (GPQA Diamond) it scores about the same as GPT-6.3 Astra, but it pulls ahead on long engineering tasks such as GPU kernels, chip design and AI research."
  - "What those tasks share is a fast, automatic verifier, a simulator, compiler, test suite or benchmark, that lets fleets of agents try, check and improve thousands of times."
  - "OpenAI reports a 30%+ throughput gain for GPT-6.3 Astra in Codex from kernels written by GPT-Ada agents, and RISC-V designs averaging 5.0 times reference throughput versus 2.1 times for Astra."
  - "On OpenAI's research benchmarks, GPT-Ada beats Astra by 11 points on PostTrainBench Lite, but OpenAI says it does not reach the Critical threshold for AI self-improvement."
  - "It is rated Critical for cybersecurity, the main reason it is offered only to vetted partners; all figures are OpenAI's own and measured without production safeguards."
facts:
  - label: "Developer"
    value: "OpenAI"
  - label: "Announced"
    value: "21 December 2026 (Voyager preview)"
  - label: "Type"
    value: "Reasoning model; text, image, audio in, text out"
  - label: "Documentation"
    value: "Addendum to the GPT-6.3 Astra system card"
  - label: "Context window"
    value: "Not published by OpenAI"
  - label: "Preparedness"
    value: "Critical (cyber); High (bio/chem, self-improvement)"
sponsored: false
---

OpenAI's [GPT-Ada](/news/openai-voyager-gpt-ada-invite-only-frontier-model/), announced on 21 December through the invitation-only Voyager programme, has been described as one of the most capable language models yet built. But the details OpenAI has published tell a more specific story. GPT-Ada is not mainly smarter at answering questions. It is better at long, hard engineering jobs that can be checked automatically, and at running teams of agents that do such jobs for hours or days.

This explainer looks at what is known about the model, the four kinds of work OpenAI highlights, and what the numbers do and do not show. All benchmark figures come from OpenAI's announcement and its addendum to the GPT-6.3 Astra system card, and are best results across tested settings, measured without production safeguards.

## What we know about the model

OpenAI has not published a separate technical report. GPT-Ada is documented as an addendum to the [GPT-6.3 Astra system card](/news/gpt-6-3-astra-native-audio-video-persistent-mode-explained/), dated 21 December. It is a reasoning model that accepts text, image and audio input and produces text, and the addendum says it can answer questions about uploaded videos. OpenAI has not published its context window, maximum output, knowledge cutoff, API model name or price. (The benchmark site Vals lists a one-million-token context window.)

The comparison with GPT-6.3 Astra is revealing:

| Benchmark (OpenAI, self-reported) | GPT-Ada | GPT-6.3 Astra |
|---|---|---|
| GPQA Diamond, no tools (science questions) | 96.97% | 96.6% |
| KernelGen 1P (GPU kernels) | 95.19% | 90.04% |
| PostTrainBench Lite (AI research) | 84.35% | 73.22% |
| NanoGPT (AI research) | 94.63% | 89.43% |
| Internal research debugging | 85.90% | 82.58% |
| MLE-Bench Revised (percentile) | 97.33 | 97.54 |
| SEC-Bench Pro (security) | 91.44% | 89.89% |

On graduate-level science questions the two models are level. The gaps open on tasks that take many steps: writing fast GPU code, training and improving models, and debugging research code.

## The common thread: work with a fast verifier

In our analysis of [the four stages of AI technology](/news/from-ai-for-chat-to-ai-for-science-four-stages-of-ai-technology/), we argued that each stage is defined by its feedback loop, meaning what checks the AI's output and how quickly. GPT-Ada's showcase fits that pattern closely. Every headline result comes from a domain where a machine can say whether an attempt worked:

- a **GPU kernel** either runs faster and gives the right numbers, or it does not;
- a **chip design** either passes simulation and timing checks, or it does not;
- a **JavaScript engine** either passes the conformance test suite, or it does not;
- a **training run** either improves the benchmark, or it does not.

When a verifier is cheap and automatic, an agent can try an idea, check it, learn from the failure and try again, thousands of times, with no human in the loop. OpenAI's [Persistent mode](/news/gpt-6-3-astra-native-audio-video-persistent-mode-explained/), introduced with Astra, lets agents keep working on such problems for long periods, and several GPT-Ada results were measured in that mode.

## 1. GPU kernels: squeezing more out of the same chips

A GPU kernel is a small program that performs one piece of computation on a graphics processor, such as a matrix multiplication inside a transformer. On the same hardware, better kernels and better scheduling across GPUs can change speed and cost dramatically.

OpenAI says a team of GPT-Ada agents rewrote kernels and reorganised execution across multiple GPUs, raising GPT-6.3 Astra's throughput in Codex by more than 30% at comparable latency. In a second test, serving Moonshot AI's Kimi K3.1-Pro model, GPT-Ada's code for AMD's MI355X chips beat the best public implementation on Nvidia's GB300 NVL72 systems per dollar. Benchmarks validated by SemiAnalysis suggest such software could cut a $100 million hardware bill to as little as $28 million for the same traffic, depending on the target generation speed.

The strategic point is that the model writes optimised code for both Nvidia and AMD hardware. Nvidia's lead rests heavily on CUDA, its software ecosystem; if AI can produce competitive kernels for other chips, that advantage weakens.

## 2. Chip design: from a written specification to a working core

Given a written specification, GPT-Ada designed an RV64GC RISC-V processor core and wrote the hardware code for it. In simulation, the core boots Linux and passes a memory test. At maximum reasoning effort, 90% of its designs met all three of OpenAI's criteria, and passing designs averaged 5.0 times the reference core's estimated throughput, against 2.1 times for GPT-6.3 Astra and 1.6 times for GPT-6.2 Astra.

On the GDPx chip design benchmark, GPT-Ada scored 37.1 in Persistent mode, against 29.4 for GPT-6.3 Astra and 15.6 for Anthropic's Claude Fable 5.2. On Diode Computers' PCB Gym benchmark for circuit-board layout, it scored 62.6 on hard layouts against 33.1 for Astra. These are simulated results; turning a design into silicon still requires the long, expensive physical process of verification and manufacturing.

## 3. Agent fleets for large software projects

The software examples show how GPT-Ada is meant to be used: not as a single assistant but as a coordinator of many agents. One OpenAI engineer asked for a custom JavaScript engine in safe Rust, without the standard library or external dependencies. In two days, using 2,130 words of prompts across 88 messages, agents produced an engine that reached more than 98% conformance and wrote over 375,000 lines of code and tests. In another project, a fleet of about 70 agents ran for more than 3,000 agent-hours.

The hard part in such projects is less writing code than keeping the architecture consistent and the tests passing while many agents work in parallel. That integration ability, rather than raw code generation, is what OpenAI emphasises.

## 4. AI doing AI research

The most consequential numbers concern AI research itself. GPT-Ada beats Astra by 11 points on PostTrainBench Lite, which tests whether a model can improve another model after pre-training, and by about five points on NanoGPT. TechCrunch reports that it achieved the highest score yet recorded on the Vals RSI index, which tries to measure a model's ability to do AI research. OpenAI researcher Noam Brown said the model's research ability is roughly where language models were in mathematics earlier this year.

OpenAI rates GPT-Ada as High, but not Critical, for AI self-improvement under its Preparedness Framework. On the MLE-Bench Revised machine learning engineering benchmark it is level with Astra, a reminder that progress is uneven across tasks.

## Safety: why the model stays behind a gate

The same skills that make GPT-Ada good at kernels and chips make it good at finding and exploiting software flaws. It scores 100% on ExploitBench V8, like Astra, and 95% against Astra's 90% on an internal exploit-porting test. OpenAI rates it Critical for cybersecurity, the top band of its framework, and High for biological and chemical capabilities. It says the model was tested with third parties and independent evaluators. TechCrunch noted that it did not appear independent evaluators had examined its alignment or evasiveness.

Limiting access to vetted partners is OpenAI's answer to that risk, and also, critics say, a commercial strategy.

## What this means

GPT-Ada suggests where frontier AI gains are now coming from: not broader general knowledge, but the ability to run long loops of trial and verification in domains with clear success criteria. Chip design, systems software and AI research are such domains, and they are exactly the ones that make AI cheaper and faster to build. That feedback loop is what the "AI for AI" stage means in practice.

For now, the evidence is self-reported and the model is closed to outside testing. The real test will come when its capabilities reach public models and independent researchers can check whether a 30% throughput gain or a 5.0 times faster core holds up outside OpenAI's own labs.
