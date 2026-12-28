---
name: "Unstructured"
tagline: "Prepare unstructured documents for AI retrieval pipelines"
description: "Document ingestion and transformation tools for partitioning, chunking and preparing data for generative AI applications."
website: "https://unstructured.io/"
company: "Unstructured"
country: "United States"
region: "us"
category: "infrastructure"
pricing: "freemium"
platforms: ["web","api"]
tags: ["Unstructured","Unstructured","Partitioning","Layout-aware parsing","Chunking"]
updated: "2026-12-28"
added: "2026-12-28T17:07:00+01:00"
startingPrice: "Free initial credit, then top-up"
openSource: true
sponsored: false
bestFor: ["RAG ingestion: Prepare documents for a vector index","PDF conversion: Extract text and structural elements","Multimedia processing: Prepare supported audio or video content","Enterprise pipelines: Automate recurring ingestion"]
features: [{"name":"Partitioning","description":"Extract elements from diverse file types"},{"name":"Layout-aware parsing","description":"Handle tables and complex layouts with appropriate strategies"},{"name":"Chunking","description":"Prepare document fragments for retrieval"},{"name":"Enrichment","description":"Use VLM-based processing where selected"},{"name":"Connectors","description":"Move content between source and destination systems"},{"name":"API","description":"Integrate transformations into data pipelines"}]
useCases: [{"title":"RAG ingestion","description":"Prepare documents for a vector index"},{"title":"PDF conversion","description":"Extract text and structural elements"},{"title":"Multimedia processing","description":"Prepare supported audio or video content"},{"title":"Enterprise pipelines","description":"Automate recurring ingestion"}]
plans: [{"name":"Personal","price":"Free initial credit, then top-up","notes":["Check current credit terms"]},{"name":"Team","price":"$0.010/page default strategy","notes":["Rates vary by strategy"]},{"name":"Business","price":"Custom quote","notes":["Negotiated volumes"]}]
pricingNote: "Pricing checked on the cited official pages on December 28, 2026. Amounts are quoted in the displayed currency before applicable tax unless the provider states otherwise. Billing periods, regional availability, quotas and promotions can change; confirm the checkout or contract."
pros: ["Multiple processing strategies","Designed for RAG pipelines","Open-source library available"]
cons: ["Hard layouts can need expensive strategies","Downstream retrieval still needs tuning","Page and media costs vary"]
gettingStarted: ["Select sample files","Choose an extraction strategy","Inspect chunks and metadata","Connect the output to a retrieval store"]
audiences: [{"name":"RAG ingestion","description":"Prepare documents for a vector index"},{"name":"PDF conversion","description":"Extract text and structural elements"},{"name":"Multimedia processing","description":"Prepare supported audio or video content"}]
faq: [{"q":"How much does Unstructured cost?","a":"Personal: Free initial credit, then top-up. Team: $0.010/page default strategy. Business: Custom quote. Confirm the current billing conditions."},{"q":"What can I use Unstructured for?","a":"Prepare documents for a vector index. Extract text and structural elements."},{"q":"Does Unstructured support an API?","a":"The cited product documentation describes API access; check authentication, plan restrictions and available endpoints."},{"q":"What should I check before adopting Unstructured?","a":"Hard layouts can need expensive strategies. Downstream retrieval still needs tuning. Page and media costs vary. Compare results on a representative test before relying on them."}]
alternatives: ["llamaindex","landing-ai"]
sources: ["https://unstructured.io/","https://www.unstructured.io/pricing"]
---

Unstructured is offered by Unstructured (United States). It provides document ingestion and transformation tools for partitioning, chunking and preparing data for generative AI applications. The relevant comparison with a generic PDF-to-text library is whether headings, tables and other document structure survive ingestion. For retrieval, that may matter more than raw extracted character count. Poor chunk boundaries can lead to missing evidence even when the original document was parsed successfully.

The current pricing page distinguishes Balanced and Best strategies at USD 0.010 and 0.015 per page, respectively, and lists separate rates for legacy strategies and multimedia. This gives developers a reason to compare extraction quality per dollar instead of selecting the highest-priced mode automatically.

For production budgeting, use a small representative workload first and record latency, failed requests, resource consumption and output quality. Include upstream preparation and downstream integration costs in the comparison; the advertised service rate is rarely the entire cost of running an AI application.

The main limitations to consider are: hard layouts can need expensive strategies; downstream retrieval still needs tuning; page and media costs vary. Before committing, follow the getting-started steps above and compare the results with the intended production requirements. This directory profile is based on public product material rather than a hands-on test.
