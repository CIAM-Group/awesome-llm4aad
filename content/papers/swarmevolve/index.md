---
id: swarmevolve
short_title: SwarmEvolve
title: 'SwarmEvolve: Latent Agent Swarms for Evolutionary Discovery and Optimization'
authors:
  - Qile Jiang
  - George Em Karniadakis
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.08483
code_url: https://github.com/Qile-J/SwarmEvolve
institutions:
  - brown
primary_dimension: search
dimensions:
  - search
  - feedback
problems:
  - Mathematical Construction Search
  - Geometric Packing
  - Sparse Linear Systems
  - Eigenvalue Computation
  - Partial Differential Equation Solvers
featured: false
summary: SwarmEvolve evolves executable programs using large swarms of latent-reasoning agents, hidden-state novelty filtering and KV-cache aggregation before decoding candidates.
---

## Why it matters

In program evolution, generating long textual reasoning for every candidate can dominate the budget. SwarmEvolve changes the proposal mechanism so many agents explore directions without independently writing complete text. Only a summarizer for each swarm converts their combined internal representations into a program that can be executed and scored.

## Core method

The search begins with a baseline program and an archive containing programs, fitness and execution feedback. Each round creates ten swarms of 45 agents. Four swarms refine the best two programs, three combine parents drawn from the top ten, two explore randomly selected archive entries, and one starts again from the seed. Focus prompts and reasoning-style variants distinguish the agents within a swarm.

Every agent reads the task, one parent and its feedback, then takes 40 latent reasoning steps. Following the LatentMAS mechanism, an alignment map transforms the final hidden state into the next input embedding, with norm rescaling. These steps extend the KV cache without decoding a textual chain of thought. Agents sharing a parent reuse its cached prefix.

A novelty filter averages each agent's hidden states across the 40 steps, centers the resulting vectors and greedily selects 30 agents that cover the swarm in cosine distance. A summarizer receives their concatenated KV caches, the parent programs and its output instructions. Cached keys are positionally adjusted for concatenation. The summarizer then writes one complete candidate program. This is latent aggregation followed by code synthesis, not direct mixing of source-code tokens.

An additional agent proposes up to eight single-parameter edits to the best program per round. Duplicate and syntactically invalid programs are filtered, and a deterministic task evaluator runs the remaining candidates. Scores, errors and logs return to the archive. The best-scoring program at the time limit is the output.

Experiments use 21 mathematical and scientific-computing tasks with three Qwen3 sizes, three seeds and a one-hour budget on one GPU plus CPU evaluation workers. Sixteen tasks reuse mathematical objectives from AlphaEvolve. Five additional tasks measure numerical accuracy for linear systems, eigenvalues and PDEs.

## Contributions

- Makes latent reasoning and cache-based communication the variation operator of program evolution.
- Filters diversity before program decoding using the agents' hidden-state trajectories.
- Compares time to target, candidate throughput and final score under a common wall-clock budget.
- Releases a framework that operates with frozen open-weight models.

## Strengths and limitations

The proposal design provides a concrete throughput advantage and distinguishes diversity across parents from diversity across reasoning perspectives. It also evaluates more than a single packing example. However, higher throughput is part of the treatment, so equal-time results do not isolate per-candidate proposal quality from the benefit of evaluating more programs.

All communicating agents use the same model because their KV caches must be compatible. The implementation assumes standard attention and requires access to internal states, so it is not a drop-in method for ordinary closed-model APIs. Cache memory increases with swarm size, reasoning length and model depth. Several mathematical tasks target one fixed construction, while scientific tasks use predefined numerical cases. Neither setting by itself establishes broad distributional generalization.

The linked repository currently provides benchmarks, analysis and baseline runners. Its README still lists the core SwarmEvolve implementation as a forthcoming release, so these artifacts do not yet reproduce the complete proposed method.

## What to improve

Compare equal-evaluation as well as equal-time budgets. Evaluate fresh numerical instances and more expensive evaluators. Study compressed messages, compatible cross-model communication and whether hidden-state diversity predicts useful behavioral diversity in the generated programs.

## Connections

[ShinkaEvolve](../shinkaevolve/index.md) screens novelty after producing code, using code embeddings and an additional LLM judgment. SwarmEvolve instead filters latent reasoning trajectories before decoding and aggregates the retained caches into one proposal. Both target redundant search, but intervene at different stages and require different model access.
