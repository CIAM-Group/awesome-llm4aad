---
id: ascendgym
short_title: AscendGYM
title: 'AscendGYM: A Cost-Aware Kernel Optimization Benchmark for Real-World Workloads on Ascend NPUs'
authors:
  - SLAI AI Training Platform Team
  - Bingwei Zhang
  - Jing Li
  - Amir Abdullin
  - Sihang Chen
  - Xin Chen
  - Liangjun Feng
  - Yingmeng Gao
  - Tao Guo
  - Junjie Huang
  - Dongfang Li
  - Zhanglian Lin
  - Jiajun Liu
  - Zekun Liu
  - Zhengxuan Lu
  - Xiaodong Luo
  - Jian Meng
  - Ivan Nosov
  - Linyuan Qiu
  - Weijian Sun
  - Wanrui Yan
  - Zhicheng Zhou
  - Baotian Hu
  - Min Zhang
  - Haizhou Li
  - Zhiquan Luo
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.17621
code_url: https://github.com/SLAI-AITP/AscendGYM
institutions:
  - slai
primary_dimension: feedback
dimensions:
  - feedback
  - scope
problems:
  - Ascend NPU kernel optimization evaluation
featured: false
summary: AscendGYM evaluates improvements to runnable NPU kernels with workload-derived inputs and records correctness, speed, token expenditure and when useful gains appear.
---

## Why it matters

Two agents can reach a similar final speedup with very different search costs. An implementation can also compile successfully without improving an already optimized baseline. AscendGYM evaluates these distinctions using existing Ascend kernels, concrete workload shapes and an explicit record of the cost of failed as well as successful attempts.

## Core method

Each task provides runnable kernel source and input configurations extracted from training or inference workloads. The suite covers increasingly complex memory operations, multistep computations and fused attention. The full collection has 48 tasks, while the reported comparative experiments use the seventeen tasks in its first batch.

AscendForge supplies the execution environment. It coordinates host registration, device compilation, package installation and Python bindings, then runs correctness checks and hardware profiling. An external controller snapshots submitted source and retains passing versions. Compilation errors, numerical failures and performance regressions are returned separately so the agent can choose an appropriate repair.

There are two evaluation modes. A model-harness evaluation uses an existing coding agent as a complete system. A model evaluation fixes the default AuraKernel harness, including its strategy search and experience stores. The protocol preserves manifests, reference outputs and tests while allowing edits only to designated kernel files. At the end, the controller revalidates the selected saved implementation outside the search-feedback loop.

The Speedup-Token Score combines final logarithmic speed gain with a penalty for gains discovered late in a token budget. Tokens spent on failed or unhelpful attempts count toward the time of discovery. If no improvement is found, the original implementation remains the valid fallback. Cost-to-Gain reports the tokens needed to reach a specified relative improvement and records an unattained target separately rather than silently dropping it.

The study also reports speed-threshold coverage, candidate and task pass rates, elapsed time and interaction counts. Its native-agent runs impose a candidate-evaluation limit, not a hard token or wall-clock cap. The token-budget analyses therefore describe observed trajectories under specified accounting, rather than separate searches stopped at each plotted budget.

## Contributions

- Defines optimization tasks around existing NPU implementations and deployment-derived input configurations.
- Integrates the complete build and execution path into a reusable feedback service.
- Makes the timing of performance gains part of a cost-aware score.
- Separates final speed, coverage, candidate reliability and search expenditure.

## Strengths and limitations

Retaining baseline performance makes no-improvement cases visible, while pass-rate statistics distinguish a failed search from a correct but unhelpful one. The final extra measurements are not presented as independent optimization runs.

Only the easiest batch is evaluated in the report. Operator speedups do not by themselves establish complete application acceleration. Tokens are a proxy for expenditure, not equal monetary or hardware cost across models. Warm-start comparisons use different experience sources and some different timing settings. In three tasks, warm experience comes from a prior run of the same kernel, so this is not uniformly cross-task transfer.

## What to improve

Evaluate the remaining task batches and repeat independent searches. Report full amortized experience-preparation and device costs. Standardize warm and cold measurement protocols, and add end-to-end workload checks for the most impactful kernel changes.

## Connections

[CompoundingKernel](../compounding-kernel/index.md) finds that a controller's advantage under equal elapsed time can disappear when candidate count is held fixed. AscendGYM makes the same evaluation concern explicit through gain trajectories, token costs and target-attainment coverage. The relevant connection is how search effort is measured, not a claim that the benchmark evaluates that specific controller.
