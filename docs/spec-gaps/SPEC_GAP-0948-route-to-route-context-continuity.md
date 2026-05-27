# SPEC_GAP-0948 - Route-to-Route Context Continuity

## Status
Resolved with Option 1.

## Area / Module
M07, M16, and M17 synthetic clinic workflow.

## Source Artifacts
- `apps/web/app/synthetic-clinic-workflow-rail.js`
- `apps/web/src/m07-m16-m17-synthetic-clinic-workflow.mjs`
- `docs/generated/spec-index.md`

## Safe Implementation Fallback
Expose route-to-route context as navigation links, phase labels, screen IDs, and synthetic visit labels only.

## Recommended Decision Options
1. Option 1: Add visible route continuity without persistence or workflow routing.
2. Option 2: Persist cross-route state or route workflow tasks. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
Route links may change the browser location. They do not carry saved workflow state, perform workflow routing, write audit records, call APIs, or infer screen behavior beyond the existing source-backed routes.
