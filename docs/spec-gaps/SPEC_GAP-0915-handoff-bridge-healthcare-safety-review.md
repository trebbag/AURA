# SPEC_GAP-0915 - Handoff Bridge Healthcare Safety Review

## Status
Resolved with Option 1.

## Area / Module
Healthcare safety.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/design-handoff/route-map.md`
- `docs/design-handoff/screen-inventory.md`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`
- `apps/web/src/previsit-shells.mjs`
- `apps/web/src/rooming-shells.mjs`
- `apps/web/src/np-cockpit-shells.mjs`

## Target
Prove no diagnosis, orders, coding, charges, medical necessity, denial of care, or infection-control automation.

## Missing Or Conflicting Detail
The source artifacts specify the relevant screens and safety boundaries, but they do not authorize live rooming, NP decision support, handoff finalization, persistence, writeback, audit storage, workflow routing, patient messaging, clinical decisions, billing/coding behavior, infection-control automation, AI behavior, or production product behavior for this tranche.

## Why Codex Cannot Decide
The M07 to M16/M17 handoff path touches clinical preparation and NP encounter readiness. Without an explicit decision, richer UI could be mistaken for executable rooming, handoff acknowledgement, NP decision support, audit persistence, or writeback behavior.

## Safe Implementation Fallback
Implement only source-backed, local, synthetic, read-only metadata and browser UI. Use synthetic visit labels, role labels, readiness labels, source references, disabled-action labels, and PHI-safe state labels. Keep all high-risk actions disabled and non-persistent.

## Recommended Decision Options
1. Option 1: Implement metadata-only or local synthetic read-only UI evidence for this tranche, with all runtime and regulated behavior disabled.
2. Option 2: Keep the affected surface as generic static shells only.
3. Option 3: Activate live rooming, NP decision support, audit persistence, writeback, messaging, workflow routing, or integration behavior now. This is blocked pending later explicit SPEC_GAP approval.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add static metadata, local synthetic UI state, read-only bridge views, disabled controls, fixture hygiene checks, smoke tests, design-handoff updates, and build-ledger evidence. It must not use real PHI, create patient-like records, call APIs, persist state, access databases, enforce authorization/RBAC/ABAC, create or persist audit records, emit or consume events, route workflows, send patient communications, perform EHR/PM writeback, complete rooming, acknowledge or finalize handoffs, provide NP decision support, make clinical decisions, perform billing/coding/claim actions, determine medical necessity, override infection-control rules, execute AI behavior, or claim product readiness.
