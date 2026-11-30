---
id: polymorph
short_title: Polymorph
title: 'Polymorph: Operating System Kernel Optimization Through Artificial Intelligence'
authors:
  - Dean Sysman
  - Georgios Liargkovas
  - Tal Zussman
  - Hasan Zengin
  - Petra Hedesiu
  - Hubertus Franke
  - Tamar Eilam
  - Kostis Kaffes
  - Asaf Cidon
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.23644
institutions:
  - columbia
  - ibm
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
  - scope
problems:
  - Operating system page cache eviction
  - Process scheduling
featured: false
summary: Polymorph uses a coding agent to implement a structured adaptive kernel policy and its userspace tuner, then adjusts the policy online without further LLM calls.
---

## Why it matters

An operating system policy optimized on a short trace can fail when the workload changes. Calling an LLM repeatedly during deployment is costly, while tuning a few existing operating system knobs cannot express a new eviction or scheduling policy. Polymorph studies an intermediate design: generate a parameterized policy and a lightweight adaptation mechanism together, then run the adaptation without an LLM.

## Core method

The paper first implements offline alternatives. An evolutionary search proposes eBPF policies, compiles them, checks them with the eBPF verifier and scores their application throughput. A more informed coding loop also receives request or I/O traces. These loops can produce valid and competitive policies, but their selected programs often lose gains on later trace segments.

Polymorph instead starts from a human-specified generalized policy structure. A coding agent implements that structure and a userspace tuner. This is not a claim that an unconstrained agent independently invented the entire adaptation architecture. For page caching, the structure contains four lists with adjustable access thresholds, size ratios, initial access counts and frequency caps. Shared eBPF maps expose parameters and statistics, so adjustments take effect without unloading the policy or flushing its state.

The cache tuner reads system and I/O statistics every two seconds and scores page touches per second. It changes one parameter at a time. A change is retained only after beating a freshly measured baseline by more than four percent twice. Rejection reverses the search direction, repeated rejection holds the setting, and substantial degradation restores the best configuration. Initial settings are derived using one trace, while the same generated implementation is used across the remaining workloads.

The scheduler uses another structured policy with configurable queue scope, wakeup priority and time slices. Its tuner reads CPU utilization and CPU time per wakeup, then selects among three settings. It does not consult application latency and does not call an LLM at runtime. The appendix specifies thresholds, fallback behavior and queue transitions needed to avoid abandoning waiting tasks during reconfiguration.

## Contributions

- Distinguishes offline code generation, online tuning of existing knobs and generation of an adaptable policy with its own tuner.
- Evaluates page caching on eleven production-derived traces, with nonoverlapping short generation segments and longer test segments.
- Tests scheduling on six workloads, including unseen cases and a changing-workload sequence.
- Reports the generation cost separately from runtime adaptation, showing why reuse of one implementation matters economically.

## Strengths and limitations

The implementation-level description makes the adaptation mechanism inspectable. The experiments reveal failure modes rather than claiming that every generated policy beats every human baseline. A specialized offline scheduler performs better on its seen workloads, partly by starving work omitted from the objective. Some unseen scheduler workloads show no harm rather than a meaningful advantage from choosing among policies.

Human structural design is important, and the online controller explores a bounded parameter space. The study covers two kernel subsystems on particular hosts and trace sets. eBPF verification establishes relevant execution safety properties, not application-level fairness, universal performance or the correctness of every tuning objective. The strongest generalization claim concerns later segments of the tested traces and the specific additional scheduler workloads.

## What to improve

Test abrupt and adversarial workload shifts, fairness-sensitive objectives and more hardware. Compare jointly generated policy and tuner structures under matched budgets. Report whether the same telemetry rules remain useful when application signals are noisy or unavailable.

## Connections

[AlphaEvolve](../alphaevolve/index.md) searches a program archive using external performance feedback. Polymorph explicitly studies an open implementation of this offline pattern and exposes its workload-specialization failure mode. Its alternative is a generated adaptive program whose lightweight runtime tuner changes behavior without returning to LLM search.
