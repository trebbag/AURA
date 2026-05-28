# SPEC_GAP-0777 - Production listener source artifact lock

## Status
Resolved with Option 1.

## Area / Module
API runtime / production listener exposure decision pack.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0775-dev-combined-listener-human-review-checkpoint.md`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`
- `packages/contracts/src/index.mjs`
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Target
source lock for OpenAPI, generated contracts, dev listeners, RBAC, audit, and ledger artifacts.

## Missing Or Conflicting Detail
The current approved API runtime exposes health and dashboard metadata only through explicit-start localhost development listeners. The repository does not yet authorize production or cloud listener exposure, non-localhost binding, ingress, TLS termination, secrets or credential handling, live auth/RBAC enforcement, audit/access-log persistence, rate limiting, observability, database access, API client transport, event/workflow behavior, writeback, patient communication, or product behavior.

## Why Codex Cannot Decide
Production API exposure changes the security, privacy, auditability, deployment, and healthcare-safety posture of the system. Codex cannot infer these controls from the existing dev-only listener tranches without a future explicit activation SPEC_GAP and human approval.

## Safe Implementation Fallback
Add static decision-pack metadata, prerequisite matrices, route-candidate evidence, blocker registers, PHI-safe validation previews, smoke assertions, and build-ledger evidence only. Preserve the existing dev-only health, dashboard, and combined metadata listeners without adding production/cloud exposure.

## Recommended Decision Options
1. Option 1: Record a metadata-only production listener exposure decision pack and keep implementation blocked pending a later explicit activation SPEC_GAP.
2. Option 2: Expose the metadata listeners on production or cloud networks now. This is blocked pending approved network, security, identity, audit, deployment, and observability controls.
3. Option 3: Add broader endpoint families, auth/RBAC enforcement, audit/access-log persistence, database access, API client transport, event/workflow behavior, writeback, or product behavior now. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
This tranche may add metadata-only production-listener decision exports, route-candidate matrices, prerequisite and blocker registers, PHI-safe validation helpers, smoke tests, SPEC_GAP records, generated-control checks, and build-ledger evidence. It must not expose production or cloud endpoints, auto-start on import, bind to non-localhost addresses, register production routers, enforce auth/RBAC, authorize actions, deny real actions, create audit records, persist audit/access logs, access databases, perform API client HTTP transport, emit events, consume events, route workflows, call identity systems, call external systems, provision Azure resources, create synthetic patient records, perform writeback, send patient communications, perform clinical decisioning, perform billing/coding/claim actions, perform infection-control decisioning, perform AI behavior, or implement product behavior.
