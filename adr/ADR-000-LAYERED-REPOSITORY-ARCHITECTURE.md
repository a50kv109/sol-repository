---
Title: Layered Repository Architecture
Version: 1.0.0
Status: Accepted
Owner: SOL Architecture Board
Last Updated: 2026-07-27
---

# ADR-000: Layered Repository Architecture

## Context
The SOL Repository must function as both a human-readable engineering knowledge base and a machine-executable operational environment. Traditional documentation structures fail because they mix explanations with rigid machine contracts, causing context collapse for AI agents.

## Decision
We adopt a strictly separated Layered Repository Architecture:
- **Human Layer:** Explanations, learning paths, and rationale (`/docs`, `/adr`).
- **Machine Layer:** Schemas, primitive packages, and task execution bundles (`/schemas`, `/primitives`, `/tasks`).
- **Knowledge Graph Layer:** SKBs (Structured Knowledge Blocks) linking human and machine contexts (`/skb`).

## Consequences
- AI Agents can reliably fetch purely machine-readable contracts without hallucinating from conversational text.
- Human engineers can read detailed design decisions without parsing JSON/YAML schemas.
- Strict mapping between layers requires rigorous validation (e.g., AAT Benchmarks).
