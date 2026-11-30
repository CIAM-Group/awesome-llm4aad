---
id: a-train
short_title: A-Train
title: 'A-Train: Agentic End-to-End Optimization for Efficient ML Training'
authors:
  - Hao (Mark) Chen
  - Jiakun Fan
  - Dongsheng Yang
  - Neiwen Ling
  - Yufa Zhou
  - Yuxuan Xia
  - Hongxiang Fan
  - Qing Xiao
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.35680
institutions:
  - bytedance
  - imperial-college
  - virginia-tech
  - duke
  - nyu
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
  - scope
problems:
  - Training algorithm and systems co-design
featured: false
summary: A-Train searches executable training algorithms and systems code jointly, selecting changes by time to a fixed quality target under a protected evaluator.
---

## Why it matters

Reducing step time can miss a larger opportunity if a different update rule reaches the same quality in fewer steps. A-Train lets a coding agent modify the learning procedure and implementation together. Its connection to automated algorithm design lies in the executable trainer it produces, not simply in training a language model.

## Core method

A single coding agent maintains a persistent workspace and an experiment log. It can change training logic, precision handling, kernels, batching and caching. Each experiment is a patch against an accepted parent. Rejected ideas can remain in the workspace for further development, but the official lineage advances only through changes that pass the evaluator.

The target is wall-clock time to a fixed quality threshold. Recipe parameters are controlled and refitted by the evaluator, which prevents a search from obtaining all its apparent advantage through a favorable tuning comparison. Hidden validation data and coarse feedback reduce direct fitting to the evaluation examples. At final evaluation, the discovered trainer is frozen and its recipe is refitted on new data.

Three checks form the acceptance boundary. File-integrity checks protect the evaluator. A semantic review looks for protocol violations in the code. Complete training then measures the quality target on hidden data. Quality tolerances refer to the original reference, rather than the most recently accepted candidate, so small allowed deviations cannot accumulate unchecked across generations.

Evaluation can overlap with continued work, but official decisions preserve submission order and rebase candidates against the accepted parent. Verified patches become reusable starting points for later tasks. Discovered changes include gradient representations based on magnitude ordering, folded scaling for low-precision gradients, and alternate compile-time representations that preserve the intended computation. Speech experiments also exploit freezing and caching when the resulting training procedure still meets the quality requirement.

## Contributions

- Treats the learning algorithm and systems implementation as a joint editable artifact.
- Uses time to quality, rather than throughput alone, as the final selection criterion.
- Combines protected evaluation, hidden data, recipe refitting and asynchronous search.
- Examines language and speech workloads on datacenter GPUs, a consumer GPU and a CPU, including model and hardware transfer settings.

## Strengths and limitations

The fixed-reference quality check and recipe-controlled comparisons address several ways to obtain misleading training speedups. Four fixed-model, fixed-device searches meet the main held-out targets after refitting. The paper also documents failures and workload-specific safeguards instead of presenting transfer as uniformly successful.

The searches remain expensive, and reported monetary accounting does not cover every hardware or historical cost. One hardware transfer needed a manual optimizer-memory patch to fit the target device. An unseen model activated a correctness guard but became slower, showing that preserving quality does not imply useful speed transfer. The reusable-library experiments have few independent search seeds, and a semantic LLM review is not a formal proof of protocol compliance.

## What to improve

Measure full discovery cost and amortization over realistic repeated training jobs. Repeat searches with independent seeds and stronger automated protocol checks. Separate automatic transfer from configurations requiring human repair, and broaden quality tests beyond the current datasets and loss targets.

## Connections

[InfraRSI](../infrarsi/index.md) preserves a declared training workload while optimizing launch settings and source patches for throughput. A-Train explicitly changes the search boundary by allowing the learning procedure itself to vary and judging complete time to quality. This is a substantive difference in what the agent may design, not a claim that one is a direct extension of the other.
