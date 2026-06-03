# SPEC_GAP-1136: Dev-Only Synthetic Event Runtime Route Exposure

## Status
Resolved - option 1 adopted on 2026-06-02

## Area / module

- M04 Work
- M25 Integrate
- M26 Data
- M34 Developer Platform
- `@aura/events`
- Dev-only synthetic event runtime route exposure

## Source artifacts reviewed

- `AGENTS.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md`
- `docs/spec-gaps/SPEC_GAP-0065-event-runtime-activation-prerequisite-policy.md`
- `docs/spec-gaps/SPEC_GAP-1131-import-only-synthetic-event-runtime-foundation.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Missing, ambiguous, or conflicting instruction

The repository has an import-only synthetic event runtime foundation with process-local state. The user now asked to continue into event runtime, but production event bus behavior, real producer/consumer wiring, durable event storage, audit projection, dead-letter persistence, replay execution, workflow advancement, integration calls, writeback, patient communication, and AI execution remain unauthorized.

## Why Codex cannot decide more

Executable event runtime behavior affects integration reliability, workflow routing, auditability, replay safety, PHI handling, clinical/billing/infection-control safety, and production operations. The source artifacts do not yet define storage, bus, consumer, retry, replay, audit, or dead-letter rules.

## Safety/compliance/product impact

Unsafe event runtime could silently duplicate, drop, persist, replay, or route regulated workflow state and could trigger patient, clinical, billing, infection-control, integration, or AI behavior without explicit approval.

## Safe implementation fallback

Expose only one explicitly started localhost dev route over the existing synthetic event runtime store. The route may record source-backed synthetic event labels into process-local memory and return canonical envelopes for review.

It must not export or implement real bus APIs such as `emitEvent`, `publishEvent`, `subscribeToEvent`, `consumeEvent`, `dispatchEvent`, `persistEvent`, `createDeadLetter`, `replayEvent`, or `advanceWorkflowFromEvent`.

## Decision options

1. Add a localhost-only, explicitly started dev route for synthetic event runtime review.
2. Keep synthetic event runtime import-only with no dev listener.
3. Implement executable event bus runtime.

## Recommended option

Option 1.

This gives reviewers a controlled event-runtime inspection path without enabling production event behavior or regulated side effects.

## Resolution

Adopt option 1.

- Add one dev-only route descriptor for `/__aura/dev/events/synthetic-event-runtime`.
- Allow only `GET`, `POST`, and `DELETE`.
- Allow only the existing synthetic event runtime actions: `read_event_snapshot`, `record_synthetic_event`, and `reset_synthetic_events`.
- Accept canonical event names from the 211-event catalog only.
- Reject legacy aliases, unknown events, unsupported fields, unsafe paths, unsupported methods, body/query misuse, and unsafe labels without raw-value echo.
- The route is available only when the dev listener is explicitly started.
- The route is not a production API, not a cloud listener, not an app client route, and not an event bus.
- No PHI, database writes, audit persistence, event bus middleware, producer registration, consumer subscription, dead-letter persistence, replay execution, workflow routing, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior is authorized.
