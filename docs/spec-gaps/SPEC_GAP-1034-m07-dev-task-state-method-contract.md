# SPEC_GAP-1034: M07 Dev Task-State Method Contract

Area: M07 PreVisit / method contract

Source artifacts: M07 process-local task-state allowed actions.

Missing or conflicting detail: HTTP method mapping was not defined for the synthetic task-state actions.

Safe fallback: Option 1. Map `GET` to `read_snapshot`, `POST` to label-only action requests, and `DELETE` to `reset_synthetic_state`.

Status: Resolved with Option 1. Unsupported methods fail with PHI-safe errors.
