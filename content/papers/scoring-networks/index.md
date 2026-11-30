---
id: scoring-networks
short_title: Scoring Networks
title: 'Can a Language Model Write the Weights? An Empirical Study of LLM-Written Scoring Networks for Column Generation and MILP Branching, with a Bus-Driver Scheduling Application'
authors:
  - Renan Butkeraites
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.09559
code_url: https://github.com/butkeraites/llm-written-weights-or
institutions:
  - butkeraites-intelligent-solutions
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
  - scope
problems:
  - MILP branching
  - Column generation
  - Bus-driver scheduling
featured: false
summary: A language model edits the numerical weights of small solver scoring functions directly, with experiments separating genuine rule improvements from cheap-baseline and solver-overhead effects.
---

## Why it matters

An LLM can modify an optimization solver without writing a large new algorithm or training a neural policy. It can instead supply the few numerical weights that rank branching variables or pricing decisions. The important question is whether this compact artifact generalizes beyond its practice instances and improves on simple inexpensive rules.

## Core method

The model receives the forward computation of a small scoring network, the available features and diagnostic results from practice instances. It writes weights as JSON and revises them after feedback. Candidates include linear rules and narrow ReLU networks. There is no gradient-based training of these submitted weights.

The surrounding exact solver remains fixed. In branch-and-bound, the score ranks admissible branching variables using features such as fractionality, pseudocosts and constraint information. In column generation, related scores guide restricted decisions inside the pricing procedure. The host algorithm retains responsibility for exactness. The candidate changes search cost, not the feasibility or optimality definition.

Weights are frozen before held-out evaluation. Runtime comparisons use paired instances and include timeouts in shifted geometric means. Node counts provide an additional diagnostic because a smaller tree can still be slower if each scoring decision is expensive.

Four studies examine distinct conditions. Vehicle-routing pricing tests whether local guidance can matter when exact pricing dominates runtime. Synthetic MILP families allow controlled comparison with solver defaults and a small imitation network. A heterogeneous MIPLIB subset tests transfer outside the design distribution. Finally, a bus-driver scheduling model uses real transit feeds with constructed labor and garage assumptions, and ports the scoring callback to native code to reduce Python overhead.

## Contributions

- Treats directly written network weights as a compact algorithm-design artifact.
- Tests transfer from practice instances to held-out instances and different problem families.
- Distinguishes search-tree reduction from runtime improvement.
- Uses cheap pseudocost rules and a native callback implementation to probe the source of apparent gains.

The strongest synthetic result is on independent-set instances. Transfer to the heterogeneous MILP collection is weaker, with the frozen rule solving fewer instances than the default. In the scheduling application, the LLM rule improves on the solver default but does not significantly improve on the simple pseudocost control. A more elaborate lookahead rule improves practice results and then fails to improve held-out runtime.

## Strengths and limitations

The negative controls are central, not incidental. They show why beating a default does not prove that the LLM discovered a uniquely effective weighting scheme. The exact solver also provides a clear boundary between correctness and search efficiency.

Instance sets are modest, and runtime depends on software versions, callback overhead and shared-machine conditions. The learned comparator is deliberately small, not a comprehensive modern learned-branching baseline. Real transit data do not make the constructed scheduling constraints an independently validated operational deployment. The paper reports substantial AI assistance in the research workflow, making reproducible artifacts especially important.

## What to improve

Use larger sealed test families and repeated timing runs. Compare direct weight writing, random search, numerical tuning and symbolic rule generation under the same feedback budget. Measure feature-computation overhead separately and test whether performance survives different solver versions.

## Connections

[Evo-B&B](../evo-bnb/index.md) generates branching and node-selection program structures, then selectively tunes their numerical parameters. Scoring Networks instead uses LLM-written JSON weights for small neural scorers, including linear and width-six ReLU variants. Both insert decisions into SCIP, but contrast executable policy design with direct parameter writing. Better node counts need not imply better elapsed time in either setting.
