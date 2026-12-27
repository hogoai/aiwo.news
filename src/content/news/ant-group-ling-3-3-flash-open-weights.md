---
title: "Ant Group releases Ling-3.3-flash, a 560B multimodal MoE model"
description: "Ant Group's inclusionAI team opens the weights of Ling-3.3-flash under the MIT licence, targeting multimodal understanding and efficient agent workloads."
date: "2026-12-27"
kind: "news"
category: "models"
region: "china"
tags: ["Ant Group","inclusionAI","Ling","Open Weights","Multimodal","AI Agents"]
sources: ["https://developer.ant-ling.com/en/docs/getting-started/changelog","https://huggingface.co/inclusionAI/Ling-3.3-flash","https://www.antgroup.com/en/news-media/press-releases/1798263000000"]
tools: []
logoDomain: "antgroup.com"
image: "/images/news/ant-group-ling-3-3-flash-open-weights-editorial.webp"
imageAlt: "Text, image and video streams converge into selected modules of a conceptual ceramic expert array."
imageCredit: "AIWO original AI-generated editorial illustration"
keyPoints: ["Ant Group announced Ling-3.3-flash on 26 December.","The model card lists 560B total parameters and 25B active per token.","The published checkpoint carries an MIT licence.","The model supports text, image and video inputs; API support should be checked separately."]
facts: [{"label":"Company","value":"Ant Group, China"},{"label":"Announced","value":"26 December 2026"},{"label":"Total parameters","value":"560B (rounded, developer report)"},{"label":"Active parameters","value":"25B per token"},{"label":"Context","value":"1 million tokens"},{"label":"Weights licence","value":"MIT"}]
sponsored: false
draft: false
---

Ant Group has announced Ling-3.3-flash, the latest multimodal model from its inclusionAI team. The developer's 26 December changelog lists a release of open weights, while the Hugging Face model card identifies the checkpoint as licensed under MIT.

The model retains the approximate parameter scale of its predecessor, with 560 billion parameters in total and 25 billion active per token, according to the developer. It is designed to process long-context inputs spanning text, images and video.

## A focus on useful work

Ant Group is emphasising improvements to complex tasks and agent workflows at a similar model size, rather than presenting the update as a simple increase in the number of parameters. Its model card reports improved evaluation results over Ling-3.2-flash and the company's press release describes higher throughput under its test conditions.

Those figures are useful indicators of the developer's objectives, but they are not independent validation. Differences in the evaluation environment, task selection, serving software or hardware can affect the results. Reproducing the measurements is necessary before comparing them directly with another provider's figures.

There is also a distinction between the model's architecture and the functionality exposed through a hosted endpoint. Its model card describes native support for video, whereas the release note specifically discusses text and images in the compatible chat and messages interfaces. Application developers should check the documented input formats and limits before assuming full parity between self-hosting and a remote service.

## The economics of sparse computation

Ling uses a mixture-of-experts design. Such a model can retain many parameters in different expert modules and route each token through only a fraction of them. The 25B active figure describes the computation selected for an individual token; it does not mean the complete checkpoint can be treated as an ordinary 25B desktop model.

Inference infrastructure must hold the full set of necessary weights, apply the routing mechanism, coordinate any distributed workers and retain attention caches. Long inputs and multiple simultaneous conversations can add significant memory pressure. Even when the weights are published for unrestricted download, obtaining sufficient compute capacity and operating it reliably remain separate challenges.

Our [technical explanation of mixture-of-experts models](/news/mixture-of-experts-explained-sparse-ai-models/) discusses why sparse activation is attractive and which deployment constraints it introduces. The new Ling release reinforces the importance of measuring the actual cost of a workload instead of relying on its parameter count alone.

## Open weights and deployment

The Hugging Face listing provides a model card and instructions for running the released model with SGLang and vLLM. The MIT licence is a noteworthy part of the release, though operators should still review the actual licence file, any third-party components and relevant obligations associated with the intended application.

For teams building agent systems, access to weights offers an opportunity to evaluate a model under their own workload. It can also make testing different serving configurations easier. That practical freedom does not remove the need for data security, resource planning or safeguards for actions taken by the agent.

## Why it matters

China's model ecosystem is continuing to develop alternatives for long-context and multimodal workloads. Ant Group's update is particularly relevant to enterprise applications because it targets the quality and economics of repeated agent tasks, not just conversational responses.

Competition at the infrastructure level could broaden the options available to developers outside the major proprietary model platforms. However, the actual suitability of a release for an application depends on licence, operational cost, supported languages, task reliability and deployment complexity.

## What to watch

Independent evaluations should examine long-context behaviour, visual understanding and cost per successful agent task. Deployment teams will also need to track inference-framework support and hosted interface capabilities. AIWO has reviewed the official changelog and model card; the reported benchmark and throughput improvements have not been independently reproduced for this article.
