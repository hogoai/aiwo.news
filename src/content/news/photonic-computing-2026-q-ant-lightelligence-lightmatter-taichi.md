---
title: "Computing with light in 2026: Q.ANT, Lightelligence, Lightmatter, Tsinghua's Taichi and Europe's photonic start-ups"
description: "Photonic processors have left the lab: Stuttgart's Q.ANT sells photonic servers to supercomputing centres, Shanghai's Lightelligence listed in Hong Kong, Lightmatter ran BERT and ResNet on light, and Tsinghua pushed optical neural networks to a hundred layers. Who is who, and what the chips can really do. Part 3 of our photonics series."
date: 2027-01-02T17:20:00+01:00
kind: news
category: compute
region: global
tags: [photonic computing, optical computing, Q.ANT, Lightelligence, Lightmatter, Taichi, Tsinghua University, Arago, Akhetonics, Salience Labs, photonics series]
sources:
  - https://www.techpowerup.com/354936/q-ant-unveils-npu-gen-2-photonic-fourier-transforms-power-large-language-model
  - https://www.hpcwire.com/off-the-wire/q-ant-runs-generative-ai-on-photonic-hardware/
  - https://www.jonpeddie.com/news/remember-optical-computing-its-here/
  - https://www.hpcwire.com/?p=198097
  - https://convergedigest.com/110250-2/
  - https://pandaily.com/lightelligence-optical-computing-commercialization-jul2026
  - https://lightmatter.co/blog/a-new-kind-of-computer/
  - https://www.nature.com/articles/s41586-025-08854-x
  - https://spectrum.ieee.org/optical-neural-network
  - https://www.ee.tsinghua.edu.cn/en/info/1062/2575.htm
  - https://tech.eu/2025/07/08/arago-raises-26m-to-slash-ai-energy-consumption-with-breakthrough-photonic-chip/
  - https://techcrunch.com/2024/11/28/akhetonics-gets-fresh-funding-for-a-contrarian-bet-on-all-optical-chips
logoDomain: aiwo.news
image: /images/news/photonic-computing-interference-mesh-illustration.jpg
imageAlt: "Illustration: beams of light entering a triangular mesh of interferometers from the left, splitting and recombining, and leaving on the right as bars of different heights that represent the result of a matrix multiplication"
imageCredit: "Illustration: aiwo.news"
keyPoints:
  - "Stuttgart's Q.ANT sells photonic co-processors as 19-inch servers, installed at the Leibniz and Jülich supercomputing centres; at SC26 in November it ran a language model with its NPU Gen 2+ alongside an AMD GPU."
  - "Shanghai's Lightelligence became the first pure-play photonic computing company to list, in Hong Kong on 28 April 2026; its shares rose about 380% on the first day."
  - "Lightmatter showed in Nature in April 2025 that a photonic processor could run ResNet and BERT, but its commercial focus is interconnects."
  - "Tsinghua University's Taichi chips and a 2026 hundred-layer photonic network lead academic research in China."
  - "All products are hybrids or co-processors; none replaces a GPU, and precision and memory remain the main limits."
facts:
  - label: "Commercial leader (Europe)"
    value: "Q.ANT, Stuttgart"
  - label: "First listed company"
    value: "Lightelligence (1879.HK)"
  - label: "Key research"
    value: "Lightmatter (Nature 2025), Tsinghua Taichi"
  - label: "European start-ups"
    value: "Arago, Akhetonics, Salience Labs, Lumai"
  - label: "Role today"
    value: "Co-processor alongside CPUs and GPUs"
  - label: "Series"
    value: "Part 3 of 3"
sponsored: false
---

Using light to move data is already big business ([part 2](/news/photonic-interconnects-2026-co-packaged-optics-nvidia-broadcom-ayar-labs-lightmatter/)). Using light to **calculate** is much harder, for the reasons explained in [part 1](/news/electronic-vs-photonic-chips-explained-silicon-photonics-optical-computing/): analogue precision, conversion losses and the lack of optical memory. Yet 2026 brought the first photonic processors running in real data centres and the first stock-market listing of a photonic computing company. Here are the key players.

## Q.ANT: photonic servers from Stuttgart

