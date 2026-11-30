---
id: quantum-compiler
short_title: Quantum Compiler
title: Reducing RSA-2048 Factoring Resources Below One Billion Toffolis via LLM-Driven Verifiable Quantum Compilation
authors:
  - Xiaodi Li
  - Yuqing Wang
  - Xue Chen
  - Yang-Yang Tang
  - Linghui Chen
  - Tao Zhang
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.31158
code_url: https://github.com/ZhangTao1999/LLM-Driven-Verifiable-Quantum-Compilation-for-RSA
institutions:
  - intelligent-quantum-inception
  - tsinghua
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
problems:
  - Quantum arithmetic compilation
  - RSA factoring resource estimation
featured: false
summary: LLM-driven cross-stage redesign produces deterministic RSA quantum-arithmetic compilers, checked through symbolic measurement-phase tracking, sampled trajectories and analytical overflow bounds.
---

## Why it matters

Quantum resource reductions can disappear when optimized arithmetic blocks are composed. Shared temporary qubits, measurement-based cleanup and rare overflow events couple the stages. This paper searches the whole residue-number-system pipeline and retains a deterministic compiler whose resource claims can be checked without rerunning the LLM.

## Core method

The editable artifact is the compilation logic for modular exponentiation, not a configuration-only tuner or an attempt to factor RSA on present hardware. Researchers freeze the objective, error allowances, accounting conventions and independent checks. The LLM proposes changes to arithmetic representations, lookup organization and temporary-qubit schedules. Researchers inspect diagnostics between rounds.

The resulting compiler shares exponent-window lookups across batches of primes. This is made practical by several interacting mechanisms. Offset unsigned lanes align the compressed lookup output with the following modular-reduction stage. A non-restoring division construction reduces arithmetic work. A dyadic representation fuses Chinese-remainder accumulation while avoiding an extra borrow register. Rolling lookup schedules and localized measurement-based uncomputation reuse workspace instead of retaining a large batch-wide buffer.

Search uses inexpensive screening before expensive final certification. Admission checks include exhaustive small-width cases, fault injection, scaled multi-segment runs, representative full-width batches and analytical tail certificates. The paper documents rejected candidates with a missing phase correction and a partial-batch bug that divisible test cases had hidden.

Final verification combines two backends. For a sampled computational-basis trajectory, a symbolic tracker represents measurement outcomes as independent variables and checks phase cancellation over every associated measurement bitstring. A separate randomized replay checks outputs and resource counts. This is exhaustive over those measurement variables, not over all computational-basis inputs. Rare compressed-register overflows require analytical probability bounds because random testing would be unlikely to encounter them.

The compiler generates a Pareto frontier trading peak logical qubits against expected Toffoli count. The reported expectation additionally uses a declared postprocessing and retention model. The paper distinguishes matched baseline-adder accounting from the somewhat larger counts obtained directly from emitted elementary gates.

## Contributions

- Demonstrates cross-stage arithmetic and workspace redesign rather than isolated subroutine replacement.
- Combines fast search screening with independently reproducible final gate-stream checks.
- Separates analytical rare-event bounds from sampled-input execution evidence.
- Provides a compiled resource frontier and explicit accounting controls against prior RSA quantum-circuit designs.

## Strengths and limitations

The detailed verification boundaries and alternative counting conventions make the resource result more interpretable. Six representative circuits receive full-prime replay coverage, while other frontier points have narrower checks and calibrated projections.

No RSA-2048 instance is factored on quantum hardware. Logical Toffoli savings do not directly predict physical runtime because wider batching increases other operations and serialization. Computational-basis coverage remains sampled. The internal search harness is not released, although deterministic compiler and verifier artifacts are provided. Human checking and the assumed factoring-success model remain part of the evidence chain.

## What to improve

Connect the compiler to physical routing, error-correction and scheduling models. Release enough search traces to study the LLM's contribution and search cost. Expand independent input coverage and machine-check the analytical proofs where practical.

## Connections

[Verified Quantum](../verified-quantum/index.md) accepts algorithms through Lean proofs of specification and cost. This compiler uses a different verification decomposition, combining sampled basis inputs, exact symbolic measurement-phase checks and analytical overflow bounds. The comparison makes clear which parts of a quantum-program claim are proven and which remain empirically tested.
