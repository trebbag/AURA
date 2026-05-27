# SPEC_GAP-1078: M07 DB Status State Mapping Preview

Area: M07 PreVisit / status mapping

Source artifacts: Preview `status`, `state`, and `human_review_status` mappings as labels only.

Missing or conflicting detail: No durable state transition policy is approved.

Safe fallback: Option 1. Keep status mapping non-executable.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
