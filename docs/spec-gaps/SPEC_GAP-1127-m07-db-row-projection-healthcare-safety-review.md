# SPEC_GAP-1127: M07 DB Row Projection Healthcare Safety Review

Area: M07 PreVisit / database row projection preview

Source artifacts: Prove no diagnosis, order, coding, charge, claim, medical-necessity, infection-control, patient-message, or AI action.

Missing or conflicting detail: The repository still lacks approved tenant identity, patient/visit identity, user mapping, auth/RBAC, audit persistence, idempotency, transaction rollback, payload redaction, database connection, and migration/test harness decisions for durable persistence.

Safe fallback: Option 1. Emit PHI-safe candidate row labels only and keep every database, audit, event, workflow, writeback, clinical, billing, infection-control, AI, and production behavior disabled.

Status: Resolved with Option 1. Spree 1111-1130 implements a non-persistent row projection preview only; no SQL statement generation, database client, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
