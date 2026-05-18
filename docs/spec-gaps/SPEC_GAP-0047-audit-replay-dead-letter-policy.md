# SPEC_GAP-0047 - Audit Replay and Dead-Letter Policy Before Event or Audit Runtime

## Status
Resolved - metadata-only audit replay/dead-letter policy adopted on 2026-05-17

## Area / module
M04 Work, M25 Integrate, M26 Data, M34 Developer Platform, future replay, dead-letter, event-envelope, and audit evidence prerequisites

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0041-event-runtime-side-effect-policy.md`
- `docs/spec-gaps/SPEC_GAP-0044-audit-storage-envelope-policy.md`
- `packages/runtime-governance/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The build ledger blocks event runtime and audit persistence until replay and dead-letter rules are explicit. Existing metadata does not define allowed future replay intent labels, replay source labels, dead-letter reason labels, validation failure categories, or operator review requirement labels.

Missing details include:

- whether replay/dead-letter policy should be executable now or metadata-only;
- whether invalid events create dead-letter records;
- whether replay jobs can be created or executed;
- whether event envelopes, audit projections, migration adapters, or handlers exist in this phase;
- which future operator review requirements are required before replay or dead-letter handling can run.

## Why Codex cannot decide
Replay and dead-letter behavior can re-trigger regulated workflows, create audit evidence, route work, and expose invalid payloads. Implementing replay jobs, dead-letter records, event envelopes, audit projections, migration adapters, or handlers would invent runtime behavior not yet authorized by source artifacts.

## Safety/compliance/product impact
Incorrect replay/dead-letter behavior could duplicate clinical, billing, infection-control, patient-communication, AI, writeback, or audit actions. It could also store raw payloads, PHI, clinical text, billing text, AI output, RTLS coordinates, external IDs, tokens, secrets, or payload snippets.

## Safe implementation fallback
Define replay/dead-letter policy as static metadata only. The metadata may identify allowed PHI-safe evidence labels, forbidden sensitive values, and activation prerequisites. It must not create dead-letter records, create replay jobs, replay events, create event envelopes, project audit events, run migration adapters, handle events, perform database access, call APIs, route workflows, perform writeback, or implement product behavior.

## Decision options
1. Adopt metadata-only audit replay/dead-letter policy. Mark replay and dead-letter readiness gates as source-backed metadata, keep replay/dead-letter/event-envelope behavior disabled, and require future implementation decisions before runtime behavior.
2. Implement a side-effect-free replay/dead-letter classifier that returns PHI-safe metadata but creates no records and executes no replay.
3. Implement executable replay/dead-letter handling after event-envelope storage, audit persistence, idempotency, operator review, and healthcare-safety tests are written and approved.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

The current tranche defines audit replay/dead-letter policy metadata only.

The metadata policy is:

- Replay/dead-letter policy is not event runtime, dead-letter storage, replay execution, migration, or audit projection.
- Allowed future evidence labels are replay intent label, replay source label, dead-letter reason label, validation failure category, operator review requirement label, source artifact reference, policy gate ID, and module ID.
- Forbidden sensitive values include raw payloads, payload snippets, raw patient identifiers, clinical text, billing text, financial text, AI output, RTLS coordinates, external IDs, tokens, and secrets.
- Future activation requires explicit event runtime, audit persistence, event-envelope storage, operator review workflow, replay execution safety test, and healthcare-safety decisions.
- This metadata does not create dead-letter records, create replay jobs, replay events, create event envelopes, project audit events, run migration adapters, handle events, perform database access, call external systems, route workflows, perform writeback, or implement product behavior.
