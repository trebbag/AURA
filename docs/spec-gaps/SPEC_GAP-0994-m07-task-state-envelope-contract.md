# SPEC_GAP-0994: M07 Task-State Envelope Contract

Area: M07 PreVisit / API-style synthetic task-state runtime

Source artifacts: `apiResponseEnvelopeContract`, OpenAPI envelope precedent, M07 task-state runtime.

Missing or conflicting detail: No M07 task-state-specific runtime envelope existed.

Safe fallback: Option 1. Use canonical envelope fields: `requestId`, `tenantId`, `data`, `warnings`, `errors`, `auditRef`, `permissions`.

Status: Resolved with Option 1. Envelope serialization remains import-only and PHI-safe.
