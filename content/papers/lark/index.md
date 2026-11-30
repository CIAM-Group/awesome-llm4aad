---
id: lark
short_title: LARK
title: 'LARK: Lean-Assisted Reasoning for LLM-Generated GPU Kernels'
authors:
  - Zixi Zhang
  - Jiayi Nie
  - Haoran Wu
  - Yujie Yan
  - Yann Herklotz
  - Rika Antonova
  - Robert Mullins
  - Yiren Zhao
  - George A. Constantinides
  - Jianyi Cheng
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.02028
institutions:
  - imperial-college
  - university-cambridge
  - quettaflop-ai
  - edinburgh
  - epfl
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
problems:
  - GPU kernel verification
  - Parallel program equivalence
featured: false
summary: LLM agents construct Lean certificates for phase-structured GPU kernels using shared operator semantics, with explicit exact-arithmetic and translation assumptions.
---

## Why it matters

Numerical tests can miss incorrect parallel code. Checking every generated kernel by hand also does not scale with an automated search loop. LARK moves reusable human effort into the definition of a GPU machine model and operator semantics, then asks language models to construct checkable proofs for individual kernels.

## Core method

The framework supports restricted PTX, CUDA and HIP programs. Its frontend translates a kernel into a flat representation using predefined instruction semantics. A readback check compares the translated instruction representation with the input bytes through a trusted formatter. Unsupported constructs are rejected instead of being silently approximated.

Verification begins with access-footprint reasoning about conflicting parallel operations. The model then divides the flat program into manageable semantic segments. Lean checks that the proposed segmentation preserves the original flat semantics. A second proof connects those segments to the high-level tensor computation. This separation prevents the agent from simply presenting a convenient rewritten program as the kernel being verified.

Agents can revise decomposition, statements and proof scripts after compiler or prover feedback. A failure-analysis agent decides whether to continue, but cannot certify correctness. Successful proof artifacts are checked by Lean with only its standard axioms and can be rechecked as standalone projects. A failed proof is not automatically evidence that the kernel itself is wrong.

The semantic target is exact arithmetic over mathematical values. The current certificates do not cover floating-point rounding, overflow or every hardware behavior. Memory is modeled with assumptions about available storage, so an equivalence proof is not by itself a guarantee that a particular host allocation is large enough. The high-level reference formalization and parts of the translation and concurrency argument remain in the trust boundary.

## Contributions

- Separates reusable operator semantics from per-kernel proof construction.
- Checks the connection between a flat kernel model, its decomposition and the high-level computation.
- Studies proof completion on pinned kernels, including 12 single-operator tasks across three languages and five more complex PTX tasks.
- Tests deliberately altered kernels and analyzes the cost of different proof stages.

GLM 5.3 verifies 10 of 12 single-operator kernels in PTX, while Opus 5.5 verifies all five selected complex PTX kernels. These are verification results on fixed programs, not a controlled comparison of kernel-generation performance.

## Strengths and limitations

The paper makes its certificate assumptions unusually explicit. It also distinguishes failure to find a proof from detection of an invalid program. However, the supported language and concurrency fragment is restricted, and difficult segmentation proofs can consume substantial tokens.

The production-library experiment uses adapted kernels rather than unchanged production source. Nine of ten examples have documented semantic departures such as precision changes, narrower indices or removal of quantization behavior. The result therefore does not establish correctness of nine original deployed kernels. The rejected example contains a conflicting access whose overwritten value is not subsequently used, illustrating that the safety policy can be stricter than observable numerical equivalence.

## What to improve

Extend certificates to floating-point behavior and explicit allocation bounds. Reduce trusted translation components, retain original production semantics and compare proof-guided generation against execution testing under matched budgets. Measure both verified coverage and runtime performance.

## Connections

[Kernel Proofs](../kernel-proof/index.md) models floating-point equivalence and uses a separate parallel-safety checker. LARK instead centers verification on reusable instruction semantics and checked segmentation under exact arithmetic. The distinction identifies complementary trust boundaries, not a claim that either approach verifies arbitrary GPU programs.
