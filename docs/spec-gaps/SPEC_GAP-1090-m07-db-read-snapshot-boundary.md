# SPEC_GAP-1090: M07 DB Read Snapshot Boundary

Area: M07 PreVisit / future read snapshot

Source artifacts: Document future read snapshot as blocked until database policy is approved.

Missing or conflicting detail: The current read snapshot is process-local only.

Safe fallback: Option 1. Do not read from a database.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
