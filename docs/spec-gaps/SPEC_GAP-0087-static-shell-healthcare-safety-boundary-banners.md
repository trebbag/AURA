# SPEC_GAP-0087 - Static Shell Healthcare Safety Boundary Banners

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Healthcare safety boundary text for static shells.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- M05, M06, M09, M10, and M12 static shell SPEC_GAPs

## Missing or conflicting detail
New static shells touch high-risk healthcare-adjacent surfaces and need visible disabled-boundary metadata.

## Why Codex cannot decide
Without explicit disabled-boundary text, static shells could be mistaken for operational workflows.

## Safe implementation fallback
Render source-trace safety boundary metadata and disabled controls.

## Decision options
1. Static disabled-boundary banners only.
2. Implement healthcare workflows.
3. Hide safety boundaries.

## Recommended option
Option 1.

## Resolution
Adopt option 1. New static shells include disabled-boundary metadata for outreach, scheduling, records, medication, payer, audit, RBAC, workflow, writeback, and product behavior.

