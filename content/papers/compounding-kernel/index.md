---
id: compounding-kernel
short_title: CompoundingKernel
title: 'CompoundingKernel: Self-Improving from Zero to First'
authors:
  - Qian Qu
  - Hongyang Wang
  - Wenbo Chen
  - Yichuan Li
  - Jingguo Liu
  - Xian Li
  - Xuan Wang
  - Ruochen Wen
  - Leo Fan
  - Yiming Yan
  - Yutong Chen
  - Zheshen Wang
  - Benoit Dumoulin
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.19230
institutions:
  - amazon
primary_dimension: search
dimensions:
  - search
  - feedback
  - design-object
problems:
  - GPU kernel optimization
  - Blackwell inference kernels
featured: false
summary: CompoundingKernel searches GPU programs through a persistent archive of correct kernels, an LLM parent-selection controller and parallel implementation agents governed by external checks.
---

## Why it matters

Long kernel searches generate more experiments than one model context can retain. Parallel agents can also spend most of their time waiting for compilation or timing resources. CompoundingKernel studies both problems together: how to preserve useful program lineages, and how to deliver enough trustworthy measurements for a large search to make progress.

## Core method

Each problem starts from its PyTorch definition, shapes and data types, without a reference kernel. A per-problem archive stores every candidate that passes the local correctness gate, including its parent, timings and associated evidence. Failed attempts are logged but do not become archive nodes. Agents query a read-only database reconstructed from an append-only ledger, while evaluator code controls writes. The language model remains fixed.

An LLM controller reads the archive and chooses either an existing kernel or a fresh design, then assigns each available child agent one direction. A child edits, compiles and measures the candidate and stops at its first correct result in the final configuration. Correct but slower kernels remain eligible as parents. This allows a promising new implementation structure to survive an initial performance regression and later contribute to a faster descendant or hybrid.

Local reward is geometric-mean speedup over published baseline times. Official submission scores are not provided to the searching agents. The distinction is important because local GPU clocks differ from the evaluation site's. Separate checks test correctness, additional inputs, memory behavior, prohibited shortcuts and submission readiness. More expensive robustness checks concentrate on new bests and submitted kernels rather than every archive entry.

Outside the immediate search, helper agents diagnose harness failures and humans approve changes at warm restarts. Archives survive these restarts. Humans also allocate some compute and choose public submissions using leaderboard information. Thus the system is not an experiment with no human intervention anywhere. The report distinguishes autonomous kernel proposals from human control of infrastructure and publication.

## Contributions

- Applies explicit archive-based open-ended search to 235 SOL-ExecBench problems on NVIDIA B200.
- Traces cases where a slower structural rewrite becomes a useful stepping stone, rather than assuming greedy retention is sufficient.
- Separates site timing, local timing and comparisons against different baselines.
- Shows that an LLM controller's advantage over a coded tree at equal wall time is associated with more correct attempts, not clearly superior choices at equal attempt count.

## Strengths and limitations

The paper reports null results for mandatory reference guidance and explains several discovered reward hacks. Its infrastructure analysis shows why adding agents is not equivalent to increasing completed experiments. The explicit external archive also makes restarts and lineage inspection practical.

Evidence comes from one main cold-started run on one hardware and benchmark setting. Correctness is tested, not universally proved. The harness changed during the run, and several design comparisons used earlier versions with one run per condition. Before-and-after throughput gains combine multiple interventions. Human allocation based on public standings is outside the search loop but still affects the overall campaign. The paper announces a planned code release, which is not the same as a verified available implementation.

## What to improve

Release the complete runnable harness and versioned evaluation gates. Repeat cold starts under fixed budgets and vary agent count independently of GPU capacity. Measure archive policies at equal valid-evaluation counts, and strengthen checks for new architectures and unseen shapes.

## Connections

The authors explicitly adapt the archive idea from the [Darwin Godel Machine](../dgm/index.md). DGM keeps alternative self-modifying agents as potential stepping stones. CompoundingKernel applies that retention principle to separate per-problem archives of executable kernels and lets an LLM controller choose parents and directions. This is a documented search adaptation, not a claim that it reuses DGM's implementation.
