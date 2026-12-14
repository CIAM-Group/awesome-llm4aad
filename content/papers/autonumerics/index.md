---
id: autonumerics
short_title: "AutoNumerics"
title: "AutoNumerics: An Autonomous, PDE-Agnostic Multi-Agent Pipeline for Scientific Computing"
authors:
  - "Jianda Du"
  - "Youran Sun"
  - "Haizhao Yang"
year: 2026
date: 2026-02-01
venue: "arXiv"
paper_url: https://arxiv.org/pdf/2602.17607
code_url: https://github.com/Daviddjddu/Autonumerics
institutions:
  - university-of-maryland
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
  - search
problems:
  - "PDE Numerical Solver Design"
featured: false
summary: "AutoNumerics turns a natural-language PDE description into a classical numerical solver, using planner, selector, coder and critic agents with coarse-to-fine debugging and residual-based self-verification."
---

## Why it matters

A new PDE model usually needs an expert to choose a discretization, a time-stepping scheme and stability conditions such as the CFL limit. Neural solvers reduce this manual work, but they cost much to train and are hard to interpret. AutoNumerics asks whether LLM agents can design the classical solver itself, so the output stays readable numerical code.

## Core method

A formulator agent converts the description into equations, boundary and initial conditions, and parameters. A planner proposes 10 candidate schemes that differ in discretization (finite difference, spectral, finite volume and others) and in explicit or implicit time stepping. A feature agent extracts numerical features, and a selector scores the candidates and removes ill-designed or nonphysical plans. The top 5 plans go to the coder. The designed artifact is a complete, problem-specific solver program, not a neural network and not a call to a fixed library API.

Execution is coarse-to-fine. On a coarse grid, a critic agent repairs logic errors such as syntax and shape mismatches. The code then moves to the full-resolution grid, where failures count as stability problems and the time step changes. When repairs exceed the retry limit, a fresh restart discards the code and generates a new implementation. Each solver must return an error measure: relative L2 error when an exact solution exists, a relative PDE residual when none exists, and an implicit residual for relations such as conservation laws. A reasoning agent then writes a theoretical analysis of the best scheme.

## Contributions

- A multi-agent pipeline that writes transparent classical PDE solvers from natural language.
- Plan filtering that removes unstable or inconsistent scheme choices before execution.
- Coarse-to-fine execution with fresh restarts, and residual-based self-verification without analytical solutions.
- A suite of 200 PDEs from 1D to 5D, with 24 representative problems evaluated.

## Strengths and limitations

On the five CodePDE problems, with GPT-4.1 for both LLM methods, AutoNumerics has the lowest nRMSE on all five. Its geometric mean is 9.00e-9, against 5.08e-3 for CodePDE and 9.52e-3 for FNO. Baseline numbers come from the CodePDE paper. On the 24 selected problems, 11 of the 19 problems with exact solutions reach relative L2 error of 1e-6 or lower. Most end-to-end runs take 20 to 130 seconds. Scheme choices follow PDE structure: Fourier spectral methods for periodic problems, finite difference or finite element with implicit stepping for Dirichlet parabolic problems, and Chebyshev spectral methods for Dirichlet elliptic problems.

The paper reports failures on the biharmonic equation (6.14e-1) and 5D Helmholtz (9.8e-1). The authors state limited accuracy for high-dimensional and high-order PDEs, regular domains only, one LLM backend, and no formal convergence or stability guarantee for the generated code.

## What to improve

Test irregular geometries and adaptive meshes. Add convergence studies under grid refinement as part of verification. Compare several LLM backends and report token cost with runtime.

## Connections

The [PDE meta-solver](../pde-metasolvers/index.md) paper discusses AutoNumerics in its introduction as an agent team that builds and verifies complete numerical PDE solvers from plain-language descriptions. That later work instead searches preconditioned linear-solver configurations around pretrained neural components under several measured objectives. The two systems design different numerical objects for PDE problems.
