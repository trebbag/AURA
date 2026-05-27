# SPEC_GAP-0998: M07 Unknown Task-Key Error Policy

Area: M07 PreVisit / PHI-safe errors

Source artifacts: M07 task-state runtime policy.

Missing or conflicting detail: Unknown task-key behavior was not defined.

Safe fallback: Option 1. Return `M07_TASK_STATE_UNKNOWN_TASK_KEY` or `M07_TASK_STATE_TASK_KEY_REQUIRED` without raw-value echo.

Status: Resolved with Option 1. Unknown input never creates inferred task records.
