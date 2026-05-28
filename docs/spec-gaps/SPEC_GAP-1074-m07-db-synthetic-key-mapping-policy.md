# SPEC_GAP-1074: M07 DB Synthetic Key Mapping Policy

Area: M07 PreVisit / synthetic task keys

Source artifacts: Map process-local synthetic task keys to future persistence labels.

Missing or conflicting detail: Synthetic task keys are not durable patient, appointment, visit, or external identifiers.

Safe fallback: Option 1. Keep task keys as fixture labels only.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
