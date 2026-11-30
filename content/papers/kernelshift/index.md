---
id: kernelshift
short_title: KernelShift
title: 'KernelShift: Benchmarking Kernel Optimization Across Evolving Hardware'
authors:
  - Shuaiwei Huang
  - Weihua Du
  - Allen Wu
  - Ivan Fox
  - Manupa Karunaratne
  - Yiming Yang
  - Sean Welleck
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.29590
code_url: https://github.com/cmu-l3/kernel-shift
institutions:
  - carnegie-mellon
  - arm
primary_dimension: scope
dimensions:
  - scope
  - feedback
problems:
  - CPU kernel optimization under hardware evolution
featured: false
summary: KernelShift benchmarks coding agents on matched CPU kernels as available instruction sets evolve, separating incremental instruction additions from changes in the programming model.
---

## Why it matters

A code generator can look competent on a familiar instruction set yet fail when new hardware requires a different algorithmic organization. KernelShift studies this moving target directly. It distinguishes beating an ordinary compiler or general library from matching a specialist implementation that already exploits the hardware well.

## Core method

An agent-assisted construction pipeline extracts kernels from actively maintained libraries. Each task includes a portable C++ starting implementation, a function interface, symbolic shapes and an optimized reference when one exists. Concrete evaluation dimensions and values are hidden. Human reviewers select kernels, approve synthetic workloads where needed and check the expert references.

For model-derived tasks, workload shapes come from real execution traces. The benchmark retains shapes rather than original activation values, so its workload realism concerns operator dimensions and configuration. Other tasks receive separately designed correctness and performance cases. All packaged starters are compiled and run before admission.

A common server exposes compilation, evaluation and disassembly tools to several coding-agent harnesses. Requests execute on the target machine. Correctness is checked before timing, and implementations must respect constraints such as the single-core kernel protocol. Each search receives a tool-call budget that includes diagnostics as well as candidate evaluation. The selected artifact is the best valid implementation observed within that budget.

Hardware evolution is evaluated in two ways. Cross-generation comparisons use matched kernels where both generations have strong references. Fixed-machine instruction ladders expose progressively newer instruction families while keeping the machine and task set constant. The latter helps distinguish a change in available programming abstractions from a simple change in processor speed.

The suite contains 99 kernels and about 1,600 workloads across four source families. Coverage is a union across targets, not ninety-nine expert comparisons on every architecture. The study spans Arm Neon, SVE, SVE2 and SME2, including the shift from vectors to matrix-tile operations. A separate integration experiment replaces shape-specialized matrix kernels in two language-model inference deployments.

## Contributions

- Defines hardware evolution as an explicit evaluation axis for automatic kernel design.
- Combines repository-derived tasks with hardware-in-the-loop diagnostics and strong reference implementations.
- Separates incremental ISA changes from a more disruptive programming-model shift.
- Examines instruction use, tool use, optimization budgets and end-to-end deployment effects, not only final speedup.

## Strengths and limitations

The fixed-machine ladders provide a useful control. Results show that exposing a newer instruction family can hurt when an agent abandons a working older strategy without mastering the replacement. The analysis also shows that large gains often coincide with weak reference paths.

The evidence is limited to Arm CPUs, with small matched subsets for newer extensions. Most kernel measurements are single-core. Model-harness pairs cannot always be interpreted as pure model comparisons. The end-to-end study uses shape specialization and a different agent configuration from the main table. Observing that a tool is rarely used does not prove that it would be useless under better orchestration.

## What to improve

Extend matched-generation studies to GPUs and other CPU families. Separate unfamiliar-instruction knowledge from orchestration failures using controlled interventions. Add repeated searches and evaluate transfer to new workload shapes without deployment-specific specialization.

## Connections

[RNGD Kernel Loop](../rngd-kernel-loop/index.md) actively constructs and rechecks platform knowledge through cited documentation, compiler probes and device microbenchmarks. KernelShift's SME2 experiments distinguish receiving more platform information from successfully using the new programming model. Additional documentation improves results mainly through fallback to Neon. This motivates testing active knowledge verification, but does not prove that documentation is useless or that RNGD's onboarding would solve the SME2 tasks.
