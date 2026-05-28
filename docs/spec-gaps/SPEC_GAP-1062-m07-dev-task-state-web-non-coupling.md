# SPEC_GAP-1062: M07 Dev Task-State Web Non-Coupling

Area: M07 PreVisit / web integration boundary

Source artifacts: M07 product UI and process-local task-state runtime foundation.

Missing or conflicting detail: The web UI should not start calling the dev listener in this tranche.

Safe fallback: Option 1. Keep the browser using local state and expose only static runtime availability labels.

Status: Resolved with Option 1. No browser network call is added.
