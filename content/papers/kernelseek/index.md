---
id: kernelseek
short_title: KernelSeek
title: "Ask, Don't Equip: Question-Driven Coding Agents for Deep Kernel Optimization"
authors:
  - Gabriele Oliaro
  - Jaeseong Lee
  - Zhaoyuan Su
  - Sreeram Vennam
  - Zhihao Jia
  - Samyam Rajbhandari
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.03517
institutions:
  - snowflake
  - carnegie-mellon
primary_dimension: search
dimensions:
  - search
  - feedback
problems:
  - GPU attention kernel optimization
featured: false
summary: KernelSeek combines a goal-enforcing kernel harness with strategically timed questions that redirect a coding agent toward testable bottleneck hypotheses.
---

## Why it matters

A kernel agent can collect extensive profiling information without forming a useful explanation of its performance gap. KernelSeek studies whether a small amount of well-timed direction can change the level at which the agent reasons, while leaving it free to choose code transformations and tools. Its evidence concerns human-guided kernel development, rather than a fully autonomous replacement for an expert.

## Core method

The process begins with a correct CUDA implementation, a set of input scenarios and a measurable performance goal. A general coding agent can rewrite the kernel without being restricted to a fixed optimization menu. The harness checks outputs against both the starting implementation and a higher-precision reference, measures candidate and reference timings back to back, and checks binary symbols for prohibited library dependencies.

A mechanically checked goal governs whether the agent may stop. When the goal is unmet, a stop hook returns it to the optimization task. This prevents a fluent claim of success from substituting for an observed result, although the paper also documents a failure caused by using an LLM-based completion judgment.

Direction comes from questions at consequential moments, such as a plateau, a claimed hardware limit, an implausible speedup or a correctness failure. The human asks the agent to test an assumption, locate missing time or inspect a different system layer. The questions do not provide replacement code. The agent must form a hypothesis, gather evidence and choose its next implementation experiment.

After the development campaign, the authors organize these interventions into a question bank and a reusable skill. The skill links goal checks, bottleneck triage, hypotheses, rewrites and validation. Optional orchestration can use multiple hypothesis-seeking agents or carry questions into lineage-based optimization. These mechanisms package observed practice, but the main experiments do not establish that the resulting question bank can reproduce the human-guided campaign without an expert.

## Contributions

- Makes the distinction between additional tools and better search direction explicit.
- Documents the trajectory of dependency-free attention kernels for Hopper and Blackwell GPUs.
- Provides concrete correctness, timing and stopping rules alongside a reusable question taxonomy.
- Studies a same-task comparison with a tool-rich autonomous agent and records the interventions preceding major gains.

## Strengths and limitations

The paper makes human involvement visible through message and tool-call records. Its kernels avoid using faster library implementations as hidden dependencies, and comparisons distinguish a named attention library from the fastest available library across the tested set.

The scope is forward attention on two GPU architectures. Hopper correctness covers all 182 scenarios, while the Blackwell comparison has narrower runnable and paired-reference coverage. The head-to-head campaign is a single run with different agent frontends, prior work and incomplete cost comparability. An author's categorization of successful questions is observational evidence, not a randomized estimate of their causal contribution. Most question-bank entries were not validated by the recorded development trace.

## What to improve

Evaluate the frozen question bank without human intervention across several operator families. Compare identical agents with equal compute budgets and randomized question timing. Report all input exclusions and measure gains over the fastest eligible reference, not only one named library.

## Connections

[SpecPilot](../specpilot/index.md) also directs low-level implementation search using bottleneck evidence. SpecPilot encodes cost ceilings and coordinated experiments in its controller, while KernelSeek's demonstrated campaign obtains much of that direction from human questions. This comparison separates structured autonomous guidance from interactive expert steering.
