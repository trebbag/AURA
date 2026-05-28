# SPEC_GAP-1083: M07 DB AuditRef Blocker

Area: M07 PreVisit / audit

Source artifacts: Document audit persistence as blocked.

Missing or conflicting detail: The current envelope uses `auditRef: not_persisted` only.

Safe fallback: Option 1. Do not create audit/access-log records.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
