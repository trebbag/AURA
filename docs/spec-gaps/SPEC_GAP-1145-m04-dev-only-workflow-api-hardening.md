# SPEC_GAP-1145: M04 Dev-Only Workflow API Hardening

Status: Resolved

## Area

M04 localhost-only synthetic workflow-state dev route.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1134-m04-dev-only-synthetic-workflow-state-route-exposure.md`
- `docs/spec-gaps/SPEC_GAP-1144-m04-synthetic-workflow-db-harness.md`
- `apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs`
- `packages/workflows/src/index.mjs`

## Gap

The existing M04 dev-only route exposes the import-only workflow runtime for review. Checkpoint 54 requires route hardening that also proves canonical envelopes, PHI-safe failures, disabled actions, and no production exposure after the synthetic DB harness exists.

## Decision

Option 1 is selected: harden the existing explicit-start localhost-only route and aggregate report. The route remains dev-only, synthetic-only, process-local, and unavailable on import.

Blocked:

- production or cloud exposure;
- public API route registration;
- authorization/RBAC enforcement;
- audit persistence;
- database access;
- event emission or consumption;
- workflow routing;
- workflow workers;
- writeback;
- patient messaging;
- AI, clinical, billing, infection-control, or production behavior.

## Safe fallback

All unsafe route, method, query, body, unsupported-field, unsupported-action, and unknown-key requests fail with safe code/type labels and no raw-value echo.

