---
Title: ABAS Analyzer Selection
Version: 1.0.0
Status: Accepted
Owner: SOL Architecture Board
Last Updated: 2026-07-27
---

# ADR-002: ABAS Analyzer Selection

## Context
Engineering tasks require specialized analysis tools (e.g., Static Analysis, Runtime Profiling, Graph Traversal). A monolithic analyzer is brittle and prone to hallucination when applied outside its domain.

## Decision
We decouple analysis capabilities into specialized ABAS (Agent-Based Analysis System) modules. Each module is bound to a specific SKB and Primitive combination. 
Agents must select the appropriate ABAS module based on the `Retrieval Contract` of the requested task.

## Consequences
- Analysis becomes modular and deterministic.
- Agents cannot use a structural analyzer for a behavioral diagnostic, reducing hallucination.
