# CODEX_START_HERE — First Prompt and Build Sequence

## First Codex task

Paste this into Codex from the repo root:

```text
Read AGENTS.md and all source-of-truth spec artifacts. Do not implement product functionality yet.

Build and/or improve the spec-indexer that maps:
- module IDs,
- screen IDs,
- routes,
- OpenAPI operation IDs,
- database objects,
- event names,
- RBAC permissions,
- test references,
- backlog items.

Generate:
- docs/generated/spec-index.md
- docs/generated/build-order.md
- docs/generated/SPEC_GAPS.md for any inconsistency.

Use synthetic data only. Do not invent product behavior. Run tests or document why tests cannot yet run.
```

## After the first task

Proceed in this order:

1. Spec indexer and source-of-truth map.
2. Monorepo build/test scaffold.
3. Shared contracts from OpenAPI, events, RBAC, route map, and screen catalog.
4. Synthetic clinic fixtures for 4 NPs, 1 MA per NP, 30-minute visits, supervising physician chart-review queue.
5. AURA PreVisit vertical slice:
   - Schedule Readiness Board;
   - Visit Readiness Detail;
   - Role-Based Work Queue;
   - Morning Huddle Board;
   - NP Handoff Viewer;
   - Audit log.

Do not start with live AI, live payer, live EHR, live PHI, or live RTLS integrations.
