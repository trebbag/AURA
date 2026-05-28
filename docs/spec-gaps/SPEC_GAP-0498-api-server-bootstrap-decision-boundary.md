# SPEC_GAP-0498 - API server bootstrap decision boundary

## Status
Resolved with Option 1.

## Area / Module
API runtime / listener-router activation decision pack.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0495-readonly-health-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
Define the future server bootstrap question without implementing bootstrap code.

## Missing Or Conflicting Detail
The disabled shell names a future NestJS-style shape but does not authorize server startup.

## Why Codex Cannot Decide
Live listener, router, HTTP exposure, authorization, audit, persistence, event/workflow, cloud exposure, writeback, or product behavior would widen the approved runtime boundary and requires a later explicit SPEC_GAP.

## Safe Implementation Fallback
Preserve import-only package behavior and require a future SPEC_GAP before bootstrap code starts a process or port.

## Recommended Decision Options
1. Option 1: Record listener/router activation evidence as metadata only and keep all live exposure disabled.
2. Option 2: Implement a live listener/router now. This is blocked.
3. Option 3: Expose non-health API operations now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add static policies, compatibility matrices, blocker registers, forbidden-export checks, generated-control refreshes, ledger entries, and PR evidence only. It must not start servers, listen on ports, register routers, mount routes, expose HTTP endpoints, parse live requests, serialize live HTTP responses, enforce auth/RBAC, create or persist audit records, access databases, emit events, route workflows, call identity or external systems, provision Azure resources, perform writeback, send patient communications, implement clinical/billing/infection-control/AI behavior, or implement product behavior.
