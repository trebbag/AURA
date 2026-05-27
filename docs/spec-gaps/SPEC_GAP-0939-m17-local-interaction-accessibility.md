# SPEC_GAP-0939 - M17 Local Interaction Accessibility

## Status
Resolved with Option 1.

## Area / Module
M17 NP Cockpit local UI interaction and accessibility.

## Source Artifacts
- `AGENTS.md`
- `docs/design-handoff/screen-inventory.md`
- `apps/web/app/m17-np-cockpit-client.js`

## Safe Implementation Fallback
Allow local visit selection, visible selected state, source labels, headings, route navigation, and disabled control states only.

## Recommended Decision Options
1. Option 1: Permit read-only local selection and accessibility labeling.
2. Option 2: Add acknowledgement, chart review, supervision, or decision support behavior. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
Local interaction must not persist, acknowledge prompts, complete encounter support, route review, create audit records, write back, or influence clinical decisions.
