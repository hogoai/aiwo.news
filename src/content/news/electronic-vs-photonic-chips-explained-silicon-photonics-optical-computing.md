---
title: "Electronic vs photonic chips: how computing with light works, and where it already matters"
description: "Electronic chips move electrons through transistors; photonic chips guide light through tiny waveguides. An explainer on silicon photonics, optical interconnects and optical computing, and why AI data centres are turning to light. Part 1 of our photonics series."
date: 2027-01-02T17:00:00+01:00
kind: technology
category: compute
region: global
tags: [photonic chips, silicon photonics, optical computing, co-packaged optics, optical interconnect, AI hardware, photonics series]
sources:
  - https://developer.nvidia.com/blog/scaling-ai-factories-with-co-packaged-optics-for-better-power-efficiency/
  - https://spectrum.ieee.org/co-packaged-optics
  - https://www.nature.com/articles/s41586-025-08854-x
  - https://www.nature.com/articles/s41586-025-08786-6
  - https://spectrum.ieee.org/optical-neural-network
  - https://www.jonpeddie.com/news/remember-optical-computing-its-here/
logoDomain: aiwo.news
image: /images/news/electronic-vs-photonic-chips-illustration.jpg
imageAlt: "Illustration: a chip split down the middle, the left half showing electrons flowing through a grid of transistor gates in amber, the right half showing beams of coloured light passing through waveguides, rings and an interference mesh"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Almost every chip today is electronic: billions of transistors switch electrical currents to store and process data."
  - "Photonic chips use light in tiny waveguides. Their first big job is moving data, in optical transceivers and now in co-packaged optics placed next to switch and GPU chips."
  - "Computing with light is possible for matrix multiplication, the core of AI, because interference of light waves performs multiplications and additions almost for free."
  - "Optical computers remain hybrids: lasers, memory, control and non-linear functions still depend largely on electronics, and analogue precision is limited."
  - "The first commercial photonic processors are co-processors for specific tasks, not replacements for GPUs."
facts:
  - label: "Electronic chip"
    value: "Transistors switch electrons"
  - label: "Photonic chip"
    value: "Waveguides guide photons"
  - label: "Main use today"
    value: "Data transfer (optical interconnect)"
  - label: "Emerging use"
    value: "Optical matrix maths for AI"
  - label: "Key technology"
    value: "Silicon photonics, co-packaged optics"
  - label: "Series"
    value: "Part 1 of 3"
sponsored: false
---

Yes, chips can work with electrons or with light. But the two are not simple rivals. Electronic chips do almost all the computing in the world today, while photonic chips are rapidly taking over one specific job: moving data. Computing with light is the next, much harder step. This first part of our three-part series explains the technology; [part 2](/news/photonic-interconnects-2026-co-packaged-optics-nvidia-broadcom-ayar-labs-lightmatter/) covers optical interconnects and [part 3](/news/photonic-computing-2026-q-ant-lightelligence-lightmatter-taichi/) the companies trying to compute with light.

## How an electronic chip works

An electronic chip, whether a CPU, a GPU or an AI accelerator, is built from transistors: tiny switches that let current flow or block it. Billions of them, connected by copper wires, represent ones and zeros and perform logic and arithmetic. Their great strengths are that they are digital, exact and extremely dense, and that the industry has refined their manufacturing for 60 years. Our guides to [AI hardware](/news/ai-hardware-guide-2026-chips-that-run-large-language-models/) and [GPUs, NPUs and ASICs](/news/gpu-npu-asic-architecture-ai-computing/) explain the main types.

Their weakness is moving data. Every time electrons travel along a copper wire, they lose energy as heat, and the loss grows with distance and speed. In a modern AI cluster with thousands of GPUs, a large share of power goes not into computing but into shuffling numbers between chips, memory and racks.

## How a photonic chip works

A photonic chip guides light instead of current. Its building blocks are:

- **Waveguides**: narrow strips of silicon or silicon nitride that trap light like a tiny optical fibre.
- **Modulators**: devices that encode data onto light by changing its brightness or phase. The two main types are Mach-Zehnder modulators and **microring resonators**, tiny rings that react to a single wavelength.
- **Photodetectors**: they turn light back into electrical signals.
- **Lasers**: they provide the light, often as a separate component because silicon itself does not emit light well.

**Silicon photonics** builds these parts with the same factories and processes used for electronic chips, which is why it can scale. Light has three big advantages for data: it loses little energy over distance, it generates almost no heat in the waveguide, and many colours (wavelengths) can share one fibre, each carrying its own data stream.

## Job one: moving data with light

Optical fibres have carried internet traffic for decades, and data centres use **pluggable optical transceivers**: modules at the front of switches that convert electrical signals to light and back. The problem is the copper path between the switch chip and the module, which costs power at today's speeds.

**Co-packaged optics (CPO)** solves this by putting the optical engines in the same package as the switch or processor chip. Nvidia says its CPO switches are about 3.5 times more power-efficient than designs with pluggable transceivers, because the electrical path is so short. In 2026 CPO moved from research to production; part 2 of this series covers the products.

## Job two: computing with light

The core of AI is matrix multiplication: multiplying huge tables of numbers and adding the results. Light can do this naturally. When light waves pass through a mesh of interferometers or a diffractive structure, their amplitudes combine in a way that equals multiplying a vector by a matrix. The calculation happens as the light travels, in picoseconds, and consumes very little energy once the light is prepared.

There are several approaches:

- **Interference-based** processors use meshes of tunable interferometers or microrings that can be reprogrammed.
- **Diffractive** processors pass light through patterned layers, very efficient but usually fixed to one task. Tsinghua University's Taichi chip combines both.
- **Fourier optics** uses lenses or on-chip components to perform Fourier transforms in one step.

## Why optical computers are still rare

Computing with light faces hard problems:

1. **Precision.** Optical computing is analogue. Noise and manufacturing variations limit accuracy, often to a few bits, while AI training needs more.
2. **Conversions.** Data lives in electronic memory. Converting it to light and back costs energy and time, and can eat up the gains.
3. **Non-linearity.** Neural networks need non-linear functions between layers. Light interacts weakly with itself, so these steps usually happen electronically.
4. **Memory.** There is no practical optical memory; photons cannot be parked like electrons in a capacitor.
5. **Density.** Optical components are far larger than transistors, so a photonic chip holds thousands to millions of elements, not billions.

That is why every commercial system today is a **hybrid**: light for the heavy linear maths, electronics for control, memory and everything else. In April 2025, Lightmatter and Lightelligence each published photonic processors in Nature; Lightmatter's combined photonic and electronic chips in one package and ran models such as ResNet and BERT.

## Electronic vs photonic at a glance

| | Electronic chips | Photonic chips |
|---|---|---|
| Carrier | Electrons | Photons |
| Basic element | Transistor | Waveguide, modulator, detector |
| Strength | Dense, digital, exact, mature | Bandwidth, low loss over distance, parallel wavelengths |
| Weakness | Heat and energy for data movement | Analogue noise, size, no optical memory |
| Main use today | All computing | Data transfer in networks and data centres |
| Future role | Remains the core of computing | Interconnect everywhere; co-processor for some maths |

## The bottom line

The future is not photonic instead of electronic, but photonic **and** electronic. Light is becoming the wiring of AI data centres, moving closer to the chips every year, while a small group of companies tries to turn it into a calculator as well.

Continue with part 2: [optical interconnects and co-packaged optics](/news/photonic-interconnects-2026-co-packaged-optics-nvidia-broadcom-ayar-labs-lightmatter/).
