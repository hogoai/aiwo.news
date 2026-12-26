---
title: "Europe's robot brains in 2026: Sereact, NEURA, Machenta, Genesis AI and Gemini Robotics"
description: "The race for the software that lets one robot learn many tasks. Stuttgart's Sereact plans with a world model, NEURA adds touch and memory, Machenta learns from one demonstration, Genesis AI trains with data gloves and Google DeepMind controls whole humanoids. Part 3 of our physical AI series."
date: 2026-12-26T14:20:00+01:00
kind: technology
category: robotics
region: europe
tags: [robot foundation models, vision-language-action, Sereact, Cortex 2.0, NEURA Robotics, Neuron AI, Machenta, Genesis AI, Gemini Robotics, Humanoid, KinetIQ, physical AI series]
sources:
  - https://siliconangle.com/2026/04/27/sereact-raises-110m-scale-ai-robotic-brain-expand-us/
  - https://evertiq.com/news/2026-05-11-german-ai-robotics-firm-sereact-raises-110-million
  - https://tech.eu/2026/07/20/zalando-joins-sereacts-116m-series-b-to-accelerate-ai-powered-warehouse-automation/
  - https://www.implicator.ai/neura-robotics-neuron-ai-touch-sound-memory/
  - https://magica.com/news/neura-robotics-neuron-ai-multimodal-foundation-model
  - https://aifundingtracker.com/machenta-raises-40m-seed-to-teach-robots-new-tasks-froma-single-demonstration/
  - https://thebridge.jp/2026/10/machenta-seed-40m-instant-robot-learning
  - https://www.citybiz.co/?p=936034
  - https://fourweekmba.com/ai-nvidia-backed-genesis-ai-gets-500m-at-3-5b-4-8x-its-seed/
  - https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/
  - https://www.therobotreport.com/google-deepmind-says-gemini-robotics-2-enables-full-body-control/
  - https://www.therobotreport.com/humanoid-takes-seven-month-path-to-hmnd-01-alpha/
tools: [gemini]
logoDomain: aiwo.news
image: /images/news/europe-robot-brains-plan-and-try-illustration.jpg
imageAlt: "Illustration: a robot arm above a box of parts, with several dotted candidate trajectories fanning out from its gripper, each scored for stability and risk, and one path highlighted as the chosen plan"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Robot foundation models aim to give any robot body a general 'brain' that learns new tasks from instructions and demonstrations instead of hand-written code."
  - "Stuttgart's Sereact raised $110 million in April for Cortex 2.0, which tests candidate movements against a learned world model before acting; it reports one billion picks with one human intervention per 53,000."
  - "NEURA Robotics launched Neuron AI on 14 October, a model that combines vision with touch, sound and memory across five robot types."
  - "London's Machenta ($40 million seed) trains entirely in simulation and teaches robots a task from one demonstration; Genesis AI ($500 million) collects training data with gloves that mirror robot hands."
  - "Google DeepMind's Gemini Robotics 2, from the London-headquartered lab, controls a humanoid from feet to fingertips."
facts:
  - label: "Most deployed"
    value: "Sereact Cortex: 200 systems, 1bn picks"
  - label: "Multisensory model"
    value: "NEURA Neuron AI (Oct 2026)"
  - label: "Simulation-only"
    value: "Machenta, $40m seed (London)"
  - label: "Largest round"
    value: "Genesis AI, $500m Series A"
  - label: "Big-lab model"
    value: "Gemini Robotics 2 (DeepMind)"
  - label: "Series"
    value: "Part 3 of 4"
sponsored: false
---

A traditional industrial robot does one job very well, because engineers program every movement. The new goal is a **robot foundation model**: one model that understands camera images and instructions, works on many robot bodies, and learns new tasks quickly. Most are vision-language-action (VLA) models, and several now add a small world model to predict the result of an action before taking it (see [part 2](/news/europe-world-models-2026-ami-labs-wayve-gaia-deepmind-genie-spaitial/) on world models).

Europe has a strong group of companies in this race. Here are the five most important, plus one to watch.

## Sereact: plan first, then try

