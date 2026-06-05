# SPEC_GAP-1231: HL7/ADT Ingestion Decision

Status: Resolved

## Area

Production readiness queue item 139.

## Source Artifacts

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1_1_PATCHED.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`

## Gap

HL7/ADT ingestion requires feed transport, parser selection, validation, idempotency, quarantine, redaction, tenant/source binding, operational alerting, and event/audit boundaries. Current source artifacts do not authorize an executable ADT feed.

## Decision

Option 1 is selected: HL7/ADT ingestion decision metadata only.

The work may define prerequisites and future gates, but it must not parse live HL7 messages, ingest ADT feeds, quarantine payloads, emit events, write records, or call external systems.

## Safe Fallback

Keep HL7/ADT as blocked integration readiness evidence with future implementation gates.

## Blocked Runtime Behavior

No HL7 parser, feed listener, ADT ingestion, quarantine persistence, event emission, database write, audit write, PHI log, workflow routing, external call, writeback, clinical/billing action, or production behavior is authorized.
