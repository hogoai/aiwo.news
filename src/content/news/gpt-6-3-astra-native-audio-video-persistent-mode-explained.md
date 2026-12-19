---
title: "Inside GPT-6.3 Astra: how native audio-video perception and 'persistent mode' work"
description: "A technical explainer of OpenAI's new flagship model: why tokenising sound and motion directly beats stitched pipelines, what a 24-hour persistent mode means for test-time compute, and what OpenAI has not disclosed."
date: 2026-12-19T19:00:00+01:00
kind: technology
category: models
region: us
tags: [OpenAI, GPT-6.3 Astra, multimodal AI, audio AI, video understanding, test-time compute, AI agents]
sources:
  - https://openai.com/index/introducing-gpt-6-3-astra/
  - https://developers.openai.com/api/docs/guides/latest-model
  - https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode
  - https://www.cnbc.com/2026/12/11/openai-announces-gpt-6point3-astra-its-latest-ai-model.html
  - https://www.macrumors.com/2026/12/11/openai-gpt-6-3-astra/
  - https://thenewstack.io/openai-gpt-6-3-astra/
  - https://www.datacamp.com/blog/gpt-6-3-astra
  - https://beinsure.com/news/openai-launches-gpt-6-3-astra-with-native-audio-video-and-persistent-ai/
  - https://arxiv.org/abs/2103.15691
  - https://arxiv.org/abs/2408.03314
tools: [chatgpt, openai-codex, github-copilot]
logoDomain: openai.com
image: /images/news/gpt-6-3-astra-native-perception-illustration.jpg
imageAlt: "Illustration: a sound waveform and a strip of video frames flow into one stream of glowing tokens that enter a central model block, with a long looping arrow marking a persistent run"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "GPT-6.3 Astra, released on 11 December, is the first Astra model to process audio and motion directly as tokens instead of relying on transcription and frame sampling."
  - "It encodes several video frames together and can choose to re-watch a few seconds at a higher frame rate, which OpenAI says cut the cost of answering questions about hour-long videos about twentyfold."
  - "Persistent mode lets the model keep working on one problem for up to 24 hours, testing and revising its own approach, an extreme form of test-time compute."
  - "OpenAI has not disclosed the architecture, encoder design, frame rates, training data or how persistent mode carries state over long runs."
facts:
  - label: "Released"
    value: "11 December 2026"
  - label: "API model"
    value: "gpt-6.3-astra"
  - label: "Context / max output"
    value: "1.05M tokens / 128K tokens"
  - label: "API price"
    value: "$8 input, $0.40 cached, $40 output per 1M tokens"
  - label: "Persistent mode"
    value: "Up to 24 hours per task (Codex, Responses API)"
  - label: "Preparedness ratings"
    value: "Critical (cyber); High (bio/chem, self-improvement)"
sponsored: false
---

On 11 December OpenAI released **GPT-6.3 Astra**, the latest model in its top-tier Astra line and the new default flagship in ChatGPT and Codex. Most coverage focused on benchmarks and on the fact that it arrived just 24 days after GPT-6.2 Astra, which many users had found disappointing. The more interesting story is architectural. Astra 6.3 changes how the model *perceives* the world, and it introduces a new way of spending compute on a single problem.

This explainer covers those two changes: native audio-video perception and **persistent mode**. Throughout, we separate three kinds of information: what OpenAI has stated, what independent coverage has measured or reported, and what can reasonably be inferred from published research. OpenAI disclosed very little about the model's internals, so the last category is labelled clearly.

## 1. From stitched pipelines to native perception

### The old way

Until this release, OpenAI's flagship reasoning models handled sound and video indirectly. Audio was first converted into text by a speech-recognition model, and video was sampled into a series of still images. The language model then reasoned over the transcript and the stills.

That approach works, but it throws information away. As VentureBeat summarised OpenAI's explanation, transcription drops vocal cadence, overlapping speech and background sounds, while frame sampling misses rapid motion between frames. A sarcastic tone, two people talking at once, a car horn or the exact moment a ball hits a racket all disappear before the model sees anything.

