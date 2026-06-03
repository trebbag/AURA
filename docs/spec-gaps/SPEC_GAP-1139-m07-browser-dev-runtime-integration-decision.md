# SPEC_GAP-1139: M07 Browser Dev-Runtime Integration Decision

Status: Resolved

## Area

M07 AURA PreVisit product UI dev-runtime bridge.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `apps/web/src/state/useSyntheticPreVisitStore.js`
- `apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs`

## Gap

The build queue calls for M07 browser dev-runtime integration, but the product UI still must avoid production network behavior and must preserve synthetic local fallback.

## Decision

Option 1 is selected: add a browser-visible dev-runtime bridge descriptor and local reducer pathway that models the dev route boundary without performing network calls in the product UI.

Allowed:

- display the dev route label and localhost-only status;
- build safe request labels;
- use local synthetic fallback by default;
- update React in-memory task state for demo actions;
- prove no `fetch`, XHR, WebSocket, EventSource, sendBeacon, database, audit, event, workflow, writeback, patient-message, AI, clinical, billing, or infection-control behavior.

Blocked:

- production API transport;
- automatic browser calls;
- real PHI;
- live runtime state;
- persistence;
- regulated action execution.

## Safe fallback

If no explicitly injected dev transport exists, the UI uses local synthetic state and labels the runtime bridge as review-only.

