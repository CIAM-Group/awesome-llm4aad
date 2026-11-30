---
id: aioa
short_title: AIOA
title: "Autonomous Optimization of Numerical Algorithms by an AI Agent: Application to Atomistic Simulation"
authors:
  - Jeheon Woo
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.13143
institutions:
  - kias
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
problems:
  - Atomistic Simulation Kernels
  - Molecular Geometry Optimization
  - Reaction Path Optimization
featured: false
summary: AIOA improves scientific code through guarded changes, distinguishes implementation speedups from optimizer redesign, and audits frozen results on blind problems.
---

## Why it matters

A scientific optimizer can appear faster by stopping early, exploiting benchmark inputs or computing uncounted information. AIOA makes these failure modes part of the experiment. It separates faster implementations with unchanged outputs from genuinely different numerical methods that reach valid solutions with fewer force evaluations.

## Core method

Each agent edits a scoped local codebase in a git repository. It commits one change, evaluates it and keeps it only when the objective improves and all checks pass. Rejected attempts remain in the history for later reasoning. Frozen-file hashes check the evaluator and reference files, and repeated timing uses fresh perturbed inputs to frustrate simple input-specific caching.

For six Atomic Simulation Environment kernels, output checks compare with the original implementation and run relevant unit tests. A separate adversarial agent inspects each otherwise acceptable change and must execute a counterexample before rejecting it. This targets errors outside the small timing cases, including unusual periodic geometries.

For structure relaxation and reaction-path search, the editable method may take different steps. A force-call counter measures computational work, while external checks revisit returned geometries or path bands. Failure receives a fixed budget penalty. Path checks examine forces, endpoints, collapsed images and whether one segment dominates the path. These checks permit different valid outcomes rather than requiring an identical trajectory.

Library-start runs remain within a specified optimizer family. From-scratch runs may replace a minimal starting method. Parameter-only runs estimate how much improvement ordinary tuning can explain, and a two-phase protocol retunes parameters around new mechanisms. Additional informed runs can read a frozen archive of earlier search histories and implementations. They can copy and combine discoveries, but do not receive held-out evaluation results.

Final branch heads are evaluated on problems kept outside the search repositories. Subsequent audits inspect the histories, sources and physical outputs. Discovered changes include geometry-based curvature models, an adaptive blend of a graph preconditioner with a scaled identity, and combinations of path-driving and per-image preconditioning techniques. Many components are rediscoveries or recombinations of known numerical ideas.

## Contributions

- Combines executable correctness gates, adversarial testing, blind final evaluation and historical audits.
- Separates code-level acceleration, parameter tuning and numerical algorithm changes.
- Reports independent runs and unsuccessful candidates rather than only the strongest trajectory.
- Examines reuse of past search records as a resource for further algorithm design.

## Strengths and limitations

Three kernel runs produce similar aggregate speedups but different programs. Optimizer tests reveal candidates that pass in-loop checks yet fail on held-out paths, illustrating why separate final evaluation matters. Parameter-only controls also show that several library-start gains are largely tuning, while other settings require structural changes.

The largest informed-run gains inherit the compute and discoveries of earlier campaigns. Without a continuation control, their benefit cannot be attributed entirely to reading an archive. Three runs per configuration support descriptive comparisons rather than precise rankings. Relaxation examples start near equilibrium, and transfer to molecules far from minima is weaker. Force calls are a useful cost proxy but omit some optimizer overhead.

Held-out files are excluded through placement, instructions and audits, not operating-system access isolation. Some rules, such as prohibiting uncounted estimated forces, are checked retrospectively rather than mechanically guaranteed. Code and data are promised upon publication, with no verified public artifact link in this manuscript.

## What to improve

Enforce data isolation, test additional physical regimes and expensive force calculators, and report total development and deployment cost. Compare archive-informed search with ordinary continuation from its strongest member. Broaden repeated runs and independently reproduce the claimed algorithmic components.

## Connections

[AutoSella](../autosella/index.md) also rewrites molecular optimizers under fidelity constraints. AutoSella promotes changes using force cost and mean energy recovery on training and repeatedly used validation splits. AIOA uses force and path-geometry gates, then evaluates frozen run outputs on blind problems. The comparison concerns what scientific validity and generalization checks actually certify.

[FermiLink](../fermilink/index.md) separates a worker's development cases from controller cases that repeatedly decide acceptance. AIOA additionally reserves blind problems for evaluation after a run, making the boundary between selection data and final evidence explicit.
