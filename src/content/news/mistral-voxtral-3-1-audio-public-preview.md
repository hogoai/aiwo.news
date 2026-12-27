---
title: "Mistral introduces four Voxtral 3.1 audio models in public preview"
description: "The French AI company updates transcription and speech synthesis for multilingual applications, with four preview models in its API and AI Studio."
date: "2026-12-27"
kind: "news"
category: "models"
region: "europe"
tags: ["Mistral","Voxtral","Speech","Audio","Voice Agents"]
sources: ["https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family/"]
tools: ["le-chat"]
logoDomain: "mistral.ai"
image: "/images/news/mistral-voxtral-3-1-audio-public-preview-editorial.webp"
imageAlt: "A sculptural acoustic prism routes incoming sound into transcript strips and a second waveform."
imageCredit: "AIWO original AI-generated editorial illustration"
keyPoints: ["Four new Voxtral 3.1 models are available in public preview.","Batch and streaming transcription are offered separately.","The TTS preview expands language coverage and expressive controls.","API pricing and language support vary by model."]
facts: [{"label":"Company","value":"Mistral AI, France"},{"label":"Announced","value":"21 December 2026"},{"label":"Status","value":"Public preview"},{"label":"Realtime transcription","value":"$0.008/minute"},{"label":"TTS","value":"$13/million characters"}]
sponsored: false
draft: false
---

Mistral AI has introduced four Voxtral 3.1 audio models, adding new capabilities for applications that listen and speak. The French developer's 21 December release notes describe a public preview across its hosted API and AI Studio, rather than a general-availability release.

The models cover both directions of the speech interface: transcription converts speech into text, while synthesis turns text into spoken output. Mistral is also distinguishing between interactive transcription and processing of recorded audio.

## The four preview models

| Model | Intended use | Listed price |
| --- | --- | --- |
| Mini Transcribe 3.1 | Batch transcription and speaker separation | $0.0035/minute |
| Mini Transcribe Realtime 3.1 | Streaming transcription | $0.008/minute |
| Small Transcribe 3.1 | Batch transcription with emphasis on accuracy | $0.004/minute |
| Mini TTS 3.1 | Speech synthesis | $13/million characters |

These are Mistral's listed prices in its release notes, not an estimate of the full cost of operating a voice application. Actual expense will also depend on orchestration, language-model usage and infrastructure.

For batch transcription, the release notes list 54 languages. The real-time model has a different coverage list and is designed around streaming interaction. The synthesis model lists 39 languages and more than 50 dialects, as well as a library of preset voices.

## Streaming versus batch

Batch audio processing can wait until an entire file is available. That gives the service a different set of constraints from a meeting assistant or an interactive voice interface, where a partial result may be needed while someone is still speaking.

Mistral describes an end-of-turn capability and on-demand flushing in the real-time transcription model. These controls can help a developer decide when to send a partial conversation to the next component. The vendor also lists a latency figure below half a second for streaming transcription, which should not be confused with the end-to-end delay of an entire voice assistant.

The complete path might include microphone capture, network transmission, transcription, language-model reasoning, tool execution, speech synthesis and playback. A short delay in one component leaves the other components to be measured and optimised.

Mistral also reports expanded language controls, including candidate-language selection and Cantonese support in transcription. For speech synthesis the new preview adds controls for pauses, expressiveness and pronunciation guidance. Developers should consult the relevant model documentation because the two families do not have identical features.

## Why it matters

Voice is increasingly becoming an input and output layer for professional applications, rather than only a consumer chatbot feature. Use cases include turning a recorded meeting into a draft summary, building accessible speech interfaces and routing customer enquiries to an existing business process.

For European organisations, a regional supplier is another option when assessing procurement and data-processing requirements. Being a European company does not by itself establish where a particular request is processed or retained; contractual terms and deployment configurations still need to be checked.

Product teams should also separate the recognition problem from the business decision. An accurate transcript can contain a sensitive discussion, and an assistant may still draw incorrect conclusions from it. Consent, access restrictions, verification and retention rules remain necessary parts of a production system.

## What to watch

The immediate questions are when the preview models will reach stable availability, whether their pricing and language lists change, and how they perform on noisy recordings and mixed-language speech. Independent testing will be particularly important for interactive agents, where users notice interruptions and delays quickly. The figures and feature descriptions here come from the provider's documentation; AIWO has not independently benchmarked them.
