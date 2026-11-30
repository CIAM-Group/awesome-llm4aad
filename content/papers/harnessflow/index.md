---
id: harnessflow
short_title: HarnessFlow
title: 'HarnessFlow: MCTS-Guided Harness Optimization for LLM Agents'
authors:
  - Zhi Hong
  - Qianlong Wang
  - Hongchen Wei
  - Aidan Wu
  - Daohong Ying
  - Mingze Kong
  - Bei Liu
  - Chong Luo
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.06254
institutions:
  - south-china-university-technology
  - fudan
  - wuhan-university
  - cornell
  - uc-san-diego
  - cuhk-shenzhen
  - microsoft-research-asia
primary_dimension: search
dimensions:
  - search
  - design-object
  - feedback
problems:
  - Agent harness optimization
  - Tool-using agent design
featured: false
summary: HarnessFlow searches executable agent harnesses with an archive-aware coding proposer, balancing promising parents with underexplored branches while keeping the execution model fixed.
---

## Why it matters

An agent harness decides what enters context, when tools run and when the agent stops. These code-level choices interact, so optimizing a prompt or a fixed workflow alone may miss useful designs. HarnessFlow treats the harness as a program and searches alternative implementations.

## Core method

Each benchmark starts from its designated reference agent. A candidate may change context management, persistent state, control flow, tool handling and termination logic. The task interface, evaluator and execution-model backbone remain fixed during a search. The optimization model is stronger than the model executing the resulting harness.

Candidates form a parent-child archive. Parent selection mixes a score-based distribution over promising candidates with a term favoring nodes that have produced fewer direct children. Temperature is scaled using score uncertainty. This is not standard Monte Carlo tree search with value backups from rollouts. Nodes retain measured validation scores, while expansion counts track exploration.

The coding proposer can inspect archived programs, scores and traces. It also accesses a read-only library of 21 harness modules as source material. Modules are copied and adapted into the candidate rather than installed as an immutable runtime dependency. Although each proposal has one designated parent, information from other archive branches can influence the edit.

Fifteen proposal attempts are allowed. Invalid attempts consume budget without becoming useful archive nodes. Valid candidates are evaluated with five execution repetitions, and the best validation candidate is frozen for test evaluation. These repeated executions estimate outcome variability for a harness. They are not five independently repeated optimization runs.

## Contributions

- Searches complete executable harnesses with a reusable library and archive-aware proposer.
- Balances measured quality with branch exploration using an explicit parent-selection distribution.
- Evaluates six tool-using and interactive benchmarks with separate development and test instances.
- Studies search components and repeats optimization with a stronger execution backbone.

The reported aggregate score rises from 58.59 for the vanilla harness to 69.48, compared with 65.53 for Meta-Harness. The mean execution cost is also higher than Meta-Harness, at 0.101 versus 0.092 in the paper's accounting. The result is not a uniform cost reduction.

## Strengths and limitations

The candidate program and the fixed executor clarify where improvement occurs. Archive access also supports reuse beyond a purely local repair chain. However, equal proposal counts do not imply equal token, evaluation or wall-clock budgets. Repeated validation over many instances can make the search expensive, and the reported serving cost excludes optimization.

Search-run variability is less extensively measured than execution variability. Each benchmark has its own reference harness, so aggregate results do not demonstrate one universal architecture transferring across tasks. Experiments with a stronger execution model rerun optimization. They do not establish transfer of a frozen harness to that model.

## What to improve

Repeat the complete search under matched total compute. Report candidate validity, archive diversity and improvements per evaluation call. Transfer frozen harnesses across task variants and execution models, and compare an equally informed linear search that can read the same archive and module library.

## Connections

[Flex-RSI](../flex-rsi/index.md) also allows executable harness edits but separates a task-solving executor from an improver that can edit itself. HarnessFlow keeps an external archive search procedure and chooses a final task-specific harness by validation. This distinction separates optimization of an agent from modification of the optimization machinery itself.
