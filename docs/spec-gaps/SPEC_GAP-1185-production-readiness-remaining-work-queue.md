# SPEC_GAP-1185: Production Readiness Remaining Work Queue

Status: Resolved

## Area

Roadmap / production readiness sequencing after runtime transition checkpoints 84-93.

## Source Artifacts

- `AGENTS.md`
- `docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md`
- `docs/roadmap/BUILD_QUEUE.md`
- `docs/roadmap/CURRENT_ACTIVE_BUILD.md`
- `docs/roadmap/COMMERCIAL_READINESS_MASTER_PLAN.md`
- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/generated/build-ledger.md`

## Gap

The repository had completed synthetic UI, Figma/design, frontend hardening, import-only synthetic runtime foundations, dev-only synthetic runtime pilots, and runtime-transition decision checkpoints through 84-93, but it did not contain a single source-backed queue from the current state to production readiness.

Without an explicit remaining-work queue, future work could accidentally skip required decisions for identity, RBAC, audit, database persistence, workflow runtime, event runtime, integrations, AI governance, clinical/revenue safety, operations, pilot readiness, production deployment, or go-live authorization.

## Decision

Option 1 is selected: create a roadmap-level production readiness work queue.

The queue may enumerate all remaining work tasks from the current checkpoint through production launch. The queue does not authorize executable runtime behavior by itself.

Future executable work still requires child SPEC_GAPs or implementation decisions for:

- live database access and SQL migrations;
- production API route/listener exposure;
- identity-provider integration;
- token/session validation;
- RBAC/ABAC enforcement;
- denied-action runtime behavior;
- audit/access-log persistence;
- workflow workers, queue runners, schedulers, task mutation, SLA timers, and escalation routing;
- event bus producers/consumers, durable event storage, dead-letter, replay, and event-to-workflow advancement;
- SMART/FHIR, HL7, payer, messaging, payment, RTLS, and EHR/PM writeback integrations;
- AI model gateway, RAG, prompts, tools, evaluations, and governance;
- clinical, billing, coding, claims, orders, medical necessity, infection-control, patient communication, supervision, quality, and revenue-integrity behavior;
- production deployment, observability, backup/restore, disaster recovery, incident response, legal/compliance, pilot, and launch authorization.

## Safe Fallback

Keep all production readiness rows as `Queued` planning tasks until each row receives source-backed implementation detail, tests, QA/healthcare-safety review, and any required human signoff.

## Blocked Runtime Behavior

This SPEC_GAP does not authorize:

- real PHI;
- live production data;
- API calls;
- event emission or consumption;
- database reads or writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- RTLS live ingestion;
- patient messaging;
- AI execution;
- clinical order creation;
- diagnosis finalization;
- coding finalization;
- charge finalization;
- claim submission;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- billing-readiness runtime behavior;
- production deployment;
- production launch.

## Acceptance Criteria

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md` exists and includes all remaining production-readiness work areas.
- `docs/roadmap/BUILD_QUEUE.md` references the production-readiness queue after checkpoint 93.
- `docs/roadmap/AURA_CLINICOS_MASTER_BUILD_PLAN.md` identifies the production-readiness queue as the remaining-work control.
- `docs/generated/build-ledger.md` records that this is roadmap/control evidence only.
- No runtime implementation is added.

## Selected Option

Option 1: roadmap-level queue and future child SPEC_GAP discipline.
