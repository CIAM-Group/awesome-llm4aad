---
id: morse
short_title: MORSE
title: 'MORSE: Optimizing Streaming Memory Design via Open-World Auto-Research'
authors:
  - Ce Zhang
  - Jianshu Zhang
  - Jinxi He
  - Xiyuan Yang
  - Pan Wang
  - Han Liu
  - Katia Sycara
  - Yaqi Xie
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.30011
institutions:
  - carnegie-mellon
  - northwestern
  - uiuc
  - university-pittsburgh
primary_dimension: search
dimensions:
  - search
  - design-object
  - feedback
problems:
  - Streaming video memory design
  - Online video question answering
featured: false
summary: MORSE evolves causal video-memory programs while allowing controlled research into external pretrained tools and explicitly trading answer quality against write and query costs.
---

## Why it matters

A streaming memory must decide what to compute and preserve before it knows the next question. Optimizing only the stored frames can miss useful representations and expensive repeated work. MORSE searches the executable read-write pipeline and the tools it can use.

## Core method

Each candidate is a memory harness with causal write operations and query-time read operations. Recent video covers 16 seconds and persistent visual memory holds 64 frames. Text and vector records do not share that strict frame bound, so the entire memory footprint is not fixed. A chosen answer model remains fixed within a search run.

A coding agent reads training traces, proposes changes and can conduct external research through a controlled broker. It may request pretrained nongenerative models or tools. A host reviews provenance, licenses and integration before making them available. The editor cannot freely install dependencies or retrieve benchmark answers. Human or host integration is therefore part of the research workflow.

The search has an accuracy stage and a later efficiency stage. A round explores multiple candidates and can merge compatible ideas, including ideas from earlier rejected patches. Each resulting program is re-evaluated. The search score uses the probability assigned to the valid answer option as a smoother signal than binary accuracy.

Accuracy-stage acceptance requires a minimum score gain. Efficiency-stage updates must reduce estimated query latency while meeting local and cumulative answer-regression limits. Write processing must remain faster than the incoming stream. Identical model calls are cached to support paired comparisons. Search uses a fixed call-cost model, followed by real serving measurements for the final design.

Discovered programs use external visual features selectively and move reusable computations from the query path into the write path. Not every researched tool survives validation. Proposed optical-flow and cropping mechanisms, for example, should not automatically be described as components of the final accepted program.

## Contributions

- Expands memory-program evolution to controlled external tool research.
- Separates quality improvement from subsequent efficiency refinement with explicit regression limits.
- Evaluates multiple fixed answer backbones, held-out streaming benchmarks and an additional driving setting.
- Analyzes where computation moves between write and read stages.

For one reported Qwen configuration, OVO accuracy reaches 75.1 compared with 72.0 for MemEvo, while query latency falls from 1.80 to 0.30 seconds. These gains come from the complete evolved system, not an isolated external model replacement.

## Strengths and limitations

The causal protocol and stage-specific gates make the optimization target inspectable. The paper also reports an external-research ablation rather than assuming access to more tools must help. However, serving costs exclude the full search process, and write-stage work can increase when query work decreases. Persistent text and vector growth needs separate accounting.

The host's dependency-review role limits claims of fully autonomous open-world discovery. Search repetition and confidence intervals are limited, and optimizing a probability surrogate need not preserve actual answer accuracy under distribution shift. Results depend on the chosen visual tools and answer backbone.

## What to improve

Measure total memory growth, write latency, query latency and research cost together. Repeat search under equal tool-integration budgets and test fresh streams with shifted event frequencies. Audit whether the accuracy-stage and efficiency-stage gates remain reliable when surrogate scores and answer decisions disagree.

## Connections

[MemEvo](../memevo-video/index.md) adds memory operators within fixed causal roles and a fixed model environment. MORSE instead revises the streaming read-write harness and requests host-reviewed perception tools, trading a constrained operator interface for a changing capability inventory under latency gates. This compares design boundaries, not a strict generalization or a claim that MORSE modifies MemEvo's source code.

[MAPE](../mape/index.md) searches conversational memory programs and emphasizes raw evidence plus query-specific composition. MORSE makes the read-write allocation explicit for a stream and moves reusable visual processing earlier to improve serving latency. This comparison separates token-amortization objectives from real-time memory-design constraints.
