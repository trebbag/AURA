# SPEC_GAP-0992: M07 Import-Only Handler Authorization

Area: M07 PreVisit / synthetic task-state runtime foundation

Source artifacts: `SPEC_GAP-0991`, `apps/api/src/m07-synthetic-task-state-runtime.mjs`, M07 synthetic fixtures.

Missing or conflicting detail: The repository did not define whether task-state handlers could exist without public route exposure.

Safe fallback: Option 1. Add import-only handlers that can be called by tests and review tooling but are not registered in a router.

Status: Resolved with Option 1. No listener, route registration, HTTP exposure, or production behavior is authorized.