**Q.ANT**, a Stuttgart company founded as a spin-off of laser and machine tool maker Trumpf, is the most commercially advanced European company. It calls its chips Native Processing Units (not to be confused with the neural processing units in laptops): photonic co-processors that compute with light on thin-film lithium niobate and connect to ordinary servers via PCIe.

- **NPU 1** launched in November 2024; **NPU 2** followed in November 2025 with stronger non-linear processing, sold as a complete 19-inch server.
- Systems run at the Leibniz Supercomputing Centre near Munich and the Jülich Supercomputing Centre, and Q.ANT reported commercial orders via cloud provider IONOS.
- In June 2026 at ISC in Hamburg it ran a diffusion model and a recurrent neural network on its hardware; in September it released an open-source SDK with C and Python APIs and a simulator.
- At SC26 in November it unveiled **NPU Gen 2+**, which performs discrete Fourier transforms directly in light, and paired it with an AMD GPU to run a language model.

Q.ANT produces its chips on a dedicated line at IMS CHIPS in Stuttgart. Its pitch is not to replace GPUs but to take over specific heavy maths.

## Lightelligence: the first listed photonic computing company

**Lightelligence** (Shanghai Xizhi Technology), founded in 2017 by MIT researchers including Shen Yichen and Professor Marin Soljačić, has headquarters in Shanghai and Boston. It describes its approach as optical-electronic hybrid computing, with products in photonic accelerators and optical interconnect. On 28 April 2026 it listed on the Hong Kong Stock Exchange (1879.HK), raising about HK$2.5 billion; the shares opened around 380% above the offer price. Its revenue is still small and it made large losses in 2025. At WAIC in July it showed a deployed photonic system for access control and announced **PACE 3**, a chip with a 256×256 photonic matrix for low-latency inference. In April 2025 it published a large-scale photonic accelerator in Nature, alongside Lightmatter.

## Lightmatter: proof that light can run real models

**Lightmatter**'s Nature paper in April 2025 described a processor of six chips in one package, four photonic and two electronic, with about 50 billion transistors and one million photonic components. It ran ResNet, BERT and DeepMind's Atari reinforcement learning without retraining, at accuracy close to electronic chips. Chief executive Nick Harris has said, however, that photonic computing is likely a decade away from broad use, which is why Lightmatter's revenue comes from interconnects.

## China's research push: Taichi

At **Tsinghua University**, the groups of Lu Fang and Dai Qionghai built **Taichi** (2024), a photonic chiplet combining diffraction and interference that the team reported reached 160 TOPS per watt and ran generative tasks, followed by **Taichi-II**, trained fully optically. In May 2026 Lu Fang's group reported a photonic deep learning architecture with a hundred layers and a hundred million parameters, tackling the error accumulation that has limited deep optical networks. These are research results; energy-efficiency claims depend heavily on what is counted.

## Europe's start-up scene

Europe has an unusually dense group of photonic computing start-ups. Sifted mapped 74 European photonics start-ups in November 2026. Among those working on computing:

| Company | Base | Approach |
|---|---|---|
| Q.ANT | Stuttgart, Germany | Thin-film lithium niobate co-processor; shipping |
| Arago | Paris, France | Photonic AI processor "JEF"; $26m seed (2025) |
| Akhetonics | Berlin, Germany | All-optical digital processor; contrarian approach |
| Salience Labs | UK | Hybrid photonic-electronic chips for AI |
| Lumai | Oxford, UK | Free-space optical computing for AI inference |
| Optalysys | Leeds, UK | Optical computing for encrypted data (FHE) |

## What photonic computing can and cannot do

Today's photonic processors are good at large, repeated linear operations (matrix multiplication and Fourier transforms) where latency and energy matter. They are weak at training with high precision, at storing data and at general-purpose logic. The realistic near-term role is a **co-processor**, as Q.ANT and Lightelligence position their products, or an accelerator for narrow tasks such as signal processing, scientific simulation and fast inference at the edge.

## Outlook

The next test is whether photonic co-processors beat the newest GPUs on total system cost and energy in real workloads, not just in lab measurements. Q.ANT's data-centre installations, Lightelligence's results as a listed company and the first photonic chips from Arago and others will show in 2027 whether computing with light becomes an industry or stays a niche.

This concludes our series. Start again with [part 1: electronic vs photonic chips](/news/electronic-vs-photonic-chips-explained-silicon-photonics-optical-computing/).
