---
id: elite
short_title: ELITE
title: 'Evaluation-Free Recursive Self-Improvement for Coding Agents'
authors:
  - Zhe Ren
  - Guowei Rong
  - Yimeng Chen
  - Li Nanbo
  - Piotr Piękos
  - Mateusz Ostaszewski
  - Dandan Guo
  - Jürgen Schmidhuber
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.21056
institutions:
  - jilin-university
  - kaust
primary_dimension: feedback
dimensions:
  - feedback
  - search
  - design-object
problems:
  - Coding agent self-improvement
  - Agent scaffold design
featured: false
summary: ELITE integrates independently implemented scaffold improvements without using downstream task scores to select descendants, relying instead on deterministic operational checks inside evolution.
---

## Why it matters

Evaluating every modified agent on software tasks can dominate the cost of self-improvement. Repeated selection on the same tasks can also specialize the scaffold to that evaluation set. ELITE asks whether implementation-level evidence can guide useful changes without downstream candidate scores.

## Core method

Each generation starts from one parent coding agent. A proposer inspects its implementation and compact evolution history, then formulates seven focused improvement hypotheses. Separate coding processes implement the hypotheses independently from the same parent. Model weights stay fixed, and the editable target is the agent runtime rather than the benchmark or outer experiment logic.

An exploration gate rejects empty, invalid or out-of-scope patches. It checks compilation, imports, tool loading and dependency rules. An integrator then inspects candidate summaries and selected full patches, identifies compatible mechanisms and reimplements a combined descendant from the parent. It does not simply concatenate patches or choose the child with the highest benchmark score.

A second gate checks structural validity and operational behavior. Smoke tests cover tool-call correspondence, message ordering and bounded execution in predefined scenarios. If integration fails, the parent survives. If it passes, the descendant is retained even without evidence that its task accuracy improved. These gates establish basic operability, not comprehensive semantic correctness.

Ten generations produce a single lineage. Downstream task scores and task-solving trajectories do not guide evolution. This restriction does not prohibit an agent from running ordinary local tests while solving a software task after evolution. Benchmark performance is measured separately, including transfer to other coding datasets.

## Contributions

- Replaces downstream evaluate-and-select with same-parent exploration and mechanism integration.
- Makes the deterministic validity gates and permitted edit scope explicit.
- Tests different model backbones and two initial agent scaffolds.
- Separates final task evaluation from evidence available during evolution.

With the main DeepSeek configuration, mean SWE-bench Pro accuracy improves from 60.0 to 85.6, compared with 86.7 for DGM and 88.3 for HGM. ELITE's reported transfer results are stronger in that comparison, but it does not achieve the highest in-distribution score.

## Strengths and limitations

Eliminating downstream candidate evaluations is a meaningful and auditable protocol distinction. The ablations also show that removing validity gates can seriously damage the result. However, accepted updates can regress task performance because the gates do not measure it. The observed lineage is not monotonically improving.

Reported wall-clock savings combine different candidate budgets, worker counts and concurrency. They should not be interpreted as an equal-compute speedup attributable solely to the selection rule. Most ablations and the Qwen baselines use one evolution run, while the main DeepSeek comparison uses three. Evaluations cover selected benchmark subsets and relatively short lineages. The single-child ablation also changes compute, so it does not isolate diversity at a matched budget.

## What to improve

Compare integration and evaluation-based selection under matched total model and execution budgets. Track operational regressions that escape the gates, extend evolution beyond ten generations and test transfer on fresh repositories. An archive could preserve alternative lineages without introducing downstream task scores into selection.

## Connections

[DGM](../dgm/index.md) retains an archive and uses coding-task performance to guide which agents self-modify next. ELITE removes downstream candidate-task evidence from evolution and integrates same-parent implementation changes into one lineage. It therefore changes the source of selection evidence rather than merely substituting a faster benchmark evaluator.

[HarnessFlow](../harnessflow/index.md) selects executable harness candidates using repeated validation scores. ELITE instead combines implementation mechanisms and admits descendants through operational gates. Both optimize code surrounding a fixed model, but they allocate evidence very differently between development and final evaluation.
