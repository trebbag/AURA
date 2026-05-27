# SPEC_GAP-1038: M07 Dev Task-State Unknown Route Policy

Area: M07 PreVisit / negative paths

Source artifacts: Existing dev listener unknown-route behavior.

Missing or conflicting detail: Unknown dev task-state route behavior was not defined.

Safe fallback: Option 1. Return 404 with safe error labels and no raw path echo.

Status: Resolved with Option 1. Unknown route segments remain redacted.
