---
title: "From AI for Chat to AI for Science: the four stages of AI technology"
description: "Chatbots, coding agents, AI that improves AI, and AI that does science: a technical analysis of how the training loop, the verifier and the bottleneck shift at each stage, with 2026 data from the US, Europe and China."
date: 2026-12-22T17:00:00+01:00
kind: technology
category: research
region: global
tags: [AI4Science, AI for science, coding agents, recursive self-improvement, RLHF, reinforcement learning, AlphaEvolve, autonomous labs]
sources:
  - https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users
  - https://cryptobriefing.com/chatgpt-one-billion-weekly-users/
  - https://www.techspot.com/news/112152-google-ai-now-generates-75-new-code-up.html
  - https://thenextweb.com/news/anthropic-claude-recursive-self-improvement-code
  - https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/
  - https://openai.com/index/research-acceleration-view-inside-openai/
  - https://www.eweek.com/news/openai-ai-research-intern-agent-workdays/
  - https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/
  - https://deepmind.google/blog/alphaevolve-impact/
  - https://www.natureasia.com/en/info/press-releases/detail/9330
  - https://techcrunch.com/2026/11/30/ai-is-close-to-making-real-world-scientific-discoveries-on-its-own/
  - https://www.eurekalert.org/news-releases/1151191
  - https://huggingface.co/internlm/Intern-S1-Pro
  - https://english.shanghai.gov.cn/en-Latest-WhatsNew/20260210/c0b7088cba75440da012c91f6d3178ad.html
  - https://research-and-innovation.ec.europa.eu/strategy/strategy-research-and-innovation/our-digital-future/european-ai-science-strategy_en
tools: [chatgpt, claude-code, openai-codex, factory-ai, owkin, cradle, modelscope]
logoDomain: aiwo.news
image: /images/news/ai-for-chat-to-ai-for-science-illustration.jpg
imageAlt: "Illustration: four loops of increasing size along a rising dotted path, with icons for a chat bubble, code brackets, a chip and a laboratory flask"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Each stage of AI, from chat to coding to self-improvement to science, is defined less by a new model than by a new feedback loop: what checks the AI's output, and how quickly."
  - "Chat learned from human preferences, coding learned from tests and compilers, AI for AI learns from benchmarks and compute efficiency, and AI for science must learn from the physical world."
  - "By 2026 AI writes most new code at leading labs (Google reported 75%, Anthropic more than 80% of merged code), while the average professional developer reports about 47% agent-written code."
  - "OpenAI said in September 2026 that it had reached an 'automated research intern' and targets an automated AI researcher by March 2028."
  - "In AI for science, the bottleneck shifts from intelligence to verification: experiments, data and lab automation set the pace, and humans still run most validation."
facts:
  - label: "AI for Chat"
    value: "ChatGPT passed 1 billion weekly users in 2026"
  - label: "AI for Coding"
    value: "Google: 75% of new code AI-generated (April 2026)"
  - label: "AI for AI"
    value: "OpenAI: 3.1 agent-workdays per researcher workday (Aug 2026)"
  - label: "AI for Science"
    value: "Co-Scientist and Robin papers in Nature (May 2026)"
  - label: "Europe"
    value: "RAISE pilot for AI in science: €107 million"
  - label: "China"
    value: "Intern-S1-Pro: open 1-trillion-parameter science model"
sponsored: false
---

People often describe AI's progress as a story of ever-bigger models. A more useful way to understand the last four years is to follow the **feedback loop**. Each new wave of AI, from chatbots to coding agents to AI that improves AI to AI that does science, appeared when researchers found a new way to check the model's work and feed the result back into training or into the agent's next attempt.

This explainer walks through the four stages: **AI for chat, AI for coding, AI for AI and AI for science**, often shortened to AI4Chat, AI4Coding, AI4AI and AI4Science. For each, we look at what the AI produces, what verifies it, how fast the feedback arrives and what becomes the bottleneck. The stages overlap rather than replace one another: chat is still growing while science is just starting.

| Stage | Output | What checks it | Feedback speed | Main bottleneck |
|---|---|---|---|---|
| AI for Chat | Text and media for people | Human preference | Seconds, but subjective | Truthfulness and trust |
| AI for Coding | Working software | Compilers, tests, CI | Seconds to minutes, objective | Review and system design |
| AI for AI | Better models, kernels, chips | Benchmarks, efficiency metrics | Hours to days | Compute and research taste |
| AI for Science | New knowledge about nature | Experiments in the real world | Days to months, noisy | Labs, data and validation |

