---
id: erdr
short_title: ERDR
title: Accelerating Dynamic Route Re-solving via Robust Solver Evolution in Automatic Heuristic Design
authors:
  - Yizhuo Ma
  - Haoran Sun
  - Shuang Liang
  - Muquan Li
  - Qizhi Chen
  - Renzhong Wang
  - Nan Chen
  - Lunxu Liu
  - Ke Qin
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.32576
code_url: https://github.com/myz12138/ERDR
institutions:
  - uestc
  - sichuan-university
primary_dimension: feedback
dimensions:
  - feedback
  - scope
problems:
  - Dynamic Traveling Salesman Problem
featured: false
summary: ERDR adds validation-guided survivor selection and runtime-risk objectives to heuristic evolution for faster route reoptimization after request changes.
---

## Why it matters

A routing heuristic that performs well on static instances can be expensive to reuse after requests move, arrive or disappear. ERDR investigates whether the evolution process should reward runtime stability, rather than selecting mainly on average route quality. Its target is the reusable heuristic, not a language model that replans every route online.

## Core method

The host AHD system still generates and modifies heuristic programs. In guided local search, the editable function updates edge distances before fixed perturbation and local-improvement operations. In iterated local search, it produces a perturbed tour. ERDR changes evaluation and survivor selection while retaining the host's proposal operators and generation budget.

Source instances are partitioned into disjoint training and validation groups. Routine evaluations use training groups. At each population update, candidates entering survivor selection are evaluated on validation groups, whose scores determine the next population. Thus these validation instances actively influence evolution. They are not an untouched final test set.

Each candidate receives the host's original objective vector plus two runtime measures. One is the standard deviation of mean runtime across groups. The other is the mean runtime of the slower half of groups. Pareto comparison retains quality as an objective while penalizing uneven or costly search. The implementation uses dominance-dissimilarity ranking following MEoH, with additional deterministic tie breakers. The final heuristic is selected from the validation-ranked population.

Dynamic tests fix the already executed route prefix and modify only unvisited requests. Every method receives the same changed instance and adapted warm-start route. A dummy-node construction converts the remaining path into a constrained closed tour, preserving the required endpoints. Runtime includes heuristic calls and search operations but excludes initial-route construction.

Experiments wrap EoH, ReEvo, Hercules and MEoH in both search scaffolds. They study 200- and 500-node instances, three change types and three progress levels. The paper also tests stronger perturbations, selection ablations, time to common quality targets and transfer to six TSPLIB instances.

## Contributions

- Makes re-solving efficiency under dynamic changes an explicit target of offline heuristic evolution.
- Combines repeatedly used validation groups with group-level runtime variability and tail costs.
- Separates final runtime comparisons from additional common-quality trajectory analysis.
- Examines when stronger changes erase or reverse the observed speed advantage.

## Strengths and limitations

Matched route states, warm starts and generation settings help isolate the selection change. The method reports average speedups across its main settings, but some resulting tours are slightly longer. Common-quality analyses provide useful complementary evidence rather than relying only on early stopping.

The main dynamic instances are derived from the same static source pool used for evolution and reselection. Independent generalization evidence is therefore narrower than the main tables suggest, although the TSPLIB transfer experiment helps. Reported paired averages exclude cases where either method fails. Group-tail runtime is not a per-instance worst-case guarantee, and hardware-dependent timing may affect selection. Strong changes can reverse benefits.

## What to improve

Use independent source instances and longer event streams for final dynamic tests. Report failure-aware aggregates, compare runtime objectives across hardware and characterize the quality-speed frontier rather than choosing one survivor. Test whether repeated validation reuse eventually causes its own specialization.

## Connections

[MEoH](../meoh/index.md) provides the dominance-dissimilarity mechanism that ERDR uses to rank multi-objective candidates. ERDR specializes that selection logic with runtime-risk criteria and repeated validation for dynamic reuse.

[EvoScore](../evoscore/index.md) applies validation only after program search to choose between evolved and classical rules. ERDR instead feeds validation into every survivor update, making the difference between model selection and search feedback explicit.
