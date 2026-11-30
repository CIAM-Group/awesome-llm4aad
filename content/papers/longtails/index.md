---
id: longtails
short_title: LongTails
title: 'LongTails: Automated Research in Optimization'
authors:
  - Alexander Tyurin
  - QuocViet Pham
  - Valentin Khrulkov
  - Ivan Oseledets
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.13872
code_url: https://github.com/k3nfalt/longtails
institutions:
  - axxx
  - applied-ai-institute
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
  - scope
problems:
  - Convex and Nonconvex Numerical Optimization
  - Stochastic Optimization
  - Oracle Complexity Analysis
  - Monotone Operator Problems
featured: false
summary: LongTails searches for optimization algorithms and oracle-complexity bounds under fixed formal specifications, admitting results through Lean proofs and human review of scope and novelty.
---

## Why it matters

An optimization algorithm can look effective numerically while lacking a valid complexity guarantee. Conversely, a claimed improved bound may silently assume more information than the earlier problem allowed. LongTails makes the problem specification and permitted oracle access explicit, then asks research agents to find algorithms with better certified oracle budgets.

## Core method

The fixed object is a Lean `Setup`. It specifies the instance class, public input available to the algorithm, hidden parameters, permitted queries and replies, admissibility conditions and success criterion. A `Complexity` is a sufficient oracle-call budget. The search target is not simply a short proof or a small formula. It is a theorem that an algorithm obeying the Setup attains the required success criterion within that budget.

Quantifier order is important. The algorithm constructor is selected before the hidden instance and oracle, and receives only the declared public input. It therefore cannot choose a method by inspecting an unavailable minimizer. The convergence proposition executes the constructed algorithm using the specified oracle and budget. Comparator checks the target statement against the fixed Setup, audits the budget and rejects incomplete proofs or unpermitted axioms.

The research workflow uses a researcher agent and a reviewer agent. They iterate on algorithms, guarantees and proofs until the reviewer accepts a result. Runs can pursue a general optimization topic or a human-specified gap in known guarantees. Human researchers then check that the formal Setup represents the intended problem and that the proposed novelty claim is justified. The formal checker does not replace this semantic and literature review.

One worked result designs a damped accelerated gradient method under generalized smoothness. A local curvature estimate controls extrapolation. The observed gradient norm supplies a new curvature scale, and an underestimated scale triggers a damped update and a larger estimate for the next step. Otherwise, the method accepts the full accelerated update and reduces the estimate. A potential argument separates low-curvature iterations from costly high-curvature blocks, yielding a gradient-only complexity improvement in the specified regime.

## Contributions

- Provides a reusable formal interface for algorithm discovery with explicit oracle accounting.
- Reports more than 100 checked results across deterministic and stochastic optimization and monotone problems.
- Includes explicit comparisons of assumptions, improved terms and trade-offs rather than treating every new bound as uniformly better.
- Releases theorem statements, formal proofs and research tooling.

## Strengths and limitations

The distinction between public algorithm inputs and hidden analysis parameters addresses a subtle source of invalid claims. The shared interface also allows repeated improvement of a bound without changing the underlying question.

These are theoretical guarantees, not a benchmark showing that every discovered method is faster in practice. Improved asymptotic terms can coexist with worse constants, extra oracle calls or more restrictive assumptions. Some results broaden a known method's guarantee rather than discovering a wholly new algorithm. Formal verification establishes the encoded statement, while intended meaning and novelty still require human scrutiny. The paper's large result collection makes independent expert review of every comparison substantial work.

## What to improve

Provide compact, independently reproducible review packages for each result, including the exact baseline theorem and all assumption differences. Benchmark selected methods numerically, especially where constants are large. Report failed searches, agent budgets and the cost of human specification review.

## Connections

[Agentic Runtime Proofs](../lean-runtime/index.md) designs evolutionary algorithms together with Lean-checked runtime arguments. LongTails explicitly places that line of work alongside its broader numerical-optimization interface. The common question is how to search for an algorithm and certify its resource bound without letting the design change the formal problem.

[AutoAssumption](../autoassumption/index.md) instead makes internal algorithm assumptions editable and re-proves the affected claims while preserving its field-level problem contract. LongTails keeps the Setup fixed and improves the attainable oracle-complexity guarantee. The distinction concerns the object searched and the role of empirical evaluation, not permission to change the task specification.
