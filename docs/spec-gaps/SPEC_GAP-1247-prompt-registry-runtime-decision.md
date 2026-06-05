# SPEC_GAP-1247: Prompt Registry Runtime Decision

Status: Resolved

## Area

Production readiness queue item 155.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv`

## Gap

Prompt registry runtime requires ownership, versioning, review state, rollback, access controls, audit persistence, unsafe prompt handling, and release policy. Current source artifacts do not authorize registry persistence or prompt execution.

## Decision

Option 1 is selected: Prompt registry runtime decision metadata only.

The work may define prerequisites and future gates, but it must not persist prompt versions, approve prompts, roll back prompts, or execute prompts.

## Safe Fallback

Keep prompt registry behavior as blocked AI governance readiness evidence.

## Blocked Runtime Behavior

No prompt persistence, prompt approval, prompt rollback, prompt execution, model call, RAG retrieval, tool execution, database write, audit write, event emission, workflow routing, AI output, clinical/billing action, or production behavior is authorized.
