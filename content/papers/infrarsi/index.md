---
id: infrarsi
short_title: InfraRSI
title: 'InfraRSI: Harnessing Recursive Self-Improvement for Training Infrastructure'
authors:
  - InfraRSI Team
  - Yuchuan Tian
  - Haocheng Mei
  - Ye Yuan
  - Chao Xu
  - Boxun Li
  - Guohao Dai
  - Kai Han
  - Allen Chen
  - Yunhe Wang
  - Yu Wang
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.11558
code_url: https://github.com/TokenRhythm/InfraRSI
institutions:
  - tokenrhythm
  - pku
  - infinigence-ai
  - sjtu
  - tsinghua
primary_dimension: search
dimensions:
  - search
  - feedback
  - scope
problems:
  - Distributed training infrastructure optimization
featured: false
summary: InfraRSI combines configuration search and generated source patches using calibrated performance and memory models, protected workload checks and transferable experiment records.
---

## Why it matters

Training optimizations interact. A faster kernel may require more memory, while a memory-saving setting may unlock a previously impossible code change. InfraRSI treats these interactions as a search problem over both configurations and executable patches. It also addresses the risk that an agent improves reported throughput by quietly reducing the intended workload.

## Core method

A staged harness first declares the editable source, frozen files, model, data, workload and allowed precision choices. It then profiles a baseline and estimates timing noise before starting the optimization search. Reporting and applying the final patch are separate steps, so a candidate cannot redefine the contract through its own output.

The controller maintains a Bayesian linear model of step time, with features for settings, patches and their interactions. A separate censored memory model learns from completed runs and out-of-memory failures. A failure supplies a lower bound on memory requirements rather than an exact measurement. These models help combine a promising but infeasible speed optimization with a compatible memory-saving change.

Search starts from several configurations, including retrieved experience and diverse alternatives. Predicted benefits are constrained by observed phase costs, but the controller also probes choices that the language model initially dismisses. Failed combinations become targeted constraints instead of blanket bans. During plateaus, the search expands its neighborhood, restarts or revisits deferred combinations. Compatible verified patches can be composed, provided their combined gain clears the promotion gate.

A sixteen-item verifier checks execution, workload identity, effective work, update activity, numerical behavior and timing consistency. Fresh paired measurements and a calibrated noise floor protect speed comparisons. These are empirical checks over the declared execution window, not a proof of convergence equivalence for an entire training run.

Experience packs record mechanisms, hardware characteristics, verified gains, tolerances and failure conditions. Compatibility filtering selects useful packs for another GPU configuration. Retrieved evidence seeds the time and memory models, but new measurements can overturn it.

## Contributions

- Searches executable source modifications and launch settings together rather than treating either as fixed.
- Uses censored failure feedback to recover combinations that isolated trials would reject.
- Provides explicit workload and timing contracts with independently checkable execution receipts.
- Evaluates four dense or mixture-of-experts workloads on single-node and multi-node H100 or H200 configurations.

## Strengths and limitations

The memory model and failure ledger explain how the system escapes some local search traps. The paper reports unsuccessful execution costs and audits historical receipts, including violations missed without numerical checks. Cross-hardware experiments exclude same-task, same-GPU history rather than calling repeated use of the same setup transfer.

The principal objective is measured training throughput. Short-window loss and gradient consistency should not be interpreted as demonstrated equality of final model quality. The transfer experiment concerns one target workload, and tolerance sensitivity is likewise tested in a narrow setting. The harness still trusts its contract definitions, source audits and measurement stack. Its retained experience does not establish autonomous improvement of the underlying proposal model.

## What to improve

Add full-training quality checks and more hardware-transfer targets. Evaluate how experience packs behave under software-version changes. Separate the benefits of the time model, censored memory model and language-model proposer through repeated, equal-budget studies.

## Connections

[A-Train](../a-train/index.md) deliberately expands the editable object to include the learning procedure and measures time to a fixed quality target. InfraRSI instead preserves a declared training workload and optimizes its implementation. Comparing these boundaries clarifies which speedups are systems improvements and which depend on a changed training algorithm.

[RSIBench-Infra](../rsibench-infra/index.md) evaluates a submitted software layer through fresh deployment and a separate benchmark job. InfraRSI's contract and execution receipts instead govern candidates inside the search. These place the trusted evaluation boundary at different stages of an infrastructure-design workflow.
