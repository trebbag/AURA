# AURA

AURA ClinicOS is currently in controlled foundation-build mode. The repository should only advance through source-of-truth indexing, monorepo scaffolding, shared contract generation, synthetic-only fixtures, scaffold contracts, and static runtime shells before product behavior is implemented.

## Current build scope

This scaffold provides deterministic checks for the source-of-truth map, the shared metadata contract package, the synthetic fixture package, deterministic shell-harness coverage, M07 API/event/RBAC/audit scaffold contracts, the first static Next.js staff-web route shells, source-specified static detail blueprints for `M07-S01` through `M07-S05`, the first M02 Flow RTLS static runtime shells and disabled mock-adapter boundary, the first M08 FrontDesk static runtime shells, the first M11 RevCycle static runtime shells, the first M13 QualityGuard static runtime shells, the first M14 InfectionShield static runtime shells, the first M15 CareOps static runtime shells, the first M16 Rooming static runtime shells, and the first M23 Copilot draft-only static runtime shells. It does not implement endpoints, product UI behavior, services, database migrations, workflows, AI behavior, EHR/payer/RTLS integrations, clinical actions, billing actions, writeback behavior, model gateway calls, Azure OpenAI calls, RAG retrieval, prompt execution, tool execution, agent runs, AI output generation, risk classification, confidence calculation, source attribution, output approval, model evaluation, hallucination or drift detection, RTLS ingestion, vendor adapter calls, Azure IoT Hub calls, edge gateway reads, event buffering or replay, location ping normalization, semantic-location computation, room-state computation, asset-state computation, dwell-interval computation, live-device reads, patient tracking, individual staff lookup, staff productivity scoring, room assignment, optimizer routing, InfectionShield override, identity verification, eligibility checks, eligibility decisioning, estimate/GFE generation, payment collection, payment plans, financial-assistance routing, payer notice decisioning, charge/code/claim finalization, claim submission, financial counseling, collections pressure, quality-measure evaluation, care-gap classification or closure, exclusion/declination recording, quality-task creation, measure-version publishing, outcome calculations, quality report submission, quality outreach, infection-risk screening, direct-rooming decisions, room release, cleaning task creation, contact-time timers, PPE confirmation, equipment cleaning, exposure reconstruction, patient arrival instructions, staff-location analytics, infection-control policy overrides, care-management eligibility detection, payer coverage decisions, care program activation, consent capture, care-plan creation or approval, monthly time/activity tracking, billing readiness calculation, duplicate-billing decisions, TCM workflow starts, RPM device assignment, care-management task routing, clinical appropriateness decisions, vitals recording, screening execution, standing orders, rooming completion, handoff finalization, patient messaging, or live data paths.

## First-build command sequence

Run these from the repository root:

```bash
pnpm spec:index
pnpm contracts:generate
pnpm contracts:check
pnpm lint
pnpm typecheck
pnpm test
pnpm ci:security
pnpm build
```

The root `lint`, `typecheck`, `test`, and `build` scripts run a source-of-truth preflight first, then execute package-level scripts across existing tool/package workspaces. README-only app and service directories are intentionally not treated as runtime packages yet.

## GitHub Actions CI

GitHub Actions runs the same deterministic source-of-truth and workspace gates used locally:

