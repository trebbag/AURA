# SPEC_GAP-1249: Draft-Only Copilot Runtime Decision

Status: Resolved

## Area

Production readiness queue item 157.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json`

## Gap

Draft-only copilot runtime requires prompt/source attribution, confidence/uncertainty display, refusal behavior, human review, audit boundaries, access filtering, and explicit no-finalization controls. Current source artifacts do not authorize copilot runtime.

## Decision

Option 1 is selected: Draft-only copilot runtime decision metadata only.

The work may define prerequisites and future gates, but it must not generate copilot drafts, call models, retrieve RAG context, or execute tools.

## Safe Fallback

Keep copilot runtime as blocked AI readiness evidence with draft-only and human-review requirements.

## Blocked Runtime Behavior

No copilot response generation, model call, RAG retrieval, prompt execution, tool execution, AI output, patient message, chart summary, diagnosis, order, code, charge, claim, medical-necessity decision, database write, audit write, event emission, workflow routing, or production behavior is authorized.
