---
title: "Mistral launches Voxtral 3 speech models and a toolkit for building voice agents"
description: "The French company's new family covers batch and live transcription plus text-to-speech, with accuracy it says matches the best rivals at a fraction of a cent per minute."
date: 2026-10-20
category: products
region: europe
tags: [Mistral AI, Voxtral, speech recognition, voice agents, France]
sources:
  - https://www.marktechpost.com/2026/10/20/mistral-voxtral-3-speech-models-voice-agent-sdk/
  - https://techenclave.com/news/items/mistral-launches-voxtral-3-speech-models-and-a-voice-agent-sdk
  - https://mistral.ai/news/hallo-deutschland/
  - https://www.techzine.eu/news/infrastructure/145950/deutsche-telekom-boosts-its-sovereign-ai-push-with-100-million-for-mistral/
tools: [le-chat]
logoDomain: mistral.ai
keyPoints:
  - "Mistral launched Voxtral 3: batch and realtime transcription models plus Voxtral Speech 3 text-to-speech."
  - "A voice-agent SDK built on LiveKit combines listening, tool use and speaking in one toolkit."
  - "Mistral reports about 4% word error rate on FLEURS for Small Transcribe 3, level with Microsoft's best."
  - "Transcription costs from about $0.0035 per audio minute."
facts:
  - label: "Company"
    value: "Mistral AI, Paris"
  - label: "Launched"
    value: "20 October 2026"
  - label: "Models"
    value: "Small, Mini and Realtime Transcribe 3; Speech 3"
  - label: "Languages"
    value: "50+ (later 53)"
  - label: "Price"
    value: "From ~$0.0035 per audio minute"
  - label: "SDK"
    value: "Voice agents, built on LiveKit"
sponsored: false
---

Mistral AI released Voxtral 3 on 20 October, a family of speech models paired with a software development kit (SDK) for building voice agents. The launch moves the Paris-based company beyond text and coding into one of the fastest-growing areas of applied AI: assistants that listen and talk.

## The Voxtral 3 family

| Model | Purpose |
|---|---|
| Voxtral Small Transcribe 3 | Mistral's most accurate model for transcribing recorded audio, including speaker diarization (who said what) |
| Voxtral Mini Transcribe 3 | A 4-billion-parameter model for cheaper, faster batch transcription |
| Voxtral Mini Transcribe Realtime 3 | Streaming transcription over WebSocket with end-of-turn detection, for live conversations |
| Voxtral Speech 3 | Text-to-speech that adapts its tone to the conversation so far |

The batch models support more than 50 languages and a 32,000-token context. A feature called context biasing lets developers pass names, product terms or free-form text to steer transcription without fine-tuning, which is important for company names, medical terms or technical jargon.

## The voice agent SDK

Alongside the models, Mistral released an SDK built on LiveKit, an open-source framework for real-time audio and video. It combines transcription, speech generation and tool use, so developers can assemble an agent that listens to a caller, understands the request, takes action through connected tools and answers out loud.

## Accuracy and price

On the FLEURS multilingual benchmark, Mistral reports word error rates of about 4% for Small Transcribe 3, level with Microsoft's MAI-Transcribe-2, and slightly higher for the Mini model. These figures are self-reported.

The price is where Voxtral stands out. Model pages list Small Transcribe 3 at about $0.004 and Mini Transcribe 3 at about $0.0035 per minute of audio, which makes transcribing an hour-long meeting cost less than a quarter of a dollar.

## A busy autumn for Mistral

Voxtral 3 caps an intense few weeks for Europe's leading AI company. In September, Mistral raised €3 billion in a Series D round at a valuation of more than €21 billion, led by Samsung. On 28 September it opened a hub in Munich focused on industrial AI and physics AI, working with German partners such as BMW and Siemens Energy. Mistral also says it plans to build one gigawatt of European computing capacity by 2030.

## Why it matters

Voice is becoming the main interface for many AI agents, from customer service lines and in-car assistants to meeting notes and accessibility tools. Speech models have so far been dominated by US providers. A low-cost European option with broad coverage of European languages gives companies an alternative that may be easier to align with EU data-protection requirements.

For developers, the combination of cheap transcription, live streaming with turn detection and a ready-made agent toolkit lowers the effort needed to build voice products considerably.

## What to watch

- Independent accuracy tests, particularly for smaller European languages and noisy real-world audio.
- Adoption of the voice agent SDK by call centres and software vendors.
- Integration of Voxtral into Mistral's own assistant, Mistral Vibe (formerly Le Chat).

*Update, December 2026: Mistral published a technical deep dive on 1 December, raising the stated language coverage to 53 languages, including 22 official EU languages.*
