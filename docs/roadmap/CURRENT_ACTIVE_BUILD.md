# Current Active Build

Status: Review / Import-Only Synthetic Event + Workflow Runtime Foundation

## Active phase

Runtime Transition - Import-Only Synthetic Foundations.

## Current default build unit

One explicit runtime-foundation checkpoint per review cycle.

## Current active task

Import-only synthetic event foundation followed by import-only synthetic M04 workflow foundation.

## Current objective

Close the Level 3 frontend review checkpoint, preserve the synthetic UI/Figma baseline, and add the first runtime-adjacent packages without enabling executable runtime behavior.

## Completed frontend checkpoint

Level 3 module-family visual QA is closed and marked `Done` in `docs/roadmap/BUILD_QUEUE.md` after PR #27 was confirmed green and merged.

This does not mean backend runtime, AI runtime, clinical workflow execution, billing workflow execution, integration runtime, production readiness, or pilot readiness is complete.

## Runtime foundation outputs

- `@aura/events` now includes an import-only synthetic event runtime foundation with a process-local in-memory store, deterministic reset/snapshot behavior, catalog-backed event-name validation, PHI-safe error labels, and canonical response envelopes.
- `@aura/workflows` is a new package for import-only synthetic M04 workflow/task state with process-local runs, tasks, owner labels, due-window labels, queue labels, event correlation labels, PHI-safe error labels, and canonical response envelopes.
- `docs/spec-gaps/SPEC_GAP-1131-import-only-synthetic-event-runtime-foundation.md` authorizes Option 1 for import-only synthetic event state only.
- `docs/spec-gaps/SPEC_GAP-1132-import-only-m04-synthetic-workflow-foundation.md` authorizes Option 1 for import-only synthetic M04 workflow state only.

## Explicitly not active

- HTTP listeners;
- public API routes;
- API client transport;
- database writes;
- durable event storage;
- event bus middleware;
- event producers;
- event consumers;
- dead-letter persistence;
- replay execution;
- workflow workers;
- queue runners;
- schedulers;
- workflow routing;
- audit persistence;
- RBAC/ABAC enforcement;
- EHR/PM writeback;
- payer calls;
- external system calls;
- patient messaging;
- model gateway calls;
- Azure OpenAI calls;
- RAG retrieval;
- prompt execution;
- tool execution;
- agent runs;
- AI output generation;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- production behavior.

## Stop condition

Stop for user review after the import-only event/workflow foundation reaches green local gates and the build ledger/checklist evidence is updated.

Do not start database-backed synthetic task persistence, dev-only API route exposure, event bus middleware, workflow workers, RBAC/audit enforcement, integration runtime, AI runtime, or production hardening until the user reviews this checkpoint and explicitly continues.
