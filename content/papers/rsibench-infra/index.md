---
id: rsibench-infra
short_title: RSIBench-Infra
title: 'RSIBench-Infra: Can Agents Optimize Training and Inference Infrastructure at Production Scale?'
authors:
  - Hanlin Wu
  - Yifei Wang
  - Zhicheng Cai
  - Wenxuan Tan
  - Jiahao Li
  - Huan-ang Gao
  - Wei-Ying Ma
  - Ya-Qin Zhang
  - Jingjing Liu
  - Hao Zhou
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.24395
institutions:
  - bytedance
  - tsinghua
primary_dimension: scope
dimensions:
  - scope
  - feedback
  - design-object
problems:
  - Production training and inference optimization
featured: false
summary: RSIBench-Infra evaluates stack-wide agent modifications as deployable image layers, using isolated task-quality checks and end-to-end measurements across twenty training and inference workloads.
---

## Why it matters

A faster kernel does not guarantee a faster service, and a source patch may omit changes to installed libraries or compiled artifacts. RSIBench-Infra evaluates the complete deliverable. The agent must package its optimization so that a fresh deployment reproduces it without inheriting the search workspace or modifying the evaluator.

## Core method

Tasks begin with runnable baselines derived from official engine recipes. Each binds the model, hardware, launch interface, workload and quality conditions. Agents can change permitted parts of the software stack, including engines, libraries, kernels and low-level code. The benchmark therefore measures executable infrastructure design, not model-parameter training alone.

The submission is a single OCI filesystem layer containing all required modifications and a launch script. A separate serving or training job applies it to the known baseline image, checking digests and using the same layer on every rank. This captures changes outside one Git repository and prevents accidental reliance on undeclared workspace state.

A separate benchmark job never loads the candidate layer. It sends fixed workloads through the prescribed interface, checks task quality and measures complete performance. Inference checks range from language and vision benchmarks to reference-output and speech-intelligibility tests. Training checks replay frozen inputs and compare losses, gradients and selected forward signals. A trajectory and artifact review additionally looks for protocol violations.

Performance units match each task, such as output tokens per second or complete training workload steps per hour. A quality or deployment failure receives zero credit. Valid slowdowns remain below baseline rather than being discarded. The main improvement rate uses a threshold above ten percent to reduce the influence of small timing changes.

The suite contains sixteen inference and four training tasks spanning GPUs and NPUs, with deployments up to thirty-two accelerators. Analytical performance references provide a bounded normalized score, while a five-task single-GPU subset reduces evaluation cost. These references are modeled performance targets, not experimentally established universal lower bounds.

## Contributions

- Treats a reproducible cross-stack deployment as the optimization artifact.
- Separates agent execution, candidate deployment and trusted quality-performance measurement.
- Covers several model families, modalities, engines and distributed configurations.
- Analyzes changes actually enabled in final artifacts, distinguishing them from abandoned search attempts.

## Strengths and limitations

The packaging protocol addresses a practical failure mode that source-only benchmarks miss. Quality gates and compliance review expose cases where raw throughput gains should not be accepted. Per-task outcomes retain failed deployment and quality checks.

Each eligible agent-task pair has one run, so rankings lack repeated-search confidence intervals. One configuration is evaluated on only half the tasks because of API-policy errors and is not directly comparable to the complete-suite results. Training checks cover specified finite traces, not full convergence guarantees. Quality gates and LLM review do not prove that every possible shortcut is excluded. Optimization-category frequencies overlap and should not be interpreted as causal effects.

## What to improve

Repeat searches and quantify measurement and agent variability separately. Add adversarial protocol tests and broader training-quality validation. Report hardware and deployment costs alongside estimated model-token costs, and test frozen submissions on changed workloads and software versions.

## Connections

[Darwin Gödel Machine](../dgm/index.md) improves the executable code of coding agents. RSIBench-Infra explicitly places infrastructure optimization alongside this agent-code form of self-improvement. Its independently deployed image layer and workload-quality checks make the object of improvement the training or serving system rather than the coding agent itself.

[InfraRSI](../infrarsi/index.md) coordinates search within a defined training contract. RSIBench-Infra complements that methodology with a benchmark contract for reconstructing broad software changes in clean jobs and measuring complete production-oriented workloads.
