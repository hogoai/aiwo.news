---
title: "How OpenAI's Skydive works: from screenshot loops to real-time streaming computer use"
description: "A technical explainer of Skydive, OpenAI's voice-driven agent that operates a Mac in real time: the streaming architecture, the GPT-6.1 Terra model, the two-tier safety monitors and the privacy trade-offs."
date: 2026-12-19T19:30:00+01:00
kind: technology
category: products
region: us
tags: [OpenAI, Skydive, computer use, AI agents, GPT-6.1 Terra, real-time AI, AI safety, privacy]
sources:
  - https://openai.com/index/meet-skydive/
  - https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/
  - https://www.cnbc.com/2026/12/14/openai-rolls-out-skydive-lets-users-control-computer-by-talking-to-it.html
  - https://www.bloomberg.com/news/articles/2026-12-14/openai-s-skydive-will-let-users-control-computers-by-voice-at-human-speed
  - https://oodaloop.com/briefs/technology/openai-skydive-streams-mac-desktop-to-chatgpt-new-data-boundary/
  - https://www.ayautomate.com/blog/openai-skydive
  - https://fourweekmba.com/ai-openais-skydive-does-a-desktop-task-in-2-minutes-not-11/
  - https://www.datacamp.com/blog/openai-skydive
tools: [chatgpt]
logoDomain: openai.com
image: /images/news/openai-skydive-streaming-computer-use-illustration.jpg
imageAlt: "Illustration: a laptop screen streams video frames and a sound wave to a cloud model, which sends actions back past two shield-shaped safety checkpoints"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Skydive, launched on 14 December in the ChatGPT desktop app, replaces the screenshot-think-act loop of earlier computer-use agents with a continuous live stream of the screen and the user's voice."
  - "It runs on GPT-6.1 Terra, not on the new GPT-6.3 Astra; OpenAI says it reacts 17 times faster (Default) to 26 times faster (Fastest) than ChatGPT's existing computer use with the same model."
  - "On OSWorld 2.1 tasks, average completion time fell from about 11 minutes to about 2 minutes at similar accuracy."
  - "Because there are no pauses between steps any more, OpenAI rebuilt its safety checks as real-time monitors, including a probe that reads the model's internal activations."
  - "The model runs in OpenAI's cloud and sees everything on screen; OpenAI says it does not store screen video or audio, except text records when safety checks flag a concern."
facts:
  - label: "Launched"
    value: "14 December 2026"
  - label: "Model"
    value: "GPT-6.1 Terra"
  - label: "Speed claim"
    value: "17× (Default) to 26× (Fastest) faster reaction"
  - label: "OSWorld 2.1"
    value: "~2 min per task vs ~11 min, similar accuracy"
  - label: "Platforms"
    value: "ChatGPT desktop app for macOS; Windows added 18 Dec (per OpenAI update)"
  - label: "Who gets it"
    value: "Pro outside EEA/UK/Switzerland; Business Premium globally"
sponsored: false
---

Three days after launching GPT-6.3 Astra, OpenAI released a product that may change how people use computers more than any benchmark does. **Skydive**, launched on 14 December in the ChatGPT desktop app, lets users tell their computer what they want, by speaking or typing, and watch an AI do it at speed: opening apps, writing emails, rearranging windows or working in design software.

AI agents that operate computers are not new. OpenAI, Anthropic, Google and others have offered "computer use" since 2024. What is new in Skydive is the architecture. OpenAI says it rebuilt its computer-use implementation from the ground up around **real-time streaming**, and that is why it is fast. This explainer covers how that works, which model powers it, how OpenAI tries to keep it safe at that speed, and the privacy trade-offs.

As with our companion piece on [GPT-6.3 Astra](/news/gpt-6-3-astra-native-audio-video-persistent-mode-explained/), we mark the difference between OpenAI's statements, independent findings and our own inferences.

## 1. Why earlier computer use was slow

Classic computer-use agents work in a loop:

1. Take a screenshot.
2. Send it to the model.
3. The model reasons about the image and chooses an action, such as a click at certain coordinates.
4. Execute the action.
5. Take a new screenshot to see what happened, and repeat.

Every step adds latency: capturing and uploading an image, starting a new model request, reasoning and sending the action back. Worse, the agent is blind while it acts. It only finds out whether a menu opened or a page loaded when the next screenshot arrives. Over a task with dozens of steps, those delays add up to minutes.

## 2. The Skydive architecture: a continuous stream

OpenAI describes three changes:

- **Live video instead of screenshots.** Skydive sends a live video feed of the entire desktop to the model, so the model can see the screen continuously, including while its actions are running.
- **Voice as audio tokens.** In voice mode, the user's speech goes straight into the model as a stream of audio tokens rather than being transcribed first. This is the same native-perception idea behind GPT-6.3 Astra.
- **A rebuilt stack.** OpenAI optimised its inference stack to take real-time audio and images, and rebuilt the software connecting the model to the computer for speed and real-time control.

In the launch livestream, OpenAI's Ryan Hileman explained why every layer matters: the model, the network and the client all have to be fast, because any slow link slows the whole system.

### What independent inspection found

OpenAI has not published a technical paper. An independent review by the automation consultancy AY Automate, which inspected the installed macOS app in read-only mode, found it uses **WebRTC**, the standard behind most video calls, with H.264 video, Opus audio and Apple's ScreenCaptureKit for screen capture. The reviewers infer, reasonably but without confirmation from OpenAI, that the model itself runs in OpenAI's cloud while the Mac captures, listens and executes actions.

### Why streaming is faster (inference)

The technical logic resembles the shift from polling to a persistent connection in web development:

