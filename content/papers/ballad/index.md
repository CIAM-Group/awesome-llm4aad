---
id: ballad
short_title: BALLAD
title: 'Ballad: Bandit-Based LLM Routing for Automated Heuristic Discovery'
authors:
  - Samidha Verma
  - Ankit Anand
  - Sayan Ranu
year: 2026
date: 2026-11-01
venue: NeurIPS
paper_url: https://arxiv.org/pdf/2611.17241
code_url: https://github.com/idea-iitd/Ballad
institutions:
  - iit-delhi
  - mcgill
primary_dimension: search
dimensions:
  - search
  - feedback
problems:
  - Traveling Salesman Problem
  - Capacitated Vehicle Routing Problem
  - Online Bin Packing
  - Offline Bin Packing
  - Graph Edit Distance
featured: false
summary: BALLAD routes successive heuristic-generation calls among LLMs using upper-tail scores, program-lineage credit and recent search feedback.
---

## Why it matters

A model that produces good average code is not necessarily the best model for discovering one exceptional heuristic. Its usefulness can also change as other models contribute programs to the same archive. BALLAD studies this routing decision inside an existing heuristic-evolution loop, without retraining the models or learning a router from offline preference data.

## Core method

The editable artifacts remain executable heuristics. The host system retains responsibility for parent selection, prompt construction, program execution and the archive. BALLAD replaces the fixed choice of generating LLM. After a warm-up that samples every model, it chooses the model with the largest index and updates the index from the resulting evaluator scores.

The index has three components. First, a bootstrap quantile of sample maxima is mixed with the best score that the model has produced. This targets occasional strong discoveries rather than average candidate quality. Second, a genealogy DAG records which programs appeared as parents in each proposal. A successful child gives discounted credit to the models that produced its ancestors, up to a bounded depth. Credit is triggered only above the median score of the current elite pool. This aims to recognize useful stepping stones even when their authors did not generate the final best program.

The lineage component retains credits from a recent window and normalizes them by model exposure. An exploration bonus prevents early concentration on one model. These are separate mechanisms. The method does not uniformly discard every old observation, since the score buffers and empirical maxima still contribute to the first component. The main index is also not explicitly cost constrained. Monetary savings arise when cheaper models prove useful, rather than from a guarantee about API spending.

Search uses a fixed budget of calls and returns the best heuristic selected on validation data. The main experiments compare four-model routing with each model used alone, over three independent runs. Test tasks include 50-node routing, online and offline packing, and graph edit distance on small Linux program-dependence graphs.

## Contributions

- Treats model choice as part of algorithm search rather than a fixed experimental setting.
- Combines extreme-value selection with ancestry-based credit for interacting program generators.
- Reports separate validation selection, held-out test results and API costs across five tasks.
- Studies component removal, conventional bandit alternatives and a larger model pool.

## Strengths and limitations

The router has a narrow interface and can be integrated without changing task evaluators. Its lineage record makes cross-model contribution more explicit than assigning all reward to the last author. The experiments also show that model ranking depends on the task, so the most expensive model is not a reliable default.

The main evidence covers four models, relatively small routing instances and three search repetitions. Free hosted models are counted as having zero monetary API cost, which is not the same as zero computational cost. Genealogical credit is an operational attribution rule, not an identified causal effect of each ancestor. The appendix explicitly does not provide regret guarantees under the coupled, changing reward distributions. Fixed prompting also leaves model-specific prompting unexplored.

## What to improve

Evaluate routing under a fixed dollar budget as well as a fixed call budget. Test larger instances, changing model pools and independent hosting costs. Compare ancestry credit with interventions that remove or replace parents, and measure the sensitivity to elite thresholds, depth and recency windows.

## Connections

[FunSearch](../funsearch/index.md) supplies the host pattern of an LLM proposer, evaluated program archive and parent-conditioned generation. BALLAD preserves that loop and adds adaptive generator selection with lineage credit, as made explicit in its FunSearch integration algorithm.

[ShinkaEvolve](../shinkaevolve/index.md) also adapts model selection, but bases its bandit updates on the candidate's improvement over its parent and initial program. BALLAD instead adds an upper-tail estimator and delayed credit through the program genealogy. This is a comparison of concrete routing mechanisms, not a claim of implementation inheritance.
