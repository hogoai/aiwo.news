---
title: "Europe's AI compute map: who is building what, where, and what is holding it back"
description: "A country-by-country guide to Europe's AI computing infrastructure, from EuroHPC supercomputers and AI factories to the gigafactory tender, Mistral, Telekom and the Nordic campuses, and the grid limits slowing them all."
date: 2026-12-17T09:00:00+01:00
kind: technology
category: compute
region: europe
tags: [AI infrastructure, data centres, EuroHPC, AI gigafactories, supercomputers, sovereign AI, energy]
sources:
  - https://commission.europa.eu/topics/competitiveness/competitiveness-coordination-tool-projects/ai-gigafactories_en
  - https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/tender-details/bc712395-692d-41ab-aa25-8e254ae86eb2-CN
  - https://eu-space.europa.eu/sites/default/files/2026-06/03_Pelegrin_AIF%20-%20AIGF%202026.pdf
  - https://www.eurohpc-ju.europa.eu/eurohpc-ju-selects-ai-factory-antennas-broaden-ai-factories-initiative-2025-10-13_en
  - https://eurohpc-ju.europa.eu/eurohpc-supercomputers_en
  - https://www.storagenewsletter.com/2026/11/17/sc26-top500-leadership-holds-steady-as-new-system-turnover-falls-to-a-historic-low/
  - https://www.actuia.com/en/news/europe-places-four-supercomputers-in-global-top-10/
  - https://www.eurohpc-ju.europa.eu/contract-signed-alice-recoque-europes-new-exascale-supercomputer-2025-11-18_en
  - https://www.lovguiden.dk/en/det-offentlige/eurohpc-joint-undertaking/2026-11-16-top500-jupiter-at-no-5-as-eu-ai-system-lisa-debuts-on-the-list
  - https://www.europeaneconomics.com/en/ai-gigafactories-call/
  - https://mrkt30.com/eu-ai-gigafactories-bids-sites-backers/
  - https://stackpath.ie/europe/ai-gigafactories
  - https://datacentersx.com/deployment-campus-ia-france.html
  - https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/2/germany-s-first-ai-factory-for-industry
  - https://www.itpro.com/infrastructure/has-another-openai-stargate-project-hit-the-rocks
  - https://datacenterdynamics.com/en/news/microsoft-pulls-out-of-delayed-nscale-data-center-in-loughton-essex
  - https://www.gov.uk/government/publications/ai-opportunities-action-plan-one-year-on/ai-opportunities-action-plan-one-year-on
  - https://www.nextplatform.com/?p=146335
  - https://energynews.pro/en/in-the-uk-microsoft-pulls-out-of-nscales-ai-data-centre-in-loughton
  - https://www.iea.org/commentaries/overcoming-energy-constraints-is-key-to-delivering-on-europe-s-data-centre-goals
  - https://thenextweb.com/news/europe-data-centres-leaving-flap-d-grid-queues-land
  - https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/112726-europes-data-center-demand-tests-grid-limit-drives-new-approaches-experts
  - https://thenextweb.com/news/denmark-data-centre-grid-pause-ai-energy
image: /images/news/europe-ai-compute-map-illustration.jpg
imageAlt: "Illustration: on a dark dotted background, glowing labelled nodes for Narvik, Kajaani, Bristol, Jülich, Paris, Munich, Bologna, Barcelona and Sines, coloured as public supercomputers or private AI campuses"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Europe's AI compute is built in three layers: EuroHPC public supercomputers, 19 EU AI factories and a planned tier of up to seven AI gigafactories, plus a fast-growing private layer."
  - "JUPITER in Germany is Europe's only operational exascale system and ranks fifth worldwide; Alice Recoque in France and LUMI-AI in Finland follow in 2027."
  - "The EU gigafactory tender, worth more than €30 billion in public and private money, now closes in February 2027 for its first lot, with construction expected to start later that year."
  - "Private projects are concentrated in France, Germany, the UK and the Nordics, but several flagship plans have been cut back or delayed."
  - "Electricity, not chips, is the main bottleneck: grid queues in Europe's traditional hubs can last up to a decade."
