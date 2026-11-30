---
id: correct-first
short_title: Correct First
title: 'Correct First, Fast Second: What a Local 7B Code Model Can and Cannot Do for GPU Kernel Optimization'
authors:
  - Jui-Chien Tsou
  - Po-Yi Wu
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.12079
code_url: https://github.com/pango0/KernelBench-Agentic
institutions:
  - national-taiwan
primary_dimension: feedback
dimensions:
  - feedback
  - search
problems:
  - GPU kernel optimization
featured: false
summary: A controlled local-model study compares direct, guided, iterative and multi-role kernel generation, showing that additional agent machinery does not consistently improve usable speedups.
---

## Why it matters

A complex agent loop can look more capable than a single prompt while producing fewer correct or faster programs. This study examines that possibility with a fixed local seven-billion-parameter code model. It also asks whether the model should replace highly optimized library kernels at all.

## Core method

All main experiments use Qwen2.5-Coder-7B-Instruct without training. The task set contains 30 KernelBench problems, taking the first ten from each difficulty level. Generated implementations run on a V100 in float32 and are compared with eager PyTorch references.

The simplest regime produces one greedy candidate. Guided generation adds profiler information and advice to preserve compute-intensive vendor operations while optimizing surrounding memory work. An iterative regime receives compilation failures, correctness results and timings for up to three turns.

The multi-role system separates task analysis, example retrieval, candidate generation and feedback triage. Retrieval uses BM25 over local optimization material. The actual evaluator is executable infrastructure, not an LLM judge. Up to four candidates are generated per turn and ranked first by correctness, then successful compilation and speed. A retained incumbent prevents later failed revisions from replacing a better earlier candidate. Candidate execution is isolated in a child process with a timeout.

The design changed after a pilot that aggressively replaced library computation with custom kernels. That version achieved very low correctness. The revised strategy permits existing matrix multiplication and convolution implementations, concentrating edits on compatible surrounding operations. Consequently, a successful artifact need not be a wholly new low-level kernel. Some reported examples compose existing PyTorch operations.

## Contributions

- Separates correctness and speed instead of treating executable code as an optimization success.
- Compares lightweight guidance with iterative and multi-role scaffolds under one local model.
- Reports negative ablations, including an improvement when feedback triage is removed.
- Documents the importance of preserving strong numerical-library primitives when model capacity is limited.

Guided generation reaches 43% correctness and 27% of tasks faster than the reference. The multi-role system reaches 30% correctness and 10% faster tasks. These are not equal-compute comparisons: the agent can make up to twelve candidate-generation calls, while guided generation makes one. The geometric mean speedup over correct candidates is still close to, and below, one.

## Strengths and limitations

The paper is useful precisely because its larger scaffold does not win. It connects failures to concrete choices such as forced custom tiling, overly broad repair instructions and feedback interpretation.

The evidence covers one model, one GPU generation and 30 selected tasks. Guided best-of-many sampling is not tested, so the experiment does not isolate architecture from sampling budget. A default validator and eager PyTorch baseline limit claims about robustness and production performance. The results do not show that all small models or all multi-agent systems have the same limitations.

## What to improve

Match candidate counts, total tokens and execution budgets across regimes. Repeat seeds and compare with compiled PyTorch and current hardware. Apply independent correctness and implementation-contract checks before interpreting a speedup as a valid kernel replacement.

## Connections

[KernelAudit](../kernelaudit/index.md) makes implementation contracts explicit. Correct First deliberately permits optimized library calls, so a strict self-implementation audit would ask a different question from this study. Reading the two together clarifies why correctness, legal delegation and speed must be specified before comparing generation strategies.
