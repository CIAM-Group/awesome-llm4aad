---
id: metaforge
short_title: MetaFORGE
title: 'MetaFORGE: A Meta-Learning Framework for Harness Optimization in Automated Code Generation for Parallel Computing'
authors:
  - Scott Piersall
  - Yang Gao
  - Shenyang Liu
  - Liqiang Wang
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.33119
institutions:
  - university-central-florida
primary_dimension: feedback
dimensions:
  - feedback
  - search
  - scope
problems:
  - MPI parallel program generation
  - Distributed numerical computation
featured: false
summary: MetaFORGE refines persistent MPI coding instructions using execution diagnostics and retrieves distilled optimization lessons to guide later program generation.
---

## Why it matters

A parallel program can compile and return the right answer while wasting time through communication or poor load balance. Fixing a single generated program also need not improve how the next task is approached. MetaFORGE makes coding instructions and reusable execution lessons part of the search state, so measured failures can change future generation behavior without retraining the language model.

## Core method

The generator receives a task and a persistent natural-language skill specification, then produces MPI C code. An external pipeline compiles the program, checks task-specific outputs, runs static analysis and measures execution. Its scalar reward combines compiler warnings, static-analysis findings, whole-job runtime and rank imbalance, with a large penalty for incorrect results. Whole-job timing comes from the harness around the MPI launch rather than a number printed by the generated program.

Refinement has two stages. A diagnostic model call compares the current program, measurements and best reward and produces an explicit textual critique. A second call applies that critique to the skill while preserving unrelated instructions. If no actionable critique is produced, the skill is unchanged. The loop retains the best observed skill and stops after a specified number of non-improving iterations. The evolving artifact is therefore the instruction that produces programs, not only the last program itself.

Detailed episodes store code, diagnostics, rewards and tags describing MPI constructs and observed symptoms. After a run, the system distills reward-improving episodes into compact lessons and indexes them for retrieval. A later iteration retrieves relevant lessons and combines them with current evidence. Retrieval is advisory rather than an acceptance criterion. The best skill can also initialize another task independently of retrieved memory, giving two distinct transfer channels.

Evaluation covers six tasks at three sizes with five trials per configuration on a four-rank cluster. The tasks include numerical integration, dot products, matrix multiplication, Mandelbrot generation, heat transfer and distributed principal component analysis. Additional studies freeze memory, reduce the refinement model's capability and hold out tasks, rather than treating improvements during the original tasks as sufficient evidence of transfer.

## Contributions

- Connects compiler, correctness, runtime and load-balance evidence to a persistent skill update.
- Separates a detailed execution archive from concise retrievable lessons.
- Tests skill transfer without further updates separately from adaptation with retrieved memory.
- Reports model-matched refinement and retrieval ablations, along with complete-run token use rather than relying only on per-iteration costs.

## Strengths and limitations

The main control loop and reward terms are explicit, and the limitations distinguish within-task improvements from cross-task evidence. External timing reduces direct manipulation of self-reported runtime. The work also acknowledges that its best-reward score is task-dependent and should not be compared directly across unrelated workloads.

The task set is small and uses one process count and hardware configuration. Compiler and static-analysis warning counts are useful signals but not comprehensive quality measures. The native refinement procedures differ in call structure, and later transfer experiments use a replacement model after the original became unavailable. Transfer repetitions share one trained skill and memory outcome per fold, so they do not measure variability across independent meta-training runs. Aggregate token savings are mixed.

## What to improve

Add irregular sparse workloads, multiple process counts and more network configurations. Normalize memory confidence across tasks and repeat the full training-to-transfer pipeline. Compare complete methods under equal total token and execution budgets, including the cost of generating memory.

## Connections

[SpecPilot](../specpilot/index.md) makes execution experience reusable through validated code changes and their dependencies. MetaFORGE instead transfers natural-language coding behavior and distilled lessons. This comparison isolates what persists across tasks, rather than treating every form of memory as the same mechanism.
