# M07 Synthetic Task-State Persistence Review Package: Spree 990

## Status

Implemented locally on 2026-05-26 as the first runtime-adjacent M07 operational state slice after the synthetic UI review package.

## Scope

This package adds browser-local persistence for synthetic M07 task review state only. It stores recognized synthetic task keys and PHI-safe state labels in `localStorage` so a reviewer can mark a synthetic prep task as locally reviewed and keep that local demo state across refreshes.

## Runtime Boundary

Allowed:

- browser-local synthetic task-state persistence;
- recognized M07 synthetic task keys;
- state labels `open` and `locally_reviewed`;
- local review marker labels;
- local reset of synthetic task state.

Blocked:

- PHI or patient-like identifiers;
- real patient, payer, chart, claim, encounter, or external IDs;
- API requests;
- database persistence;
- auth/RBAC enforcement;
- audit/access-log persistence;
- events or workflow routing;
- EHR/PM writeback;
- patient messaging;
- AI execution;
- clinical decisions, orders, diagnosis, medical necessity, billing, coding, charges, claims, infection-control automation, or production behavior.

## Traceability

- Module: M07.
- Screens: M07-S01 through M07-S05.
- Routes:
  - `/app/m07/pre-visit-command-center`
  - `/app/m07/day-before-scrub-board`
  - `/app/m07/huddle-board`
  - `/app/m07/readiness-lock-console`
  - `/app/m07/np-handoff-builder`
- Data source: `apps/web/src/m07-synthetic-previsit-slice.mjs`.
- Runtime decision packet: `apps/web/src/m07-task-state-runtime.mjs`.
- SPEC_GAP: `SPEC_GAP-0990`.

## Acceptance Evidence

- Unknown task keys are ignored safely.
- Serialized storage does not include synthetic patient labels, MRN, DOB, diagnosis text, medication text, billing text, secrets, or tokens.
- Static smoke coverage proves the M07 UI exposes browser-local synthetic task-state controls.
- High-risk actions remain disabled.
- Generated controls remain fresh with `generatedSpecGaps: 0`.

## Next Required Decision

Any backend task persistence, database migration, API handler, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing/coding/claim behavior, infection-control behavior, AI behavior, or production use requires a later explicit SPEC_GAP.
