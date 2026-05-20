# SPEC_GAP-0619 - Non-health read-only exclusion policy

## Status
Resolved with Option 1.

## Area / Module
API runtime / non-health read-only metadata sequencing.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0615-dev-health-listener-final-hardening-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `packages/api-client/src/index.mjs`

## Target
Keep health routes, state-changing operations, workflow, integration, writeback, and high-risk operations excluded from activation.

## Missing Or Conflicting Detail
The current approved runtime boundary covers the dev-only health metadata listener and its hardening evidence. The next runtime-adjacent areas require explicit sequencing, prerequisites, and human-review evidence before implementation.

## Why Codex Cannot Decide
Broader non-health endpoints, live authorization enforcement, API client transport, audit/access-log persistence, database access, event/workflow side effects, writeback, patient communication, clinical behavior, billing behavior, infection-control behavior, AI behavior, and product behavior remain outside the approved source boundary.

## Safe Implementation Fallback
Add static decision metadata, prerequisite matrices, PHI-safe evidence labels, smoke assertions, and ledger entries only. Do not implement executable runtime behavior.

## Recommended Decision Options
1. Option 1: Add metadata-only decision/prerequisite evidence and keep runtime behavior disabled.
2. Option 2: Implement the runtime area now. This is blocked until a later activation SPEC_GAP authorizes concrete behavior and tests.
3. Option 3: Defer all evidence. This is not recommended because it leaves the next human decision less reviewable.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add static policy exports, decision packets, prerequisite matrices, validation helpers, smoke assertions, SPEC_GAP records, and build-ledger evidence. It must not add non-health endpoint handlers, production/cloud listener exposure, auth/RBAC enforcement, denied-action behavior, audit record creation, access-log persistence, database access, API client HTTP transport, event emission, event consumption, replay, dead-letter behavior, workflow routing, identity-system calls, external-service calls, Azure provisioning, generated patient-like records, writeback, patient communications, clinical decisioning, billing/coding/claim actions, infection-control decisioning, AI behavior, or product behavior.
