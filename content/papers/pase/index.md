---
id: pase
short_title: PASE
title: 'Program-Aided Patchable Skill Evolution'
authors:
  - Jiahao Wang
  - Yuqi Xiong
  - Qing Yang
  - Zhipeng Xu
  - Zhenghao Liu
  - Zulong Chen
  - Yubin Bao
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.14019
code_url: https://github.com/NEUIR/PASE
institutions:
  - northeastern-cn
  - alibaba
primary_dimension: design-object
dimensions:
  - design-object
  - search
  - feedback
problems:
  - Spreadsheet manipulation
  - Executable agent skill design
featured: false
summary: PASE evolves paired skill documentation and executable programs through localized patches, keeping an update only when a fixed validation set improves.
---

## Why it matters

Textual skills explain a procedure but still require the agent to reconstruct its implementation. Repeated parsing and spreadsheet operations can instead be encoded as callable programs. PASE studies how textual instructions and executable components should evolve together from task experience.

## Core method

A skill pairs a document with an optional program. The document explains applicability, interfaces and usage, while the program implements reusable operations. A ReAct-style executor receives the skill collection and may call these programs during task solving. It can also bypass a program and write its own code, so merely making a skill available does not guarantee its use.

After execution, the proposer receives a sample of successful and unsuccessful trajectories. Inspection tools expose full or selected trajectory steps, current skills and historical patches. The proposer can create a skill, edit its document, repair its program or delete it. Line-level patches preserve unaffected components instead of regenerating an entire library.

A proposed collection is evaluated on a fixed validation set. Strictly better performance retains the update, while a non-improving update is rolled back. The process runs for ten evolution steps. The resulting skill collection is frozen for deployment. Foundation-model parameters are not updated.

The primary development split uses 80 training tasks and 40 validation tasks from a 400-task verified spreadsheet subset, leaving 280 tasks for in-domain testing. Additional evaluation uses domain spreadsheets and table-question-answering tasks converted into workbooks. The broader reported SpreadsheetBench score should not be confused with a wholly untouched split of the verified development pool.

## Contributions

- Treats documents and executable skill programs as separately editable but coordinated artifacts.
- Introduces localized repair using successful and failed execution traces plus historical changes.
- Compares program-aided evolution with human-written skills, generated skills and text-only evolution.
- Evaluates three model backbones and transfer to tasks with different spreadsheet and table structures.

Across the reported evolution process, 62.2 percent of updates modify code. This supports the claim that the method is not only prompt rewriting. Results favor PASE in aggregate, but individual out-of-domain columns still contain stronger alternatives. The evidence does not establish improvement on every task distribution.

## Strengths and limitations

Explicit programs make repeated operations reusable and inspectable. The acceptance gate also prevents retaining obvious validation regressions. However, all available skills are supplied to the executor, without a retrieval mechanism for a large library. The current setup therefore leaves scaling to hundreds of skills unresolved.

Reported means use three independent runs, but uncertainty is not fully characterized. Reusing the same small validation set permits adaptive overfitting. A strict improvement gate can reject neutral changes that enable later progress. Shorter skill documents do not by themselves establish lower total execution cost because program calls, generated code and failures also consume resources.

## What to improve

Measure actual skill invocation and separate benefits of program reuse from better documentation. Evaluate retrieval over larger libraries, fresh validation draws and equal-budget repair baselines. Add tests that detect interface regressions independently of aggregate task accuracy.

## Connections

[HarnessFlow](../harnessflow/index.md) allows edits to the complete runtime harness. PASE restricts the main evolutionary object to reusable documents and programs consumed by a fixed agent. This shared code-reuse question distinguishes improving callable capabilities from changing the control loop that selects and executes them.
