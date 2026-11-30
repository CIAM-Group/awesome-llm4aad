---
id: dive
short_title: DiVE
title: 'Diversity over Scale: Recursive Self-Improvement with Ensembles of Small Open-Weight Models'
authors:
  - Navapat Nananukul
  - Mayank Kejriwal
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.28420
institutions:
  - southern-california
primary_dimension: search
dimensions: [search, feedback]
problems: [Machine Learning Pipeline Design, VLIW Kernel Optimization]
featured: false
summary: Five small models propose program revisions from a shared incumbent and failure log, with execution scores selecting the next shared program and strategy notes.
---

## Why it matters

A cheap coding model may be unreliable without being useless. Its occasional useful change can complement another model's strengths. DiVE asks whether small models should compete after generating candidate programs, rather than allocating each proposal to a model chosen in advance. The object being improved is executable task code, not the language models' weights.

## Core method

The search state contains one best program, its author's short strategy notes, and a separate log of the five most recent failures. Each round gives the same task, incumbent, notes, and failure records to every model. Each model proposes a complete replacement program, an idea card explaining its approach, and revised notes. A missing idea card makes the proposal invalid before execution.

Candidates run through a fixed evaluator. Crashes, invalid outputs, and resource violations receive failure scores. The highest-scoring candidate replaces the incumbent only if it improves the practice score. Its notes become shared context for every model in the next round. Failed candidates never replace the incumbent, but their idea cards and error locations enter the shared failure log. This separates transferable debugging experience from code that is safe to inherit.

The main study uses five open-weight models with 8 to 12 billion parameters. It compares their ensemble, each member alone, and two larger models across 22 MLE-bench Lite competitions. All runs use the same start, evaluator, memory mechanism, and 200-round schedule. However, an ensemble round evaluates five programs while a single-model round evaluates one. The experiment therefore holds rounds fixed, not candidate evaluations or dollar cost. The language models are called through hosted providers, while candidate ML programs run under CPU and memory limits.

Search feedback comes from a practice split of the public training data. The returned program is trained using the public data and assessed on the separate MLE-bench test set. A second experiment applies the same search structure to a VLIW kernel scored in simulated cycles, with either minimal correctness feedback or the first failed check.

## Contributions

- A model-ensemble search loop that shares both successful program state and failed execution experience.
- Member-attribution analysis showing that improvements often build on another model's previous program.
- Comparisons reporting final task quality, valid-program rates, API cost, and search progress rather than treating model size as the only budget measure.
- A small cross-domain test of whether the ensemble effect also appears in executable kernel optimization.

## Strengths and limitations

The shared-start and shared-harness controls make the within-study model comparisons informative. On the ML tasks, the ensemble improves over the average member and the tested 70B model. Its advantage over the best small model is not statistically significant, and the tested 122B mixture-of-experts model remains stronger overall. Claims that diversity replaces scale should be read within those limits.

The ensemble spends five evaluations per round, and the main comparison uses a single search seed. Memory and failure logging are included in every run, so the comparison does not separately establish their causal contributions. The kernel result covers one simulated task. It is not evidence of broad hardware-optimization superiority or a fully self-modifying research system, since the evaluator and search rule remain fixed.

## What to improve

Compare heterogeneous ensembles with equal-cost repeated sampling from one model. Repeat searches across seeds and separately ablate notes, failure sharing, and proposer diversity. Include candidate execution cost and wall-clock latency alongside API spending, especially when evaluations are much more expensive than generation.

## Connections

[ShinkaEvolve](../shinkaevolve/index.md) also allocates program proposals across several LLMs, but its bandit selects a proposer before generation using previous improvement rewards. DiVE calls every ensemble member on the same incumbent and selects after execution. The comparison isolates a concrete allocation choice: adaptive single-proposer sampling versus more expensive per-round competition with immediate sharing of the winner.
