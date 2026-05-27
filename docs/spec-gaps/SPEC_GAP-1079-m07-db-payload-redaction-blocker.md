# SPEC_GAP-1079: M07 DB Payload Redaction Blocker

Area: M07 PreVisit / payload JSON

Source artifacts: Document payload and metadata JSON redaction requirements.

Missing or conflicting detail: No policy authorizes storing raw payloads, clinical text, billing text, or identifiers.

Safe fallback: Option 1. Keep payload mapping blocked pending redaction policy.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
