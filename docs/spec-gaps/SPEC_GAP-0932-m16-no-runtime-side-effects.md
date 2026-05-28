# SPEC_GAP-0932 - M16 No Runtime Side Effects

## Status
Resolved with Option 1.

## Area / Module
M16 Rooming runtime boundary.

## Source Artifacts
- `AGENTS.md`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`
- `apps/web/src/rooming-shells-smoke.mjs`

## Missing Or Conflicting Detail
The M16 workbench could be misread as permission to call APIs, record data, emit events, or write back.

## Safe Implementation Fallback
Expose only static metadata and local browser selection. Validate all side-effect flags remain false.

## Recommended Decision Options
1. Option 1: Keep M16 side-effect-free.
2. Option 2: Add runtime side effects. This is blocked pending future SPEC_GAPs.

## Selected Option
Option 1.

## Implementation Boundary
No API calls, server actions, database access, audit records, event emission/consumption, workflow routing, writeback, patient messaging, auth/RBAC enforcement, or product behavior.
