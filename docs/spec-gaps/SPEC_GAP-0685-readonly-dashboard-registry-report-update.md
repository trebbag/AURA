# SPEC_GAP-0685 - Read-only dashboard registry report update

## Status
Resolved with Option 1.

## Area / Module
API runtime / read-only dashboard metadata handlers.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0625-non-health-readonly-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
Report health handlers, dashboard handlers, exposed health routes, zero dashboard exposure, and remaining disabled operations.

## Missing Or Conflicting Detail
The prior API runtime tranche authorized decision evidence for non-health read-only operation sequencing, but did not authorize executable non-health handlers. This tranche needs an explicit narrow boundary for dashboard metadata handlers only.

## Why Codex Cannot Decide
Broader endpoint activation, dashboard metrics, live operational state, authorization enforcement, audit persistence, database access, API client transport, event/workflow side effects, writeback, patient communication, clinical behavior, billing behavior, infection-control behavior, AI behavior, and product behavior remain outside the approved source boundary.

## Safe Implementation Fallback
Implement only import-only read-only dashboard metadata handlers for the 36 source-backed `GET /api/v6.1/mXX/dashboard` operations. Keep dashboard routes unexposed by the dev listener and keep all side-effect flags disabled.

## Recommended Decision Options
1. Option 1: Activate import-only dashboard metadata handlers with static service metadata and no listener exposure.
2. Option 2: Expose dashboard routes through the dev listener now. This is blocked pending a later explicit SPEC_GAP.
3. Option 3: Add live dashboard metrics or product state now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add import-only dashboard metadata handler descriptors, handler functions, canonical envelope helpers, PHI-safe error metadata, smoke assertions, SPEC_GAP records, and build-ledger evidence. It must not expose dashboard routes through a listener, start servers, listen on ports, register routers, register endpoint handlers, enforce auth/RBAC, authorize actions, deny real actions, create audit records, persist audit/access logs, access databases, perform API client HTTP transport, emit events, consume events, route workflows, call identity systems, call external systems, provision Azure resources, create synthetic patient records, perform writeback, send patient communications, perform clinical decisioning, perform billing/coding/claim actions, perform infection-control decisioning, perform AI behavior, or implement product behavior.
