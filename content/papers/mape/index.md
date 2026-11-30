---
id: mape
short_title: MAPE
title: 'Discovering Effective Agent Memory Designs through Program Evolution'
authors:
  - Xinheng Ding
  - Seyyed Saeid Cheshmi
  - Ziyang Zhang
  - Tairan Chen
  - Wenya Xie
  - Yu Hou
  - Rui Zhang
  - Zirui Liu
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.17068
code_url: https://github.com/ash-ding/MAPE
institutions:
  - university-minnesota
  - stevens-institute-technology
primary_dimension: design-object
dimensions:
  - design-object
  - search
  - feedback
problems:
  - Conversational memory design
  - Retrieval program synthesis
featured: false
summary: MAPE evolves executable memory-building, retrieval and answer-context programs, exposing how accuracy and lifecycle token cost favor different memory designs.
---

## Why it matters

A memory system is not just a store of past messages. It decides what to retain, how to retrieve evidence and how to present it to an answerer. MAPE makes those decisions executable search variables rather than choosing one hand-designed retrieval pipeline.

## Core method

A candidate consists of three programs. The builder processes conversation history into memory, the retriever selects evidence for a query, and the composer constructs the answer context. A fixed answer-generation interface then produces the response. Candidates may use different storage structures and query-dependent reasoning, but must satisfy the same interface.

A coding model proposes programs using an archive containing parent code, design hypotheses, scores, costs and traces. A diagnostic model analyzes errors and suggests mechanisms for subsequent proposals. The archive retains failed and dominated designs as potential sources of later ideas instead of keeping only an elite population. Experiments use 20 proposal steps per search run.

The search objectives consider accuracy alone or accuracy together with lifecycle token cost. The latter amortizes memory construction over questions sharing a history and adds query-time retrieval and composition. It counts model and embedding calls under the stated pricing assumptions, not total research compute, storage or latency.

Several discovered designs retain raw conversational evidence and vary the work performed when a question arrives. An accuracy-oriented design uses more structured processing. A cheaper design combines lightweight retrieval with query-specific reasoning, including explicit handling of dates, counts and conflicting evidence. The paper calls this query-routed composition rather than treating retrieval as the final memory decision.

After search, the authors shortlist candidates using accuracy or Pareto criteria, include a frequently reused parent, apply a practical manual screen and select by evaluation-set accuracy. That final set is therefore used for model selection as well as reporting. It is not an untouched test set.

## Contributions

- Searches the complete executable memory pipeline rather than only a retrieval prompt.
- Makes construction and query-time token costs explicit under a shared-history workload.
- Uses component removal and transplantation to test the roles of raw evidence and query-routed composition.
- Examines transfer across benchmarks and answer-model backbones.

Removing raw conversations reduces reported accuracy by 12.17 points on LoCoMo and 6.5 points on LongMemEval. Transplanting query-routed composition into five fixed retrieval baselines yields improvements in the reported experiments. These tests provide more mechanism evidence than a final leaderboard score alone.

## Strengths and limitations

The interface makes memory design concrete and inspectable. However, final selection on the evaluation set makes the headline results optimistic as estimates of performance after a completely frozen selection procedure. Search uses three LoCoMo runs but only one run per LongMemEval setting, and the retained candidate pool influences the reported comparison.

Lifecycle economics depend on how many questions reuse a history. Token-cost gains do not establish lower latency or storage requirements. Some transfers fail to beat a simple retrieval baseline, and changing the answer model can reverse design rankings. The reported designs should therefore not be treated as universal memory architectures.

## What to improve

Use separate search, selection and final test sets. Report accuracy-cost curves across different query reuse rates, including search and indexing overhead. Repeat evolution and transfer the frozen programs to longer histories, changed question distributions and new answer models.

## Connections

[MORSE](../morse/index.md) also searches executable memory software but operates on a causal video stream. MAPE studies retaining conversational evidence and performing query-specific composition, while MORSE explicitly moves reusable visual computation into the write stage to reduce query latency. Their shared design question is where memory processing should occur when future queries are unknown.
