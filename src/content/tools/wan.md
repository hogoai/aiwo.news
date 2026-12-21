---
name: "Wan"
tagline: "Alibaba's video model family: open Wan 2.x and 30-second Wan3.0"
description: "Alibaba Tongyi Lab's video generation models, from open-source Wan 2.1 and 2.2 to Wan3.0, which makes 30-second clips with audio."
website: https://wan.video
company: "Alibaba (Tongyi Lab)"
country: China
region: china
category: video
subcategory: video-generators
pricing: freemium
platforms: [web, api]
tags: [Wan, Wanxiang, Alibaba, China, AI video, open source]
updated: 2026-12-05
added: 2026-12-05T00:46:51+01:00
founded: "2025 (first open model)"
headquarters: "Hangzhou, China"
startingPrice: "Open models free; Wan3.0 API from $0.05 per second"
openSource: true
sponsored: false
bestFor:
  - "Developers who want to self-host an open video model"
  - "Long single-take clips up to 30 seconds"
  - "Turning documents, slides or web pages into video"
  - "Businesses building on Alibaba Cloud"
features:
  - name: "Wan3.0"
    description: "Generates 2–30 second clips at up to 1080p with matching audio, generally available since 24 August 2026."
  - name: "Document and web input"
    description: "Wan3.0 accepts PDFs, slide decks, spreadsheets and web pages as references and turns them into video."
  - name: "Multimodal references"
    description: "Combine text, images, audio and video references to control the result."
  - name: "Open Wan 2.x models"
    description: "Wan 2.1 and 2.2 are released under Apache 2.0 and widely used in ComfyUI workflows."
  - name: "Aspect ratios"
    description: "Supports 16:9, 9:16, 1:1, 4:3 and 3:4, plus an adaptive mode."
  - name: "Alibaba Cloud access"
    description: "Available through Model Studio and Qwen Cloud as wan3.0-video, and on third-party platforms."
useCases:
  - title: "Report to video"
    description: "Turn a slide deck or PDF into an explainer video."
  - title: "Ad spots"
    description: "Generate a 30-second ad in one continuous take."
  - title: "Local production"
    description: "Run open Wan 2.2 on your own GPUs for full control."
  - title: "App integration"
    description: "Add video generation via the Alibaba Cloud API."
plans:
  - name: "Open models"
    price: "Free"
    notes: ["Wan 2.1 and 2.2 under Apache 2.0", "Your own hardware costs"]
  - name: "Wan3.0 API 480p"
    price: "$0.05 per second"
    notes: ["$1.50 for a 30-second clip"]
  - name: "Wan3.0 API 720p"
    price: "$0.10 per second"
    notes: ["$3 for a 30-second clip"]
  - name: "Wan3.0 API 1080p"
    price: "$0.20 per second"
    notes: ["$6 for a 30-second clip"]
pricingNote: "Alibaba Cloud API prices in USD at launch, before tax. The consumer site wan.video is planned as a members-only service. Checked December 2026."
pros:
  - "Open Wan 2.x models are free to use and modify"
  - "Wan3.0 makes unusually long 30-second clips"
  - "Unique document and web-page input"
  - "Competitive per-second API pricing"
cons:
  - "Wan3.0 weights are closed, unlike earlier versions"
  - "Self-hosting open models needs strong GPUs"
  - "Consumer access is limited compared with app-first rivals"
gettingStarted:
  - "Try Wan3.0 through Alibaba Cloud Model Studio or a partner platform."
  - "Start with a short text or image prompt at 480p."
  - "Add a document or web page as a reference."
  - "Increase resolution once you like the result."
  - "For self-hosting, download Wan 2.2 from Hugging Face or ModelScope."
audiences:
  - name: "Developers and researchers"
    description: "People working with open video models."
  - name: "Marketing and media teams"
    description: "Teams producing longer AI clips and explainers."
  - name: "Alibaba Cloud customers"
    description: "Companies already using Qwen and Model Studio."
faq:
  - q: "Is Wan open source?"
    a: "Wan 2.1 and 2.2 are open under Apache 2.0. Wan3.0, released in August 2026, is closed and available only through APIs."
  - q: "How long can Wan3.0 videos be?"
    a: "From 2 to 30 seconds, at 480p, 720p or 1080p, with audio."
  - q: "How much does Wan3.0 cost?"
    a: "At launch, Alibaba charged $0.05 per second at 480p, $0.10 at 720p and $0.20 at 1080p."
  - q: "Is Wan the same as Tongyi Wanxiang?"
    a: "Yes. Wan is the international name of Alibaba's Tongyi Wanxiang image and video models."
alternatives: [kling, hailuo-ai, vidu, pixverse]
sources:
  - https://www.zawya.com/en/press-release/companies-news/alibaba-unveils-wan3-0-with-twice-as-long-video-outputs-from-a-richer-variety-of-inputs-427927
  - https://thenextweb.com/news/alibaba-wan3-video-model-after-share-sale
  - https://eweek.com/news/alibaba-wan3-ai-video-documents-apac-china/
  - https://propakistani.pk/2026/08/24/alibaba-launches-wan-3-0-ai-video-model-after-raising-10-billion/
  - https://openrouter.ai/alibaba/wan-3.0
---

Wan (Tongyi Wanxiang) is Alibaba's family of image and video generation models, developed by its Tongyi Lab in Hangzhou. Wan became famous among developers in 2025, when Alibaba released Wan 2.1 and then Wan 2.2 as open-source models under the Apache 2.0 licence. They quickly became some of the most used open video models, especially in ComfyUI workflows.

The current flagship is Wan3.0. It entered public beta on 6 August 2026 and became generally available on 24 August. It generates single-take clips from 2 to 30 seconds, twice as long as Wan 2.7, at up to 1080p with matching audio. Besides text, images, audio and video, it accepts documents, slide decks and web pages, so users can turn a report into a video.

Wan3.0 marks a strategy change: its weights are closed, and Alibaba sells it through Model Studio and Qwen Cloud at $0.05 to $0.20 per second depending on resolution. The consumer site wan.video is planned as a members-only service.

Creators looking for a simple consumer app may prefer Kling or Hailuo; developers wanting full control can still use the open Wan 2.x models.
