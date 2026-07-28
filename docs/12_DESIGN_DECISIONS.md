---
Title: Design Decisions Log
Version: 1.0.0
Status: Canonical
Owner: SOL Architecture Board
Last Updated: 2026-07-27
Related Documents: /docs/09_ADR.md
---
# Design Decisions Log

This document records the formal Architectural Decision Records (ADRs) tracking the evolution of the SOL Repository.

## ADR-010: Evolution from Passport to Primitive Package
- **Decision ID:** ADR-010
- **Status:** Accepted
- **Date:** 2026-07-27
- **Problem:** Passive "Passports" were human-readable but lacked explicit machine execution protocols and bounds.
- **Alternatives:** Enhancing passports with unstructured text prompts.
- **Chosen Solution:** Upgrade to "Primitive Packages" embedding strict `Retrieval Contracts` and `Agent Recipes`.
- **Why:** Machines require zero-ambiguity structured interfaces, not readable essays.
- **Consequences:** Primitives are now executable construction blocks.
- **Affected Documents:** /docs/04_PRIMITIVE_PACKAGES.md
- **Affected Modules:** /primitives/*
- **Future Risks:** LLMs might ignore recipes without a strict Evaluator Engine.

## ADR-011: HTML Repository to Agent Gateway
- **Decision ID:** ADR-011
- **Status:** Accepted
- **Date:** 2026-07-27
- **Problem:** The repository was locked in static markdown/HTML, requiring agents to parse raw text and hunt for context.
- **Alternatives:** Provide API endpoints only.
- **Chosen Solution:** Transform HTML into an interactive Agent Gateway with explicit Retrieval and Task packages.
- **Why:** To enable zero-friction context ingestion (Knowledge-as-a-Service) via Function Calling / Tools instead of semantic search.
- **Consequences:** The UI serves as a testing harness and visualizer for the underlying machine contracts.
- **Affected Documents:** /docs/02_AGENT_GATEWAY.md

## ADR-012: Keyword Evaluator to Semantic Evaluator
- **Decision ID:** ADR-012
- **Status:** Accepted
- **Date:** 2026-07-27
- **Problem:** The early AAT Evaluator relied on naive substring/keyword matching, vulnerable to semantic evasion by LLMs.
- **Alternatives:** Strict Regex.
- **Chosen Solution:** Migrate to an LLM-as-a-Judge Semantic Evaluator (AAT Engine) leveraging structured JSON outputs.
- **Why:** Only an AI can accurately judge another AI's semantic adherence to complex invariants like CBL or non-mutating state.
- **Consequences:** Evaluation becomes probabilistic but highly resilient to paraphrasing.
- **Affected Documents:** /docs/11_EVALUATOR.md, /tests/AAT_BENCHMARK_SPEC.md

## ADR-013: Repository as Knowledge-as-a-Service
- **Decision ID:** ADR-013
- **Status:** Accepted
- **Date:** 2026-07-27
- **Problem:** Repositories are typically static storage.
- **Alternatives:** Build a custom IDE.
- **Chosen Solution:** The repository ITSELF is the product, exposing knowledge via Agent Tool schemas.
- **Why:** Prevents feature bloat and scope creep into generic IDE tooling. Reusable engineering blocks are the core value.
- **Consequences:** The system strictly avoids "Engineering OS" paradigms, remaining a canonical reference manual and constructor.
- **Affected Documents:** /docs/00_PROJECT.md
