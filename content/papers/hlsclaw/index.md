---
id: hlsclaw
short_title: HLSClaw
title: 'HLSClaw: Bringing Vibe Coding to High-Level Synthesis through Skill-Based Agentic Harness'
authors:
  - Jinming Ge
  - Shang Liu
  - Jiawei Liang
  - Shangkun Li
  - Afzal Ahmad
  - Jiang Xu
  - Linfeng Du
  - Wei Zhang
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.02784
code_url: https://github.com/gjskywalker/HLSClaw
institutions:
  - hkust
  - hkust-guangzhou
primary_dimension: search
dimensions:
  - search
  - feedback
  - design-object
problems:
  - High-level synthesis optimization
featured: false
summary: HLSClaw coordinates source restructuring, differential tests and hardware-directive search, allowing synthesis feedback to revise earlier architectural choices.
---

## Why it matters

An aggressive pipeline directive cannot remove a dependency embedded in the source program. Conversely, a source rewrite can change which directives are useful. HLSClaw treats these choices as a coupled search, with hardware reports informing the next rewrite rather than ending a fixed sequence of transformations.

## Core method

The agent receives an HLS design, an optimization objective and hardware constraints. A profiling skill synthesizes the current candidate and turns reports into bottleneck diagnoses. A retrieval skill consults vendor knowledge organized around bottlenecks, causes, transformations and tool constraints. The agent then chooses a source-level restructuring strategy rather than merely adjusting pragma values.

A rewrite skill supplies a curated library of more than one hundred examples with applicability conditions. Successful new patterns can be recorded with their triggering bottleneck and observed synthesis outcome. Before expensive synthesis, a differential-testing skill runs the original and candidate on identical fixed-seed generated inputs. It uses exact comparisons for integer or fixed-point outputs and a specified tolerance for floating-point results. Failures return concrete inputs and divergent outputs to the agent.

Valid candidates enter directive search. The agent identifies promising directive sites and options, while an algorithmic engine evaluates single-site changes, combines retained options through beam expansion, and samples alternatives using a rank-based temperature schedule. Remaining budget explores unseen compatible combinations.

Ranking is constraint first. A candidate's maximum normalized constraint violation takes priority over its normalized objective value. This prevents a nominal cycle reduction from winning solely by ignoring clock or resource limits. The resulting synthesis evidence returns to the planning stage, where it can trigger a different source architecture, such as replacing a dataflow decomposition with a line-buffer design.

Persistent state separates stable instructions and constraints, temporary reasoning, and concrete artifacts such as source files and tool reports. The final output is synthesizable code plus directives. Tests establish consistency on tested inputs, not formal equivalence for all inputs.

## Contributions

- Makes source restructuring and directive search a feedback-connected optimization loop.
- Packages profiling, retrieval, rewriting, testing and search as executable skills.
- Evaluates twelve kernels on an AMD U250 using Vitis HLS, including timing-aware execution estimates and resource usage.
- Separates skill ablations and illustrates a latency-resource frontier on a selected workload.

## Strengths and limitations

The examples show why lower cycle count can still produce worse execution time when the achieved clock deteriorates. Early differential tests avoid synthesizing some incorrect rewrites. Constraint-first ranking and the feedback ablation make the intended control mechanism understandable.

The evidence is based on synthesis and timing reports for one FPGA target, not a broad hardware deployment study. The main gains come with substantial normalized resource increases. Only a small fixed-seed test set is used in the reported early-validation ablation. Open-model comparisons use different search budgets and include timing-infeasible cases, so they demonstrate feasibility rather than a controlled model ranking. The manuscript's template conference header is not evidence of venue acceptance.

## What to improve

Add formal equivalence where supported and stronger automatically generated tests elsewhere. Evaluate physical implementation and additional FPGA families. Report repeated equal-budget searches and study whether newly stored rewrite patterns transfer to unseen kernels.

## Connections

[InfraRSI](../infrarsi/index.md) also searches implementation code jointly with configuration choices. HLSClaw evaluates source and hardware directives through synthesis and constraint-first beam search, while InfraRSI learns runtime and censored memory models for distributed training. Both illustrate why independently tuning code and settings can miss useful combinations.
