---
id: pyrua-real
short_title: PyRUA-REAL
title: 'PyRUA-REAL: Robot Exploration and Adaptive Learning through RSI in the Real World'
authors:
  - Qiang Wang
  - Jianxin Bi
  - Shulong Jiang
  - Ruiyang Si
  - Wenbo Huang
  - Kaiqi Chen
  - Jiaxin Li
  - Liyun Li
  - Xuanyi Li
  - Daquan Zhou
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.06768
code_url: https://github.com/DAGroup-PKU/PyRUA-Lean/tree/REAL
institutions: [pku, engineai, nus]
primary_dimension: feedback
dimensions: [feedback, design-object, scope]
problems: [Robot Skill Program Design, Physical Manipulation]
featured: false
summary: Turns physical robot trials into reusable control code through researcher and engineer agents, a structured experience repository, and separate development and frozen-program evaluations.
---

## Why it matters

Completing one task through repeated online model calls does not necessarily create a reusable robot skill. PyRUA-REAL asks what persists after exploration, whether later tasks can reuse it, and when the resulting code can run without an online language model.

## Core method

The editable artifacts are Python task policies and reusable perception, planning, control, and recovery functions. Model weights stay fixed. A researcher agent chooses an experimental objective, relevant past experience, and stopping criteria. An engineer implements and tests code through robot interfaces, diagnoses failures, and returns an evidence-linked report. Unproductive local revisions can return to the researcher for a change of approach.

The experience repository has three levels. Facts describe the robot and operating conditions. Memory records attempted approaches, outcomes, and failure causes. Implementations contain complete task programs and reusable primitives. The researcher retrieves relevant experience and decides what to preserve. The engineer inspects and adapts the referenced code, which must still be tested in the new environment. This is curated experimental reuse, not a fixed population or scalar-score evolutionary admission rule.

Physical observations and logs guide revisions, including repairs to the measurement process itself. In one case, a segmentation error makes a successful placement appear to fail. Reprocessing the same image after splitting touching rings changes the assessment under an unchanged acceptance threshold. That correction improves verification, not robot motion.

For deployment, successful programs can be frozen while still reacting to live sensor input through ordinary code and local perception models. Seven physical tasks reach this agent-free mode. Ethernet insertion remains unsuccessful in the reported scripted trials and needs online assistance. The study also evaluates 42 RoboDojo tasks, compares feedback interfaces after five revisions on four tasks, and tests reuse of an earlier skill library on eight new tasks.

## Contributions

- Studies how physical experience becomes persistent executable skills rather than only a longer conversation history.
- Separates task-level experimental direction from implementation and local testing.
- Provides diagnostic traces connecting inspected observations, code changes, and subsequent checks.
- Distinguishes development success, frozen-program generalization, and deployment latency.

## Strengths and limitations

Real robot evidence complements simulation. However, the headline 91.1% physical success aggregates development attempts across program revisions. It is not the reliability of one frozen policy. The reported 84.42% RoboDojo result averages capability groups and compares separately collected baseline results, not matched-seed runs.

Human suggestions and review influence some exploration. A reviewer-removal case has sequential phases, so its timing does not isolate the reviewer's causal effect. Feedback ablations use one development session per condition, and numeric state feedback includes privileged object states. Some appendix cost plots retrospectively select versions using test outcomes. Fast deployment excludes the potentially lengthy cost of acquiring the skill.

## What to improve

Repeat independent development runs, report human interventions and physical interaction budgets, and evaluate frozen policies under matched unseen conditions. Distinguish changes to control from changes to its measurement. Study when an uncertain frozen skill should request online help and how that help becomes independently executable code.

## Connections

[Épi](../epi/index.md) separates a model's review of research direction from artifact verification under a fixed evaluation rule. PyRUA-REAL's reviewer case examines a different intervention, approval of each submitted program before physical testing, which delays access to new execution evidence. This comparison distinguishes strategic review from a blocking approval role. It does not establish that review is universally beneficial or harmful across the two domains.
