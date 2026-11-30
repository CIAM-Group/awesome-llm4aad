---
id: fermilink
short_title: FermiLink
title: Can AI Agents Reliably Optimize Computational Chemistry Codes?
authors:
  - Mathew Chow
  - Tao E. Li
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.10378
institutions:
  - university-delaware
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
problems:
  - Computational Chemistry Code Optimization
  - Adaptive Self-Consistent Field Solvers
featured: false
summary: A worker and controller iteratively improve chemistry software, checking separate cases for numerical fidelity and speed before retaining source changes.
---

## Why it matters

Scientific code optimization must preserve the calculation, not only reduce a timer. This study uses a dual-agent workflow for targeted kernel changes, parallel implementation and development of an adaptive numerical method. It also shows why the scientist still needs to choose meaningful examples, control cases and correctness criteria before autonomous editing begins.

## Core method

A natural-language goal identifies the editable scientific source and computational cases. The worker agent modifies code and experiments on development cases. A separate controller runs different cases, checks scientific accuracy and measures the specified objective. A change is retained only if it satisfies correctness and a minimum improvement threshold relative to the last accepted implementation. Iteration limits or consecutive rejections end the loop.

The controller's cases are repeatedly used for acceptance. They therefore function as selection data, even though the paper calls them testing cases. Additional post-optimization calculations on new systems provide a separate transfer check. Some shared control examples deliberately appear in both development and controller pools, enforcing correctness without contributing to the optimization score.

For LAMMPS, agents modify short-range and long-range components of TIP4P water interactions. For PySCF, they target electron-repulsion integral evaluation and the Davidson eigensolver used in time-dependent density-functional theory. The latter changes preconditioning, initial vectors and subspace expansion, reducing both iteration count and work per iteration. Memory limits discourage achieving speed only through excessive caching. Control calculations guard related routines affected by shared code.

A second application rewrites a simple serial molecular-dynamics implementation into parallel CPU and GPU versions. A third develops a reusable self-consistent-field controller that begins with a standard solver, detects difficult convergence and coordinates recovery with other solvers. The autonomous FermiLink version and a separately human-guided coding-agent version are evaluated as distinct development conditions. The adaptive algorithm runs during the numerical calculation without a language model deciding every solver step.

## Contributions

- Applies one acceptance-oriented workflow across kernels, parallel programs and numerical solver coordination.
- Shows algorithmic changes to iterative eigensolving rather than reporting only low-level vectorization.
- Includes ordinary control cases alongside difficult cases to reduce destructive specialization.
- Tests optimized code on additional systems and identifies regimes where gains disappear.

## Strengths and limitations

The PySCF studies report substantial TDDFT runtime reductions while retaining nearly identical excitation results. Molecular-dynamics transfer tests extend beyond the development water model. Adaptive self-consistent-field algorithms handle several difficult cases and sometimes find lower-energy stationary points than the individual solvers examined.

These outcomes are not universal. LAMMPS pressure-coupled simulations do not retain the same speed advantage. Large parallel-code gains start from a simple serial implementation, not the strongest production baseline. The human-guided adaptive solver adds unnecessary overhead on an easy case. Lower electronic energy does not always mean a physically better state, as the spin-contamination analysis demonstrates.

Repeated controller evaluation can itself overfit the selection pool. Repeated runs are most developed for the LAMMPS task, not every application. The autonomous and human-guided development paths do not isolate one architectural factor under a matched human-effort protocol. Reproducible code and data are promised on Zenodo upon publication rather than supplied through a verified link in the paper.

## What to improve

Add concealed final suites across all targets and repeated searches with matched budgets. Publish the actual acceptance tests and generated solver policies, report memory and total development cost, and evaluate adaptive solver decisions against strong hand-designed portfolios. Preserve physical diagnostics beyond convergence and energy alone.

## Connections

[AIOA](../aioa/index.md) addresses the same scientific-code reliability problem with external numerical gates, executed adversarial counterexamples for kernels and blind post-run evaluation. FermiLink's controller cases guide every acceptance decision, highlighting the distinction between a separate evaluation agent and an untouched final test set.
