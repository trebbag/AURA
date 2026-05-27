# SPEC_GAP-1041: M07 Dev Task-State Read Snapshot

Area: M07 PreVisit / read snapshot

Source artifacts: `handleM07SyntheticTaskStateRequest`.

Missing or conflicting detail: HTTP read semantics for process-local task state were not defined.

Safe fallback: Option 1. `GET` returns the synthetic process-local snapshot.

Status: Resolved with Option 1. The response contains only synthetic task labels, counts, and source labels.
