---
id: nnunet-discovery
short_title: LeanNeXt
title: 'Can AI Design a Better nnU-Net? A Hypothesis-Driven Architecture Discovery Loop from Failures to Design Rules'
authors:
  - Songtao Jiang
  - Yuan Wang
  - Fucheng Niu
  - Hualiang Wang
  - Jian Wu
  - Zuozhu Liu
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.32384
institutions: [zhejiang]
primary_dimension: feedback
dimensions: [feedback, design-object, scope]
problems: [Neural Architecture Design, Three-Dimensional Medical Image Segmentation]
featured: false
summary: Uses prospective hypotheses and controlled architectural interventions to turn segmentation failures into conditional design rules and the LeanNeXt models.
---

## Why it matters

A higher validation score does not explain which architectural change helped or when that change will transfer. This paper treats detailed failure patterns as evidence for the next design experiment. The product is both an executable architecture and a conditional rulebook, not just a winning network checkpoint.

## Core method

The discovery loop holds nnU-Net's data processing, experiment plans, splits, optimizer, loss, training schedule, memory cap, and evaluation fixed. Agents may modify network topology within that environment. A coordinator organizes waves, ideators propose hypothesis cards, a reviewer audits assumptions and resource requirements, and an experimenter implements and trains approved designs.

A card states the observed failure, proposed mechanism and intervention, expected gains and regressions by anatomical subgroup, compute bound, and a condition that would refute the claim. Stage-level runtime and arithmetic profiles accompany error breakdowns such as thin boundaries or confusion between nested tissue classes. Screening precedes fresh-seed replication, cross-validation, matched controls, and later transfer evaluation. The paper reports 111 proposals, substantial pre-training rejection, and repeated experimental refutation rather than counting every proposed idea as a discovery.

One sequence removes expensive fine-resolution decoder operations. It saves compute but harms thin structures. That predicted regression motivates spending the saved budget on middle encoder stages, which also makes coarse large-kernel blocks more effective. A second sequence addresses subtype confusion using region-level intensity statistics pooled within detached coarse masks. Constant-input controls keep the topology and parameter count but remove the information to test whether the added signal matters.

Confirmed findings become rules with pre-training triggers derived from dataset geometry and label topology. The rules configure LeanNeXt or LeanNeXt+ on new datasets without repeating architecture search. They still require ordinary dataset-specific network training. Here, zero-shot transfer refers to design-rule reuse, not segmentation without training or labels.

## Contributions

- An architecture-discovery workflow that records prospective predictions and uses controlled failures to choose subsequent interventions.
- Conditional rules for reallocating spatial compute and adding support-confined region contrast.
- Tests across CT and MRI, with 15 evaluation protocols spanning design sets, locked tests, and unseen dataset transfers.
- An explicit study of single-seed screening bias and the value of independent replication.

## Strengths and limitations

Keeping the outer pipeline fixed helps isolate architectural effects. The paper reports positive mean gains over nnU-Net in all 15 protocols, but these are not 15 entirely independent datasets. Rule transfer uses training-label statistics, so the rules are not annotation-free.

The before-rule and after-rule agent comparison follows successive search waves with accumulated experience. It is not a randomized equal-budget trial of two independent search algorithms. The two-seed KiTS23 comparison favors LeanNeXt+ over the larger ResEnc-M on average, but its confidence interval includes zero. Several detailed supplemental tables cited in the main text are not included in the available PDF. The broad causal language should be read as support from the reported controls, not proof of a universal architectural law.

## What to improve

Release the complete hypothesis ledger, prompts, rejected implementations, supplemental controls, and total discovery cost. Compare independently replicated search strategies at matched budgets and test whether precommitted rules transfer to new institutions, acquisition settings, and segmentation tasks without further revision.

## Connections

[RecRSI](../recrsi/index.md) also preserves failed hypotheses as evidence instead of retaining only high-scoring code. RecRSI uses that evidence to compose and test new recommender mechanisms within an editable program space. This study instead fixes the outer training recipe and seeks conditional architectural rules through subgroup predictions and matched counterfactual controls. The comparison separates evidence for choosing the next candidate from evidence supporting a reusable design rule.
