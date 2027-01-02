---
title: "Light replaces copper in AI data centres: co-packaged optics from Nvidia, Broadcom, Ayar Labs, Lightmatter and Marvell"
description: "2026 was the year co-packaged optics went into production. Nvidia's Spectrum-X and Quantum-X Photonics switches, Broadcom's Tomahawk 6-Davisson, Ayar Labs' $650 million raise, Lightmatter's Passage and Marvell's Celestial AI deal, plus the Chinese transceiver giants. Part 2 of our photonics series."
date: 2027-01-02T17:10:00+01:00
kind: news
category: compute
region: global
tags: [co-packaged optics, silicon photonics, optical interconnect, Nvidia, Broadcom, Ayar Labs, Lightmatter, Marvell, Celestial AI, InnoLight, Eoptolink, photonics series]
sources:
  - https://www.nvidia.com/en-us/networking/products/silicon-photonics/
  - https://developer.nvidia.com/blog/scaling-ai-factories-with-co-packaged-optics-for-better-power-efficiency/
  - https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-tomahawkr-6-davisson-industrys-first-1024
  - https://www.servethehome.com/broadcom-tomahawk-6-davisson-102-4t-switch-with-co-packaged-optics-shipping/
  - https://www.hpcwire.com/off-the-wire/ayar-labs-closes-500m-series-e-accelerates-volume-production-of-co-packaged-optics/
  - https://www.lightwaveonline.com/home/news/55404308/ayar-labs-scales-funding-to-650m
  - https://lightmatter.co/products/m1000/
  - https://investor.marvell.com/news-events/press-releases/detail/1000/marvell-to-acquire-celestial-ai-accelerating-scale-up-connectivity-for-next-generation-data-centers
  - https://techblog.comsoc.org/?p=1077363
  - https://pandaily.com/china-optical-module-supply-chain-ai-data-center-aug2026
logoDomain: aiwo.news
image: /images/news/co-packaged-optics-switch-illustration.jpg
imageAlt: "Illustration: a large switch chip in the centre of a package ringed by sixteen small optical engines, with glowing fibres fanning out, contrasted with a dim copper trace leading to a pluggable module on the left"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Nvidia's Spectrum-X Ethernet Photonics switches reached full production in 2026, with Lambda running the first large-scale co-packaged optics deployment; CoreWeave, Meta, Microsoft and Oracle are early adopters."
  - "Broadcom has shipped Tomahawk 6-Davisson since October 2025, a 102.4 Tb/s Ethernet switch with 16 co-packaged optical engines and replaceable lasers."
  - "Ayar Labs raised $650 million in 2026 to mass-produce its TeraPHY optical engines; Marvell completed its purchase of Celestial AI in February."
  - "Lightmatter's Passage M1000 offers 114 Tb/s of optical bandwidth on a photonic interposer, and the company has joined Nvidia's NVLink Fusion ecosystem."
  - "Pluggable transceivers remain the volume business: China's InnoLight and Eoptolink lead the world market as 1.6T modules ramp."
facts:
  - label: "Biggest CPO switch"
    value: "Nvidia Spectrum-X Photonics, up to 409.6 Tb/s"
  - label: "Broadcom CPO"
    value: "Tomahawk 6-Davisson, 102.4 Tb/s"
  - label: "Largest start-up raise"
    value: "Ayar Labs, $650m in 2026"
  - label: "Largest acquisition"
    value: "Marvell–Celestial AI, ~$3.25bn upfront"
  - label: "Transceiver leader"
    value: "InnoLight (China)"
  - label: "Series"
    value: "Part 2 of 3"
sponsored: false
---

The first place where light is replacing electrons inside computers is not the processor but the wiring. As AI clusters grow to hundreds of thousands of GPUs, copper links run out of reach and burn too much power. In 2026, optical links moved from the edge of the switch into the chip package itself. This part of our series follows the [technology explainer](/news/electronic-vs-photonic-chips-explained-silicon-photonics-optical-computing/).

## Three generations of optical links

1. **Pluggable transceivers**: modules plugged into the front of a switch; still the volume standard, now at 800G and 1.6T per module.
2. **Near-packaged and linear optics**: optics moved closer to the chip or simplified to save power.
3. **Co-packaged optics (CPO)**: optical engines in the same package as the switch or processor. The electrical path shrinks to millimetres, so power and signal loss drop sharply.

The next step, **optical I/O**, puts optics directly on GPUs and accelerators so that chips in different racks can talk as if they were neighbours.

