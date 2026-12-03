---
title: "Mistral details how its Voxtral Transcribe 3 speech models work"
description: "The French AI company published a technical deep dive into its latest transcription models, which now support 53 languages, including 22 official EU languages."
date: 2026-12-01
category: research
region: europe
tags: [Mistral AI, Voxtral, speech recognition, France]
sources:
  - https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/
  - https://www.marktechpost.com/2026/10/20/mistral-voxtral-3-speech-models-voice-agent-sdk/
logoDomain: mistral.ai
sponsored: false
---

Paris-based Mistral AI on 1 December published a technical report on Voxtral Transcribe 3 and Voxtral Transcribe Realtime 3, the speech recognition models it launched in October together with a toolkit for building voice agents.

## Key points

- **More languages:** coverage rises to 53 languages, up from far fewer in earlier Voxtral versions. Mistral says this includes 22 official EU languages as well as Asian and Indian languages.
- **Two use cases:** Voxtral Transcribe 3 handles recorded audio, including diarization (identifying who is speaking). The Realtime variant uses a causal audio encoder for live transcription in conversational agents.
- **Context biasing:** developers can pass names or key terms to steer transcription without fine-tuning the model.
- **Architecture:** the models follow the original Voxtral design, combining an audio encoder, an adapter and a language-model decoder.

Mistral reports state-of-the-art word error rates on standard multilingual benchmarks. These figures are self-reported and have not yet been independently reproduced.

## Why it matters

Speech is a key interface for AI agents in customer service, meetings and cars. With broad coverage of European languages, Mistral is positioning Voxtral as a regional alternative to US and Chinese speech models, particularly for companies concerned about data location.
