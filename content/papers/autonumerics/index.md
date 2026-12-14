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
venue: "ICLR AI&PDE Workshop"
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

Execution is coarse-to-fine. On a coarse grid, a critic agent repairs logic errors such as syntax and shape mismatches. The code then moves to the full-resolution grid, where the system treats failures as possible stability problems and adjusts the time step. When repairs exceed the retry limit, a fresh restart discards the code and generates a new implementation. Each solver reports relative L2 error against an explicit solution, a residual for an implicit relation such as a conservation law, or a PDE residual when no analytic solution is available.

Execution can reverse the planner's ranking. In the 2D advection example in Appendix C, the highest-ranked plan pairs a high-resolution Fourier grid with RK4. Its residual is 1.75e-3. A medium-resolution spectral scheme using ETDRK4 ranks third initially but wins after execution with a residual of 8.02e-15. The reasoning agent then analyzes the selected scheme.

## Contributions

- A multi-agent pipeline that writes transparent classical PDE solvers from natural language.
- Plan filtering that removes unstable or inconsistent scheme choices before execution.
- Coarse-to-fine execution with fresh restarts, and residual-based self-verification without analytical solutions.
- A suite of 200 PDEs from 1D to 5D, with 24 representative problems evaluated.

## Strengths and limitations

Table 1 reports the lowest nRMSE for AutoNumerics on all five CodePDE problems. The reported geometric means are 9.00e-9 for AutoNumerics, 5.08e-3 for CodePDE and 9.52e-3 for FNO. Both LLM methods use GPT-4.1. The authors take the baseline results from the CodePDE paper.

In a separate evaluation on 24 selected problems, 19 have explicit analytic solutions. Section 3.2 of the [arXiv paper](https://arxiv.org/pdf/2602.17607v1#page=4) reports that 11 of those 19 reach a relative L2 error of 1e-6 or lower. Counting the values in [Table 2](https://arxiv.org/pdf/2602.17607v1#page=8) gives 9. The remaining five problems use residuals, which measure how closely a solution satisfies an equation and do not directly measure solution error.

Most runs take 20 to 130 seconds from generation to the first successful evaluation. Table 5 shows how scheme choices vary even within a boundary type. Three of the five listed periodic problems use Fourier methods, while Navier-Stokes uses finite elements and shallow water uses finite differences.

The paper reports failures on the biharmonic equation (6.14e-1) and 5D Helmholtz (9.8e-1). The authors state limited accuracy for high-dimensional and high-order PDEs, regular domains only, one LLM backend, and no formal convergence or stability guarantee for the generated code.

## What to improve

Test irregular geometries and adaptive meshes. Add convergence studies under grid refinement as part of verification. Compare several LLM backends and report token cost with runtime.

## Connections

The [PDE meta-solver](../pde-metasolvers/index.md) paper discusses AutoNumerics in its introduction as an agent team that builds and verifies complete numerical PDE solvers from plain-language descriptions. That later work instead searches preconditioned linear-solver configurations around pretrained neural components under several measured objectives. The two systems design different numerical objects for PDE problems.
