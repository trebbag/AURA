# SPEC_GAP-0999: M07 Unsupported Action Error Policy

Area: M07 PreVisit / PHI-safe errors

Source artifacts: M07 task-state runtime policy.

Missing or conflicting detail: Unsupported action behavior was not defined.

Safe fallback: Option 1. Return `M07_TASK_STATE_UNSUPPORTED_ACTION` without echoing the requested action.

Status: Resolved with Option 1. Unsupported actions do not execute fallbacks or product behavior.
