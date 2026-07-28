---
Title: Context Before Logic (CBL)
Version: 1.0.0
Status: Accepted
Owner: SOL Architecture Board
Last Updated: 2026-07-27
---

# ADR-001: Context Before Logic (CBL)

## Context
AI Agents frequently hallucinate or produce invalid engineering transformations because they execute logical operations without a defined bounding context. This leads to unbounded assumptions and unpredictable states.

## Decision
All repository operations must enforce the CBL (Context Before Logic) constraint. 
- Rule 1: No logic (FLOW, COMPARE, DISSIPATE) can be executed before a bounding context is initialized (SOURCE) and validated (CONSTRAINT).
- Rule 2: The `IsBounded` invariant must evaluate to `True` before any transformation occurs.

## Consequences
- Agents must explicitly verify the BOUND context before executing downstream tasks.
- Erroneous unbounded executions trigger deterministic rejections (`ERR_CBL_UNBOUNDED_CONTEXT`).
