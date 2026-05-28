# SPEC_GAP-1077: M07 DB User Owner Blocker

Area: M07 PreVisit / owner identity

Source artifacts: Document user ID mapping for owner and reviewer fields as blocked.

Missing or conflicting detail: Current role labels are visible scaffolding and not resolved users.

Safe fallback: Option 1. Keep user mapping blocked.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
