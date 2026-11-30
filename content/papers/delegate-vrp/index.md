---
id: delegate-vrp
short_title: Delegate VRP
title: 'Revisiting Learning to Delegate: LLM Discovered Heuristics for Large-Scale Vehicle Routing'
authors:
  - Zhengyang Wang
  - Renfei Tan
  - Shuze Daniel Liu
  - David Simchi-Levi
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.31090
code_url: https://github.com/MaxWangZY/revisiting-learning-to-delegate
institutions:
  - michigan
  - mit
  - purdue
primary_dimension: design-object
dimensions:
  - design-object
  - scope
  - feedback
problems:
  - Capacitated Vehicle Routing Problem
featured: false
summary: An LLM discovers programs that construct and rank route groups for a fixed repair solver, then tests whether these delegation rules transfer across routing distributions, sizes and solvers.
---

## Why it matters

For a large routing instance, deciding which routes to improve together can be as important as the repair solver itself. This paper gives an LLM that specific design responsibility. It replaces a learned delegation policy with a standalone program while keeping the select-solve-merge architecture fixed.

## Core method

The generated program receives the instance, current feasible routes, customer-selection counts, completed repair history and interface limits. It returns an ordered list of route groups. Each group defines a subproblem whose customers are reoptimized by LKH or hybrid genetic search. A feasible strict improvement is merged before the wall-clock deadline, and the delegation list is rebuilt. Otherwise, the scaffold tries the next group. Previously attempted customer sets are excluded even when route IDs change.

During offline discovery, the LLM proposes a design hypothesis and complete implementation. Its history contains previous hypotheses, validity outcomes and measured scores, but not earlier source code. Invalid candidates can receive one correction. A 60-second-per-instance screen removes weak proposals. Promising candidates receive a fresh 120-second evaluation, and only sufficient improvements replace the comparison incumbent.

After 157 proposals, twelve distinct programs are shortlisted by discovery performance. A separate validation panel selects one primary policy. Discovery and validation each use 90 distinct 500-customer instances, with uniform, clustered and mixed layouts. Testing adds a separate in-distribution panel and a second generator that changes locations, demands, depot placement and capacity, at up to 2,000 customers. Source code remains frozen when the repair solver changes.

The selected policy estimates the benefit of transferring short customer sequences between routes, discounting gains obtainable by rearranging those sequences inside their original routes. It spends more effort on three-customer sequences when shorter transfers provide little residual benefit. These local estimates seed larger route patches and priorities. This explains what the discovered program does beyond merely saying that the LLM chooses subproblems.

## Contributions

- Automates construction and ranking of whole-route delegations inside an established solver scaffold.
- Records hypothesis-driven search without passing previous program source as generation context.
- Separates discovery, validation and testing, including changes of problem size and repair solver.
- Publishes the evaluated primary and exploratory programs with interface limits.

## Strengths and limitations

Routing budgets include program execution, solver calls, merging and checks. Comparisons share starting routes and solver seeds. The primary policy improves over learned L2D policies on several distribution-shift settings, especially with LKH, but it is slightly worse on the in-distribution panel. Its shifted-distribution advantage over the simple centroid heuristic is not statistically resolved.

Only one discovery campaign is reported. Two alternative programs examined after transfer results were inspected outperform the selected policy in observed means, but these are explicitly exploratory results. The validation panel covers only one size and repair solver, making selection reliability an important limitation. The work does not establish superiority over every complete state-of-the-art CVRP solver.

## What to improve

Repeat discovery campaigns and validate across intended deployment sizes and repair solvers before fixing the primary policy. Ablate hypothesis history, source withholding and two-stage screening. Test real operational constraints and quantify the trade-off between richer delegation scoring and time left for repair.

## Connections

[VRPAgent](../vrpagent/index.md) evolves both destruction and repair priorities inside large neighborhood search. This paper holds the repair solver fixed and searches over construction and ranking of whole-route subproblems. The concrete comparison is where the learned program controls neighborhood search, not an assertion that one implementation derives from the other.
