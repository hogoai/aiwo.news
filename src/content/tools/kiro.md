---
name: "Kiro"
tagline: "AWS's spec-driven AI IDE and CLI, the successor to Amazon Q Developer"
description: "Agentic coding IDE and CLI from AWS that turns prompts into specs, designs and tasks before writing code. Credit-based plans from free to $200 a month."
website: https://kiro.dev
company: "Amazon Web Services"
country: United States
region: us
category: coding
subcategory: ai-editors
pricing: freemium
platforms: [mac, windows, web]
tags: [Kiro, AWS, Amazon, AI IDE, spec-driven development, Amazon Q Developer]
updated: 2026-12-06
added: 2026-12-06T16:22:37+01:00
founded: "2025"
headquarters: "Seattle, Washington, USA"
startingPrice: "Free; Pro $20/month"
openSource: false
sponsored: false
bestFor:
  - "Teams that want planning and documentation before AI writes code"
  - "Companies already on AWS that want billing and SSO through AWS"
  - "Developers moving off Amazon Q Developer"
  - "Long agent sessions with hooks and subagents"
features:
  - name: "Spec-driven development"
    description: "Kiro drafts requirements, a technical design and a task list from your prompt, then implements the tasks step by step."
  - name: "Agent hooks"
    description: "Automations that run on events such as saving a file, for example updating tests or docs."
  - name: "Steering files"
    description: "Project rules and context that carry across the IDE, CLI and web agent."
  - name: "Custom subagents and powers"
    description: "Extend the agent with specialised helpers and packaged integrations."
  - name: "Code OSS base"
    description: "Built on the same open-source foundation as VS Code; import settings, themes and Open VSX plugins."
  - name: "Kiro CLI and web"
    description: "The same agent in the terminal and a browser-based version, plus a mobile preview."
useCases:
  - title: "New features"
    description: "Turn a feature request into a reviewed spec and a series of implemented, tested tasks."
  - title: "Legacy code"
    description: "Generate design docs for an old service before refactoring it."
  - title: "AWS projects"
    description: "Build and deploy applications with Bedrock models and AWS tooling."
  - title: "Team standards"
    description: "Enforce coding rules across a team with shared steering files and hooks."
plans:
  - name: "Free"
    price: "$0"
    notes: ["50 credits/month", "Not available in Enterprise or GovCloud"]
  - name: "Pro"
    price: "$20/month"
    notes: ["1,000 credits", "Add-on credits at $0.04"]
  - name: "Pro+"
    price: "$40/month"
    notes: ["2,000 credits"]
  - name: "Pro Max"
    price: "$100/month"
    notes: ["5,000 credits", "Added June 2026"]
  - name: "Power"
    price: "$200/month"
    notes: ["10,000 credits"]
  - name: "Teams / Enterprise"
    price: "$20/seat/month"
    notes: ["500 credits per seat in a shared pool", "Billed through AWS, SSO via IAM Identity Center"]
pricingNote: "US dollars before tax. Included credits work out at $0.02 each; extra credits cost $0.04. Since 1 November 2026 a first upgrade includes the rest of the month on Pro free and 500 trial credits. GovCloud prices are about 20% higher."
pros:
  - "Structured spec workflow reduces 'almost right' code"
  - "Clear credit pricing with a wide range of tiers"
  - "Enterprise billing, SSO and admin through AWS"
  - "Works with existing VS Code settings and extensions"
cons:
  - "Credits run out quickly on long agent sessions"
  - "Spec workflow can feel slow for small fixes"
  - "Free and individual plans may use content for training unless you opt out"
  - "Pricing changed several times since launch"
gettingStarted:
  - "Download Kiro for macOS or Windows from kiro.dev."
  - "Sign in with GitHub, Google or an AWS Builder ID and import your VS Code settings."
  - "Open a project and choose Spec mode for a feature, or Vibe mode for quick changes."
  - "Review and edit the generated requirements and design before running tasks."
  - "Add steering files and hooks once you have a workflow you like."
audiences:
  - name: "Professional developers"
    description: "Engineers who want AI help but also want reviewable plans."
  - name: "AWS customers"
    description: "Organisations that want AI coding tools on their AWS bill."
  - name: "Team leads"
    description: "Standardising how AI agents work across a codebase."
faq:
  - q: "Is Kiro free?"
    a: "Yes, Kiro Free includes 50 credits a month. Paid plans start at $20 a month for 1,000 credits."
  - q: "Does Kiro replace Amazon Q Developer?"
    a: "Yes. AWS named Kiro the successor; new Q Developer sign-ups stopped in May 2026 and Q Developer IDE plugins reach end of support on 30 April 2027."
  - q: "Is Kiro based on VS Code?"
    a: "Kiro is built on Code OSS, the open-source base of VS Code, so you can import settings, themes and Open VSX extensions."
  - q: "What is spec-driven development?"
    a: "Kiro first writes requirements, a design and a task list from your prompt; you review them, and then the agent implements the tasks."
alternatives: [cursor, claude-code, github-copilot, devin]
sources:
  - https://kiro.dev/faq/
  - https://kiro.dev/docs/billing/
  - https://kiro.dev/blog/kiro-pro-max/
  - https://kiro.dev/changelog/general/
  - https://builder.aws.com/content/3GfizSatLbdg1h9vUQMi7m0quti/why-aws-kiro-might-quietly-kill-your-teams-cursor-subscription
---

Kiro is an agentic coding environment from Amazon Web Services. It launched in preview in July 2025, reached general availability with its CLI later that year, and now spans a desktop IDE, a command-line tool, a web agent and a mobile preview. AWS has named it the successor to Amazon Q Developer.

What sets Kiro apart is **spec-driven development**. Instead of jumping straight into code, Kiro turns a prompt into written requirements, a technical design and a list of tasks. Developers review and edit the plan, and the agent then works through the tasks. **Hooks** run automations when files change, and **steering files** keep project rules consistent across the IDE, CLI and web.

Pricing is based on credits. In June 2026 AWS added a $100 Pro Max tier between Pro+ and Power, and in November it introduced a free first month on Pro for new upgraders. Team plans are billed on the AWS invoice with single sign-on.

Kiro suits teams that value structure and AWS integration. Developers who mostly want fast inline edits may find Cursor or GitHub Copilot quicker, and heavy users should watch their credit consumption.
