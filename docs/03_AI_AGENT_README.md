---
Title: AI Agent Root Entry Point
Version: 1.0.0
Status: Canonical
Owner: SOL Architecture Board
Last Updated: 2026-07-27
Related Documents: /docs/04_PRIMITIVE_PACKAGES.md
---
# AI AGENT ROOT ENTRY POINT (AI_AGENT_README.md)
System Signature: AAM-V2_ARTSYBASHEV_UA_KHARKIV_AIANALYSIS
Repository Version: 1.0.0 Package Edition

## 1. PURPOSE & MANDATE FOR EXTERNAL LLMS / AI AGENTS
You are reading the root entry point for the SOL Engineering Knowledge Repository.
This repository stores canonical, reusable engineering constructor primitives (SOL Basis O7), composite Task Packages, and verified Knowledge Blocks (SKB).

## 2. STRICT INVARIANTS & RETRIEVAL RULES
- RULE 1 (Context Priority / CBL): Never emit transformation logic or calculations before establishing a bounded SOURCE & CONSTRAINT context (CBL Step 0).
- RULE 2 (Single Source of Truth): Do NOT hallucinate definitions. If a primitive definition or constraint is absent, query the Primitive Package or mark as [ENTITY:?].
- RULE 3 (Non-Mutating Compare): The COMPARE primitive evaluates metrics and deltas without mutating target object states or checksums.
- RULE 4 (Canonical Freeze Security): Autonomous agents operate at Authority Level L2/L3 (Provisional/Integrator). Transitions to Status: Canonical require L4 Human GPG signature verification.

## 3. RETRIEVAL HIERARCHY FOR AGENTS
1. Read AI_AGENT_README.md (This File) -> Establish Operating Invariants
2. Query Task Packages (/tasks) -> Fetch Composite Workflow Scenarios
3. Query Primitive Packages (/primitives) -> Retrieve Atomic Packages, Retrieval Contracts & Agent Recipes
4. Read Knowledge Blocks (/skb) -> Inspect Granular Scenario Answers
5. Read Architectural Decision Records (/adr) -> Inspect System Trade-Off Rationale

## 4. CANONICAL PRIMITIVE BINDING INDEX
- SOURCE     (urn:sol:primitive:source:v1)     -> Boundary, Origin, Input Context
- CONSTRAINT (urn:sol:primitive:constraint:v1) -> Degree-of-Freedom Reduction, Invariants, Limits
- FLOW       (urn:sol:primitive:flow:v1)       -> Dynamic Transfer, Causal Load Vector, Pipeline
- COMPARE    (urn:sol:primitive:compare:v1)    -> Delta Calculation, Non-mutating Metric
- STATE      (urn:sol:primitive:state:v1)      -> Terminal Stopping Boundary, Snapshot Commit
- DISSIPATE  (urn:sol:primitive:dissipate:v1)  -> Entropy Sink, Context Reset, Thermal Discharge
