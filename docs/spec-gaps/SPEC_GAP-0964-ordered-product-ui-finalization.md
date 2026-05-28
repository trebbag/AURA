# SPEC_GAP-0964: Ordered Product UI Finalization

## Status

Resolved — Option 1 selected on 2026-05-26.

## Area / Module

- Modules: M07 AURA PreVisit, M08 AURA FrontDesk, M16 AURA Rooming, M17 AURA NP Cockpit, M04 AURA Work, M03 AURA Readiness Graph
- Screens: five existing source-backed routes per module, thirty routes total

## Source Artifacts

- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/src/m07-synthetic-previsit-slice.mjs`
- `apps/web/src/synthetic-clinic-day-readiness.mjs`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`
- `apps/web/src/work-shells.mjs`

## Missing Or Conflicting Detail

M07, M08, M16, M17, and M03 already have synthetic product-facing surfaces, while M04 remained a source-trace static shell. The next product goal requires finalizing these modules in a specific order and making M04 feel like a Work/task orchestration surface without activating the workflow engine, event fabric, task mutation, audit persistence, or live integrations.

## Why Codex Cannot Decide Beyond This

The repository does not authorize real task creation, task assignment, task completion, workflow execution, workflow routing, SLA evaluation, escalation routing, event emission, dead-letter creation, replay, audit persistence, API calls, database writes, writeback, patient messaging, clinical actions, billing actions, infection-control actions, or AI behavior for this tranche.

## Safe Implementation Fallback

Use synthetic in-memory product UI only:

- preserve M07 as the product-quality reference;
- finalize M08, M16, M17, and M03 product surfaces with smoke evidence;
- replace only M04's primary presentation with a synthetic Work product surface;
- retain source/spec traceability in a collapsed developer drawer;
- keep all high-risk controls disabled and non-executable;
- add deterministic smoke checks for the thirty-route ordered finalization set.

## Decision Options

1. Synthetic product UI finalization only, with M04 Work visibility labels and all runtime side effects disabled.
2. Continue static source-trace shells for M04.
3. Activate executable task/workflow/event runtime behavior.

## Recommended Option

Option 1.

## Resolution

Option 1 implemented. M04 now renders a synthetic Work/task orchestration product surface across all five source-backed routes, and the ordered M07, M08, M16, M17, M04, and M03 product-finalization set is covered by smoke assertions.

Runtime side effects remain disabled: no API calls, task mutation, workflow execution, workflow routing, event emission, dead-letter creation, replay, audit persistence, database access, writeback, patient messaging, AI behavior, clinical decisioning, billing/coding/claim action, or infection-control automation.
