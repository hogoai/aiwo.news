---
title: "The week in AI: GPT-6 Cyber, an EU court opinion on Gemini, and Tencent's Hy4"
description: "Issue #1 of AIWO Global AI Weekly: OpenAI ships a 'Critical'-rated cyber model, an EU court adviser says chatbots can breach publishers' rights, and Tencent launches Hy4."
date: 2026-11-06T20:00:00+01:00
kind: weekly
category: industry
region: global
issue: 1
weekStart: 2026-11-02
weekEnd: 2026-11-06
tags: [AI Weekly, OpenAI, Copyright, EU, Mistral, Tencent, Moonshot, Anthropic, Google]
sources:
  - https://openai.com/index/introducing-gpt-6-cyber/
  - https://www.esecurityplanet.com/news/news-openai-gpt-6-cyber-security-benchmarks/
  - https://fourweekmba.com/ai-eu-adviser-gemini-may-breach-press-rights-first-genai-case/
  - https://courthousenews.com/eu-legal-adviser-finds-limited-uses-of-google-ai-could-run-afoul-of-publishers-rights/
  - https://magica.com/news/mistral-studio-managed-agents-apps-enterprise-control
  - https://purplemirror.substack.com/p/eu-asia-pacific-ai-governance-and
  - https://quantidal.substack.com/p/ai-governance-and-risk-brief-november
  - https://www.rttnews.com/3712632/anthropic-sets-ipo-price-range-at-70-78-per-share-launches-roadshow.aspx
  - https://tuya.ai/news/ai-industry-news-roundup-november-2026
  - https://technode.com/2026/11/04/tencent-launches-hy4-with-vision-and-computer-use-capabilities/
  - https://af.net/realtime/tencent-launches-770b-hy4-model-with-vision-and-computer-use-capabilities/
  - https://www.respan.ai/articles/chinese-ai-models
  - https://techjacksolutions.com/?p=109653
tools: [chatgpt, gemini, le-chat, hunyuan, kimi]
keyPoints:
  - "Security: OpenAI released GPT-6 Cyber, a security model rated 'Critical' for finding and exploiting software flaws."
  - "Copyright: an adviser to the EU's top court said chatbots that reuse news articles in real time can breach publishers' rights."
  - "Europe: Mistral turned its Studio platform into a home for managed AI agents, built around Mistral Large 4."
  - "Money: Anthropic's IPO filing showed about $17 billion in revenue for the third quarter alone."
  - "China: Tencent launched Hy4 with computer use, and Moonshot published the weights of Kimi K3.1 Pro."
facts:
  - label: "Week covered"
    value: "Mon 2 Nov – Fri 6 Nov 2026"
  - label: "GPT-6 Cyber on ExploitGym"
    value: "48.5% (GPT-5.6 Cyber: 32.1%)"
  - label: "EU case"
    value: "C-250/25, Like Company v Google Ireland"
  - label: "Anthropic Q3 2026 revenue"
    value: "About $17bn"
  - label: "Tencent Hy4 API price"
    value: "$0.834 / $2.501 per million tokens"
  - label: "Gemini Omni 1.2 Flash video price"
    value: "$0.07 per second at 720p (−30%)"
picks:
  - title: "OpenAI launches GPT-6 Cyber for authorised security work"
    href: /news/openai-gpt-6-cyber-security-model/
    region: us
    summary: "A GPT-6 Astra variant for vulnerability research, rated 'Critical' and limited to approved customers."
  - title: "EU court adviser: chatbots can infringe publishers' rights"
    href: /news/eu-court-adviser-gemini-press-publishers-rights/
    region: europe
    summary: "Advocate General Szpunar's non-binding opinion in the first generative AI case at the Court of Justice."
  - title: "Mistral expands Studio with managed agents"
    href: /news/mistral-studio-managed-agents/
    region: europe
    summary: "Agents, workflows and apps on one platform, with on-premises deployment promised by the end of November."
  - title: "Tencent launches Hy4 with vision and computer use"
    href: /news/tencent-hy4-vision-computer-use/
    region: china
    summary: "Tencent's flagship model can now read images and operate software, inside WorkBuddy and CodeBuddy."
  - title: "Moonshot publishes Kimi K3.1 Pro weights"
    href: /news/moonshot-kimi-k3-1-pro-open-weights/
    region: china
    summary: "The downloadable Kimi flagship ships under a licence with an extra deal for large AI service providers."
sponsored: false
---

Welcome to the first issue of **AIWO Global AI Weekly**. Every Friday we pick the stories that mattered most in AI and put Europe, the United States and China side by side. This week, two questions dominated: how dangerous AI's security skills have become, and who gets paid when chatbots reuse other people's work.

## The big picture

