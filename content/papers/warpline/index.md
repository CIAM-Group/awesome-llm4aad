---
id: warpline
short_title: Warpline
title: 'Warpline: Binary-Level Tracing and Unified Evidence for Agentic GPU Kernel Optimization'
authors:
  - Junyu Yin
  - Vinod Grover
  - Keren Zhou
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.04331
institutions:
  - gmu
  - nvidia
primary_dimension: feedback
dimensions:
  - feedback
  - search
problems:
  - GPU kernel optimization
featured: false
summary: Warpline automatically instruments GPU binaries and aligns warp-level traces with profiler evidence so coding agents can test concrete performance hypotheses after each edit.
---

## Why it matters

A utilization counter can show that a GPU unit is idle without explaining which dependency prevented useful work. Source-level instrumentation may change the compiled program enough to obscure that explanation. Warpline supplies a more direct view of the executed binary and makes that evidence available within an iterative coding-agent workflow.

## Core method

AutoTracer analyzes the kernel's SASS binary to recover relevant warp control flow and synchronization structure. It chooses events for recording lifetimes, pipeline stages and barriers, then inserts probes into the binary without recompiling the source. Probe planning reuses information only when the analysis establishes that it is determined by the kernel and launch configuration. Register selection, write compaction and buffer sizing reduce interference from the instrumentation itself.

An evidence integrator combines the resulting warp traces with hardware profiling data. Because these measurements may come from separate executions, it aligns their timelines using observed warp lifetimes. The agent receives both a unified visualization and structured summaries with a query interface. This lets it ask about a specific pipeline gap or instruction interval instead of receiving only a large undifferentiated profiler report.

The optimization loop is hypothesis driven. An agent examines the evidence, proposes a source, intermediate-representation or PTX edit, and rebuilds the candidate. Warpline regenerates traces for the new binary rather than assuming that old probes or conclusions still apply. The evaluator checks numerical outputs on several inputs and uses paired hardware-timing measurements with cache controls. A change is retained only when its measured gain exceeds a noise-related threshold.

The artifact being optimized remains the kernel. Warpline primarily changes the feedback available to its proposer, not the model weights or the kernel search representation. Examples show why this matters. A trace can distinguish clustered stores from suspected operand starvation, or reveal barriers introduced by the compiler that are not evident from the source.

## Contributions

- Automates binary-level event selection and instrumentation across several GPU programming languages.
- Aligns low-level traces and profiling signals into a reusable evidence interface.
- Tests tracing on 35 open-source kernels and additional closed-source kernels on an NVIDIA B200.
- Evaluates coding agents on ten SOL-ExecBench problems under matched round and time limits, alongside bare-agent and KDA comparisons.

## Strengths and limitations

The paper measures instrumentation overhead and instruction preservation rather than treating tracing as free. Its optimization study reports the complete loop, including evidence collection, requests and accepted changes. The reported 7.69-fold speedup is relative to starting kernels, not a sevenfold advantage over the competing agents.

The current implementation targets one GPU architecture. Binary instrumentation still perturbs execution, and instruction preservation does not guarantee unchanged timing. Aligning separate runs assumes sufficiently comparable executions. The optimization benchmark is small and does not establish end-to-end application improvements across diverse hardware.

## What to improve

Extend the instrumentation backend to more GPU generations and test multi-kernel applications. Quantify uncertainty in cross-run alignment. Separate the benefit of richer evidence from additional agent instructions through controlled ablations with equal measurement budgets.

## Connections

[AutoProfiler](../autoprofiler/index.md) learns a branching policy that selects compact hardware-counter evidence for the current bottleneck. Warpline instead acquires warp-event traces from the executed binary and aligns them with profiler measurements. Both address ambiguous feedback, but one learns what existing measurements to request while the other exposes additional execution structure. This is a methodological comparison, not a claim that Warpline extends AutoProfiler.
