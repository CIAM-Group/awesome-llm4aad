---
id: verified-quantum
short_title: Verified Quantum
title: Discovering formally verified quantum programs with AI
authors:
  - Sergey Shirobokov
  - Ben Jaderberg
  - Katerina Hristova
  - George Tsoukalas
  - Johannes Bausch
  - Eric Wieser
  - Francisco J. H. Heras
  - Nicholas C. Rubin
  - Guang Hao Low
  - Sébastien Racanière
  - Nenad Tomašev
  - Lei M. Zhang
  - James D. Watson
  - Tanuj Khattar
  - Aws Albarghouthi
  - Stavan Jain
  - Harun Khan
  - Leopoldo Sarra
  - Andrew W. Senior
  - Michael Broughton
  - Hussain Masoom
  - Sergio Boixo
  - Ryan Babbush
  - Swarat Chaudhuri
  - Pushmeet Kohli
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.09822
code_url: https://github.com/google-deepmind/formal-quantum-computation
institutions:
  - google-deepmind
  - google-quantum-ai
primary_dimension: feedback
dimensions:
  - feedback
  - search
  - scope
problems:
  - Quantum algorithm and circuit discovery
featured: false
summary: Independent agent teams synthesize quantum programs and Lean proofs against frozen specifications, sharing verified constructions and unverified ideas through separate collaboration channels.
---

## Why it matters

Classical simulation cannot validate arbitrary quantum programs at the scale of proposed scientific applications. This work replaces simulation-only acceptance with machine-checked correctness and cost proofs. The resulting search can change algorithms that are too large to run on current classical or quantum hardware.

## Core method

Researchers express a task in a Lean library for classical-quantum programs. The language includes quantum operations, measurement, reset and classical control flow. Quantum Hoare logic relates a program's preconditions to its postconditions. Separate theorems bound resources such as expected oracle rounds, gate counts and ancillary-qubit use. The agent must fill in the program and proofs, not merely report a numerical estimate.

Independent researchers launch agent teams with different internal organizations. Teams can derive mathematics, simulate restricted subroutines, use numerical tools and split proof engineering across workers. The common interface is the task specification and external verifier, rather than a single prescribed search controller.

An independent check compares submissions with a frozen specification, including underlying definitions and allowed axioms. This prevents an agent from obtaining a proof by weakening the target or adding an unsupported assumption. The guarantee still depends on whether the human-defined specification represents the intended scientific problem. The paper describes specification loopholes that had to be closed during development.

A shared wiki stores reverified best solutions, reusable Lean modules and reviewed idea notes. These have different trust levels. Conferences allow teams to exchange conjectures and criticism, but a discussion claim becomes a result only after verification. Wiki promotion normally requires a meaningful cost reduction. A separate allowance rewards substantially shorter proof code when it also reduces cost.

Five applications exercise different mechanisms. For fixed-point arcsine, fast simulation first optimizes a restricted gate set, then Lean verification allows a broader construction. Scientific simulations gain through changes such as reusing total momentum, cheaper coordinate uncomputation and alternative coefficient-loading representations. These are algorithm and resource reductions under formal models, not experiments on the corresponding quantum devices.

## Contributions

- Combines program synthesis with proofs of both correctness and resource cost.
- Supports collaboration through independently checked artifacts rather than trusting another agent's prose.
- Covers parallel search, arithmetic and three scientific simulation tasks with matched error specifications.
- Records idea lineages to illustrate how partial constructions and negative results can transfer across teams.

## Strengths and limitations

The verifier establishes stronger input-wide guarantees than a finite test set within the stated formal semantics. The paper distinguishes verified artifacts from conjectures and exposes human work in specification and interpretation.

The scientific circuits still require resources beyond early fault-tolerant devices. Logical qubit-times-gate cost omits important physical routing and scheduling details. Fixed representations and input domains limit what can be discovered. Collaboration credit is partly interpretive, and the lineage analysis is not a controlled ablation proving the causal benefit of every communication channel.

## What to improve

Formalize routing, error-correction and architecture-specific costs. Audit specifications independently before search, and measure the cost of specification development and proof generation. Compare isolated teams and shared teams under equal compute budgets.

## Connections

[GenDB-V](../gendb-v/index.md) also separates an optimizing agent from fixed semantics and an independent proof checker. GenDB-V proves executable database behavior, while this work additionally proves resource bounds for quantum programs beyond classical simulation.

[Quantum Circuits](../quantum-circuits/index.md) uses exact stabilizer and fault enumeration for a restricted circuit family. Its physical fault-tolerance objective complements this work's logical-program guarantees rather than being automatically implied by them.
