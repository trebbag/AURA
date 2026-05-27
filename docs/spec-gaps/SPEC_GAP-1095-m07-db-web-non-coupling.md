# SPEC_GAP-1095: M07 DB Web Non-Coupling

Area: M07 PreVisit / web boundary

Source artifacts: Confirm the web product UI remains browser-local by default.

Missing or conflicting detail: Database readiness must not add browser network calls.

Safe fallback: Option 1. Keep web runtime indicator metadata-only.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
