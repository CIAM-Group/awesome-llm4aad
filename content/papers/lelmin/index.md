---
id: lelmin
short_title: LELMIN
title: Large language model-driven adaptive large neighborhood search for designing large-scale heat exchanger networks
authors:
  - Hangrui Yang
  - Xiaodong Hong
  - Jingdai Wang
  - Yongrong Yang
  - Zuwei Liao
year: 2026
date: 2026-11-01
venue: Chemical Engineering Science
paper_url: https://www.sciencedirect.com/science/article/pii/S0009250926023845/pdfft
institutions:
  - zhejiang
primary_dimension: search
dimensions:
  - design-object
  - search
  - feedback
  - scope
problems:
  - Heat Exchanger Network Synthesis
  - Mixed-Integer Nonlinear Programming
  - Water Network Optimization
  - Binary Autocorrelation Optimization
featured: false
summary: Evolves neighborhood-ranking code from structural profiles and search diagnostics inside a fixed adaptive large neighborhood search and continuous nonlinear solver for heat exchanger network design.
---

## Why it matters

Designing a heat exchanger network combines discrete decisions about exchanger matches and stages with continuous decisions about heat duties, temperatures and areas. A promising topology can be expensive to evaluate or fail the continuous solve. LELMIN uses an LLM to improve which structural changes the search tries, while retaining engineering constraints and numerical optimization outside the generated code.

## Core method

The evolved artifact is an executable neighborhood-scoring program. It ranks active matches for removal and inactive matches for addition. It does not replace the continuous solver or generate the whole repair portfolio. The fixed search chooses a destroy size and repair arm adaptively, constructs a discrete candidate, then fixes its discrete variables and calls IPOPT for continuous optimization. Failed, infeasible or timed-out solves are rejected. Caching avoids repeating solves for previously evaluated discrete candidates, and simulated annealing can accept nonimproving feasible moves.

The model first receives a structural problem profile derived from symbolic constraints. Per-variable statistics describe constraint participation and coupling to continuous variables. Connected components summarize the discrete-variable co-occurrence graph. These are structural hints, not independent subproblems, because other shared variables and objective terms can preserve coupling. A fixed HENS-specific feature schema adds stream, utility and thermodynamic information, with runtime values updated during search.

Repair remains a bounded, physically filtered procedure with four move families: one-to-one rerouting, one-to-two or two-to-one split/merge changes, coupled multi-match changes, and stage reassignment. The split/merge labels refer to exchanger matches, not explicit stream splitting. An initial destroyed set guides repair but need not equal the final modified set. The latter can include additions outside the original set and is bounded before continuous evaluation.

A coder produces initial scoring programs. Each is evaluated through the same search scaffold on the training cases with five independent starts per case. Fitness averages relative objective improvement over the starting solution, and the best 20 programs are retained. An analyzer receives code, fitness, the structural profile and summaries of descent speed, cache hits, feasibility and improvement. It converts those signals into revision instructions. The coder uses the profile, summaries and instructions but does not receive raw scalar fitness in this revision step.

The reflection policy switches among diagnosing a program itself, comparing it with a better program and comparing it with a worse one. Normalized fitness makes stronger programs more likely to use self-reflection and weaker programs more likely to receive comparisons. Repeated analysis, code revision, solver execution and selection produce the final scorer. The LLM is used for offline program evolution, not to retrain a neural policy.

## Contributions

- Connects symbolic structural profiles and domain features to an explicit code-generation interface for mixed discrete-continuous search.
- Separates diagnostic interpretation from code revision and makes reflection mode depend on relative performance.
- Evaluates on ten heat exchanger cases, training on seven small or medium cases and holding out three larger cases.
- Reports additional water-network and binary-autocorrelation experiments, with a separately evolved scorer for each problem family rather than zero-shot reuse of the HENS scorer.

## Strengths and limitations

The design gives the LLM a useful but constrained role. Its proposals are evaluated through an engineering solver, and diagnostics distinguish poor improvement from infeasible or repetitive search. The paper includes repeated fixed-budget comparisons, component studies and tests on larger held-out networks.

The reported cumulative computation time is 95.7 hours. Main offline evolution used 100 generations, while ablation and LLM-baseline comparisons used 20. Each evaluated LNS run has a separate 1,000-iteration budget. Historical best-known costs and the controlled two-hour comparisons are separate evidence and should not be combined into one speed or quality claim. The experiment labeled as removing multiagent collaboration substitutes EoH, so it does not isolate only the number of agents.

IPOPT is a local solver. It cannot certify global optimality or prove that a rejected topology is infeasible. Mean fitness can hide instance-level failures and sensitivity to initial solutions. The extra MINLP families demonstrate a reusable workflow, not one unchanged general-purpose program. The manuscript promises a later GitHub release but supplies no repository URL. Important implementation details are delegated to supplementary material.

## What to improve

Release the scorer, repair implementation, seeds and full evolution traces. Compare against cheaper configuration search under matched total development budgets. Isolate the analyzer and reflection policy without replacing the rest of the framework. Report performance distributions across initial solutions and test whether a single scorer transfers across network distributions and MINLP families.

## Connections

[G-LNS](../g-lns/index.md) evolves executable destroy and repair operators and evaluates their compatibility. LELMIN instead evolves match-ranking code within a fixed repair portfolio and continuous solver. Both use program generation to improve large neighborhood search, but expose different amounts of the neighborhood mechanism to redesign. This is a comparison of their design interfaces, not a claim that LELMIN derives from G-LNS.
