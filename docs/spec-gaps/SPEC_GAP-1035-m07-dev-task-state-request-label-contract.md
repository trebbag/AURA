# SPEC_GAP-1035: M07 Dev Task-State Request Label Contract

Area: M07 PreVisit / request labels

Source artifacts: `m07SyntheticTaskStateRuntimePolicy.allowedRequestLabels`.

Missing or conflicting detail: The dev listener needs a narrow body shape for synthetic review requests.

Safe fallback: Option 1. Accept only `taskKey`, `action`, `requestId`, `tenantLabel`, `actorRoleLabel`, and `clientStateVersion`.

Status: Resolved with Option 1. Unsupported fields are rejected without raw-value echo.
