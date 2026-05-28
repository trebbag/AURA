# SPEC_GAP-0158 - Generated Artifact Freshness Policy

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Generated artifact controls

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `packages/contracts/src/generated/spec-contracts.json`
- `packages/runtime-governance/src/runtime-activation-prerequisites.mjs`

## Missing, ambiguous, or conflicting instruction
The source artifacts identify the traceability and safety surface for Spree 150, but they do not authorize executable runtime behavior for this tranche. The missing decision is whether Codex may implement Harden metadata/tests proving generated docs/contracts remain fresh after checks; no product codegen behavior.

## Why Codex cannot decide
This area touches regulated AURA build controls, RBAC/audit/denial governance, API/client/event/workflow prerequisites, fixture boundaries, Azure/deployment boundaries, or release readiness. Implementing runtime behavior before a resolved SPEC_GAP would invent product, authorization, audit, clinical, billing, integration, cloud, or safety behavior.

## Safe implementation fallback
Implement Option 1 only: static metadata, side-effect-free preview metadata, validation-only policy, generated-control documentation, and deterministic smoke coverage.

The implementation must not enforce RBAC/ABAC, authorize or deny real actions, persist audit records, call databases, call APIs, call identity systems, emit/consume/replay/dead-letter events, route workflows, send patient messages, write back, provision Azure resources, generate patient-like records, perform clinical/billing/infection-control/AI behavior, or implement product behavior.

## Decision options
1. Proceed with metadata-only or side-effect-free prerequisite coverage only.
2. Keep this as documentation only and defer code or test coverage.
3. Implement executable runtime behavior now.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

This tranche adds static prerequisite metadata and deterministic checks only. Runtime behavior remains blocked pending a future explicit SPEC_GAP decision.
