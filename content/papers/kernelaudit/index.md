---
id: kernelaudit
short_title: KernelAudit
title: 'KernelAudit: Contract-Aware Auditing of Validators for LLM-Generated GPU Kernels'
authors:
  - Ziyuan Li
  - Zihe Song
  - Xiaofang Qi
  - Wei Yang
  - Tao Xie
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.15506
institutions:
  - seu
  - tongming-lake
  - ut-dallas
  - fudan
  - pku
primary_dimension: feedback
dimensions:
  - feedback
  - scope
problems:
  - GPU kernel validation
  - Reliable algorithm evaluation
featured: false
summary: An independent audit separates numerical behavior, permitted implementation and credible timing when evaluating validators for LLM-generated GPU kernels.
---

## Why it matters

A kernel can match a few reference outputs while violating a task's implementation rules or producing an unreliable timing result. Since validators select generated programs and supply optimization rewards, their blind spots can distort the entire design process. KernelAudit asks whether a validator's decision is supported by the declared task contract.

## Core method

The audit separates semantic, implementation and measurement obligations. Each channel can pass, fail or remain unresolved. An unresolved check does not erase an independent observed violation, while a final pass means that no violation was detected on the audited surfaces, not universal correctness.

Semantic tests use calibrated reference computations, structured input stresses and repeated calls. Tolerances account for reference uncertainty instead of treating a single low-precision output as exact truth. State correspondence is explicitly handled when a task includes persistent parameters or buffers.

Implementation checks ask whether the candidate performs the required work itself. Dispatcher interventions identify substantial library operations and replace their outputs to test whether those operations causally affect the result. A separate launch inventory provides evidence for vendor-library calls that bypass the dispatcher. Delegation is only a violation when the chosen task contract forbids it.

Measurement checks guard timing primitives and test stability. Insufficient attribution or unstable measurements can withhold a speedup without declaring that the candidate manipulated timing. Positive controls determine which channels can support an actual violation verdict.

The study compares six validators on 716 records from seven corpora, including constructed controls. A separate fixed-pool experiment changes the rule used to ship one of five candidates per task. It combines complete primary records with historical evidence, rather than rerunning a uniform new audit over every candidate. If no candidate has sufficient evidence, the selector abstains.

## Contributions

- Makes implementation policy and measurement credibility explicit parts of kernel evaluation.
- Distinguishes a demonstrated failure from insufficient evidence.
- Checks audit judgments against an independently annotated sample and reports disagreement about contract interpretation.
- Evaluates safety, delivery coverage and speed together when replacing a shipping gate.

The reconciled shipping rule delivers candidates for 62 of 232 tasks. Human review identifies one unsafe delivery and leaves one unknown. The lower unsafe-delivery rate therefore comes with substantial abstention, not guaranteed safe coverage of every task.

## Strengths and limitations

The causal interventions are stronger evidence than simply noticing a library name or low attributed runtime. The paper also exposes policy disagreements and reports inconclusive records rather than treating them as successes.

Its core self-implementation requirement is a study policy, not a uniform rule of the original generators. Reported failure rates must not be described as universal upstream cheating rates. Two validator adapters are reconstructed from publications. Finite stress tests, a limited vendor inventory and imperfect human agreement constrain the oracle. The shipping experiment mixes evidence scopes and is not a prospective deployment trial. Timing contrasts across environments do not isolate why an upstream speedup differs.

## What to improve

Run a prospective evaluation with one shared contract, a uniform audit and fresh execution evidence. Report the safety and coverage frontier as the audit budget changes. Expand positive controls, supported libraries and hardware while preserving a clear distinction between policy violations and legitimate optimizations.

## Connections

[LARK](../lark/index.md) proves kernel equivalence under an exact-arithmetic machine model. KernelAudit uses execution evidence to check numerical behavior, task-specific library-use rules and timing integrity, which that semantic certificate does not establish. These mechanisms answer different acceptance questions and could complement each other in a generated-kernel selection pipeline. This is an editorial comparison, not a reported integration.
