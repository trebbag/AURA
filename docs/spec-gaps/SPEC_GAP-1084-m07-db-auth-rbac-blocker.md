# SPEC_GAP-1084: M07 DB Auth RBAC Blocker

Area: M07 PreVisit / auth and RBAC

Source artifacts: Document authorization and RBAC as blockers.

Missing or conflicting detail: Visible role scaffolding is not enforcement.

Safe fallback: Option 1. Do not enforce or infer permissions.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
