# SPEC_GAP-1105: M07 DB Generated Control Freshness

Area: M07 PreVisit / generated controls

Source artifacts: Run spec index and contracts checks.

Missing or conflicting detail: Generated docs must remain fresh.

Safe fallback: Option 1. Keep `generatedSpecGaps` at zero.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
