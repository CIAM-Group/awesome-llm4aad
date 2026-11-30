---
id: pde-metasolvers
short_title: PDE Meta-solvers
title: Multi-agent System for Automatic Discovery of Pareto-optimal Meta-solvers for PDEs
authors:
  - Youngkyu Lee
  - Shanqing Liu
  - Jérôme Darbon
  - George Em Karniadakis
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.31611
institutions:
  - brown
  - kyung-hee
primary_dimension: search
dimensions:
  - search
  - design-object
problems:
  - PDE Linear Solver Design
featured: false
summary: Four agents evolve structured PDE solver configurations and retain a nondominated archive balancing convergence, accuracy, online cost and setup overhead.
---

## Why it matters

A solver requiring fewer iterations can still be slower, and an expensive setup can erase its benefit for one solve. This paper treats these costs as distinct objectives while searching combinations of classical iterative methods and learned components. The discovered object is a solver configuration and executable realization, not a newly trained neural model.

## Core method

A proposer, critic, engineer and analyst divide configuration design, compatibility review, implementation and measured interpretation. A genome specifies a Krylov method, preconditioning topology, smoothers or block solvers, neural component and parameters. The proposer applies semantic mutation and crossover to configurations drawn from a population and archive. All candidates must include a neural component, which limits the search space from the outset.

The critic reviews proposals against the library interface. Deterministic checks reject incompatible plans after bounded repair attempts. The engineer instantiates scripts using the prescribed numerical libraries and repairs runtime failures. A further screening step rejects configurations whose residual grows excessively after one application. These checks precede full execution, so an invalid generation can consume proposal effort without producing measured candidates.

Evaluation records iterations, operation estimates, online time, solution error, residual and offline setup time. Nondominated sorting and crowding retain a set of trade-offs rather than optimizing only iteration count. The proposer can use leading configurations and less populated objective regions for the next generation. The archive is Pareto-efficient among visited candidates, not proven globally optimal over all possible algorithms.

The neural models are pretrained. Their representations supply bases for deflation, enrichment or block preconditioning, sometimes followed by orthogonalization. The search changes how those components interact with classical solvers without retraining their weights. Experiments use Helmholtz, elasticity and two thermoelastic settings, with twenty proposed configurations per generation over three generations.

## Contributions

- Defines structured, multi-objective search over hybrid numerical solver configurations.
- Connects language-model proposals to compatibility checks, executable scripts and measured numerical outcomes.
- Retains setup and execution costs separately, exposing when an apparent online gain needs amortization.
- Reports convergence and field-specific accuracy failures rather than treating every completed simulation as successful.

## Strengths and limitations

Concrete solver libraries and deterministic checks make the design space more auditable than unrestricted code generation. Results demonstrate useful online trade-offs, including configurations with fewer iterations or lower solve time. For elasticity, however, setup overhead can make a faster online configuration slower for a single full solve. Such gains depend on reuse.

The thermoelastic experiments reveal a more serious metric issue. Many simulations complete, yet none satisfy the stated accuracy target for both physical fields. A combined residual can be dominated by the much larger temperature scale and obscure displacement error. Completion is therefore not equivalent to a correct high-accuracy solver.

The experiments use one campaign per problem, and the single-agent comparison changes the proposer model while also removing critique. It does not isolate role decomposition alone. Requiring a neural component prevents a clean comparison with the best classical-only search. Public code and data release are promised rather than provided through a verified repository in the paper.

## What to improve

Use field-scaled stopping conditions and enforce accuracy before ranking speed. Include classical-only candidates, repeated search seeds and a same-model agent-role ablation. Evaluate across right-hand sides and discretizations, and report amortized costs for clearly specified reuse counts. Publish executable genomes and complete failure traces.

## Connections

[ADSL-PDE](../adsl-pde/index.md) searches typed descriptions of neural solver architectures, losses and training procedures, then compiles and trains them. This work instead searches hybrid linear-solver configurations around fixed pretrained representations. Both constrain proposal interfaces before execution, but expose different numerical mechanisms and computational costs to search.

[AutoManifold](../automanifold/index.md) conditions algorithm synthesis and refinement on one of eight user-selected embedding priorities. This work instead preserves a six-objective nondominated archive and uses a preference function to choose the final solver. The comparison concerns whether preferences constrain the main search in advance or select from its retained trade-offs afterward.
