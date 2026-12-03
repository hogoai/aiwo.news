# aiwo.news editorial guidelines

aiwo.news — **AI World News**: English-language coverage of AI in China, Europe and the United States.
Many English AI news sites exist; covering all three regions side by side is our difference.

## 1. What we cover

| Region | Focus | Typical categories |
|---|---|---|
| China | Large models, robotics, AI applications, industry development | `models`, `robotics`, `products`, `industry` |
| Europe | Industrial AI, physical AI, AI regulation, tech start-ups | `industry`, `robotics`, `policy`, `funding` |
| US | Frontier models, compute, AI investment, technical innovation | `models`, `compute`, `funding`, `research` |
| Global | AI tools, product launches, technology trends | `products`, kind `launch`, tool directory |

**Signature topics**
- **Chinese AI companies in English**: the core differentiator. Aim for at least a third of each batch from China.
- **European industrial AI and physical AI**: a lane that most consumer AI media ignore.

**Story selection checklist**
1. Does it fit a region focus above? Prefer it over generic consumer-AI gossip.
2. Is it new (ideally within the last 7 days) and verifiable from primary or reputable sources?
3. Can we add context: why it matters, how it compares across regions?
4. Balance each batch across China, Europe and the US.

## 2. Article format
- Front matter as in `README.md`; every article needs at least one source link.
- Structure: short news lead → key facts → "Why it matters".
- Write in our own words. No copied paragraphs, quotes under 15 words, one quote per source at most.
- Images: generated cover art by default. Own photos or licensed images only, with `imageCredit`.
  Company logos only from official press kits.

## 3. Our own products
There is no separate "Our AI Products" section. Our own products go through the normal content system:

| Channel | How |
|---|---|
| AI Tools | Listed in the tool directory like any other tool, with `affiliated: true` ("Our product" label) |
| Product Launch | Article with `kind: launch` when the product goes live, `affiliated: true` |
| Reviews | Product tests and feature analysis, `affiliated: true` (disclosure shown) |
| Featured Tools | `featured: true` puts a tool among the six on the homepage. Use sparingly and mix with third-party tools |

`affiliated: true` always shows a disclosure. Never omit it for our own or related companies' products.

## 4. Commercial content (third parties)

| Format | How | Label |
|---|---|---|
| Sponsored Content | Article or tool page with `sponsored: true` | "Sponsored" + note (German/EU ad rules) |
| Banner | Entry in `src/data/ads.ts` (placement `home` or `article`, start/end date) | "Advertisement" |

Rules: paid content is always labelled; advertisers never influence news selection, reviews or rankings;
product launches of third parties are covered only on news value, never for payment.
