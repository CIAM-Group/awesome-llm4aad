---
id: sega
short_title: SEGA
title: "Toward Self-Evolving Geospatial Algorithms: An LLM-Driven Framework with a Case Study on Spatial Regime Discovery"
authors:
  - Xiayin Lou
  - Peng Luo
  - Liqiu Meng
year: 2026
date: 2026-11-01
venue: Annals of the American Association of Geographers
paper_url: https://arxiv.org/pdf/2611.11669
code_url: https://github.com/pengtum/GASE
institutions:
  - tum
  - university-iowa
  - mit
primary_dimension: scope
dimensions:
  - scope
  - feedback
problems:
  - Spatial Regime Discovery
featured: false
summary: SEGA evolves spatial regionalization code using synthetic ground truth and geographic knowledge, then freezes the discovered algorithm for real-data evaluation.
---

## Why it matters

Geospatial algorithms encode assumptions about spatial continuity and regional structure. SEGA investigates how execution feedback and geographic knowledge can guide changes to these mechanisms. Its important evaluation boundary is that algorithm evolution uses synthetic data, while real datasets receive the frozen result rather than influencing candidate selection.

## Core method

The framework combines an automatic seed formatter, a two-loop evolution engine and a simulation-based training protocol. The formatter produces an executable program with editable regions, an evaluator and configuration. The evolution engine reuses GeoEvolve, which builds on OpenEvolve. Its inner loop proposes, executes and selects code changes. The outer loop analyzes code and failures, retrieves relevant geographic material from a curated knowledge source and updates the instructions given to the inner loop.

The case study starts from Two-stage K-Models for spatial regime discovery. The seed first forms many small spatial clusters and then merges them into a requested number of regions. Candidate algorithms operate on geographic observations, explanatory variables and spatial adjacency, while synthetic labels remain in the evaluator. Fitness measures agreement with known simulated partitions. Static checks and subsequent inspection seek to prevent candidates from accessing evaluator information.

The discovered variants change both initialization and refinement. They test several initial cluster counts and compare the merged solutions using residual error. They also revise border reassignment with connectivity checks for donor and recipient regions, spatially weighted criteria and plateau-sensitive stopping. The resulting algorithm is therefore a reusable partitioning procedure, not a cached assignment for one synthetic map.

Evolution uses three synthetic grids. The paper reports multiple runs and five knowledge configurations, followed by evaluation over 150 simulated grids and eleven real datasets in health, climate, hydrology and voting. The selected real-data variant is chosen from synthetic performance. It runs without renewed language-model evolution or retrieval on those real datasets. Real-data metrics describe the fit and characteristics of the resulting partitions, not predictive accuracy on unseen spatial observations.

## Contributions

- Packages seed preparation, knowledge-assisted evolution and synthetic-to-real evaluation into one geospatial workflow.
- Produces concrete changes to spatial initialization, merging and boundary refinement.
- Compares structured retrieval with other knowledge channels and knowledge-free search.
- Documents cases where knowledge injection or extra search does not improve every metric.

## Strengths and limitations

Freezing the algorithm before real-data evaluation is a meaningful defense against direct tuning to those datasets. Component comparisons and multiple evolutionary runs provide more evidence than a single best trajectory. The simulation table includes the three training grids, but the paper also checks their exclusion and reports little change in aggregate values.

The seed and simulator share piecewise-linear modeling assumptions, which can favor this design family over less closely aligned baselines. Only one seed family is demonstrated. Better residual fit does not establish a universally better geographic interpretation, and improvements vary across metrics and datasets. Some evolved variants have substantial runtime outliers. Static access checks and manual inspection are useful safeguards, not a formal security guarantee.

## What to improve

Evaluate other geospatial seeds and simulators with mismatched assumptions. Include spatially held-out predictive tests when prediction is the objective, report full search and deployment costs, and make runtime stability an explicit selection criterion. Separate knowledge relevance from retrieval-channel effects through matched-content experiments.

## Connections

[AlphaEvolve](../alphaevolve/index.md) inspires the program-evolution pattern that SEGA uses through OpenEvolve and GeoEvolve. SEGA adds geographic retrieval and a synthetic-ground-truth search boundary before frozen real-data deployment. Its paper explicitly describes this indirect methodological lineage. It does not use AlphaEvolve's private implementation.
