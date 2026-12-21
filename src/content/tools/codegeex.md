---
name: "CodeGeeX"
tagline: "Free, open-weight AI coding assistant from Zhipu (Z.ai) and Tsinghua University"
description: "Free AI coding assistant from Zhipu (Z.ai) for VS Code and JetBrains, with completion, chat, code translation and an open-weight CodeGeeX model that can run locally."
website: https://codegeex.cn
company: "Zhipu AI (Z.ai)"
country: China
region: china
category: coding
subcategory: code-assistants
pricing: free
platforms: [windows, mac, web, api]
tags: [CodeGeeX, Zhipu, Z.ai, 智谱, Tsinghua, open source, coding assistant, GLM]
updated: 2026-12-18
added: 2026-12-18T09:19:41+01:00
founded: "2022"
headquarters: "Beijing, China"
startingPrice: "Free"
openSource: true
sponsored: false
bestFor:
  - "Students and individual developers who want a free assistant"
  - "Developers who need code explanation and translation in Chinese"
  - "Teams that want an open-weight coding model they can host"
  - "Users of VS Code and JetBrains IDEs"
features:
  - name: "Code completion"
    description: "Suggests the next lines and whole functions as you type."
  - name: "Chat in the IDE"
    description: "Ask questions about code, errors and libraries in a side panel."
  - name: "Code translation"
    description: "Converts code between languages, for example from Python to Java."
  - name: "Comments and tests"
    description: "Generates comments, documentation and unit tests for selected code."
  - name: "Open-weight model"
    description: "CodeGeeX4-ALL-9B is published on Hugging Face and can be run locally or on private servers."
  - name: "Broad language support"
    description: "Covers the common programming languages and works well with Chinese-language prompts."
useCases:
  - title: "Learning to code"
    description: "Ask for explanations of unfamiliar code in Chinese or English."
  - title: "Porting code"
    description: "Translate a module from one language to another as a starting point."
  - title: "Documentation"
    description: "Add comments and docstrings to an existing code base."
  - title: "Private assistant"
    description: "Run the open model on internal hardware for sensitive code."
plans:
  - name: "Plugin"
    price: "Free"
    notes: ["Completion, chat, translation and comments", "Fair-use limits apply"]
  - name: "Open model"
    price: "Free download"
    notes: ["CodeGeeX4-ALL-9B on Hugging Face", "Check the model licence for commercial use"]
  - name: "Enterprise"
    price: "On request"
    notes: ["Private deployment through Zhipu"]
pricingNote: "The CodeGeeX plugin is free for individuals. Enterprise deployments are sold by Zhipu. Zhipu's flagship coding offer has shifted to its GLM models and coding plans, so CodeGeeX is best seen as a free, lightweight assistant."
pros:
  - "Free to use"
  - "Open-weight model for local or private use"
  - "Good Chinese-language support"
cons:
  - "Less capable than frontier agents such as Claude Code or Cursor"
  - "The open model dates from 2024"
  - "Documentation is mainly in Chinese"
gettingStarted:
  - "Search for CodeGeeX in the VS Code or JetBrains plugin marketplace."
  - "Install the plugin and sign in."
  - "Start typing to get completions, or open the chat panel."
  - "Select code to explain, translate or comment it."
  - "For private use, download CodeGeeX4 from Hugging Face."
audiences:
  - name: "Students"
    description: "Learners who want a free assistant."
  - name: "Independent developers"
    description: "Programmers who prefer not to pay for Copilot."
  - name: "Privacy-conscious teams"
    description: "Companies that want to host a coding model themselves."
faq:
  - q: "Is CodeGeeX free?"
    a: "Yes. The CodeGeeX plugin is free for individual developers, and the CodeGeeX4 model can be downloaded for free."
  - q: "Who makes CodeGeeX?"
    a: "CodeGeeX was developed by Zhipu AI, now branded Z.ai internationally, together with Tsinghua University. It was first released in 2022."
  - q: "Can I run CodeGeeX locally?"
    a: "Yes. CodeGeeX4-ALL-9B is published on Hugging Face, including a GGUF version for local inference tools."
  - q: "How does it compare with GitHub Copilot?"
    a: "CodeGeeX covers the basics for free, but newer paid tools are stronger at multi-step agent tasks."
alternatives: [github-copilot, tabnine, continue, comate]
sources:
  - https://huggingface.co/collections/zai-org/codegeex4
  - https://pdf.dfcfw.com/pdf/H3_AP202604121821140236_1.pdf
  - https://www.datalearner.com/ai-organizations/zhipu-ai
---

CodeGeeX is an AI coding assistant from Zhipu AI, the Beijing company now known internationally as Z.ai, developed together with Tsinghua University. The first CodeGeeX model appeared in 2022, making it one of the earliest Chinese code-generation models, and it has since been offered as a free plugin for VS Code and JetBrains IDEs.

The plugin covers the core jobs of a coding assistant: inline completion, chat about code, translation between programming languages, comment and documentation generation, and unit tests. It handles Chinese-language prompts well, which makes it popular with students and developers in China.

Unusually, the underlying model is open. CodeGeeX4-ALL-9B, released in 2024, is available on Hugging Face, including a quantised version, so teams can run it locally or on private servers. Zhipu lists CodeGeeX alongside its GLM language models, CogView and AutoGLM in its product range.

CodeGeeX is a good free starting point, but its model is older than today's frontier coding agents. Developers who need autonomous multi-file changes should look at Zhipu's newer GLM coding offers, Claude Code, Cursor or Trae.
