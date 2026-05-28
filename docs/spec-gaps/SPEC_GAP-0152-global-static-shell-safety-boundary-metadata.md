# SPEC_GAP-0152 - Global Static Shell Safety Boundary Metadata

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Static shell safety metadata

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `packages/contracts/src/generated/spec-contracts.json`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`

## Missing, ambiguous, or conflicting instruction
The generated source artifacts identify the traceability surface, but they do not authorize executable runtime behavior for this tranche. The missing decision is whether Codex may proceed with Standardized disabled-boundary metadata for analytics, AI governance, integrations, data, virtual care, rules, supervision, value-based, and security surfaces.

## Why Codex cannot decide
This area touches RBAC, audit, denial, healthcare safety, static shells, or regulated operational surfaces. Implementing runtime behavior before a resolved SPEC_GAP would invent product, authorization, audit, clinical, billing, integration, or safety behavior.

## Safe implementation fallback
Implement Option 1 only: Standardized disabled-boundary metadata for analytics, AI governance, integrations, data, virtual care, rules, supervision, value-based, and security surfaces.

The implementation must remain static metadata, generated-contract traceability, disabled shell coverage, or side-effect-free preview metadata. It must not enforce RBAC/ABAC, authorize or deny real actions, persist audit records, call databases, call APIs, call identity systems, emit/consume/replay/dead-letter events, route workflows, send patient messages, write back, perform clinical/billing/infection-control/AI behavior, or implement product behavior.

## Decision options
1. Proceed with static metadata / static source-detail shell coverage only.
2. Keep this as documentation only and defer code or test coverage.
3. Implement executable runtime behavior now.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

This tranche adds static shell metadata, disabled route coverage, harness reconciliation, and smoke checks only. Runtime behavior remains blocked pending a future explicit SPEC_GAP decision.
