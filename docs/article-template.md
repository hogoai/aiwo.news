---
# Article template for aiwo.news (news, launches, weekly and reviews)
# Copy to src/content/news/<slug>.md. The file name becomes the URL /news/<slug>/.
# Page layout: breadcrumb → badges → headline → deck (description) → byline (author, date,
# updated, reading time, share) → cover → [Verdict box for reviews] → Key takeaways → body
# → [Pros & cons for reviews] → Sources → tags | sidebar: At a glance, Tools in this story,
# More from region | Related stories.
# Rules: see EDITORIAL.md. 550–900 words of body text for news, 450–700 for reviews.

title: "Headline: who did what, in plain words"
description: "Deck, 1–2 sentences (20–300 characters). Shown under the headline, on cards and in search."
date: 2026-12-04
# updated: 2026-12-05          # set when facts change after publication
kind: news                      # news | launch | review | weekly
category: models                # models | products | robotics | industry | compute | funding | policy | research
region: china                   # china | europe | us | global
tags: [Company, Topic]
sources:                        # at least one; primary source first
  - https://example.com/announcement
tools: [deepseek]               # ids of tools in the directory, shown in the sidebar
logoDomain: example.com         # company logo on the cover
keyPoints:                      # 3–5 one-sentence takeaways
  - "What happened."
  - "The key number or fact."
  - "Why it matters."
facts:                          # 4–6 label/value pairs for the "At a glance" box
  - label: "Company"
    value: "Name, city"
  - label: "Announced"
    value: "4 December 2026"
# Reviews only:
# verdict: "One or two sentences."
# pros: ["…"]
# cons: ["…"]
sponsored: false
---

Lead paragraph: who, what, when, where, in two or three sentences.

Second paragraph: context, the most important detail or quote.

## What was announced
Bullets or a table with the concrete facts (numbers, dates, prices).

## How it works / Background
Two or three paragraphs of explanation for a general reader.

## Why it matters
The significance for China, Europe or the US, and for readers who use AI tools.

## What to watch
Two or three open questions or next dates.

<!-- Reviews use instead: How we reviewed (blockquote) · What it is · What is new ·
     Performance / In practice · Pricing (table) · Who should use it · Alternatives · Bottom line -->
