# SPEC_GAP-0940 - M17 State And Disabled Action Pack

## Status
Resolved with Option 1.

## Area / Module
M17 NP Cockpit state coverage and disabled actions.

## Source Artifacts
- `apps/web/src/np-cockpit-shells.mjs`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`

## Safe Implementation Fallback
Render source-backed state evidence and disabled actions for NP decision support, prompt acknowledgement, encounter support, chart review, supervision review, medical director review, orders, coding, writeback, and audit persistence.

## Recommended Decision Options
1. Option 1: Render state evidence and disabled actions only.
2. Option 2: Execute NP cockpit actions. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No action may diagnose, decide, order, code, charge, complete chart review, route supervision, persist audit, write back, or call any runtime service.
