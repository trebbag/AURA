# SPEC_GAP-1170: Event Replay Preview Hardening

Status: Resolved

## Area / Module

M25/M34 import-only event replay preview review.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1150-event-dead-letter-replay-preview.md`
- `docs/spec-gaps/SPEC_GAP-1168-event-dead-letter-persistence-decision.md`
- `docs/spec-gaps/SPEC_GAP-1169-event-replay-job-schema-decision.md`
- `packages/events/src/index.mjs`

## Gap

The existing import-only replay preview needed a hardened checkpoint proving unknown inputs are redacted and preview output cannot be mistaken for dead-letter persistence, replay job storage, replay execution, or workflow advancement.

## Decision

Select Option 1: harden the import-only replay preview as safe-label evidence only.

## Safe Implementation Boundary

- Allowed: PHI-safe replay preview labels, source event counts from the process-local synthetic harness, source SQL object labels, disabled-behavior flags, `auditRef: not_persisted`, visible permission scaffolding, report helpers, validation helpers, and smoke tests.
- Forbidden: creating dead-letter records, persisting dead letters, creating replay jobs, persisting replay jobs, executing replay, emitting or consuming events, advancing workflows, live database access, SQL execution, audit persistence, RBAC enforcement, external calls, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior.

## Acceptance Evidence

- `packages/events/src/index.mjs`
- `packages/events/src/event-contracts-smoke.mjs`
- `apps/api/src/runtime-transition-checkpoints-77-81.mjs`

