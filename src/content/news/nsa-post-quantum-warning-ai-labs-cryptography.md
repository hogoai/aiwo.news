---
title: "NSA urges an immediate switch to post-quantum encryption as AI labs' discoveries rattle cryptographers"
description: "Eight tech giants including Anthropic, OpenAI, Apple and Google backed the warning. The NSA also reportedly asked Anthropic and OpenAI to pause their cryptography research."
date: 2026-12-04T17:00:00+01:00
kind: news
category: policy
region: us
tags: [NSA, encryption, post-quantum cryptography, Anthropic, OpenAI, cybersecurity]
sources:
  - https://www.anthropic.com/news/joint-statement-post-quantum-cryptography
  - https://www.aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning
  - https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html
  - https://www.axios.com/2026/12/03/tech-giants-join-us-in-urgent-encryption-warning
  - https://gizmodo.com/nsa-asks-ai-labs-to-please-stop-trying-to-break-cryptography-2000848817
  - https://www.aljazeera.com/economy/2026/12/1/anthropic-unveils-algorithm-that-could-theoretically-break-post-quantum-enc
tools: [claude, chatgpt]
image: /images/news/post-quantum-encryption-illustration.jpg
imageAlt: "Illustration: a glowing padlock with a small crack, set against a lattice of connected dots"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "The NSA told operators of US national security systems to move 'immediately' to post-quantum encryption."
  - "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle backed the call in a rare joint statement."
  - "The New York Times reported that the NSA asked Anthropic and OpenAI to pause cryptography research and route further work through a small team."
  - "Officials say recent AI advances are not an immediate, widespread threat, and RSA-2048 is reportedly not broken."
facts:
  - label: "Agency"
    value: "US National Security Agency"
  - label: "Joint statement"
    value: "2 December 2026 (late Wednesday, US time)"
  - label: "Signatories"
    value: "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle"
  - label: "Standards"
    value: "NIST post-quantum (ML-KEM, ML-DSA)"
  - label: "Trigger"
    value: "AI-assisted cryptography findings"
  - label: "Immediate risk"
    value: "Not widespread, officials say"
sponsored: false
---

The US National Security Agency has told the operators of national security systems to "immediately" speed up their move to encryption designed to withstand quantum computers. Eight of the largest US technology companies publicly backed the call, after private briefings on new AI-driven discoveries in cryptography.

On Thursday, The New York Times added a further twist: the NSA had reportedly asked Anthropic and OpenAI in recent weeks to pause their cryptography research. The combination turned a technical debate about future-proof encryption into one of the week's biggest AI stories.

## What was announced

- **NSA guidance:** agencies running national security systems should move to post-quantum encryption now. Systems that cannot be fixed right away should be cut off from networks and monitored.
- **Joint statement:** Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle said they "strongly support" the guidance and urged all organisations to move to the post-quantum algorithms standardised by the US National Institute of Standards and Technology (NIST) as soon as possible.
- **Reassurance:** the NSA and two other agencies said recent AI advances are not an immediate, widespread threat to encryption.
- **Research pause (reported):** according to The New York Times, the NSA asked Anthropic and OpenAI to pause cryptography research and keep further work within a small group coordinating closely with the agency. Neither company has publicly addressed that report.

Cloudflare chief executive Matthew Prince wrote on X that it was a big deal, and suggested the new standards might better be called "post-AI" encryption.

## Background: what the AI labs found

The alarm began with rumours over the US Thanksgiving weekend that a frontier lab had broken widely used encryption. On the evening of 30 November, US time, Anthropic published four research papers. Using unreleased Claude models, it had found a theoretical algorithm that attacks the maths behind two NIST post-quantum standards, ML-KEM and ML-DSA, faster than previously known methods.

Anthropic stressed that the results have no practical consequences for today's systems. The attack only beats existing methods at key sizes far larger than anything used in practice, and an independent review group of cryptographers said it would require a "galactic" number of quantum operations. Still, the company said the work lowered its long-term confidence in the two standards. Outside experts described it as a big theoretical result.

According to the Financial Times, as reported by Gizmodo, the NSA's concern goes beyond Anthropic's published paper. Separate private disclosures from OpenAI and Anthropic have shaped the agency's view that existing encryption may fall sooner than expected, even though RSA-2048, one of the most widely used standards, is reportedly not at immediate risk. The Information reported earlier that OpenAI had walled off its own cryptography research.

## Why it matters

Encryption protects online banking, messaging, government communications and almost every secure website. Governments have been planning a slow move to post-quantum standards over the next decade, on the assumption that powerful quantum computers are still years away. The new message is that AI could shorten that timeline in ways nobody predicted.

The irony is that the immediate advice is the same as before: move to post-quantum encryption faster. Older systems such as RSA would be far easier to break than the new standards, even after Anthropic's findings. Pausing upgrades because the new standards are not perfect would be the worst response, the review group warned.

The research-pause request raises harder questions. It suggests that frontier AI models are becoming capable enough at mathematics to produce discoveries with national-security weight, and that governments want a say over which problems they are pointed at.

## What to watch

- **Lab responses:** whether Anthropic and OpenAI confirm the NSA request and how they handle future cryptography work.
- **Migration deadlines:** whether US agencies and companies pull forward their post-quantum timelines.
- **Other governments:** how Europe and China respond; Britain has already urged companies to act.
- **Crypto markets:** bitcoin and other cryptocurrencies, which rely on vulnerable signature schemes, have been volatile all week.
