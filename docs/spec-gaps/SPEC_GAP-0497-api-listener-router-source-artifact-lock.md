# SPEC_GAP-0497 - API listener/router source artifact lock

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
Lock the source artifacts for any future listener/router decision.

## Missing Or Conflicting Detail
Source-backed handler inventory exists, but live exposure requires a fresh decision over OpenAPI, contracts, API shell, health handlers, RBAC, audit, and ledger evidence.

## Why Codex Cannot Decide
Live listener, router, HTTP exposure, authorization, audit, persistence, event/workflow, cloud exposure, writeback, or product behavior would widen the approved runtime boundary and requires a later explicit SPEC_GAP.

## Safe Implementation Fallback
Record source artifacts as metadata only and do not create a listener or router.

## Recommended Decision Options
1. Option 1: Record listener/router activation evidence as metadata only and keep all live exposure disabled.
2. Option 2: Implement a live listener/router now. This is blocked.
3. Option 3: Expose non-health API operations now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add static policies, compatibility matrices, blocker registers, forbidden-export checks, generated-control refreshes, ledger entries, and PR evidence only. It must not start servers, listen on ports, register routers, mount routes, expose HTTP endpoints, parse live requests, serialize live HTTP responses, enforce auth/RBAC, create or persist audit records, access databases, emit events, route workflows, call identity or external systems, provision Azure resources, perform writeback, send patient communications, implement clinical/billing/infection-control/AI behavior, or implement product behavior.
