---
id: autosr
short_title: "AutoSR"
title: "AutoSR: Automatic Symbolic Regression by Searching Research States"
authors:
  - "Kejia Zhang"
  - "Youran Sun"
  - "Xinyu Ren"
  - "Chugang Yi"
  - "Haizhao Yang"
year: 2026
date: 2026-08-01
venue: "arXiv"
paper_url: https://arxiv.org/pdf/2608.16876
code_url: https://github.com/AutoResearch-Factory/AutoSR
institutions:
  - university-of-maryland
  - cuhk
primary_dimension: search
dimensions:
  - search
  - feedback
  - design-object
problems:
  - "Symbolic Regression"
  - "Scientific Equation Discovery"
featured: false
summary: "AutoSR uses proposer and reviewer agents with progressive-widening MCTS to search candidate equations together with branch-specific experiments, failures and review feedback."
---

## Why it matters

Finite, noisy data often admit several expressions that fit equally well but behave very differently outside the observed range. A search that keeps only the formula and its score loses the reasoning and evidence that should decide what to try next.

## Core method

The input is a symbolic regression task with data, scientific requirements and a compute budget. Each research state stores a candidate equation, its motivation, experimental artifacts, review, score and parent. An `ansatz.md` file indexes the investigation. A proposer inherits the current branch's ancestry, not every sibling's history, and can write and execute code, fit coefficients, test transformations or call existing symbolic regression packages. The designed artifact is an equation and its supporting investigation, not a new general-purpose regression algorithm.

A separate reviewer reruns important calculations and checks residuals, parameter choices, leakage and compliance with the task. Reviewer scores become empirical percentile rewards as completed states accumulate. Progressive widening controls how many child investigations can be opened. A pending-aware UCT rule accounts for both completed and running work when choosing where to spend the next search budget.

A parallel actor and reviewer loop tries conventional symbolic regression tools. Final synthesis compares strong candidates from both processes and produces a leading equation, alternatives and an evidence report. Mandatory scientific requirements remain eligibility conditions rather than errors that can be offset by a good numerical fit.

## Contributions

- Research-space symbolic regression, where the search keeps the scientific record of each branch.
- Proposer and reviewer agents with pending-aware search allocation under PW-MCTS.
- An auditable final report for each discovered relation.

## Strengths and limitations

The paper reports exact recovery on nine selected challenge cases using the same core procedure and agent roles. Three are cp3-bench equations not recovered by the 12 published systems in that benchmark. Six are structurally diverse equations selected from LSR-Transform. Ground-truth expressions are withheld during search and checked afterward for algebraic equivalence.

These are one recovered trajectory per selected case, not a success rate over either complete benchmark. The LSR-Transform study does not provide direct per-task comparisons with other systems. Reported successful proposer-session times exclude failed branches, review and the parallel search, so they are not total discovery costs. Repeated-run reliability, budget-matched comparisons and component ablations remain open. A separate reviewer role does not guarantee independent judgment, and the authors cannot rule out memorized scientific knowledge.

## What to improve

Evaluate repeated runs on newly constructed problems, noisy data and held-out domains. Report total tokens and wall time across all branches and agents. Ablate branch memory, reviewer feedback and the parallel conventional search to identify which parts drive recovery.

## Connections

[LLM-SR](../llm-sr/index.md) fits coefficients in executable equation skeletons and feeds high-scoring programs back through an island-based experience buffer. AutoSR instead retains branch-specific investigations and reviewer criticism, using review-derived rewards to allocate further work. This is a comparison of feedback and memory design, not a claim that AutoSR extends LLM-SR or outperforms it across a shared benchmark.
