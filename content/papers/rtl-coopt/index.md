---
id: rtl-coopt
short_title: RTL Co-Optimization
title: LLM-Assisted Co-Optimization of RTL and Synthesis Algorithms via Bottleneck Analysis
authors:
  - Yikang Ouyang
  - Yang Luo
  - Dongsheng Zuo
  - Xiaoxiao Liang
  - Yuzhe Ma
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.29582
institutions:
  - hkust-guangzhou
  - cuhk
primary_dimension: design-object
dimensions:
  - design-object
  - search
  - feedback
problems:
  - RTL and logic synthesis co-optimization
featured: false
summary: Regional graph analysis and Bayesian guidance route bottlenecks to either RTL rewriting or synthesis-algorithm editing, followed by equivalence checks and measured whole-design integration.
---

## Why it matters

A poor circuit implementation can result from its RTL structure or from the synthesis algorithm that transforms that structure. Optimizing only one side may leave the real bottleneck untouched. This paper lets agents choose the intervention level for each region and checks whether regional gains survive integration into the complete design.

## Core method

The search state contains both RTL source and the synthesis procedures applied to it. The system partitions the current design into logic-cone regions. Each region has a corresponding control/data-flow graph and an and-inverter graph. Separate graph encoders represent computational structure and Boolean structure, using self-supervised objectives rather than requiring labeled power, performance and area data for pretraining.

A Gaussian process learns the whole-design score gain associated with a region and an optimization branch. An upper-confidence acquisition score balances predicted gain against uncertainty. An LLM router receives this guidance together with regional code and graph summaries, then assigns the region to RTL rewriting or synthesis optimization. Before sufficient observations exist, the router relies on structural and semantic analysis.

RTL workers alter the selected source fragment. Synthesis workers hold that RTL fixed and can reorder passes or modify heuristics inside an ABC pass for the selected Boolean subgraph. This makes the editable artifact broader than a list of tool settings, although an individual discovered change may be a small heuristic-parameter edit. All regional candidates in a round start from the same parent configuration.

Candidates undergo functional-equivalence checking before whole-design synthesis and measurement. A reviewer uses the transformations and measured outcomes to update branch-specific textual optimization knowledge. The model weights are not updated. The Gaussian process also incorporates the new region-branch observations.

Integration is separately validated. Candidates with positive individual gains are ordered by those gains, then applied one at a time. Each combined design is resynthesized and retained only if its current whole-design score improves. This avoids assuming that two individually useful regional edits will remain useful together. The objective weights timing, area and power relative to an initially timing-violating design.

## Contributions

- Makes both hardware source structure and synthesis-algorithm behavior editable.
- Combines numerical uncertainty with LLM interpretation when choosing an intervention level.
- Uses whole-design measurements for candidate attribution and greedy integration.
- Evaluates sixteen RTL designs against RTL-only and synthesis-only approaches, with ablations of routing, active learning and integration.

## Strengths and limitations

The examples explain why arithmetic structure may favor RTL rewriting while a control region benefits from a synthesis heuristic change. Equivalence checking and remeasurement after integration address correctness and interaction risks separately.

The experiments use one synthesis setup, one process-design kit and ten optimization rounds. The weighted objective and initially negative timing slack affect interpretation. A percentage improvement in negative slack is not a direct clock-speed multiplier. Greedy integration can miss combinations that become useful only together. The study does not establish that learned regional policies transfer across larger designs, process technologies or independent runs, and post-synthesis estimates are not fabricated-chip measurements.

## What to improve

Measure total model and tool costs, repeat searches and test cross-design transfer. Compare greedy integration with limited interaction-aware combination search. Evaluate post-layout timing and power, and make source-level synthesis modifications independently reproducible.

## Connections

[HLSClaw](../hlsclaw/index.md) also couples source transformations with downstream hardware decisions. HLSClaw alternates restructuring and directive search using synthesis feedback. This work instead routes each region between RTL and synthesis-algorithm branches and explicitly tests their integration. The comparison highlights two different ways to coordinate optimization levels.
