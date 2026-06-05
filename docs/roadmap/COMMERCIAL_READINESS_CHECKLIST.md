# Commercial Readiness Checklist

Status: Active review checklist

Do not mark boxes complete unless source-backed implementation or review evidence exists. This checklist is intentionally conservative: synthetic UI evidence does not count as backend/runtime, production, clinical, billing, integration, or launch readiness.

## Current evidence snapshot

Snapshot date: 2026-06-04

Synthetic product UI evidence:
- M00-M35 are marked `Done` in `docs/roadmap/BUILD_QUEUE.md`.
- M00-M35 are marked `Done` in `docs/roadmap/MODULE_COMPLETION_MATRIX.md`.
- M23 Copilot UI moved from `Review` to `Done` after the user continued the plan.
- Product clients, synthetic stores/fixtures where useful, smoke tests, secondary developer traceability, and disabled runtime boundaries are recorded in the module completion matrix.

Figma/design baseline evidence:
- `docs/design/figma/` contains the design brief, screen inventory, component inventory, workflow map, token JSON, component props JSON, route frame map, state catalog, data display patterns, and frontend gap list.
- `apps/web/app/design-ui-kit-client.js` renders a static UI kit route for design-system review.

Remaining conservative review needs:
- Human visual review of the 36-module synthetic product UI baseline remains separate from test evidence.
- Human design review of the Figma baseline remains separate from repository artifact presence.
- Level 3 design-system and frontend hardening has review checkpoints with token, component-marker, Figma mapping, responsive visual matrix, local screenshot artifact audit, module-family visual QA, route-navigation primitive extraction, and smoke-test evidence; human design review remains separate.
- Level 3 module-family visual QA was closed after PR #27 was confirmed green and merged into `main`.
- Executable backend/runtime levels remain unstarted and unauthorized.
- Import-only synthetic event/workflow foundation evidence exists for review in `@aura/events`, `@aura/workflows`, `SPEC_GAP-1131`, and `SPEC_GAP-1132`; this is process-local and non-executable, and does not mark production event/workflow readiness complete.
- M07 database-backed synthetic task-state persistence is selected as the first database candidate in `SPEC_GAP-1133` and implemented only as a process-local synthetic database harness in `SPEC_GAP-1135` and `apps/api/src/m07-synthetic-task-state-db-repository.mjs`; live database reads/writes, external DB connections, SQL migrations, audit persistence, auth/RBAC enforcement, and production database behavior remain blocked.
- M04 dev-only synthetic workflow-state route exposure is available for review in `SPEC_GAP-1134` and `apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs`; it is explicit-start, localhost-only, process-local, synthetic-only, and not a production API route.
- Dev-only synthetic event runtime route exposure is available for review in `SPEC_GAP-1136` and `apps/api/src/dev-synthetic-event-runtime-listener.mjs`; it is explicit-start, localhost-only, process-local, synthetic-only, catalog-backed, and not an event bus, production API route, producer, consumer, durable event store, dead-letter store, replay runtime, workflow advancement path, integration runtime, or audit projection.
- M07 dev-only synthetic task-state route exposure is available for review in `SPEC_GAP-1137`, `SPEC_GAP-1138`, and `apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs`; it is explicit-start, localhost-only, process-local, synthetic-only, uses canonical envelopes, and is not a public API route or production listener.
- M07 browser dev-runtime bridge evidence exists in `SPEC_GAP-1139`, `SPEC_GAP-1140`, and `apps/web/src/m07-dev-runtime-bridge.mjs`; the browser renders a static/local “runtime foundation available” indicator while keeping local in-memory PreVisit state as the default and no browser transport configured.
- M07 synthetic persistence seed/reset policy evidence exists in `SPEC_GAP-1141` and `apps/api/src/m07-synthetic-task-state-db-seed-reset-policy.mjs`; it defines deterministic five-row synthetic seed/reset behavior, tenant labels, idempotency labels, rollback labels, and `auditRef: not_persisted`.
- M07 database adapter skeleton evidence exists in `SPEC_GAP-1142` and `apps/api/src/m07-synthetic-task-state-db-adapter.mjs`; it exposes zero callable database methods and blocks all live DB access, SQL generation/execution, durable persistence, audit persistence, and production behavior.
- M04 synthetic workflow/task persistence decision evidence exists in `SPEC_GAP-1143` and `packages/workflows/src/index.mjs`; it is a decision packet only and does not authorize workflow workers, live database access, durable persistence, audit persistence, event emission, event consumption, workflow routing, or production behavior.
- M04 synthetic workflow database harness evidence exists in `SPEC_GAP-1144` and `packages/workflows/src/index.mjs`; it is process-local only, idempotent, resettable, rollback-probed, and does not connect to or write a live database.
- M04 dev-only workflow API hardening evidence exists in `SPEC_GAP-1145` and `apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs`; the route remains explicit-start, localhost-only, canonical-envelope backed, PHI-safe on failures, and non-production.
- Synthetic event catalog enforcement evidence exists in `SPEC_GAP-1146` and `packages/events/src/index.mjs`; it validates only the 211 source-backed event names, rejects legacy aliases and unknown event names, and does not emit, consume, persist, replay, or route events.
- Synthetic event-envelope persistence decision and process-local harness evidence exists in `SPEC_GAP-1147`, `SPEC_GAP-1148`, and `packages/events/src/index.mjs`; this is synthetic, idempotent, resettable, rollback-probed, and does not create durable event storage, event bus middleware, dead-letter persistence, replay execution, audit persistence, or live database access.
- Event dead-letter/replay decision and preview evidence exists in `SPEC_GAP-1149`, `SPEC_GAP-1150`, and `packages/events/src/index.mjs`; the preview is import-only and does not create dead-letter records, create replay jobs, replay events, or advance workflows.
- Event-to-workflow correlation decision evidence exists in `SPEC_GAP-1151` and `packages/workflows/src/index.mjs`; correlation labels are metadata only and do not emit events, consume events, or advance M04 workflows.
- Event-to-workflow correlation preview evidence exists in `SPEC_GAP-1152` and `packages/workflows/src/index.mjs`; the preview links source-backed event names, workflow labels, task labels, source references, and disabled behavior flags only.
- RBAC/audit runtime predecision evidence exists in `SPEC_GAP-1153` and `apps/api/src/index.mjs`; enforceable RBAC, token validation, denied-action audit writes, audit/access-log persistence, identity calls, database access, and production behavior remain blocked.
- Dev-route RBAC/audit metadata hardening evidence exists in `SPEC_GAP-1154` and `apps/api/src/index.mjs`; the current synthetic dev routes preserve `auditRef: not_persisted`, visible permission scaffolding only, safe unsupported-action responses, no active routes on import, and zero production route exposure.
- Runtime transition next-20 decision-pack evidence exists in `SPEC_GAP-1155` and `apps/api/src/index.mjs`; checkpoints 65-84 are recommendation-only and do not authorize database migrations, live DB access, event bus behavior, replay execution, workflow workers, RBAC enforcement, audit persistence, or production behavior.
- M07 synthetic task DB schema and migration decision evidence exists in `SPEC_GAP-1156`, `SPEC_GAP-1157`, and `apps/api/src/m07-runtime-transition-checkpoints-65-69.mjs`; `aura.m07_visit_prep_task` is used as a source-backed label only, no SQL migration scaffold is added, and no SQL is generated or executed.
- M07 DB adapter integration preview and dev-route pilot evidence exists in `SPEC_GAP-1158`, `SPEC_GAP-1159`, `apps/api/src/m07-runtime-transition-checkpoints-65-69.mjs`, and `apps/api/src/m07-dev-synthetic-task-state-db-listener.mjs`; the route remains explicit-start, localhost-only, process-local, synthetic-only, and not a public API route, live DB route, or production listener.
- M07 browser DB-backed review path evidence exists in `SPEC_GAP-1160` and `apps/web/src/m07-dev-runtime-bridge.mjs`; the browser review path is metadata/request-preview only, keeps local fallback as the default, and has no browser network transport configured.
- M04 workflow DB schema decision evidence exists in `SPEC_GAP-1161` and `packages/workflows/src/index.mjs`; selected M04 workflow/task SQL objects are used as source-backed labels only, while live database access, workflow workers, routing, RBAC enforcement, audit persistence, and production behavior remain blocked.
- M04 workflow SQL migration decision evidence exists in `SPEC_GAP-1162` and `packages/workflows/src/index.mjs`; no SQL migration file, migration scaffold, SQL generation, SQL execution, live DB reads, live DB writes, durable persistence, workflow workers, queue runners, schedulers, or production database behavior is added.
- M04 workflow DB adapter preview evidence exists in `SPEC_GAP-1163` and `packages/workflows/src/index.mjs`; the adapter preview is import-only over the process-local synthetic workflow database harness, allows safe preview labels only, blocks executable database/workflow methods, and does not open a DB connection or route workflows.
- M04 workflow DB-backed dev route pilot evidence exists in `SPEC_GAP-1164` and `apps/api/src/m04-dev-synthetic-workflow-db-listener.mjs`; the listener is explicit-start, localhost-only, process-local, synthetic-only, and does not start on import, expose production routes, open a live database connection, execute SQL, run workflow workers, route workflows, persist audit records, emit events, consume events, write back, message patients, or enable production behavior.
- Synthetic event envelope DB schema decision evidence exists in `SPEC_GAP-1165` and `packages/events/src/index.mjs`; selected event-envelope source labels, tenant labels, idempotency labels, rollback labels, and audit boundary labels are metadata only, while durable event storage, event bus middleware, event producers, event consumers, dead-letter persistence, replay execution, live database access, audit persistence, and production behavior remain blocked.
- Synthetic event envelope SQL migration decision evidence exists in `SPEC_GAP-1166` and `packages/events/src/index.mjs`; no event-envelope SQL migration file, migration scaffold, SQL generation, SQL execution, live DB reads, live DB writes, durable persistence, event-bus behavior, dead-letter persistence, replay execution, audit persistence, or production database behavior is added.
- Synthetic event DB-backed dev route pilot evidence exists in `SPEC_GAP-1167` and `apps/api/src/dev-synthetic-event-db-listener.mjs`; the listener is explicit-start, localhost-only, process-local, synthetic-only, catalog-backed, and not an event bus, producer, consumer, durable event store, dead-letter store, replay runtime, workflow advancement path, integration runtime, audit projection, production API route, or production listener.
- Event dead-letter persistence decision evidence exists in `SPEC_GAP-1168` and `packages/events/src/index.mjs`; `aura.m25_dead_letter_event` is used as a source-backed label only, while dead-letter record creation, durable dead-letter storage, replay-from-dead-letter behavior, live database access, audit persistence, RBAC enforcement, event bus behavior, and production behavior remain blocked.
- Event replay job schema decision evidence exists in `SPEC_GAP-1169` and `packages/events/src/index.mjs`; `aura.m34_event_replay_job` is used as a source-backed label only, while replay job storage, replay execution, workflow advancement, live database access, audit persistence, RBAC enforcement, event bus behavior, and production behavior remain blocked.
- Event replay preview hardening evidence exists in `SPEC_GAP-1170` and `packages/events/src/index.mjs`; the preview is import-only and PHI-safe, exposes disabled behavior flags, and does not create dead-letter records, create replay jobs, replay events, advance workflows, persist audit records, or access a live database.
- Event-workflow correlation persistence decision evidence exists in `SPEC_GAP-1171` and `packages/workflows/src/index.mjs`; correlation remains labels-only and does not persist correlation records, consume events, emit events, advance workflows, create tasks from events, access a live database, persist audit records, or start workers.
- Workflow worker activation decision evidence exists in `SPEC_GAP-1172` and `packages/workflows/src/index.mjs`; worker activation, queue runners, schedulers, Temporal-like runtime, workflow routing, event-driven advancement, durable persistence, audit persistence, RBAC enforcement, and production behavior remain blocked.
- RBAC enforcement implementation decision evidence exists in `SPEC_GAP-1173` and `apps/api/src/rbac-enforcement-implementation-decision.mjs`; the source-backed RBAC matrix is summarized as metadata only, while token validation, identity-provider calls, session creation, permission enforcement, denied-action runtime behavior, denied-action audit writes, audit/access-log persistence, break-glass execution, consent evaluation, live database access, and production behavior remain blocked.
- Audit persistence implementation decision evidence exists in `SPEC_GAP-1174` and `apps/api/src/audit-persistence-implementation-decision.mjs`; source-backed audit SQL object labels and disabled `/audit` OpenAPI descriptors are summarized as metadata only, while audit/access-log record creation, persistence, reads, exports, denied-action audit writes, retention/redaction jobs, live database access, SQL execution, RBAC enforcement, and production behavior remain blocked.
- Runtime transition checkpoints 84-93 evidence exists in `SPEC_GAP-1175` through `SPEC_GAP-1184` and `apps/api/src/runtime-transition-checkpoints-84-93.mjs`; this is a metadata-only review and readiness decision package for auth/RBAC/audit and workflow runtime prerequisites, while identity-provider calls, token validation, session creation, route/action guards, RBAC/ABAC enforcement, denied-action execution, break-glass execution, consent evaluation, audit persistence, audit SQL migrations, workflow workers, queue runners, schedulers, SLA timers, escalation routing, workflow routing, live database access, event bus behavior, external integrations, AI, clinical/billing/infection-control behavior, product behavior, and production behavior remain blocked.
- Production-readiness remaining-work evidence exists in `SPEC_GAP-1185` and `docs/roadmap/PRODUCTION_READINESS_WORK_QUEUE.md`; the queue enumerates checkpoints 94-196 from review closure through post-launch compliance evidence, but it is planning authority only and does not mark demo backend, identity, RBAC, audit, workflow, event, integration, AI, pilot, deployment, launch, or production readiness complete.
- Production-readiness checkpoints 94-108 evidence exists in `SPEC_GAP-1186` through `SPEC_GAP-1200` and `apps/api/src/production-readiness-checkpoints-94-108.mjs`; this is a decision/control package only for governance closure, roadmap rebaseline, PR stack policy, synthetic UI acceptance review prerequisites, pilot scope, runtime architecture sequencing, demo tenant/environment labels, PHI/data classification, database platform prerequisites, migration/seed/persistence prerequisites, and read-only API runtime prerequisites, while PR merge execution, release branch creation, final database platform selection, SQL migrations, SQL execution, live database access, durable seed data, M07/M04/cross-module persistence, public API routes, production listeners, route registration, auth/RBAC enforcement, audit persistence, event/workflow execution, integrations, AI, clinical/billing/infection-control behavior, product behavior, and production behavior remain blocked.
- Production-readiness checkpoints 109-123 evidence exists in `SPEC_GAP-1201` through `SPEC_GAP-1215` and `apps/api/src/production-readiness-checkpoints-109-123.mjs`; this is a decision/control package only for dev/demo browser transport prerequisites, production listener boundaries, Entra/OIDC/SAML prerequisites, token/session prerequisites, role/group mapping prerequisites, RBAC/ABAC route/action guard prerequisites, denied-action audit prerequisites, break-glass and consent/ROI prerequisites, audit storage/writer prerequisites, access-log/security telemetry prerequisites, workflow runtime prerequisites, and M04 workflow transition prerequisites, while browser network calls, production listeners, identity-provider calls, token/session runtime, RBAC/ABAC enforcement, denied-action execution, break-glass execution, consent evaluation, audit/access-log persistence, telemetry emission, SQL migrations, live database access, workflow workers, workflow routing, M04 transition execution, event/runtime integrations, AI, clinical/billing/infection-control behavior, product behavior, and production behavior remain blocked.
- Production-readiness checkpoints 124-138 evidence exists in `SPEC_GAP-1216` through `SPEC_GAP-1230` and `apps/api/src/production-readiness-checkpoints-124-138.mjs`; this is a decision/control package only for task assignment/ownership prerequisites, task completion prerequisites, SLA timer prerequisites, escalation prerequisites, workflow worker prerequisites, workflow observability prerequisites, event runtime prerequisites, event-envelope durable storage prerequisites, event producer/consumer prerequisites, dead-letter/replay prerequisites, event-to-workflow prerequisites, integration architecture prerequisites, and SMART/FHIR read-only prerequisites, while task mutation, workflow workers, timers, escalation routing, notifications, telemetry, event buses, event producers/consumers, durable event storage, dead-letter/replay execution, workflow advancement from events, integration clients, credential reads, SMART launch, OAuth scopes, FHIR calls, PHI reads, SQL execution, live database access, audit persistence, patient messaging, writeback, AI, clinical/billing/infection-control behavior, product behavior, and production behavior remain blocked.
- Production-readiness checkpoints 139-153 evidence exists in `SPEC_GAP-1231` through `SPEC_GAP-1245` and `apps/api/src/production-readiness-checkpoints-139-153.mjs`; this is a decision/control package only for HL7/ADT ingestion prerequisites, Records/HIE retrieval prerequisites, payer API eligibility prerequisites, prior-auth/referral prerequisites, patient messaging prerequisites, payment/estimate prerequisites, RTLS simulator/live boundary prerequisites, EHR/PM writeback prerequisites, low-risk writeback pilot prerequisites, data platform prerequisites, analytics ingestion prerequisites, metric semantic-layer prerequisites, reporting/dashboard prerequisites, data-quality prerequisites, and retention/deletion prerequisites, while HL7 parsing, ADT ingestion, Records/HIE retrieval, payer API calls, prior-auth/referral submission, patient messaging, SMS/web sends, payment processor calls, estimate generation, live RTLS ingestion, staff tracking, EHR/PM writeback, data platform runtime, analytics ingestion, metric computation, reporting/dashboard runtime, exports, data-quality jobs, retention/deletion jobs, legal hold, restore checks, SQL execution, live database access, audit persistence, event/workflow behavior, AI, clinical/billing/infection-control behavior, product behavior, and production behavior remain blocked.
- Production-readiness checkpoints 154-163 evidence exists in `SPEC_GAP-1246` through `SPEC_GAP-1255` and `apps/api/src/production-readiness-checkpoints-154-163.mjs`; this is a decision/control package only for AI runtime prerequisites, prompt registry prerequisites, RAG source-ingestion prerequisites, draft-only copilot prerequisites, tool-approval prerequisites, AI evaluation prerequisites, AI governance evidence prerequisites, clinical safety validation prerequisites, revenue integrity validation prerequisites, and infection-control validation prerequisites, while model gateways, model calls, prompt execution, RAG ingestion/retrieval, vector indexing, AI output generation, agent runs, tool approval/execution, prompt registry persistence, AI evaluations, bias/drift evaluation, model-card publication, AI governance incident creation, AI audit persistence, diagnosis, orders, denial of care, medical-necessity finalization, coding finalization, charge capture, claim submission, risk-adjustment automation, room release, PPE/cleaning override, patient messaging, EHR/PM writeback, SQL execution, live database access, audit persistence, event/workflow behavior, product behavior, and production behavior remain blocked.
- Repo-wide planned frontend UI/UX completeness audit evidence exists in `docs/design/FRONTEND_UI_UX_COMPLETENESS_AUDIT.md` and `apps/web/src/product-ui/frontend-ui-ux-completeness-audit-smoke.mjs`; the audit verifies 36 modules, 180 source-backed frontend routes, 180 source-backed screens, five routes per module, product-first module clients or vertical-slice clients, synthetic stores, module smokes, Figma route-frame coverage, and no direct browser runtime markers in the planned frontend audit surface.

## Product/UI completeness

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## Figma/design handoff completeness

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## Accessibility

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## Responsive behavior

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## Navigation and information architecture

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## Component library

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## Synthetic data safety

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## PHI avoidance

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## Runtime side-effect prohibition

- [x] Evidence source identified
- [x] Owner/reviewer identified
- [x] Acceptance criteria written
- [x] Tests or review procedure defined
- [x] Known gaps documented
- [x] Human review completed

## API readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Data model readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Auth/RBAC readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Audit readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Workflow readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Event runtime readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Integration readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## AI governance readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Revenue-cycle safety

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Quality/outcomes support

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Infection-control safety

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Care-management safety

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Patient communication safety

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## EHR/PM writeback safety

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Security/privacy

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Observability

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Deployment

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Pilot readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed

## Production readiness

- [ ] Evidence source identified
- [ ] Owner/reviewer identified
- [ ] Acceptance criteria written
- [ ] Tests or review procedure defined
- [ ] Known gaps documented
- [ ] Human review completed
