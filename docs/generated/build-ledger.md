# AURA Build Ledger

Generated/updated: 2026-05-16

This ledger is an operational build-control artifact for the autonomous orchestrator. It does not authorize product behavior beyond the repository source-of-truth artifacts.

## Current Build Phase

Foundation build: source-of-truth traceability, monorepo checks, shared contracts, synthetic fixture metadata, M07 API/event/RBAC/audit scaffold contracts, first static Next.js staff-web runtime shells, and the first source-specified static detail blueprint for `M07-S01`.

## Current Branch / Worktree

- Branch: `main`
- Worktree: `/Users/gregorygabbert/Documents/GitHub/Aura`

## Current Sprint / Spree

Spree 5: autonomous orchestrator checkpoint for the `M07-S01` source-specified static detail shell.

## Completed Build-Order Items

1. Spec indexer and generated source-of-truth map.
2. Monorepo scaffold and CI/test harness.
3. Shared contracts from OpenAPI, event catalog, RBAC, route map, screen catalog, data model, and test plan.
4. Synthetic fixture model for the reference clinic: four NPs, one MA per NP, mostly 30-minute visits, and supervising physician chart-review queue metadata.
5. M07 PreVisit route and screen shell contracts for `M07-S01` through `M07-S05`, with static state render contracts and disabled action surfaces only.
6. M07 PreVisit API operation stubs, event interface metadata, RBAC role scaffolds, and audit scaffold metadata, all disabled and source-traceable.
7. M07 PreVisit static Next.js runtime route shells for the five source-cataloged `/app/m07/*` routes, with product behavior disabled.
8. `M07-S01` Pre-Visit Command Center static detail blueprint and renderer coverage for source-specified layout zones, view-model fields, state behavior references, guardrails, and disabled action surfaces.

## Current In-Progress Item

Human review of the `M07-S01` static source-detail runtime shell checkpoint.

## Next 20 Queued Items

1. Human review of the `M07-S01` static source-detail runtime shell checkpoint.
2. Resolve `SPEC_GAP-0033` before claiming the build-order screen names map to executable frontend route catalog entries.
3. Decide whether to deepen the remaining M07 runtime shells one source-cataloged screen at a time or continue with additional metadata-only scaffolding.
4. `M07-S02` Day-before scrub board runtime shell details only if source artifacts specify behavior.
5. `M07-S03` Huddle board runtime shell details only if source artifacts specify behavior.
6. `M07-S04` Readiness lock console runtime shell details only if source artifacts specify behavior.
7. `M07-S05` NP handoff builder runtime shell details only if source artifacts specify behavior.
8. FrontDesk shell.
9. Rooming shell.
10. RevCycle shell with human-reviewed revenue readiness only.
11. QualityGuard shell.
12. InfectionShield shell.
13. CareOps shell.
14. Flow/RTLS mock adapter only.
15. Copilot draft-only layer after deterministic workflows, RBAC, audit, and source attribution exist.
16. Additional deterministic test harness coverage.
17. API endpoint handler stubs only after request/response envelope rules are explicit.
18. Event payload validation only after payload schemas are explicit.
19. RBAC enforcement only after denied-action audit behavior is explicit.
20. Audit persistence only after storage/envelope rules are explicit.

## Blocked Items

- Live EHR/PM, payer, claims, RTLS, SMS, device, and production identity integrations.
- Autonomous diagnosis, final coding, final charges, final medical necessity, clinical orders, claim submission, care denial, collections pressure, or Level 5/autopilot behavior.
- Any readiness scoring, scheduling decisioning, supervision decisioning, infection-control routing, billing/coding readiness, or authorization decision not explicitly implemented from source artifacts with tests.
- Product UI behavior beyond static Next.js route shells and source-specified static detail blueprints until explicitly selected and source-traceable.
- Endpoint handlers, event bus wiring, RBAC evaluators, and audit persistence until behavior/envelope/storage rules are explicit in source artifacts.

