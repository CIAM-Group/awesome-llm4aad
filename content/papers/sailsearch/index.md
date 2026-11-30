---
id: sailsearch
short_title: SailSearch
title: "SailSearch: Agent-Assisted Discovery in Combinatorial Optimization"
authors:
  - Dhriti Verma
  - Kanthi Sarpatwar
  - Vinicius Lima
  - Dzung Phan
  - Jayant Kalagnanam
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.25087
institutions:
  - ibm-research
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
problems:
  - Maximum Independent Set
  - Market Split Problem
featured: false
summary: SailSearch separates experimental implementation from scientific interpretation, with a human coordinating two agents through persistent evidence and revised hypotheses.
---

## Why it matters

Repeated code mutation is not enough when progress requires changing the explanation of why an algorithm fails. SailSearch studies a human-guided research workflow in which implementation and scientific interpretation have separate contexts. Its evidence comes from two sustained optimization projects and their research episodes, not a controlled benchmark of fully autonomous agents.

## Core method

A worker coding agent implements ideas, runs experiments and produces reports. An ideator examines evidence, proposes mechanisms and searches for alternative explanations. Both can access a shared repository, but maintain separate conversational state. A human relays information, sets objectives and compute budgets, challenges conclusions and decides which directions to pursue. Persistent reports record unsuccessful experiments as well as working code, so later hypotheses can respond to specific failure patterns.

The first project constructs difficult maximum-independent-set instances from planted, full-rank, three-regular XOR systems. Each constraint becomes a clique over satisfying assignments. Inconsistency edges connect occurrences along a path rather than every possible pair, weakening local propagation while preserving the full optimum implied by the planted system. Quasicyclic lifts and girth-preserving changes shape the underlying incidence graph. Experiments guide the construction toward graphs difficult for the tested general-purpose solvers.

The second project develops an exact solver for binary market-split equations. An integer-kernel parameterization represents all equality-feasible points. Distance from the center of the binary box gives an exact gap between binary solutions and other integer points. QR-based residual bounds then prune a nearest-first enumeration. A portfolio varies lattice bases through permutations and block reduction. Two processes share expanding budgets and resume partially explored searches, combining stronger preprocessing with continued enumeration.

The paper reconstructs eleven episodes where unexpected observations led to revised explanations and algorithmic changes. These include discovering which structure made independent-set instances difficult and identifying enumeration behavior that motivated basis portfolios. Search history and interpreted evidence are therefore part of the design process, not merely a record of final scores.

## Contributions

- Describes a concrete human-mediated separation of coding and scientific interpretation.
- Produces structured hard instances and a specialized exact integer-search algorithm.
- Connects persistent experimental evidence to revisions of algorithmic hypotheses.
- Reports strong qualifications alongside the resulting solver comparisons.

## Strengths and limitations

Thirteen solver configurations fail to find the optimum on the nine constructed independent-set graphs within substantial aggregate compute. However, an XOR-aware decoder solves all of them rapidly. The result demonstrates hidden-structure difficulty for the tested solvers, not intrinsic hardness against structure-aware methods.

On 156 market-split instances, repeated two-core runs solve 130 to 133 instances. Across seeds, the solver resolves eighteen of thirty-three previously open instances, with fewer closed in any single run. Some baselines use different hardware and fewer seeds, so rankings require care. The same benchmark informs development and reporting rather than serving as a concealed final test. Two projects and one human operator do not isolate the causal value of the two-agent architecture.

## What to improve

Release complete reproducible interaction and implementation artifacts, compare against single-agent and single-context workflows under matched human effort, and use concealed test families. For the hard instances, include structure-aware solvers explicitly. For market split, separate gains from the mathematical bound, basis selection and portfolio scheduling through repeated controlled ablations.

## Connections

[CliffSearch](../cliffsearch/index.md) keeps theoretical explanations, executable code and evaluation evidence together during evolutionary search. SailSearch examines a related scientific-artifact idea through human-mediated exchanges and persistent research reports, with explicit diagnosis and hypothesis revision rather than automated population selection by reviewer gates.
