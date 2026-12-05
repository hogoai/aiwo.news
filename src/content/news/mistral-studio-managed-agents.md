---
title: "Mistral turns Studio into a platform for managed AI agents"
description: "The Paris AI company added managed agents, an Agents SDK, a workflow builder, hosted apps and evaluations to Mistral Studio, built around its open-weight Mistral Large 4 model."
date: 2026-11-05
category: products
region: europe
tags: [Mistral AI, France, AI agents, enterprise AI, sovereign AI]
sources:
  - https://magica.com/news/mistral-studio-managed-agents-apps-enterprise-control
  - https://fourweekmba.com/ai-mistral-adds-managed-agents-and-apps-to-its-studio-platform/
  - https://ai-tldr.dev/releases/mistral-studio-managed-agents-apps/
  - https://www.datastudios.org/post/mistral-studio-managed-agents-workflows-apps-public-preview
  - https://braindetox.kr/en/posts/mistral_large_4_open_weights_release.html
  - https://byteiota.com/?p=26871
  - https://the-decoder.com/paris-based-mistral-releases-le-chonk-a-strong-coding-model-that-still-trails-china-overall/
tools: [le-chat]
logoDomain: mistral.ai
keyPoints:
  - "Mistral expanded Studio on 5 November with managed agents, an Agents SDK, a workflow builder, apps, search indexes and evaluations."
  - "Most features are in public preview; workflows are generally available on Mistral Cloud."
  - "Private-cloud and on-premises deployments were promised for the end of November."
  - "The platform is built around Mistral Large 4, whose open weights Mistral released on 29 October."
facts:
  - label: "Company"
    value: "Mistral AI, Paris"
  - label: "Announced"
    value: "5 November 2026"
  - label: "Status"
    value: "Mostly public preview"
  - label: "SDK"
    value: "mistralai-agents (Python)"
  - label: "Deployment"
    value: "Mistral Cloud; VPC and on-premises planned"
  - label: "Flagship model"
    value: "Mistral Large 4 ('Le Chonk')"
sponsored: false
---

Mistral AI expanded **Mistral Studio**, its platform for building and running enterprise AI systems, on 5 November 2026. The update adds managed agents, an Agents SDK, a visual workflow builder, hosted apps and tools for monitoring and evaluating agents. Mistral's tagline for the release: its new flagship model brings the brains, and Studio puts it to work.

The release positions Europe's best-known AI lab against US offerings such as Claude Managed Agents and AWS Bedrock AgentCore. Mistral's selling point is control: companies will be able to run the whole stack in their own cloud or data centre.

## What was announced

- **Managed agents (public preview):** multi-step agents with reusable skills, code sandboxes, subagents, hooks for custom logic and MCP connectors, whose runtime Studio manages.
- **Agents SDK (public preview):** a Python package, `mistralai-agents`. Developers define an agent once and run it in their own process, self-hosted with `agents serve`, or on Mistral's infrastructure with `agents deploy`.
- **Workflows:** a workflow builder that turns plain-language descriptions into automations; workflows are generally available on Mistral Cloud.
- **Apps:** hosted apps built on agents and workflows.
- **Enterprise context and evaluation:** connectors, managed search indexes, tracing, evaluation tools and managed datasets.
- **Deployment:** available on Mistral Cloud first, with private-cloud and on-premises deployments due at the end of November.

## How it works

Managed agents are built to run for hours or days. Mistral's documentation describes a runtime that keeps completed steps, so a task can resume after a crash, and lets an approval wait even after the calling application has closed. Developers decide which tools an agent may use and which actions require a human to approve.

Mistral's release notes list twelve new entries for the day: ten in public preview, one in private preview and one generally available. The company warns that preview APIs may change and require code updates. Older Agents API guides have moved to a deprecated section, and new agents should be built on the SDK.

One detail drew attention from developers: tool calls run by default unless a policy restricts them. Commentators advised teams to set approval policies before connecting agents to production systems.

## The model behind it

Studio is built around **Mistral Large 4**, nicknamed "Le Chonk". Mistral released its weights on 29 October, three weeks after a public preview. The model has about one trillion parameters, with roughly 49 billion active per token (52 billion including embeddings), takes text and images as input and is published under a modified MIT licence. Large hosting providers need a separate commercial licence.

Mistral says Large 4 is the best open-weight model for coding and cyber defence, although independent rankings still place several Chinese open models ahead overall.

## Why it matters

For European companies, the combination of an open-weight frontier model and an agent platform that can run on their own servers is a strong argument in discussions about digital sovereignty. Banks, insurers, public administrations and manufacturers that cannot send data to US clouds now have a European option that covers the whole agent lifecycle, from building to monitoring.

The release also shows how the market is shifting. Leading labs no longer compete only on models; they compete on the platforms that let companies turn those models into reliable agents.

## What to watch

- **On-premises rollout:** whether private-cloud and on-premises versions arrive at the end of November as promised.
- **General availability:** when managed agents leave public preview.
- **Customers:** which European enterprises move production workloads onto Studio.
