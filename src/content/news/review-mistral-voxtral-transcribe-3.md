---
title: "Voxtral Transcribe 3 review: low-cost, multilingual speech-to-text"
description: "Mistral's speech models match leading accuracy on standard tests and cover 53 languages at a fraction of a cent per minute."
date: 2026-12-03
updated: 2026-12-04
kind: review
category: products
region: europe
tags: [Mistral AI, Voxtral, speech recognition, France]
sources:
  - https://www.marktechpost.com/2026/10/20/mistral-voxtral-3-speech-models-voice-agent-sdk/
  - https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/
  - https://aiweekly.co/alerts/mistral-voxtral-3-posts-41-wer-on-fleurs-beating-whisper
tools: [le-chat, elevenlabs]
logoDomain: mistral.ai
verdict: "A very cost-effective transcription API, particularly strong for European languages and voice agents. Accuracy claims look impressive but are still self-reported."
pros:
  - "Very low price per audio minute"
  - "53 languages, including 22 official EU languages"
  - "Speaker diarization and context biasing for names and terms"
  - "Realtime model with sub-500 ms latency for voice agents"
cons:
  - "Accuracy figures are self-reported by Mistral"
  - "API product only, no consumer transcription app"
  - "Roughly level with, not clearly ahead of, the best rival"
facts:
  - label: "Made by"
    value: "Mistral AI, Paris"
  - label: "Launched"
    value: "October 2026"
  - label: "Type"
    value: "Speech-to-text API"
  - label: "Price"
    value: "From ~$0.0035 per audio minute"
  - label: "Best for"
    value: "Meeting notes, call analytics, voice agents"
  - label: "Review basis"
    value: "Documentation, technical report, pricing"
sponsored: false
image: /images/news/review-mistral-voxtral-transcribe-3-cover.svg
imageAlt: "Original editorial illustration of Voxtral 3 — Speech to text"
imageCredit: "Original vector illustration: aiwo.news"
---

> **How we reviewed:** this review is based on Mistral's documentation, technical report and pricing. aiwo.news has not yet run its own long-term test.

## What it is

Voxtral 3 is Mistral AI's family of speech models, launched in October 2026 with a toolkit for building voice agents. The transcription line-up has three models:

- **Voxtral Small Transcribe 3**, built on Mistral Small 4, for the highest accuracy on recorded audio.
- **Voxtral Mini Transcribe 3**, built on the smaller Ministral 3B, for cheaper batch jobs.
- **Voxtral Mini Transcribe Realtime 3**, for live transcription in conversations with latency under 500 milliseconds.

A text-to-speech model, Voxtral Speech 3, completes the family.

## Features

- **53 languages**, up from nine in the first Voxtral and 13 in Voxtral 2, including 22 official EU languages and major Asian and Indian languages.
- **Diarization**, identifying who said what in meetings and calls.
- **Context biasing**: pass names, product terms or a short description of the audio to steer spellings without fine-tuning.
- **Turn detection** in the voice-agent toolkit, so agents know when a speaker has finished.

On 1 December Mistral published a technical deep dive explaining the architecture (audio encoder, adapter and language-model decoder trained end to end) and its four-phase training process.

## Accuracy

On the FLEURS multilingual benchmark, across the 45 languages supported by all compared systems, Mistral reports a **4.1% word error rate** for Small Transcribe 3 with the language specified, against 16.0% for OpenAI's open Whisper large-v3. It says the model beats GPT Transcribe, ElevenLabs Scribe v2 and Gemini 3.5 Transcribe and is roughly level with Microsoft AI Transcribe 2.

These are strong numbers, but they are **self-reported**, and benchmark audio is cleaner than many real recordings. Teams with noisy calls, heavy accents or specialist vocabulary should run their own tests.

## Pricing

| Model | Price per audio minute |
|---|---|
| Mini Transcribe 3 | about $0.0035 |
| Small Transcribe 3 | about $0.004 |
| Mini Transcribe Realtime 3 | about $0.008 |
| Voxtral Speech 3 (TTS) | about $13 per million characters |

At these prices, transcribing an hour of audio costs well under a dollar, which makes large-scale transcription affordable.

## Who should use it

Voxtral Transcribe 3 is aimed at developers building meeting-notes tools, call analytics, subtitling and voice agents, especially for European languages or where European hosting matters. Individuals who simply want to transcribe a recording will find consumer apps easier.

## Alternatives

- **ElevenLabs** for speech-to-text alongside best-in-class voices and dubbing.
- **OpenAI** and **Google** transcription APIs for teams already on those platforms.
- **Whisper** for free, self-hosted transcription with lower accuracy.

## Bottom line

Voxtral Transcribe 3 combines low prices, broad language coverage and features built for voice agents. If independent tests confirm Mistral's numbers, it will be one of the best-value speech APIs available.
