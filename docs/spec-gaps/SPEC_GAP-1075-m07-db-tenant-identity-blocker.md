# SPEC_GAP-1075: M07 DB Tenant Identity Blocker

Area: M07 PreVisit / tenant isolation

Source artifacts: Document tenant identity as a blocker before any database persistence.

Missing or conflicting detail: Current runtime accepts tenant labels only and does not resolve tenant UUIDs.

Safe fallback: Option 1. Keep tenant mapping blocked.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
