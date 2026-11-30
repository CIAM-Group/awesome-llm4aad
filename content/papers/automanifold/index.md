---
id: automanifold
short_title: AutoManifold
title: "AutoManifold: Agentic Design of Data Visualisation Algorithms via Manifold Embedding"
authors:
  - Burak Susam
  - Ruiyuan Kang
  - Tingting Mu
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.13710
code_url: https://github.com/buraksusam/AutoManifold_NeurIPS2026
institutions:
  - manchester
  - x32-studio
primary_dimension: design-object
dimensions:
  - design-object
  - search
problems:
  - Manifold Embedding
featured: false
summary: AutoManifold synthesizes embedding algorithms around user-selected structural priorities, then refines their configurations using measured embedding quality.
---

## Why it matters

A visualization can preserve local neighborhoods while distorting global geometry, or separate clusters while obscuring other structure. AutoManifold treats these priorities as inputs to algorithm design. Instead of only tuning an existing embedding method, it generates an affinity construction, objective and optimization procedure suited to the requested emphasis.

## Core method

A planner coordinates narrowly defined language-model roles through a fixed multi-phase workflow. Deterministic engines compute data characteristics and embedding metrics. Initial t-SNE and UMAP results provide a difficulty profile, identifying properties with more or less room for improvement. The user specifies priorities such as local neighborhood fidelity, global distance structure or balanced preservation.

Design agents propose affinity functions, objective terms and an optimization strategy. A supplied vocabulary of primitives guides this composition, but the implementation descriptions do not establish a formally closed search grammar. Agents can form ensembles, adaptive weights and composite objectives. A novelty-oriented role compares the mathematical specification with known methods, which is an interpretive check rather than a proof of originality.

A synthesis role translates the specification into an executable embedding function. Small validation runs check its interface, output shape, finite values and runtime. A bounded repair process handles failed implementations, with a standard-method fallback. Structural design is initially synthesized as one proposal. The subsequent refinement loop adjusts exposed parameters and their implementation, rather than maintaining a population that repeatedly recombines new algorithm structures.

Measured quality and the stated priorities guide refinements. The workflow also uses a language-model assessment in deciding whether the current result is satisfactory, so it is not purely a deterministic metric optimizer. One resulting design combines adaptive Gaussian and shared-neighbor affinities with a normalized compactness and separation term alongside a divergence objective. This illustrates how the generated artifact can change the embedding mechanism rather than only selecting a familiar method's settings.

Experiments compare generated algorithms with t-SNE, UMAP and PaCMAP across six real datasets. They include multiple priorities, targeted baseline tuning, transfer of a design developed on one biological dataset to others, additional evaluation metrics and repeated generation runs on one dataset.

## Contributions

- Makes structural preservation priorities explicit inputs to embedding-algorithm synthesis.
- Separates measured data properties, algorithm specification, executable implementation and parameter refinement.
- Demonstrates composed affinity and objective mechanisms beyond ordinary baseline parameter selection.
- Examines transfer and sensitivity across priorities rather than relying on a single aggregate score.

## Strengths and limitations

The method can substantially change the balance of local and global preservation. Additional metrics and cross-dataset tests are useful checks against optimizing one reported measure. However, gains for a requested property can sacrifice another. The evidence does not establish universal dominance or guarantee preservation of semantic structure.

The fixed workflow, guided primitive vocabulary and one-shot structural proposal constrain exploration. Repeated-generation stability is examined on a limited setting, and novelty judgments remain model-dependent. Data labels may inform supervised quality criteria in some settings. Comparisons therefore need to match the information available to each method rather than treating every generated visualization as unsupervised.

## What to improve

Compare parameter-only refinement with repeated structural redesign under equal budgets. Expose the measured trade-off frontier to users instead of relying partly on a holistic model judgment. Expand concealed transfer tests and evaluate visual interpretation with domain experts, alongside numerical embedding scores.

## Connections

[PDE meta-solvers](../pde-metasolvers/index.md) also designs numerical algorithms under multiple measured criteria. AutoManifold conditions synthesis and refinement on one of eight user-selected embedding priorities. The PDE system instead preserves a six-objective nondominated archive and applies a preference function when selecting its final solver. This compares when preferences constrain search, not the relative quality of their unrelated numerical outputs.
