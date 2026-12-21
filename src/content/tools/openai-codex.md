---
name: "OpenAI Codex"
tagline: "OpenAI's coding agent across the desktop app, CLI, IDE and cloud"
description: "OpenAI's coding agent that writes, reviews and fixes code in the cloud, a desktop app, the terminal and IDEs, included with ChatGPT plans."
website: https://openai.com/codex
company: "OpenAI"
country: United States
region: us
category: coding
subcategory: coding-agents
pricing: freemium
platforms: [web, mac, windows, ios, api]
tags: [Codex, OpenAI, ChatGPT, coding agents]
updated: 2026-12-19
added: 2026-12-05T23:40:11+01:00
founded: "2025 (agent)"
headquarters: "San Francisco, USA"
startingPrice: "Included in ChatGPT; Plus $20/month"
sponsored: false
bestFor:
  - "Developers who already pay for ChatGPT"
  - "Delegating tasks to cloud agents that return pull requests"
  - "Code review on GitHub"
  - "Teams that want one vendor for chat and coding"
features:
  - name: "Cloud tasks"
    description: "Runs coding tasks in a sandboxed cloud environment and returns a diff or pull request."
  - name: "Codex CLI and IDE extension"
    description: "A terminal agent and an editor extension for working on code locally."
  - name: "Desktop app"
    description: "A Codex desktop app for managing agents and sessions, with voice input billed from the usage budget."
  - name: "Code review"
    description: "Automatic reviews of pull requests in GitHub."
  - name: "Slack and mobile"
    description: "Start or follow tasks from Slack and the ChatGPT iOS app."
  - name: "GPT-6.3 Astra and persistent mode"
    description: "Runs on GPT-6.3 Astra; persistent mode lets it work on one hard task for up to 24 hours, testing and revising its approach."
  - name: "Shared allowance with ChatGPT"
    description: "From December 2026, ChatGPT and Codex draw from one shared usage allowance on Plus, Pro and Business."
useCases:
  - title: "Bug fixing in parallel"
    description: "Hand several small issues to cloud agents at once."
  - title: "Pull-request review"
    description: "Get an automatic second opinion before merging."
  - title: "Local refactors"
    description: "Use the CLI to restructure code in your repository."
  - title: "Prototyping"
    description: "Generate a first working version of a feature from a description."
plans:
  - name: "Free / Go"
    price: "$0 / $8 per month"
    notes: ["Quick, lightweight coding tasks", "Desktop app access subject to rollout"]
  - name: "Plus"
    price: "$20/month"
    notes: ["Web, CLI, IDE extension, iOS, cloud code review, Slack"]
  - name: "Pro"
    price: "$100, $200 or $500/month"
    notes: ["Much higher usage", "Fastest models on the top tier"]
  - name: "Business / Enterprise"
    price: "From $20/user/month (yearly); custom"
    notes: ["Workspace controls and credits"]
  - name: "API key"
    price: "Pay per token"
    notes: ["Use Codex with API pricing instead of a plan"]
pricingNote: "US prices before tax, checked November 2026. Usage is metered in tokens; extra usage can be bought as credits."
pros:
  - "Included in ChatGPT plans many people already have"
  - "Cloud agents can work on several tasks in parallel"
  - "Good GitHub review integration"
  - "Available in CLI, IDE, desktop and mobile"
cons:
  - "Plan allowances and limits change often"
  - "Shared ChatGPT allowance from December 2026 may reduce coding capacity for heavy chat users"
  - "Cloud tasks need well-defined issues to work well"
gettingStarted:
  - "Sign in with your ChatGPT account at chatgpt.com/codex or in the Codex app."
  - "Connect a GitHub repository."
  - "Start a cloud task with a clear description, or install the CLI to work locally."
  - "Review the resulting diff and open a pull request."
  - "Enable automatic code review for your repositories if you want it."
audiences:
  - name: "ChatGPT subscribers"
    description: "Coding help without another subscription."
  - name: "Engineering teams"
    description: "Parallel agents and automated review."
  - name: "Solo developers"
    description: "Delegate routine fixes and focus on design."
faq:
  - q: "Is Codex included in ChatGPT?"
    a: "Yes. Codex is included in ChatGPT Free, Go, Plus, Pro, Business, Edu and Enterprise, with more usage on higher plans. Plus costs $20 a month and Pro $100, $200 or $500."
  - q: "Is OpenAI Codex the same as the old Codex model?"
    a: "No. Today's Codex is a coding agent launched in 2025; the name was previously used for an older code model."
  - q: "Can I use Codex with an API key?"
    a: "Yes. Sessions signed in with an API key are billed at API token prices instead of drawing on your ChatGPT allowance."
  - q: "What is persistent mode?"
    a: "A Codex setting that gives GPT-6.3 Astra far more time than max reasoning effort, up to 24 hours on one task. It suits problems where progress can be tested."
  - q: "What changes in December 2026?"
    a: "OpenAI is merging ChatGPT and Codex usage into one shared allowance for Plus, Pro and Business subscribers."
alternatives: [claude-code, cursor, github-copilot, devin]
sources:
  - https://learn.chatgpt.com/docs/pricing
  - https://markaicode.com/pricing/openai-codex-pricing/
  - https://www.morphllm.com/codex-pricing
  - https://thenewstack.io/openai-chatgpt-codex-shared-limits/
  - https://openai.com/index/introducing-gpt-6-3-astra/
  - https://developers.openai.com/api/docs/guides/latest-model
---

OpenAI Codex is OpenAI's coding agent. Launched in 2025, it now runs in several places: as cloud tasks that work in a sandbox and return pull requests, as a command-line agent, as an IDE extension, in a desktop app and from Slack and the ChatGPT mobile app.

Codex can implement features, fix bugs, answer questions about a codebase and review pull requests on GitHub. Because cloud tasks run independently, developers can hand off several issues at once and review the results later.

Codex is bundled with ChatGPT plans rather than sold separately. In 2026 OpenAI moved to token-based usage, added a $100 Pro tier and later a $500 tier, and announced that from December ChatGPT and Codex will share a single usage allowance on Plus, Pro and Business.

Since 11 December 2026 Codex runs on **GPT-6.3 Astra**, OpenAI's new flagship. It also gains **persistent mode**: switched on in Codex settings, it lets the model keep working on a single hard problem for up to 24 hours, questioning its assumptions and learning from failed attempts. In OpenAI's tests, persistent runs solved noticeably more open math problems and custom hardware kernels than max reasoning effort. Our [GPT-6.3 Astra explainer](/news/gpt-6-3-astra-native-audio-video-persistent-mode-explained/) covers the details.

The main caveat is predictability. Allowances have changed several times, and heavy users may need Pro. Developers who want a terminal-first agent from another lab can compare it with Claude Code, and those who prefer an AI editor may choose Cursor.
