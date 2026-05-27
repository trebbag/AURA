# SPEC_GAP-0928 - M16 Rooming Source Lock

## Status
Resolved with Option 1.

## Area / Module
M16 Rooming source trace.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/spec-index.md`
- `apps/web/src/rooming-shells.mjs`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`

## Missing Or Conflicting Detail
The implementation needs to know whether it may introduce new M16 routes or workflow entities beyond the generated route inventory.

## Safe Implementation Fallback
Use only the five existing source-backed M16 routes and screen IDs: M16-S01 through M16-S05. Unknown routes or screen IDs must not be inferred.

## Recommended Decision Options
1. Option 1: Lock the M16 synthetic workbench to existing generated route and screen metadata only.
2. Option 2: Create additional M16 routes or entities. This is blocked pending source updates.

## Selected Option
Option 1.

## Implementation Boundary
No new routes, backend endpoints, database objects, events, permissions, source entities, or workflow state models may be invented.
