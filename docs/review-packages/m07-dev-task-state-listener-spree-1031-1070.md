# M07 Dev Task-State Listener Review Package: Spree 1031-1070

## Scope

This package exposes the existing M07 process-local synthetic task-state runtime through one explicitly started localhost-only dev listener route:

- `GET /__aura/dev/m07/synthetic-task-state` maps to `read_snapshot`.
- `POST /__aura/dev/m07/synthetic-task-state` accepts label-only synthetic action requests.
- `DELETE /__aura/dev/m07/synthetic-task-state` maps to `reset_synthetic_state`.

The route is not part of the production OpenAPI contract. It exists only for local development review of the M07 synthetic task-state foundation.

## Source Artifacts

- `AGENTS.md`
- `apps/api/src/m07-synthetic-task-state-runtime.mjs`
- `apps/api/src/m07-dev-synthetic-task-state-listener.mjs`
- `apps/web/src/m07-task-state-runtime.mjs`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`
- `docs/spec-gaps/SPEC_GAP-0991-m07-task-state-runtime-source-lock.md`
- `docs/spec-gaps/SPEC_GAP-1031-m07-dev-task-state-listener-source-lock.md` through `docs/spec-gaps/SPEC_GAP-1070-m07-dev-task-state-human-review-checkpoint.md`

## What Changed

- Added `createM07DevSyntheticTaskStateListener()` with explicit `start()` and idempotent `close()`.
- Added `buildM07DevSyntheticTaskStateHttpResponse()` for deterministic HTTP-style envelope tests without starting a listener.
- Added `buildM07DevSyntheticTaskStateListenerReport()` and `validateM07DevSyntheticTaskStateListener()`.
- Registered the report in the API stub registry.
- Added live smoke probes for read, mark-reviewed, reset, unknown task key, unsupported body field, query rejection, unknown route redaction, and listener close behavior.

## Safety Boundary

The listener is localhost-only and starts only when explicitly called. It uses the process-local synthetic M07 task-state store and emits only canonical envelopes with safe task labels, counts, source labels, and error codes.

Still blocked:

- production or cloud exposure
- database persistence
- auth/RBAC enforcement
- audit/access-log persistence
- event emission or consumption
- workflow routing
- EHR/PM writeback
- patient messaging
- clinical decisioning
- billing, coding, claim, or medical-necessity behavior
- infection-control automation
- AI execution
- product-readiness claims

## Review Checklist

- Confirm the route path is internal dev-only: `/__aura/dev/m07/synthetic-task-state`.
- Confirm the listener does not start on import.
- Confirm unsupported hosts normalize to `127.0.0.1`.
- Confirm unknown routes, unknown task keys, unsupported fields, unsupported actions, invalid bodies, and query strings return PHI-safe errors.
- Confirm repeated `mark_reviewed` remains idempotent.
- Confirm `auditRef` remains `not_persisted`.
- Confirm permissions remain visible role scaffolding only.

## Next Decision

After this PR, the next runtime decision should be selected explicitly. Safe candidates are:

- database-backed synthetic M07 task persistence;
- auth/RBAC enforcement for M07 task state;
- audit/access-log persistence for M07 task-state changes;
- production-safe exposure planning.

Each requires a separate SPEC_GAP before implementation.
