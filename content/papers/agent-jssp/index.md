---
id: agent-jssp
short_title: Agent Job Shop
title: Agent-written heuristics versus commercial solvers on unsolved job-shop benchmark instances
authors:
  - Andre Albrecht
  - Enzo Morosini Frazzon
  - Leandro C. Coelho
  - Bruno Vieira
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.17682
code_url: https://github.com/andrealbrechtl/agent-heuristics-jobshop-supplement/
institutions:
  - ufsc
  - universite-laval
  - ifsc
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
problems:
  - Job Shop Scheduling
  - Flexible Job Shop Scheduling with Transport
featured: false
summary: Coding agents build reusable scheduling heuristics and run improvement campaigns, with independently checked schedules and matched-runtime commercial-solver comparisons.
---

## Why it matters

An agent can produce a good schedule without discovering a reusable scheduling algorithm. This study separates direct instance solving, construction of reusable solvers and subsequent improvement campaigns. It asks when targeted algorithm engineering can compete with general commercial solvers, while retaining independent feasibility checks and explicit lower-bound evidence.

## Core method

The editable artifact is a complete scheduling program. Agents can inspect instances, write and execute code, diagnose bottlenecks and preserve working implementations. Autonomous sessions run inside constrained containers with open-source tools. Separate assisted sessions also receive researcher guidance, papers or additional compute. Commercial solvers serve as comparators, not tools available to the agent. These conditions should not be conflated.

For very large classical job shops, the discovered solver exploits substantial machine idle time. A target makespan defines an allowable start-time corridor for each operation from its job prefix and remaining slack. The algorithm maintains job precedence while shifting operations to resolve machine conflicts. It mixes conflict-reducing moves, occasional random moves and perturbations on plateaus. After finding a feasible schedule, it tightens the target. This is a specialized alternative to exploring all operation orders through a general constraint model.

For flexible job shops, a reusable tabu-search solver combines reassignment and sequencing moves with ruin-and-recreate operations. Inspection of a three-stage instance family motivates partitioned reoptimization and bottleneck-aware tie breaking. For transport-constrained instances, the agent identifies the shared vehicles as a dominant bottleneck and develops simulated annealing with relocation, exchange, route changes and reconstruction moves. The same strategy is weaker when machine capacity dominates instead.

Independent programs verify the schedules, including transport details. Known or newly derived lower bounds are checked separately before an optimum is declared. The study also analyzes published values that fall below valid bounds or fail feasibility checks on the distributed instances. Reusable solvers are frozen and applied to additional instances, while later improvement campaigns are reported as a separate activity.

## Contributions

- Distinguishes solving one instance from generating a solver and improving an existing implementation.
- Documents concrete scheduling mechanisms emerging from code experiments and instance analysis.
- Combines independent schedule checking with lower bounds and matched-runtime comparisons.
- Reports unsuccessful sessions and instances where specialized agent-written heuristics lose.

## Strengths and limitations

The frozen large-job-shop solver improves all ten instances of its tested family and closes two against available bounds. The flexible-job-shop tabu search improves eleven of thirty-two open instances. Transport results are mixed, consistent with the method's vehicle-focused design. These outcomes support useful specialization rather than replacement of commercial scheduling software.

Evaluation runtime is matched for important comparisons, but solver-development cost is separate. Commercial baselines use reported default configurations rather than extensive expert tuning. The study uses selected structured families, one agent provider and limited repeated search runs. Human assistance varies across sessions, and one assisted transcript is unavailable. Claims about newly best results depend on the paper's dated benchmark snapshot, not a permanent novelty guarantee.

## What to improve

Repeat development with independent agents and seeds, account for development compute, and evaluate on concealed instance families with different bottlenecks. Separate the effects of researcher guidance from autonomous experimentation. Test whether the discovered structural diagnoses can select among solvers reliably on unfamiliar scheduling problems.

## Connections

[AutoSECO](../autoseco/index.md) also constructs complete solvers through coding agents. This study retains and improves executable programs through direct experimentation, whereas AutoSECO evolves reusable development instructions and measures them by rebuilding solvers in fresh runs. The shared question is which artifact should accumulate experience across algorithm-design attempts.
