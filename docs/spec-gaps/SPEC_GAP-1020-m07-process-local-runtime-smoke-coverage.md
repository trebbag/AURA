# SPEC_GAP-1020: M07 Process-Local Runtime Smoke Coverage

Area: M07 PreVisit / QA

Source artifacts: API and web smoke suites.

Missing or conflicting detail: The new import-only runtime required deterministic smoke coverage.

Safe fallback: Option 1. Add API and web smoke assertions for handlers, envelopes, idempotency, unknown input, and safety flags.

Status: Resolved with Option 1. Coverage is smoke-level and does not add live E2E API behavior.
