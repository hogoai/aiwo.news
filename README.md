# aiwo.news

English-language news and tool guides on the AI industry in China, Europe and the US.
Built with [Astro](https://astro.build), hosted free on GitHub Pages.

## How publishing works

1. Each article or tool is one Markdown file:
   - articles (news, reviews, weekly roundups) → `src/content/news/`
   - tools → `src/content/tools/`
2. New content arrives as a **pull request**. GitHub Actions builds it to check every required field.
3. Merge the PR → the site rebuilds and goes live in 1–2 minutes.

## Article template

```markdown
---
title: "Headline"
description: "One- or two-sentence summary (20–300 characters)."
date: 2026-12-03
kind: news            # news | review | weekly
category: models      # models | products | funding | policy | research
region: china         # china | europe | us | global
tags: [DeepSeek, open source]
sources:
  - https://example.com/original-report
tools: [deepseek]     # optional: ids of related tool pages
sponsored: false      # true → "Sponsored" label
draft: false          # true → not published
---

Article body in Markdown.
```

## Tool template

```markdown
---
name: Tool name
description: "One-line pitch (20–200 characters)."
website: https://example.com
company: Company
country: China
region: china         # china | europe | us
category: video       # chat | video | image | audio | writing | coding | productivity | education
pricing: freemium     # free | freemium | paid
platforms: [web, ios] # web | mac | windows | ios | android | api
tags: [Company]
updated: 2026-12-03   # date the facts were last checked
sponsored: false
---

Short description, what it's good for.
```

The file name becomes the URL: `src/content/tools/kling.md` → `/tools/kling/`.

## Site structure

| URL | Content |
|---|---|
| `/` | Home: latest news, reviews, weekly, tools |
| `/news/` and `/news/<slug>/` | All news and article pages |
| `/region/china/`, `/region/europe/`, `/region/us/` | Region pages |
| `/category/<category>/` | Topic pages |
| `/tags/` and `/tags/<tag>/` | Tag pages, generated automatically |
| `/tools/` and `/tools/<slug>/` | Tool directory with filters, and tool pages |
| `/reviews/`, `/weekly/` | Reviews and weekly roundups |
| `/rss.xml` | RSS feed |

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## One-time setup

- Repo → Settings → Pages → Source: **GitHub Actions**
- Custom domain: `aiwo.news` (the `public/CNAME` file is already in place). Turn on "Enforce HTTPS".
- DNS at Porkbun: A records for `aiwo.news` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; CNAME `www` → `hogoai.github.io`
- Before launch: fill in the Impressum on `src/pages/about.astro` and delete the `[Sample]` content.

## SEO

- `sitemap-index.xml` (auto) and `robots.txt`; `/search/` is `noindex` and excluded from the sitemap.
- Structured data (JSON-LD): `NewsMediaOrganization` on every page, `WebSite` + `SearchAction` on the homepage,
  `NewsArticle` + `BreadcrumbList` on articles, `SoftwareApplication` on tool pages.
- Open Graph / Twitter cards with `public/og-default.jpg`; publisher logo `public/logo-512.png`.
- After every deploy, all URLs are submitted to IndexNow (Bing, Yandex, Seznam…); key file in `public/`.
- One-time: verify the domain in Google Search Console and Bing Webmaster Tools and submit `https://aiwo.news/sitemap-index.xml`.
