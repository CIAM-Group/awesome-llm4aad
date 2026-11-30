---
id: frontieror-challenge
short_title: FrontierOR Challenge
title: 'The FrontierOR Challenge: Agentic Algorithm Design for Operations Research'
authors:
  - Hai Wang
  - Bretislav Hajek
  - Chonghe Jiang
  - Minwei Kong
  - Ao Qu
  - Huatian Gong
  - Bo Dong
  - Cynthia Barnhart
  - Jinhua Zhao
year: 2026
date: 2026-11-01
venue: arXiv
paper_url: https://arxiv.org/pdf/2611.26171
code_url: https://github.com/Alpha-Z-Pte-Ltd/frontieror-challenge-starter
institutions:
  - mit
primary_dimension: scope
dimensions:
  - scope
  - feedback
problems:
  - Routing and scheduling
  - Production and inventory optimization
  - Packing and network design
  - Cross-problem algorithm design
featured: false
summary: The FrontierOR Challenge turns an existing OR benchmark into a two-track competition with independently checked solutions, hidden instances and a final stage on new problems.
---

## Why it matters

A generated program can solve a public example without being a reusable algorithm. The challenge asks whether one agentic development workflow can produce practical algorithms across many optimization problems under controlled execution limits. This paper specifies a competition protocol, not a completed competition or a new algorithmic method.

## Core method

The scored artifact depends on the track. In the Main track, teams submit one Python solver per problem. Organizers execute frozen programs on hidden instances in isolated containers without network access. The runtime permits open-source optimization libraries but not commercial solvers. Each instance has fixed CPU, memory and time limits. Public-case failures prevent the corresponding private cases from receiving credit.

The Self-hosted track instead accepts solution files produced on teams' own infrastructure within timed download-to-upload windows. Commercial tools are allowed there. Its leaderboard remains separate because the organizers verify submitted solutions rather than the computation that produced them. The two tracks therefore measure different capabilities and should not be combined into one algorithm-design ranking.

Stage 1 selects 60 problems from FrontierOR's audited 180-problem collection and releases them in four weekly rounds. Public development instances, private Main instances and private Self-hosted instances are separated. Stage 2 introduces problems outside the published benchmark. Main-track finalists must also submit the source of their agentic development framework, while detailed final-stage rules were not yet released in this version.

Every solution passes a problem-specific feasibility checker that recomputes its objective. Feasible solutions receive a capped ratio score against a frozen known reference, with explicit handling of signs and zero values. Failures receive zero. Scores average instances within each problem and then give each problem equal weight. Runtime breaks score ties rather than directly entering the quality score. Each round uses one complete submission, preventing a leaderboard from assembling its score from unrelated per-problem best runs.

The starter agent adapts FrontierOR's generation prompt, tests the resulting solver on public cases and requests repairs when execution fails. Competitors are expected to design stronger search and feedback workflows around this starting point.

## Contributions

- Defines an executable-code track that separates algorithm design from unrestricted tool-assisted instance solving.
- Adds hidden instances, feasibility checking and transfer to previously unreleased problems to a shared competition protocol.
- Publishes submission interfaces, a starter workflow and concrete resource limits.
- Documents scoring weaknesses, including sensitivity to objective offsets and reference quality.

## Strengths and limitations

The protocol makes the submitted artifact and evaluation authority explicit. Frozen solvers cannot call an online LLM during Main-track evaluation, and hidden inputs reduce direct instance-specific adaptation.

This is a prospective white paper. It does not establish that participating agents generalize successfully, and competition baseline results were deferred to a later version. Solver development costs remain borne by teams, so fixed execution budgets do not equalize discovery budgets. Ratio scoring can compress differences when objectives contain large constants. Some final-stage rules remain unspecified.

## What to improve

Publish versioned final rules, reference provenance and post-competition artifacts. Report development cost alongside solver quality and runtime. Audit whether workflows transfer to genuinely new structures rather than exploiting familiar formulations or repeatedly probing private feedback.

## Connections

[FrontierOR](../frontieror/index.md) supplies the problems, instance formats and audited checking infrastructure. The Challenge extends that foundation with separately ranked execution tracks, staged hidden-instance evaluation and a final transfer stage. It should therefore be read as a distinct competition protocol linked to the original benchmark, not as another report of its one-shot results.
