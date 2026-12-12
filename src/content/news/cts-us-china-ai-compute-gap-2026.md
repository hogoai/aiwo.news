---
title: "US–China AI compute gap: why chip production, installed capacity and access tell different stories"
description: "A new CTS assessment estimates a large US compute advantage. AIWO examines its measurement framework, policy scenarios and implications for the global AI industry."
date: 2026-12-12
kind: news
category: compute
region: global
image: /images/news/cts-us-china-ai-compute-gap-2026.svg
imageAlt: "Bar chart of CTS estimates for US and allied production, US installed compute and US company compute use relative to China"
imageCredit: "AIWO visualization based on CTS Figure 12"
tags: [AI Hardware, AI Compute, Semiconductors, China, United States, Export Controls, Data Centers]
sources:
  - https://techstatecraft.org/compute/
  - https://arxiv.org/abs/2612.07852
  - https://techstatecraft.org/wp-content/uploads/2026/12/A-US-China-Net-Assessment-in-AI-Compute_Pilz-and-Khan_December-2026_2026-12-04_1348-ET.pdf
keyPoints:
  - "CTS estimates an approximately eightfold US advantage in compute use, versus an elevenfold advantage in installed capacity."
  - "The production comparison includes US allies and is not a US-only manufacturing statistic."
  - "The report's 2030 scenarios are conditional projections, not observed outcomes."
sponsored: false
---

A new assessment from the Center for Technology & Statecraft (CTS), dated December 3, 2026, attempts to quantify the computing resources behind the US–China AI competition. Written by Konstantin F. Pilz and Saif M. Khan, the study offers a useful distinction between the origin of accelerators, their physical deployment and the organizations that ultimately use them.

## Three different measures of computing power

CTS estimates the following ratios for the end of 2026, using China as the denominator.

| Measure | Comparison | Estimated ratio |
| --- | --- | ---: |
| Production | US and allies / China | 73× |
| Installed capacity | US / China | 11× |
| Compute use | US entities / Chinese entities | 8.1× |

The report normalizes heterogeneous hardware using B300-equivalent compute. It estimates roughly 21 million such equivalents worldwide, with Chinese production accounting for approximately 1.4%. Its estimates for installed capacity and use have substantial uncertainty: the reported ratio intervals are 7–17 and 5.2–12.1 respectively.

## Why the distinction matters

A chip designed in one country can be fabricated in another, installed in a third and used by a customer elsewhere. A national manufacturing statistic therefore cannot establish how much computing power a particular AI developer can access.

The authors attribute the narrowing gap across the three layers partly to imports and cross-border cloud services, including activity they classify as illicit. Such estimates should not be treated as independently audited inventories.

For semiconductor companies, the distinction is important because domestic fabrication, memory availability, packaging and system integration are different industrial capabilities. For cloud operators, the relevant questions include utilization, power availability, networking and customer access.

## The policy scenarios

CTS models three possible trajectories for the ratio of US to Chinese compute use in 2030.

| Scenario | Estimated ratio |
| --- | ---: |
| No additional controls | 6.2× |
| Targeted additional controls | 13× |
| Comprehensive additional controls | 71× |

These are outputs of the authors' assumptions, not predictions guaranteed to occur. The report explicitly advocates policies intended to preserve or expand the US advantage.

## AIWO analysis: compute is not intelligence

The study is useful as a framework for understanding industrial capacity, but a hardware-equivalent inventory does not directly measure model quality. Effective training and inference depend on software efficiency, memory bandwidth, interconnects, scheduling, reliability and the quality of data and algorithms.

An accelerator fleet can also be constrained by electricity supply, cooling or network bottlenecks. Conversely, better model architectures and inference optimization can improve useful output without a proportional increase in installed arithmetic capacity.

For European industry, the question is broader than which country leads. Equipment suppliers, semiconductor manufacturers, energy providers and industrial AI developers occupy different positions in an interconnected value chain. Their exposure to policy changes and their opportunities for technological differentiation should be assessed separately.

## What to watch next

AIWO recommends tracking effective compute utilization, domestic manufacturing yields, memory and packaging capacity, electricity availability and independently measured model performance. These indicators would help distinguish changes in physical infrastructure from changes in practical AI capability.

The CTS assessment is a valuable starting point for that discussion, not its final answer. Independent research from Chinese, European and other institutions would provide useful complementary perspectives.

## Original report

- [CTS: A US-China Net Assessment in AI Compute](https://techstatecraft.org/compute/)
- [Academic preprint, arXiv:2612.07852](https://arxiv.org/abs/2612.07852)

*Editorial note: This article is an original news analysis of the report and its published summary, not an independent replication of its estimates or an endorsement of its policy recommendations.*
