# SPEC_GAP-1091: M07 DB Mark Reviewed Boundary

Area: M07 PreVisit / future mark reviewed

Source artifacts: Document future mark-reviewed persistence as blocked.

Missing or conflicting detail: Durable writes require tenant/auth/audit/idempotency decisions.

Safe fallback: Option 1. Keep mark reviewed process-local in current runtime.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
