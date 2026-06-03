# SPEC_GAP-1160 - M07 Browser Dev Runtime DB-Backed Review Path

Status: Resolved

## Area / Module

M07 AURA PreVisit / browser-visible dev runtime review path.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `apps/web/src/m07-dev-runtime-bridge.mjs`
- `apps/web/src/state/useSyntheticPreVisitStore.js`
- `apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs`
- `docs/spec-gaps/SPEC_GAP-1159-m07-dev-route-db-backed-synthetic-persistence-pilot.md`

## Missing Or Conflicting Detail

The M07 UI can show that a dev-only synthetic DB-backed route exists, but the current tranche does not authorize browser network transport, production client transport, live API calls, or persistence beyond local synthetic UI state.

## Decision

Option 1 is selected: expose browser-visible review metadata and request previews only. Local synthetic UI state remains the default behavior.

## Safe Implementation

- Show route metadata and local fallback status.
- Build request previews as labels only.
- Keep browser transport unconfigured.
- Keep API calls, database access, audit persistence, RBAC enforcement, events, workflow routing, writeback, patient messaging, payer calls, AI, clinical, billing, infection-control, and production behavior disabled.

## Still Blocked

- browser network calls to dev runtime;
- production API client transport;
- live database access;
- real persistence;
- auth/RBAC enforcement;
- audit persistence;
- workflow/event integration;
- regulated product behavior.
