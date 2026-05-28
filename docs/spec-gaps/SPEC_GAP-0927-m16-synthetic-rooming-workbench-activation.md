# SPEC_GAP-0927 - M16 Synthetic Rooming Workbench Activation

## Status
Resolved with Option 1.

## Area / Module
M16 Rooming / synthetic browser-visible workbench.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/spec-index.md`
- `docs/design-handoff/route-map.md`
- `docs/design-handoff/screen-inventory.md`
- `apps/web/src/rooming-shells.mjs`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`

## Missing Or Conflicting Detail
The static M16 shell described rooming, telehealth pre-rooming, vitals, standing orders, and final handoff surfaces, but did not authorize live rooming behavior, data capture, clinical interpretation, writeback, audit persistence, events, or workflow routing.

## Why Codex Cannot Decide
Rooming behavior can affect clinical preparation, patient safety, infection-control, orders, and downstream documentation. Codex cannot infer permission to activate that behavior from shell metadata alone.

## Safe Implementation Fallback
Implement a local synthetic M16 workbench across the existing five M16 routes using source IDs, synthetic visit labels, owner/status/readiness labels, source references, disabled-action labels, and `auditRef: not_persisted` only.

## Recommended Decision Options
1. Option 1: Activate synthetic local M16 workbench rendering only; keep all runtime and regulated actions disabled.
2. Option 2: Keep M16 as generic static source-detail shells.
3. Option 3: Implement live rooming, vitals, screening, standing-order, handoff, audit, writeback, event, or workflow behavior now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No PHI, patient-like records, API calls, persistence, RBAC/ABAC enforcement, audit persistence, events, workflow routing, writeback, patient messaging, clinical decisioning, billing/coding, standing-order execution, vitals recording, screening, telehealth verification, red-flag triage, AI behavior, or product-readiness claims.
