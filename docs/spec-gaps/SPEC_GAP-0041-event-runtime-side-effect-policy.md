# SPEC_GAP-0041 - Event Runtime Side-Effect Policy

## Status
Resolved - option 1 adopted on 2026-05-17

## Area / module
M04, M25, M26, M34, and all modules that produce or consume canonical events

## Source artifacts reviewed
- `AGENTS.md`
- `docs/decisions/2026-05-17-event-name-canonicalization.md`
- `docs/spec-gaps/SPEC_GAP-0040-event-payload-validation-failure-policy.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `docs/generated/build-ledger.md`
- `packages/events/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The repository now has canonical event names, static event schema metadata, and a side-effect-free event-envelope validator. The next ledger item refers to event producers, consumers, event-bus middleware, persistence, dead-letter routing, audit projection, replay execution, and workflow routing, but the source artifacts do not yet define the runtime side-effect policy for those behaviors.

Missing decisions include:

- whether the next event work should be producer/consumer metadata only, event-bus middleware scaffolding, persistence contracts, audit projection contracts, dead-letter contracts, replay contracts, or executable runtime behavior;
- which package owns runtime event middleware versus metadata-only helpers;
- how validated events move from `@aura/events` into M04 workflow/event fabric, M25 integration, M26 event-envelope storage, and M34 replay tooling;
- whether invalid events are dropped, returned to caller, placed in dead-letter metadata, audited, quarantined, or blocked before persistence;
- whether producer registration and consumer subscription are static metadata, runtime registries, or executable handlers;
- whether idempotency and replay rules are enforced in memory, database constraints, event store records, or future infrastructure;
- what audit record shape is required for valid and invalid event processing;
- which modules may consume validation results in tests only versus runtime code;
- how clinical, billing, infection-control, RTLS, AI, and patient-communication side effects are blocked or require human review;
- what acceptance tests prove no producer, consumer, route, workflow, audit, dead-letter, replay, or writeback behavior is accidentally enabled.

## Why Codex cannot decide
Event runtime side effects define integration and workflow behavior. Choosing a producer/consumer model, event-bus ownership, persistence path, audit projection policy, dead-letter behavior, replay behavior, or workflow routing behavior would invent product and platform behavior not explicitly authorized by current source-of-truth artifacts.

This is safety-sensitive because runtime events can affect clinical workflow, infection-control state, billing-adjacent care-management signals, RTLS-derived operational state, AI governance evidence, audit trails, and integration reliability.

## Safety/compliance/product impact
Incorrect event side-effect behavior could silently drop or duplicate workflow signals, persist sensitive payloads incorrectly, create unreliable audit evidence, route clinical/billing/infection-control work without human review, replay unsafe events, trigger patient communications, or enable EHR/PM writeback without source-backed authorization.

## Safe implementation fallback
Keep `@aura/events` limited to static metadata and side-effect-free validation results. Do not implement event producers, consumers, event-bus middleware, persistence, audit projection, dead-letter routing, replay execution, workflow routing, patient communication, EHR/PM writeback, RTLS state updates, infection-control actions, care-management actions, billing-readiness actions, or AI tool execution.

## Decision options
1. Add metadata-only event runtime planning contracts that describe future producer, consumer, bus, audit, dead-letter, replay, and storage responsibilities without executable behavior.
2. Add a side-effect-free in-memory event middleware contract that accepts validated envelopes and returns PHI-safe processing decisions only, with all persistence/routing/audit/dead-letter/replay disabled.
3. Implement executable event-bus middleware with persistence, audit, dead-letter, and replay behavior for a narrow module set after explicit storage and safety rules are written.
4. Defer event runtime work and continue with another foundation tranche such as RBAC denial/audit policy, audit persistence policy, or static M34/M00/M01 shell coverage.

## Recommended option
Option 1. The next controlled build should remain metadata-only and define runtime event side-effect responsibilities before any executable event-bus, producer, consumer, persistence, audit, dead-letter, replay, or workflow behavior is implemented.

## Resolution
Adopt option 1.

The next event-runtime task is metadata-only. Define runtime phases, side-effect classes, producer metadata, consumer metadata, and future M04/M25/M26/M34 responsibilities, but do not implement executable event producers, consumers, event-bus middleware, persistence, audit projection, dead-letter routing, replay execution, workflow routing, patient communication, EHR/PM writeback, RTLS state updates, infection-control actions, care-management actions, billing-readiness actions, or AI tool execution.

The current phase is `PHASE_1_METADATA_ONLY_RUNTIME_PLANNING`.

Allowed side-effect classes are `S0_METADATA_ONLY` and `S1_VALIDATION_ONLY` only.

`@aura/events` may export validation helpers and static metadata. It must not export `emitEvent`, `publishEvent`, `subscribeToEvent`, `consumeEvent`, `routeEvent`, `dispatchEvent`, `persistEvent`, `createDeadLetter`, `createAuditProjection`, `replayEvent`, or `advanceWorkflowFromEvent`.

Producer and consumer registries are static metadata only. They may list future producers, future consumers, future event types, future handling intent, activation prerequisites, and forbidden-until-activation behaviors. They may not publish, subscribe, handle, persist, route, replay, audit, or call external services.

M04, M25, M26, and M34 responsibilities are future ownership metadata only:

- M04 will own workflow routing in a future phase.
- M25 will own event-bus/integration middleware in a future phase.
- M26 will own event-envelope/dead-letter/audit storage in a future phase.
- M34 will own replay/developer tooling in a future phase.

Valid events and invalid events both produce no runtime side effects in this phase.

Invalid events remain governed by `SPEC_GAP-0040` and return PHI-safe validation metadata only.

Legacy aliases remain rejected as runtime event names.

Executable event runtime requires a future SPEC_GAP decision after storage, audit, dead-letter, replay, idempotency, and safety rules are written and approved.
