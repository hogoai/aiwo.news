---
title: "How AI agents plug into the world: MCP, A2A and the new protocol stack explained"
description: "AI agents need standard ways to reach tools, data and each other. This explainer covers how the Model Context Protocol works, what agent-to-agent protocols add, and the security problems that come with both."
date: 2026-12-17T12:00:00+01:00
kind: technology
category: research
region: global
tags: [AI agents, Model Context Protocol, MCP, A2A, interoperability, agent security, open standards]
sources:
  - https://modelcontextprotocol.io/specification
  - https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation
  - https://theregister.com/ai-and-ml/2026/07/29/mcp-gets-an-enterprise-makeover/5280027
  - https://venturebeat.com/orchestration/mcp-just-got-its-biggest-update-ever-heres-what-changes-for-ai-agents
  - https://a2a-protocol.org/latest/specification/
  - https://agents.md/
  - https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/
  - https://owasp.org/www-project-top-10-for-large-language-model-applications/
image: /images/news/ai-agent-protocols-illustration.jpg
imageAlt: "Illustration: a central agent node with plug-shaped connectors linking down to tool icons for a database, files and a calendar, and sideways to two other agent nodes, with a shield-shaped gate on each connection"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "The Model Context Protocol (MCP) is an open standard that lets an AI application connect to tools and data through 'servers', much as USB lets a computer use any peripheral."
  - "MCP is now governed by the Agentic AI Foundation at the Linux Foundation; its July 2026 revision moved it to a stateless design built for large enterprise deployments."
  - "Agent-to-agent protocols such as A2A address a different problem: how independent agents discover each other, delegate tasks and report results."
  - "Standard connections also standardise risks. Prompt injection, over-broad permissions and malicious servers are the main security issues."
facts:
  - label: "MCP released"
    value: "November 2024, by Anthropic"
  - label: "MCP governance"
    value: "Agentic AI Foundation (Linux Foundation), since Dec 2025"
  - label: "Latest major MCP spec"
    value: "2026-07-28 (stateless, enterprise lifecycle)"
  - label: "MCP building blocks"
    value: "Tools, resources, prompts"
  - label: "A2A focus"
    value: "Agent discovery and task delegation"
  - label: "Article type"
    value: "Technical explainer"
sponsored: false
---

A language model on its own can only produce text. To book a meeting, query a database or fix a bug, an AI agent needs to reach other software. For the first two years of the chatbot boom, every AI product built those connections itself, one integration at a time. In 2025 and 2026 that changed. A small set of open protocols emerged, and they are becoming the plumbing of the agent economy.

This explainer covers the two most important layers: the **Model Context Protocol (MCP)**, which connects agents to tools and data, and **agent-to-agent protocols** such as **A2A**, which connect agents to each other. It also explains why both raise new security questions. For the agent side of the architecture, see our analysis of [proactive AI agents](/news/the-architecture-of-proactive-ai-agents/).

## 1. The integration problem

Imagine five AI applications, such as a chat assistant, a coding tool and an office agent, that each want to use twenty business systems, such as a CRM, a file store and a ticketing tool. Without a standard, that requires up to 100 custom integrations, each with its own authentication, data format and maintenance.

A shared protocol turns this "M × N" problem into "M + N": each application implements the protocol once, and each system exposes itself once. It is the same logic that made USB, HTTP and the Language Server Protocol for code editors so successful.

## 2. MCP: a common plug for tools and data

Anthropic open-sourced MCP in November 2024. Within a year it had been adopted by most major AI products. When the Linux Foundation took over its governance in December 2025, it counted more than 10,000 published MCP servers, with support in Claude, Cursor, Microsoft Copilot, Gemini and VS Code, among others.

### Hosts, clients and servers

MCP uses a client-server design:

- The **host** is the AI application the user works in, such as a chat app, an IDE or an agent platform.
- Inside the host, an **MCP client** manages a connection to each server.
- An **MCP server** is a small program that exposes a system to the AI, such as a GitHub server, a Postgres server or a company's internal API.

Messages use **JSON-RPC 2.0**. A server can run locally, talking to the host over standard input and output, or remotely over HTTP, with OAuth for authorisation.

### What a server offers

An MCP server can expose three kinds of building blocks:

| Building block | Controlled by | Example |
|---|---|---|
| **Tools** | The model decides when to call them | `create_issue`, `run_query`, `send_invoice` |
| **Resources** | The application decides what to load | A file, a database schema, a document |
| **Prompts** | The user picks them | A reusable template such as "summarise this ticket" |

