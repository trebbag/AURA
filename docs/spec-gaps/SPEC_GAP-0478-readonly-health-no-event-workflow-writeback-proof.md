# SPEC_GAP-0478 - Read-only health no event workflow writeback proof

## Status
Resolved with Option 1.

## Area / Module
API runtime / event, workflow, and writeback guard.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0445-api-event-workflow-dependency-matrix.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Health handlers must not emit events, route workflows, or write back.

## Why Codex Cannot Decide
Those side effects require explicit runtime and healthcare-safety decisions.

## Safe Implementation Fallback
Keep all event, workflow, and writeback flags false.

## Recommended Decision Options
1. Option 1: Prove no event/workflow/writeback side effects.
2. Option 2: Emit health events. This is blocked.
3. Option 3: Route workflow tasks from health checks. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No event producer, consumer, replay, dead-letter, workflow route, task creation, EHR/PM writeback, or external call may be added.