Stuttgart-based **Sereact** builds no robots; it sells only the model that runs on them, from single arms to humanoids. It raised a $110 million Series B led by Headline in April 2026, and Zalando joined in July, bringing the round to $116 million.

Its **Cortex 2.0** combines a VLA model with a world model. Before moving, the system generates several candidate movements from the robot's current state, runs them against a learned model of physics and object behaviour, and scores each for stability, risk and efficiency. Sereact calls this a shift from "try and see" to "plan and try". Its advantage is real data: the company reports 200 systems in operation, one billion picks and only one remote human intervention per 53,000 picks, with every success and failure fed back into the model.

## NEURA Robotics: touch, sound and memory

**NEURA Robotics** in Metzingen builds both robots and models. On 14 October it launched **Neuron AI**, a perception-language-action model that combines vision with touch, audio, the robot's own state, language and memory. NEURA says it trains the model on real robot data, human demonstrations and simulation, and that it covers five robot types, including generations 3 and 4 of its 4NE1 humanoid, and runs locally without a cloud connection. Through its Neuraverse platform, a skill learned by one robot can be shared with others. NEURA previously used Nvidia's GR00T models; Neuron AI is its own. We cover NEURA's hardware in [part 4](/news/europe-humanoids-factory-robots-2026-neura-agile-robots-humanoid-robco/).

## Machenta: one demonstration is enough

**Machenta** is a London spin-off of Imperial College's Robot Learning Lab, led by Professor **Edward Johns** and his former PhD student Vitalis Vosylius. On 27 October it announced a $40 million seed round co-led by Creandum and Union Square Ventures, which Imperial calls the largest seed for a UK robotics start-up.

Its approach runs against the industry trend. While others pay people to teleoperate robots or film household chores to collect data, Machenta trains its model entirely in simulation. According to Creandum, the team's research taught a robot 1,000 everyday tasks in under 24 hours from a single demonstration each. The company has 11 employees and no product yet.

## Genesis AI: learning from human hands

**Genesis AI**, based in Paris and San Carlos, California, raised a $500 million Series A on 17 November at a $3.5 billion valuation. Premji Invest, Khosla Ventures and Eclipse led the round, with Nvidia and AMD among the backers. Founded by Zhou Xian and Théo Gervet, it builds a general-purpose robot called Eno and collects training data with a glove that maps one-to-one between the human hand and the robot hand, turning human skill directly into robot data. Initial deployments target manufacturing and logistics.

## Gemini Robotics 2: the big-lab benchmark

**Google DeepMind**, headquartered in London, develops the Gemini Robotics models with teams in Europe and the US. **Gemini Robotics 2**, released on 30 July 2026, controls a humanoid's legs, torso, arms and fingers with a single learned policy, where earlier versions handled only the upper body. The family has three parts: the VLA model, Gemini Robotics ER 2 for reasoning and planning (available to developers in Google AI Studio), and an on-device model that DeepMind says adapts to a new robot body with a few hours of data. It sets the bar European start-ups are measured against.

## One to watch: Humanoid's KinetIQ

London's **Humanoid** develops **KinetIQ**, an AI framework that orchestrates fleets of its HMND 01 robots, and uses Nvidia's Isaac Sim to train in simulation first. Its hardware story is in part 4.

## Comparison

| Company | Base | Model | Data strategy | Business model |
|---|---|---|---|---|
| Sereact | Stuttgart | Cortex 2.0 (VLA + world model) | Real customer deployments | Software for any robot |
| NEURA | Metzingen | Neuron AI | Real data, demos, simulation | Robots + platform |
| Machenta | London | Instant robot learning | Simulation only | Research stage |
| Genesis AI | Paris / California | GENE models | Data gloves, human skill | Own robot (Eno) |
| Google DeepMind | London / US | Gemini Robotics 2 | Mixed, multi-robot | Models for partners |

## The open question

Every company claims its data strategy is the right one: real deployments, simulation, or human demonstrations. 2027 should show which approach scales. Sereact has the most field data; Machenta has the boldest bet; NEURA and Genesis combine models with their own hardware.

Continue with part 4: [humanoids and factory robots](/news/europe-humanoids-factory-robots-2026-neura-agile-robots-humanoid-robco/).
