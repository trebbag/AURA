# SPEC_GAP-1080: M07 DB Confidence Score Blocker

Area: M07 PreVisit / scoring

Source artifacts: Document `confidence_score` as blocked for runtime use.

Missing or conflicting detail: No real readiness scoring or confidence computation is authorized.

Safe fallback: Option 1. Do not populate confidence scores.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
