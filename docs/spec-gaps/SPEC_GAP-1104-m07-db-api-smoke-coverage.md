# SPEC_GAP-1104: M07 DB API Smoke Coverage

Area: M07 PreVisit / API tests

Source artifacts: Add API smoke checks for readiness exports.

Missing or conflicting detail: Tests must fail if persistence flags become true.

Safe fallback: Option 1. Assert blockers, field map, and safe redaction.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
