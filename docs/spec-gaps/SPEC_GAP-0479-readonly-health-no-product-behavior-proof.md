# SPEC_GAP-0479 - Read-only health no product behavior proof

## Status
Resolved with Option 1.

## Area / Module
API runtime / product behavior guard.

## Source Artifacts
- `AGENTS.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The first handler tranche must not be interpreted as product functionality.

## Why Codex Cannot Decide
Product behavior requires feature-specific specifications, safety controls, and acceptance tests.

## Safe Implementation Fallback
Keep `productBehaviorImplemented` false and restrict data to static metadata labels.

## Recommended Decision Options
1. Option 1: Prove no product behavior.
2. Option 2: Return domain health or dependency state. This is out of scope.
3. Option 3: Add clinical, billing, AI, or workflow metadata. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No clinical, billing, infection-control, AI, patient communication, operational workflow, or commercial product action may be implemented.
