---
id: gendb-v
short_title: GenDB-V
title: 'Stop Handcrafting Your Engine! GenDB-V: Towards AI-Generated and Formally Verified Database Systems'
authors:
  - Jiale Lao
  - Immanuel Trummer
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.02779
code_url: https://github.com/GenLang-V/GenDB-V
institutions:
  - cornell
primary_dimension: feedback
dimensions:
  - feedback
  - design-object
  - scope
problems:
  - SQL query execution
  - Verified database engine synthesis
featured: false
summary: GenDB-V jointly synthesizes database storage layouts, query execution code and formal proofs against fixed SQL semantics, admitting only verified implementations.
---

## Why it matters

An agent can specialize query code to a workload and still silently mishandle a valid input that its tests never cover. Specialization also makes it tempting to embed assumptions about data values or cache answers. GenDB-V separates performance exploration from the authority to define correctness, allowing aggressive implementation changes without letting the generator weaken the required SQL behavior.

## Core method

SQLSpec defines a supported analytical SQL fragment in Verus. It models duplicate rows, nulls, three-valued predicates, explicit errors and the multiple output orders permitted by SQL. A deterministic translator constructs fixed targets from the schema, constraints and query. One mode specializes a parameterized template. Another synthesizes an engine that accepts arbitrary well-typed queries within the supported fragment over the declared schema.

The agent may co-design physical storage and executable Rust code. It also proposes a representation predicate linking physical structures to logical data. Fixed proof obligations require storage construction to preserve the data and prevent the same representation from describing two different logical databases. Separate storage policies prohibit materialized query answers and constrain storage size. These policy restrictions include programmatic checks and code auditing, rather than being presented as entirely automatic theorem proving.

Search is performance-first. Agents prototype, compile, test and profile unverified candidates, then develop proofs for a promising implementation. Proofs are divided into storage-reader contracts, physical loop invariants and bridge lemmas connecting the implementation to SQLSpec. This avoids requiring one enormous proof from low-level code directly to recursive query semantics. Failed verification and performance measurements guide subsequent revisions. For the general engine, each accepted version must both pass verification and improve the representative workload.

Submission invokes an isolated Verus pipeline with read-only specifications and a fixed entry point. Unsafe features and proof-skipping annotations are rejected. The verifier checks intermediate contracts and their connection to the fixed target, then compiles the verified source with proofs erased. The trusted foundation still includes SQLSpec, its translator, Verus, Z3, the compiler and the execution environment.

## Contributions

- Moves the design artifact beyond a query-specific function to jointly optimized storage and executable database engines.
- Makes specification ownership explicit so the proposing agent cannot simply narrow the theorem until its code passes.
- Evaluates 28 templates from TPC-H and SEC-EDGAR, multiple parameter bindings and thread counts, plus a general engine on TPC-H.
- Separates storage specialization gains from execution specialization using a plain-array ablation, and examines valid inputs that break testing-only synthesized implementations.

## Strengths and limitations

The fixed targets and layered proofs explain what correctness means and how it is checked. Concrete optimizations include eliminating intermediate joins, searching in result order and guarded specialized execution with a verified fallback. These examples make the relationship between proof and speed clear.

Coverage is a supported SQL subset, not every SQL feature or transactional database behavior. The current parallelism model restricts shared mutation. Proofs assume valid inputs and the trusted foundation, and performance remains workload-specific even when semantic guarantees are broader. Large template speedups should not be confused with the smaller gains of the general-purpose engine. Proof generation also adds substantial code volume and synthesis cost.

## What to improve

Expand semantic coverage and independently review the trusted specification and translator. Evaluate more schemas and changing workloads. Measure the cost of maintaining proofs when the schema or implementation changes, and make automated storage-policy enforcement more comprehensive.

## Connections

[SpecPilot](../specpilot/index.md) likewise separates an optimizing agent from protected acceptance checks. The verification question differs precisely: SpecPilot uses calibrated execution tests to detect output changes, while GenDB-V requires machine-checked proofs against a fixed semantic specification for all inputs in its declared domain. Neither form of evidence should be described as interchangeable.
