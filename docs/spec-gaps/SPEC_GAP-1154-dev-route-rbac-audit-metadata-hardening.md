# SPEC_GAP-1154: Dev Route RBAC and Audit Metadata Hardening

Status: Resolved

## Area

Cross-route regression proof for synthetic dev-route RBAC and audit metadata.

## Source artifacts

- `apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs`
- `apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs`
- `apps/api/src/dev-synthetic-event-runtime-listener.mjs`
- `apps/api/src/index.mjs`

## Gap

The existing dev routes each expose canonical envelopes, `auditRef`, permission scaffolding, and unsupported-action responses. The build queue requires cross-route proof that these remain metadata only across the current runtime-transition lane.

## Decision

Option 1 is selected: add cross-route metadata hardening reports and tests covering the M07 task-state DB route, M04 workflow-state route, and synthetic event runtime route.

The hardening evidence must prove:

- every route keeps `auditRef: not_persisted`;
- every route keeps `permissions.enforcesRbac: false`;
- unsupported actions fail safely;
- no route starts on import;
- no production routes are exposed;
- no forbidden PHI-like or secret-like strings are echoed.

Blocked:

- RBAC enforcement;
- audit persistence;
- access-log persistence;
- denied-action audit writes;
- production route exposure;
- product behavior.

## Safe fallback

Keep per-route enforcement and audit behavior disabled, with only metadata labels available for review.

