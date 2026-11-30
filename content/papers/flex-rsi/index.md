---
id: flex-rsi
short_title: Flex-RSI
title: 'Flex-RSI: Benchmarking Recursive Self-Improvement of Frontier Agents'
authors:
  - Jingdong Zhang
  - Jionghao Wang
  - Zhengming Yu
  - Yancheng Cai
  - Wei Chow
  - Chris Choy
  - Zhiyang Dou
  - Hang Hua
  - Jiachen Li
  - Zhixuan Liu
  - Chen Wang
  - Songlin Wei
  - Siyuan Yang
  - Yu Yuan
  - Xiaohang Zhan
  - Yucheng Zhang
  - Shuhong Zheng
  - Xin Li
  - Lingjie Liu
  - Wojciech Matusik
  - Zhengzhong Tu
  - Wenping Wang
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.08946
institutions:
  - texas-am
  - university-cambridge
  - nus
  - nvidia
  - mit
  - mit-ibm-watson-ai-lab
  - ut-austin
  - carnegie-mellon
  - university-pennsylvania
  - southern-california
  - purdue
  - adobe-research
  - university-toronto
primary_dimension: scope
dimensions:
  - scope
  - design-object
  - feedback
problems:
  - Agent harness design
  - Vision and robotics
featured: false
summary: A benchmark alternates task-solution development with edits to an agent's executable harness, testing whether harness adaptation adds value under bounded development resources.
---

## Why it matters

Improving an agent's answer and improving the machinery that produces its answers are different operations. Flex-RSI makes both editable and evaluates whether modifying the harness contributes beyond ordinary iterative task solving. The underlying foundation-model weights remain fixed.

## Core method

Every run starts from a common general-purpose harness with an executor and an improver. The executor develops a task artifact, conducts experiments and requests validation. The improver then reads the round's record and edits executable harness code, prompts, tools and settings. It can also revise its own implementation. This is more than accumulating advice in a prompt.

Task artifacts are retained when validation improves by a configurable margin. The default accounts for measured score variability where available. Failed candidates are reverted. The improver may change the margin, so this threshold is not an immutable external safety guarantee. The host still protects the evaluator, split definitions and resource accounting.

An executor may retain permitted solution notes and scratch files, while edits outside its allowed scope are reset. Harness modifications face size and recovery controls, including restoration after repeated crashes. Hidden test data remain inaccessible during development. Validation summaries guide successive rounds, and retained artifacts are evaluated after the run.

The benchmark spans 24 tasks in six areas, including perception, reasoning, robot action, reconstruction, creation and infrastructure. Some tasks require building reusable software, while others produce a single output. Helper-model training can occur within a task even though the agent's foundation model is fixed. Task budgets and available model coverage vary, so the published matrix is not a complete balanced comparison.

## Contributions

- Makes the executor, its controller and the improvement procedure explicit editable artifacts.
- Extends harness self-improvement evaluation beyond software repair and machine-learning research tasks.
- Compares development and hidden-test performance across frontier closed and open models.
- Uses paired runs with the improver disabled to investigate the contribution of harness changes.

Validation improves in 150 of 177 reported runs. This alone does not establish a causal harness benefit. In the more informative seven paired comparisons, enabling the improver improves test performance in six cases. Transfer of an improved harness helps in two of four reported cases rather than consistently transferring.

## Strengths and limitations

The separation between solution edits and harness edits addresses an important attribution problem. The frozen host also clarifies what the agent cannot change. However, many model-task cells contain one run, model coverage differs across tasks, and budget exceptions complicate aggregate rankings. The main comparison excludes the sparsely covered infrastructure area.

Repeated validation creates an adaptive selection process even when labels are hidden. Acceptance guards practical regressions but does not guarantee safe or monotonic improvement on new tasks. A better final artifact can reflect additional experimentation rather than a generally stronger harness, which is why paired and transfer experiments matter.

## What to improve

Repeat paired runs at matched compute, publish both accepted and rejected harness edits, and test transferred harnesses without renewed search. Keep a separate final test set for selecting among retained checkpoints. Compare immutable and editable acceptance thresholds to expose their effect on overfitting.

## Connections

[RSI-PDEbench](../rsi-pdebench/index.md) evolves solver code, policy and memory under a fixed executable supervisor. Flex-RSI additionally lets the improvement process edit executable executor and improver code. The two protocols therefore differ in what the term self-improvement allows the system to change.
