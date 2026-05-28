# SPEC_GAP-1076: M07 DB Patient Visit ID Blocker

Area: M07 PreVisit / patient and visit identity

Source artifacts: Document patient, appointment, and visit UUID mapping as blocked.

Missing or conflicting detail: Synthetic UI intentionally avoids PHI-like and patient-like identifiers.

Safe fallback: Option 1. Do not map synthetic labels to patient/visit IDs.

Status: Resolved with Option 1. Spree 1071-1110 records M07 database persistence readiness only; no database client, SQL migration, repository adapter, durable read/write, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior is implemented.
