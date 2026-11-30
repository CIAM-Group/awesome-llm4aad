---
id: evomaestro
short_title: EvoMaestro
title: 'EvoMaestro: Toward Interpretable and Steerable LLM-Driven Program Evolution'
authors: [Feng Liang, Sizhe Cheng, Yikai Li, Ruijie He, Xiaolin Wen, Yong Wang]
year: 2026
date: 2026-11-01
venue: UIST 2026
paper_url: https://arxiv.org/pdf/2610.03721
code_url: https://github.com/ifsheldon/EvoMaestro
institutions: [ntu, tsinghua]
primary_dimension: feedback
dimensions: [feedback, search]
problems: [Human-Guided Program Evolution, Multiobjective Routing]
featured: false
summary: Extends ShinkaEvolve with visual inspection and expert interventions that select parents, guide mutations, merge programs, and exclude unproductive candidates during a running search.
---

## Why it matters

A large archive of programs can be difficult to understand even when every candidate has a score. Experts need to identify the algorithmic ideas behind successful branches and act on what they learn. EvoMaestro addresses this human oversight problem through an interactive layer on program evolution, rather than proposing a replacement optimizer or a new autonomous search benchmark.

## Core method

The underlying loop keeps a population, selects parents, generates code changes with an LLM, and executes a task-specific evaluator. EvoMaestro adds intervention points without replacing measured program performance with human preference scores. Suggest lets an expert choose a parent and supply natural-language guidance for its next mutation. Merge combines selected programs with optional instructions. Ban removes a program from future parent selection. Auto, Wait, and Manual modes control how quickly the loop advances.

The interface progressively connects population structure, individual programs, and source code. A radial genealogy groups nodes by island and generation. Score filters and noteworthy-node flags direct attention. A selected program exposes its metadata, mutation description, lineage, and code. A separate assistant explains code and differences, with annotations anchored to specific source locations so users can inspect the underlying implementation.

Similarity is computed from embeddings of mutation descriptions and reasoning, with code embeddings available as an alternative. These signals support clustering and comparison, not a formal claim that two algorithms have equivalent behavior. Merge recommendations combine normalized quality and dissimilarity after excluding invalid, banned, and already selected nodes. The expert still decides whether the ideas are complementary.

A new review-prioritization stage flags candidates for inspection. Its default criterion is a sufficiently large score increase over the parent, but users can change it. Crucially, these flags only change interface highlighting. They do not reject programs, change their scores, or control ordinary parent selection. This differs from novelty filtering inside the evolution engine itself.

The design is informed by interviews with eight domain experts. A subsequent within-subjects study compares the interface with ShinkaEvolve's web UI using 12 participants, two optimization tasks, and counterbalanced task and interface order. A separate seven-day demonstration follows a co-author using the system to evolve optical-circuit-switch routing programs, combining inspection, guidance, merging, and periods of unattended search.

## Contributions

- A human-in-the-loop extension connecting inspection directly to future program generation.
- Coordinated views for population structure, algorithmic intent, code differences, and execution outcomes.
- A distinction between prioritizing human review and changing the search engine's selection rules.
- User-study evidence about perceived understanding, usability, intervention support, and cognitive workload.

## Strengths and limitations

The interface makes generated explanations inspectable against code and execution evidence. The controlled study reports better understanding and usability ratings and lower workload. These outcomes concern the experience of supervising search, not a demonstrated improvement in final algorithm quality under a matched search budget.

The longer demonstration involves a co-author who helped inform the design, so it is illustrative rather than independent validation. Tested populations contain roughly 50 to 200 nodes, which does not establish usability at thousands of candidates. Generated descriptions and explanations may be wrong, and embedding dissimilarity does not guarantee useful algorithmic complementarity.

## What to improve

Run independent expert studies that compare final algorithm quality, human time, and compute cost. Test hierarchical views for much larger populations. Expose stronger provenance for explanations and evaluate when intervention helps versus prematurely suppressing productive branches.

## Connections

[ShinkaEvolve](../shinkaevolve/index.md) is the underlying program-evolution system. EvoMaestro adds an interactive interpretation and steering layer over its archive and generation loop. The important distinction is that expert Suggest, Merge, and Ban actions can alter future search, whereas noteworthy-node highlighting only prioritizes inspection.
