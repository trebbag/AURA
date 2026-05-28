# SPEC_GAP-1016: M07 Task-State PHI Redaction Policy

Area: M07 PreVisit / privacy

Source artifacts: AGENTS privacy boundary and M07 task-state runtime tests.

Missing or conflicting detail: Process-local runtime output needed explicit PHI redaction expectations.

Safe fallback: Option 1. Emit only synthetic task keys, role labels, source labels, counts, and PHI-safe errors.

Status: Resolved with Option 1. Raw patient-like, clinical, billing, secret, token, and payload values are never echoed.
