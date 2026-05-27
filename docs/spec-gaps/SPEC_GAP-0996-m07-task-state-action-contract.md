# SPEC_GAP-0996: M07 Task-State Action Contract

Area: M07 PreVisit / synthetic task-state runtime actions

Source artifacts: M07 synthetic task-state runtime policy.

Missing or conflicting detail: No allowed action set existed for import-only task-state handlers.

Safe fallback: Option 1. Allow only `read_snapshot`, `mark_reviewed`, and `reset_synthetic_state`.

Status: Resolved with Option 1. Completion, assignment, escalation, writeback, messaging, and workflow routing remain blocked.
