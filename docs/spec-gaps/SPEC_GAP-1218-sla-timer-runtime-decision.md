# SPEC_GAP-1218: SLA Timer Runtime Decision

Status: Resolved

## Area

Production readiness queue item 126.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/workflows/src/index.mjs`

## Gap

SLA timer runtime requires an authoritative time source, drift policy, pause/stop rules, tenant/site isolation, worker scheduling, retry behavior, audit persistence, and escalation preconditions. Current timer values are synthetic labels only.

## Decision

Option 1 is selected: SLA timer runtime decision metadata only.

The work may document timer prerequisites and future gates, but it must not start timers, pause timers, stop timers, schedule jobs, or trigger escalation.

## Safe Fallback

Keep SLA values as synthetic due-window labels and blocked runtime evidence.

## Blocked Runtime Behavior

No timer execution, scheduler registration, queue runner, escalation, database write, audit write, event emission, workflow routing, notification, patient message, clinical/billing action, or production behavior is authorized.