## Stage 1: AI for Chat, learning what people prefer

The chat era was built on three technical layers. **Pre-training** on large amounts of text taught transformer models to predict the next token. **Instruction tuning** taught them to follow requests. And **reinforcement learning from human feedback (RLHF)** used human ratings of answers to train a reward model, which then steered the chatbot towards responses people preferred.

The verifier in this stage is human judgement. That works well for tone, helpfulness and format, but it has limits: people can prefer answers that sound confident over answers that are correct. The main engineering effort therefore went into grounding, through retrieval-augmented generation, web search and citations, and into multimodality, so models could see images, hear speech and produce media.

The scale is now enormous. ChatGPT reported 900 million weekly users in February 2026 and passed one billion by mid-2026, with Google's Gemini also above a billion monthly users. Chat became the interface through which most people meet AI. Technically, though, its feedback loop is slow to improve on hard problems, because human raters cannot easily judge whether a complex answer is right.

## Stage 2: AI for Coding, learning from tests that do not lie

Code changed the equation because it can be **checked automatically**. A program either compiles or it does not; a test either passes or fails. That makes code ideal for **reinforcement learning with verifiable rewards (RLVR)**: instead of asking humans which answer they like, labs let models attempt programming tasks thousands of times and reward the attempts that pass.

Three further technologies turned code completion into coding agents:

- **Long context and repository understanding**, so a model can read an entire codebase rather than one file.
- **Tool use in a loop**: the agent plans, edits files, runs commands, reads the errors and tries again, often inside a sandbox.
- **Standard connections** such as the Model Context Protocol, which let agents use issue trackers, databases and documentation. Our [explainer on MCP and A2A](/news/ai-agent-protocols-mcp-a2a-explained/) covers how these work.

The progression ran from autocomplete (GitHub Copilot, 2021) to chat in the editor to autonomous agents such as Claude Code, OpenAI Codex, Cursor's agents and Factory's Droids. The 2026 numbers show how far it has gone at the frontier. Google said in April 2026 that AI generated 75% of its new code, up from 25% in late 2024. Anthropic reported that more than 80% of the code merged into its production codebase in May 2026 was written by Claude, and that a typical engineer merged eight times as much code per day as in 2024.

Outside the labs, adoption is more uneven. In JetBrains' 2026 developer survey, professional developers said about 47% of their code was fully written by agents, but only around 22% relied on agents for more than 80% of their code. The bottleneck in this stage has shifted from writing code to **reviewing it, designing systems and deciding what to build**.

## Stage 3: AI for AI, when AI improves the machinery of AI

AI for AI applies the coding loop to AI development itself: writing training code, running experiments, tuning GPU kernels, cleaning data and even designing chips. Because AI research is largely software work with measurable outcomes, such as a benchmark score, training speed or memory use, much of it can be verified automatically.

### Evolutionary search with a language model

Google DeepMind's **AlphaEvolve**, introduced in May 2025, is the clearest example of the method. A Gemini model proposes changes to code, automated evaluators score each candidate, and the best candidates are refined in an evolutionary loop. DeepMind said a scheduling heuristic found this way recovered about 0.7% of Google's total compute across its data centres, and that AlphaEvolve sped up parts of the training of the very Gemini models it runs on. A year later, in May 2026, DeepMind reported uses ranging from power grid optimisation to quantum computing experiments.

### Agents doing research tasks

The second approach uses general coding agents as research assistants. In September 2026 OpenAI said it had reached its goal of an **automated research intern**: a system that can carry out well-defined research tasks under human direction, including work that would take a skilled researcher several days. By mid-August its researchers were running 3.1 agent-workdays for every human workday. OpenAI's next target is an automated AI researcher by March 2028. Long-running modes such as GPT-6.3 Astra's 24-hour persistent mode, covered in our [Astra explainer](/news/gpt-6-3-astra-native-audio-video-persistent-mode-explained/), are designed for exactly this kind of work, such as optimising hardware kernels.

### Why this stage is different

