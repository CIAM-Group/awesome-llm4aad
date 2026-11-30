---
id: wisi
short_title: WiSI
title: 'WiSI: Wireless-in-the-Loop Self-Improvement'
authors:
  - Zongxi Liu
  - Hongyang Du
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.04437
code_url: https://github.com/NICE-HKU/WiSI
institutions:
  - hku
primary_dimension: feedback
dimensions: [feedback, design-object, scope]
problems: [Embodied Agent Program Design, Communication-Aware Visual Inspection]
featured: false
summary: Evolves executable embodied-agent policies using wireless execution logs and network-aware selection, separating the effects of feedback on proposed code from its effects on retained code.
---

## Why it matters

An agent optimized with perfect connectivity can learn to upload large images repeatedly, then fail when deployed on a congested link. WiSI studies how this mismatch affects both the program changes an LLM proposes and the changes that survive evaluation. Its contribution is not another numerical wireless controller, but an experiment on the role of the execution environment in program evolution.

## Core method

The editable artifact is a Python agent with a fixed `solve(env, task)` interface. It can change navigation, local versus remote perception, image payloads, transmission timing, retries, and fallback decisions. The environment interface, channel simulation, perception models, and scoring remain outside the editable program. The LLM modifies code between generations rather than choosing every physical action during evaluation.

The proposer receives the parent program, interface documentation, aggregate outcomes, and sampled successful and failed execution traces. Feedback includes durations, transmitted volume, and communication failures. It does not directly disclose the radio map or network identity. Each generation produces two candidate programs. Static checks and an execution smoke test reject invalid proposals, with one repair opportunity. Valid children and the incumbent run on the same fresh batch of 40 tasks. The highest task-success score determines the next parent, with ties retaining the incumbent.

Wireless execution is coupled to behavior. Movement changes the link conditions encountered, while upload size and timing determine whether transmission finishes before a timeout. A shared virtual clock accounts for motion, computation, transmission, and waiting. Different programs share the underlying stochastic processes for comparison, but their actions determine where and when those processes are sampled.

The main runs evolve four generations in ProcTHOR inspection and visual-question-answering tasks. A factorial experiment independently varies the network used to collect proposal feedback and the network used to select candidates. This is important because realistic selection cannot rescue useful structures that the proposer never generates. Further comparisons use fixed hand-designed policies and parameter search within a predefined strategy template.

## Contributions

- An explicit separation between failure exposure during proposal generation and selection pressure during candidate retention.
- Evidence that wireless feedback encourages compact uploads and communication-efficient decision structures, beyond tuning the evaluated fixed template.
- Cross-load tests showing how moderate or mixed improvement environments affect deployment robustness.
- Follow-up checks using measured LTE traces, real-VLM perception measurements, a second proposer, and unseen houses.

## Strengths and limitations

The factorial design provides more useful evidence than comparing only final scores. Under the studied congested setting, realistic improvement reaches 77.2% success versus 40.0% for ideal-link improvement. With selection already wireless-aware, changing the proposal feedback still gives a reported 23.1 percentage-point gain.

These are simulated embodied tasks, not physical robot deployments. Most search evaluations use analytic perception models, with separate VLM measurements and recalibration. The parameter-search comparison covers one supplied template, not every possible handcrafted controller. Some smaller cross-load effects become less certain when uncertainty includes both search lineages and houses. The channel model also assumes the agent remains stationary during upload.

## What to improve

Test on physical platforms with motion during transmission and real edge-service delays. Explore whether the improvement environment itself can be selected adaptively. Account for the additional feedback executions needed when proposal and selection environments differ, and test more heterogeneous deployment conditions.

## Connections

[ComRSI](../comrsi/index.md) and WiSI expose two different editable layers for reducing communication cost while retaining task quality. ComRSI evolves learned transmitter and receiver programs, representations, and training rules. WiSI keeps the perception services fixed and evolves when, what, and how the agent uploads. This is a comparison of design boundaries, not a claim of method inheritance.
