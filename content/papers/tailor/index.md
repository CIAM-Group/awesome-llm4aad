---
id: tailor
short_title: TAILOR
title: 'Robustness Starts with the Objective: Designing and Certifying Robust LLM-Generated Heuristics'
authors: [Pantea Karimi, Roozbeh Bostandoost, Dany Rouhana, Siva Kesava Reddy Kakarla, Pooria Namyar, Mohammad Alizadeh, Venkat Arun, Behnaz Arzani]
year: 2026
date: 2026-10-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.00504
institutions: [mit, umass-amherst, microsoft-corporation, ut-austin]
primary_dimension: feedback
dimensions: [feedback, search]
problems: [GPU Batch Admission, VM Packing, Server Placement, Vector Bin Packing, Online Weighted Matching, Traffic Engineering]
featured: false
summary: Uses the tail of paired candidate and baseline cost differences to guide heuristic generation, then independently certifies distribution-specific improvements without computing optimal solutions.
---

## Why it matters

A generated heuristic can improve its average score while badly regressing on a minority of workloads. Adding difficult examples does not by itself determine how those regressions should be weighted. TAILOR changes the search objective and separates empirical candidate discovery from statistical certification of a fixed replacement heuristic.

## Core method

For each workload, execute the candidate and an established baseline and subtract their costs. Negative differences mean improvement. Instead of averaging all differences or taking a single percentile, score the average of the worst tail using conditional value at risk, or CVaR. The main experiments use the worst 5%. Pairing controls for workload difficulty, while averaging the tail captures the severity beyond its boundary.

A preflight stage can rule out an unattainable certification target. If the baseline already matches a valid lower bound on sufficiently many workloads, no feasible replacement can make the requested worst-tail average strictly negative. A one-sided confidence bound supports this rejection. Passing preflight only means the target has not been ruled out. The stage can be skipped when a useful lower bound is unavailable.

During synthesis, an existing coding-agent harness generates and tests executable heuristics using empirical paired CVaR as feedback. The main implementation uses Engram, with comparisons across additional harnesses. This is an objective and certification framework, not a new population search architecture. Candidate code is constrained by the task interface and execution checks.

After selection, freeze the heuristic and evaluate it on independent workloads never shown during synthesis. A DKW-based upper confidence bound accounts for both finite-sample uncertainty and a manually justified maximum possible regression. A negative upper bound certifies improvement in the mean and the CVaR of the optimality gap, through a mathematical inequality that avoids computing the optimum. Azure VM packing instead enumerates its declared finite population and uses exact population CVaR.

Experiments hold the model, search harness, and budget fixed when comparing objectives. They include five synthesis runs per configuration, three systems case studies, and additional packing, matching, and routing benchmarks. The paper reports successful certification for 24 of 35 runs across six of seven searched benchmarks. Online vector bin packing does not certify, and makespan is rejected by preflight before synthesis.

## Contributions

- A baseline-relative tail objective that distinguishes improving typical workloads from controlling severe regressions.
- An optimum-free sufficient condition for improving both average cost and tail optimality gaps.
- Separate preflight, synthesis, and independent certification stages.
- Experiments showing how the objective changes the generated admission policies and their failure patterns.

## Strengths and limitations

The independent certification stage is stronger than reporting a favorable empirical tail score alone. Its guarantee is nevertheless per fixed candidate and conditional on the declared distribution, feasible outputs, independent samples, and a valid regression bound. It does not promise improvement on every individual workload or under distribution shift.

Regression bounds currently require manual reasoning and can be conservative. Some generated server-placement heuristics violate runtime allowances on unseen inputs despite satisfying training-time filters. The best observed heuristic comparison is not a guarantee that every synthesis run outperforms human design. No verified implementation release was identified.

## What to improve

Automate regression-bound derivation, incorporate runtime into the certified objective, and study recertification under workload drift. Report the joint cost of synthesis, certification samples, and manual bounding work. Keep certificate data independent when selecting among multiple synthesized candidates.

## Connections

[CVaR-RMD](../cvar-rmd/index.md) uses empirical tail loss to rank programs within evolutionary search. TAILOR additionally scores paired differences against a fixed baseline and reserves independent data for a statistical improvement certificate. The distinction is between risk-sensitive search fitness and evidence sufficient to certify a selected replacement, not a claim of direct inheritance.