## Open SPEC_GAPs

- No generated artifact gaps detected by `docs/generated/SPEC_GAPS.md` at this checkpoint.
- Manual gap opened: `docs/spec-gaps/SPEC_GAP-0033-previsit-build-order-screen-route-mapping.md` because the build-order M07 screen names do not map cleanly to the authoritative frontend screen catalog and route map.

## Last Passing Test Command

`pnpm spec:index && pnpm contracts:generate && pnpm contracts:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build && git diff --check`

Result: passed for the Spree 5 `M07-S01` static source-detail runtime shell checkpoint. `generatedSpecGaps` remained `0` with counts at 36 modules, 180 screens, 180 routes, 1278 OpenAPI operations, 262 database tables, 182 events, 570 generated RBAC permission rows, 338 test references, and 180 backlog items. The `@aura/web` smoke tests passed and Next.js 16.2.6 statically prerendered `/`, `/_not-found`, and the five `/app/m07/*` route shells.

Focused Spree 5 package gates also passed:

- `pnpm --filter @aura/web lint`
- `pnpm --filter @aura/web test`
- `pnpm --filter @aura/web build`

## Last Failed Test Command

`pnpm --filter @aura/web build`

Initial result: failed because the dynamic M07 page used incorrect relative imports for the shared shell view and shell metadata. Fixed the import paths and reran successfully.

## Last Runtime Verification

Dev server: `pnpm dev --hostname 127.0.0.1 --port 3020` from `apps/web`.

Verified route: `http://127.0.0.1:3020/app/m07/pre-visit-command-center`.

Result: HTTP 200 with prerendered M07 shell HTML containing `data-screen-id="M07-S01"`, disabled action markup, source-trace test refs, required states, source-specified static detail sections, and safety flags including `callsApi=false`, `emitsEvents=false`, `performsWriteback=false`, and `productBehaviorImplemented=false`. The rendered HTML probe confirmed `Required Layout Zones`, `Sticky context header`, `View Model Fields`, `approvalContext`, `State Behavior Source Map`, and `permission-denied: Show a non-PHI denial message`. Playwright was unavailable in this workspace and the in-app Browser plugin did not expose a callable browser tool during this run, so verification used Next build plus HTTP/rendered-HTML probes.

## Last Known Stable Commit

Current local branch is dirty with user-applied source-of-truth and scaffold changes. No stable commit was created by this run.

## PR Readiness

PR-ready summary prepared in the final orchestrator report. No PR was created because this run did not receive an explicit commit/push/PR request.

## QA / Healthcare-Safety Review Status

QA and healthcare-safety review completed for the selected tranche before the final full-gate rerun.

- Source-of-truth traceability: M07 runtime shells render screen IDs, route paths, required states, source test refs, action labels, and safety flags from generated shell metadata. `M07-S01` additionally renders source-specified static detail metadata for required layout zones, view-model fields, guardrails, and state behavior references.
- Synthetic-data-only rule: runtime shells render no patient data and use source metadata only.
- Healthcare safety: no autonomous diagnosis, coding, medical necessity, charges, claims, orders, room release, infection-control routing, supervision decision, payer decision, patient communication, EHR/PM writeback, database access, API handler, request validation, response envelope, workflow routing, authorization enforcement, RBAC evaluator, audit persistence, event bus, producer, consumer, retry, dead-letter, or event payload validation was added.
- Product behavior: runtime shell safety flags keep `productBehaviorImplemented` false and rendered action buttons disabled. The `M07-S01` detail blueprint is static metadata only and does not call APIs, emit events, enforce authorization, persist audit logs, or compute readiness.

## Parallel Tracks Used

Parallel file reads and source inspection were used. Implementation was sequential because the selected tranche writes a small, tightly coupled package.

## Recommended Next Action

Review this checkpoint after tests and QA pass. The next safe build-order decision is to resolve `SPEC_GAP-0033` or deepen `M07-S02` with source-specified static detail only.
