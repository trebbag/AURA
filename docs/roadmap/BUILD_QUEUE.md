# AURA ClinicOS Build Queue

Status: Active

## Rules

Codex must build the next module or checkpoint marked `Next`.

After completing a module/checkpoint:
1. mark it `Review`;
2. update docs/generated/build-ledger.md;
3. run tests;
4. stop.

After the user approves and says “Continue with the plan”:
1. mark the reviewed module/checkpoint `Done` if the evidence exists;
2. mark the earliest queued module/checkpoint `Next`;
3. build that full module/checkpoint;
4. stop again at `Review`.

A module may be marked `Done` only when full synthetic product UI evidence exists: source-backed routes, a product client, synthetic state/fixtures where useful, secondary dev traceability, disabled runtime boundaries, smoke coverage, and ledger evidence.

## Commercial readiness lanes

Current work remains in these lanes only:
- Synthetic UI
- Figma Baseline
- Import-only Synthetic Runtime
- Dev-Only Synthetic API
- Synthetic Database Harness
- Dev-Only Synthetic Event Runtime
- Runtime Review Packaging
- Dev-Only Synthetic API Decision
- Synthetic Database Harness Decision
- Event Runtime Decision
- Event / Workflow Decision
- RBAC / Audit Decision
- Integration Decision
- Writeback Decision
- Data / Analytics Decision
- Privacy / Security Decision
- AI / Healthcare Safety Decision

Do not move any module into production Demo Backend, RBAC/Audit enforcement, executable Workflow Runtime, executable Event Runtime, Integration Runtime, AI Runtime, or Production Hardening without a later explicit decision.

Queued future runtime-transition rows are planning labels only. A row marked `Queued` does not authorize implementation of production database persistence, production API exposure, event-bus middleware, workflow workers, RBAC enforcement, audit persistence, integrations, AI, PHI, clinical behavior, billing behavior, writeback, patient messaging, or production behavior.

## Queue

| Order | Module | Build unit | Commercial readiness lane | Status |
|---:|---|---|---|---|
| 1 | M07 PreVisit | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 2 | M08 FrontDesk | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 3 | M16 Rooming | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 4 | M17 NP Cockpit | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 5 | M04 Work | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 6 | M03 Readiness Graph | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 7 | M05 Panel | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 8 | M06 Access | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 9 | M09 Records | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 10 | M10 Medication Sentinel | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 11 | M11 RevCycle | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 12 | M12 Auth | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 13 | M13 QualityGuard | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 14 | M15 CareOps | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 15 | M21 Charge Integrity | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 16 | M33 Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 17 | M22 Intelligence | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 18 | M19 Command Center | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 19 | M14 InfectionShield | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 20 | M02 Flow RTLS | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 21 | M20 AssetOps | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 22 | M35 Security Operations, Incident Response, Business Continuity, and Downtime Mode | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 23 | M18 Patient Concierge | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 24 | M27 VirtualCare | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 25 | M23 Copilot | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 26 | M24 Govern | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 27 | M00 Admin Studio | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 28 | M01 Trust | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 29 | M25 Integrate | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 30 | M26 Data | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 31 | M28 Rules Studio | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 32 | M29 Excellence | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 33 | M30 Primary Care Service Playbook Engine | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 34 | M31 Specialty Pack Framework and Enterprise Multispecialty Expansion | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 35 | M32 Supervision, Medical Director, Credentialing, and Chart Review Operations | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |
| 36 | M34 Developer Platform, SDK, Internal Tools, and Codex Build Harness | Full synthetic product UI module | Synthetic UI / Figma Baseline | Done |

## Commercial Readiness Checkpoints

These checkpoints are not module builds and do not authorize runtime behavior.

