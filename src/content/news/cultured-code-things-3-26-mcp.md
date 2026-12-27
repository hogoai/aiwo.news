---
title: "Things 3.26 brings MCP integration to personal task management"
description: "German software maker Cultured Code connects Things to AI assistants through two MCP servers, with different permissions for local and cloud access."
date: "2026-12-27"
kind: "news"
category: "products"
region: "europe"
tags: ["Cultured Code","Things","MCP","AI Agents","Productivity"]
sources: ["https://culturedcode.com/things/blog/2026/12/hi-there-mcp/","https://culturedcode.com/things/support/articles/1100684/","https://culturedcode.com/things/support/articles/2409121/"]
tools: []
logoDomain: "culturedcode.com"
image: "/images/news/cultured-code-things-3-26-mcp-editorial.webp"
imageAlt: "Paper task cards pass a permission gate and branch toward local and cloud task management."
imageCredit: "AIWO original AI-generated editorial illustration"
keyPoints: ["Things 3.26 introduces two MCP servers in public beta.","The local Mac server can read and modify task data; cloud access is currently oriented toward adding items.","Connections are opt-in and require setup.","The distinction between local and remote permissions is essential for AI-assisted planning."]
facts: [{"label":"Company","value":"Cultured Code, Germany"},{"label":"Announced","value":"22 December 2026"},{"label":"Version","value":"3.26"},{"label":"Availability","value":"Public beta"},{"label":"Protocol","value":"Model Context Protocol"}]
sponsored: false
draft: false
---

Cultured Code, the German company behind Things, has introduced an AI integration for its personal task manager. Announced on 22 December, Things 3.26 exposes functionality through the Model Context Protocol (MCP), allowing compatible assistants to work with tasks rather than merely recommend what a user should do next.

The update is a public beta. It consists of two servers: one that runs on a Mac and another hosted through Things Cloud. Their capabilities differ, and neither is switched on by default.

## Two routes into a task manager

The local Mac server is the more comprehensive integration. An assistant can retrieve lists, organise and update existing items, create projects, schedule tasks and mark work complete. It can also control aspects of the application's windows and settings. This makes it possible to give a model an instruction that involves both understanding the current state of a project and changing it.

The cloud server takes a narrower approach. It enables AI assistants to create tasks and projects remotely, including on mobile workflows. During the beta it does not expose the user's existing lists for general retrieval. Items created within a conversation can be refined within that conversation.

This distinction is important. A request to turn an email into a task may require only the ability to add an item. A request to find overdue tasks and reorganise the week requires access to the existing database and permission to change it. The two workflows therefore carry different data-access requirements.

## How MCP changes the integration

MCP is a way for AI applications to discover and invoke external capabilities through a defined interface. Instead of inventing a new proprietary integration for each assistant, the application can expose operations in a form that compatible clients understand. Our [guide to agent protocols](/news/ai-agent-protocols-mcp-a2a-explained/) explains the distinction between instrumenting tools and coordinating agents.

For a conventional productivity application, connecting an AI assistant through a protocol can be less disruptive than replacing the entire interface with a chatbot. Users retain their existing task-management experience while gaining another way to enter or reorganise information.

The assistant must still interpret an instruction correctly. A server providing a reliable operation does not guarantee that the model will select the right operation, set the correct deadline or avoid creating duplicate tasks. Confirmation and an understandable history of changes remain valuable.

## What users should know

Cultured Code warns that enabling local access gives the assistant extensive access to Things data. Information retrieved into a conversation may be stored by the AI provider. A local server does not necessarily mean every part of the resulting interaction remains on the device. Users should consider the sensitivity of client work, personal notes and confidential project information before connecting accounts.

The remote implementation currently has a narrower scope, but it should not be understood as a general privacy guarantee. The requesting assistant and cloud services still have their own data-processing arrangements.

## Why it matters

For European software developers, Things offers a useful example of how an established productivity product can participate in the agent ecosystem without building a foundation model itself. The application remains the authoritative source of task state; the model becomes a flexible interface for selected operations.

For small teams and individual users, the practical opportunity is to reduce repetitive work between conversation and action. The useful measure is not the number of integrations announced, but the number of correctly handled tasks and the ease of correcting mistakes.

## What to watch

Look for changes to the cloud server's read permissions, simpler onboarding and clearer controls for individual actions as the beta matures. Compatibility across assistants and handling of concurrent edits will also matter. AIWO has reviewed the announcement and documentation, not independently tested the beta.
