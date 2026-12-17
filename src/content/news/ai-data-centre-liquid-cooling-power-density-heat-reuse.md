---
title: "Why AI data centres now run on liquid: rack power, cooling and heat reuse explained"
description: "AI racks have gone from about 10 kW to 140 kW and beyond. This explainer covers why air cooling no longer works, how direct-to-chip and immersion cooling differ, and why Europe wants the waste heat."
date: 2026-12-17T10:00:00+01:00
kind: technology
category: compute
region: global
tags: [data centres, liquid cooling, energy efficiency, AI infrastructure, heat reuse, PUE]
sources:
  - https://www.datacenterknowledge.com/ai-data-centers/ai-rack-density-s-real-limits-power-cooling-failure-risk
  - https://blog.se.com/datacenter/2026/07/28/data-center-power-density-planning-liquid-cooled-ai-data-centers-around-grid-and-power-constraints/
  - https://blogs.nvidia.com/blog/gigawatt-ai-factories/
  - https://blogs.nvidia.com/?p=94841
  - https://www.tomshardware.com/pc-components/cooling/cooling-system-for-a-single-nvidia-blackwell-ultra-nvl72-rack-costs-a-staggering-usd50-000-set-to-increase-to-usd56-000-with-next-generation-nvl144-racks
  - https://www.tomshardware.com/pc-components/gpus/nvidia-shows-off-rubin-ultra-with-600-000-watt-kyber-racks-and-infrastructure-coming-in-2027
  - https://www.lumi-supercomputer.eu/the-waste-energy-of-lumi-supercomputer-produces-20-percent-of-the-district-heat-of-kajaani-csc-and-loiste-lampo-have-signed-an-agreement/
  - https://www.bnl.gov/modsim/events/2024/files/talks/fredrik-robertsen.pdf
  - https://eur-lex.europa.eu/eli/reg_del/2024/1364/oj
  - https://www.iea.org/commentaries/overcoming-energy-constraints-is-key-to-delivering-on-europe-s-data-centre-goals
image: /images/news/ai-data-centre-liquid-cooling-illustration.jpg
imageAlt: "Illustration: a server rack with blue and orange coolant pipes connected to a heat exchanger, from which a warm orange pipe leads to a row of houses"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "The most common data-centre rack still draws about 11 kW, but Nvidia's GB300 NVL72 AI rack needs up to 142 kW, and 600 kW racks are planned for 2027."
  - "Air cannot carry that much heat away, so AI racks now use direct-to-chip liquid cooling; immersion cooling is a niche alternative."
  - "Warm-water cooling at around 45°C saves energy because it needs no chillers, and it makes waste heat easier to reuse."
  - "In Europe, reporting rules and district heating networks are turning data-centre heat into a resource."
facts:
  - label: "Most common rack (2026)"
    value: "About 11 kW (Uptime Institute survey)"
  - label: "Nvidia GB300 NVL72"
    value: "Up to 142 kW per rack"
  - label: "Vera Rubin NVL72"
    value: "Fully liquid-cooled, 45°C inlet"
  - label: "Rubin Ultra 'Kyber' (2027)"
    value: "About 600 kW per rack"
  - label: "Cooling parts, one GB300 rack"
    value: "About $50,000 (Morgan Stanley estimate)"
  - label: "Article type"
    value: "Technical explainer"
sponsored: false
---

For most of the internet's history, data centres were cooled the way offices are: with cold air. Fans pushed air through servers, and big air-conditioning units removed the heat. AI has broken that model. A single rack of modern AI servers now draws as much power as dozens of homes, and almost all of that electricity ends up as heat that has to go somewhere.

