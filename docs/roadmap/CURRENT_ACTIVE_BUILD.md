# Current Active Build

Status: Review for cross-module synthetic UI handoff refresh

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

None. The synthetic full-module product UI queue is complete through M34 Developer Platform.

## Current objective

Complete a review-only cross-module synthetic UI handoff refresh before starting any runtime phase.

The latest completed module is M34 - AURA Developer Platform.

The current review-only handoff checkpoint refreshed:

- `docs/design-handoff/product-brief.md`
- `docs/design-handoff/figma-prompt.md`
- `docs/design-handoff/synthetic-full-module-ui-review-pack.md`

## Completed product UI queue

All 36 source-backed AURA ClinicOS modules are marked `Done` in `docs/roadmap/BUILD_QUEUE.md`:

- Phase 1 Product UI Recovery and early operations modules.
- Phase 2 revenue, quality, care-management, charge, value, and intelligence modules.
- Phase 3 flow, infection, physical operations, and resilience modules.
- Phase 4 patient, virtual care, Copilot UI, and AI governance modules.
- Phase 5 admin, trust, integration, data, rules, excellence, playbooks, specialty, supervision, and developer platform modules.

## Current review result

M34 Developer Platform is complete as a synthetic full-module product UI and was marked `Done` after user approval to continue the work plan.

## Required next decision

A later explicit roadmap update is required before Codex starts any runtime phase or broad implementation phase.

Safe next planning options include:

- a cross-module synthetic UI review and Figma handoff refresh;
- a design-system consolidation pass;
- accessibility and responsive polish across the 36 modules;
- a runtime decision packet for one narrow behavior area;
- a demo database decision packet;
- RBAC/audit runtime planning;
- pilot-readiness packaging.

## Forbidden runtime actions remain blocked

- API calls;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- patient messaging;
- payer calls;
- live RTLS;
- AI execution;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- production behavior.

## Stop condition

Stop for user review. Do not start runtime activation, backend persistence, API wiring, event runtime, database work, AI runtime, or a new implementation phase until the user gives an explicit next-phase instruction.
