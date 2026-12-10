---
id: optimai
short_title: "OptimAI"
title: "OptimAI: Optimization from Natural Language Using LLM-Powered AI Agents"
authors:
  - "Raghav Thind"
  - "Youran Sun"
  - "Ling Liang"
  - "Haizhao Yang"
year: 2026
date: 2026-06-01
venue: "Journal of Machine Learning"
paper_url: https://www.global-sci.com/galley-file/39630?download=1
institutions:
  - university-of-maryland
primary_dimension: search
dimensions:
  - search
  - feedback
problems:
  - "Optimization Modeling"
  - "Combinatorial Optimization"
featured: false
summary: "OptimAI generates optimization formulations and solver code from natural language, using specialized agents and UCB-inspired scheduling to allocate debugging across alternative plans."
---

## Why it matters

Real objectives such as delivery time or risk are rarely written as mathematical programs. A user must pick a formulation and a solver, and the choice changes solution quality and compute cost. OptimAI asks how far LLM agents can carry this step from a plain-language description.

## Core method

A formulator extracts variables, objectives, constraints and problem type from the description. A planner proposes alternative solution strategies, including solver selection and implementation details. Each plan becomes a branch containing generated Python code and execution results. The design target is a task-specific formulation and solver program, often built around existing optimization tools, rather than a learned solver or a population of reusable heuristics.

The decider initially scores plans. When code fails, the code critic diagnoses the execution result and supplies a revised score and repair instructions. A UCB-inspired scheduler combines the stored branch score with an exploration bonus based on debugging counts, then selects a branch for the coder to revise. The score changes as the program changes. It is not a stationary reward estimate with an ordinary bandit guarantee.

A verifier checks the resulting solution before termination. The appendix specifies a limit of 20 debugging attempts per plan. Roles can share one LLM or use different models. The workflow uses inference-time prompting and execution feedback, not reinforcement learning to train those models.

## Contributions

- A plan-before-code agent pipeline for optimization modeling.
- UCB-inspired debug scheduling over alternative formulation and solver branches.
- Experiments separating fixed-model results, heterogeneous role assignments and debugging efficiency.

## Strengths and limitations

Evaluation covers 67 NLP4LP and 605 Optibench problems. The best NLP4LP accuracy is 88.1% with GPT-4o and an o1-mini planner. The reported 82.3% overall Optibench accuracy uses DeepSeek-R1. These are different configurations. Pass@1 means one complete pipeline run, including internal debugging, not one model call.

On a hard subset of 13 Optibench problems, UCB scheduling reduces average token use from 64,552 to 18,072 compared with round-robin scheduling while both achieve 69% accuracy. The paper's productivity metric is generated code lines per 1,000 tokens, not correctness, runtime or solved instances. OptimAI still costs more tokens than the simpler Optibench pipeline on that subset.

The TSP, scheduling and set covering results are illustrative cases rather than systematic benchmarks. In particular, the TSP example includes an extra user hint and web-assisted solver selection, with Concorde performing the final search. Executable code is not sufficient evidence of a correct formulation, and the reported answer checks do not establish formulation equivalence.

## What to improve

Add formulation-equivalence checks, larger industrial instances and matched end-to-end budgets. Measure the reliability of critic scores and constraint verification separately from whether generated code runs. Report solver time alongside all model calls when comparing planning policies.

## Connections

The [OR survey](../or-survey/index.md), Section 3.1.2, explicitly discusses OptimAI as an error-correction approach that switches among alternative solutions during debugging. This is a documented contextualization, not method inheritance. The survey cites the April 2025 preprint. This entry uses the June 2026 acceptance month recorded by the [journal](https://www.global-sci.com/jml/article/view/24862), which precedes its September online publication.
