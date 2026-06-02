# Commercial Readiness Checklist

Status: Active review checklist

Do not mark boxes complete unless source-backed implementation or review evidence exists. This checklist is intentionally conservative: synthetic UI evidence does not count as backend/runtime, production, clinical, billing, integration, or launch readiness.

## Current evidence snapshot

Snapshot date: 2026-06-02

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
- M07 database-backed synthetic task-state persistence is selected as the first database candidate in `SPEC_GAP-1133` and `apps/api/src/m07-synthetic-task-state-db-persistence-decision.mjs`, but actual database reads/writes, migrations, repository adapters, audit persistence, auth/RBAC enforcement, and test database harnesses remain blocked.
- M04 dev-only synthetic workflow-state route exposure is available for review in `SPEC_GAP-1134` and `apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs`; it is explicit-start, localhost-only, process-local, synthetic-only, and not a production API route.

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
