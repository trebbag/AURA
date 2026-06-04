# SPEC_GAP-1169: Event Replay Job Schema Decision

Status: Resolved

## Area / Module

M34/M25 synthetic event replay job runtime boundary.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1150-event-dead-letter-replay-preview.md`
- `docs/spec-gaps/SPEC_GAP-1168-event-dead-letter-persistence-decision.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `packages/events/src/index.mjs`

## Gap

The source model includes `aura.m34_event_replay_job`, but the current runtime tranche has not authorized replay job storage, operator authorization, replay safety gates, rollback, audit persistence, replay execution, workflow advancement, event bus behavior, or production event behavior.

## Decision

Select Option 1: define replay job schema usage as a metadata-only decision packet.

## Safe Implementation Boundary

- Allowed: source SQL object label, operator-authorization prerequisite labels, safety-gate prerequisite labels, rollback prerequisite labels, `auditRef: not_persisted`, visible permission scaffolding, report helpers, validation helpers, and smoke tests.
- Forbidden: creating replay job records, persisting replay job records, executing replay, consuming or emitting events, creating dead-letter records, advancing workflows, live database access, SQL execution, audit persistence, RBAC enforcement, external calls, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `packages/events/src/index.mjs`
- `packages/events/src/event-contracts-smoke.mjs`
- `apps/api/src/runtime-transition-checkpoints-77-81.mjs`

