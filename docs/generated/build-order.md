# Recommended Build Order

Generated: 2026-05-15T21:58:07.442Z

1. Spec indexer and source-of-truth map.
2. Monorepo build/test scaffold.
3. Shared contracts from OpenAPI, events, RBAC, route map, and screen catalog.
4. Synthetic clinic fixtures for the reference 4-NP site.
5. AURA PreVisit vertical slice: Schedule Readiness Board, Visit Readiness Detail, Role-Based Work Queue, Morning Huddle Board, NP Handoff Viewer, Audit Log.
6. AURA FrontDesk and Rooming shell.
7. AURA RevCycle shell.
8. AURA QualityGuard shell.
9. AURA InfectionShield shell.
10. AURA CareOps shell.
11. AURA Flow/RTLS mock adapter.
12. AURA Copilot draft-only layer.

Do not implement live AI, live payer, live EHR, live PHI, live claims, or live RTLS until deterministic workflows, tests, RBAC, audit logs, and mocks are stable.