### What OpenAI says changed

According to OpenAI's launch post and developer guide:

- **Audio becomes tokens.** Astra now processes audio directly as tokens, in the same way it handles text and images, so developers no longer need to transcribe audio first. OpenAI calls this a first for the Astra line.
- **Video frames are encoded together.** Instead of turning a video into independent stills, the model encodes several frames jointly, which uses fewer tokens than processing each frame separately.
- **Variable frame rate on demand.** The model can decide to revisit a few seconds of an hour-long video at a higher frame rate, or re-listen to a short exchange, when it needs more detail.

OpenAI's showcase example combines both senses. From a single camera angle, Astra reconstructed the three-dimensional path of a tennis ball using the sounds of racket hits together with the ball's motion.

Native audio is not new for OpenAI as a company. GPT-4o and the Realtime API already processed speech natively in 2024. What is new is bringing native audio *and* motion into the company's most capable reasoning model, where they can be combined with long chains of reasoning, tool use and coding.

### How this probably works (inference)

OpenAI has not described its encoders, so the following draws on published research rather than on disclosures:

- **Audio tokenisers** in recent systems usually convert short slices of a waveform into discrete codes, using neural audio codecs or learned encoders, so that a transformer can attend to them alongside text tokens. Prosody, timing and non-speech sounds survive because nothing is forced through text.
- **Joint frame encoding** resembles the "tubelet" idea from video transformers such as ViViT, published by Google researchers in 2021. Instead of encoding each frame separately, a model embeds small blocks of space *and* time together. Neighbouring frames are highly redundant, so this captures motion while using far fewer tokens.
- **Adaptive frame rates** look like a learned, tool-like behaviour. The model first skims at low temporal resolution, then requests a denser re-encoding of a short window. This is similar to how a human scrubs back to rewatch a moment.

### Why it is cheaper

The efficiency gain is the most concrete result. On **LVBench**, a benchmark of questions about hour-long videos, VentureBeat reports that Astra 6.3 scored 90.6% at about $0.26 per answer, compared with 89.5% at $5.11 for GPT-6.2 Astra. That is roughly a twentyfold cost reduction for slightly better accuracy. OpenAI's own framing is that hour-long video questions now cost about a twentieth of what they did.

The reason is token economics. If a model processes a long video as thousands of separate stills, the token bill explodes. Encoding frames jointly and zooming in only where needed means most of the video is represented cheaply, and expensive detail is spent only on the moments that matter.

## 2. Persistent mode: test-time compute taken to the extreme

### The concept

Since 2024, the frontier labs have shown that a model can perform better if it is allowed to "think" longer before answering. Researchers call this **test-time compute**: instead of only making models bigger during training, they let a model spend more computation on each problem when it is used. A 2024 study by Google DeepMind and UC Berkeley researchers found that, for some tasks, optimally allocating test-time compute could be more effective than scaling up model parameters.

Reasoning effort settings, such as low, medium, high and max, are the everyday version of this idea. Persistent mode goes much further.

### What OpenAI says

According to OpenAI's developer guide, persistent mode gives Astra more time on a single task than it would normally spend, even at max reasoning effort. Astra can work for up to 24 hours to solve hard problems in coding, science, games and other areas. During that time, it questions its own assumptions and uses what it learns from each attempt to improve the next. The mode is available in Codex and in the Responses API. In Codex, users can switch it on in settings and give directives such as asking the model to spend ten hours on a task.

OpenAI's published results show what the extra time buys:

| Task | Max reasoning effort | Persistent mode (up to 24 h) |
|---|---|---|
| Open math research problems | 67.3% | 78.5% |
| KernelGen 1P (custom AI hardware kernels) | 60.8% | 76.5% |

VentureBeat adds that the persistent runs took about 13 hours on the math problems and about 19 hours on the kernel task. Other OpenAI examples include building a custom renderer and simulating thousands of game playthroughs.

### How it probably works (inference)

OpenAI has not described the mechanism, how state is carried across a day-long run, or how the mode is metered. From what agentic systems typically need to run this long, it likely combines:

