---
id: rsi-pdebench
short_title: RSI-PDEbench
title: 'RSI-PDEbench: A Benchmark for Self-Improving Agents in PDE Solving'
authors:
  - Binghang Lu
  - Lang Cao
  - Changhong Mou
  - Yige Sun
  - Cindy Xiangrui Kong
  - Zheyuan Deng
  - Tian Yuan
  - Bing Hu
  - Runyu Zhang
  - Na Lu
  - Guang Lin
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.14949
institutions:
  - purdue
  - uiuc
  - utah-state-university
  - independent-researcher
  - brown
  - mit
  - arizona-state-university
primary_dimension: scope
dimensions:
  - scope
  - feedback
  - design-object
problems:
  - PDE identification
  - Numerical solver synthesis
featured: false
summary: A benchmark and gated agent harness develop executable solvers that identify an unknown equation family and coefficients from sparse observations before solving the resulting PDE.
---

## Why it matters

Producing code for a known differential equation is different from deciding which equation explains the observations. RSI-PDEbench combines equation identification, parameter estimation and numerical solver construction. It tests whether a reusable generated program can perform this sequence on new cases.

## Core method

Each case supplies a finite equation library, known forcing and boundary functions, and 256 space-time observations. The true family and coefficients are hidden. The agent writes a `solve(problem)` program that selects a hypothesis and returns a numerical field. Merely naming the correct equation is insufficient. The evaluator checks solution error, boundary conditions, execution and resource limits.

The RSI-PDE harness retains solver code, an instruction policy and textual memory. Its foundation model and executable supervisor stay fixed. Each round requires a training experiment before a candidate update. A modular solver contains an identification router, equation-specific modules and shared helpers.

Agent-written routines fit candidate equations to an available field approximation and rank normalized residuals. At most five hypotheses receive further forward-solver experiments. Public reference-error feedback then helps refine coefficients and discretization. These residual computations are not a hidden oracle revealing the correct equation.

A retention gate normally requires improved average validation error, bounded regressions and preserved passes. An alternative public-pass rule can retain a candidate that solves additional cases without losing prior passes. Accepted code, policy and memory move together into the next round. After development, a frozen program identifies hidden cases from their public inputs without seeing their reference errors.

## Contributions

- Releases 1,001 cases across 42 templates, including classical and fractional equations.
- Separates noise-free testing, severe observation noise and transfer to unseen templates or shifted coefficients.
- Combines residual-based hypothesis screening with executable solver refinement and regression gates.
- Reports both successful solutions and development resources across four model backbones.

Mean pass-rate improvements over native coding harnesses are 2.4, 10.5 and 4.0 percentage points in the three settings. These are descriptive system comparisons, not isolated measurements of the residual shortlist, policy updates or memory.

## Strengths and limitations

The benchmark distinguishes public development feedback from hidden execution and explicitly states what evolves. However, identifying a family from a supplied finite library is not unrestricted discovery of physical laws. Most cases are synthetic, and the noisy subset is selected from a regenerable public release rather than a fresh secret sample.

Most comparisons contain one run, and some margins are smaller than the observed repeated-run variation of a baseline. Maintainers used benchmark results during development, so the snapshot is not an untouched final holdout. Some displayed costs are retrospective stopping-rule estimates paired with full-budget accuracy. They should not be interpreted as jointly achieved cost and accuracy. Improved solution fields also do not prove recovery of uniquely correct physical coefficients.

## What to improve

Measure hypothesis recall, parameter recovery and numerical error separately. Add fresh committed test draws, repeated seeds and ablations that freeze the policy or memory. Evaluate proposed stopping rules prospectively and report matched cost-quality outcomes.

## Connections

[CAE-Bench](../cae-bench/index.md) provides a physical task and evaluates one frozen solver across its unseen cases. RSI-PDEbench instead requires identifying an unknown equation and coefficients from a supplied candidate library and sparse observations before solving the case. The library itself is available to the program. This compares the identification burden rather than assuming every CAE-Bench task prescribes an exact governing equation.
