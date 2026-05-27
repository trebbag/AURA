# SPEC_GAP-0995: M07 Task-State Request Label Contract

Area: M07 PreVisit / request metadata

Source artifacts: M07 synthetic task-state runtime policy.

Missing or conflicting detail: Allowed request fields were not defined for process-local task-state handlers.

Safe fallback: Option 1. Allow only `taskKey`, `action`, optional `requestId`, `tenantLabel`, `actorRoleLabel`, and `clientStateVersion`.

Status: Resolved with Option 1. Raw unsupported fields are ignored and not echoed.
