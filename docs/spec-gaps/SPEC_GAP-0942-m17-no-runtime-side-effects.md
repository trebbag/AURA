# SPEC_GAP-0942 - M17 No Runtime Side Effects

## Status
Resolved with Option 1.

## Area / Module
M17 NP Cockpit runtime boundary.

## Source Artifacts
- `AGENTS.md`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`
- `apps/web/src/np-cockpit-shells-smoke.mjs`

## Safe Implementation Fallback
Expose read-only static metadata and local browser selection. Validate all side-effect and regulated-behavior flags remain false.

## Recommended Decision Options
1. Option 1: Keep M17 side-effect-free and read-only.
2. Option 2: Add live cockpit behavior. This is blocked pending future SPEC_GAPs.

## Selected Option
Option 1.

## Implementation Boundary
No API calls, database access, audit persistence, event emission/consumption, workflow routing, writeback, patient messaging, auth/RBAC enforcement, clinical decisioning, billing/coding, supervision routing, chart review completion, AI behavior, or product behavior.
