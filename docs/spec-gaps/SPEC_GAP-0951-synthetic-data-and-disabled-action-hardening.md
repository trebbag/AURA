# SPEC_GAP-0951 - Synthetic Data and Disabled Action Hardening

## Status
Resolved with Option 1.

## Area / Module
M07/M16/M17 synthetic workflow fixtures and disabled controls.

## Source Artifacts
- `apps/web/src/m07-synthetic-previsit-slice.mjs`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`
- `apps/web/src/m07-m16-m17-synthetic-clinic-workflow.mjs`
- `apps/web/src/previsit-shells-smoke.mjs`
- `apps/web/src/rooming-shells-smoke.mjs`
- `apps/web/src/np-cockpit-shells-smoke.mjs`

## Safe Implementation Fallback
Use fixture-safe labels and disabled controls only.

## Recommended Decision Options
1. Option 1: Strengthen synthetic fixture and disabled-action assertions.
2. Option 2: Add realistic patient-like data, clinical free text, billing text, live IDs, payload snippets, or executable controls. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
Allowed values are synthetic visit labels, route IDs, module IDs, screen IDs, owner roles, readiness labels, source references, disabled-action labels, and counts. PHI-like values, secrets, external IDs, clinical text, billing text, AI output, and executable actions remain blocked.
