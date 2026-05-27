# SPEC_GAP-0937 - M17 Read-Only NP Cockpit Activation

## Status
Resolved with Option 1.

## Area / Module
M17 NP Cockpit / read-only synthetic browser-visible workbench.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/spec-index.md`
- `docs/design-handoff/route-map.md`
- `docs/design-handoff/screen-inventory.md`
- `apps/web/src/np-cockpit-shells.mjs`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`

## Missing Or Conflicting Detail
The static M17 shell describes NP decision, agenda, decision-required, handoff, and supervision surfaces, but does not authorize clinical decision support, prompt acknowledgement, chart review completion, supervision routing, orders, coding, audit persistence, events, writeback, or AI behavior.

## Safe Implementation Fallback
Implement a read-only synthetic M17 workbench across the existing five M17 routes using M07/M16 labels, source references, disabled-action labels, and `auditRef: not_persisted`.

## Recommended Decision Options
1. Option 1: Activate read-only synthetic M17 workbench rendering only; keep all clinical/runtime behavior disabled.
2. Option 2: Keep M17 as generic static source-detail shells.
3. Option 3: Implement live NP cockpit behavior now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No diagnosis, clinical plan, orders, medical necessity, coding, charges, chart review completion, supervision routing, RBAC enforcement, audit persistence, writeback, events, workflow routing, AI output, or product behavior.
