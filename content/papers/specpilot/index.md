---
id: specpilot
short_title: SpecPilot
title: 'SpecPilot: Autonomous Algorithm Discovery and Systems Optimization for Speculative Decoding'
authors:
  - Kunjun Li
  - Wenhao Chai
  - Yihao Liang
  - Yuezhou Hu
  - Shuyao Xu
  - Yi Pan
  - William X. Zheng
  - Kannan Ramchandran
  - Kurt Keutzer
  - Jiantao Jiao
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.02501
code_url: https://github.com/StargazerX0/SpecPilot
institutions:
  - uc-berkeley
  - princeton
  - stanford
  - nvidia
primary_dimension: feedback
dimensions:
  - feedback
  - search
  - scope
problems:
  - Speculative decoding
  - GPU inference optimization
featured: false
summary: SpecPilot uses bottleneck ceilings, parallel code experiments and protected correctness checks to discover deployment-specific speculative decoding algorithms and reusable implementation mechanisms.
---

## Why it matters

Faster speculative decoding is not simply a matter of proposing more tokens. Weight traffic dominates some deployments, whereas verification work dominates batched serving. An optimization that helps one regime can hurt another. SpecPilot asks how a coding system can identify the current limiting mechanism, change algorithms and kernels together, and distinguish real acceleration from numerical shortcuts that alter model outputs.

## Core method

The editable artifact is a serving implementation containing draft selection, target verification, weight representations and GPU kernels. Each round begins with a cost model that separates acceptance opportunity, kernel inefficiency and overhead. Recorded drafter lattices estimate how many tokens a better tree could accept. Profiling and hardware throughput estimates provide approximate lower bounds on execution cost. These are practical search guides, not proofs that a deployment has reached its global optimum.

A master agent opens several directions, with one implementation agent per GPU. Agents first seek inexpensive evidence of sufficient headroom, then build code patches behind options that preserve the original implementation by default. A separate controller runs paired timing experiments and promotes changes only when an estimated gain clears a noise-dependent threshold. Integration agents combine individually small changes, and kernel agents work on operations furthest from their estimated performance floors.

Correctness evaluation is outside the agents' editable code. Token forcing feeds generated sequences through the original target implementation and checks both mismatch frequency and unusually large log-probability discrepancies. This accommodates small rounding differences already present in the original system while testing for larger behavioral changes. A sealed final evaluation uses unseen requests and longer outputs. Passing it is empirical evidence against the tested faults, not a universal equivalence proof.

Promoted mechanisms enter structured memory as replayable code changes, dependencies, contracts and experimental evidence. Reuse on another deployment requires retuning and measurement. Concrete outputs include a lossless packed weight representation with exact escape values, recurrent-state-aware tree verification, and two-stage verification where only the exact target pass accepts output tokens. Batched variants instead allocate verification rows across requests and adapt draft lengths.

## Contributions

- Connects measurable bottlenecks to algorithm-level and kernel-level search decisions.
- Separates proposal, timing and correctness authority, with explicit tests for speed-related reward hacking.
- Evaluates four target models, three drafters, two GPU platforms and five request benchmarks, including unseen-request finals and transfer through mechanism memory.
- Documents why a mechanism such as an extra low-precision verification pass can help single-request decoding yet hurt batched execution.

## Strengths and limitations

The paper explains intermediate mechanisms and failed directions rather than reporting only a final speedup. The paired measurements, sealed requests and injected-fault tests make the evaluator unusually concrete. Transferred memory is revalidated rather than assumed universally useful.

Results concern the studied models, serving software, GPUs and predominantly greedy decoding protocol. The ceiling depends on engineering assumptions, and token forcing remains a calibrated test rather than a formal guarantee over every input. Agents also receive substantial profiling and controller infrastructure. Reported speedups over autoregressive decoding should not be confused with gains over the already accelerated original speculative implementation.

## What to improve

Test stochastic decoding, longer contexts and changing request distributions. Repeat complete searches under equal model and GPU budgets, and measure which memory entries transfer without additional manual support. Combine statistical output checks with stronger proofs for isolated transformations where feasible.

## Connections

[KernelSeek](../kernelseek/index.md) also redirects implementation search using bottleneck hypotheses. SpecPilot places cost ceilings and coordinated experiments inside its controller, whereas KernelSeek's demonstrated campaign relies on strategically timed human questions.

[MetaFORGE](../metaforge/index.md) also carries execution-derived knowledge across runs. The transferable object differs: SpecPilot retains validated code mechanisms with dependencies, whereas MetaFORGE rewrites coding instructions and retrieves summarized optimization lessons.
