# SPEC_GAP-1132 - Import-only M04 synthetic workflow foundation

## Status
Resolved with Option 1.

## Area / Module
M04 AURA Work / workflow runtime foundation

## Source Artifacts
- `AGENTS.md`
- `docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `packages/events/src/index.mjs`

## Missing Or Conflicting Detail
The source artifacts define M04 workflow/task tables, M04 event names, and future workflow ownership, but they do not authorize workflow workers, queue runners, scheduling, Temporal runtime, database persistence, event consumption, task routing side effects, audit persistence, API exposure, or product behavior.

## Why Codex Cannot Decide
Executable workflow routing affects clinical, billing, infection-control, patient communication, audit, authorization, and integration safety. Codex cannot infer routing policies, retries, worker semantics, persistence, or high-risk human-approval behavior from the existing source artifacts.

## Safe Implementation Fallback
Implement Option 1 only: an import-only, process-local, synthetic M04 workflow foundation for review and tests. It may model synthetic workflow definitions, runs, tasks, assignments, outcomes, owner role labels, due-window labels, queue labels, source references, and disabled behavior flags.

## Decision Options
1. Option 1: Import-only synthetic process-local M04 workflow foundation. No worker, queue runner, scheduler, database, event consumption, audit persistence, external calls, or product behavior.
2. Option 2: Workflow decision packet only. Defer all code changes.
3. Option 3: Executable workflow routing. This is blocked pending persistence, authorization, audit, idempotency, event-consumption, retry, healthcare-safety, and human-approval decisions.

## Selected Option
Option 1.

## Implementation Boundary
This SPEC_GAP authorizes only importable package helpers and process-local synthetic state. It must not start workers, route real workflows, schedule jobs, consume events, emit events, access databases, persist workflow/task records, create audit records, expose APIs, call external systems, perform writeback, send patient messages, execute AI, perform clinical/billing/infection-control behavior, or enable production behavior.
