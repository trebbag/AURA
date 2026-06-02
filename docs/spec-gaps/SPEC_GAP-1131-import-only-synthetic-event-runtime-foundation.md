# SPEC_GAP-1131 - Import-only synthetic event runtime foundation

## Status
Resolved with Option 1.

## Area / Module
Event runtime / `@aura/events`

## Source Artifacts
- `AGENTS.md`
- `docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`
- `packages/events/src/index.mjs`

## Missing Or Conflicting Detail
The source artifacts define event names, event schemas, runtime blockers, event storage tables, dead-letter tables, and future event-bus ownership, but they do not authorize public event emission, event consumption, event-bus middleware, database persistence, audit projection, replay, dead-letter creation, workflow routing, external transport, or product behavior.

## Why Codex Cannot Decide
Executable event runtime behavior affects privacy, auditability, idempotency, integration safety, workflow routing, and healthcare safety. Codex cannot infer storage, audit, replay, or external-transport rules from metadata-only scaffolds.

## Safe Implementation Fallback
Implement Option 1 only: an import-only, process-local, synthetic event runtime foundation that records source-backed event labels in memory for tests and review. Return PHI-safe labels, counts, validation status, source references, and disabled-behavior flags only.

## Decision Options
1. Option 1: Import-only synthetic process-local event runtime foundation. No listeners, no database, no audit persistence, no event bus, no dead letters, no replay, no workflow routing, no external calls, and no product behavior.
2. Option 2: Event runtime decision packet only. Defer all code changes.
3. Option 3: Executable event bus, event persistence, dead-letter, replay, or integration runtime. This is blocked pending storage, audit, idempotency, replay, authorization, and healthcare-safety decisions.

## Selected Option
Option 1.

## Implementation Boundary
This SPEC_GAP authorizes only importable package helpers and process-local synthetic state. It must not expose HTTP endpoints, start listeners, register producers or consumers, emit or consume real events, persist event envelopes, create dead-letter records, replay events, create audit projections, access databases, route workflows, call external systems, perform writeback, send patient messages, execute AI, perform clinical/billing/infection-control behavior, or enable production behavior.
