---
name: "Browserbase"
tagline: "Cloud browsers for AI agents, plus the open-source Stagehand framework"
description: "San Francisco company that runs headless browsers in the cloud for AI agents and maintains Stagehand, an open-source SDK for browser automation."
website: https://www.browserbase.com
company: "Browserbase, Inc."
country: "United States"
region: us
category: agents
subcategory: agent-platforms
pricing: freemium
platforms: [web, api]
tags: ["Browserbase", "Stagehand", "headless browser", "browser agents", "web automation", "MCP", "San Francisco"]
updated: 2026-12-22
added: 2026-12-22T12:00:00+01:00
founded: "2024"
headquarters: "San Francisco, United States"
startingPrice: "Free (1 browser hour); Developer $20 a month"
openSource: false
sponsored: false
bestFor:
  - "Developers building browser agents"
  - "Teams scraping or automating websites at scale"
  - "AI products that need to log in and act on the web"
  - "Companies that do not want to run their own browser fleet"
features:
  - name: "Cloud browsers"
    description: "Serverless headless browsers that agents control through Playwright, Puppeteer, Selenium or Stagehand."
  - name: "Stagehand"
    description: "An MIT-licensed SDK that mixes scripted automation with natural-language actions and extraction."
  - name: "Agent identity"
    description: "Tools that help agents authenticate and be recognised by websites rather than relying on stealth."
  - name: "Search and Fetch APIs"
    description: "Web search and page fetching from the same API key."
  - name: "Functions and runtime"
    description: "Deploy browser agents on Browserbase's infrastructure."
  - name: "Model gateway"
    description: "Access major LLMs through Stagehand with unified billing."
useCases:
  - title: "Browser agents"
    description: "Let AI fill forms, compare offers or book appointments."
  - title: "Data collection"
    description: "Extract structured data from websites."
  - title: "Back-office tasks"
    description: "Download invoices and documents from portals."
  - title: "Testing"
    description: "Run automated web tests in the cloud."
plans:
  - name: "Free"
    price: "$0"
    notes: ["3 concurrent browsers", "1 browser hour"]
  - name: "Developer"
    price: "$20/month"
    notes: ["25 concurrent browsers", "100 browser hours, then $0.12/hour"]
  - name: "Startup"
    price: "$99/month"
    notes: ["100 concurrent browsers", "500 browser hours, then $0.10/hour"]
  - name: "Scale"
    price: "Custom"
    notes: ["250+ concurrent browsers", "Enterprise features"]
pricingNote: "Plans are billed by browser hours and concurrency; the Scale plan adds compliance features such as SSO and HIPAA agreements."
pros:
  - "No browser infrastructure to maintain"
  - "Popular open-source Stagehand SDK"
  - "Works with common automation frameworks"
  - "Clear self-serve pricing"
cons:
  - "Costs grow with heavy usage"
  - "Websites may block or restrict automated access"
  - "Agents still need careful testing on real sites"
gettingStarted:
  - "Sign up and get an API key."
  - "Install Stagehand or connect Playwright."
  - "Start a session and open a page."
  - "Describe actions in natural language or code."
  - "Watch the session replay to debug."
audiences:
  - name: "AI engineers"
    description: "Developers building agents."
  - name: "Data teams"
    description: "Teams collecting web data."
  - name: "Product companies"
    description: "Apps that act on the web for users."
faq:
  - q: "What is Browserbase?"
    a: "A cloud platform that runs headless browsers for AI agents and automation."
  - q: "Is Stagehand open source?"
    a: "Yes, Stagehand is MIT-licensed and maintained by Browserbase."
  - q: "Is there a free plan?"
    a: "Yes, with three concurrent browsers and one browser hour."
  - q: "How big is Browserbase?"
    a: "It has raised $67.5 million and reported more than 35 million browser sessions a month across 10,000 customers in late 2026."
alternatives: [browser-use, apify, exa]
sources:
  - https://www.browserbase.com/pricing
  - https://www.taskade.com/blog/history-of-browserbase
  - https://sacra.com/research/browserbase
  - https://docs.browserbase.com/
---

Browserbase runs web browsers in the cloud for AI agents. It was founded in San Francisco in January 2024 by Paul Klein IV, who had struggled with headless browser infrastructure in earlier jobs, and has raised $67.5 million.

The core product is serverless headless browsers that developers control with Playwright, Puppeteer, Selenium or the company's own **Stagehand** SDK. Stagehand, which is MIT-licensed, combines precise scripted steps with natural-language commands such as "click the login button" and structured data extraction. Around the browsers Browserbase has added web Search and Fetch APIs, an agent-identity layer, a runtime for deploying agents and a model gateway, all behind one API key.

In late 2026 Browserbase reported more than 35 million browser sessions a month across about 10,000 customers, including Ramp, Microsoft and Lovable. Pricing starts with a free plan, then $20 a month for Developer and $99 for Startup, with extra browser hours billed on top and a custom Scale plan for enterprises.

Browserbase suits developers who want their agents to use the real web without running a browser fleet. Teams should respect site terms and expect to test automations carefully, since websites change and may limit automated access.
