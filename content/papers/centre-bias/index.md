---
id: centre-bias
short_title: Centre Bias
title: 'The LLM Proposes, the Benchmark Disposes: Centre Bias in LLM-Driven Automated Algorithm Design'
authors:
  - Yuefeng Xu
  - Rui Zhong
  - Jun Yu
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.35819
institutions:
  - niigata-university
  - hokkaido-university
primary_dimension: feedback
dimensions:
  - feedback
  - scope
problems:
  - Continuous black-box optimization
  - Translation robustness of generated optimizers
featured: false
summary: A source-code audit and controlled LLaMEA experiment examine how centered training optima reward location-dependent shortcuts in generated optimization algorithms.
---

## Why it matters

An optimizer can appear strong because its benchmark repeatedly places good solutions at a predictable location. LLM-based algorithm search may preserve this shortcut even when the generated code looks like a plausible optimizer. This study asks how often such behavior occurs, how training distributions select it, and which program statements cause it.

## Core method

The study first collects 330 distinct executable optimizers from six public sources. A shift-ratio test compares errors on original functions and translated versions. It uses a fixed evaluation wrapper that counts objective calls and records the best feasible point actually evaluated, preventing algorithms from reporting unsupported results. A separate BIAS test runs optimizers on random objectives. The two tests answer different questions: nonuniform sampling is not necessarily a performance advantage from knowing the optimum's location.

The controlled experiment retains LLaMEA's program-generation and evolutionary selection loop while changing only the training functions. Qwen2.5-Coder-14B generates Python optimizer classes under a fixed interface and a budget of 200 candidates per run. One group trains on functions with optima near the origin. The other redraws a random translation for every candidate evaluation. Both groups have 20 independent runs and use the same prompts, evaluation budget and convergence-based fitness.

The authors screen all 497 best-so-far programs, not only final winners. This separates the appearance of biased proposals from their retention by selection. Final programs and targeted code ablations are evaluated on shared, independently generated test instances with seeds disjoint from training. These are new instances of the same function families, not an unseen-family test.

Finally, single-location edits examine concrete mechanisms. Examples include zero-initialized population rows left unfilled, a reset that copies a zero global-best vector, unscrambled Sobol points, and a velocity clamp that moves a boundary particle exactly to the center. Removing a flagged statement is followed by performance testing, because a central starting point can also be a useful legitimate choice.

## Contributions

- Distinguishes center-dependent performance from broader structural sampling bias.
- Finds center-bias flags in only a small fraction of the collected algorithms under the stated test, while demonstrating how centered training can retain such shortcuts.
- Connects evaluation failures to executable statements through controlled edits rather than inferring causes from scores alone.
- Recommends randomized training translations and independent shifted evaluations as practical safeguards.

## Strengths and limitations

The strongest evidence comes from controlled training and code-level ablations. Importantly, the paper reports corrected analyses and does not claim that LLM-generated optimizers are inherently free of bias.

The final biased-program count is not significant after the stated multiple-testing correction. Sample size was increased after an interim analysis, so that comparison is exploratory. The experiment uses one proposer model, and the comparison with a similarly sized human-designed library remains unfinished. Hard-coded bounds prevent some origin-versus-center diagnoses. Absence of a shift-ratio flag is not proof of general invariance.

## What to improve

Repeat the controlled experiment with additional model families and preregistered sample sizes. Score one common candidate pool under both training distributions to better separate proposal bias from selection. Add unseen function families, rotations and scale changes to the validation suite.

## Connections

[LLaMEA-BO](../llamea-bo/index.md) supplies 20 released optimizer programs to this audit. The new study isolates two generated programs whose origin initialization or unscrambled Sobol samples create extreme translation sensitivity, then changes those code locations to test the mechanism. This is a direct audit of generated artifacts, not merely a baseline comparison.
