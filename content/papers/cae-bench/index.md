---
id: cae-bench
short_title: CAE-Bench
title: 'CAE-Bench: Benchmarking AI Agents for Reusable CAE Solver Development'
authors:
  - Zhiyu Zhou
  - Tianyou Liu
  - Xinping Yang
  - Yiyao Liu
  - Jiayi Dong
  - Yihan Lin
  - Haokai Ye
  - Yifan Lu
  - Zeyu Dong
  - Yansong Li
  - Shengqi Zhang
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.21273
code_url: https://github.com/AXeonV/CAE-Bench
institutions:
  - sustech
  - eastern-institute-technology-ningbo
  - pku
primary_dimension: scope
dimensions:
  - scope
  - feedback
problems:
  - Reusable numerical solver generation
  - Partial differential equations
  - Computational fluid dynamics
featured: false
summary: CAE-Bench freezes agent-written numerical solvers and tests them across hidden physical inputs, separating interface compliance from numerical accuracy and reuse.
---

## Why it matters

Writing a program for one completely specified differential equation is easier than building a solver that works across changing geometry, boundary conditions and material properties. A fixed-instance evaluation may even reward returning an answer computed during development. CAE-Bench makes reusable behavior across inputs the central evaluation target.

## Core method

Each task defines physical assumptions, supported input fields, requested observations, an execution contract and scoring rules. Cases supply particular inputs and reference outputs. During development, agents receive task documentation, selected public-case inputs and output-format examples whose numerical values are random. These examples establish the interface, not the correct physical solution. Agents can use analytical expressions, established numerical libraries or open-source simulation software.

The artifact is a solver with a fixed `solve.py` entry point. Development ends before evaluation begins, and the agent cannot revise its code in response to held-out inputs. For each evaluation case, the framework makes a fresh writable copy of the saved program and executes it without network access under case-specific resource limits. JSON describes the physical problem, while HDF5 and optional Gmsh files carry fields and mesh information.

Evaluation first checks execution, identifiers, shapes, types and finite outputs. Passing these checks does not establish physical correctness. Numerical grading compares requested quantities against analytical, manufactured or established-solver references. Errors are normalized separately for groups of quantities, components and times, then aggregated into a continuous partial-credit score. Public and held-out results are reported separately for variable-input tasks. Fixed-problem tasks have no hidden-case generalization claim.

The RC7 study includes 80 computational tasks and 630 cases, of which 560 are held out. Thirteen tasks prescribe PDEs, 43 concern fluid mechanics, and 24 are fixed-problem adaptations. Twelve models use a common mini-swe-agent development harness across reasoning settings. The study records whether failures arise from submission, execution, interface compliance or numerical scoring, rather than reporting only one success rate.

## Contributions

- Defines a task-versus-case distinction for measuring reusable generated solvers.
- Freezes executable artifacts before hidden physical inputs are disclosed.
- Finds substantial numerical failures even for programs that run successfully and solve public cases well.
- Provides structured task contracts, reference provenance records and scoring-sensitivity analyses.

## Strengths and limitations

The benchmark tests a meaningful gap between obtaining one numerical answer and engineering a reusable solver. Independent grading and detailed failure categories make that gap inspectable. Its scoring sensitivity checks also show whether model comparisons depend on chosen error thresholds.

Coverage concentrates on PDEs and fluid mechanics. The authors explicitly state that not every numerical reference has been independently validated. Held-out cases differ in physical coverage as well as visibility, so public-to-hidden differences are not a pure causal estimate of withholding inputs. Public source data may also have appeared in model training. The experiments support limitations on these cases, not a universal impossibility of agent-built engineering software.

## What to improve

Independently validate reference solutions through convergence studies and multiple solvers. Add repeated development runs, stronger engineering baselines and more physical domains. Report accuracy and computational cost jointly for frozen artifacts, with carefully matched public and held-out difficulty.

## Connections

[RSI-PDEbench](../rsi-pdebench/index.md) requires identifying an unknown equation and coefficients from a supplied candidate library and sparse observations. CAE-Bench provides the physical task and tests one frozen solver across its unseen cases. Both evaluate reusable numerical programs, but the identification burden differs. CAE-Bench's task descriptions do not all specify exact governing equations.
