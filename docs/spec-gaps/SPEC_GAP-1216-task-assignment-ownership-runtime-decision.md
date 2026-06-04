# SPEC_GAP-1216: Task Assignment and Ownership Runtime Decision

Status: Resolved

## Area

Production readiness queue item 124.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `packages/workflows/src/index.mjs`

## Gap

Task assignment and ownership runtime requires tenant/site guardrails, owner role binding, reassignment semantics, due-window validation, RBAC enforcement, audit persistence, rollback behavior, and workflow state mutation. Current workflow/task state remains synthetic and non-production.

## Decision

Option 1 is selected: task assignment and ownership runtime decision metadata only.

The work may record prerequisites and future gates, but it must not persist owner assignment or mutate workflow tasks.

## Safe Fallback

Keep assignment and ownership as synthetic display labels and blocked runtime evidence.

## Blocked Runtime Behavior

No assignment mutation, reassignment mutation, workflow task update, RBAC enforcement, database write, audit write, notification, event emission, workflow routing, patient message, clinical/billing action, or production behavior is authorized.