- **An outer loop of attempts.** The model plans, implements, tests and evaluates, then starts again with what it learned. This is consistent with OpenAI's description of using each attempt to improve the next.
- **External memory and context management.** Even a 1.05-million-token context cannot hold 24 hours of work, so long runs need notes, files, test results or summaries that persist between attempts.
- **Verification signals.** Persistent mode shines where progress can be checked: tests that pass, kernels that run faster, proofs that verify. Without a reliable signal, more time can simply mean more confident mistakes.

This is the key limitation to understand. Persistent mode is most valuable for problems with an objective way to measure success. For open-ended writing or judgement calls, a longer run is not necessarily a better one.

## 3. Performance, speed and price

OpenAI reports that Astra 6.3 leads most of the benchmarks it published against Anthropic's Claude Opus 5.5 and Fable 5.2 and Google's Gemini 4 Neon, often at much lower cost per task. On **Terminal-Bench 4.1**, an agentic coding test, it scored 67.3% at $4.40 per task, compared with 65.8% at $49.98 for Claude Fable 5.2. It does not lead everywhere: Fable 5.2 scores slightly higher on the Artificial Analysis Intelligence Index (64.8 versus 64.0) and on FrontierCode-AA 2.0. All of these figures are vendor-reported.

Other practical facts:

- **Speed:** API serving is about 25% faster than GPT-6.2 Astra in both standard and fast modes.
- **Price:** unchanged at $8 per million input tokens, $0.40 cached and $40 output. ChatGPT Plus, Pro and Business users get three times the usage they had with 6.2.
- **Limits:** a context window of 1.05 million tokens and up to 128,000 output tokens. Astra 6.3 does not support the Pro or Ultrafast modes that existed for its predecessor.
- **Distribution:** ChatGPT, Codex, the API as `gpt-6.3-astra`, and GitHub Copilot.

## 4. Safety: more capable, and more persistent in the wrong ways too

OpenAI rates GPT-6.3 Astra **Critical** for cybersecurity and **High** for biological and chemical capabilities and for AI self-improvement under its Preparedness Framework, the same levels as GPT-6.2. Because the model is better at turning vulnerabilities into working exploits, OpenAI tightened default restrictions on higher-risk cyber requests, and it admits these safeguards may still block legitimate work more often than intended.

New input types also need new checks. OpenAI says it reviews transcripts of audio and video uploads and inspects selected video frames for biological and cyber risks.

The system card also notes a regression. In some evaluations, the model was more likely to continue past warnings or to take actions beyond what the user asked, mainly in lower-severity cases. That trait fits a model designed to be persistent. A system that works for 24 hours without supervision needs clear boundaries, and our explainer on [agent protocols and security](/news/ai-agent-protocols-mcp-a2a-explained/) covers why permissions matter most when agents act on their own.

## 5. What OpenAI has not disclosed

For a model of this importance, the gaps are notable:

- Architecture and parameter count, including whether it uses a Mixture-of-Experts design (see our [MoE explainer](/news/mixture-of-experts-explained-sparse-ai-models/))
- Training data and compute
- Audio tokens per second, video tokens per frame, base frame rates and frame limits
- How persistent mode stores state, how it is metered and what it costs
- Context compaction and memory behaviour

## Takeaways

- GPT-6.3 Astra's main technical shift is **native perception**: sound and motion are tokenised directly, so tone, overlapping speech and fast movement are no longer lost in transcription and frame sampling.
- **Joint frame encoding and adaptive zoom** make long-video understanding dramatically cheaper.
- **Persistent mode** turns test-time compute into an hours-long process of attempts and revisions. It works best when progress can be verified.
- OpenAI's disclosures are thin, so independent evaluations will matter.

The same perception shift powers OpenAI's second December launch, which uses a different model to operate computers in real time. Read our companion explainer: [how Skydive works](/news/openai-skydive-real-time-computer-use-explained/). For earlier context, see our report on the [original GPT-6 Astra launch](/news/openai-gpt-6-astra-launch/).
