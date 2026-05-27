# SPEC_GAP-1000: M07 Reset Synthetic Task-State Contract

Area: M07 PreVisit / process-local store lifecycle

Source artifacts: M07 task-state runtime policy.

Missing or conflicting detail: Reset behavior for the process-local synthetic store was not defined.

Safe fallback: Option 1. Reset the process-local store to the source-backed synthetic initial state.

Status: Resolved with Option 1. Reset does not delete database records because no database is used.
