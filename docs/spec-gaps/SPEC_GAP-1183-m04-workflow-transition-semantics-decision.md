# SPEC_GAP-1183: M04 Workflow Transition Semantics Decision

Status: Resolved

## Area

Runtime transition checkpoint 92: M04 task/workflow transition semantics before executable state changes.

## Source artifacts

- `AGENTS.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `packages/workflows/src/index.mjs`
- `docs/spec-gaps/SPEC_GAP-1182-level-6-workflow-runtime-readiness-decision.md`

## Gap

The current synthetic workflow harness supports safe previews, but the repo does not define executable transition semantics, assignment policy, owner reassignment, concurrency, idempotency, rollback, audit requirements, or tenant isolation for durable workflow state.

## Decision

Option 1 is selected: metadata-only transition semantics packet.

Blocked in this tranche: task state mutation, owner reassignment, workflow transition execution, durable workflow records, audit-backed state changes, live database access, and production behavior.

## Safe fallback

Keep workflow transitions as synthetic labels and preview rows only.
