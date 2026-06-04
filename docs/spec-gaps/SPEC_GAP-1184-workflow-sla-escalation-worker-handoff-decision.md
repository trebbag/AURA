# SPEC_GAP-1184: Workflow SLA, Escalation, and Worker Handoff Decision

Status: Resolved

## Area

Runtime transition checkpoint 93: workflow SLA, escalation, and worker handoff boundary before executable queue/scheduler behavior.

## Source artifacts

- `AGENTS.md`
- `docs/roadmap/COMMERCIAL_READINESS_MASTER_PLAN.md`
- `docs/spec-gaps/SPEC_GAP-1172-workflow-worker-activation-decision.md`
- `docs/spec-gaps/SPEC_GAP-1182-level-6-workflow-runtime-readiness-decision.md`

## Gap

The repo does not yet define executable SLA timers, escalation routing, worker handoff, queue runner start, scheduler start, retry policy, dead-letter relationship, audit policy, or operations safety review.

## Decision

Option 1 is selected: metadata-only SLA, escalation, and worker handoff packet.

Blocked in this tranche: SLA timer execution, escalation routing, queue runners, schedulers, workflow workers, event-driven advancement, audit persistence, patient messaging, writeback, clinical/billing behavior, and production behavior.

## Safe fallback

Keep SLA, escalation, and worker handoff as future-review labels only.
