# SPEC_GAP-0037: M23 Copilot Event Name Divergence

Status: resolved

Area/module: M23 - AURA Copilot: AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation

Source artifacts:

- `docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`
- `docs/generated/spec-index.md`
- `packages/contracts/src/generated/spec-contracts.mjs`

Missing or conflicting detail:

- The generated contract/module/event-catalog event names for M23 are `ai.task.requested`, `ai.output.generated`, `ai.review.required`, `ai.output.approved`, and `model.evaluation.failed`.
- Frontend requirement `FR-M23-07` names `ai.invocation.started`, `ai.output.generated`, `ai.review.required`, `ai.output.approved`, `ai.output.rejected`, `prompt.version.changed`, and `model.drift.detected`.
- The QA specification M23 events section names `ai.requested`, `ai.context_built`, `ai.output_generated`, `ai.review_required`, `ai.output_approved`, `ai.output_rejected`, `ai.eval_failed`, `m23.state_changed`, and `m23.human_approval_required`.

Why Codex cannot decide:

Event naming affects event payload validation, producer/consumer wiring, idempotency, audit correlation, AI safety evidence, and downstream workflow behavior. Selecting one event vocabulary would invent product behavior and could create incompatible event contracts.

Safe implementation fallback:

Keep M23 Copilot runtime shells static and draft-only. Expose generated event names as traceability metadata only. Do not emit events, validate event payloads, run producers/consumers, persist audit events, execute tools, run agents, generate AI output, write back, or route workflows until the canonical M23 event vocabulary is resolved.

Recommended decision options:

1. Keep the generated event catalog as canonical and update frontend/QA text to match `ai.task.requested`, `ai.output.generated`, `ai.review.required`, `ai.output.approved`, and `model.evaluation.failed`.
2. Expand the event catalog to include the frontend and QA event names, then regenerate contracts and event tests.
3. Create a formal event alias/migration table that maps frontend/QA names to canonical event-catalog names before any event implementation.

Recommended option:

Option 1 for the next controlled build step, because the generated event catalog is the current contract source used by the indexer, contracts package, and runtime shell metadata.

## Resolution
Resolved by user decision on 2026-05-17. Option 1 is adopted with additive semantic preservation: generated event catalog and generated contract names are canonical, earlier QA/frontend names are deprecated legacy aliases, and new runtime code must emit and consume canonical events only. Canonical events for this module are `ai.task.requested`, `ai.invocation.started`, `ai.context.built`, `ai.output.generated`, `ai.review.required`, `ai.output.approved`, `ai.output.rejected`, `ai.action.approval.required`, `ai.tool.call.requested`, `ai.tool.call.completed`, `prompt.version.changed`, `model.drift.detected`, `model.evaluation.failed`, `ai.safety.blocked`, and `ai.state.changed`. Legacy aliases may appear only in alias tables, migration documentation, or static-test fixtures. Dual emission is not allowed. Event-driven behavior remains disabled until frontend specification, QA specification, event catalog, generated contracts, module registry, OpenAPI references, tests, and build ledger all use the canonical list.
