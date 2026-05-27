# SPEC_GAP-1087: M07 DB Connection Secret Blocker

Area: M07 PreVisit / database connection

Source artifacts: Document connection and secret handling as blocked.

Missing or conflicting detail: No database connection string or secret policy is approved for this slice.

Safe fallback: Option 1. Do not add database clients or secret reads.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