| Order | Checkpoint | Build unit | Commercial readiness lane | Status |
|---:|---|---|---|---|
| 37 | Synthetic product UI queue closure | Roadmap and evidence reconciliation checkpoint | Synthetic UI / Figma Baseline | Done |
| 38 | Level 3 design system and frontend hardening | Non-runtime frontend hardening checkpoint | Design System / Frontend Hardening | Done |
| 39 | Level 3 responsive visual matrix | Representative route and viewport review matrix | Design System / Frontend Hardening | Done |
| 40 | Level 3 responsive screenshot review | Screenshot capture, visual defect fix, and Figma responsive notes | Design System / Frontend Hardening | Done |
| 41 | Level 3 module-family visual QA | Focused module-family screenshot review and route-nav primitive extraction | Design System / Frontend Hardening | Done |
| 42 | Import-only synthetic event and workflow runtime foundation | Process-local event/workflow foundation with no listeners, persistence, workers, buses, external calls, or product behavior | Import-only Synthetic Runtime | Done |
| 43 | M07 DB persistence decision and M04 dev workflow route | Decision-only M07 database-backed synthetic task-state persistence packet plus explicit-start localhost-only M04 synthetic workflow-state route | Import-only Synthetic Runtime / Dev-Only Synthetic API | Done |
| 44 | M07 synthetic DB harness and dev-only event runtime | M07 process-local synthetic database repository plus explicit-start localhost-only synthetic event runtime route | Synthetic Database Harness / Dev-Only Synthetic Event Runtime | Done |
| 45 | Checkpoint 44 review package and PR readiness | Reconcile M07 synthetic DB harness and dev-only event runtime evidence, package PR notes, and preserve all runtime blockers | Runtime Review Packaging | Done |
| 46 | M07 dev-only task-state API route decision | Decide the exact localhost-only API route boundary for M07 synthetic task-state review over the process-local synthetic database harness | Dev-Only Synthetic API Decision | Done |
| 47 | M07 dev-only task-state API route | Implement one explicit-start localhost-only M07 synthetic task-state route with canonical envelopes, PHI-safe errors, reset behavior, and no production exposure | Dev-Only Synthetic API | Done |
| 48 | M07 browser dev-runtime integration decision | Decide whether and how M07 product UI may call the localhost-only synthetic task-state route in dev mode while preserving local fallback and no production client transport | Dev-Only Synthetic API Decision | Done |
| 49 | M07 browser dev-runtime integration | Add a dev-mode-only API-backed M07 task-state path with local synthetic fallback, visible demo labeling, no PHI, and no production network behavior | Dev-Only Synthetic API / Synthetic UI | Done |
| 50 | M07 synthetic persistence seed/reset policy | Define deterministic seed, reset, tenant-label, idempotency, rollback, and audit-boundary policy for future M07 synthetic persistence | Synthetic Database Harness Decision | Done |
| 51 | M07 database adapter skeleton | Add import-only adapter contracts and smoke tests for future DB-backed M07 synthetic task persistence without live DB connections or SQL execution | Synthetic Database Harness | Done |
| 52 | M04 synthetic workflow/task persistence decision | Decide source-backed M04 workflow/task persistence boundaries, tenant labels, idempotency, reset, audit, rollback, and no-worker policy | Synthetic Database Harness Decision | Done |
| 53 | M04 synthetic workflow DB harness | Add a process-local synthetic workflow/task repository mapped to source-backed M04 workflow/task labels with no live DB access, no workers, and no workflow routing | Synthetic Database Harness | Done |
| 54 | M04 dev-only workflow API hardening | Harden the localhost-only M04 synthetic workflow route with canonical envelope coverage, PHI-safe failures, disabled-action proof, and no production exposure | Dev-Only Synthetic API | Done |
| 55 | Event runtime catalog enforcement hardening | Strengthen catalog-backed event-name, schema-version, source-reference, and safe-error validation for the dev-only synthetic event route | Dev-Only Synthetic Event Runtime | Done |
| 56 | Synthetic event envelope persistence decision | Decide DB-backed synthetic event-envelope persistence boundaries: schema labels, tenant labels, idempotency, reset, rollback, audit boundary, dead-letter boundary, and no event bus | Synthetic Database Harness Decision / Event Runtime Decision | Done |
| 57 | Synthetic event DB harness | Add a process-local synthetic event-envelope repository with idempotent record, snapshot, reset, rollback probe, and no durable event storage or live DB access | Synthetic Database Harness / Dev-Only Synthetic Event Runtime | Done |
| 58 | Event dead-letter and replay decision packet | Define metadata-only dead-letter and replay boundaries, blocked behaviors, PHI-safe labels, review gates, and required future decisions before execution | Event Runtime Decision | Done |
| 59 | Import-only dead-letter and replay preview | Add import-only PHI-safe dead-letter/replay preview helpers over synthetic event state with no replay execution, routing, persistence, or workflow advancement | Import-only Synthetic Runtime | Done |
| 60 | Event-to-workflow correlation decision | Decide safe correlation labels between catalog events and M04 synthetic workflows without event consumption, event emission, or workflow advancement | Event / Workflow Decision | Done |
| 61 | Event-to-workflow correlation preview | Add import-only correlation reports linking event names, workflow labels, task labels, source references, and disabled behavior flags only | Import-only Synthetic Runtime | Done |
| 62 | RBAC and audit runtime predecision | Decide prerequisites for moving from visible role/audit scaffolding to any enforceable RBAC or persisted audit behavior on synthetic dev routes | RBAC / Audit Decision | Done |
| 63 | Dev-route RBAC and audit metadata hardening | Add cross-route tests for role labels, permission scaffolding, `auditRef: not_persisted`, denied-action labels, and no audit/RBAC enforcement | Dev-Only Synthetic API | Done |
| 64 | Runtime transition review and next-20 decision pack | Reconcile ledger, checklist, SPEC_GAPs, QA, healthcare-safety evidence, and recommend the next 20 runtime tranches after this queue segment | Runtime Review Packaging | Done |
| 65 | M07 synthetic task DB schema decision | Decide schema usage, tenant/site mapping, idempotency, audit, rollback, and migration boundaries for M07 synthetic task persistence | Synthetic Database Decision | Done |
| 66 | M07 synthetic task SQL migration decision | Decide whether to add a synthetic-only migration scaffold for `aura.m07_visit_prep_task` without live DB access | Synthetic Database Decision | Done |
| 67 | M07 DB adapter integration preview | Add import-only adapter preview evidence for DB-backed synthetic task state without executing SQL or opening a DB connection | Synthetic Database Harness | Done |
| 68 | M07 dev route DB-backed synthetic persistence pilot | Decide and, if authorized, add a localhost-only dev pilot over synthetic DB state with no production exposure | Dev-Only Synthetic API | Done |
| 69 | M07 browser dev-runtime DB-backed review path | Decide a browser-visible dev review path for DB-backed synthetic task state with local fallback and no production client transport | Synthetic UI / Dev Runtime Decision | Done |
| 70 | M04 workflow DB schema decision | Decide schema usage, tenant labels, idempotency, audit, rollback, and no-worker policy for workflow/task persistence | Synthetic Database Decision | Done |
| 71 | M04 workflow SQL migration decision | Decide whether to add a synthetic-only migration scaffold for M04 workflow/task source objects without live DB access | Synthetic Database Decision | Done |
| 72 | M04 workflow DB adapter preview | Add import-only adapter preview evidence for DB-backed synthetic workflow/task state without executing SQL or routing workflows | Synthetic Database Harness | Done |
| 73 | M04 dev route workflow DB-backed pilot | Decide and, if authorized, add localhost-only dev route review over synthetic workflow DB state without workers | Dev-Only Synthetic API | Done |
| 74 | Event envelope DB schema decision | Decide source object usage, tenant labels, idempotency, audit, rollback, and event-bus boundaries for event envelope persistence | Event Runtime Decision | Done |
| 75 | Event envelope SQL migration decision | Decide whether to add a synthetic-only migration scaffold for event envelope source objects without durable event storage | Event Runtime Decision | Done |
| 76 | Event dev route DB-backed synthetic pilot | Decide and, if authorized, add localhost-only event route review over synthetic DB state without producers or consumers | Dev-Only Synthetic Event Runtime | Done |
| 77 | Event dead-letter persistence decision | Decide storage, redaction, audit, retention, and no-replay policy before any dead-letter persistence | Event Runtime Decision | Done |
| 78 | Event replay job schema decision | Decide replay job source object usage, operator authorization, safety gates, and rollback before any replay job storage | Event Runtime Decision | Done |
| 79 | Event replay preview hardening | Harden import-only replay preview evidence without replay execution, dead-letter persistence, or workflow advancement | Import-only Synthetic Runtime | Done |
| 80 | Event-to-workflow correlation persistence decision | Decide correlation storage, idempotency, audit, and no-advancement policy before any persisted event-workflow links | Event / Workflow Decision | Done |
| 81 | Workflow worker activation decision | Decide prerequisites for any worker, scheduler, queue runner, workflow routing, or event-driven advancement | Workflow Runtime Decision | Done |
| 82 | RBAC enforcement implementation decision | Decide identity integration, token validation, permission binding, and denied-action behavior before any RBAC enforcement | RBAC Decision | Done |
| 83 | Audit persistence implementation decision | Decide audit/access-log storage, retention, redaction, tenant isolation, and failure modes before any audit persistence | Audit Decision | Done |
| 84 | Runtime transition review packaging | Reconcile checkpoints 65-83, run QA/safety evidence, update ledger/checklist, and preserve runtime blockers | Runtime Review Packaging | Done |
| 85 | Level 5 auth/RBAC/audit readiness decision | Decide prerequisites before moving from metadata into enforceable identity, RBAC, denied-action, or audit runtime | RBAC / Audit Decision | Done |
| 86 | Identity provider boundary decision | Decide Entra/OIDC/SAML provider, key discovery, claim trust, and failure-mode prerequisites before identity calls | Identity Decision | Done |
| 87 | Token and session validation boundary decision | Decide token validation, authorization-header parsing, session creation, actor binding, and failure modes before auth runtime | Identity Decision | Done |
| 88 | Route/action guard boundary decision | Decide route guard, action guard, permission binding, and ABAC prerequisites before enforcing access controls | RBAC Decision | Done |
| 89 | Denied-action, break-glass, and consent boundary decision | Decide denied-action handling, break-glass, consent/ROI, audit, privacy, and healthcare-safety prerequisites before execution | RBAC / Audit Decision | Done |
| 90 | Audit persistence migration readiness decision | Decide audit SQL migration, retention/redaction, tenant isolation, rollback, and access-log prerequisites before persistence | Audit Decision | Done |
| 91 | Level 6 workflow runtime readiness decision | Decide workflow-runtime prerequisites before workers, queue runners, schedulers, task persistence, or event-driven advancement | Workflow Runtime Decision | Done |
| 92 | M04 workflow transition semantics decision | Decide task state transition, owner reassignment, completion, audit, and rollback semantics before workflow mutation | Workflow Runtime Decision | Done |
| 93 | Workflow SLA, escalation, and worker handoff decision | Decide SLA timers, escalation routing, queue runners, schedulers, worker handoff, and operations safety prerequisites | Workflow Runtime Decision | Done |

## Production Readiness Remaining Work

The complete remaining work queue from checkpoint 94 through post-launch compliance evidence is maintained in `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`.

That queue is the active source for production-readiness work tasks after checkpoint 93 review. Items 94-162 are closed as decision/control evidence, and item 163 is the current review checkpoint for infection-control validation. It includes governance closure, demo backend, database, identity, RBAC, audit, workflow runtime, event runtime, integrations, data/analytics, AI governance, healthcare safety validation, security, observability, pilot readiness, production deployment, launch authorization, hypercare, and post-launch evidence.

Rows in `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md` are planning tasks only. They do not authorize production database persistence, production API exposure, identity integration, RBAC enforcement, audit persistence, event-bus middleware, workflow workers, integrations, AI, PHI, clinical behavior, billing behavior, writeback, patient messaging, production deployment, or production launch without future explicit SPEC_GAP decisions and review evidence.
