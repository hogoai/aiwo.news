---
title: "Europe's AI chips in 2026: why Axelera, Fractile, Euclyd and VSORA are betting on inference"
description: "Europe has no rival to Nvidia in training, but a wave of well-funded start-ups is building chips to run AI models more cheaply and efficiently. Who they are, what they have shipped, and what still stands in their way. Part 5 of our AI hardware series."
date: 2026-12-24T18:40:00+01:00
kind: technology
category: compute
region: europe
tags: [Axelera AI, Fractile, Euclyd, VSORA, SiPearl, European chips, inference, digital sovereignty, AI hardware series]
sources:
  - https://sifted.eu/articles/european-chips-funding-almost-quadruples-as-investors-back-nvidias-inference-challengers/
  - https://sifted.eu/articles/axelera-ai-inference-250m-raise
  - https://www.hpcwire.com/off-the-wire/axelera-ai-launches-europa-aipu-for-enterprise-and-data-center-inference/
  - https://www.jonpeddie.com/news/europe-builds-its-own-ai-server/
  - https://thenextweb.com/news/axelera-ai-inference-titania-fabrizio-del-maffeo
  - https://www.datacenterdynamics.com/en/news/axelera-ai-and-sipearl-co-develop-first-european-designed-ai-server/
  - https://www.datacenterdynamics.com/en/analysis/the-edge-of-tomorrow/
  - https://techcrunch.com/2026/11/11/with-720m-round-britains-fractile-gets-a-leg-up-in-the-race-for-ai-chips/
  - https://www.hpcwire.com/off-the-wire/euclyd-raises-over-e200m-to-break-the-ai-efficiency-wall
  - https://dealroom.co/news/179183-first-chips-run-a-complete-llm-and-could-cut-ai-inference-energy-and-cos/
  - https://www.xange.vc/knowledge-hub/why-we-invested-in-vsora
  - https://hpcwire.com/off-the-wire/sipearl-delivers-1st-rhea1-cpu-samples-to-bull-for-jupiter
tools: []
logoDomain: aiwo.news
image: /images/news/europe-ai-inference-chips-illustration.jpg
imageAlt: "Illustration: a ring of small blue chip tiles arranged like a circle of stars, each emitting a thin stream of tokens, around a central server outline"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "European chip start-ups raised €3.25 billion in equity in 2026, according to Sifted, almost four times the €827 million raised in all of 2025."
  - "Almost all target inference, where memory and energy efficiency matter more than Nvidia's training ecosystem."
  - "Axelera AI (Netherlands) is furthest along: its Europa chip has shipped since September 2026, and with France's SiPearl it launched a European-designed AI server in December."
  - "Fractile (UK, $720 million Series C) and Euclyd (Netherlands, more than €200 million) plan their first production chips for 2027; VSORA (France) has working silicon."
  - "Efficiency claims of up to 100 times better than Nvidia are unverified; software, manufacturing and customer qualification are the real tests."
facts:
  - label: "Funding in 2026"
    value: "€3.25 billion for European chip start-ups (Sifted)"
  - label: "Shipping now"
    value: "Axelera Europa (629 TOPS INT8)"
  - label: "Biggest round"
    value: "Fractile, $720 million Series C"
  - label: "European CPU"
    value: "SiPearl Rhea1 (80 Arm cores), first deliveries 2026"
  - label: "First chips due"
    value: "Fractile, Euclyd, Axelera Titania: 2027"
  - label: "Main gaps"
    value: "Software stack, foundry access, independent benchmarks"
sponsored: false
---

Europe designs some of the world's most important chip technology, from ASML's lithography machines to Arm's processor architecture, but it has no company that builds AI accelerators at Nvidia's scale. That is starting to change in one specific area. This fifth part of our [AI hardware series](/news/ai-hardware-guide-2026-chips-that-run-large-language-models/) looks at the start-ups that want to make running AI models in Europe cheaper, more energy-efficient and less dependent on American suppliers.

## Why Europe bets on inference

Training frontier models requires huge clusters, mature software and years of ecosystem building, an area where Nvidia ([part 2](/news/nvidia-ai-hardware-2026-blackwell-vera-rubin-groq-lpu/)) and the American hyperscalers ([part 3](/news/us-ai-chip-challengers-2026-amd-google-tpu-trainium-maia-cerebras/)) are far ahead. Inference is different. It is a growing, recurring cost, its bottleneck is memory and energy rather than raw compute, and buyers care mostly about cost per token. A chip that serves popular models efficiently can win customers without matching CUDA everywhere.

