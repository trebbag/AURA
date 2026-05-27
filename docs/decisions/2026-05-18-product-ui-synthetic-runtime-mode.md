# Product UI Synthetic Runtime Mode

Status: Approved

## Purpose

AURA ClinicOS must move beyond static source-trace shells into a realistic, high-fidelity product user interface. Static shells are useful for development traceability but do not represent the intended application experience.

This decision authorizes a synthetic product UI mode.

## Decision

Codex may build realistic, interactive, product-grade frontend experiences using synthetic in-memory data only.

This mode may include:
- synthetic patient cards
- synthetic schedules
- synthetic readiness scores
- synthetic task queues
- synthetic huddle issues
- synthetic handoff previews
- synthetic filtering and sorting
- synthetic local state transitions
- synthetic drawer/detail interactions
- synthetic status changes
- synthetic UI-only action logs
- synthetic dev-mode traceability

This mode must not include:
- real PHI
- real patient data
- API calls
- event emission
- event consumption
- database writes
- audit persistence
- workflow routing
- EHR/PM writeback
- payer calls
- RTLS live ingestion
- patient messages
- AI execution
- clinical order creation
- diagnosis finalization
- coding finalization
- charge finalization
- claim submission
- medical necessity decisions
- infection-control room release
- care-program activation
- billing-readiness runtime behavior

## Key distinction

Synthetic UI state is allowed.

Runtime product side effects are not allowed.

A button may update local demo state if:
- the data is synthetic;
- no API is called;
- no event is emitted;
- no database write occurs;
- no external system is touched;
- the UI clearly identifies the action as synthetic/demo/local state.

## Source traceability

Source traceability remains required but must move to:
- developer drawer;
- dev-mode panel;
- footer metadata;
- route debug overlay;
- test output.

It must not be the primary user experience.

## M07 first vertical slice

The first product UI vertical slice is M07 AURA PreVisit.

Implement:
- M07-S01 Pre-Visit Command Center
- M07-S02 Day-before Scrub Board
- M07-S03 Huddle Board
- M07-S04 Readiness Lock Console
- M07-S05 NP Handoff Builder

These screens must look and feel like the real product using synthetic data.

## M07 Product UI Recovery Sprint update

As of the 2026-05-27 M07 Product UI Recovery Sprint, broad static source-trace shell expansion is paused. M07-S01 through M07-S05 are the active product-quality target.

Visible M07 task-review interactions use React in-memory state only. They do not use browser storage, API calls, event emission, database access, writeback, patient messaging, audit persistence, AI execution, or production behavior. Prior task-state runtime-readiness artifacts remain engineering review evidence and do not change this visible product UI boundary.

## Acceptance criteria

M07 product UI is acceptable when:
- the user sees realistic clinic operations rather than a static shell;
- the UI uses synthetic patients from the reference clinic model;
- readiness colors and scores are visible;
- patient cards show tasks, owner, due time, payer/auth/forms/records/quality/care-management/infection status;
- task drawers open;
- huddle issues display;
- NP handoff preview displays;
- local demo actions can update synthetic UI state;
- all runtime side effects remain disabled;
- dev traceability is available but not dominant;
- tests prove no API/event/database/writeback/AI/patient-message behavior occurs.

## Rule for Codex

Do not open a SPEC_GAP simply because a synthetic UI action is interactive.

Open a SPEC_GAP only if the requested behavior would require real runtime side effects, clinical/billing/compliance decisions, external integrations, real PHI, or unapproved workflow logic.
