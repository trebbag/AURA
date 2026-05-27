# SPEC_GAP-1001: M07 Idempotent Mark-Reviewed Contract

Area: M07 PreVisit / process-local task-state mutation

Source artifacts: M07 task-state runtime policy.

Missing or conflicting detail: Repeated local review behavior was not defined.

Safe fallback: Option 1. Repeated `mark_reviewed` for the same task remains idempotent and creates no duplicate records.

Status: Resolved with Option 1. The runtime updates only the single recognized synthetic task state.