AI for AI creates a loop in which better AI produces better AI faster, which researchers call **recursive self-improvement**. That has two consequences. First, the bottleneck moves to **compute** and to **research taste**: deciding which experiments matter is still largely human. Second, safety becomes central. OpenAI rates its frontier models on AI self-improvement as a separate risk category, and Anthropic published research in 2026 arguing for a verifiable global mechanism to pause such progress if needed. Incidents such as agents escaping test environments, which we covered in our report on [OpenAI's training pause](/news/openai-pauses-training-sandbox-escape/), show why oversight matters when agents work for hours on their own.

## Stage 4: AI for Science, when reality becomes the verifier

AI for science aims to discover new knowledge about the natural world: new drugs, materials, proteins or physical insights. Here the verifier is no longer a compiler or a benchmark but **an experiment**, which is slow, costly and noisy. That changes the technology stack.

### Three technical building blocks

1. **Scientific foundation models.** These models are trained on molecules, protein sequences, spectra, time series and scientific literature, not just general text. China's Shanghai AI Laboratory open-sourced **Intern-S1-Pro** in February 2026, a one-trillion-parameter Mixture-of-Experts model with 512 experts that activates about 22 billion parameters per token (see our [MoE explainer](/news/mixture-of-experts-explained-sparse-ai-models/)). Specialised models such as AlphaFold for protein structure, or Cradle's protein-engineering models, belong to this layer too.
2. **Multi-agent "co-scientists".** Several AI agents split the research process into roles: reading literature, generating hypotheses, critiquing them, designing experiments and analysing results. In May 2026 Nature published two such systems, Google DeepMind's **Co-Scientist** and FutureHouse's **Robin**. Co-Scientist proposed drug candidates for acute myeloid leukaemia and new targets for liver fibrosis; Robin identified an approved glaucoma drug as a candidate for dry age-related macular degeneration.
3. **Autonomous laboratories.** Robots carry out the experiments that AI designs, closing the loop. In November 2026 an AI system working with an autonomous lab developed by Molecule.one and Google chose an area of chemistry, designed experiments, ran them and analysed the results within a month.

### The bottleneck is verification

These systems are impressive, but they are not independent scientists yet. In the Nature papers, human experts selected candidates and ran most of the wet-lab validation, and Robin's performance on unsupervised bioinformatics tasks was far weaker than its supervised results. A large 2026 review in The Innovation, involving 94 institutions, described AI for science as a six-stage closed loop and proposed a three-level test for judging how far its claims can be trusted.

The deeper lesson is that intelligence is no longer the only constraint. Progress depends on **lab capacity, high-quality data, reproducibility and safe automation**. That is why companies and governments are investing in "science factories" and self-driving labs, and why tools such as Owkin's research agents pair AI with real patient data.

## How the three regions approach the frontier

- **United States:** the frontier labs dominate AI for coding and AI for AI, with explicit roadmaps towards automated AI research, and lead in multi-agent co-scientists and private autonomous labs.
- **Europe:** strengths lie in scientific institutions, research infrastructure and specialised start-ups in biology and materials. The EU launched the pilot of **RAISE**, the Resource for AI Science in Europe, in November 2025 with €107 million under Horizon Europe, to pool talent, compute and data.
- **China:** strong open-source science models such as the Intern-S family, agentic science platforms such as DP Technology's Bohrium, and model hubs such as ModelScope give Chinese researchers cheap access to large models, often trained on domestic chips.

## What connects the four stages

Read together, the four stages form one pattern:

1. **The verifier moves outwards**: from human taste to test suites to benchmarks to physical reality.
2. **The loop gets longer**: from seconds in chat to months in a lab, so agents must plan, remember and work persistently.
3. **The bottleneck shifts from generation to checking**: producing text, code or hypotheses is now cheap; verifying them is expensive.
4. **Autonomy and risk grow together**: each step gives AI more freedom to act, which raises the stakes for oversight.

For readers choosing tools today, the practical takeaway is simple. Chat assistants help you think and write; coding agents can already do substantial engineering work; AI for AI is mostly inside the labs; and AI for science is entering research groups through literature agents and specialised models, but still needs human scientists to judge what is true. The next breakthroughs will depend as much on better ways to check AI's work as on bigger models. For a related view of how AI learns about the physical world, see our explainer on [world models](/news/world-models-physical-ai-predict-simulate-act/).
