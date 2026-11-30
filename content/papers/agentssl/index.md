---
id: agentssl
short_title: AgentSSL
title: 'AgentSSL: Can MLE Agents Leverage Unlabeled Data?'
authors:
  - Ethan Lin
  - Akanksha Sarkar
  - Ziang Liu
  - Kristin Branson
  - Jennifer J. Sun
year: 2026
date: 2026-11-01
venue: NeurIPS
paper_url: https://arxiv.org/pdf/2611.17323
institutions: [cornell, hhmi]
primary_dimension: feedback
dimensions: [feedback, search, design-object]
problems: [Semi-Supervised Learning, Program Selection, Ecological Object Detection]
featured: false
summary: Searches executable semi-supervised learning procedures under scarce labels, then measures the gap between discovering a strong program and reliably selecting it.
---

## Why it matters

An agent can generate a useful learning algorithm without receiving enough information to recognize it. When labeled validation data are scarce, generating more programs can enlarge the gap between the best candidate and the one actually deployed. AgentSSL studies this distinction rather than treating a search trajectory's best test score as an achievable selection strategy.

## Core method

The artifact is a complete program that converts labeled and unlabeled data into a predictor. It can change preprocessing, pseudo-labeling, consistency objectives, graph-based inference, and combinations of learning techniques. The main classification experiments restrict the pretrained backbones to CLIP ViT-B/16 and DINOv2-B and start from a simple supervised program. They do not search the language model's weights.

An AIRA-Dojo harness supplies draft, debug, improve, and analysis operators. Candidate programs execute in isolated environments, returning logs, errors, and a scalar fitness to guide later proposals. The main search is greedy, with MCTS and evolutionary alternatives studied separately. Fitness is either a small labeled validation estimate or the average of normalized label-free prediction and representation metrics. Cross-validation folds for the noisy labeled score are manually chosen per dataset.

After search, the paper separates two measurements. Oracle quality uses test labels to identify the best program in the pool. Practical selection uses the available feedback metric or spends a limited annotation budget querying labels from the evaluation pool to distinguish candidates. The latter is the paper's active selection protocol, not a further untouched test evaluation. Selection regret measures the difference. ProgramSelectBench caches predictions, metrics, and code for 16,977 evaluated program instances across 35 selection tasks. Different training splits can produce separate instances of the same underlying algorithm.

The main experiment covers six image-classification datasets at two label budgets with three random data splits. Searches receive 8 or 15 GPU hours depending on dataset cost. Every discovered program is also evaluated on the other two splits. Two ecological detection tasks examine lower-label applications, while ablations remove unlabeled data, change the proposer, and change the search policy.

## Contributions

- Makes feedback quality and final program selection explicit parts of automated learning-algorithm design.
- Shows that generated programs can combine established SSL methods and exploit dataset-specific structure, including nonparametric prediction using frozen features.
- Releases a precomputed selection benchmark that avoids repeating the full program-generation and training cost.
- Compares spending scarce labels on training with reserving some for active program selection.

## Strengths and limitations

Under oracle selection, the best generated program exceeds the strongest tested human-designed SSL baseline in 8 of 12 settings. That is a discovery result, not a guarantee for the program chosen without test labels. Feedback-based selection can lose up to 47.29 percentage points. Representation metrics can also fail to distinguish programs that share frozen features but use different downstream algorithms.

The split-label strategy helps where weak feedback fails and hurts where it already works. Cross-dataset program transfer is often poor. On ecological detection, supervised agents can match SSL agents, and BuckTales results remain variable and below the full-data expert baseline. Classification search uses a restricted backbone set and a substantial evaluation budget.

## What to improve

Allocate labels adaptively between training and selection, account for uncertainty when accepting programs, and report deployable selected-program quality alongside oracle pool quality. Test selection on new algorithm families and repeated independent searches, not only larger pools from a fixed experiment.

## Connections

[DiVE](../dive/index.md) accepts code changes using a labeled practice score and returns the final incumbent for separate test evaluation. AgentSSL examines the less favorable case where this ranking signal is weak or unavailable. Its separation of oracle quality from selection regret exposes an assumption that score-driven program evolution needs to check before interpreting a growing candidate pool as practical improvement.