facts:
  - label: "Fastest European system"
    value: "JUPITER, Jülich, #5 on TOP500 (Nov 2026)"
  - label: "EU AI factories"
    value: "19, plus 13 AI factory antennas"
  - label: "Public HPC and AI factory budget"
    value: "€10bn, 2021–2027 (EU and member states)"
  - label: "AI gigafactories"
    value: "Up to 7, each with 100,000+ AI chips"
  - label: "Gigafactory bids, Lot 1"
    value: "Due 4 February 2027"
  - label: "Article type"
    value: "Infrastructure overview, status as of 17 December 2026"
sponsored: false
---

Europe wants to train and run frontier AI on its own soil. To do that, it needs computing power on a scale the continent has never built before. Over the past two years, a dense and sometimes confusing landscape has emerged: EU-funded supercomputers, national "AI factories", a planned generation of "gigafactories", sovereign clouds from telecom operators and AI labs, and giant campuses backed by US cloud providers and Gulf investors.

This guide maps that landscape as of mid-December 2026. It explains the three layers of Europe's AI compute, lists the most important sites country by country, and looks at the factor that now decides more than any other where compute gets built: electricity.

## The three layers

| Layer | What it is | Who pays | Typical size |
|---|---|---|---|
| **EuroHPC supercomputers** | Publicly owned research machines, increasingly used for AI | EU and member states, 50/50 in most cases | Thousands to ~24,000 GPUs |
| **AI factories and gigafactories** | EuroHPC-linked AI centres with services for start-ups, SMEs and research | EU, member states, EIB and (for gigafactories) private investors | Up to ~25,000 chips (factories); 100,000+ (gigafactories) |
| **Private and sovereign clouds** | Commercial AI data centres run by AI labs, telecoms, neoclouds and hyperscalers | Private capital, often with state support | From 10 MW to 1 GW+ campuses |

The first two layers are coordinated by the **EuroHPC Joint Undertaking** in Luxembourg. The Commission and participating countries plan to invest €10 billion in supercomputing and AI factories through EuroHPC from 2021 to 2027. The third layer is far larger in money terms, but it is also the most volatile.

## Layer one: Europe's public supercomputers

EuroHPC has procured **12 supercomputers** so far. In the November 2026 TOP500 list, all of its operational machines were ranked again.

- **JUPITER** (Jülich, Germany) is Europe's first and so far only operational exascale system. It runs on about 24,000 Nvidia GH200 Grace Hopper superchips on Eviden's BullSequana platform. On the November 2026 list its booster module ranks **fifth worldwide**, at almost exactly one exaflop.
- **LUMI** (Kajaani, Finland) ranks 11th. In August 2026 EuroHPC signed a €387.8 million contract for a new **[LUMI-AI](/news/lumi-ai-supercomputer-bull-amd-finland/)** system on the same site. It is due to be installed and opened to users in 2027.
- **Leonardo** (Bologna, Italy) and **MareNostrum 5** (Barcelona, Spain) remain the core of southern Europe's public compute, alongside smaller petascale machines in Slovenia, the Czech Republic, Bulgaria, Luxembourg and Portugal.
- **Alice Recoque** (Bruyères-le-Châtel, France) will be Europe's second exascale machine. EuroHPC signed the contract with Eviden in November 2025 for about €355 million. It uses AMD's Instinct MI430X accelerators and next-generation EPYC "Venice" processors, plus European SiPearl chips. Installation was first planned for 2026 and is now expected to start in 2027.

According to the French AI news site ActuIA, Europe holds roughly 29% of the total performance on the current TOP500 list. The United States holds about 38% and China, which reports only a few systems, about 12%. On paper that looks strong. But the TOP500 measures double-precision scientific computing, not the lower-precision maths that AI training uses, and it counts only systems that choose to be listed. Most large commercial AI clusters in the US never submit results.

## Layer two: AI factories and the gigafactory tender

### 19 AI factories, 13 antennas

The **AI factories** programme turns EuroHPC sites into service centres for AI developers. They offer compute, data, training and support, with free access for start-ups and SMEs. The EU has selected **19 AI factories** in 16 countries, in three rounds since December 2024. In October 2025 it added **13 AI factory antennas** in further countries, smaller access points linked to one or more factories, with about €55 million of EU funding.

