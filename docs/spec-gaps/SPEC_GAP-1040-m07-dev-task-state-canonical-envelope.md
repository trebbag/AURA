# SPEC_GAP-1040: M07 Dev Task-State Canonical Envelope

Area: M07 PreVisit / response envelope

Source artifacts: AURA canonical API envelope and M07 process-local runtime foundation.

Missing or conflicting detail: The dev listener needed to preserve canonical response fields.

Safe fallback: Option 1. Return `requestId`, `tenantId`, `data`, `warnings`, `errors`, `auditRef`, and `permissions`.

Status: Resolved with Option 1. `auditRef` remains `not_persisted`.
