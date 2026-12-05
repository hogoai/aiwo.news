---
title: "Anthropic launches Claude Ship, letting AI agents review, fix and approve pull requests"
description: "Claude Ship combines Code Review with two new beta agents, PR Steward and Claude Approvals, which can sign off on routine changes under a policy file each team writes."
date: 2026-11-23
category: products
region: us
tags: [Anthropic, Claude, Claude Code, AI coding, AI agents, GitHub]
sources:
  - https://techcrunch.com/?p=3191583
  - https://www.infoworld.com/article/4252505/anthropic-launches-claude-ship-extending-ai-assisted-development-to-pull-request-approvals.html
  - https://winbuzzer.com/2026/11/25/claude-ship-can-approve-github-code-changes-under-team-rules-xcxwbn/
  - https://computingforgeeks.com/claude-ship/
  - https://agentpedia.codes/blog/claude-ship-pr-review-steward-approvals-guide
  - https://siliconangle.com/?p=855555
tools: [claude]
logoDomain: anthropic.com
keyPoints:
  - "Anthropic launched Claude Ship on 23 November for Claude Team and Enterprise customers using GitHub."
  - "It combines the generally available Code Review with two beta agents: PR Steward, which fixes problems, and Claude Approvals, which approves changes."
  - "Approval rules live in a natural-language policy file, .claude/approvals.yml, in each repository."
  - "Developers can trigger the workflow from Claude Code with a new /ship command; branch rules still decide what can merge."
facts:
  - label: "Company"
    value: "Anthropic, San Francisco"
  - label: "Launched"
    value: "23 November 2026"
  - label: "Plans"
    value: "Claude Team and Enterprise"
  - label: "Platform"
    value: "GitHub repositories"
  - label: "Status"
    value: "Code Review GA; PR Steward and Approvals in beta"
  - label: "Policy file"
    value: ".claude/approvals.yml"
sponsored: false
---

**Anthropic** launched **Claude Ship** on 23 November 2026, a set of AI agents that take a GitHub pull request from review to approval. Anthropic summarises it in one line: Claude can now review pull requests, fix them and approve the ones a team's policy allows.

The launch addresses a problem AI coding tools have created themselves. As agents write more code, teams end up with more pull requests than people can review. Claude Ship moves AI into the last human checkpoint of the software process: the decision to approve a change.

## What was announced

Claude Ship brings together three agents and a command:

| Part | What it does | Status |
| --- | --- | --- |
| Code Review | Reviews proposed changes and flags problems | Generally available |
| PR Steward | Fixes failing CI checks, merge conflicts and review feedback, and explains each change and how to roll it back | Beta |
| Claude Approvals | Approves or escalates changes according to the team's policy | Beta |
| `/ship` command | Opens a pull request from Claude Code, reviews it and works through feedback | Rolling out from 23 November |

Claude Ship is available to Claude Team and Enterprise customers for repositories on GitHub. Admins can switch it on for a whole repository, so it runs on every pull request without anyone typing `/ship`.

## How approvals work

The most significant part is Claude Approvals. Teams write their rules in a policy file, `.claude/approvals.yml`, stored on the repository's default branch. Policies are written in natural language and can use Code Review findings or Anthropic's classifiers as signals. A team might let Claude approve documentation changes, very small diffs or dependency updates on its own, while requiring two people for billing code.

Anthropic describes the file as a smarter version of GitHub's CODEOWNERS. Claude Approvals reports its decision as a GitHub check, so the repository's branch protection rules still decide what can actually merge.

## Built-in brakes

Anthropic recommends a cautious rollout:

- **Observe mode:** start approvals in observe-only mode, where Claude reports what it would do without approving anything.
- **Small scope:** begin with a single repository and set monthly spending limits.
- **Control:** teams choose where Claude Ship runs, the review depth (Quick, Standard or Deep) and which changes always go to a human.

Commentators stressed that the safety of the system depends on the configuration. Without a well-written policy file and branch protection rules, teams could lose the final say over what enters their codebase.

## Why it matters

Claude Ship is one of the clearest steps yet from AI that drafts work to AI that signs off on it. If it works as intended, routine changes could merge in minutes, freeing engineers to focus on reviews that need human judgement.

It also turns the right to approve into something that can be written down, versioned and audited. For regulated industries in Europe, such as banking and insurance, that could make AI-assisted development easier to justify to auditors, although many will want to see how the beta performs first.

The launch intensifies competition with GitHub Copilot, Cursor and Devin, which are all pushing agents further into the development workflow.

## What to watch

- **Beta results:** how often teams let Claude approve changes after the observe phase.
- **Other platforms:** whether Claude Ship expands beyond GitHub to GitLab or Bitbucket.
- **Pricing:** how usage-based costs develop for large repositories.