Investors agree. European chip start-ups raised **€3.25 billion** in equity in 2026, according to Sifted data published in November, almost four times the €827 million raised in the whole of 2025 and by far the most in Sifted's records.

## Axelera AI (Eindhoven, Netherlands)

Founded in 2021, **Axelera AI** is the most advanced European inference chip company. It raised more than $250 million in February 2026, led by Innovation Industries with BlackRock and Samsung Catalyst, bringing total funding including grants and debt to over $450 million, and is reported to be in talks for another $400 million.

Its second-generation chip, **Europa**, launched and began shipping on 15 September 2026. Each chip has eight AI cores using digital in-memory computing and is rated at 629 TOPS in INT8. It comes as PCIe cards in servers validated with Dell and Supermicro, and Axelera says it has contracts worth "tens of millions" for European AI factories; Italy's IT4LIA AI factory in Bologna will use its accelerators. A third-generation architecture, **Titania**, was unveiled on 12 November 2026 and is slated for production in the third quarter of 2027.

## SiPearl (France): a European server CPU

AI servers also need a host processor, and Europe now has one. **SiPearl**'s **Rhea1**, an 80-core Arm processor with 61 billion transistors developed under the European Processor Initiative, powered on for the first time on 13 May 2026, about five years later than first planned. SiPearl delivered the first chips to Bull in September for Germany's JUPITER exascale supercomputer.

On 3 December 2026, SiPearl and Axelera launched what they call **Europe's first sovereign AI server**, pairing a Rhea1 CPU with four Europa accelerator cards. First deliveries were scheduled for December, with broader availability across Europe and internationally from 2027.

## Fractile (London, UK)

**Fractile**, founded in 2022 by Oxford-trained engineer Walter Goodwin, builds inference chips that integrate DRAM memory into the processor to remove the memory-bandwidth bottleneck. It raised $220 million in May 2026 and a record **$720 million Series C** in November, backed by the UK's Sovereign AI Fund, at a valuation reported above £5 billion. Its first production chip is due in 2027. We covered the round in detail in our [Fractile report](/news/fractile-inference-chip-series-c/).

## Euclyd (Eindhoven, Netherlands)

**Euclyd**, founded in 2024 by veterans of the Dutch chip industry, signed a Series A of more than **€200 million** in September 2026, with Samsung among the co-leads; former ASML chief executive Peter Wennink became chairman. Its **CRAFTWERK** architecture designs processor, memory and data-centre system together. Euclyd claims up to 100 times better energy efficiency for inference than current GPUs, a figure that has not been independently tested. In December the company said its first fully programmable chips were running a complete large language model on lab boards.

## VSORA (France)

**VSORA** is building **Jotunn8**, an inference chip for data centres. It was taped out on TSMC's 5 nm process in October 2025, and the first silicon was confirmed working in early 2026. The company, which raised $46 million, presents it as Europe's frontier-class inference chip.

Other names to watch include Semidynamics in Barcelona, which designs RISC-V processor IP, and photonics start-ups working on optical links between chips.

## The obstacles

**Software.** Every new chip needs compilers, kernels and integration with frameworks such as PyTorch and vLLM. Axelera ships its own SDK; whether popular open models run well on day one will decide adoption.

**Manufacturing.** All of these companies are fabless and depend on TSMC in Taiwan for advanced production, the same queue as Nvidia and Apple.

**Proof.** Most performance claims come from the companies themselves. Independent benchmarks on real workloads, and qualification by server makers and cloud providers, are still ahead for most.

**Scale of money.** €3.25 billion is a record for Europe, but it is a fraction of what Nvidia spends on research in a single year.

## Why it matters

For Europe, inference chips are the most realistic route to some independence in AI hardware, and they fit the continent's strengths in energy-efficient design. They also fit Europe's biggest constraint: electricity. As our [map of Europe's AI compute](/news/europe-ai-compute-map-supercomputers-ai-factories-gigafactories/) shows, grid connections, not chips, are the main bottleneck for new data centres, so more tokens per watt translate directly into more AI capacity.

2027 will be the decisive year, when Fractile, Euclyd and Axelera's Titania move from announcements to production.

Continue with part 6: [running open models yourself](/news/local-llm-hardware-2026-rtx-dgx-spark-mac-studio-strix-halo/).
