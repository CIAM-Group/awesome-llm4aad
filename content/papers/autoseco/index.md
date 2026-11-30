---
id: autoseco
short_title: AutoSECO
title: 'AutoSECO: Automated Skill Evolution for Cross-Problem Combinatorial Optimization with General-Purpose LLM Agents'
authors:
  - Zirui Zhu
  - Cong Zhang
  - Ni Zhang
  - Kuan Xu
  - Zhiguang Cao
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.30139
institutions:
  - johns-hopkins
  - independent-researcher
  - smu
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
  - scope
problems:
  - Traveling Salesman Problem
  - Capacitated Vehicle Routing Problem
  - Job Shop Scheduling
  - Three-Dimensional Bin Packing
featured: false
summary: AutoSECO evolves solver-development instructions by tracing evaluation failures through code and agent decisions, then tests each revision through fresh solver construction.
---

## Why it matters

An agent can repeatedly improve one solver without learning guidance that helps it build a different solver. AutoSECO separates reusable development instructions from the task-specific programs produced under those instructions. Its question is whether experience on one combinatorial problem can improve how fresh agents diagnose, implement and test algorithms for other problems.

## Core method

There are two nested processes. A solver agent receives a task contract, synthetic training instances, a fixed skill document and a development budget. It writes a complete solver, tests feasibility and objective values, inspects search behavior and revises code. The allowed implementation environment includes Python, NumPy, Numba and basic SciPy functionality, but excludes external solvers and web search. The resulting artifact is executable solver code, not a natural-language answer to one instance.

Outside this development run, a skill evolver sees the completed code, development trace and external instance-level performance. It traces a weakness from the score pattern to a design choice and then to potentially insufficient instructions. For example, poor progress may require distinguishing low evaluation throughput from a neighborhood that cannot reach useful solutions. An isolated bug or failure to follow already clear guidance is not automatically a reason to revise the skill.

The proposed change must become a general instruction rather than copying benchmark identities or the source solver. A fresh agent then builds a new solver from scratch under that candidate skill. The candidate is retained only if its solver has a strictly smaller mean evaluation gap than the previously retained solver. The incumbent solver is not rebuilt for this comparison. Consequently, the recorded incumbent score improves monotonically, but expected solver quality is not guaranteed to do so.

Ten skill-evolution rounds use TSP. The final skill is frozen and supplied to fresh agents building CVRP, job-shop and three-dimensional packing solvers. Those agents may use target-problem training data, but the skill is not evolved again. Final results average three fresh development runs. Additional experiments replace the model or agent harness while retaining the learned document.

## Contributions

- Makes the path from solver failure to instruction revision explicit and inspectable.
- Tests revised guidance through fresh implementation rather than continuing the same codebase.
- Demonstrates cross-problem transfer across routing, scheduling and packing.
- Publishes the initial, evolved and evolver skill documents with execution templates.

## Strengths and limitations

The work distinguishes reusable expertise from accumulated solver code, and reports accepted as well as rejected skill changes. It also explains what the skill actually learns, including paired budget tests, mechanism checks and allocation of computation across search channels.

The TSP benchmark is withheld from the solver agent but exposed through evaluation feedback to the skill evolver. It is used for selection and final TSP reporting, so those results are not evidence of generalization to unseen TSP instances. Each candidate is selected from one stochastic development run. Three-run final evaluation does not remove selection noise. Cross-harness comparisons use a common initial-skill reference rather than a matched reference for every harness. The paper links an anonymous artifact, but access currently requires authorization. A complete public reproduction package could not be verified.

## What to improve

Separate evolution, selection and final test instances. Rebuild both candidate and incumbent under multiple matched seeds. Evolve skills across several source problems and test whether backward tracing adds value beyond simpler trajectory-based instruction editing.

## Connections

[SimpleEvol](../simpleevol/index.md) keeps compact history inside an iterative heuristic-generation loop, including results, structural lessons and implementation errors. AutoSECO moves reusable guidance outside a single design trajectory and tests it through fresh, complete solver construction. The comparison distinguishes memory for the current search from instructions transferred to new problems and implementations.
