# SPEC_GAP-0463 - Read-only health runtime safety boundary

## Status
Resolved with Option 1.

## Area / Module
API runtime / safety boundary.

## Source Artifacts
- `AGENTS.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The first endpoint handler tranche needs explicit false flags for all runtime side effects outside import-only health metadata.

## Why Codex Cannot Decide
Healthcare, billing, privacy, workflow, integration, and product behavior must not be inferred from health metadata.

## Safe Implementation Fallback
Add deterministic safety flags and smoke assertions.

## Recommended Decision Options
1. Option 1: Keep all side-effect and product behavior flags false except the import-only health handler flag.
2. Option 2: Allow broader runtime behavior. This is blocked.
3. Option 3: Rely on documentation only. This is weaker than testable flags.

## Selected Option
Option 1.

## Implementation Boundary
No diagnosis, coding, claims, orders, denial of care, infection-control action, AI action, patient communication, writeback, or external integration may be implemented.
