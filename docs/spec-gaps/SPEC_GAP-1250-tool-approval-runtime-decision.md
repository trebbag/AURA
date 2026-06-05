# SPEC_GAP-1250: Tool Approval Runtime Decision

Status: Resolved

## Area

Production readiness queue item 158.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Tool approval runtime requires a tool registry, dry-run behavior, approver permissions, audit persistence, external-action boundaries, denial states, and rollback policy. Current source artifacts do not authorize tool execution or approvals.

## Decision

Option 1 is selected: Tool approval runtime decision metadata only.

The work may define prerequisites and future gates, but it must not approve tools, execute tools, call external systems, or persist approval records.

## Safe Fallback

Keep tool approval runtime as blocked AI/security readiness evidence.

## Blocked Runtime Behavior

No tool approval execution, tool call, dry-run execution, external action, model call, RAG retrieval, database write, audit write, event emission, workflow routing, writeback, patient message, clinical/billing action, or production behavior is authorized.
