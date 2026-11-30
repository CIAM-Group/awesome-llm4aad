---
id: evotrias
short_title: EvoTrias
title: 'Where Autonomy Belongs: A Separation of Powers for Agentic Program Evolution'
authors:
  - Zhengyang Ai
  - Tong Liu
  - Jingxian Tang
  - Xiaobing Du
  - Tao Xiao
  - Fengshi Zhang
  - Zishuo Li
  - Xiaodong Ai
  - Pinyan Lu
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.15309
code_url: https://github.com/openJiuwen-ai/FAST-Evolve/tree/main/evo_trias
institutions:
  - huawei
  - sufe
primary_dimension: design-object
dimensions:
  - design-object
  - search
  - feedback
  - scope
problems:
  - Mathematical Program Search
  - Systems Algorithm Optimization
  - Competitive Algorithm Design
  - CP-SAT Local Search Optimization
featured: false
summary: EvoTrias separates search governance, autonomous program construction and private evaluation through typed contracts and runtime-enforced boundaries.
---

## Why it matters

A coding agent can inspect a repository and repair an implementation, but giving that same agent unrestricted control of search history and evaluation can create unnecessary cost and unreliable scores. EvoTrias studies where autonomy should reside. Its central artifact is a program-evolution system with separate owners for cross-round decisions, candidate construction and official judgment.

## Core method

Structured Governance maintains settled candidates, their lineages, scores and accumulated experience. It chooses a parent and inspiration programs for each new task. Selection combines candidate quality, exploration and descendant potential, while lineage-level rules rebalance search effort. As the budget is consumed, exploration is reduced. A task receives a bounded context capsule rather than the entire raw search history.

Open Proposal is an ordinary coding agent operating inside that capsule. It can inspect relevant code, decide which files to change, compile, run permitted development checks and repair errors. Each task returns one candidate artifact through the agreed interface. The host runs a rolling queue of independent task executors, so completed evaluations influence later tasks without changing contexts already assigned to running tasks.

Governance also controls two experience channels. Substantial improvements, regressions and failures trigger condition-scoped notes. A plateau can trigger a separate actor to suggest distinct research directions with bounded reuse. The proposing agent writes this content, but governance validates and admits it. This prevents one local attempt from unilaterally changing shared search policy.

Protected Judgment keeps evaluator implementation and fixed test evidence private while exposing the public task contract, objective, metrics and limits. Runtime hooks deny evaluator reads and unauthorized access to sibling results. Official evaluation returns validity, fitness and aggregate metrics. These measures protect an information boundary within the evaluated workflow, rather than constituting a general security proof against every possible bypass.

Experiments cover mathematical search, systems tasks and Frontier-CS. A repository-scale case evolves CP-SAT local search through patches to OR-Tools. Controlled studies change ownership of governance, evaluator exposure, concurrency and agent host. The exposure experiment separately checks original, IID and OOD signal-processing instances.

## Contributions

- Defines ownership boundaries for three distinct decisions in program evolution.
- Combines autonomous repository editing with structured, inspectable cross-round search state.
- Measures the cost of repeated history interpretation and the transfer effects of evaluator exposure.
- Implements the design as a plugin around existing coding-agent hosts.

## Strengths and limitations

The ownership ablations are more informative than a comparison of complete systems alone. The private-evaluator study also distinguishes improving an original score from improving unseen-instance behavior. Repository editing demonstrates a broader construction interface than replacing one predefined function.

Token budgets, proposal budgets and wall-clock budgets are not interchangeable, and the paper reports different matching protocols for different comparisons. Frontier-CS uses one run per problem because of cost. More detailed ownership and token-matched studies cover a small task subset. Greater concurrency delays shared evidence and can reduce quality. Coding-agent trajectories also remain more expensive than simpler controller-based proposals, and quality depends on the backbone model.

## What to improve

Test evaluator isolation against deliberate bypass attempts and publish reproducible access-control tests. Repeat large benchmark runs, expand controlled ownership ablations and measure whether context restrictions impair recovery from difficult failures. Evaluate repository patches on independently held-out instance families.

## Connections

[ShinkaEvolve](../shinkaevolve/index.md) concentrates search intelligence in archive sampling, novelty checks and structured feedback around code-edit proposals. EvoTrias explicitly analyzes this controller-centered design line and separates its cross-round decisions from an autonomous coding trajectory and private judgment. The comparison concerns allocation of control rather than a claim that ShinkaEvolve code is reused.
