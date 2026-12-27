---
title: "OpenAI expands sound generation in ChatGPT and Codex"
description: "A dedicated sound model adds layered stereo audio to creative projects in ChatGPT and Codex, with paid-plan rollout and no public API at launch."
date: "2026-12-27"
kind: "news"
category: "products"
region: "us"
tags: ["OpenAI","ChatGPT","Codex","Audio","Creative Tools"]
sources: ["https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex","https://deploymentsafety.openai.com/sound","https://help.openai.com/en/articles/6825453-chatgpt-release-notes"]
tools: ["chatgpt","openai-codex"]
logoDomain: "openai.com"
image: "/images/news/openai-chatgpt-codex-sound-generation-editorial.webp"
imageAlt: "A miniature rain-soaked game scene with layered audio waveforms beneath it."
imageCredit: "AIWO original AI-generated editorial illustration"
keyPoints: ["OpenAI's December update expands sound generation inside ChatGPT and Codex.","The model can generate effects, ambience, instrumental music and scripted speech.","The service is rolling out to eligible paid users on web and desktop.","It is not currently offered as a public API."]
facts: [{"label":"Company","value":"OpenAI, United States"},{"label":"System card","value":"23 December 2026"},{"label":"Product announcement","value":"24 December 2026"},{"label":"Platforms","value":"Web and desktop"},{"label":"Public API","value":"Not available at launch"}]
sponsored: false
draft: false
---

OpenAI is expanding sound generation in ChatGPT and Codex, adding a dedicated audio-generation capability to its creative and development environments. The company published a safety system card on 23 December and announced the product update around the following day.

The feature can create original audio for games, animations, videos and other projects from written descriptions. According to the help documentation, the supported outputs include sound effects, atmospheric sound, instrumental music and scripted speech, with multiple elements able to be arranged in stereo.

## Sound as part of a project

A common creative workflow begins with a visual scene or a working game and ends with the search for compatible sound assets. This can involve several independent tools: an editor for the scene, an audio library, a mixing application and a set of scripts that trigger effects at the right moment.

OpenAI's approach is to let people describe a desired audio layer in the same environment where they are working on the project. A user can ask for background rain, a particular sound at a visible event or a quieter version of an existing mix. The generation tool creates new sounds from text, according to the product documentation.

That is different from providing a general-purpose audio editing system that accepts and modifies any recording. OpenAI's documentation says the generation model does not accept audio as input. The system can produce synthetic spoken narration, but voice cloning is not supported. These restrictions should be considered when designing a workflow around it.

## Availability and access

The help centre describes a rollout for paid ChatGPT plans on web and desktop, with usage limits. In ChatGPT the feature requires the appropriate higher-reasoning work mode, rather than Instant mode.

No public API is currently provided for this audio-generation capability. Developers therefore should not treat the announcement as an immediately available production API for embedding sound generation inside their own applications. The currently documented route is through the supported ChatGPT and Codex experience.

The company has issued a separate safety document describing its audio generation system. Anyone intending to distribute generated audio commercially should review applicable terms and ensure that the requested sounds, the rest of the project and any third-party materials are appropriately licensed.

## Why this matters for AI development

Coding assistants increasingly operate beyond the text editor. Building a browser game may involve graphics, CSS, animation, interaction logic and assets. Producing a working application can also require accessible narration or feedback sounds. Bringing more of this work into the development environment may reduce the need to switch tools repeatedly.

It also changes what should be evaluated. A pleasant sound sample is useful, but a game or film requires appropriate timing, loudness, transitions and playback behaviour. A developer must still ensure that audio assets are loaded efficiently and that they respond correctly to the application's state.

The generated stereo output should therefore be considered a component of the creative workflow, not evidence that the final project has been professionally mixed or tested. In particular, teams should preview their content on multiple devices and make sure essential information is not communicated through sound alone.

## What to watch

OpenAI's next steps may determine whether sound generation remains an integrated assistant feature or becomes a broadly accessible developer service. Important questions include limits on duration and usage, editorial controls over complex scenes, export choices and whether an API eventually becomes available. Comparisons with dedicated creative audio applications should be based on specific tasks rather than a single demonstration.

AIWO has reviewed the product announcement and documentation; this report is not an independent audio quality test.