This explainer covers why AI forced the switch to liquid cooling, how the main cooling methods work, and why European cities increasingly see data-centre heat as something to use rather than waste. It is a companion to our [map of Europe's AI compute](/news/europe-ai-compute-map-supercomputers-ai-factories-gigafactories/).

## 1. The density jump

A data-centre rack is a standard cabinet about 60 cm wide and two metres tall. What matters for cooling is how much power it draws, because every watt of electricity becomes a watt of heat.

- **Typical racks.** In 2026 the most commonly reported rack power was **about 11 kW**, up from 9 kW a year earlier, according to the Uptime Institute's annual survey. That is the world of web servers, databases and storage.
- **AI racks.** Nvidia's GB300 NVL72, which packs 72 Blackwell Ultra GPUs and 36 Grace CPUs into one rack, needs **up to 142 kW**, according to Nvidia's reference architecture. Each Blackwell Ultra GPU alone draws about 1,400 W.
- **Next generation.** Vera Rubin NVL72 entered full production in June 2026 and is shipping to cloud providers from this autumn. Nvidia has not published an official rack figure, but supply-chain reports put it between 190 and 230 kW. The Rubin Ultra "Kyber" rack planned for 2027 is specified at **about 600 kW**.

That is a jump of more than ten times in a few years. Schneider Electric reports that average rack density rose from about 16 kW to 27 kW between 2025 and 2026. Only one in five operators say they are ready for the 50–70 kW racks that are now common in AI deployments.

Why pack so much into one rack? Because AI training and inference depend on many GPUs working as one machine. Chips that sit close together can be linked with fast copper connections such as Nvidia's NVLink. Spreading them out would need slower, more expensive optical links. Density is a performance feature, and cooling is the price.

## 2. Why air runs out

Air is a poor carrier of heat. Water absorbs roughly 3,500 times more heat than the same volume of air for each degree it warms. To cool a 140 kW rack with air alone, you would need hurricane-like airflow through the servers, enormous fans that themselves use a lot of power, and very cold air from energy-hungry chillers.

In practice, the limit for air cooling sits somewhere around 30–40 kW per rack, depending on the design. Beyond that, operators have to bring liquid close to the chips.

## 3. The main liquid cooling methods

| Method | How it works | Where it is used |
|---|---|---|
| **Rear-door heat exchangers** | A water-cooled radiator on the back of the rack cools the hot exhaust air | Retrofits, moderate densities up to roughly 40–50 kW |
| **Direct-to-chip (cold plates)** | Metal plates with internal channels sit on GPUs and CPUs; coolant flows through them | The standard for AI racks such as GB300 and Vera Rubin |
| **Single-phase immersion** | Servers are submerged in a tank of non-conductive oil-like fluid | Niche deployments; edge, crypto, some HPC |
| **Two-phase cooling** | A special fluid boils on the hot surface and condenses elsewhere, carrying heat very efficiently | Experimental and specialised systems |

**Direct-to-chip cooling** has become the industry default. A coolant distribution unit (CDU) pumps water, often mixed with glycol, through a closed loop to cold plates on each chip and back to a heat exchanger. A second loop carries the heat out of the building. Racks have quick-disconnect couplings so that servers can be swapped without draining the system.

The plumbing is not cheap. Morgan Stanley estimates that the cooling components in one GB300 NVL72 rack are worth about **$50,000**, rising by about 17% for the next generation.

**Immersion cooling** removes fans entirely and can handle very high densities, but it complicates maintenance and depends on specialised fluids, some of which face environmental restrictions. For mainstream AI clusters, the major chipmakers have chosen cold plates.

## 4. Warm water is the trick

One of the less intuitive advances is cooling with *warm* water. Nvidia's Vera Rubin generation is designed for coolant entering at about **45°C**, and it is the first Nvidia platform that is 100% liquid-cooled, with no fans in the rack.

Chips can run safely at much higher temperatures than people can, so the coolant does not need to be cold. Water at 45°C can be cooled back down by outside air almost all year round, even in southern Europe, using simple dry coolers instead of power-hungry chillers. That cuts the electricity spent on cooling.

The usual efficiency measure is **power usage effectiveness (PUE)**: total facility energy divided by the energy used by IT equipment. A PUE of 1.5 means half a watt of overhead for every watt of computing. Well-designed liquid-cooled AI sites in cool climates aim for about 1.1 or lower. The remaining overhead is mostly pumps, power conversion and backup systems.

## 5. From waste heat to district heat

Warm coolant has another advantage: the heat is concentrated in water rather than spread through air, which makes it much easier to reuse. Northern Europe has an ideal customer for it in **district heating**, where hot water is piped from central plants to homes and offices. In Finland, about half of the heating market is supplied this way.

The best-known European example is the **LUMI** supercomputer in Kajaani, Finland. Its waste heat was planned to supply about **20% of the city's district heating**. There is a catch: LUMI's cooling water leaves at about 40°C, while district heating networks run hotter. Heat pumps are needed to raise the temperature, which costs electricity but still makes the system far more efficient overall.

Regulation is pushing in the same direction. Under the EU's revised Energy Efficiency Directive, data centres with an IT load of 500 kW or more must report their energy use, water use, PUE and heat reuse to a European database every year. Germany's Energy Efficiency Act goes further and sets minimum requirements for waste-heat reuse in new data centres. Finland, meanwhile, has used a lower electricity tax rate to reward data centres that supply their heat to local utilities.

## 6. The remaining limits

Liquid cooling solves the heat problem inside the rack, but it does not solve the larger energy problem. A 100 MW AI campus still needs 100 MW of electricity plus overhead, and in Europe's traditional hubs grid connections can take seven to ten years, according to the International Energy Agency.

There are also practical risks. Leaks near expensive electronics, coolant quality, and the extra weight of liquid-filled racks all demand new skills from operators. And water use matters: closed-loop systems with dry coolers use very little water, while evaporative cooling towers can consume large volumes, which is increasingly controversial in drought-prone regions.

## Takeaways

- AI has pushed rack power from about 10 kW to well over 100 kW, and 600 kW racks are on the roadmap.
- Above roughly 30–40 kW per rack, air cooling stops being practical; direct-to-chip liquid cooling is now standard for AI.
- Warm-water cooling saves energy and makes heat reuse realistic, which is why Nordic and German sites are designed around it.
- Cooling is solvable; grid power is the harder constraint. For how GPUs, NPUs and custom chips compare on efficiency, see our explainer on [AI computing architectures](/news/gpu-npu-asic-architecture-ai-computing/).