According to an EU presentation from March 2026, the factories involve 15 new AI-optimised supercomputers plus one major upgrade, which together should increase Europe's AI computing capacity about fivefold. The largest factories are expected to have around 25,000 advanced AI processors each.

Selection is not the same as delivery. One independent tracker that follows EuroHPC tender notices counted only two of the 19 factories as fully operating in November 2026, with ten still lacking a hardware supply contract. Most new systems arrive in 2026 and 2027.

### Up to seven gigafactories

The **AI gigafactories** are the EU's answer to the US mega-campuses. Each would combine more than 100,000 advanced AI chips, at least three to four times the size of the largest AI factories, and would be able to train models with trillions of parameters.

The timeline so far:

- **February 2025:** the Commission announced the InvestAI facility, aiming to mobilise €20 billion for gigafactories.
- **June 2025:** an informal call drew **77 proposals for 60 sites in 16 member states**.
- **January 2026:** Council Regulation (EU) 2026/150 gave EuroHPC a formal mandate to build gigafactories.
- **30 July 2026:** EuroHPC opened the official call for tenders. It covers up to seven gigafactories in at least seven member states, with up to €10 billion of public money expected to attract at least €20 billion from private investors. Eighteen member states, including France, Germany, Italy and Spain, signed the joint procurement agreement. The Netherlands did not.
- **26 October 2026:** the deadline for **medium-scale gigafactories (Lot 1)** was extended to **4 February 2027**, to give member states time to complete their national budget commitments.
- **5 November 2026:** EuroHPC voided all draft and submitted bids for technical reasons and asked bidders to resubmit.

According to the Commission, construction of the first gigafactory should start in 2027. Once a contract is signed, operations are expected within about 18 months. Realistically, the first EU gigafactory will not train models before 2028.

## Layer three: private and sovereign compute, country by country

### France: the largest pipeline

France has the most ambitious private plans in continental Europe, helped by abundant nuclear power and a political push for "sovereign AI".

- **Mistral Compute** (Bruyères-le-Châtel, Essonne) is Europe's most visible AI lab cluster in operation. According to the tracker DatacentersX, it occupies a leased hall of about 44 MW with around 13,800 Nvidia GB300 chips, financed partly with $830 million of bank debt raised in March 2026. Mistral trains models such as [Large 4](/news/mistral-large-4-preview-le-chonk/) in Europe and sells capacity to other companies. Its [€3 billion funding round](/news/mistral-series-d-3-billion-samsung/) this autumn gives it room to expand.
- **Campus IA** (Fouju, Seine-et-Marne) is a joint venture of Abu Dhabi's MGX, Bpifrance, Mistral and Nvidia. It is designed for up to 1.4 GW, with about 240 MW planned by the end of 2027 and 700 MW by the end of 2029. Grid operator RTE signed the first fast-track connection in January 2026.
- **Fluidstack's** planned 1 GW supercomputer, announced at the February 2025 AI Action Summit, has been dropped. Fluidstack withdrew from France in March 2026 to focus on the US.
- **E-Valley** (Cambrai), backed by Brookfield and Data4, plans 300 MW in a first phase and up to 1 GW in total.

### Germany: public peak, industrial cloud

Germany has Europe's fastest public machine in JUPITER, but fewer private mega-projects than France or the Nordics.

The most important commercial site is the **Industrial AI Cloud** of Deutsche Telekom and Nvidia in Munich. It went into operation in February 2026 with about 10,000 Nvidia Blackwell GPUs and up to 0.5 exaflops of AI performance. Telekom has described it as a €1 billion project that raises Germany's AI computing capacity by about half. Its customers include robotics company Agile Robots and the SOOFI project, which is building sovereign open-source foundation models. Frankfurt, Germany's traditional data-centre hub, faces some of Europe's tightest grid constraints.

### The Nordics: cheap clean power, new limits

Cold air, hydropower and district heating networks have made Finland, Sweden and Norway Europe's favourite places for large AI campuses.

