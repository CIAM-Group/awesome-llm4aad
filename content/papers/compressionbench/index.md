---
id: compressionbench
short_title: CompressionBench
title: 'CompressionBench: How can your coding agents compress LLMs?'
authors:
  - Xinrui Zhong
  - Zhifeng Li
  - Zhiming Wang
  - Xinze Feng
  - Yongqi Liu
  - Shanglin Yang
  - Yang Zhou
  - Zikun Li
  - Zhuoming Chen
  - Beidi Chen
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.06858
code_url: https://github.com/Infini-AI-Lab/Compression-Bench
institutions:
  - carnegie-mellon
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
  - scope
problems:
  - LLM compression algorithm design
  - Quantized inference implementation
featured: false
summary: CompressionBench evaluates coding agents that jointly construct compressed weights and executable inference code under storage limits, with search-time likelihood feedback and independent final validation.
---

## Why it matters

A small checkpoint is not automatically a useful or efficient compressed model. Quantization, precision allocation, pruning and inference implementation interact. This benchmark studies whether coding agents can coordinate these choices and validate the resulting executable artifact. It is an automated model-compression design task, not merely an evaluation of pretrained language-model quality.

## Core method

Each task fixes a source checkpoint, storage allowance, GPU, inference runtime and development deadline. An agent works in an offline container with read-only source weights, starter code, compression papers and calibration data. Its editable artifact includes both compressed weights and the code implementing their representation. The agent can combine rounding schemes, mixed precision, pruning, low-rank corrections or distillation rather than selecting from a prescribed configuration grid.

Two storage constraints are measured independently. The saved package includes code, tokenizer assets and weights. Resident GPU model storage includes metadata and persistent dequantized copies, preventing an apparently compressed checkpoint from silently keeping full-precision weights in memory. Temporary workspace and caches are excluded, so this limit is not a peak-device-memory guarantee.

During development, complete-model evaluation returns a source-to-compressed perplexity ratio, storage measurements, timing and execution diagnostics. The likelihood test scores continuations sampled from the source model. Local approximation errors can guide cheaper experiments, but their rankings may be overturned when the complete model is evaluated. All construction and testing share the deadline.

At submission, weights and inference code are frozen. A separate environment tests disjoint likelihood contexts, storage accounting, generated-answer accuracy and implementation integrity. The final model must retain at least 80 percent of the source's mean accuracy over three held-out benchmarks. Timing is reported separately and is not part of the likelihood reward. This distinction matters because unpacking or reconstruction can eliminate an apparent memory-related speed benefit.

The main study runs six agents on three source models at two storage limits, with an eight-hour budget per run on one H200 NVL. It analyzes complete development traces, including reverted candidates, precision changes and inference bugs. There are 36 main runs, with four additional repeat trials rather than repeated coverage of every setting.

## Contributions

- Defines compression as joint numerical-method and executable-inference design.
- Separates search-time likelihood optimization from final capability and integrity checks.
- Reports 29 passing submissions, with all seven failures occurring under tighter limits.
- Shows concrete cases where local error metrics disagree with complete-model quality and where improved perplexity does not preserve generated answers.

## Strengths and limitations

The trajectory analysis explains actual design decisions, not only which agent ranks first. Separate package and resident-storage accounting is a useful safeguard, and independent final tests expose failures absent from the optimization reward.

Downstream evaluation uses fifty questions per benchmark, and most agent-task pairs have one run. Source architectures and hardware are limited. Released quantizations use different execution stacks, so timing comparisons involve both representation and implementation. The experiments do not demonstrate a repeated self-improvement cycle in which compressed models autonomously compress successors.

## What to improve

Expand repeated runs and downstream tests. Include latency, energy and peak-memory constraints when these are deployment goals. Test whether discovered compression procedures transfer to unseen architectures and whether compressed agents retain the ability to perform another design cycle.

## Connections

[QuantForge](../quantforge/index.md) discovers quantization algorithms under a fixed MXFP4 format and evaluates their numerical quality with simulated quantization. CompressionBench instead accepts a jointly designed weight package and executable inference implementation, enforcing both saved and resident weight-storage limits. The comparison distinguishes finding a better quantizer within a fixed format from discovering a deployable compression representation and its decoder.
