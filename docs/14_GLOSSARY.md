---
Title: Glossary
Version: 1.0.0
Status: Canonical
Owner: SOL Architecture Board
Last Updated: 2026-07-27
Related Documents: /docs/00_PROJECT.md
---
# Glossary

Canonical definitions of key terms used across the SOL Repository.

### CBL (Context Before Logic)
- **Definition:** The fundamental invariant (Rule 1) dictating that no transformation logic or calculations may occur before establishing a bounded `SOURCE` and `CONSTRAINT` context (Step 0).
- **Purpose:** Prevents hallucinated logic and unbounded execution.
- **Related Primitive:** SOURCE, CONSTRAINT

### SSOT (Single Source of Truth)
- **Definition:** The principle that engineering knowledge must not be duplicated or guessed. If an entity is missing, an agent must mark it as `[ENTITY:?]` rather than hallucinating.
- **Purpose:** Ensures deterministic retrieval.
- **Related Documents:** AI_AGENT_README.md

### Dhatu
- **Definition:** The Sanskrit root anchor used in Primitive Packages (e.g., √niṣpatti for SOURCE).
- **Purpose:** Provides deep semantic, cross-lingual anchoring for LLMs to prevent conceptual drift.
- **Related Primitive:** All Primitives

### Invariant
- **Definition:** A mathematical or physical rule that must never be broken during system execution (e.g., Conservation of Payload).
- **Purpose:** Ensures system integrity and safety.
- **Related Primitive:** CONSTRAINT

### Feasible Space
- **Definition:** The bounded domain of valid states restricted by physical or logical constraints (`Vol(FeasibleSpace) <= Vol(SystemSpace)`).
- **Purpose:** To define safe operating parameters.
- **Related Primitive:** CONSTRAINT

### Entropy Sink
- **Definition:** A mechanism to actively release excess energy, attention load, or cognitive debt to maintain system equilibrium.
- **Purpose:** Prevents attention collapse and memory leaks.
- **Related Primitive:** DISSIPATE

### Basis O7
- **Definition:** The canonical set of 6 foundational constructor primitives (SOURCE, CONSTRAINT, FLOW, COMPARE, STATE, DISSIPATE).
- **Purpose:** Forms the complete vocabulary for describing any engineering system.
- **Related Documents:** /docs/04_PRIMITIVE_PACKAGES.md

### Primitive Package
- **Definition:** A self-contained bundle combining a primitive's definition, invariants, Agent Recipes, and Retrieval Contract.
- **Purpose:** Makes primitives executable by machines.
- **Related Documents:** /docs/04_PRIMITIVE_PACKAGES.md