## Nvidia: photonics goes mainstream

Nvidia offers two CPO switch families built with partners including TSMC: **Quantum-X Photonics** for InfiniBand, with 144 ports at 800 Gb/s, and **Spectrum-X Ethernet Photonics**, with up to 409.6 Tb/s of bandwidth. Nvidia says CPO gives 3.5 times better power efficiency and ten times higher resiliency than pluggable transceivers, because signal loss falls from about 22 dB to 4 dB. Spectrum-X Photonics is in full production, Lambda runs what Nvidia calls the first large-scale CPO deployment, and CoreWeave, Meta, Microsoft and Oracle are named as early adopters. Nvidia uses microring modulators; see our [Nvidia hardware guide](/news/nvidia-ai-hardware-2026-blackwell-vera-rubin-groq-lpu/).

## Broadcom: the Ethernet rival

Broadcom began shipping **Tomahawk 6-Davisson** in October 2025, its third-generation CPO switch. It delivers 102.4 Tb/s through 16 optical engines of 6.4 Tb/s each, with 200 Gb/s per link. Because lasers fail more often than other parts, Broadcom made the laser modules field-replaceable. It uses Mach-Zehnder modulators, the same family as pluggable optics, and TSMC's COUPE photonic packaging.

## Ayar Labs: optical I/O for GPUs

San Jose-based **Ayar Labs** builds TeraPHY optical engines and SuperNova multi-wavelength light sources, aimed at connecting GPUs directly. In March 2026 it raised a $500 million Series E led by Neuberger Berman at a $3.75 billion valuation, with Nvidia, AMD and MediaTek participating, and in September it added $150 million, bringing its 2026 total to $650 million. Taiwanese server maker Wiwynn joined as an investor and rack-scale partner. The money goes into volume manufacturing; its chiplets are made by GlobalFoundries.

## Lightmatter: the photonic interposer

**Lightmatter** (Mountain View) builds Passage, a photonic layer on which chips sit. The **Passage M1000** reference platform provides 114 Tb/s of optical bandwidth on an interposer of more than 4,000 mm², with built-in optical circuit switching, made on GlobalFoundries' Fotonix platform. The smaller **L200** co-packaged optics chiplets target 32 and 64 Tb/s. In 2026 Lightmatter worked with Synopsys and Cadence on design tools, showed its technology with Qualcomm at OFC, and joined Nvidia's NVLink Fusion ecosystem, a sign that photonic interconnects could link Nvidia GPUs with custom chips. Lightmatter also researches optical computing (see [part 3](/news/photonic-computing-2026-q-ant-lightelligence-lightmatter-taichi/)).

## Marvell and Celestial AI

Chip maker **Marvell** agreed in December 2025 to buy **Celestial AI** for about $3.25 billion upfront, plus possible further payments, and completed the deal on 2 February 2026. Celestial's Photonic Fabric brings optical links into the package, even to the point of computation, and can connect processors to pooled memory. Marvell argues that every connection in the data centre must eventually move from copper to optics.

## The volume business: China's transceiver giants

While CPO grabs headlines, most optical links are still pluggable modules, and Chinese companies dominate them. According to LightCounting, seven of the world's top ten optical module suppliers are Chinese, with **InnoLight** (Zhongji InnoLight) first and **Eoptolink** second. InnoLight reported record revenue in 2026 as 800G and 1.6T modules shipped in volume, and suppliers describe 2026 as the year 1.6T ramps up, with 3.2T in testing. Shortages of laser chips remain a constraint.

## Europe's role

Europe has strong photonics research and start-ups in networking, such as Spain's iPronics and Britain's Oriole Networks, plus established suppliers like Germany's Sicoya and the Dutch integrated photonics ecosystem. But the high-volume CPO and transceiver markets are led by US chip companies and Asian manufacturers. Our [European AI chips guide](/news/europe-ai-inference-chips-2026-axelera-fractile-euclyd-vsora-sipearl/) covers the computing side.

## What to watch

CPO still has to prove its reliability and cost at scale, and many operators will buy pluggable optics for years. The key milestones in 2027: Nvidia's Vera Rubin systems with Spectrum-X Photonics, the first GPUs with optical I/O from Ayar Labs or Lightmatter, and whether 3.2T transceivers arrive on time.

Continue with part 3: [computing with light](/news/photonic-computing-2026-q-ant-lightelligence-lightmatter-taichi/).
