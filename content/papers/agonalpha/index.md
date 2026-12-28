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
date: 2026-08-01
venue: "NeurIPS Agenthon Workshop"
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
summary: "AgonAlpha generates executable trading signals, checks their simulation records and allocates the next round of experiments across competing ideas."
---

## Why it matters

An alpha is a rule for scoring stocks. Two similar formulas can produce different results if they use different inputs or simulation settings. When an LLM revises many formulas in parallel, a high score can easily end up attached to the wrong version. AgonAlpha keeps the rule, its rationale and its test records together so that a reviewer can check what actually ran.

## Core method

A proposer reads the reports along one branch of the search tree and turns a hypothesis into 16 executable FASTEXPR formulas. WorldQuant BRAIN simulates each version. The proposer filters near duplicates, ranks the remaining formulas by absolute platform score and revises the stronger half. The planned rounds evaluate 16, 8, 4, 2 and 1 versions. The final choice can come from any eligible simulation, including an earlier round.

The proposer freezes its report. A reviewer starts with a fresh context, checks the expression and settings against platform records and can rerun a simulation. A confirmed evidence failure, such as copying metrics from a different formula or using future inputs, sets the search reward to zero. Concerns about fragile results or unexplained constants remain visible as warnings. The platform assigns the performance grade.

A Monte Carlo tree search scheduler chooses which branch receives another experiment. Progressive widening lets a branch gain more children as evidence accumulates. The scheduler counts work still running when allocating workers, permits one pending child per nonroot node and can start a new branch at the root if a path is busy. For a valid report, it converts the platform score to a percentile at completion and keeps that reward fixed.

## Contributions

- Links each proposed trading rule to its simulation records, reviewer findings and parent investigation.
- Splits the simulation budget between choosing a research direction and refining formulas within it. The halving schedule calls for 31 simulations compared with 80 for revising all 16 formulas through five rounds.
- Reports a deployment with ten concurrent pipelines using the same two role prompts, which total 101 lines.

## Strengths and limitations

Five coauthors used six model backends. Of 60 submitted formulas, 17 received BRAIN's top grade, SPECTACULAR. The best submission reached Fitness 9.50 and Sharpe 3.48. [Table 4](https://arxiv.org/pdf/2608.11250#page=18) shows substantial variation across users. One received seven top grades in 23 submissions and another received none in six. These counts exclude proposals that never reached submission.

All five deployments used the same US TOP3000 universe and the same 2019 to 2023 simulation window. The platform controls the scoring rules, but repeated search on that window can still overfit it. The paper reports entry into out-of-sample tracking without reporting subsequent performance. The [public code](https://github.com/AutoResearch-Factory/AgonAlpha) provides the search workflow. Replication requires a separate evaluator and access to the underlying data.

## What to improve

Freeze the selected expressions before evaluating them on a later time window. With the same simulation budget, compare the full scheduler against one that ignores pending work. Track duplicate experiments, elapsed time and the fraction of reports with verified evidence errors.

## Connections

[AutoSR](../autosr/index.md) and AgonAlpha both appeared in August 2026. Both allocate parallel investigations with a search tree and retain a separate review for each proposal. They differ in what determines a branch's value. [AgonAlpha, Section 4.4](https://arxiv.org/pdf/2608.11250#page=9) fixes the percentile of a verified platform score when a trading rule finishes evaluation. [AutoSR, Section 3.4](https://arxiv.org/pdf/2608.16876#page=7) recomputes the percentiles of reviewer scores for scientific equations as new reviews arrive. In AutoSR, a branch's value can therefore change even when nobody revisits it.
