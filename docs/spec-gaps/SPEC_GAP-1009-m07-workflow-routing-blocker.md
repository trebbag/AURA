# SPEC_GAP-1009: M07 Workflow Routing Blocker

Area: M07 PreVisit / workflow routing

Source artifacts: M04 workflow blockers and M07 task-state runtime policy.

Missing or conflicting detail: Workflow engine semantics are not authorized.

Safe fallback: Option 1. Keep task-state transitions local to the import-only synthetic store.

Status: Resolved with Option 1. No workflow run, routing, escalation, replay, or queue mutation is implemented.
