# SPEC_GAP-1085: M07 DB Idempotency Concurrency Blocker

Area: M07 PreVisit / idempotency

Source artifacts: Document idempotency and `row_version` policy as blocked.

Missing or conflicting detail: No durable concurrency or duplicate-write rules are approved.

Safe fallback: Option 1. Keep idempotency metadata-only.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
