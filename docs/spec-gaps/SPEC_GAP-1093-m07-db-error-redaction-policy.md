# SPEC_GAP-1093: M07 DB Error Redaction Policy

Area: M07 PreVisit / error redaction

Source artifacts: Require PHI-safe labels for unknown persistence inputs.

Missing or conflicting detail: Unknown inputs may include sensitive or raw values.

Safe fallback: Option 1. Return unknown labels without raw echo.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
