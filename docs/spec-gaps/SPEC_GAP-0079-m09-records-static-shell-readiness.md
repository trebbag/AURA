# SPEC_GAP-0079 - M09 Records Static Shell Readiness

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M09 Records static shell readiness.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0074-next-static-shell-expansion-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing or conflicting detail
Executable HIE retrieval, ADT ingestion, diagnostic result handling, document summarization, and urgent-result behavior is not authorized for this tranche.

## Why Codex cannot decide
Those behaviors require source-backed integration, provenance, clinical safety, RBAC, audit, workflow, and privacy rules.

## Safe implementation fallback
Implement M09 as static source-detail route shells only.

## Decision options
1. Static source-detail shell only.
2. Disabled API handler scaffolds.
3. Executable records/integration behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M09 Records may expose static shell metadata only; HIE calls, ADT ingestion, summarization, urgent-result action, API calls, events, audit persistence, workflow routing, writeback, and product behavior remain disabled.

