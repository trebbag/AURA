# SPEC_GAP-0938 - M17 Source Lock

## Status
Resolved with Option 1.

## Area / Module
M17 NP Cockpit source trace.

## Source Artifacts
- `docs/generated/spec-index.md`
- `apps/web/src/np-cockpit-shells.mjs`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`

## Safe Implementation Fallback
Use only the five existing source-backed M17 routes and screen IDs: M17-S01 through M17-S05. Unknown routes or screen IDs must not be inferred.

## Recommended Decision Options
1. Option 1: Lock the M17 synthetic workbench to generated route and screen metadata only.
2. Option 2: Invent additional M17 routes, agenda types, prompt models, or review entities. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No new endpoint, event, table, permission, agent, source entity, prompt, or workflow model may be invented.
