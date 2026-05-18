# Event Contracts

This package is a source-of-truth-only event contract readiness scaffold.

It reads static event metadata from:

- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/contracts/src/generated/spec-contracts.mjs`
- `docs/decisions/2026-05-17-event-name-canonicalization.md`
- `docs/spec-gaps/SPEC_GAP-0034-m14-event-name-divergence.md`
- `docs/spec-gaps/SPEC_GAP-0035-m15-event-name-divergence.md`
- `docs/spec-gaps/SPEC_GAP-0036-m02-event-name-divergence.md`
- `docs/spec-gaps/SPEC_GAP-0037-m23-event-name-divergence.md`
- `docs/spec-gaps/SPEC_GAP-0040-event-payload-validation-failure-policy.md`
- `docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md`

Current safety boundary:

- event schema readiness metadata;
- side-effect-free runtime event-envelope validation through `validateEventEnvelope`;
- PHI-safe validation errors only: field paths, error codes, expected JSON types, received JSON types, supported schema versions, and canonical alias guidance;
- no raw payload values, snippets, patient identifiers, clinical text, financial text, AI output, RTLS coordinates, authorization numbers, or other sensitive values in validation output;
- no event producers or consumers;
- no event bus wiring;
- no audit persistence;
- no dead-letter records;
- no event-envelope storage;
- no replay fixtures;
- no database access;
- no workflow routing;
- no EHR/PM, payer, RTLS, SMS, device, AI, or live integration calls;
- no clinical, billing, coding, infection-control, care-denial, or writeback behavior.

Current runtime phase:

- `PHASE_1_METADATA_ONLY_RUNTIME_PLANNING`

Allowed side-effect classes in this phase:

- `S0_METADATA_ONLY`
- `S1_VALIDATION_ONLY`

The package may export validation helpers and static metadata only. It must not export executable runtime helpers named `emitEvent`, `publishEvent`, `subscribeToEvent`, `consumeEvent`, `routeEvent`, `dispatchEvent`, `persistEvent`, `createDeadLetter`, `createAuditProjection`, `replayEvent`, or `advanceWorkflowFromEvent`.

Producer and consumer registries are static metadata only. They list future producers, future consumers, future event types, future handling intent, activation prerequisites, and behaviors forbidden until activation. They do not publish, subscribe, handle, persist, route, replay, audit, or call external services.

Future ownership metadata:

- M04 owns workflow routing in a future phase.
- M25 owns event-bus and integration middleware in a future phase.
- M26 owns event-envelope, dead-letter, and audit storage in a future phase.
- M34 owns replay and developer tooling in a future phase.

Executable event runtime requires a future SPEC_GAP decision after storage, audit, dead-letter, replay, idempotency, and safety rules are written and approved.

The v6.1 event catalog includes JSON schemas for all 211 event names. `SPEC_GAP-0034` through `SPEC_GAP-0037` are resolved by adopting the generated event catalog and generated contract naming convention as canonical for M02, M14, M15, and M23.

Legacy QA or frontend event names are documentation-only aliases. New runtime code must not emit them, consume them, or dual-emit both legacy and canonical names. The side-effect-free validator rejects those aliases with `LEGACY_ALIAS_NOT_RUNTIME`.

`validateEventEnvelope(envelope)` returns structured validation metadata and does not throw by default. It rejects unknown events, missing or unsupported schema versions, missing required envelope or payload fields, type mismatches, and extra envelope or payload fields unless a future schema explicitly allows extensions.

Runtime producers, consumers, event-bus middleware, dead-letter routing, audit projection, event replay, workflow routing, patient communication, EHR/PM writeback, RTLS state updates, infection-control actions, care-management actions, billing-readiness actions, AI tool execution, and product behavior remain unimplemented.

If the source artifacts do not specify behavior, create a `SPEC_GAP` instead of inventing functionality.
