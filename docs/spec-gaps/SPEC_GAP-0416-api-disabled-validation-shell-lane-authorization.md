# SPEC_GAP-0416 - API disabled validation shell lane authorization

## Status
Resolved with Option 1.

## Area / Module
API runtime / disabled validation shell metadata.

## Source Artifacts
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `docs/spec-gaps/SPEC_GAP-0410-first-executable-lane-selection.md`
- `docs/spec-gaps/SPEC_GAP-0411-api-disabled-validation-shell-future-spec.md`
- `packages/runtime-governance/src/cross-runtime-decision-dossier.mjs`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
The source artifacts identify `API_DISABLED_RUNTIME_VALIDATION_SHELL` as the lowest-risk first future lane, but they do not authorize live API endpoint handling, server listeners, network clients, authorization enforcement, audit writes, database access, event routing, workflow routing, writeback, or product behavior. The needed decision for this tranche is to authorize the API disabled validation shell lane as side-effect-free metadata only.

## Why Codex Cannot Decide
Live API runtime behavior can affect security, authorization, auditability, privacy, clinical safety, billing safety, integrations, and writeback. Codex cannot infer those behaviors from descriptor metadata or prior preview helpers.

## Safe Implementation Fallback
Implement only a side-effect-free disabled validation shell contract that evaluates OpenAPI operation/method/path labels and payload-boundary labels. Output must be PHI-safe structured metadata only and must not echo raw request, header, query, body, patient, clinical, billing, secret, token, or external values.

## Recommended Decision Options
1. Option 1: Disabled validation shell hardening only. Keep all API runtime behavior disabled and use this SPEC_GAP as metadata-only evidence for Spree 408.
2. Option 2: Activate endpoint handlers or live request validation now. This is not safe because authorization, audit persistence, idempotency, database, and handler behavior are not yet source-approved.
3. Option 3: Defer the lane with no shell hardening. This leaves the future API runtime boundary less testable.

## Selected Option
Option 1.

## Implementation Boundary
This SPEC_GAP may add static metadata, error-code labels, readiness labels, PHI-safe preview helpers, and smoke-test assertions. It must not start API servers, listen on ports, register endpoint handlers, call endpoint handlers, validate live requests, parse runtime payloads, serialize live HTTP responses, perform HTTP requests, enforce authorization or RBAC, create audit records, persist audit records, deduplicate idempotency keys, access databases, emit events, consume events, route workflows, call external systems, perform writeback, send patient communications, perform clinical decisioning, perform billing/coding/claim actions, perform infection-control decisioning, perform AI behavior, or implement product behavior.

## Recommendation
Keep `API_DISABLED_RUNTIME_VALIDATION_SHELL` as a side-effect-free stepping stone only. A later explicit SPEC_GAP is required before endpoint handlers, listeners, live request validation, authorization, audit persistence, idempotency, database access, network transport, or product behavior can be implemented.
