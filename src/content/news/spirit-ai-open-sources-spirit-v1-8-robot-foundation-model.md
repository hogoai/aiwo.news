---
title: "Hangzhou's Spirit AI open-sources Spirit v1.8, a robot model that learns more from less data"
description: "The embodied AI start-up says its new foundation model beat its predecessor's results with a tenth of the pretraining data and reached 40% zero-shot success on unseen household tasks."
date: 2026-12-09T10:00:00+01:00
kind: news
category: robotics
region: china
tags: [Spirit AI, Qianxun Intelligence, embodied AI, robot foundation model, open source, VLA]
sources:
  - https://roboticsandautomationnews.com/2026/12/07/spirit-ai-releases-open-source-model-to-improve-robot-learning-efficiency/108208/
  - https://interestingengineering.com/ai-robotics/spirit-ai-open-sources-spirit-v1-8
  - https://www.stcn.com/article/detail/3586134.html
  - https://www.scmp.com/tech/tech-war/article/3362923/has-chinese-physical-ai-start-manipulated-global-ranking-beat-nvidia
logoDomain: spirit-ai.com
image: /images/news/spirit-ai-spirit-v1-8-robot-learning-illustration.jpg
imageAlt: "Illustration: on a dark green background, a glowing learning curve with data points on the left and a line-art robot arm reaching with an open gripper toward stacked paper cups on the right"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Spirit AI released Spirit v1.8, an open-source embodied AI foundation model, on 7 December."
  - "The company says it achieved lower prediction error with 500 hours of pretraining data than Spirit v1.5 did with 5,000 hours."
  - "In 970 trials on unseen tasks, Spirit v1.8 reached 40.4% zero-shot success, compared with 16% for Xiaomi-Robotics-1 and 12% for π0.5, according to the company."
  - "All figures are company-reported; an earlier Spirit model's benchmark ranking was disputed this year."
facts:
  - label: "Company"
    value: "Spirit AI (Qianxun Intelligence), Hangzhou"
  - label: "Founded"
    value: "January 2024"
  - label: "Released"
    value: "7 December 2026"
  - label: "Zero-shot success"
    value: "40.4% across 970 trials (company figure)"
  - label: "Data efficiency"
    value: "500 hours vs 5,000 hours for v1.5"
  - label: "Test robot"
    value: "Moz1; also tested on a Franka arm"
sponsored: false
---

Spirit AI, a Hangzhou-based embodied AI start-up known in Chinese as Qianxun Intelligence (千寻智能), has released **Spirit v1.8**, a new open-source foundation model for robots. Published on 7 December, the model focuses on a problem that limits the whole robotics industry: real-world training data is slow and expensive to collect, so robots need to learn more from every hour of it.

The company's headline claim is about efficiency. In comparable experiments, it says, Spirit v1.8 reached a lower prediction error with **500 hours** of pretraining data than its predecessor, Spirit v1.5, achieved with **5,000 hours**.

## What was announced

- **Open-source release** of Spirit v1.8, an embodied foundation model of the vision-language-action type that turns camera input and instructions into robot movements.
- **Scaling:** under the same evaluation conditions, the model showed an approximately 25% larger scaling exponent than v1.5 — meaning performance improves faster as data grows.
- **Zero-shot tests:** on 66 new task scenarios with 194 instructions, each tried five times (970 trials in total) on the company's Moz1 robot, Spirit v1.8 succeeded 40.4% of the time. The company reports 16% for Xiaomi-Robotics-1 and 12% for π0.5 from US-based Physical Intelligence.
- **Few-shot tests:** with 20 demonstrations per task type, success rose to 62.2%, ahead of both comparison models.
- **Multi-task fine-tuning:** one model was fine-tuned on six household task categories with 100 demonstrations each.
- **Other hardware:** the model was also tried on a Franka single-arm robot, whose design differs from Moz1.

## Robots in real homes

Spirit AI showed Moz1 working in real homes rather than in a lab. In the demonstrations, the robot separated stacked paper cups, opened a crowded refrigerator, moved items out of the way, took out a bottle and closed the door with its other hand. It also charged a laptop, prepared a salad, cleaned a dining table and removed cat hair from a sofa — tasks that require combining several learned skills and adapting as the scene changes.

## How it works

Rather than simply collecting more data, Spirit AI says it focused on data quality, diversity and the mix of data used in training. Its pipeline includes automated quality control and adjusts how often different kinds of data are sampled, based on feedback from training.

That continues the approach behind Spirit v1.5, released in January. The company argued then that varied, loosely scripted demonstrations — operators moving freely around a task — teach robots more than carefully staged "clean" data. Spirit v1.5 topped the RoboChallenge real-robot benchmark at the time, and the company published its weights and inference code so others could check the result.

## Why it matters — and what to watch

Data is the main bottleneck in physical AI. Language models learned from the internet; robots have no equivalent pile of experience. Any method that gets more capability out of fewer hours of demonstrations lowers the cost of building useful home and service robots. Releasing the model openly also gives universities and smaller companies a strong base to build on, as Chinese labs increasingly compete through open-source releases.

The numbers, however, come from Spirit AI's own tests. The company's earlier Spirit v1.6 briefly took first place on the RoboArena benchmark in June before being removed after a methodology change, prompting questions about how robot models are evaluated. Independent results on shared benchmarks — and in other people's homes — will show whether Spirit v1.8 lives up to its claims.

Founded in January 2024, Spirit AI is among a fast-growing group of Chinese embodied AI companies racing to turn foundation models into robots that can handle everyday chores.