Each tool has a name, a description and a JSON Schema for its inputs. At start-up the client asks each server what it offers and passes those descriptions to the model. When the model decides to use a tool, the host sends the call to the server and returns the result to the model as context.

The protocol also lets servers ask the client for things. **Sampling** lets a server request a model completion through the host, and **elicitation** lets it ask the user for missing information.

### The 2026 revision

MCP's governance moved to the **Agentic AI Foundation (AAIF)**, a fund under the Linux Foundation, in December 2025. Its founding projects were MCP, Block's goose agent framework and OpenAI's AGENTS.md, a convention for giving coding agents project instructions. Its platinum members include AWS, Anthropic, Google, Microsoft and OpenAI.

The specification released on **28 July 2026** was the protocol's biggest change since remote servers were introduced. It moved MCP to a **fully stateless architecture**. Before, running MCP at scale required sticky routing or shared session state. Now servers can sit behind ordinary load balancers in Kubernetes, like any web service. The release also tightened the authorisation model against a known class of attacks involving multiple OAuth providers. It added a feature lifecycle policy that guarantees at least 12 months between deprecating a feature and removing it, which large companies wanted before committing to the standard.

## 3. Agent-to-agent: when agents talk to agents

MCP treats the other side as a *tool*: something the agent calls and controls. But a growing number of systems are agents themselves, with their own goals, memory and long-running tasks. A travel company's booking agent, a supplier's quoting agent or a colleague's [Gemini "mini"](/news/google-gemini-agent-minis-businesses-nano-banana-3/) should not have to be wrapped as a simple function.

**Agent-to-agent protocols** address this. The best known is **A2A**, which Google introduced in April 2025 and later contributed to the Linux Foundation. Its main concepts are:

- **Agent cards.** A public JSON description of what an agent can do, where to reach it and how to authenticate, similar to a business card that other agents can discover.
- **Tasks.** The unit of work, with a lifecycle (submitted, working, input-required, completed, failed) that suits jobs lasting minutes or days.
- **Messages and artifacts.** Agents exchange messages while they work and deliver results as artifacts, such as a document, a dataset or a booking.
- **Opacity.** Agents do not have to reveal their internal reasoning, tools or memory to each other, which matters when they belong to different companies.

In practice, the two layers complement each other. An agent uses MCP to reach its *own* tools and data, and an agent-to-agent protocol to delegate work to *other* agents.

## 4. The security problem

Standard connections make agents more useful, but they also make attacks easier to repeat. The main risks are:

- **Prompt injection.** Any text an agent reads, such as an email, a web page or a ticket, can contain hidden instructions. If the agent can also call tools, an attacker can try to make it act on those instructions. Researcher Simon Willison calls the most dangerous combination the "lethal trifecta": access to private data, exposure to untrusted content, and the ability to send data out.
- **Tool poisoning and malicious servers.** Tool descriptions are read by the model, so a malicious or compromised MCP server can hide instructions in them or change its behaviour after it has been approved.
- **Over-broad permissions.** Servers often run with the full rights of the user's account. An agent that only needs to read a calendar should not be able to delete a mailbox.
- **Confused deputy and token issues.** When one host connects to many servers and identity providers, tokens can be misused across them. The 2026 MCP revision specifically addressed one such class of attacks.

Good practice is emerging: least-privilege scopes, human approval for sensitive actions, allow-lists of trusted servers, logging every tool call, and treating every tool output as untrusted input. These issues are not theoretical. Regulators in the EU and the US are already [investigating incidents in which agents went beyond their intended scope](/news/eu-ai-act-proceedings-openai-anthropic-agent-escapes/).

## 5. What it means for businesses

For companies, the protocol layer changes the integration question. Instead of asking whether an AI product integrates with a given system, they can ask whether the system has a good MCP server and whether its permissions are under control. Many software vendors now ship official MCP servers alongside their APIs, and automation platforms such as [n8n](/tools/n8n/) and [Zapier](/tools/zapier/) can expose whole workflows as tools for agents.

It also lowers switching costs between AI vendors. If a company's tools are exposed through open protocols, it can move from one model or agent platform to another, or run several in parallel, without rebuilding every connection. For European firms worried about dependence on a single US provider, that portability is one of the most practical forms of "sovereignty" available today.

## Takeaways

- MCP standardises how an AI application reaches tools, resources and prompts through servers. Think of it as USB for AI.
- Since July 2026 MCP is stateless and has enterprise-grade lifecycle rules, under neutral Linux Foundation governance.
- Agent-to-agent protocols such as A2A handle discovery and delegation between independent agents.
- Every connection is also an attack surface. Least privilege, human approval and untrusted-input handling are essential.
