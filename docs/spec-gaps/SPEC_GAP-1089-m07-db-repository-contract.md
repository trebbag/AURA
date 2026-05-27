# SPEC_GAP-1089: M07 DB Repository Contract

Area: M07 PreVisit / repository contract

Source artifacts: Define future repository method labels for read, mark reviewed, and reset.

Missing or conflicting detail: A contract label is not an implementation.

Safe fallback: Option 1. Keep callable repository methods empty.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