- **Finland:** besides LUMI and LUMI-AI in Kajaani, Google has committed [€13 billion to AI infrastructure](/news/google-finland-13-billion-ai-infrastructure/), its largest single investment in Europe.
- **Norway:** Nscale's campus near Narvik was launched in 2025 as "Stargate Norway" for OpenAI, with 230 MW planned. The set-up has since changed. In March 2026 Aker folded its joint venture into Nscale and became its largest shareholder. Microsoft will now rent more than 30,000 Nvidia Rubin GPUs on the site from 2027, and OpenAI no longer rents capacity there directly. In early November 2026 Norway's grid operator Statnett paused new data-centre connection requests.
- **Sweden and Denmark:** Brookfield plans a large AI campus in Strängnäs, and Mistral has announced capacity at an EcoDataCenter site. In spring 2026 Denmark's grid operator Energinet temporarily paused new large connection agreements after requests reached about 60 GW, of which 14 GW were for data centres.

### United Kingdom: public compute up, private projects stalled

- **Isambard-AI** in Bristol, with 5,448 Nvidia GH200 chips, is the UK's most powerful public AI supercomputer. Together with Dawn in Cambridge it forms the **AI Research Resource**. The government has committed £2 billion to expand public compute twentyfold by 2030.
- The government has designated at least five **AI Growth Zones** with faster planning and grid support, including two sites in North East England.
- Private flagships have struggled. OpenAI paused **Stargate UK** in April 2026, citing regulation and energy prices. In October 2026 Microsoft pulled out as anchor tenant of Nscale's planned 50 MW Loughton site in Essex, after the grid connection slipped into the 2030s. Nscale says it will press ahead and has since [filed for a New York IPO](/news/nscale-files-for-new-york-ipo/).

### Southern Europe

Italy and Spain rely heavily on their EuroHPC machines, Leonardo and MareNostrum 5, both of which host AI factories. In Portugal, the **Start Campus** in Sines runs Nscale GPUs for Microsoft. Its first building has about 26 MW live, and the campus is planned for 1.2 GW.

## The real bottleneck: electricity

If one factor explains why so many European projects slip, it is the power grid. According to the International Energy Agency, connection queues in the five traditional hubs, Frankfurt, London, Amsterdam, Paris and Dublin (the "FLAP-D" markets), now average seven to ten years. Across the EU, waits range from two to ten years depending on the country.

The market is adapting by moving away from the big cities. Europe's data-centre capacity is expected to reach about 13 GW by the end of 2026. In the second quarter of 2026, only 37% of new capacity went to the five traditional hubs, according to industry figures reported by The Next Web. The rest went to new sites with available power: the Nordics, Portugal, Spain, northern France and Italy. But even the new locations are filling up, as the pauses in Norway and Denmark show.

The UK illustrates the gap. Its compute roadmap estimates that the country needs at least 6 GW of AI-capable data-centre capacity by 2030, roughly three times what was available when the plan was written. The Loughton case shows what happens when grid capacity does not arrive on time.

Power also shapes design. New AI racks draw well over 100 kW each, so new facilities are built around liquid cooling. In northern Europe, the waste heat increasingly feeds district heating networks. Our companion explainer covers [how AI data centres are cooled](/news/ai-data-centre-liquid-cooling-power-density-heat-reuse/).

## What it adds up to

Europe is building more AI compute than ever, but it is doing so from behind. Its public layer is world-class for science: JUPITER and the coming exascale and AI machines give researchers and start-ups access that did not exist three years ago. The gigafactories could give Europe a few sites in the same class as US frontier clusters, but not before 2028, and only if the financing holds.

The private layer is where the gap with the US and China is widest. There are a handful of real projects, led by Mistral, Telekom, Nscale and the Nordic campuses, but several headline announcements from 2025 have been cut back, re-tenanted or abandoned. Nearly all of these systems also depend on Nvidia chips, a single US supplier whose [governance is now under investigation](/news/nvidia-10-q-discloses-sec-doj-commerce-probes-huang/). For a broader comparison, see our analysis of the [US–China compute gap](/news/cts-us-china-ai-compute-gap-2026/).

## What to watch in 2027

- **February 2027:** bids for medium-scale AI gigafactories close; selection is expected soon after.
- **2027:** installation of Alice Recoque in France and LUMI-AI in Finland, and new AI factory systems across the network.
- **End of 2027:** the first 240 MW at Campus IA near Paris, and Microsoft's Rubin capacity in Narvik.
- **Grid reform:** connection-queue reforms in the UK, the Netherlands and the Nordics, which will decide where the next wave of AI campuses can actually be built.
