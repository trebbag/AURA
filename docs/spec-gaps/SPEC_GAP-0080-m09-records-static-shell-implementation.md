# SPEC_GAP-0080 - M09 Records Static Shell Implementation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M09 Records static shell implementation.

## Source artifacts reviewed
- `docs/spec-gaps/SPEC_GAP-0079-m09-records-static-shell-readiness.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`

## Missing or conflicting detail
M09 route review is safe, but executable records retrieval, provenance verification, summarization, and urgent-result handling are not yet specified.

## Why Codex cannot decide
The source set does not define executable runtime side effects, external retrieval, clinical safety actions, or audit persistence for this tranche.

## Safe implementation fallback
Add five M09 static route shells with source references and disabled actions.

## Decision options
1. Static source-detail route shell implementation.
2. API runtime stubs.
3. Product behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `apps/web` exposes M09 static shells for `M09-S01` through `M09-S05`; no product behavior is implemented.

