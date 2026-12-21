---
name: "n8n"
tagline: "Open, self-hostable workflow automation and AI agents"
description: "German workflow automation platform for connecting apps and building AI agents, open source and self-hostable."
website: https://n8n.io
company: "n8n"
country: Germany
region: europe
category: agents
subcategory: workflow-automation
pricing: freemium
platforms: [web]
tags: [n8n, automation, AI agents, Germany]
updated: 2026-12-04
added: 2026-12-03T19:34:44+01:00
founded: "2019"
headquarters: "Berlin, Germany"
startingPrice: "Free self-hosted; Cloud from €20/month (yearly)"
openSource: true
sponsored: false
bestFor:
  - "Automating business processes across many apps"
  - "Building AI agents connected to company tools"
  - "Teams that want to self-host for data control"
  - "Technical users who outgrow Zapier or Make"
features:
  - name: "Visual workflow editor"
    description: "Drag and connect nodes to build automations, with the option to drop into JavaScript or Python."
  - name: "Hundreds of integrations"
    description: "Ready-made nodes for common business apps, databases and APIs, plus a generic HTTP node for anything else."
  - name: "AI agent nodes"
    description: "Build agents that call language models, use tools, keep memory and work with your own data."
  - name: "AI Workflow Builder"
    description: "Describe an automation in plain language and let n8n draft the workflow."
  - name: "Self-hosting"
    description: "Run the Community Edition on your own server, for free and with unlimited executions."
  - name: "Execution-based pricing"
    description: "Cloud plans charge per workflow run, not per step, so long workflows cost the same as short ones."
  - name: "Debugging and logs"
    description: "Inspect every run, replay failed executions and set up automatic retries."
useCases:
  - title: "Lead handling"
    description: "Capture form leads, enrich them, score them with AI and push them to the CRM and Slack."
  - title: "Support automation"
    description: "Classify incoming tickets with a language model and draft replies for agents."
  - title: "Reporting"
    description: "Pull data from several tools every morning and send a summary by email or chat."
  - title: "Internal AI agents"
    description: "Give employees an agent that can search documents and act in company systems."
plans:
  - name: "Community Edition"
    price: "Free (self-hosted)"
    notes: ["Unlimited executions and workflows", "You run and maintain the server"]
  - name: "Starter (Cloud)"
    price: "€24/month, €20 billed yearly"
    notes: ["2,500 executions per month", "5 concurrent executions"]
  - name: "Pro (Cloud)"
    price: "€60/month, €50 billed yearly"
    notes: ["10,000 executions per month", "20 concurrent executions", "Admin roles, more history"]
  - name: "Business (self-hosted)"
    price: "€800/month, €667 billed yearly"
    notes: ["40,000 executions", "SSO, environments, version control"]
  - name: "Enterprise"
    price: "Custom"
    notes: ["Cloud or self-hosted", "200+ concurrent executions, dedicated support"]
pricingNote: "Prices in euros before VAT, as shown on n8n's pricing page. All plans include unlimited users and workflows. A free 14-day Cloud trial is available, and a discounted Startup plan exists for small, early-stage companies."
pros:
  - "Free, self-hostable version with unlimited executions"
  - "Pricing per run, not per step, is cheaper for complex flows"
  - "Strong AI agent features alongside classic automation"
  - "European company, attractive for GDPR-conscious teams"
cons:
  - "Steeper learning curve than Zapier"
  - "Self-hosting means handling updates, uptime and security yourself"
  - "No permanent free tier on n8n Cloud"
gettingStarted:
  - "Start a free trial at n8n.io, or self-host the Community Edition with Docker."
  - "Open a template from the workflow library close to what you need."
  - "Connect your apps by adding credentials to each node."
  - "Test the workflow step by step and check the data passed between nodes."
  - "Activate it and monitor runs in the executions list."
audiences:
  - name: "Operations teams"
    description: "Automating repetitive tasks across sales, support and finance."
  - name: "Developers and IT"
    description: "Building integrations and internal agents with code where needed."
  - name: "Agencies"
    description: "Delivering automations to clients, often on self-hosted instances."
  - name: "Privacy-conscious companies"
    description: "Keeping data on their own infrastructure in Europe."
faq:
  - q: "Is n8n free?"
    a: "The self-hosted Community Edition is free with unlimited executions. n8n Cloud starts at €24 per month (€20 billed yearly) for 2,500 executions."
  - q: "Is n8n open source?"
    a: "n8n's source code is publicly available under a fair-code licence: free to self-host and modify for internal use, with restrictions on reselling it as a service."
  - q: "How is n8n different from Zapier?"
    a: "n8n can be self-hosted, charges per workflow run rather than per step, and gives more technical control, including custom code. Zapier is easier for beginners."
  - q: "Can n8n build AI agents?"
    a: "Yes. n8n has dedicated AI agent nodes that connect to language models, tools, memory and vector stores."
alternatives: [microsoft-copilot, claude, lovable, chatgpt]
sources:
  - https://n8n.io/pricing/
  - https://docs.n8n.io/
---

n8n (pronounced "n-eight-n") is a workflow automation platform founded in Berlin in 2019. It lets users connect apps, databases and AI models in a visual editor and automate the processes that run between them, from routing leads to running AI agents that act inside company systems.

What sets n8n apart from tools like Zapier and Make is control. The **Community Edition** can be self-hosted for free with unlimited executions, which is popular with companies that want their data to stay on their own servers. Technical users can add JavaScript or Python inside workflows, call any API and version their automations.

n8n has also become a leading platform for **AI agents**. Dedicated nodes connect language models to tools, memory and company data, and the AI Workflow Builder can draft a workflow from a plain-language description.

Cloud pricing is based on workflow executions rather than individual steps, so a 40-step workflow costs the same as a two-step one. The trade-off is a steeper learning curve than beginner tools, and self-hosting brings its own maintenance work.
