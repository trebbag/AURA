# SPEC_GAP-1092: M07 DB Reset Boundary

Area: M07 PreVisit / future reset

Source artifacts: Document reset behavior as blocked for databases.

Missing or conflicting detail: Synthetic reset is process-local and cannot imply destructive database cleanup.

Safe fallback: Option 1. Keep reset process-local only.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
