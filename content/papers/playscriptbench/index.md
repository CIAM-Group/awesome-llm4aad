---
id: playscriptbench
short_title: PlayScriptBench
title: 'Can Vision-Language Models Synthesize Executable Game-Playing Programs?'
authors:
  - Yao Tong
  - Jiaxin Qi
  - Dingyu Zhang
  - Jianqiang Huang
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.27741
institutions:
  - university-chinese-academy-sciences
  - cas-cnic
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
  - scope
problems:
  - Game controller synthesis
  - Visual program synthesis
featured: false
summary: A game benchmark separates visual state extraction from strategy synthesis and tests reusable controllers that execute without calling a language model at every action.
---

## Why it matters

A model that chooses a good action from a screenshot has not necessarily designed a good controller. PlayScriptBench asks for an executable policy that repeatedly observes a game and selects actions without further language-model inference. This changes the output from a sequence of suggestions into a reusable program.

## Core method

The benchmark contains 16 HTML5 games across four genres. A four-stage development pipeline separates exploration, perception, interface construction and strategy. The model first writes an exploration script. Its execution produces observations that support a subsequent game summary. Development can involve multiple model calls, even though the final controller does not call the model at each frame.

The perception program converts RGB frames into structured state using executable image-processing routines. An API layer exposes this state through stable game-specific functions. The strategy program implements `play(env)`, repeatedly reading the interface and issuing actions. These modules make failures easier to localize than a monolithic program would.

The default strategy evaluation supplies an oracle perception interface. It therefore measures strategic program construction separately from the quality of generated visual routines. An additional experiment replaces the oracle with generated perception to measure the resulting degradation. This distinction is essential because an effective oracle-state policy can fail when its visual inputs are noisy or incomplete.

Perception and API checks produce an observation score. Strategy scores are normalized within each game using the tested model cohort. The reported joint score multiplies observation quality by the oracle-based strategy score. It is a diagnostic composite, not the measured success rate of the complete generated vision-to-action pipeline. Candidate controllers are executed across fixed seeds without online model intervention.

## Contributions

- Defines reusable game-playing programs as the evaluation artifact rather than individual model-selected actions.
- Separates visual extraction, interface correctness and strategic control through executable intermediate modules.
- Evaluates 13 models and exposes a substantial gap between oracle-state strategies and strategies driven by generated perception.
- Reports inference and execution resources for the compiled-controller approach.

The visual bottleneck is concrete. For two reported models, replacing oracle perception reduces strategy scores from 0.255 to 0.013 and from 0.600 to 0.052. These are normalized benchmark scores, not percentages of games won.

## Strengths and limitations

The modular protocol identifies whether failure originates in perception or control. However, its default strategy results should not be presented as end-to-end visual game performance. Several games remain largely unsolved, and cohort-relative normalization can change when stronger models are added.

The resource comparison also requires care. Its stepwise VLM baseline processes visual observations, while the default synthesized strategy uses oracle state. Differences in accuracy and cost therefore combine execution architecture with unequal observation quality. The fixed controller cannot ask the model to reinterpret an unfamiliar state during deployment. The game set is relatively small and does not establish transfer to unseen game mechanics.

## What to improve

Report raw game scores and actual end-to-end success beside the diagnostic product. Compare compiled and stepwise controllers with identical state access. Add held-out game variants, perturb visual appearance and measure whether perception repairs transfer without rewriting the strategy.

## Connections

[Modular Game Search](../modular-game-search/index.md) evolves game-agnostic simulation-search routines and separate rule-derived heuristics. PlayScriptBench instead synthesizes game-specific perception and direct feedback controllers, with oracle perception used to isolate strategy quality. Their comparison distinguishes designing a transferable planner that calls a forward simulator from compiling a controller for one game's observation interface.
