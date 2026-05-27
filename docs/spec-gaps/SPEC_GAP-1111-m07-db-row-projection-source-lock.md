# SPEC_GAP-1111: M07 DB Row Projection Source Lock

Area: M07 PreVisit / database row projection preview

Source artifacts: Lock `aura.m07_visit_prep_task`, process-local task state, and persistence readiness as sources for row projection preview.

Missing or conflicting detail: The repository still lacks approved tenant identity, patient/visit identity, user mapping, auth/RBAC, audit persistence, idempotency, transaction rollback, payload redaction, database connection, and migration/test harness decisions for durable persistence.

Safe fallback: Option 1. Emit PHI-safe candidate row labels only and keep every database, audit, event, workflow, writeback, clinical, billing, infection-control, AI, and production behavior disabled.

Status: Resolved with Option 1. Spree 1111-1130 implements a non-persistent row projection preview only; no SQL statement generation, database client, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
