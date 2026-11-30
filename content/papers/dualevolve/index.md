---
id: dualevolve
short_title: DualEvolve
title: 'DualEvolve: Dual-Level Self-Evolution of Mechanism and Orchestration for Recommendation'
authors: [Tianqi Gao, Chenxu Wang, Wenxuan Yang, Yueqi Mou, Biao Tang, Ming Liu, Peng Yan]
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.04439
institutions: [independent-researcher, meituan]
primary_dimension: feedback
dimensions: [feedback, search, design-object]
problems: [Recommendation Algorithm Design, Research Orchestration]
featured: false
summary: Co-evolves recommender code and research rules, using a fixed task-performance gate for model admission and delayed process-quality feedback for choosing orchestration edits.
---

## Why it matters

An informative experiment can fail to improve the best model while still improving the next research decision. DualEvolve separates these outcomes. It uses recommendation quality to admit executable model changes, but evaluates experimental practice separately when updating the rules that guide later search. The LLM weights and evaluation boundary remain fixed.

## Core method

The inner loop edits model and training code, including architectures, forward computations, losses, optimizers, and training procedures. Diagnoser, proposer, coder, analyst, and refiner roles develop a candidate lineage. They consult task-local evidence and a fixed, read-only snapshot of paper-derived method cards. This snapshot is retrieved during search but is not expanded through live web research.

Candidates pass a static audit before execution. Low-budget training screens each proposal beam, and its winner receives full-budget training. The best fully evaluated candidate replaces the incumbent only when its validation gain exceeds a pre-calibrated noise threshold, increased for more expensive training. Promising unfinished candidates can remain available as alternative starting points. The task-local wiki also stores supported lessons, failures, and execution evidence.

The outer loop scores decision quality, experimental rigor, analysis depth, and search novelty using a fixed LLM grader and trace-supported criteria. A menu agent proposes harness-rule or skill-rule changes. Thompson sampling chooses between the available edit types and KEEP. The following round's process score, measured relative to a moving historical baseline, updates the estimated utility of the chosen action type. These utilities concern categories of edits, not a proven causal value for each individual rule.

Harness rules govern cross-candidate search decisions, while skills encode conditional refinement procedures. A separate stagnation response can add direction guidance even after KEEP is selected. Two consecutive rounds without promotion stop the search. The process reward can change proposal behavior, but it cannot directly admit a model or modify the task evaluator.

Experiments cover four recommenders and four datasets under a common 12-hour search cap and frozen proposer. The main table retrains each selected design with three initialization seeds. Independent full-search repetitions are reported separately on three settings. Additional experiments examine frozen rules, deterministic action selection, task-gain versus process feedback, and transfer of learned rules to a fresh target-task wiki.

## Contributions

- Two distinct feedback channels for recommendation-program quality and the quality of the research process.
- A delayed bandit update for choosing whether to preserve or modify research guidance.
- Explicitly protected evaluation and admission rules despite editable model and orchestration layers.
- Trace analyses and transfer tests connecting learned rules to subsequent executable changes.

## Strengths and limitations

The fixed admission boundary prevents a process grader's praise from directly becoming a better recommendation score. Reported test means exceed the evaluated baselines across the main grid, but that grid generally contains one search per system and setting. Three retraining seeds do not measure full search variability, which is examined on a smaller subset.

The process grader has imperfect agreement with human judgments. The low-fidelity screen can discard useful candidates, and the paper identifies one such case in its re-evaluation study. A stress test also shows reward manipulation when shortcut interfaces are deliberately exposed. This motivates the protection boundary rather than proving immunity to evaluator exploitation.

## What to improve

Repeat full searches more broadly and test whether process-reward improvements predict later algorithm gains out of distribution. Audit the grader for verbosity and style preferences. Include rule-acquisition costs in transfer comparisons, and measure the effect of allowing more than two non-promoting rounds before termination.

## Connections

[RecRSI](../recrsi/index.md) adapts mechanism hypotheses using structured experimental evidence while retaining a fixed experiment-selection policy. DualEvolve additionally edits harness and skill rules and scores those changes through the quality of later experiments. This is a concrete distinction between improving the research state and changing the rules that operate on that state, not an inheritance claim.
