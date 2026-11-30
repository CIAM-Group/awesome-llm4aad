---
id: roco
short_title: RoCo
title: 'RoCo: Role-Based LLMs Collaboration for Automatic Heuristic Design'
authors: [Jiawei Xu, Fengfeng Wei, Weineng Chen]
year: 2026
date: 2026-09-01
venue: IEEE TAI
paper_url: https://arxiv.org/pdf/2512.03762
institutions: [south-china-university-technology]
primary_dimension: search
dimensions: [search, feedback]
problems: [Traveling Salesman Problem, Capacitated Vehicle Routing, Orienteering Problem, Multiple Knapsack Problem, Bin Packing]
featured: false
summary: Adds explorer, exploiter, critic, and integrator roles to EoH, combining collaborative refinement with role-specific reflection and elite mutation.
---

## Why it matters

Different prompts can diversify program search without giving their outputs a structured way to interact. RoCo makes that interaction explicit. It augments a population of executable heuristics with agents responsible for exploration, local improvement, criticism, and integration, then checks the resulting programs using the original task evaluator.

## Core method

The starting framework is EoH. Each population member contains a natural-language heuristic description, Python implementation, and measured fitness. RoCo retains exploration and modification prompts alongside its additional collaborative proposals. A rank-biased procedure selects an elite pair, with the second member chosen nearby in rank.

An initial critic compares the pair. Explorer and exploiter then receive the candidate code and critic feedback, but pursue different revisions. The explorer seeks distinct concepts and longer-term possibilities. The exploiter concentrates on refining the current approach. Over several rounds, the critic analyzes their latest programs and the integrator combines their ideas. Generated programs are executed to obtain objective values. A final integration also combines the best explorer and exploiter outputs found across rounds.

Short-term reflections are summarized into role-specific longer-term memory using objective values and their changes. Elite programs undergo additional mutations conditioned on explorer, exploiter, or combined reflection. Standard EoH offspring, collaborative proposals, and memory-guided mutations enter a common candidate pool. Measured fitness determines the next top-N population. The critic's prose is guidance, not a substitute for execution-based selection.

The designed artifacts are heuristic functions inside fixed solvers. For ant colony optimization, generated scores bias solution construction across routing, packing, and selection problems. A separate traveling-salesman experiment evolves penalty heuristics for guided local search. The LLM does not invent every component of either outer solver.

The manuscript evaluates GPT-4o-mini with a population size of ten and typically three collaboration rounds. It reports white-box and restricted-information prompts, separate training and testing instances, and component ablations. Appendix D specifies a maximum of 400 heuristic evaluations, whereas the main setup describes 400 API calls per generation. That discrepancy means the paper alone does not establish an unambiguous matched token or API budget.

## Contributions

- A role-based collaborative generation layer explicitly integrated into EoH.
- Distinct exploration, exploitation, criticism, and integration responsibilities.
- Role-specific reflection reused for elite mutation across the evolutionary loop.
- Experiments on five combinatorial problem families and two fixed solver frameworks.

## Strengths and limitations

RoCo connects inter-agent discussion to executable candidates and population selection, rather than judging conversations in isolation. Tests and ablations make the contribution of collaboration inspectable. The reported results are competitive, but RoCo does not win every problem-size setting. For example, the guided-local-search table favors other variants at some smaller sizes.

Evidence is concentrated on one model and standard synthetic benchmarks. Role temperatures differ, and removing roles can also change the amount of computation. The reported three-run tables and four-run figure require care when interpreting variability. The reviewed public manuscript is a preprint, while the entry date reflects the later journal publication. No verified public implementation was identified.

## What to improve

Publish a complete implementation and reconcile the evaluation and API budget descriptions. Compare role specialization against equally expensive unstructured multi-sampling. Measure token cost, wall time, memory growth, and transfer to less familiar instance distributions across additional models.

## Connections

[EoH](../eoh/index.md) supplies the thought-and-code population and execution-based evolutionary loop. RoCo explicitly extends that framework with coordinated roles, collaborative integration, and memory-guided elite mutation. This is a documented framework extension, not a relation inferred from using EoH as a baseline.