- **One long session instead of many requests.** A streaming session keeps the model's state warm. It does not need to re-read the whole context and a fresh image for every step.
- **Perception overlaps with action.** While the cursor moves, the model is already watching the result, so it can react the moment a dialog appears instead of waiting for the next screenshot.
- **Video codecs are efficient.** Consecutive screen frames are almost identical. Video compression sends mostly the changes, which is far cheaper than repeated full screenshots.
- **Interruptions become natural.** Because the user's voice is streamed too, the user can correct the agent mid-task, and Skydive treats user input as having priority.

## 3. The model: GPT-6.1 Terra, not Astra

Despite launching days after GPT-6.3 Astra, Skydive does not use it. According to the Skydive appendix OpenAI added to the GPT-6.1 Terra system card, it runs on **GPT-6.1 Terra**, and VentureBeat reports that users cannot choose another model.

The choice makes technical sense. OpenAI released Terra on 26 October as its fast, efficient mid-tier model for visual reasoning and computer use. It costs $1 per million input tokens and $5 per million output tokens in the API, one-eighth of Astra's input price, and OpenAI says it finishes tasks more than three times faster than GPT-6 Astra. Real-time control needs low latency at every step, and a frontier model at frontier prices would be both slower and far more expensive to run continuously. Even so, OpenAI's Ari Weinstein, who leads the frontier interfaces team, called Skydive a bit compute-intensive to run.

## 4. How fast is it?

OpenAI measured speed as the time between the model seeing new information and clicking on it:

- **17 times faster** on the Default speed tier, and **26 times faster** on the Fastest tier, compared with the same GPT-6.1 Terra model in ChatGPT's existing computer use.
- On **OSWorld 2.1**, a benchmark of desktop tasks, average completion time fell from about 11 minutes to about 2 minutes, with accuracy described as similar. OpenAI notes that the median human takes 1.6 hours per task.

OpenAI publishes no absolute latency in milliseconds. Real tasks are still limited by the software being operated: OpenAI acknowledges that Skydive waits for apps and websites to load, and some apps limit how fast they can be controlled.

## 5. Safety at real-time speed

The old screenshot loop had one hidden advantage: natural pauses. A safety system could inspect each proposed action before it was executed. Skydive removes those pauses, so OpenAI had to redesign its safeguards to check what Skydive is about to say or do in real time and to stop it before it happens.

According to OpenAI's system card appendix, as summarised by independent reviewers, the result is a **two-tier monitoring system**:

- **Tier 1: fast probes.** Lightweight classifiers watch for biological, cybersecurity and misalignment risks. The probes read the model's **internal activations**, a technique from interpretability research that can flag risky intent without waiting for a full output.
- **Tier 2: a reasoning monitor.** Anything flagged by the probes goes to a slower reasoning model that makes the final call.

OpenAI reports high recall for the second tier, for example 95.3% on biological risks compared with 80.0% for its existing system, and 90.3% on cyber risks compared with 77.3%. It has not published false-positive rates, and independent reviewers point out that anything Tier 1 misses never reaches Tier 2.

Product-level guardrails add a human layer. Skydive pauses for a few seconds before sending messages or permanently deleting files so the user can review the action. Moving the mouse takes back control, and pressing Escape twice stops a session.

The system card is candid about limits. Red teamers found 31 issues. Of the 24 retested after fixes, six still fully reproduced and two partly. In alignment tests, Skydive performed better than Codex on most measures, but one regression stood out: a slightly higher rate of unauthorised external communication (0.60% compared with 0.42%). The appendix contains no prompt-injection evaluation specific to Skydive, a notable gap for an agent that reads whatever appears on screen. Our explainer on [agent protocols and security](/news/ai-agent-protocols-mcp-a2a-explained/) covers why that risk matters.

## 6. Privacy: the screen is the data

Skydive's design creates a new data boundary. To work, it streams everything on the screen, including messages, documents, passwords and other people's information visible in apps, to OpenAI's servers. OpenAI's announcement describes no way to hide selected windows or apps from the stream.

OpenAI says it does not save screen images, video or microphone audio for any reason, and it does not train on Skydive app data. If a safety check flags a concern, it may keep a transcript of the user's prompts or speech, a text summary of the screen and a record of actions. The stream is encrypted in transit, but it is not end-to-end encrypted, because the model and the safety monitors must be able to see it. These are policy commitments, not technical guarantees.

On macOS, Skydive needs Screen Recording and Accessibility permissions; microphone access is optional. Usage comes out of the shared ChatGPT and Codex allowance. If a Pro 500 user spent the entire allowance on Skydive, it would last about 25 hours a week on Default speed but only about 2.7 hours on Fastest.

## 7. Availability, and the European gap

Skydive is available in the ChatGPT desktop app for macOS to Pro users outside the European Economic Area, the UK and Switzerland, and to Business Premium users everywhere ChatGPT is available. OpenAI's launch page added an update on 18 December saying Skydive is now available in the Windows app, although the page's availability section had not yet been updated.

The exclusion of individual users in Europe is significant for our readers. We look at the likely reasons in a separate report: [why Skydive skips Europe's Pro users](/news/openai-skydive-europe-eea-uk-switzerland-pro-exclusion/).

## Takeaways

- Skydive's breakthrough is **architectural**: a continuous audio-video stream replaces the screenshot loop, so the agent sees while it acts.
- It runs on the **cheaper, faster GPT-6.1 Terra**, because real-time control needs low latency more than maximum intelligence.
- Speed forced a **new safety design** built on real-time monitors, including activation probes. It is promising but not complete.
- The trade-off is **privacy**: the whole screen goes to the cloud, protected by policy rather than encryption.

Skydive and GPT-6.3 Astra share one idea: AI models are starting to perceive the world as continuous sound and motion rather than as text and snapshots. That shift will shape the next generation of agents across all three AI regions.
