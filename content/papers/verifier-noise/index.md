---
id: verifier-noise
short_title: Verifier Noise
title: 'Verifier Noise Is a Temperature: Testing Tilt Predictions in Finite-Budget LLM-Guided Search'
authors:
  - Xiaomeng Li
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.09699
institutions:
  - link-heart-limited
primary_dimension: feedback
dimensions:
  - feedback
  - search
problems:
  - Online bin packing
  - Traveling Salesman Problem
  - Noisy program selection
featured: false
summary: A theoretical and empirical study tests how noisy acceptance gates, cached scores and parent-dependent program edits change finite-budget LLM search.
---

## Why it matters

A search loop may repeatedly select programs that outperform their parents on small samples without improving their true performance. The evaluator's sampling procedure changes which candidates survive. This paper studies whether a statistical model can predict those effects before a program search begins, and carefully distinguishes mathematical guarantees from failed empirical extrapolations.

## Core method

The analysis separates three procedures. Re-evaluated search scores both parent and child afresh at every comparison. Cached search compares a new score with the incumbent's stored score. Independent sampling generates candidates from a fixed seed prompt and selects the best observed score. Comparisons account for the fact that re-evaluation spends two evaluations per step.

Under a reversible proposal kernel and logistic score differences, the re-evaluated process has an exact exponentially tilted stationary distribution. With general symmetric noise, a related result applies to a small-step diffusion limit. A minibatch-size approximation treats evaluation precision as an effective selection temperature. These conditions are assumptions, not established properties of LLM editing. In particular, paired minibatches can have asymmetric, discrete and candidate-dependent noise.

The empirical design generates executable Python priority functions for online bin packing and nearest-city selection in traveling-salesman construction. A proposer receives its parent and either a small-edit, neutral or substantial-rewrite instruction. Failed programs cannot be accepted. Each program runs on a fixed pool of 200 instances, with minibatch scores derived from stored per-instance results. The full-pool score is the study's quality target, so this is a search-dynamics experiment rather than a held-out generalization study.

Unselected mutation walks estimate the candidate-quality distribution and acceptance-noise scale. Predictions are committed before selected searches run. Subsequent registered tests vary minibatch size, proposer instructions, starting programs and run length. A separate prompt-domain experiment checks transfer of the empirical calibration rule. An exploratory comparison also measures how cached winning scores become optimistic and increasingly difficult to surpass.

## Contributions

- Derives exact and approximate selection laws with explicit restrictions on the proposal and noise processes.
- Tests predicted values rather than interpreting the expected benefit of larger evaluation batches as sufficient confirmation.
- Shows that finite-budget editing searches can fall below a calibrated prediction, while near-independent rewrites can exceed it.
- Reports failed cross-domain predictions and corrections for shared proposals and biased pooling of parent observations.

## Strengths and limitations

The paper's main value is its separation of conditional theory, preregistered tests and post-hoc explanations. The title should not be read as a proven universal law for LLM program evolution. Runs from different starting programs do not establish a common stationary level within the tested budgets, and the fitted inheritance correction fails to transfer to prompt optimization.

Experiments cover two combinatorial tasks, one proposer-model family and limited seeds. Some reweighting estimates have very low effective sample sizes. Prompt scores are frozen single model evaluations, not expected accuracy under repeated generation. Several effects are sensitive to uncertainty estimation or individual starting programs.

## What to improve

Test independent evaluator datasets, longer calibration walks and randomized starting-program selection. Compare paired and unpaired re-evaluation directly. Develop finite-budget models that represent program structure and heterogeneous noise rather than assuming a reversible scalar-quality process.

## Connections

[Mutation Dynamics](../mutation-without-variation/index.md) removes fitness selection to measure structural attractors in repeated program mutations. This paper also measures unselected mutation walks, but then asks how noisy fitness gates change the distribution of executed program quality. Their comparison separates convergence caused by the proposer from convergence caused by acceptance. Neither establishes that a short mutation walk has reached a universal stationary distribution.
