---
id: autosr
short_title: "AutoSR"
title: "AutoSR: Automatic Symbolic Regression by Searching Research States"
authors:
  - "Kejia Zhang"
  - "Youran Sun"
  - "Xingyu Ren"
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
summary: "AutoSR searches over research states that keep each candidate equation together with its motivation, computational probes, failed attempts and independent review, using proposer and reviewer agents under progressive-widening MCTS."
---

## Why it matters

Finite, noisy data often admit several expressions that fit equally well but behave very differently outside the observed range. A search that keeps only the formula and its score loses the reasoning and evidence that should decide what to try next.

## Core method

The search unit is a Research State: a candidate equation together with its motivation, computational probes, failed attempts and an independent review. A proposer agent extends a state, and a reviewer agent checks it. Progressive-widening Monte Carlo tree search (PW-MCTS) allocates compute across competing investigations. At the end, the system writes a report that explains the leading equation and the evidence for its selection.

## Contributions

- Research-space symbolic regression, where the search keeps the scientific record of each branch.
- Proposer–reviewer agents under PW-MCTS.
- An auditable final report for each discovered relation.

## Strengths and limitations

AutoSR exactly recovers three cp3-bench equations that none of 12 published symbolic regression systems recovered, and six structurally diverse LSR-Transform equations from LLM-SRBench. MSE drops from 1e-6–1e-1 to 1e-19–1e-32 on the cp3-bench problems. All nine challenges use the same search procedure and agent roles. The authors note that memorized scientific knowledge cannot be ruled out on established benchmarks.

## What to improve

Evaluate on newly constructed problems and private domain data, and report compute cost per recovered equation.

## Connections

LLM-SR evolves executable equation skeletons and keeps high-scoring programs in an experience buffer. AutoSR keeps a full research record for each candidate and lets an independent reviewer shape the search.
