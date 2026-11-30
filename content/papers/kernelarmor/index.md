---
id: kernelarmor
short_title: KernelArmor
title: 'KernelArmor: End-to-End Agentic System for Establishing Memory and Thread Safety for CUDA'
authors:
  - Bodhisatwa Chatterjee
  - Mohamed Tarek Ibn Zaid
  - Sana Damani
  - Siva Kumar Sastry Hari
  - Christos Kozyrakis
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.18754
institutions:
  - nvidia
  - stanford
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
problems:
  - CUDA memory and thread safety verification
featured: false
summary: KernelArmor generates proof annotations for an extended CUDA verifier and uses source-level safety diagnostics to guide kernel optimization without accepting unproved candidates as safe.
---

## Why it matters

An optimized CUDA kernel can pass numerical tests while containing an out-of-bounds access, an overflow or a race that the tested shapes never expose. KernelArmor makes safety verification part of the optimization feedback, distinguishing actual safety evidence from a failed proof attempt or an unsupported language feature.

## Core method

A deterministic frontend first scans CUDA source for supported constructs and normalizes them for VerCors. Unsupported features stop the verification path rather than being silently ignored. The annotation agent then proposes contracts, loop invariants and permission assertions. Host code, when available, supplies allocation, shape and launch information relevant to the kernel's preconditions.

A reusable handbook provides checked annotation patterns and diagnostic strategies. It is expanded only when a successfully verified candidate demonstrates a new reusable pattern. Before each proof attempt, an integrity guard removes annotation comments and requires byte-for-byte equality with the preprocessed source. The annotation agent therefore cannot simplify the implementation merely to make its proof easier.

The extended verifier models features important to optimized CUDA. Pending-copy permissions track asynchronous operations. Packed accesses retain alignment and extent requirements. Warp synchronization restricts permission transfer to participating lanes. Library operations have explicit safety contracts rather than being treated as arbitrary safe calls. The guarantee remains conditional on those contracts and the supported execution model.

Verifier feedback drives bounded annotation repair. Outcomes distinguish verified code, a potential bug supported by safety evidence, and an inconclusive result. In a kernel-optimization loop, ordinary compilation, numerical tests and timing happen first. Only a candidate that would become the new best invokes the safety gate. It is promoted only after verification, while diagnostic locations and unsupported-feature explanations return to the coding agent.

This gate can change the design trajectory. Agents may repair index arithmetic, add a safe fallback for misaligned views or choose a supported library configuration. The paper compares this feedback-driven process with simply filtering an unconstrained search after it finishes.

## Contributions

- Extends deductive CUDA safety checking to several advanced implementation features.
- Preserves the proof target through annotation-only integrity checks.
- Produces actionable diagnostics rather than treating all verification failures as equivalent.
- Evaluates 740 instances containing 1,370 kernels and a repeated optimization study with 77 trajectories per arm.

## Strengths and limitations

The in-loop study shows why diagnostic feedback can retain useful performance while correcting defects that ordinary tests miss. It also reports verification time and candidates rejected because the verifier could not establish safety. This makes verifier capacity part of the optimization tradeoff.

Safety is conditional on the stated preconditions, library models and trusted translation. It does not establish numerical equivalence with a high-level reference. Cross-kernel, CPU-GPU and multi-GPU races remain outside the current scope. Broad-suite potential-bug counts should not be confused with failures observed on the benchmark's usual inputs. The handbook ablation uses only six cases, and verification can consume a substantial part of the search budget.

## What to improve

Audit inferred preconditions against every accepted host input and strengthen unsupported concurrency models. Combine safety proofs with numerical-equivalence checking. Evaluate cost-aware policies for deciding when a difficult proof is worth pursuing rather than abandoning a promising optimization.

## Connections

[Kernel Proofs](../kernel-proof/index.md) combines floating-point semantic equivalence in Lean with VerCors safety checking. KernelArmor explicitly positions its advanced CUDA safety support as complementary to that numerical objective. Neither guarantee should be substituted for the other.

[EDAGoat](../edagoat/index.md) enforces relevant tests and final design-quality checks for complete EDA solvers. KernelArmor offers a different validation boundary, namely deductive memory and thread safety under contracts. A safe kernel may still compute the wrong EDA result, and passing solver tests does not prove safety for all accepted inputs.
