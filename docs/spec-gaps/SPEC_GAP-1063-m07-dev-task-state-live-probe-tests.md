# SPEC_GAP-1063: M07 Dev Task-State Live Probe Tests

Area: M07 PreVisit / test coverage

Source artifacts: Existing API dev listener smoke tests.

Missing or conflicting detail: Live listener probe expectations were not defined.

Safe fallback: Option 1. Add local ephemeral-port probes for read, mark-reviewed, reset, and negative paths.

Status: Resolved with Option 1. Tests must close the listener and leave no server running.