On 5 November OpenAI released GPT-6 Cyber, a version of GPT-6 Astra trained to find and validate exploitable vulnerabilities. OpenAI rates it "Critical" for cybersecurity under its Preparedness Framework, up from "High" for its predecessor. On OpenAI's ExploitGym test it scored 48.5%, against 32.1% for GPT-5.6 Cyber, and it stayed within the scope researchers set far more reliably. Access is limited to approved customers of OpenAI's Daybreak programme. The same model powered OpenAI's report a day earlier of 948 privilege-escalation exploits in Linux. [OpenAI](https://openai.com/index/introducing-gpt-6-cyber/) · [eSecurity Planet](https://www.esecurityplanet.com/news/news-openai-gpt-6-cyber-security-benchmarks/). · [Our report](/news/openai-gpt-6-cyber-security-model/)

In Luxembourg, the question was copyright. On 3 November Advocate General Maciej Szpunar told the EU Court of Justice that a chatbot which retrieves a press article in real time and reuses it to answer users may, in certain circumstances, infringe publishers' rights. The case pits Hungarian publisher Like Company against Google over Gemini, and the court calls it the first generative AI case to reach it. Facts stay free to use; the opinion is about reusing an article's form of expression so closely that readers do not need the original. It is not binding; the court will rule later. [FourWeekMBA](https://fourweekmba.com/ai-eu-adviser-gemini-may-breach-press-rights-first-genai-case/) · [Courthouse News](https://courthousenews.com/eu-legal-adviser-finds-limited-uses-of-google-ai-could-run-afoul-of-publishers-rights/). · [Our report](/news/eu-court-adviser-gemini-press-publishers-rights/)

## Europe

- **Mistral builds a home for agents.** On 5 November Mistral expanded its Studio platform with managed agents, an Agents SDK, apps and evaluation tools, mostly in public preview, plus generally available workflows. Private-cloud and on-premises versions are due at the end of November. The release is built around Mistral Large 4, whose weights Mistral published in late October. [Magica](https://magica.com/news/mistral-studio-managed-agents-apps-enterprise-control). · [Our report](/news/mistral-studio-managed-agents/)
- **Germany sets AI goals.** According to a governance brief by Quantidal, the German government published a task force report on 2 November that aims for an "AI-enabled Germany" by 2030, with measurable objectives and 18 cross-government measures. [Quantidal](https://quantidal.substack.com/p/ai-governance-and-risk-brief-november).
- **Bavaria looks at AI agents.** Bavaria's data protection authority, BayLDA, named AI agents a supervisory priority for 2027 on 3 November and published its first guidance on how GDPR applies to them. [Purple Mirror](https://purplemirror.substack.com/p/eu-asia-pacific-ai-governance-and).

## United States

- **Anthropic's numbers.** Anthropic's updated IPO filing, published in the first week of November, showed revenue of about $17 billion for the three months to 30 September 2026, up from $197 million in the last quarter of 2024. [RTTNews](https://www.rttnews.com/3712632/anthropic-sets-ipo-price-range-at-70-78-per-share-launches-roadshow.aspx).
- **Longer, cheaper AI video.** Google made Gemini Omni 1.2 Flash generally available on 5 November, extending native video clips from 10 to 15 seconds and cutting the 720p price by 30% to $0.07 per second. [Tuya roundup](https://tuya.ai/news/ai-industry-news-roundup-november-2026).
- **AI meets personal finance.** Anthropic began a beta of Personal Finance in Claude for US subscribers on 5 November, with read-only access to bank and card accounts. [Tuya roundup](https://tuya.ai/news/ai-industry-news-roundup-november-2026).

## China

- **Tencent's Hy4.** Tencent launched Hy4 on 4 November, adding visual understanding and computer use to its flagship model for the first time and putting it into WorkBuddy and CodeBuddy. API prices stay at $0.834 / $2.501 per million input / output tokens, with a 50% TokenHub discount until the end of the year. Tencent said open weights and a cheaper Flash version would follow. [TechNode](https://technode.com/2026/11/04/tencent-launches-hy4-with-vision-and-computer-use-capabilities/) · [AF.NET](https://af.net/realtime/tencent-launches-770b-hy4-model-with-vision-and-computer-use-capabilities/) · [Tool profile](/tools/hunyuan/). · [Our report](/news/tencent-hy4-vision-computer-use/)
- **Kimi K3.1 Pro goes open.** Moonshot AI published the weights of Kimi K3.1 Pro on 4 November. Its licence grants MIT-style rights but requires a separate agreement for AI service businesses with more than $20 million in annual revenue. [Respan](https://www.respan.ai/articles/chinese-ai-models). · [Our report](/news/moonshot-kimi-k3-1-pro-open-weights/)
- **Baidu's two-step release.** Baidu published the weights of ERNIE 5.5 Flash Base, an end-of-pre-training checkpoint, on 5 November and promised a post-trained version soon. [TechJack Solutions](https://techjacksolutions.com/?p=109653).

## What to watch next week

- **GPT-6 Cyber:** whether OpenAI widens access beyond its approved security customers.
- **Anthropic's IPO:** when the roadshow starts and at what price range.
- **Baidu World:** whether the post-trained ERNIE 5.5 Flash arrives with open weights.
- **EU copyright:** how publishers and AI companies react to the Gemini opinion.

That's the week. If you find this useful, follow us via [RSS](/rss.xml) and browse our [AI tools directory](/tools/). See you next Friday.
