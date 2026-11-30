---
id: edagoat
short_title: EDAGoat
title: 'EDAGoat: An EDA-Aware Agent for Project-Level GPU Optimization'
authors:
  - Chengxi Li
  - Liang Xiao
  - Yutao Wang
  - Wenhao Lin
  - Xinzhuang Xiong
  - Han Zhao
  - Evangeline Young
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.27196
institutions:
  - cuhk
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
problems:
  - GPU electronic design automation
featured: false
summary: EDAGoat optimizes complete GPU EDA projects using reusable implementation patterns and a controller that requires relevant validation before timing or final submission.
---

## Why it matters

Accelerating one GPU kernel is not sufficient when a solver must also produce a legal placement, connected routing or an equivalent Boolean design. EDAGoat asks how a coding agent can optimize a complete EDA program without quietly removing work or degrading the quality of the resulting design.

## Core method

The editable artifact is a project's host and device source code. A frozen library supplies four optimization patterns, covering bounded-state specialization, dependency-aware incremental reuse, compact competitive selection, and cooperative execution of subproblems. Each pattern has an associated validation template explaining what changes could invalidate the solver's result. The library is distilled by the researchers, rather than learned autonomously during evaluation.

The optimization-enhancement mode lets the coding agent use these patterns and choose its own tests. The mandatory-validation mode adds a deterministic controller. It tracks source and build hashes, checks that tests were run on the current build, and requires validation relevant to the components changed by a patch. Known failures must be resolved before the agent can run performance evaluation or nominate a final candidate.

This controller establishes an ordering constraint, not a proof that every proposed test is adequate. The agent still has to construct legal, distinguishing inputs. The contract forbids changing the source algorithm, required computation or allowed numerical precision merely to improve timing. A final submission closes the search, after which an independent evaluator tests one frozen build on all public and hidden cases and performs a manual contract audit.

Validation is task-specific. Boolean optimization requires functional equivalence and bounded circuit-quality changes. Routing checks connectivity, coverage and routing metrics. Placement checks legality, fixed-cell constraints and wirelength. Timing analysis checks the complete numerical outputs. Runtime measures the complete solve rather than an isolated accelerated phase.

## Contributions

- Connects reusable GPU optimization patterns to EDA-specific validation obligations.
- Separates optional agent testing from a controller-enforced precondition for further evaluation.
- Evaluates five projects from four EDA task families on 55 circuit inputs, with three searches per project and configuration.
- Counts failed final candidates at baseline performance while retaining genuine slowdowns among valid candidates.

## Strengths and limitations

The independent final evaluation and design-quality constraints make the objective harder to exploit than kernel timing alone. The comparison also separates finding a fast implementation from delivering a qualified one. For the evaluated DeepSeek configuration, mandatory validation raises the number of qualified searches from six to thirteen out of fifteen.

The study uses one GPU type and a small number of repeated searches. Mandatory validation is not evaluated with every model, so the result should not be generalized to all agents. The optimization library draws on the public projects under study, and transfer to unseen EDA tools remains unestablished. Incorrectly constructed tests and semantic contract violations still require additional checks or human review.

## What to improve

Evaluate frozen skills on entirely new EDA projects and hardware. Add independently generated tests and stronger static checks for the highest-risk edits. Report the cost of mandatory validation separately from the search effort it saves by catching invalid candidates early.

## Connections

[KernelArmor](../kernelarmor/index.md) asks how to establish memory and thread safety for CUDA programs. EDAGoat instead controls when project-specific tests must be run and checks end-product design quality. The two expose different validation boundaries. Passing EDAGoat's task tests is not a formal memory-safety proof, and memory safety alone would not establish a valid EDA solution.
