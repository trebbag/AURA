# SPEC_GAP-0576 - Dev health listener hardening authorization

## Status
Resolved with Option 1.

## Area / Module
API runtime / dev-only health listener hardening.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0575-dev-health-listener-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
Authorize hardening of the existing dev-only health listener without widening endpoint scope.

## Missing Or Conflicting Detail
The listener exists, but deeper route coverage, lifecycle evidence, and exposure blockers need their own review packet.

## Why Codex Cannot Decide
Any broader non-health endpoint, production/cloud exposure, auth/RBAC enforcement, audit persistence, database access, event/workflow side effect, API client transport, writeback, or product behavior remains outside the approved source boundary and requires a later explicit SPEC_GAP.

## Safe Implementation Fallback
Add hardening metadata and tests only; do not expose new endpoints.

## Recommended Decision Options
1. Option 1: Harden only the existing dev-only health metadata listener and keep scope unchanged.
2. Option 2: Add non-health endpoint handlers now. This is blocked.
3. Option 3: Add production/cloud listener exposure now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add hardening metadata, all-route live probes, lifecycle idempotence checks, localhost fallback proof, security-header proof, production-exposure blocker metadata, generated-control refreshes, ledger entries, and PR evidence. It must not expose non-health endpoints, bind to non-localhost addresses, deploy to cloud, enforce auth/RBAC, parse auth tokens, create or persist audit records, access databases, emit events, route workflows, call identity or external systems, provision Azure resources, perform writeback, send patient communications, implement clinical/billing/infection-control/AI behavior, or implement product behavior.
