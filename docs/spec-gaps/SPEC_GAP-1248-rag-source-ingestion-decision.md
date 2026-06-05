# SPEC_GAP-1248: RAG Source Ingestion Decision

Status: Resolved

## Area

Production readiness queue item 156.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1_1_PATCHED.sql`

## Gap

RAG source ingestion requires approved corpus policy, access filtering, freshness, attribution, source retention, indexing boundaries, PHI/secret exclusion, audit policy, and evaluation coverage. Current source artifacts do not authorize RAG ingestion.

## Decision

Option 1 is selected: RAG source ingestion decision metadata only.

The work may define prerequisites and future gates, but it must not ingest sources, index documents, retrieve context, or call models.

## Safe Fallback

Keep RAG source ingestion as blocked AI/data/privacy readiness evidence.

## Blocked Runtime Behavior

No corpus ingestion, indexing, vectorization, RAG retrieval, access-filter runtime, model call, database write, audit write, event emission, workflow routing, AI output, PHI processing, clinical/billing action, or production behavior is authorized.
