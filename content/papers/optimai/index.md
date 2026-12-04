---
id: optimai
short_title: "OptimAI"
title: "OptimAI: Optimization from Natural Language Using LLM-Powered AI Agents"
authors:
  - "Raghav Thind"
  - "Youran Sun"
  - "Ling Liang"
  - "Haizhao Yang"
year: 2025
date: 2025-04-01
venue: "arXiv"
paper_url: https://arxiv.org/pdf/2504.16918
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
summary: "OptimAI turns natural-language optimization problems into formulations and solver code with formulator, planner, coder and code-critic agents, and uses UCB-based debug scheduling to switch between alternative solution plans."
---

## Why it matters

Real objectives such as delivery time or risk are rarely written as mathematical programs. A user must pick a formulation and a solver, and the choice changes solution quality and compute cost. OptimAI asks how far LLM agents can carry this step from a plain-language description.

## Core method

A formulator translates the description into a mathematical formulation. A planner writes several solution plans before any code exists. A coder implements a plan and runs it, and a code critic reads the execution feedback and guides the next revision. UCB-based debug scheduling treats the plans as arms: it keeps debugging a promising plan and switches to another plan when feedback is poor. Each role can use a different LLM.

## Contributions

- A plan-before-code agent pipeline for optimization modeling.
- UCB-based debug scheduling over alternative plans.
- Evidence that mixing heterogeneous LLMs across roles helps.

## Strengths and limitations

OptimAI reaches 88.1% accuracy on NLP4LP and 82.3% on OptiBench. This cuts the error rate by 58% and 52% relative to the prior best results. In the ablations, removing the planner reduces productivity 5.8×, removing the code critic reduces it 3.1×, and UCB scheduling adds a 3.3× gain. On hard OptiBench problems it uses more tokens than the OptiBench pipeline and solves more problems. The benchmarks score final answers, so the formulation itself is checked only indirectly.

## What to improve

Add formulation-equivalence checks, larger industrial instances with real data tables, and cost reporting across solver backends.

## Connections

OptimAI evaluates on OptiBench and compares with its pipeline directly. OptiBench improves a single model with ReSocratic synthetic data, while OptimAI keeps general LLMs and searches over plans at inference time. The OR survey discusses OptimAI under error correction in automated formulation.
