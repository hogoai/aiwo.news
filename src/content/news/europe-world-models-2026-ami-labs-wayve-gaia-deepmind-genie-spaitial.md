---
title: "World models made in Europe: AMI Labs, Wayve GAIA, DeepMind Genie, SpAItial and Mistral's physics AI"
description: "Yann LeCun's AMI Labs bets on JEPA, Wayve simulates driving with GAIA-4, Google DeepMind's London team builds Genie 4, SpAItial turns scans into 3D worlds and Mistral predicts car crashes. How Europe's world-model labs differ. Part 2 of our physical AI series."
date: 2026-12-26T14:10:00+01:00
kind: technology
category: research
region: europe
tags: [world models, AMI Labs, Yann LeCun, JEPA, Wayve, GAIA-4, Google DeepMind, Genie 4, SpAItial, Mistral AI, Emmi AI, physics AI, physical AI series]
sources:
  - https://techcrunch.com/?p=3100799
  - https://www.futura-sciences.com/en/?p=36447
  - https://hyper.ai/en/stories/a7b52e68764b6c61c3d5f61490d28d36
  - https://futuresearch.ai/app/p/a/ami-labs-first-product-date
  - https://en.wikipedia.org/wiki/Advanced_Machine_Intelligence_Labs
  - https://www.autonomousvehicleinternational.com/news/ai-sensor-fusion/wayves-gaia-3-generative-world-model-now-available-for-autonomous-driving-validation.html
  - https://aiwiki.ai/wiki/gaia_4_wayve
  - https://www.otpp.com/en-ca/about-us/news-and-insights/2026/wayve-secures-funding-to-deploy-global-autonomy-platform
  - https://techcrunch.com/2026/10/27/googles-genie-4-world-model-adds-audio-more-realistic-worlds-and-real-time-steering/
  - https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
  - https://tech.eu/2026/04/16/we-are-where-chatgpt-was-five-years-ago-says-european-3d-ai-foundation-model-startup-boss/
  - https://mistral.ai/news/introducing-physics-ai-at-mistral/
  - https://mistral.ai/news/accelerate-ai-native-industry/
tools: [gemini, le-chat, neural-concept]
logoDomain: aiwo.news
image: /images/news/europe-world-models-futures-illustration.jpg
imageAlt: "Illustration: a wireframe road in perspective where one car splits into several translucent ghost cars on diverging paths, each path tagged with a probability, above a grid of latent cells"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "AMI Labs, founded by Yann LeCun in Paris, raised $1.03 billion in March to build JEPA world models that predict in an abstract space rather than generating pixels; it has no public product yet."
  - "Wayve's GAIA series has grown from a 9-billion-parameter video model in 2023 to GAIA-4, which puts the company's driving AI inside a closed-loop simulation."
  - "Google DeepMind, headquartered in London, released Genie 4 in research preview on 27 October, with photorealistic interactive worlds and native audio."
  - "SpAItial in Munich and London builds 3D spatial models; its Echo-3 turns phone scans into digital twins."
  - "Mistral bought Vienna's Emmi AI and launched Crashtral, showing a third path: physics models trained on engineering simulations."
facts:
  - label: "Best-funded lab"
    value: "AMI Labs, $1.03bn seed (Paris)"
  - label: "Driving world model"
    value: "Wayve GAIA-4 (London)"
  - label: "Interactive worlds"
    value: "Google DeepMind Genie 4 (London)"
  - label: "3D spatial model"
    value: "SpAItial Echo-3 (Munich/London)"
  - label: "Physics AI"
    value: "Mistral + Emmi AI, Crashtral"
  - label: "Series"
    value: "Part 2 of 4"
sponsored: false
---

"World model" is one of the most used terms in AI this year. AMI Labs chief executive Alexandre LeBrun predicted in March that soon every company would call itself a world-model company. Behind the buzzword are very different technologies. This second part of our series (see [part 1](/news/europe-physical-ai-world-models-2026-guide/) for the overview) looks at five European approaches.

## Three kinds of world model

