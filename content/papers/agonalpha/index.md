---
id: agonalpha
short_title: "AgonAlpha"
title: "AgonAlpha: Autonomous Alpha Discovery via Prompt Economy and Scalable Agentic Search"
authors:
  - "Weicheng Ye"
  - "Youran Sun"
  - "Xingyu Ren"
  - "Shunyao Yu"
  - "Chugang Yi"
  - "Haizhao Yang"
year: 2026
date: 2026-08-11
venue: "NeurIPS 2026 Workshop (Agenthon)"
paper_url: https://arxiv.org/pdf/2608.11250
code_url: https://github.com/AutoResearch-Factory/AgonAlpha
institutions:
  - cuhk
  - university-of-maryland
primary_dimension: search
dimensions:
  - search
  - feedback
  - design-object
problems:
  - "Alpha Discovery"
  - "Quantitative Finance"
featured: false
summary: "AgonAlpha combines verified artifact search, a fresh-context adversarial reviewer with re-execution and veto authority, and pending-aware parallel budget allocation for autonomous alpha discovery."
---

## Why it matters

Autonomous alpha discovery requires searching large spaces of candidate formulas while rejecting overfitting and invalid backtests. Keeping only winning scores hides failed checks and wastes parallel compute on duplicate branches.

## Core method

AgonAlpha pairs minimal prompt roles (two roles, 101 lines of prompt) with verified artifact search. Each candidate alpha carries execution logs and evaluation artifacts. A fresh-context adversarial reviewer reruns key checks and can veto weak candidates. Ten concurrent workers validate candidates under pending-aware parallel budget allocation.

## Contributions

- Combines verified artifact search, an adversarial reviewer with re-execution and veto authority, and pending-aware parallel budget allocation.
- Keeps the prompt footprint small (two roles, 101 lines).
- Reports full public evidence chains for submitted alphas.

## Evaluation

Across five users and six model backends on WorldQuant BRAIN, 60 submissions produced 17 SPECTACULAR alphas, with Fitness up to 9.50 and Sharpe up to 3.48.

## Connections

[AutoSR](../autosr/index.md) uses a related proposer and reviewer search loop with pending-aware parallel allocation for symbolic regression equations. Both systems run verified search with a separate reviewer role, applied to different design objects (alpha formulas and scientific equations).
