# SPEC_GAP-1240: Data Platform Decision

Status: Resolved

## Area

Production readiness queue item 148.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1_1_PATCHED.sql`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`

## Gap

The data platform requires warehouse/lake/graph/search architecture, lineage, tenant isolation, retention, data quality, access controls, and migration policy. Current source artifacts do not authorize a data platform runtime.

## Decision

Option 1 is selected: Data platform decision metadata only.

The work may define prerequisites and future gates, but it must not start warehouse, lake, graph, search, or database platform runtime.

## Safe Fallback

Keep data platform work as blocked architecture readiness evidence with future platform decisions.

## Blocked Runtime Behavior

No warehouse runtime, lake runtime, graph runtime, search runtime, database access, ingestion job, lineage publication, audit write, event emission, workflow routing, external call, PHI processing, or production behavior is authorized.
