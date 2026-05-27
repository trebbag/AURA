# Recommended Build Order

Generated: source-content-sha256:c2cb55c62c83a945d195977537a2bba9dda562350f49e276c485eee61307767e

This order is derived from `AGENTS.md` first-build rules plus current source-of-truth artifact traceability. It is not a feature implementation plan.

## Guardrails

- Use synthetic data only until production-grade security and compliance are separately reviewed.
- Do not implement live AI, live payer, live EHR, live PHI, live claims, or live RTLS integrations in the first build sequence.
- Clinical, billing, coding, infection-control, privacy, compliance, revenue integrity, and high-risk financial actions must remain human-reviewed and auditable.
- Any missing endpoint, permission, event, data field, workflow branch, or UI state remains a SPEC_GAP instead of an implementation assumption.

## Sequence

1. Spec indexer and generated source-of-truth map.
2. Monorepo scaffold and CI/test harness.
3. Shared contracts from OpenAPI, event catalog, RBAC, route map, screen catalog, data model, and test plan.
4. Synthetic fixture model for the reference clinic: 4 NPs, 1 MA per NP, mostly 30-minute visits, supervising physician chart-review queue.
5. AURA PreVisit vertical slice and adjacent shells in the module order below.

## Module Implementation Order

| Order | Module | Rationale | Traceability Snapshot |
|---:|---|---|---|
| 1 | M34 | Keep the spec-indexer/build harness current before feature implementation. | 5 screens, 26 operations, 5 events, 0 tests |
| 2 | M00 | Monorepo build/test scaffold and platform shell foundations. | 5 screens, 36 operations, 5 events, 10 tests |
| 3 | M01 | Shared identity/RBAC/ABAC contracts before protected workflows. | 5 screens, 33 operations, 5 events, 10 tests |
| 4 | M03 | Readiness Graph contracts and shared encounter state. | 5 screens, 39 operations, 5 events, 10 tests |
| 5 | M04 | Work queue/event fabric contracts and deterministic task routing. | 5 screens, 39 operations, 6 events, 10 tests |
| 6 | M07 | AURA PreVisit vertical slice using source-cataloged routes: M07-S01 Pre-Visit Command Center, M07-S02 Day-before scrub board, M07-S03 Huddle board, M07-S04 Readiness lock console, M07-S05 NP handoff builder, and Audit Log. | 5 screens, 39 operations, 6 events, 10 tests |
| 7 | M08 | FrontDesk shell after PreVisit readiness inputs are traceable. | 5 screens, 36 operations, 5 events, 10 tests |
| 8 | M16 | Rooming shell and final NP handoff support. | 5 screens, 36 operations, 5 events, 10 tests |
| 9 | M11 | RevCycle shell with human-reviewed, compliant revenue readiness only. | 5 screens, 39 operations, 5 events, 10 tests |
| 10 | M13 | QualityGuard shell for HEDIS/STARS/MIPS-visible readiness. | 5 screens, 39 operations, 5 events, 10 tests |
| 11 | M14 | InfectionShield shell for room/equipment/PPE/direct-rooming safety workflows. | 5 screens, 39 operations, 9 events, 10 tests |
| 12 | M15 | CareOps shell for TCM/CCM/APCM/RPM opportunity routing with human review. | 5 screens, 39 operations, 16 events, 10 tests |
| 13 | M02 | Flow/RTLS mock adapter only; no live RTLS integration. | 5 screens, 42 operations, 9 events, 10 tests |
| 14 | M23 | Copilot draft-only layer after deterministic workflows, RBAC, audit, and source attribution exist. | 5 screens, 42 operations, 15 events, 10 tests |

## Deferred Until Foundations Are Stable

- Live EHR/PM, payer, claims, RTLS, SMS, device, and production identity integrations.
- Autonomous diagnosis, final coding, final charges, final medical necessity, clinical orders, claim submission, care denial, and collections pressure.
- Level 5/autopilot behavior except disabled scaffolding explicitly protected by feature flags and governance controls.
