# SPEC_GAP-1098: M07 DB No Clinical Billing Action

Area: M07 PreVisit / healthcare safety

Source artifacts: Document clinical, billing, coding, claim, and medical-necessity actions as blocked.

Missing or conflicting detail: Task state readiness cannot imply regulated product decisions.

Safe fallback: Option 1. Keep healthcare action flags false.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
