---
title: "Horizon Robotics unveils HWM-0, a robot world model trained mostly on human video"
description: "The Chinese driving-chip maker's robotics lab says its first embodied world model learned from about 107,000 hours of data, nearly all of it first-person video of people, and leads eight simulation benchmarks."
date: 2026-12-12T10:30:00+01:00
kind: news
category: robotics
region: china
tags: [Horizon Robotics, world models, embodied AI, robot foundation model, physical AI]
sources:
  - https://www.ithome.com/1/039/545.htm
  - https://technode.com/2026/12/10/horizon-robotics-unveils-hwm-0-world-model-trained-largely-on-human-video/
  - https://www.donews.com/news/detail/1/6795744.html
  - https://github.com/HorizonRobotics/HWM
logoDomain: horizon.auto
image: /images/news/horizon-hwm-0-world-model-illustration.jpg
imageAlt: "Illustration: on a dark violet background, two line-art robot arms lift a coat hanger toward a shirt, with dashed predicted paths and a stack of semi-transparent future frames"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Horizon Robotics' robot lab released HWM-0 on 9 December, a single model that understands a task, predicts physical changes and generates robot actions."
  - "About 98,000 of its roughly 107,000 training hours are first-person videos of people; 7,000 hours come from 15 types of robot and 2,200 from simulation."
  - "Horizon says HWM-0 scored highest among the compared models on eight simulation benchmarks and averaged 75.75% task progress on eight real-robot DROID tasks."
  - "All results are company-reported; the comparison models are not named."
facts:
  - label: "Company"
    value: "Horizon Robotics (Dìpíngxiàn), Beijing"
  - label: "Released"
    value: "9 December 2026"
  - label: "Training data"
    value: "≈107,000 hours (≈98,000 human video)"
  - label: "Robot types in data"
    value: "15"
  - label: "Real-robot score"
    value: "75.75% average task progress, DROID (company figure)"
  - label: "Code"
    value: "Project page on GitHub; licence not stated"
sponsored: false
---

Horizon Robotics, best known for the chips that power driver-assistance systems in Chinese cars, has moved further into robotics. On 9 December the company's robot lab released **HWM-0** (Horizon World Model), which it calls its first embodied foundation world model. The bet behind it is that robots can learn much of what they need from watching people, not just from expensive robot demonstrations.

HWM-0 brings three abilities together in one model: understanding a task, predicting how objects will change, and generating the robot's movements. Horizon says it learned from more than 100,000 hours of human, robot and simulated interaction.

## What Horizon announced

- **Data, mostly human.** About 107,000 hours in total: roughly 98,000 hours of first-person video of people doing everyday tasks, about 7,000 hours of real robot data covering 15 different robot bodies, and about 2,200 hours of simulation. Around 120 million visual question-answer pairs link language instructions to objects, places and actions.
- **One model, three branches.** The understanding, prediction and action parts exchange information through cross-modal attention. The action branch works directly from the model's internal prediction of the future, so it does not have to wait for a full predicted video before moving.
- **Shared action space.** A common representation connects human hand movements with those of different robots, while each robot keeps its own native controls. This is how human video becomes useful for machines with very different arms and grippers.
- **Demo.** In Horizon's showcase, a robot hangs a shirt: it finds the collar, holds the garment steady with one arm and slides a hanger into the neck opening with the other. Soft, deformable fabric is a classic weak spot for robots.

## The results, as reported

Horizon says HWM-0 achieved the highest task success of the models it compared on eight simulation benchmarks, covering complex tasks, new scenes, cross-task manipulation and dexterous handling. Examples include 91.35% on RoboTwin 2.0, 94.2% on LIBERO-Plus and 77.5% on DexJoCo-10, which the company says is 8.5 percentage points above the best comparison model. On eight standard real-robot tasks from the DROID benchmark, it averaged a 75.75% task-progress score, first among the models compared.

These are company figures. The announcement does not name the comparison models, and independent results are not yet available. A project page is on GitHub, but Horizon has not said which parts are open or under what licence.

## Why it matters

Data is the bottleneck of robot learning. Collecting real robot demonstrations is slow and costly, while video of people is plentiful. If world models can turn human video into reliable robot skills, the cost of teaching robots new tasks could fall sharply. Horizon is one of several Chinese companies testing that idea: earlier this week Hangzhou's Spirit AI [open-sourced Spirit v1.8](/news/spirit-ai-open-sources-spirit-v1-8-robot-foundation-model/), which it says learns more from less data.

Horizon's entry also matters because of who it is. The company already supplies driving chips to carmakers and knows how to put AI on cheap, efficient hardware. A robot foundation model gives it a path into humanoids and home robots, two areas where China is investing heavily. In Europe, the same debate runs through industrial robotics. Our analysis of [world models and physical AI](/news/world-models-physical-ai-predict-simulate-act/) explains why predicting well is not the same as being safe to act.

## What to watch

- Independent tests of HWM-0 and the names of the comparison models.
- Whether Horizon releases the weights, and under which licence.
- Whether Horizon pairs the model with its own robot chips for customers.
