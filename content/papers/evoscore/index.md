---
id: evoscore
short_title: EvoScore
title: 'EvoScore: LLM-Guided Evolutionary Program Search for Online Two-Dimensional Strip-Packing Heuristics'
authors:
  - Mariusz Kaleta
  - Waldemar Kołodziejczyk
  - Izabela Zoltowska
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.35655
institutions:
  - affiliation-not-disclosed
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
  - search
problems:
  - Online Two-Dimensional Strip Packing
featured: false
summary: EvoScore evolves distribution-specific placement scores within a fixed geometric packing scaffold and selects deployment rules against classical seeds on separate validation data.
---

## Why it matters

Online packing must place each rectangle before future items are known. A general language model does not need to invent an entire geometric engine to improve this decision. EvoScore fixes the generation of feasible placements and searches for a compact program that ranks them for a particular item distribution.

## Core method

A MaxRects representation maintains free space. For each arriving rectangle, the scaffold enumerates corner placements in both orientations, removes duplicates and unsupported placements, sorts them geometrically and caps the candidate list. The evolved function receives the strip width, placed items, one candidate and the entire candidate set. Access to all candidates allows relative ranks and normalization, which a strictly isolated per-placement interface cannot express.

The search follows FunSearch's island database and execute-score-retain cycle. Five classical rules initialize twelve islands. Prompts contain elite program examples and a short description of the target distribution. The generator switches among three low-cost model families after repeated malformed proposals or stagnation. Code passes formatting cleanup, syntax checks, a timed smoke test and then a batched evaluation on complete packing episodes.

Fitness is negative mean strip height on 100 evolution episodes. After search, the eight best evolved programs and the original seeds are evaluated on 50 separate validation episodes. An evolved rule is deployed only if it beats the best seed there. Final results use a third pool of 100 episodes. This is a practical selection safeguard, not a guarantee against losses on future data.

The discovered programs often preserve a seed's dominant criterion and add geometric tie breakers, such as wall proximity, support from below or local gap penalties. Some changes are more substantive. A weak contact-only seed acquires an explicit height penalty, while a logistics-data program reconstructs skyline support. The paper traces these decisions to the resulting code instead of treating every improvement as a new packing paradigm.

## Contributions

- Designs a candidate-set scoring interface for LLM search in online two-dimensional packing.
- Combines classical warm starts, model switching, distribution-conditioned prompts and validation-based fallback.
- Tests 72 synthetic classes and a logistics catalog with separate evolution, validation and test pools.
- Compares direct catalog-based evolution with evolution using fitted distribution statistics.

## Strengths and limitations

The deployment artifact is a CPU scoring function requiring no language-model calls. EvoScore beats the best classical competitor in 60 of 72 synthetic classes, ties in two and loses in ten. Its mean advantage over a matched FunSearch recipe is smaller than its advantage over classical rules.

Each main class receives one search run, so outcome variance is not fully characterized. The four modifications are tested jointly rather than individually. Rules are specialized to their own classes, and cross-class generalization is not established. Fitted statistics work particularly well on long logistics episodes, while short episodes do not show the same equivalence. Readable source is also not evidence that users can reliably understand its behavior.

## What to improve

Repeat complete searches across seeds and isolate each modification. Test distribution drift, a generalist rule and multiple catalogs. Measure full scoring overhead when candidate sets grow, and verify that code simplification preserves decisions before removing redundant expressions.

## Connections

[FunSearch](../funsearch/index.md) is the explicitly inherited search scaffold. EvoScore adapts its island-based program evolution to geometric placement scoring and adds a separate deployment-selection stage.

[ERDR](../erdr/index.md) also changes how evaluation protects a generated heuristic from narrow training behavior. ERDR repeatedly uses validation during survivor selection and penalizes unstable runtime. EvoScore reserves validation for final selection against classical incumbents. These are distinct uses of validation, not equivalent guarantees of transfer.
