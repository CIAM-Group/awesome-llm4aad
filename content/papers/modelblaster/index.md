---
id: modelblaster
short_title: ModelBlaster
title: 'ModelBlaster: Closing the Performance Gap through Learning-Augmented Agents Across Models, Kernels and Hardware Backends'
authors:
  - Kris Shengjun Dong
  - Dima Nikiforov
  - Sahil Modi
  - Sana Damani
  - Edward Lin
  - Siva Kumar Sastry Hari
  - Christos Kozyrakis
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.04104
code_url: https://github.com/ucb-bar/ModelBlaster
institutions:
  - nvidia
  - uc-berkeley
primary_dimension: feedback
dimensions:
  - feedback
  - search
  - scope
problems:
  - Accelerator kernel and model optimization
featured: false
summary: ModelBlaster uses execution-grounded textual updates to a persistent optimization knowledge base and coordinates generated kernels with measured whole-model graph changes.
---

## Why it matters

A useful optimization lesson is often more general than the source code that produced it. ModelBlaster attempts to preserve the bottleneck, action, outcome and applicable hardware conditions so that later kernel searches can reuse the lesson. It also addresses graph decisions whose value changes once a newly generated kernel becomes available.

## Core method

The inner loop selects a kernel slot using its time contribution, stagnation and an exploration bonus. Backend-specific profiling maps the current implementation to a hierarchical performance state, such as a particular form of memory or parallelism limitation. A technique selector uses an upper-confidence rule over measured rewards to choose a transformation, with sparse statistics borrowing evidence from broader scopes.

An actor generates code for the selected slot using references, neighboring interfaces and retrieved lessons. A bounded repair loop handles compilation or correctness failures. Valid implementations are timed against the incumbent. A candidate gain is checked again within the composite implementation, so a local kernel improvement does not automatically count as an application improvement.

After a group of outcomes, a critic proposes changes to the knowledge base. Proposed lessons must cite supporting records. Entries retain constraints and contradictory evidence, can decay over time, and can be retired. This is inference-time adaptation of textual memory and selection statistics, not gradient training of the underlying language model despite the reinforcement-learning terminology.

The outer loop extracts a model graph and proposes changes such as fusion, splitting and layouts. These become versioned graph hints. Candidate partitions are dispatched to the kernel agents, then original and transformed versions are compared with matched seeds and search budgets. A graph change is retained only when the resulting verified kernels improve measured whole-model latency.

The same loop and memory schema are used for CUDA, OpenCL and RISC-V vector code. Compilation, correctness tests and profiling remain backend-specific. Thus the reusable object is an optimization procedure and scoped evidence, not a claim that one generated kernel runs unchanged on all hardware.

## Contributions

- Indexes reusable optimization experience by performance state rather than only source similarity.
- Combines scalar measurements with critic-generated, evidence-checked textual lessons.
- Connects graph-level choices to the changing implementation space created by kernel generation.
- Evaluates NVIDIA and Qualcomm GPUs plus a simulated RISC-V vector target.

## Strengths and limitations

The architecture makes the memory contents and update mechanism concrete. It retains failures and hardware constraints rather than recording only successful code. The paper reports operator coverage and notes that some targets or libraries remain faster.

Many speed statistics include only valid solutions. Its fast-p denominator differs from the all-problem convention, so coverage must be considered alongside speedup. Several baselines use different budgets or implementation stacks. The TVM comparison uses default schedules without per-operator autotuning. RISC-V results come from FireSim rather than a physical chip, and the demonstrated portability does not isolate every source of cross-target transfer causally.

## What to improve

Report full-set quality-speed curves with unsuccessful tasks retained. Use equal total search costs and stronger tuned compiler baselines. Test memory on held-out hardware families, and separate transferred evidence from target-specific initialization and newly collected experiments.

## Connections

[MetaFORGE](../metaforge/index.md) also changes the information guiding future coding attempts without training model weights. ModelBlaster organizes evidence by hardware performance states and technique outcomes, while MetaFORGE rewrites a persistent skill and retrieves distilled task lessons. The memory representation determines what kind of experience can transfer.
