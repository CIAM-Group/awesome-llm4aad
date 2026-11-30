---
id: quantum-circuits
short_title: Quantum Circuits
title: Agentic AI for Discovering Fault-Tolerant Quantum Circuits
authors:
  - Aritra Lahiri
  - Florian Marquardt
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.18504
institutions:
  - max-planck-science-light
  - fau-erlangen-nuremberg
primary_dimension: feedback
dimensions:
  - feedback
  - search
  - design-object
problems:
  - Fault-tolerant quantum circuit synthesis
featured: false
summary: An agentic FunSearch workflow evolves circuit-generating Python programs using exact stabilizer checks and enumerated fault feedback for logical states, gates and code-conversion routines.
---

## Why it matters

A quantum circuit may implement the intended operation without being fault tolerant. A single hardware fault can spread into an uncorrectable logical error. This paper makes fault behavior part of the design feedback, so the generated artifact includes mechanisms for detecting or correcting dangerous events rather than adding these checks after circuit discovery.

## Core method

The evolved artifact is a Python function that constructs a dynamic Clifford circuit through a restricted API. A prompt specifies the error-correcting code, qubit layout, allowed couplings, gate set and target stabilizers. Logical gates are represented by their logical Choi states, reducing correctness checking to a state-target problem with reference qubits used only for mathematical bookkeeping.

A stabilizer verifier first checks that the circuit reaches the target for every combination of random measurement outcomes and leaves the appropriate ancillary qubits disentangled. It then propagates faults through the circuit. For a code of distance d, the relevant enumeration covers simultaneous faults up to floor((d - 1) / 2), rather than every possible number of faults. Feedback identifies residual errors, detector patterns and failure types.

The acceptance objective depends on where the circuit will be used. State preparation can discard flagged shots and restart. A logical gate inside a longer computation instead needs a correction determined from the detector pattern and the following error-correction syndrome. Ambiguous correction bins are penalized. Lexicographic scores prioritize dangerous undetected faults and, where relevant, undecodable events before circuit depth and secondary costs.

The outer search retains FunSearch's islands and score-based clusters. Prompts contain strong parents, deliberately different candidates and fault reports. The LLM can call the verifier and a Python tool to test and revise proposals before submitting them. Scratchpad notes persist across generations, and strong programs migrate between islands. Searches start without seed circuit programs, although the task specification and verification infrastructure are supplied by researchers.

## Contributions

- Extends an explicitly identified FunSearch design to agentic circuit synthesis with verifier tool use.
- Handles logical state preparation, logical gates, code switching and code growth within a common representation.
- Studies several error-correcting codes and connectivity constraints, including joint searches over multiple code sizes.
- Exposes depth, ancillary-qubit use and fault-handling tradeoffs rather than optimizing only gate count.

## Strengths and limitations

The verification boundary is unusually specific. Reported circuits are checked against the chosen Clifford model and fault criterion. The study includes cases where limited ancillas prevent a desired correction behavior, and where additional qubits enable progress.

These are computational circuit-design results, not quantum-hardware demonstrations. The verifier relies on the stated noise and fault assumptions. Multi-size searches sometimes branch on the tested distances instead of discovering one size-general rule. Code growth can still require postselection, and stronger-model comparisons are drawn from a small number of search trajectories. Non-Clifford circuit design and hardware-dependent routing remain outside the demonstrated scope.

## What to improve

Test repeated searches under equal token and verifier budgets. Evaluate unseen code distances rather than only joint optimization over known sizes. Incorporate realistic correlated noise, routing costs and resource-aware fault-tolerance objectives.

## Connections

[FunSearch](../funsearch/index.md) supplies the explicit evolutionary foundation, including islands, score clusters and feedback-selected programs. This work adds interactive verifier calls within a proposal and fault-specific circuit objectives.

[Verified Quantum](../verified-quantum/index.md) proves correctness and resource bounds for more general logical programs in Lean. Here, stabilizer structure makes exact checking tractable and the objective includes faults at the physical-circuit level. The two methods operate at different abstraction and verification boundaries.
