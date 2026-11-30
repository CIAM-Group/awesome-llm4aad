---
id: recrsi
short_title: RecRSI
title: 'RecRSI: Mechanism-Guided Discovery of Recommendation Algorithms'
authors: [Tingran Gan, Zhouziyue Lu, Dian Jin, Tao Li, Yang Gao, Ming Liu, Weiwen Liu, Jianghao Lin, Weinan Zhang, Yong Yu]
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.02487
code_url: https://github.com/DynamisG210/RecRSI
institutions: [sjtu, fudan, meituan]
primary_dimension: feedback
dimensions: [feedback, search, design-object]
problems: [Recommendation Algorithm Design]
featured: false
summary: Builds a task-specific mechanism grammar and searches executable recommender changes through explicit hypotheses, controlled references, and reusable experimental evidence.
---

## Why it matters

A failed recommender modification can still explain which combination to try next. RecRSI organizes search around mechanism hypotheses rather than treating every evaluated program as an isolated score. It targets algorithm implementation, including representations, scoring, objectives, and update rules. Training model weights is the evaluator's inner operation, not the only object of search.

## Core method

Researchers supply the initial recommender, data splits, editable interfaces, training protocol, and composition limits. MechSpace then constructs a task-specific registry of implementable primitives. Each primitive identifies source locations, types, parameters, and the computational path through which it affects training or prediction. An LLM proposes and reviews this registry, while a deterministic assembler checks schemas and composition constraints. This is an automatically populated but bounded design space, not unrestricted invention of arbitrary software.

Four roles propose experiments. A Mechanism Composer combines compatible changes, a Lineage Refiner develops an existing direction, a Falsification Designer tests competing explanations, and a Frontier Architect explores less-used directions. Each hypothesis specifies a reference design, the changed mechanisms, a rationale, and an expected observation. A fixed selector enforces role coverage and feasibility before allocating an experiment.

An implementer translates the selected hypothesis into code. Interface and execution checks precede training, with bounded repairs for failures. Qualified candidates run through the fixed training and validation protocol. The best algorithm changes only when validation quality improves, but unsuccessful experiments still update the shared research state. Feedback keeps the implementation reference separate from the evidence that motivated the next intervention.

For example, a failed focal-loss replacement does not erase the earlier successful pairwise-loss program. Its result instead motivates testing cosine-temperature scoring on that earlier program. This distinction lets a bad candidate inform a useful next experiment without becoming the inherited implementation.

The study evaluates four starting recommenders across four datasets. Candidate selection uses development NDCG@5, followed by retraining and final test evaluation. Experiments include three independent searches, component comparisons, matched next-step feedback tests, and continuation versus restarting. The 16-setting results combine task-specific searches with source-selected designs retrained on target datasets, which is different from running an independent search in every cell.

## Contributions

- A mechanism registry that ties research ideas to editable source locations and compatibility rules.
- Hypothesis-linked records that distinguish construction ancestry from evidence used to choose the next experiment.
- Analyses of mechanism combinations, history reuse, and continued search, alongside final ranking scores.
- Resource reporting that includes failed attempts and mechanism-space construction rather than counting only successful evaluations.

## Strengths and limitations

The concrete program examples and controlled feedback comparisons make the search behavior inspectable. Average gains are positive, but RecRSI does not beat the strongest comparator in every setting and metric. The experimental budget is a ceiling of 12 completed evaluations, and API safeguards stop some competing runs earlier. Thus equal nominal limits do not mean identical realized search effort.

Most ranking protocols use sampled negatives, with one full-catalog setting. Mechanism choices remain constrained by the supplied interfaces and composition limits. Source-based LLM review does not prove that a proposed causal explanation is correct, even when an implementation runs and improves a metric.

## What to improve

Test larger and less manually bounded mechanism spaces, full-catalog ranking, and repeated independent searches across all settings. Distinguish experimentally verified interaction effects from plausible explanations stored in feedback. Compare under matched realized compute as well as common spending limits.

## Connections

[TGR-EvoDAG](../tgr-evodag/index.md) preserves temporarily regressed recommender branches and schedules downstream adaptation when upstream changes break compatibility. RecRSI instead explicitly separates a failed hypothesis's evidence from the earlier program used as the next construction reference. Both address how an unhelpful immediate score can still inform future algorithm design, through different representations of what should be retained.

[DualEvolve](../dualevolve/index.md) makes the search orchestration itself editable using a separate process-quality reward. RecRSI keeps its experiment selector fixed and changes the mechanism hypotheses and evidence supplied to it. Their comparison concerns where accumulated research experience changes the system.
