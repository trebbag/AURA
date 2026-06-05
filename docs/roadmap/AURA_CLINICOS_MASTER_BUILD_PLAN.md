# AURA ClinicOS Master Build Plan

Status: Active source of truth

## Purpose

This file controls the build from the current scaffold state to the full AURA ClinicOS application.

Codex must follow this plan unless a newer approved roadmap file supersedes it.

AURA ClinicOS has completed enough static scaffold work. Static source-trace shells, generated contracts, event metadata, side-effect-free validation, and disabled runtime boundaries remain useful, but they are not the final product UI.

The build must now prioritize full product UI modules using synthetic in-memory data, followed by a Figma baseline, frontend hardening, and later explicitly approved runtime phases.

## Product north star

AURA ClinicOS is a clinic operating system for NP-led, NP-heavy, and physician-owned primary care groups. The first reference implementation is Medicare Advantage/value-based primary care with high AWV, TCM, CCM/APCM, RPM, quality-gap, risk-adjustment, and revenue-cycle upside.

The reference clinic has:
- four NPs per site;
- one MA per NP;
- mostly 30-minute visits;
- one autonomous owner NP;
- three non-autonomous NPs requiring collaborating physician chart review;
- medical director governance;
- all visit types handled by NPs.

The Pre-Visit Operating System is the backbone. Staff prepare the patient before the NP encounter, including clinical readiness, revenue readiness, quality readiness, patient readiness, flow readiness, infection-control readiness, care-management readiness, and NP handoff readiness.

## Current build philosophy

The project has completed enough static scaffold work.

The build must now prioritize product-realistic synthetic UI modules and Figma/design readiness before starting runtime phases.

Static source-trace shells are developer scaffolding. They are not the product.

## Default build unit

The default build unit is now:

**one full module per review cycle**

A full module includes:
- all primary routes/screens for that module;
- module-specific synthetic fixtures;
- local in-memory module state;
- realistic product UI;
- dev trace drawer or footer;
- accessibility structure;
- smoke/unit tests;
- no runtime side effects.

## Static shell policy

A screen is incomplete if the main UI is primarily:
- source-trace metadata;
- disabled runtime disclaimers;
- route metadata;
- generated contract dumps;
- productBehaviorImplemented = false;
- static shell language.

Source traceability must remain available, but only in:
- developer drawer;
- footer;
- route debug panel;
- test output.

## Synthetic Product UI Mode

Allowed:
- local synthetic interactivity;
- synthetic patient data;
- synthetic operational state;
- synthetic task completion;
- synthetic filtering/sorting;
- synthetic drawers;
- synthetic huddle and handoff changes;
- synthetic action logs.

Forbidden:
- real PHI;
- real API calls;
- real event emission;
- real event consumption;
- persistence;
- real audit logging;
- workflow routing;
- EHR/PM writeback;
- patient messaging;
- payer calls;
- live RTLS;
- AI execution;
- clinical, billing, coding, charge, order, claim, or medical necessity finalization.

## Review cadence

Codex should complete one full module or one explicit rebaseline checkpoint, then stop.

After review, if the user says:

“Continue with the plan”

Codex should:
1. read CURRENT_ACTIVE_BUILD.md;
2. read BUILD_QUEUE.md;
3. mark the reviewed module/checkpoint Done if appropriate;
4. mark the next queued module or checkpoint Next;
5. implement that full module/checkpoint;
6. update BUILD_QUEUE.md;
7. update docs/generated/build-ledger.md;
8. run tests;
9. stop for review.

## Build phase sequence

### Phase 1 — Core clinic day and pre-visit operations

Build full synthetic product UI modules.

Order:
1. M07 PreVisit
2. M08 FrontDesk
3. M16 Rooming
4. M17 NP Cockpit
5. M04 Work Queues
6. M03 Readiness Graph
7. M05 Panel
8. M06 Access
9. M09 Records
10. M10 Medication Sentinel

M05 and M06 follow M03 so panel risk, recall, outreach, scheduling, access, and capacity context can reuse the shared readiness spine. M09 and M10 are early support modules for M08/M16/M17 clinical operations context.

### Phase 2 — Revenue, quality, care-management, and value

Order:
1. M11 RevCycle
2. M12 Auth
3. M13 QualityGuard
4. M15 CareOps
5. M21 Charge Integrity
6. M33 Value Studio
7. M22 Intelligence

M22 follows M33 so executive, quality, revenue, outcomes, equity, forecasting, and metric drilldown surfaces can depend on the completed revenue, quality, charge integrity, and value-contract dashboard context.

### Phase 3 — Flow, infection, assets, and resilience

Order:
1. M19 Command Center
2. M14 InfectionShield
3. M02 Flow RTLS
4. M20 AssetOps
5. M35 Resilience / Security Operations

### Phase 4 — Patient, virtual care, and AI UI

Order:
1. M18 Patient Concierge
2. M27 Hybrid Care
3. M23 Copilot UI
4. M24 AI Governance

### Phase 5 — Admin, platform, rules, data, integrations, and enterprise

Order:
1. M00 Admin Studio
2. M01 Trust
3. M25 Integration Hub
4. M26 Data Cloud
5. M28 Rules Studio
6. M29 Excellence Loop
7. M30 Service Playbooks
8. M31 Specialty Packs
9. M32 Supervision
10. M34 Developer Platform

## Runtime phases

No real runtime behavior may begin until synthetic UI phases and the Figma/design baseline are reviewed and approved.

Future runtime phases require separate decisions:
- RBAC/audit runtime;
- demo database;
- workflow runtime;
- event runtime;
- integration runtime;
- AI runtime;
- production hardening;
- pilot readiness.

## Production readiness remaining work

The detailed remaining work queue from the current runtime-transition state to production readiness is controlled by:

- `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`
- `docs/spec-gaps/SPEC_GAP-1185-production-readiness-remaining-work-queue.md`

That queue covers governance closure, demo backend, database, identity, RBAC, audit, workflow runtime, event runtime, integrations, data/analytics, AI governance, healthcare safety validation, security, observability, pilot readiness, production deployment, launch authorization, hypercare, and post-launch evidence.

The queue is planning authority only. It does not authorize executable runtime behavior. Each production-readiness runtime family still requires a future explicit SPEC_GAP or implementation decision before code may perform live database access, production API exposure, identity-provider calls, token validation, RBAC/ABAC enforcement, audit persistence, workflow routing, event-bus behavior, integrations, AI execution, clinical behavior, billing behavior, infection-control behavior, patient messaging, writeback, production deployment, or production launch.

## Build gate rule

Codex may not begin a later phase until the current phase gate is satisfied.

Current phase gate:
The M00-M35 synthetic product UI queue and Figma UI baseline are closed. Production-readiness checkpoints 154-163 are the active review checkpoint, and later production-readiness work remains queued in `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`.

Do not continue into demo backend readiness, executable identity, RBAC enforcement, audit persistence, workflow workers, event runtime, integrations, AI runtime, backend persistence, production API exposure, production deployment, or production launch without a later explicit decision.

If Codex completes tests but the Level 3 work still lacks component markers, token mapping, responsive matrix evidence, screenshot artifact evidence, accessibility evidence, visual regression evidence, Figma mapping notes, or source-backed queue status, the phase is not complete.

Passing lint/typecheck/test/build is necessary but not sufficient.
