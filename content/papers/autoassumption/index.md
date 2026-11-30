---
id: autoassumption
short_title: AutoAssumption
title: 'AutoAssumption: Searching over Assumptions Discovers ML-Systems Algorithms'
authors:
  - Igor Sadalski
  - Minghao Guo
  - Benjamin Jones
  - Wojciech Matusik
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.14844
institutions:
  - mit
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
  - search
problems:
  - KV Cache Eviction
  - Model Pruning
  - Speculative Decoding
featured: false
summary: AutoAssumption changes explicit assumptions in an algorithm's proof graph, checks the affected claims and benchmarks the resulting implementation.
---

## Why it matters

An algorithm can inherit restrictions from its original derivation that are no longer necessary in a new setting. Editing code directly makes these restrictions difficult to distinguish from essential correctness conditions. AutoAssumption makes assumptions explicit search objects and asks whether changing one can reveal a useful implementation variant.

## Core method

The starting material is executable implementations of existing ML-systems algorithms. Humans first choose reproducible methods and review a shared problem contract for each family. An analysis agent maps the implementation into definitions, assumptions and claims. A formalization agent expresses the resulting dependency graph in Lean. Source hashes and line coverage associate the graph with a particular code version, although this association is not a verified compiler correspondence.

At each search step, the agent must propose an assumption change before changing the program. It can relax, replace, strengthen or remove one assumption. The affected descendants in the proof graph are identified and re-proved, while unrelated claims remain fixed. When a change has a parameter that recovers the parent method, the search also checks that recovery behavior. A behavioral-difference check rejects vacuous variants before expensive evaluation.

Candidates that pass the formal and execution checks are benchmarked, and a better variant becomes a parent for further search. Proof checking establishes the encoded claims. Empirical measurements still decide whether the changed method preserves useful task quality or improves speed. The procedure therefore combines a formal filter with task-specific evaluation rather than proving that every accepted program is practically superior.

Three concrete results clarify the search space. RestoreKV GM averages attention importance across query heads sharing a KV head instead of taking a maximum. Pruner-Zero LG ranks weights jointly within a matrix rather than assigning each output row the same pruning quota. SVIP LK supplements an entropy-stopped speculative draft with tokens found by prompt lookup. These are changes to particular computational rules, not newly trained language models.

## Contributions

- Organizes algorithm revision around explicit assumptions and their downstream proof obligations.
- Builds a corpus spanning cache eviction, pruning and speculative decoding, with search performed on a subset of parent algorithms.
- Reports executable variants and detailed evaluation protocols across the three families.
- Compares the assumption-oriented procedure with ordinary program-search agents under matched candidate counts.

## Strengths and limitations

The formal graph makes the intended reason for an edit inspectable and can reject changes that violate an encoded requirement before GPU benchmarking. The paper also provides pseudocode precise enough to distinguish the resulting algorithms from their parents.

The contract and assumption decomposition still require human interpretation. Logical validity does not establish answer quality, and the code-to-proof mapping is not an end-to-end verification theorem. Some evaluation data are reused. For example, the larger RULER evaluation includes the subset used during search. The matched search comparison also does not establish uniform superiority over ordinary code search. Pruning evaluation uses a fixed calibration seed, leaving sensitivity to calibration data incompletely measured.

## What to improve

Use fully disjoint final evaluations and repeated calibration seeds. Measure how different valid assumption decompositions change discoveries. Add machine-checked correspondence between edited implementation and formal model where feasible, and report the cost of constructing and reviewing each initial contract.

## Connections

[LongTails](../longtails/index.md) keeps its formal problem Setup fixed while searching for stronger attainable oracle-complexity guarantees. AutoAssumption changes an internal algorithm assumption and re-proves dependent claims while retaining the field-level problem contract, then tests the resulting implementation empirically. Changing an internal assumption does not mean that the agent may redefine the requested task. This is a comparison of search objects, not implementation lineage.

[Token Synthesis](../token-synthesis/index.md) uses counterexamples to eliminate partial programs during grammar search. AutoAssumption works at a coarser level, using proof dependencies to constrain conceptual edits and numerical benchmarks to select among valid implementations.
