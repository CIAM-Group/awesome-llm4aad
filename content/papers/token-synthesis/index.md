---
id: token-synthesis
short_title: Token Synthesis
title: Symbolic Synthesis with Token-Level LLM Guidance
authors:
  - Derek Egolf
  - Stavros Tripakis
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.11057
institutions:
  - northeastern-us
primary_dimension: search
dimensions:
  - search
  - feedback
problems:
  - Recursive Program Synthesis
featured: false
summary: Token-level language-model probabilities guide symbolic recursive-program search while cached counterexamples prune invalid partial expressions.
---

## Why it matters

A model can assign useful probabilities to program fragments without reliably generating an entire correct recursive function. This work uses those probabilities as search guidance inside a symbolic synthesizer. The target is an executable function satisfying a formal specification, rather than a plausible completion selected by text similarity.

## Core method

The user supplies types, available operations and first-order properties. These define a grammar of candidate ACL2s functions. Search states are partially constructed expressions, and extending a state chooses a grammar production. The language model supplies next-token probabilities. A mapping from tokens to possible productions handles tokenization ambiguity, normalizes the alternatives and smooths their probabilities so that model preferences can guide symbolic search without replacing its grammar.

The system supports probabilistic best-first search and a hybrid strategy that combines frontier expansion with rollouts. The model itself is not fine-tuned. Instead, memoized search priors can be adjusted using failed candidates. This separates the statistical proposal signal from the executable evidence that a candidate does not meet the specification.

Counterexamples are important before a complete program exists. A partial evaluator interprets unknown subexpressions using a sentinel. If a cached input already produces a known incorrect result without depending on an unresolved hole, every completion of that partial program can be pruned. Completed candidates receive additional counterexample checks using ACL2s or Z3. Contracts and termination conditions are checked before admission, with structural size measures supporting the recursive cases.

Context filters remove invalid or equivalent expressions and restrict the practical search space. Some are heuristic or size-bounding filters, so the implementation does not establish unrestricted completeness. Moreover, failing to find a counterexample is not itself a correctness proof. Returned programs are subsequently proved in ACL2s, automatically where possible and with manually supplied lemmas where necessary.

The evaluation covers 32 arithmetic, list and tree tasks, six open models and a 120-second synthesis limit on an H200. With Qwen2.5-Coder-32B, the best configuration solves 30 tasks, compared with 22 for a uniform symbolic prior. Seventeen of those programs receive automatic proofs, while thirteen need human helper lemmas.

## Contributions

- Connects token-level model probabilities to grammar-level recursive-program synthesis.
- Uses cached counterexamples to prune partial expressions, not only complete candidates.
- Separates synthesis success, automatic verification and manually assisted proof completion.
- Studies several priors and search configurations rather than relying on one model-only baseline.

## Strengths and limitations

The grammar and counterexample checks provide a clear division between proposal guidance and semantic rejection. The strongest result shows that a model with weak whole-program performance can still offer valuable local search guidance.

The task set is small and assumes formal specifications and a supplied primitive vocabulary. Manual proof development time is not captured by the reported proof-script execution time. Improvements are not uniform across models, and the symbolic method's expression bounds differ from token limits used by direct-generation baselines. An exploratory frontier-model comparison solves every task but is not a matched resource comparison.

## What to improve

Evaluate larger recursive programs and library composition, report human proof effort and compare methods under matched end-to-end budgets. Test which filters exclude solutions and whether refreshing stale frontier priorities improves search after counterexample-driven updates.

## Connections

[AutoAssumption](../autoassumption/index.md) also uses formal structure to constrain program discovery. Here counterexamples remove grammar branches at the expression level. AutoAssumption instead edits assumptions in a proof graph and ranks surviving implementations by empirical system performance. They expose two distinct interfaces between formal reasoning and language-model proposals.
