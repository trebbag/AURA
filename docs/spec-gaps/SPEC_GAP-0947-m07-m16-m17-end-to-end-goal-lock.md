# SPEC_GAP-0947 - M07/M16/M17 End-to-End Goal Lock

## Status
Resolved with Option 1.

## Area / Module
M07 PreVisit, M16 Rooming, and M17 NP Cockpit.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/design-handoff/route-map.md`
- `apps/web/src/m07-m16-m17-synthetic-clinic-workflow.mjs`

## Safe Implementation Fallback
Lock the next product progress goal to a synthetic, browser-visible workflow across the existing fifteen M07, M16, and M17 routes only.

## Recommended Decision Options
1. Option 1: Implement end-to-end synthetic workflow continuity only.
2. Option 2: Activate persistence, live APIs, RBAC enforcement, audit persistence, events, workflow routing, writeback, patient messaging, AI, clinical behavior, or billing behavior. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This SPEC_GAP authorizes only local synthetic route continuity, review labels, disabled actions, design handoff evidence, tests, screenshots, and browser verification. It does not authorize runtime behavior or product-readiness claims.
