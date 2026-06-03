# SPEC_GAP-1159 - M07 Dev Route DB-Backed Synthetic Persistence Pilot

Status: Resolved

## Area / Module

M07 AURA PreVisit / localhost-only synthetic task-state database route.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs`
- `apps/api/src/m07-synthetic-task-state-db-repository.mjs`
- `docs/spec-gaps/SPEC_GAP-1158-m07-db-adapter-integration-preview.md`

## Missing Or Conflicting Detail

The repository already contains an explicit-start localhost-only route over the process-local synthetic database harness. The remaining decision is whether that route can count as the checkpoint 68 dev pilot without widening into production API exposure or live DB persistence.

## Decision

Option 1 is selected: the existing explicit-start localhost-only route is the dev pilot for synthetic task-state database review.

This route may expose canonical envelopes over process-local synthetic state when explicitly started in tests or local development. It must not start on import, bind non-localhost, register production routes, connect to a database, persist audit logs, enforce RBAC, emit events, route workflows, write back, send patient messages, or implement production behavior.

## Safe Implementation

- Preserve route path `/__aura/dev/m07/synthetic-task-state-db`.
- Preserve allowed methods `GET`, `POST`, and `DELETE`.
- Preserve safe errors for wrong method, wrong path, query strings, unsupported fields, unknown task keys, and unsupported actions.
- Preserve `auditRef: not_persisted` and permission scaffolding only.

## Still Blocked

- production API exposure;
- cloud exposure;
- live database access;
- durable persistence;
- RBAC enforcement;
- audit persistence;
- clinical, billing, workflow, event, AI, writeback, or messaging behavior.
