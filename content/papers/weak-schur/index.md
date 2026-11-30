---
id: weak-schur
short_title: Weak Schur Search
title: FunSearch and Structured SAT Search for Weak Schur Partitions
authors:
  - Rebecca Vicenzi
  - Pablo Christofferson
  - Caleb Hartman
  - Jingxuan Feng
  - Suleman Khan
  - Omar M. Elshinawy
  - Eric Ramos
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.22032
code_url: https://github.com/rebeccavicenzi/Weak_Schur_Problem_FunSearch/tree/8af31072ad0cafc5946844c25eafc937be211add
institutions:
  - university-bologna
  - carleton-college
  - waynesburg-university
  - southern-california
  - rochester-institute-technology
  - university-munster
  - stevens-institute-technology
primary_dimension: design-object
dimensions:
  - design-object
  - feedback
problems:
  - Weak Schur Partitions
featured: false
summary: FunSearch evolves priorities inside a fixed greedy weak-Schur constructor, while a separate human-structured SAT route produces the paper's stronger verified partition.
---

## Why it matters

Searching for an algorithm and searching for a mathematical object are different levels of a discovery process. This paper illustrates both. A language model evolves a priority rule for constructing weak Schur partitions, while a separate SAT formulation uses human-provided structural information. Its strongest numerical result belongs to the SAT route, not to the language-model search.

## Core method

A weak Schur partition assigns every integer in an interval to a class without placing distinct integers and their sum in the same class. Equal summands are allowed. The FunSearch application fixes the greedy constructor, validity checker and evaluator. Only a Python priority function is evolved.

The constructor processes integers in increasing order. For each integer, the priority function scores the available classes using the current partial partition. The constructor tries them in score order and accepts the first placement passing the independent weak-sum check. If none is valid, construction stops. Previous assignments are never revised. Candidate functions are scored by the size of the resulting partition, and high-scoring implementations become examples for subsequent proposals.

The final rule combines class extent, nearby elements, additive relationships, class size and spread. Those features rank choices but cannot override feasibility. Re-executing the saved rule produces a five-class partition through 195. An exhaustive pair check independently validates the certificate. The next integer is blocked in every class, which explains the failure of this particular greedy trajectory without proving a general limit for learned priorities.

The SAT route instead assigns Boolean variables to integer-class choices and enforces exactly one class per integer plus all forbidden distinct-summand triples. Color ordering removes redundant relabelings. Additional periodicity and fixed-color constraints come from a previously communicated construction by Fred Rowley. A conventional SAT solver searches this restricted family and returns a valid partition through 207. This route can revise assignments globally, but its structural restrictions are not discovered by the FunSearch program.

The paper supplies explicit certificates and independent verification. A valid certificate establishes a lower bound. Neither failure of the restricted SAT model nor termination of the greedy constructor establishes the exact weak Schur number.

## Contributions

- Provides a concrete separation between an evolved preference function and fixed mathematical validity checks.
- Publishes executable priority rules and independently checkable construction certificates.
- Compares irreversible greedy construction with a globally constrained SAT search.
- Clearly attributes the stronger construction to the separate, human-structured SAT route.

## Strengths and limitations

Certificate verification does not require trusting the language model or rerunning the discovery process. The FunSearch result reaches known small-class values and a five-class bound of 195. The SAT certificate reaches 207 and differs from the source construction even after class relabeling, although its structural guidance comes from that source.

The exact model, seed and configuration of the winning FunSearch run are not fully preserved. The final construction can be reproduced, but the complete evolutionary search cannot. There are no component ablations establishing the contribution of individual learned coefficients, and the result is not a broad comparison of program-search methods. The observed greedy limitation belongs to the fixed scaffold and learned rule used here.

## What to improve

Record complete model and search provenance, repeat discovery under fixed budgets and compare priority rules across constructor designs. Test whether learned priorities improve a backtracking or SAT-based search that can revise earlier decisions. Evaluate such hybrids separately from manually supplied structural constraints.

## Connections

[FunSearch](../funsearch/index.md) supplies the explicitly adopted search pattern. The weak Schur application evolves one priority function inside a fixed constructor and uses independent validity checks to convert a model-written heuristic into a verifiable combinatorial construction.
