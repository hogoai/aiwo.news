---
title: "Mistral details how its Voxtral Transcribe 3 speech models work"
description: "The French AI company published a technical deep dive into its latest transcription models, which now support 53 languages, including 22 official EU languages."
date: 2026-12-01
updated: 2026-12-04
category: research
region: europe
tags: [Mistral AI, Voxtral, speech recognition, France]
sources:
  - https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/
  - https://letsdatascience.com/news/mistral-details-voxtral-transcribe-3-speech-models-and-bench-9d2dca7e
  - https://aiweekly.co/alerts/mistral-voxtral-3-posts-41-wer-on-fleurs-beating-whisper
  - https://www.marktechpost.com/2026/10/20/mistral-voxtral-3-speech-models-voice-agent-sdk/
tools: [le-chat]
logoDomain: mistral.ai
keyPoints:
  - "Mistral published architecture and training details for Voxtral Transcribe 3 and Voxtral Transcribe Realtime 3."
  - "Language coverage rises to 53, up from nine and 13 in earlier versions, including 22 official EU languages."
  - "Mistral reports a 4.1% word error rate on FLEURS for the Small model, against 16.0% for Whisper large-v3."
  - "Prices start at about $0.0035 per audio minute; benchmark results are self-reported."
facts:
  - label: "Developer"
    value: "Mistral AI, Paris"
  - label: "Report published"
    value: "1 December 2026"
  - label: "Models"
    value: "Small Transcribe 3, Mini Transcribe 3, Realtime 3"
  - label: "Languages"
    value: "53 (22 official EU languages)"
  - label: "Base models"
    value: "Mistral Small 4; Ministral 3B"
  - label: "Price"
    value: "From ~$0.0035 per audio minute"
sponsored: false
---

Paris-based **Mistral AI** published a technical report on 1 December explaining how its latest speech recognition models work. The report covers **Voxtral Transcribe 3** and **Voxtral Transcribe Realtime 3**, which Mistral launched in October together with a text-to-speech model and a toolkit for building voice agents.

## The models

The Voxtral 3 transcription family has three main variants:

| Model | Use | Base | Price per audio minute |
|---|---|---|---|
| Voxtral Small Transcribe 3 | Highest accuracy for recorded audio | Mistral Small 4 | about $0.004 |
| Voxtral Mini Transcribe 3 | Cheaper batch transcription | Ministral 3B | about $0.0035 |
| Voxtral Mini Transcribe Realtime 3 | Live transcription for voice agents, under 500 ms latency | Ministral 3B | about $0.008 |

The batch models handle **diarization**, identifying who is speaking, and the Realtime model uses a causal audio encoder so it can transcribe as speech arrives, which is essential for conversational agents.

## Architecture and training

According to Mistral, Voxtral Transcribe 3 follows the design of the original Voxtral models released in 2025: a **bidirectional audio encoder**, an **MLP adapter** that maps audio features into the language model's space, and a **language-model decoder**. The three components are trained end to end.

Training runs in four phases, ending with a short learning-rate cool-down on high-quality examples and a round of offline **direct preference optimisation (DPO)** to fix targeted problems such as hallucinated text in silent passages.

A practical feature is **context biasing**: developers can pass names, product terms or a short description of the audio through a context_bias parameter in the API, which steers transcription towards the right spellings without fine-tuning the model.

## More languages

Coverage rises to **53 languages**, up from nine in the first Voxtral and 13 in Voxtral Transcribe 2. Mistral says this includes all **22 official EU languages** that it targets as well as Asian and Indian languages, a clear signal of its positioning as a European provider.

## Benchmark results

Mistral evaluated the models on the FLEURS multilingual benchmark, which contains about three hours of speech per language. On the 45 languages supported by all compared systems, it reports a **4.1% word error rate** for Voxtral Small Transcribe 3 when the language is specified, and 4.0% when the model detects it, compared with 16.0% and 14.9% for OpenAI's open Whisper large-v3.

In the same comparison, Mistral says Voxtral Small Transcribe 3 outperforms GPT Transcribe, ElevenLabs Scribe v2 and Gemini 3.5 Transcribe, and is roughly level with Microsoft AI Transcribe 2. All of these figures are **self-reported** and have not yet been independently reproduced.

## The wider Voxtral 3 launch

The October launch also included **Voxtral Speech 3**, a text-to-speech model priced at about $13 per million characters, covering more than 35 languages and 50 dialects and able to clone a voice from longer recordings, and an SDK for assembling voice agents with turn detection.

## Why it matters

Speech is becoming a key interface for AI agents in customer service, meetings, cars and devices. The market is dominated by US providers such as OpenAI, Google, Microsoft and ElevenLabs, with strong Chinese alternatives. Mistral's combination of broad European language coverage, low prices and the option of European hosting makes Voxtral attractive for companies concerned about data location and the EU's regulatory environment.

Publishing the technical details also supports Mistral's reputation for openness, even though the newest Voxtral 3 models are offered through its API.

## What to watch

Independent benchmarks will show whether Voxtral's accuracy claims hold up on real-world audio such as noisy calls and accents. Developers will also watch whether Mistral releases open-weight versions of the new models, as it did with the first Voxtral generation under Apache 2.0.
