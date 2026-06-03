# SPEC_GAP-1134: M04 Dev-Only Synthetic Workflow-State Route Exposure

Status: resolved

## Area / Module

- M04 AURA Work
- `@aura/workflows`
- Dev-only synthetic runtime route exposure

## Source Artifacts Reviewed

- `AGENTS.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_definition`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_run`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M04`
- `packages/workflows/src/index.mjs`

## Missing / Conflicting Detail

The new M04 workflow package is import-only and process-local. It has no public API route, no listener, no database persistence, no worker, no event bus, no audit persistence, and no workflow routing.

The user approved a narrow dev-only API route exposure decision for synthetic runtime state, but production HTTP exposure, real workflow runtime behavior, event consumption/emission, auth/RBAC enforcement, audit persistence, database writes, EHR/PM writeback, payer calls, patient messaging, AI execution, and clinical/billing/infection-control behavior remain forbidden.

## Why Codex Cannot Decide More

Any production route, durable workflow persistence, event-driven workflow advancement, RBAC/audit enforcement, or workflow engine execution would require additional source-backed runtime and compliance decisions.

## Safe Implementation Fallback

Expose only an explicitly started localhost dev listener for M04 synthetic workflow-state preview requests. The listener must be safe to import without starting a server, must bind only to localhost when explicitly started, must accept labels only, must return canonical envelopes, and must reject unknown routes, unsupported methods, unsupported fields, unsafe task/workflow keys, and query/body misuse without raw-value echo.

## Decision Options

1. Add a localhost-only, explicitly started dev listener for M04 synthetic workflow state.
2. Keep M04 workflow state import-only with no dev listener.
3. Expose a production or app-facing API route.

## Recommended Option

Option 1.

This gives reviewers a narrow runtime-state inspection path while preserving all production, persistence, event, workflow, and healthcare-safety boundaries.

## Resolution

Approved Option 1:

- Add one dev-only route descriptor for `/__aura/dev/m04/synthetic-workflow-state`.
- Allow only `GET`, `POST`, and `DELETE`.
- Allow only synthetic workflow actions already supported by `@aura/workflows`.
- The route is available only when the dev listener is explicitly started.
- The route is not a production API, not a cloud listener, not an app client route, and not a workflow engine.
- No PHI, database writes, audit persistence, event emission, event consumption, workflow routing, EHR/PM writeback, payer calls, patient messaging, AI execution, clinical behavior, billing behavior, infection-control behavior, or production behavior is authorized.