- **Predictive (latent) models** learn a compact representation of the world and predict how it changes, without drawing every pixel. They are built for planning. AMI Labs is the leading example.
- **Generative simulators** produce video or 3D scenes that respond to actions. They are used for testing, training data and interactive media. Wayve GAIA and DeepMind Genie belong here.
- **Physics models** learn from engineering simulations to predict fields such as airflow, stress or heat in seconds. Mistral and Swiss [Neural Concept](/tools/neural-concept/) work in this area.

## AMI Labs: LeCun's bet against language models

After 12 years leading Meta's fundamental AI research lab, Turing Award winner **Yann LeCun** left in late 2025 to found **Advanced Machine Intelligence (AMI) Labs**. The company launched on 10 March 2026 with a $1.03 billion seed round at a $3.5 billion pre-money valuation. It is headquartered in Paris with hubs in New York, Montreal and Singapore; LeCun is executive chairman and keeps his professorship at New York University, while LeBrun runs the company.

AMI builds on **JEPA** (Joint-Embedding Predictive Architecture), LeCun's idea that a model should predict abstract representations of what comes next, ignoring unpredictable details, and use those predictions to plan actions. Early research results are small but striking: LeWorldModel, presented in March by LeCun and collaborators, has 15 million parameters, trains from images in hours on one GPU and plans up to 48 times faster than larger baselines on some control tasks.

AMI positions itself as a research lab. As of mid-November it had released no public product or API, and in April it said a saleable product could take around five years. Its first partner is Nabla, a French medical documentation start-up also led by LeBrun.

## Wayve GAIA: simulating the road

London-based **Wayve** pioneered world models for self-driving. **GAIA-1** (2023) was a 9-billion-parameter model trained on about 4,700 hours of UK driving video. **GAIA-2** (March 2025) generated consistent views from several cameras. **GAIA-3**, launched in December 2025 with 15 billion parameters, focused on evaluating and validating driving AI with rare, safety-critical scenarios.

**GAIA-4**, announced on 3 August 2026, goes a step further: it places Wayve's AI Driver inside the simulation, so each driving decision changes what the car "sees" next, and it can also generate radar data alongside video. Wayve calls this Simulation 2.0. The goal is commercial: after a $1.2 billion Series D in February, Wayve is preparing robotaxi trials with Uber in London.

## Google DeepMind Genie: interactive worlds

Google DeepMind is owned by Alphabet but headquartered in London, where it was founded; it builds the **Genie** family. Genie 3, shown in August 2025, was the first real-time interactive general-purpose world model. **Genie 4**, released in research preview on 27 October 2026, generates more photorealistic worlds, lets users change scenes by typing prompts mid-simulation and creates matching sound. Gemini acts as a director that plans steps and checks frames. DeepMind sees such simulators as training grounds for robots and agents, which links Genie to its Gemini Robotics models (see [part 3](/news/europe-robot-foundation-models-2026-sereact-neura-machenta-genesis-gemini-robotics/)).

## SpAItial: 3D worlds that match reality

**SpAItial**, founded by TU Munich professor and Synthesia co-founder **Matthias Niessner**, raised a $13 million seed in 2025 to build a spatial foundation model that works directly on 3D structures. By August 2026 it offered Echo-2 as a browser app with scene export and an API; **Echo-3**, announced in October, turns iPhone scans into 3D digital twins, treating reconstruction as generation guided by real data rather than free invention. Niessner says the field is where ChatGPT was for language five years ago.

## Mistral: physics instead of pixels

**Mistral AI** took another route. In May it agreed to buy **Emmi AI**, a Vienna-based physics AI company, and set up a physics AI unit working with partners such as ASML, Airbus, Safran and Siemens Energy. Its models learn from solver outputs and predict full physical fields in seconds on a single GPU, where classic simulation can take hours or days. The first public result is [Crashtral](/news/mistral-crashtral-crash-simulation-physics-model/), a model that predicts frontal car crashes, with open weights promised for January 2027.

## What to watch

The European labs cover the whole spectrum, from AMI's long-term research to Wayve's and Mistral's commercial tools. The test for 2027 is whether world models measurably improve decisions in real machines rather than producing impressive videos. AMI's first models, GAIA-4's role in Wayve's robotaxi approval and Crashtral's open release will be the clearest signals.

Continue with part 3: [Europe's robot brains](/news/europe-robot-foundation-models-2026-sereact-neura-machenta-genesis-gemini-robotics/).