- `pnpm install --frozen-lockfile`
- `pnpm spec:index --check`
- `pnpm contracts:check`
- generated artifact freshness checks for `docs/generated` and generated contract output
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm ci:security`
- `NEXT_TELEMETRY_DISABLED=1 pnpm build`
- `git diff --check`

The `ci:security` gate is non-product-functional. It scans committed and pending source files for common secret patterns, then runs `pnpm audit --audit-level high --prod`. It does not inspect live systems, credentials, PHI, runtime data, or external healthcare integrations.

Pull requests also run GitHub's dependency review action with a high-severity failure threshold. Dependabot is configured for weekly GitHub Actions and npm ecosystem updates so build tooling and package dependencies do not silently drift.

## Shared contracts

`@aura/contracts` exports generated source-of-truth metadata only. It is safe for future packages to import this metadata for traceability, but it must not be treated as implemented product behavior.

The contract smoke test confirms:

- generated SPEC_GAP count is zero;
- source artifact counts match the generated contract package;
- synthetic/source-of-truth safety flags remain enabled;
- product behavior remains marked as not implemented.

Future packages may use `@aura/contracts` for typed traceability IDs and metadata lookup helpers such as `getModule`, `getScreen`, `getRoute`, `getOperation`, `getEvent`, `getRbacGrantsForModule`, and `getTestsForModule`. These helpers are not authorization, validation, workflow, database, clinical, billing, AI, or writeback logic.

## Synthetic test fixtures

`@aura/test-fixtures` exports synthetic-only reference clinic metadata for deterministic future tests:

- four NPs at the reference site;
- one MA assigned per NP;
- 30-minute default visit slots;
- one autonomous owner NP;
- three non-autonomous NPs with chart-review obligations;
- scenario identifiers for AWV/IPPE, TCM, chronic follow-up, telehealth, respiratory-risk, procedure, RPM, non-autonomous NP chart review, auth-denial review, and dirty-room block.

These exports are metadata only. They do not compute readiness, route work, enforce permissions, emit events, access databases, write back to EHR/payer systems, or make clinical, billing, coding, authorization, infection-control, supervision, or room-release decisions.

## Deterministic test harness

`@aura/test-harness` exports metadata-only QA checks for the currently implemented static shell modules: M02, M07, M08, M11, M13, M14, M15, M16, and M23.

The harness verifies source-trace route/screen alignment, disabled action surfaces, disabled high-risk boundary flags, generated SPEC_GAP count, and absence of PHI-like fixture keys. It does not enforce RBAC, persist audit logs, validate event payloads, call APIs, generate AI output, route workflows, access databases, or write back to EHR/PM systems.

## Staff web shell contracts

`@aura/web` currently exports M02 Flow RTLS, M07 PreVisit, M08 FrontDesk, M11 RevCycle, M13 QualityGuard, M14 InfectionShield, M15 CareOps, M16 Rooming, and M23 Copilot route/screen shell metadata and renders static Next.js route shells for the source-cataloged screens and routes.

M02 Flow RTLS shells:

- `M02-S01` at `/app/m02/live-clinic-map`;
- `M02-S02` at `/app/m02/rtls-anchor-health-board`;
- `M02-S03` at `/app/m02/location-confidence-timeline`;
- `M02-S04` at `/app/m02/asset-proximity-view`;
- `M02-S05` at `/app/m02/rtls-simulation-console`.

M07 PreVisit shells:

- `M07-S01` at `/app/m07/pre-visit-command-center`;
- `M07-S02` at `/app/m07/day-before-scrub-board`;
- `M07-S03` at `/app/m07/huddle-board`;
- `M07-S04` at `/app/m07/readiness-lock-console`;
- `M07-S05` at `/app/m07/np-handoff-builder`.

M08 FrontDesk shells:

- `M08-S01` at `/app/m08/front-desk-cockpit`;
- `M08-S02` at `/app/m08/identity-verification-panel`;
- `M08-S03` at `/app/m08/eligibility-exception-drawer`;
- `M08-S04` at `/app/m08/financial-script-assistant`;
- `M08-S05` at `/app/m08/check-in-queue`.

M11 RevCycle shells:

- `M11-S01` at `/app/m11/revenue-readiness-board`;
- `M11-S02` at `/app/m11/estimate-gfe-workbench`;
- `M11-S03` at `/app/m11/patient-responsibility-panel`;
- `M11-S04` at `/app/m11/payment-plan-assistant`;
- `M11-S05` at `/app/m11/financial-assistance-router`.

M13 QualityGuard shells:

- `M13-S01` at `/app/m13/qualityguard-registry`;
- `M13-S02` at `/app/m13/care-gap-workbench`;
- `M13-S03` at `/app/m13/measure-definition-studio`;
- `M13-S04` at `/app/m13/structured-exclusion-panel`;
- `M13-S05` at `/app/m13/outcome-trend-explorer`.

M14 InfectionShield shells:

- `M14-S01` at `/app/m14/infectionshield-room-board`;
- `M14-S02` at `/app/m14/ppe-readiness-panel`;
- `M14-S03` at `/app/m14/cleaning-task-board`;
- `M14-S04` at `/app/m14/exposure-reconstruction-graph`;
- `M14-S05` at `/app/m14/equipment-contamination-queue`.

M15 CareOps shells:

- `M15-S01` at `/app/m15/careops-eligibility-registry`;
- `M15-S02` at `/app/m15/tcm-command-flow`;
- `M15-S03` at `/app/m15/ccm-apcm-enrollment-panel`;
- `M15-S04` at `/app/m15/rpm-device-board`;
- `M15-S05` at `/app/m15/care-plan-builder`.

M16 Rooming shells:

- `M16-S01` at `/app/m16/ma-rooming-cockpit`;
- `M16-S02` at `/app/m16/telehealth-pre-rooming-panel`;
- `M16-S03` at `/app/m16/vitals-protocol-assistant`;
- `M16-S04` at `/app/m16/standing-order-panel`;
- `M16-S05` at `/app/m16/final-handoff-screen`.

M23 Copilot shells:

- `M23-S01` at `/app/m23/copilot-panel`;
- `M23-S02` at `/app/m23/agent-run-inspector`;
- `M23-S03` at `/app/m23/prompt-registry`;
- `M23-S04` at `/app/m23/tool-approval-queue`;
- `M23-S05` at `/app/m23/rag-source-viewer`.

These shells include traceability to generated contracts, synthetic scenario IDs, accessibility shell requirements, disabled action surfaces, and static render output for required states. `M02-S01` through `M02-S05`, `M07-S01` through `M07-S05`, `M08-S01` through `M08-S05`, `M11-S01` through `M11-S05`, `M13-S01` through `M13-S05`, `M14-S01` through `M14-S05`, `M15-S01` through `M15-S05`, `M16-S01` through `M16-S05`, and `M23-S01` through `M23-S05` render source-specified static detail metadata for required layout zones, view-model fields, guardrails, and state behavior references. These exports and pages do not add interactive product behavior, API calls, authorization enforcement, workflow routing, event emission, database access, EHR/PM writeback, patient messaging, clinical decisioning, billing/coding behavior, infection-control routing, supervision decisions, AI output generation, model calls, RAG retrieval, prompt execution, tool execution, source attribution, output approval, audit persistence, model evaluation, hallucination or drift detection, RTLS ingestion, vendor adapter calls, Azure IoT Hub calls, edge gateway reads, event buffering or replay, location ping normalization, semantic-location computation, room-state computation, asset-state computation, dwell-interval computation, live-device reads, patient tracking, individual staff lookup, staff productivity scoring, room assignment, optimizer routing, InfectionShield override, identity verification, eligibility checks, eligibility decisioning, estimate/GFE generation, payment collection, payment plans, financial-assistance routing, payer notice decisioning, charge/code/claim finalization, claim submission, financial counseling, collections pressure, quality-measure evaluation, care-gap classification or closure, exclusion/declination recording, quality-task creation, measure-version publishing, outcome calculations, quality report submission, quality outreach, infection-risk screening, direct-rooming decisions, room release, cleaning task creation, contact-time timers, PPE confirmation, equipment cleaning, exposure reconstruction, patient arrival instructions, staff-location analytics, infection-control policy overrides, care-management eligibility detection, payer coverage decisions, care program activation, consent capture, care-plan creation or approval, monthly time/activity tracking, billing readiness calculation, duplicate-billing decisions, TCM workflow starts, RPM device assignment, care-management task routing, clinical appropriateness decisions, vitals recording, screening execution, standing orders, telehealth pre-rooming, red-flag triage, rooming completion, handoff finalization, or live data.

## PreVisit scaffold contracts

`@aura/previsit-scaffold` exports M07 API operation stubs, event interface metadata, RBAC role scaffolds, and audit scaffold metadata from `@aura/contracts`.

These exports are traceability contracts only. They do not implement endpoint handlers, request validation, response envelopes, authorization, RBAC evaluation, permission-denied UI, event payload validation, event producers/consumers, retries, dead letters, audit logging, audit persistence, database access, workflow routing, writeback, live integrations, or clinical/revenue/infection-control/supervision/AI decisions.

## Safety boundary

Use synthetic data only. Do not add real PHI, live EHR/PM, payer, claims, RTLS, SMS, device, or production identity integrations during scaffold work. Do not implement autonomous diagnosis, final coding, final charges, final medical necessity, clinical orders, claim submission, care denial, collections pressure, or Level 5/autopilot behavior.
